package com.coder.smartexpensetracker.service.impl;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.coder.smartexpensetracker.dto.LoginRequest;
import com.coder.smartexpensetracker.dto.LoginResponse;
import com.coder.smartexpensetracker.dto.RegisterRequest;
import com.coder.smartexpensetracker.dto.RegisterResponse;
import com.coder.smartexpensetracker.entity.Role;
import com.coder.smartexpensetracker.entity.User;
import com.coder.smartexpensetracker.repository.RoleRepository;
import com.coder.smartexpensetracker.repository.UserRepository;
import com.coder.smartexpensetracker.service.UserService;

@Service
public class UserServiceImpl implements UserService{

	private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;

    public UserServiceImpl(UserRepository userRepository,
                           RoleRepository roleRepository,
                           PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.passwordEncoder = passwordEncoder;
    }
    
    @Override
    public RegisterResponse registerUser(RegisterRequest request) {

    	  // Check if email already exists
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        // Get USER role
        Role role = roleRepository.findByRoleName("USER")
                .orElseThrow(() -> new RuntimeException("USER role not found"));

        // Create User object
        User user = new User();
        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setPhone(request.getPhone());
        user.setGender(request.getGender());
        user.setDateOfBirth(request.getDateOfBirth());
        user.setRole(role);

        // Save user
        User savedUser = userRepository.save(user);

        // Prepare response
        RegisterResponse response = new RegisterResponse();
        response.setUserId(savedUser.getUserId());
        response.setFirstName(savedUser.getFirstName());
        response.setLastName(savedUser.getLastName());
        response.setEmail(savedUser.getEmail());
        response.setMessage("Registration Successful");

        return response;
       
    }

	@Override
	public LoginResponse loginUser(LoginRequest loginRequest) {
		// Check if user exists
	    User user = userRepository.findByEmail(loginRequest.getEmail())
	            .orElseThrow(() -> new RuntimeException("Invalid Email"));

	    // Verify password
	    if (!passwordEncoder.matches(loginRequest.getPassword(), user.getPassword())) {
	        throw new RuntimeException("Invalid Password");
	    }

	    // Prepare response
	    LoginResponse response = new LoginResponse();
	    response.setUserId(user.getUserId());
	    response.setFirstName(user.getFirstName());
	    response.setEmail(user.getEmail());
	    response.setRole(user.getRole().getRole_name());
	    response.setMessage("Login Successful");

	    return response;
	}

}