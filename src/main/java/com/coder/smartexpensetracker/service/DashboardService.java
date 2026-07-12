package com.coder.smartexpensetracker.service;

import com.coder.smartexpensetracker.dto.DashboardResponse;

public interface DashboardService {

    DashboardResponse getDashboard(Long userId);

}