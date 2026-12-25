package tn.esprit.backend;

import static org.junit.jupiter.api.Assertions.assertNotNull;

import org.junit.jupiter.api.Test;
import tn.esprit.backend.entity.Entreprise;
import tn.esprit.backend.entity.Equipe;
import tn.esprit.backend.entity.Projet;
import tn.esprit.backend.entity.ProjetDetaille;

class EntityModelTest {

    @Test
    void entitiesCanBeInstantiated() {
        Entreprise entreprise = new Entreprise();
        Equipe equipe = new Equipe();
        Projet projet = new Projet();
        ProjetDetaille detail = new ProjetDetaille();

        assertNotNull(entreprise);
        assertNotNull(equipe);
        assertNotNull(projet);
        assertNotNull(detail);
    }
}
