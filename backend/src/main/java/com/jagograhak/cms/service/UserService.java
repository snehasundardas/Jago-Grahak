package com.jagograhak.cms.service;

import com.jagograhak.cms.dto.UserDto;
import com.jagograhak.cms.entity.AppUser;
import com.jagograhak.cms.entity.Role;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface UserService {
    UserDto createUser(UserDto userDto);
    UserDto updateUser(Long id, UserDto userDto);
    void deleteUser(Long id);
    UserDto getUserById(Long id);
    Page<UserDto> getAllUsers(Pageable pageable);
    List<UserDto> getUsersByRole(Role role);
}
