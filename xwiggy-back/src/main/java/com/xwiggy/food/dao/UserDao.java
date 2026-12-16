package com.xwiggy.food.dao;

import com.xwiggy.food.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserDao extends JpaRepository<User,String> {
    Optional<User> findByEmail(String email);
}
