package com.jagograhak.cms.repository;

import com.jagograhak.cms.entity.AppUser;
import com.jagograhak.cms.entity.Role;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<AppUser, Long> {
    Optional<AppUser> findByUsername(String username);
    Optional<AppUser> findByEmail(String email);

    // Find users by role
    List<AppUser> findByRolesContaining(Role role);
}
