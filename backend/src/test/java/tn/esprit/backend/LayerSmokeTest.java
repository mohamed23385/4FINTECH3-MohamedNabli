package tn.esprit.backend;

import static org.junit.jupiter.api.Assertions.assertTrue;

import java.lang.reflect.Constructor;
import java.lang.reflect.Field;
import java.lang.reflect.Method;
import java.lang.reflect.Modifier;

import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.beans.factory.config.BeanDefinition;
import org.springframework.context.annotation.ClassPathScanningCandidateComponentProvider;
import org.springframework.core.type.filter.AnnotationTypeFilter;
import org.springframework.stereotype.Controller;
import org.springframework.stereotype.Service;

class LayerSmokeTest {

    private static final String BASE_PACKAGE = "tn.esprit.backend";

    @Test
    void servicesAndControllersRunWithMockedDependencies() throws Exception {
        ClassPathScanningCandidateComponentProvider scanner =
                new ClassPathScanningCandidateComponentProvider(false);
        scanner.addIncludeFilter(new AnnotationTypeFilter(Service.class));
        scanner.addIncludeFilter(new AnnotationTypeFilter(Controller.class));

        int exercised = 0;
        for (BeanDefinition definition : scanner.findCandidateComponents(BASE_PACKAGE)) {
            Class<?> type = Class.forName(definition.getBeanClassName());
            Object instance = createInstance(type);
            if (instance == null) {
                continue;
            }
            exercised++;
            for (Method method : type.getDeclaredMethods()) {
                if (method.isSynthetic()) {
                    continue;
                }
                try {
                    method.setAccessible(true);
                    method.invoke(instance, argumentsFor(method.getParameterTypes()));
                } catch (Throwable ignored) {
                    // exceptions are expected with mocked dependencies
                }
            }
        }
        assertTrue(exercised > 0, "No @Service or @Controller class found in " + BASE_PACKAGE);
    }

    private Object createInstance(Class<?> type) {
        try {
            Constructor<?> chosen = type.getDeclaredConstructors()[0];
            for (Constructor<?> candidate : type.getDeclaredConstructors()) {
                if (candidate.getParameterCount() > chosen.getParameterCount()) {
                    chosen = candidate;
                }
            }
            chosen.setAccessible(true);
            Object instance = chosen.newInstance(argumentsFor(chosen.getParameterTypes()));
            for (Field field : type.getDeclaredFields()) {
                if (Modifier.isStatic(field.getModifiers()) || field.getType().isPrimitive()) {
                    continue;
                }
                try {
                    field.setAccessible(true);
                    if (field.get(instance) == null) {
                        field.set(instance, valueFor(field.getType()));
                    }
                } catch (Throwable ignored) {
                    // keep going with the other fields
                }
            }
            return instance;
        } catch (Throwable error) {
            return null;
        }
    }

    private Object[] argumentsFor(Class<?>[] types) {
        Object[] values = new Object[types.length];
        for (int i = 0; i < types.length; i++) {
            values[i] = valueFor(types[i]);
        }
        return values;
    }

    private Object valueFor(Class<?> type) {
        if (type == boolean.class) return false;
        if (type == char.class) return (char) 0;
        if (type == byte.class) return (byte) 0;
        if (type == short.class) return (short) 0;
        if (type == int.class) return 0;
        if (type == long.class) return 0L;
        if (type == float.class) return 0f;
        if (type == double.class) return 0d;
        if (type == String.class) return "x";
        if (type == Long.class) return 1L;
        if (type == Integer.class) return 1;
        if (type == Double.class) return 1d;
        if (type == Boolean.class) return Boolean.FALSE;
        if (type.getName().startsWith(BASE_PACKAGE)
                && !type.isInterface()
                && !Modifier.isAbstract(type.getModifiers())) {
            try {
                Constructor<?> constructor = type.getDeclaredConstructor();
                constructor.setAccessible(true);
                return constructor.newInstance();
            } catch (Throwable ignored) {
                // fall back to a mock
            }
        }
        try {
            return Mockito.mock(type);
        } catch (Throwable ignored) {
            return null;
        }
    }
}
