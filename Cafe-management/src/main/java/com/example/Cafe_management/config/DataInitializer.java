package com.example.Cafe_management.config;

import com.example.Cafe_management.models.User;
import com.example.Cafe_management.models.User.Roles;
import com.example.Cafe_management.repositories.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initDatabase(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        return args -> {
            // Kiêm tra  ROOT nếu không có thì tạo
            if (userRepository.findByEmail("root@cafe.com").isEmpty()) {
                User rootUser = new User();
                rootUser.setEmail("root@cafe.com");
                rootUser.setFullName("System Administrator");
                rootUser.setPassword(passwordEncoder.encode("123456"));
                rootUser.setRole(Roles.ROOT);

                userRepository.save(rootUser);
                System.out.println(" Default ROOT user created: email='root@cafe.com', password='123456'");
            } else {
                System.out.println("ℹ ROOT user already exists.");
            }

            if (userRepository.findByEmail("admin@cafe.com").isEmpty()) {
                User adminUser = new User();
                adminUser.setEmail("admin@cafe.com");
                adminUser.setFullName("Administrator");
                adminUser.setPassword(passwordEncoder.encode("admin123"));
                adminUser.setRole(Roles.ADMIN);
                userRepository.save(adminUser);
                System.out.println(" Default ADMIN user created: email='admin@cafe.com', password='admin123'");
            }
        };
    }

}