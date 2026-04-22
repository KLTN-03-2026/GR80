package com.example.DoantotnghiepIJ.service;

import com.example.DoantotnghiepIJ.dto.SalaryRecord.*;
import com.example.DoantotnghiepIJ.entity.*;
import com.example.DoantotnghiepIJ.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class SalaryRecordService {

    private final UserRepository userRepository;
    private final AttendanceRepository attendanceRepository;
    private final SalaryConfigRepository salaryConfigRepository;
    private final SalaryRecordRepository salaryRecordRepository;

    // ================= GET =================
    public Page<SalaryRecordResponse> getSalaries(int month, int year, Pageable pageable) {

        Page<User> users = userRepository.findAll(pageable);

        return users.map(user -> {

            double totalHours = attendanceRepository
                    .sumWorkingHours(user.getId(), month, year);

            Double salaryPerHour = salaryConfigRepository
                    .getSalaryByUserId(user.getId());

            if (salaryPerHour == null) salaryPerHour = 0.0;

            double baseSalary = totalHours * salaryPerHour;

            SalaryRecord record = salaryRecordRepository
                    .findByUserIdAndMonthAndYear(user.getId(), month, year)
                    .orElse(null);

            double allowance = (record != null && record.getAllowance() != null)
                    ? record.getAllowance() : 0;

            double deduction = (record != null && record.getDeduction() != null)
                    ? record.getDeduction() : 0;

            double finalSalary = baseSalary + allowance - deduction;

            Boolean isLocked = record != null && Boolean.TRUE.equals(record.getIsLocked());

            return SalaryRecordResponse.builder()
                    .userId(user.getId())
                    .name(user.getFullName())
                    .totalHours(totalHours)
                    .salaryPerHour(salaryPerHour)
                    .baseSalary(baseSalary)
                    .allowance(allowance)
                    .deduction(deduction)
                    .finalSalary(finalSalary)
                    .isLocked(isLocked)
                    .build();
        });
    }

    // ================= UPDATE =================
    public void updateSalary(Long userId, int month, int year, SalaryUpdateRequest request) {

        SalaryRecord record = salaryRecordRepository
                .findByUserIdAndMonthAndYear(userId, month, year)
                .orElseGet(() -> SalaryRecord.builder()
                        .userId(userId)
                        .month(month)
                        .year(year)
                        .build());

        if (Boolean.TRUE.equals(record.getIsLocked())) {
            throw new RuntimeException("Đã chốt lương!");
        }

        record.setAllowance(request.getAllowance() != null ? request.getAllowance() : 0);
        record.setDeduction(request.getDeduction() != null ? request.getDeduction() : 0);

        salaryRecordRepository.save(record);
    }

    // ================= DELETE =================
    public void deleteSalary(Long userId, int month, int year) {
        salaryRecordRepository.deleteByUserIdAndMonthAndYear(userId, month, year);
    }

    // ================= LOCK =================
    public void lockSalary(int month, int year) {

        List<User> users = userRepository.findAll();

        for (User user : users) {

            double totalHours = attendanceRepository
                    .sumWorkingHours(user.getId(), month, year);

            Double salaryPerHour = salaryConfigRepository
                    .getSalaryByUserId(user.getId());

            if (salaryPerHour == null) salaryPerHour = 0.0;

            double baseSalary = totalHours * salaryPerHour;

            SalaryRecord record = salaryRecordRepository
                    .findByUserIdAndMonthAndYear(user.getId(), month, year)
                    .orElse(new SalaryRecord());

            double allowance = record.getAllowance() != null ? record.getAllowance() : 0;
            double deduction = record.getDeduction() != null ? record.getDeduction() : 0;

            double finalSalary = baseSalary + allowance - deduction;

            record.setUserId(user.getId());
            record.setMonth(month);
            record.setYear(year);

            record.setTotalHours(totalHours);
            record.setBaseSalary(baseSalary);
            record.setFinalSalary(finalSalary);

            record.setIsLocked(true);

            salaryRecordRepository.save(record);
        }
    }
}