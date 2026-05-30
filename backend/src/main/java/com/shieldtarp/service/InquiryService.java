package com.shieldtarp.service;

import com.shieldtarp.dto.InquiryRequest;
import com.shieldtarp.entity.Inquiry;
import com.shieldtarp.repository.InquiryRepository;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class InquiryService {
    private final InquiryRepository inquiryRepository;

    public InquiryService(InquiryRepository inquiryRepository) {
        this.inquiryRepository = inquiryRepository;
    }

    public Inquiry create(InquiryRequest request) {
        Inquiry inquiry = new Inquiry();
        inquiry.setProductName(request.productName());
        inquiry.setGsm(request.gsm());
        inquiry.setColor(request.color());
        inquiry.setLengthFt(request.length());
        inquiry.setWidthFt(request.width());
        inquiry.setQuantity(request.quantity());
        inquiry.setCalculatedPrice(request.calculatedPrice());
        inquiry.setCustomerName(request.customerName());
        inquiry.setCustomerPhone(request.customerPhone());
        return inquiryRepository.save(inquiry);
    }

    public List<Inquiry> list() {
        return inquiryRepository.findAll();
    }
}

