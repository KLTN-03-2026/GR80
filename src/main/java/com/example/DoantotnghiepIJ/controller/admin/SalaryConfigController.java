package com.example.DoantotnghiepIJ.controller.admin;

import com.example.DoantotnghiepIJ.dto.Salary.SalaryConfigRequest;
import com.example.DoantotnghiepIJ.dto.Salary.SalaryConfigResponse;
import com.example.DoantotnghiepIJ.service.SalaryConfigService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/salary-config")
@RequiredArgsConstructor
public class SalaryConfigController {

    private final SalaryConfigService salaryConfigService;

    @PostMapping
    public SalaryConfigResponse create(@RequestBody SalaryConfigRequest request) {
        return salaryConfigService.create(request);
    }

    @PutMapping("/{id}")
    public SalaryConfigResponse update(@PathVariable Long id,
                                       @RequestBody SalaryConfigRequest request) {
        return salaryConfigService.update(id, request);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        salaryConfigService.delete(id);
    }

    @GetMapping("/{id}")
    public SalaryConfigResponse getById(@PathVariable Long id) {
        return salaryConfigService.getById(id);
    }

    @GetMapping
    public List<SalaryConfigResponse> getAll() {
        return salaryConfigService.getAll();
    }
}