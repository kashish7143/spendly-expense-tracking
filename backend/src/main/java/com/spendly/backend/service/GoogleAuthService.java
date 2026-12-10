
package com.spendly.backend.service;

import com.spendly.backend.model.User;
import com.spendly.backend.repository.UserRepository;

import org.springframework.security.oauth2.client.userinfo.DefaultOAuth2UserService;
import org.springframework.security.oauth2.client.userinfo.OAuth2UserRequest;
import org.springframework.security.oauth2.core.OAuth2AuthenticationException;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.stereotype.Service;

@Service
public class GoogleAuthService extends DefaultOAuth2UserService {

    private final UserRepository userRepository;

    public GoogleAuthService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public OAuth2User loadUser(OAuth2UserRequest request)
            throws OAuth2AuthenticationException {

        OAuth2User googleUser = super.loadUser(request);

        String name = googleUser.getAttribute("name");
        String email = googleUser.getAttribute("email");

        if (email == null || email.isEmpty()) {
            throw new OAuth2AuthenticationException(
                    "Google email not found");
        }

        User user = userRepository.findByEmail(email).orElse(null);

        if (user == null) {
            user = new User();
            user.setName(name);
            user.setEmail(email);
            user.setPassword(null);

            userRepository.save(user);
        }

        return googleUser;
    }
}
