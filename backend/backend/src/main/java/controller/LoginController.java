package controller;

import model.Usuario;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import repository.UsuarioRepository;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*") // Permitir peticiones desde cualquier origen (tu frontend)
public class LoginController {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @PostMapping("/login")
    public String login(@RequestBody Usuario usuario) {
        Usuario u = usuarioRepository.findByUsernameAndPassword(
                usuario.getUsername(),
                usuario.getPassword()
        );

        if (u != null) {
            return "{ \"status\": \"ok\", \"message\": \"Login exitoso\" }";
        } else {
            return "{ \"status\": \"error\", \"message\": \"Usuario o contraseña incorrectos\" }";
        }
    }
}
