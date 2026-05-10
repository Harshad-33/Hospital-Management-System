package com.hms.backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.hms.backend.model.Prescription;
import java.util.List;
import com.hms.backend.repository.PrescriptionRepository;

@Service
public class PrescriptionService 
{
	@Autowired
	private PrescriptionRepository prescriptionRepo;
	
	public Prescription savePrescriptions(Prescription prescription)
	{
		return prescriptionRepo.save(prescription);
	}
	
	public List<Prescription> getPrescriptionByPatientname(String patientname)
	{
		return (List<Prescription>)prescriptionRepo.findByPatientname(patientname);
	}

	public List<Prescription> getAllPrescriptions()
	{
		return (List<Prescription>)prescriptionRepo.findAll();
	}
}