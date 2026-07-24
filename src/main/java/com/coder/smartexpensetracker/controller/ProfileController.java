package com.coder.smartexpensetracker.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.coder.smartexpensetracker.dto.ProfileResponse;
import com.coder.smartexpensetracker.service.ProfileService;
import com.coder.smartexpensetracker.dto.UpdateProfileRequest;
import com.coder.smartexpensetracker.dto.ChangePasswordRequest;


@RestController
@RequestMapping("/api/profile")
@CrossOrigin(origins = {
        "http://localhost:5173",
        "http://localhost:5174"
})
public class ProfileController {

    private final ProfileService profileService;

    public ProfileController(ProfileService profileService) {
        this.profileService = profileService;
    }

    @GetMapping("/{userId}")
    public ResponseEntity<ProfileResponse> getProfile(
            @PathVariable Long userId) {

        return ResponseEntity.ok(
                profileService.getProfile(userId)
        );
        
    }
    
    @PutMapping("/{userId}")
    public ResponseEntity<ProfileResponse> updateProfile(
            @PathVariable Long userId,
            @RequestBody UpdateProfileRequest request) {

        return ResponseEntity.ok(
                profileService.updateProfile(userId, request)
        );
    }
    
    @PutMapping("/{userId}/change-password")
    public ResponseEntity<String> changePassword(
            @PathVariable Long userId,
            @RequestBody ChangePasswordRequest request) {

        profileService.changePassword(userId, request);

        return ResponseEntity.ok(
                "Password Changed Successfully"
        );
    }
    
}