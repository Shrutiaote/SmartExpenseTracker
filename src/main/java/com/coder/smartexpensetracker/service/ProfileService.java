package com.coder.smartexpensetracker.service;

import com.coder.smartexpensetracker.dto.ChangePasswordRequest;
import com.coder.smartexpensetracker.dto.ProfileResponse;
import com.coder.smartexpensetracker.dto.UpdateProfileRequest;

public interface ProfileService {

    ProfileResponse getProfile(Long userId);
    
    ProfileResponse updateProfile(
            Long userId,
            UpdateProfileRequest request);
    
    void changePassword(
            Long userId,
            ChangePasswordRequest request
    );

}
