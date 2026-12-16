package com.xwiggy.food.dao;

import com.xwiggy.food.model.Login;
import com.xwiggy.food.model.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserDaoImpl{

    @Autowired
    private UserDao userDao;



    public User validateUser(Login login) {
        User user = null;
        if (userDao.findByEmail(login.getUsername()).isPresent()) {
            user = userDao.findByEmail(login.getUsername()).get();
            if(!user.getPassword().equals(login.getPassword()))
                user=null;
        }
        return user;
    }

    public Boolean usernameExists(String username){
       return userDao.findById(username).isPresent();
    }

}
