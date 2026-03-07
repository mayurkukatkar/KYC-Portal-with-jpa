package com.example.kyc.dto;

import com.example.kyc.model.KycStatus;
import lombok.Data;
import jakarta.validation.constraints.NotNull;

@Data
public class KycStatusUpdateDto {
    @NotNull(message = "Status cannot be null")
    private KycStatus status;
    private String adminComments;
}
