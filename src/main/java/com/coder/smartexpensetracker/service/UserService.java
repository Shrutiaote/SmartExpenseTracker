package com.coder.smartexpensetracker.service;

import com.coder.smartexpensetracker.dto.LoginRequest;
import com.coder.smartexpensetracker.dto.LoginResponse;
import com.coder.smartexpensetracker.dto.RegisterRequest;
import com.coder.smartexpensetracker.dto.RegisterResponse;

public interface UserService {

    RegisterResponse registerUser(RegisterRequest registerRequest);
    
    LoginResponse loginUser(LoginRequest loginRequest);

}