package tn.esprit.backend;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import java.util.Optional;
import org.junit.jupiter.api.Test;
import tn.esprit.backend.entity.Entreprise;
import tn.esprit.backend.entity.Equipe;
import tn.esprit.backend.repository.*;
import tn.esprit.backend.service.impl.EquipeServiceImpl;

class EquipeServiceTest {

    EquipeRepository equipes = mock(EquipeRepository.class);
    EntrepriseRepository entreprises = mock(EntrepriseRepository.class);
    ProjetRepository projets = mock(ProjetRepository.class);
    EquipeServiceImpl service = new EquipeServiceImpl(equipes, entreprises, projets);

    @Test
    void assignsATeamToACompany() {
        Equipe equipe = new Equipe();
        Entreprise entreprise = new Entreprise();
        when(equipes.findById(1L)).thenReturn(Optional.of(equipe));
        when(entreprises.findById(2L)).thenReturn(Optional.of(entreprise));
        when(equipes.save(equipe)).thenReturn(equipe);

        assertSame(entreprise, service.assignEquipeToEntreprise(1L, 2L).getEntreprise());
    }
}
