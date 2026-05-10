package com.hms.backend.config;

import jakarta.servlet.Filter;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;

import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;

import org.springframework.security.config.http.SessionCreationPolicy;

import org.springframework.security.crypto.password.NoOpPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import com.hms.backend.filter.JwtFilter;

@Configuration
@EnableWebSecurity
@SuppressWarnings("deprecation")
public class SecurityConfig
{

    @Autowired
    private JwtFilter jwtFilter;

    @Bean
    public PasswordEncoder passwordEncoder()
    {
        return NoOpPasswordEncoder.getInstance();
    }

    @Bean
    public AuthenticationManager authenticationManager(
            AuthenticationConfiguration config) throws Exception
    {
        return config.getAuthenticationManager();
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception
    {

        http
            .csrf(csrf -> csrf.disable())
            .authorizeHttpRequests(auth -> auth

                .requestMatchers(
                    "/authenticate",
                    "/",
                    "/loginuser",
                    "/logindoctor",
                    "/registeruser",
                    "/registerdoctor",
                    "/addDoctor",
                    "/gettotalusers",
                    "/doctorlist",
                    "/gettotaldoctors",
                    "/gettotalslots",
                    "/acceptstatus/{email}",
                    "/rejectstatus/{email}",
                    "/acceptpatient/{slot}",
                    "/rejectpatient/{slot}",
                    "/addBookingSlots",
                    "/doctorlistbyemail/{email}",
                    "/slotDetails/{email}",
                    "/slotDetails",
                    "/slotDetailsWithUniqueDoctors",
                    "/slotDetailsWithUniqueSpecializations",
                    "/patientlistbydoctoremail/{email}",
                    "/addPrescription",
                    "/doctorProfileDetails/{email}",
                    "/updatedoctor",
                    "/patientlistbydoctoremailanddate/{email}",
                    "/userlist",
                    "/getprescriptionbyname/{patientname}",
                    "/patientlistbyemail/{email}",
                    "/patientlist",
                    "/gettotalpatients",
                    "/gettotalappointments",
                    "/gettotalprescriptions",
                    "/profileDetails/{email}",
                    "/updateuser",
                    "/bookNewAppointment"
                )

                .permitAll()

                .anyRequest()
                .authenticated()
            )

            .sessionManagement(session ->
                session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)
            );

        http.addFilterBefore(
                (Filter) jwtFilter,
                UsernamePasswordAuthenticationFilter.class
        );

        return http.build();
    }
}