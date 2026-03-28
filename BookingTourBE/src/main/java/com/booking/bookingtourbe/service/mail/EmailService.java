package com.booking.bookingtourbe.service.mail;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import java.nio.charset.StandardCharsets;
import java.util.Map;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import org.thymeleaf.TemplateEngine;
import org.thymeleaf.context.Context;

@Service
public class EmailService {

	private final JavaMailSender mailSender;
	private final TemplateEngine templateEngine;

	public EmailService(JavaMailSender mailSender, TemplateEngine templateEngine) {
		this.mailSender = mailSender;
		this.templateEngine = templateEngine;
	}

	public void sendTemplateEmail(String to, String subject, String template, Map<String, Object> variables) {
		try {
			MimeMessage message = mailSender.createMimeMessage();
			MimeMessageHelper helper = new MimeMessageHelper(message, MimeMessageHelper.MULTIPART_MODE_MIXED_RELATED, StandardCharsets.UTF_8.name());
			helper.setTo(to);
			helper.setSubject(subject);
			Context context = new Context();
			if (variables != null) {
				variables.forEach(context::setVariable);
			}
			String html = templateEngine.process(template, context);
			helper.setText(html, true);
			mailSender.send(message);
		} catch (MessagingException e) {
			throw new RuntimeException("Gửi email thất bại", e);
		}
	}
}


