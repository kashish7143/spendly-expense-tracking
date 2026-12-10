package com.spendly.backend.controller;

import com.spendly.backend.model.User;
import com.spendly.backend.repository.UserRepository;
import com.spendly.backend.service.CurrentUserService;
import com.spendly.backend.service.DashboardService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final DashboardService dashboardService;
    private final UserRepository userRepository;
    private final CurrentUserService currentUserService;

    public DashboardController(DashboardService dashboardService,
                               UserRepository userRepository,
                               CurrentUserService currentUserService) {
        this.dashboardService = dashboardService;
        this.userRepository = userRepository;
        this.currentUserService = currentUserService;
    }

    @GetMapping
    public Map<String, Object> getDashboard(Authentication authentication) {
        User user = userRepository.findByEmail(currentUserService.getEmail(authentication))
                .orElseThrow(() -> new IllegalStateException("User account was not found."));
        return dashboardService.getDashboardData(user.getId());
    }
}
