package com.jagograhak.cms.config;

import com.jagograhak.cms.entity.AppUser;
import com.jagograhak.cms.entity.Role;
import com.jagograhak.cms.repository.UserRepository;
import java.util.Set;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner seedUsers(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        return args -> {
            if (userRepository.findByUsername("admin").isEmpty()) {
                AppUser admin = new AppUser();
                admin.setUsername("admin");
                admin.setEmail("admin@jagograhak.com");
                admin.setPassword(passwordEncoder.encode("admin123"));
                admin.setRoles(Set.of(Role.ADMIN));
                userRepository.save(admin);
            }
            
            if (userRepository.findByUsername("employee").isEmpty()) {
                AppUser employee = new AppUser();
                employee.setUsername("employee");
                employee.setEmail("employee@jagograhak.com");
                employee.setPassword(passwordEncoder.encode("employee123"));
                employee.setRoles(Set.of(Role.EMPLOYEE));
                userRepository.save(employee);
            }
            
            if (userRepository.findByUsername("customer").isEmpty()) {
                AppUser customer = new AppUser();
                customer.setUsername("customer");
                customer.setEmail("customer@jagograhak.com");
                customer.setPassword(passwordEncoder.encode("customer123"));
                customer.setRoles(Set.of(Role.CUSTOMER));
                userRepository.save(customer);
            }
        };
    }
}


