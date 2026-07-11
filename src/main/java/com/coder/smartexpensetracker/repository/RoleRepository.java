package com.coder.smartexpensetracker.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.coder.smartexpensetracker.entity.Role;

public interface RoleRepository extends JpaRepository<Role, Long>{
	
	 Optional<Role> findByRoleName(String roleName);

}
