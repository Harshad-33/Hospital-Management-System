package com.hms.backend.repository;

import java.util.List;
import org.springframework.data.repository.CrudRepository;
import com.hms.backend.model.User;

public interface UserRegistrationRepository extends CrudRepository<User, Integer>
{
	
    public User findByEmail(String email);
	
	public User findByUsername(String username);
	
	public User findByEmailAndPassword(String email, String password);
	
	public List<User> findProfileByEmail(String email);

}