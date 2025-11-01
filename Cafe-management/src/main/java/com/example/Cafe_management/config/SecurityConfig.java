package com.example.Cafe_management.config;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

@Configuration
public class SecurityConfig {

    @Autowired
    private JwtFilter jwtFilter;

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http.csrf(csrf -> csrf.disable())
                .headers(headers -> headers.frameOptions(frame -> frame.disable()))
                .authorizeHttpRequests(auth -> auth

                        .requestMatchers("/auth/**", "/images/**", "/h2-database/**").permitAll()
                        .requestMatchers(HttpMethod.GET, "/api/products/**").permitAll()
                        // PRODUCT 
                        .requestMatchers(HttpMethod.POST, "/api/products/**").hasAnyRole("ROOT", "ADMIN")
                        .requestMatchers(HttpMethod.PUT, "/api/products/**").hasAnyRole("ROOT", "ADMIN")
                        .requestMatchers(HttpMethod.DELETE, "/api/products/**").hasAnyRole("ROOT", "ADMIN")

                        // TABLE 
                        .requestMatchers(HttpMethod.GET, "/api/tables/**").hasAnyRole("USER", "ADMIN","ROOT")
                        .requestMatchers(HttpMethod.POST, "/api/tables/**").hasAnyRole("ROOT", "ADMIN")
                        .requestMatchers(HttpMethod.PUT, "/api/tables/**").hasAnyRole("USER", "ADMIN","ROOT")
                        .requestMatchers(HttpMethod.DELETE, "/api/tables/**").hasAnyRole("ROOT", "ADMIN")

                        // ORDER 
                        .requestMatchers(HttpMethod.POST, "/api/orders/**").hasAnyRole("USER", "ADMIN","ROOT")
                        .requestMatchers(HttpMethod.PUT, "/api/orders/**").hasAnyRole("USER", "ADMIN","ROOT")
                        .requestMatchers(HttpMethod.GET, "/api/orders/**").hasAnyRole("ROOT", "ADMIN")
                        .requestMatchers(HttpMethod.DELETE, "/api/orders/**").hasAnyRole("ROOT", "ADMIN")
                        .requestMatchers(HttpMethod.PUT, "api//orders/{orderId}/move-table/**").hasAnyRole( "ADMIN","ROOT")

                        // ORDER ITEM 
                        .requestMatchers(HttpMethod.GET, "/api/order-items/**").hasAnyRole("USER", "ADMIN","ROOT")
                        .requestMatchers(HttpMethod.POST, "/api/orders/{orderId}/items/**").hasAnyRole("USER", "ADMIN","ROOT")
                        .requestMatchers(HttpMethod.PUT, "/api/order-items/**").hasAnyRole("USER", "ADMIN","ROOT")
                        .requestMatchers(HttpMethod.DELETE, "/api/order-items/**").hasAnyRole("ROOT", "ADMIN")
                        .anyRequest().authenticated()
                )
                .cors(cors -> cors.configurationSource(corsConfigurationSource()));

        http.addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);
        return http.build();
    }

   @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();

        configuration.setAllowedOrigins(List.of(
            "http://localhost:3000",
            "http://localhost:5173"
        ));

        configuration.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        configuration.setAllowedHeaders(List.of("*"));
        configuration.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }

}
