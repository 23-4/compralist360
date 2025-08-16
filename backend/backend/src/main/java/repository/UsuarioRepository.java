package repository;

import org.springframework.data.jpa.repository.JpaRepository;
import model.Usuario;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {
    boolean existsByEmail(String email);

    // 👇 Este es el método que necesitas
    Usuario findByUsernameAndPassword(String username, String password);
}