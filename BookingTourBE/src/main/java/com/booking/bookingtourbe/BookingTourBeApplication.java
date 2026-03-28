package com.booking.bookingtourbe;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;
import io.github.cdimascio.dotenv.Dotenv;

@SpringBootApplication
@EnableJpaAuditing
@EnableScheduling
public class BookingTourBeApplication {
    public static void main(String[] args) {
        // Load .env (optional) and publish to System properties so Spring can resolve ${...}
        try {
            Dotenv dotenv = Dotenv.configure().ignoreIfMissing().load();
            dotenv.entries().forEach(entry -> {
                String key = entry.getKey();
                String value = entry.getValue();
                if (System.getProperty(key) == null) {
                    System.setProperty(key, value);
                }
            });
        } catch (Exception ignored) {}
        SpringApplication.run(BookingTourBeApplication.class, args);
    }
}
