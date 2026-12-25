package tn.esprit.backend;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.Test;
import tn.esprit.backend.entity.Entreprise;
import tn.esprit.backend.repository.EntrepriseRepository;
import tn.esprit.backend.service.impl.EntrepriseServiceImpl;

class EntrepriseServiceTest {

    EntrepriseRepository repo = mock(EntrepriseRepository.class);
    EntrepriseServiceImpl service = new EntrepriseServiceImpl(repo);

    @Test
    void returnsAllCompanies() {
        when(repo.findAll()).thenReturn(List.of(new Entreprise(), new Entreprise()));
        assertEquals(2, service.getAllEntreprises().size());
    }

    @Test
    void returnsNullWhenCompanyDoesNotExist() {
        when(repo.findById(9L)).thenReturn(Optional.empty());
        assertNull(service.getEntrepriseById(9L));
    }

    @Test
    void savesANewCompany() {
        Entreprise e = new Entreprise();
        when(repo.save(e)).thenReturn(e);
        assertSame(e, service.addEntreprise(e));
        verify(repo).save(e);
    }

    @Test
    void deletesACompany() {
        service.deleteEntreprise(1L);
        verify(repo).deleteById(1L);
    }
}
