package com.booking.bookingtourbe.service.auth;

import java.time.Instant;
import java.util.Map;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.stereotype.Service;

@Service
public class JwtTokenService {

	private final JwtEncoder jwtEncoder;
	private final long expirationSeconds;

	public JwtTokenService(JwtEncoder jwtEncoder, @Value("${security.jwt.expiration-seconds}") long expirationSeconds) {
		this.jwtEncoder = jwtEncoder;
		this.expirationSeconds = expirationSeconds;
	}

	public String generateToken(String subject, Map<String, Object> claims) {
		Instant now = Instant.now();
		JwtClaimsSet.Builder builder = JwtClaimsSet.builder()
			.issuedAt(now)
			.expiresAt(now.plusSeconds(expirationSeconds))
			.subject(subject);
		if (claims != null) {
			claims.forEach(builder::claim);
		}
		JwtClaimsSet claimSet = builder.build();
		return jwtEncoder.encode(JwtEncoderParameters.from(JwsHeader.with(() -> "HS256").build(), claimSet)).getTokenValue();
	}
}


