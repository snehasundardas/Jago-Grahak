package com.jagograhak.cms.repository;

import com.jagograhak.cms.entity.AppUser;
import com.jagograhak.cms.entity.Complaint;
import com.jagograhak.cms.entity.ComplaintStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ComplaintRepository extends JpaRepository<Complaint, Long>, JpaSpecificationExecutor<Complaint> {
    // Find all complaints for a specific customer
    Page<Complaint> findByCustomer(AppUser customer, Pageable pageable);
    List<Complaint> findByCustomer(AppUser customer);

    // Find all complaints assigned to a specific employee
    Page<Complaint> findByAssignedEmployee(AppUser employee, Pageable pageable);
    List<Complaint> findByAssignedEmployee(AppUser employee);

    // Find complaints by status
    Page<Complaint> findByStatus(ComplaintStatus status, Pageable pageable);
    List<Complaint> findByStatus(ComplaintStatus status);

    // Count complaints by employee
    long countByAssignedEmployee(AppUser employee);

    // Count complaints by customer
    long countByCustomer(AppUser customer);
}
