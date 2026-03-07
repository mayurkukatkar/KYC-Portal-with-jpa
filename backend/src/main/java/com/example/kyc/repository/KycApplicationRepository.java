package com.example.kyc.repository;

import com.example.kyc.model.KycApplication;
import com.example.kyc.model.KycStatus;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface KycApplicationRepository extends MongoRepository<KycApplication, String> {
    Optional<KycApplication> findByUserId(String userId);

    List<KycApplication> findByStatus(KycStatus status);
}
