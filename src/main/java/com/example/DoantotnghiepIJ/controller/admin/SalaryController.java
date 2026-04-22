package com.example.DoantotnghiepIJ.controller.admin;


import com.example.DoantotnghiepIJ.dto.SalaryRecord.*;
import com.example.DoantotnghiepIJ.dto.SalaryRecord.SalaryUpdateRequest;
import com.example.DoantotnghiepIJ.service.SalaryRecordService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/salaries")
@RequiredArgsConstructor
public class SalaryController {

    private final SalaryRecordService salaryService;

    @GetMapping
    public ResponseEntity<?> getSalaries(
            @RequestParam int month,
            @RequestParam int year,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {
        return ResponseEntity.ok(
                salaryService.getSalaries(month, year, PageRequest.of(page, size))
        );
    }

    @PutMapping("/{userId}")
    public ResponseEntity<?> updateSalary(
            @PathVariable Long userId,
            @RequestParam int month,
            @RequestParam int year,
            @RequestBody SalaryUpdateRequest request
    ) {
        salaryService.updateSalary(userId, month, year, request);
        return ResponseEntity.ok("Cập nhật thành công");
    }

    @DeleteMapping("/{userId}")
    public ResponseEntity<?> deleteSalary(
            @PathVariable Long userId,
            @RequestParam int month,
            @RequestParam int year
    ) {
        salaryService.deleteSalary(userId, month, year);
        return ResponseEntity.ok("Xóa thành công");
    }

    @PostMapping("/lock")
    public ResponseEntity<?> lockSalary(
            @RequestParam int month,
            @RequestParam int year
    ) {
        salaryService.lockSalary(month, year);
        return ResponseEntity.ok("Đã chốt lương");
    }
}