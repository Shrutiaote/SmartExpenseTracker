package com.coder.smartexpensetracker.service.impl;

import org.springframework.stereotype.Service;

import com.coder.smartexpensetracker.dto.ProfileResponse;
import com.coder.smartexpensetracker.dto.UpdateProfileRequest;
import com.coder.smartexpensetracker.entity.User;
import com.coder.smartexpensetracker.repository.UserRepository;
import com.coder.smartexpensetracker.service.ProfileService;
import com.coder.smartexpensetracker.dto.ChangePasswordRequest;
import org.springframework.security.crypto.password.PasswordEncoder;

@Service
public class ProfileServiceImpl implements ProfileService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public ProfileServiceImpl(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
		this.passwordEncoder = passwordEncoder;
    }

    @Override
    public ProfileResponse getProfile(Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User Not Found"));

        return convertToResponse(user);
    }

    @Override
    public ProfileResponse updateProfile(
            Long userId,
            UpdateProfileRequest request) {

        // Find existing user
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User Not Found"));

        // Update profile fields
        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        user.setPhone(request.getPhone());
        user.setGender(request.getGender());
        user.setDateOfBirth(request.getDateOfBirth());
        

        // Save updated user
        User updatedUser = userRepository.save(user);

        // Return updated profile
        return convertToResponse(updatedUser);
    }

    private ProfileResponse convertToResponse(User user) {

        ProfileResponse response = new ProfileResponse();

        response.setUserId(user.getUserId());
        response.setFirstName(user.getFirstName());
        response.setLastName(user.getLastName());
        response.setEmail(user.getEmail());
        response.setPhone(user.getPhone());
        response.setGender(user.getGender());
        response.setDateOfBirth(user.getDateOfBirth());
        

        return response;
    }

    @Override
    public void changePassword(
            Long userId,
            ChangePasswordRequest request) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User Not Found"));

        // Verify current password using BCrypt
        if (!passwordEncoder.matches(
                request.getCurrentPassword(),
                user.getPassword())) {

            throw new RuntimeException("Current Password Is Incorrect");
        }

        // Encode the new password before saving
        user.setPassword(
                passwordEncoder.encode(
                        request.getNewPassword()
                )
        );

        userRepository.save(user);
    }
}