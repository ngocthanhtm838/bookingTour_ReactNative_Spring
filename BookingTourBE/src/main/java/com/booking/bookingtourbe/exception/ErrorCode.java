package com.booking.bookingtourbe.exception;

import org.springframework.http.HttpStatus;

public enum ErrorCode {
	VALIDATION_FAILED("VALIDATION_FAILED", HttpStatus.BAD_REQUEST),
	AUTH_INVALID_CREDENTIALS("AUTH_INVALID_CREDENTIALS", HttpStatus.UNAUTHORIZED),
	UNAUTHORIZED("UNAUTHORIZED", HttpStatus.UNAUTHORIZED),
	ACCESS_DENIED("ACCESS_DENIED", HttpStatus.FORBIDDEN),
	USER_NOT_FOUND("USER_NOT_FOUND", HttpStatus.NOT_FOUND),
	RESOURCE_NOT_FOUND("RESOURCE_NOT_FOUND", HttpStatus.NOT_FOUND),
	DUPLICATE_RESOURCE("DUPLICATE_RESOURCE", HttpStatus.CONFLICT),
	EMAIL_SEND_FAILED("EMAIL_SEND_FAILED", HttpStatus.INTERNAL_SERVER_ERROR),
	OTP_INVALID("OTP_INVALID", HttpStatus.BAD_REQUEST),
	OTP_EXPIRED("OTP_EXPIRED", HttpStatus.BAD_REQUEST),
	TOKEN_INVALID("TOKEN_INVALID", HttpStatus.UNAUTHORIZED),
	PAYMENT_FAILED("PAYMENT_FAILED", HttpStatus.BAD_REQUEST),
	BOOKING_NOT_CANCELLABLE("BOOKING_NOT_CANCELLABLE", HttpStatus.BAD_REQUEST),
	INTERNAL_ERROR("INTERNAL_ERROR", HttpStatus.INTERNAL_SERVER_ERROR);

	private final String code;
	private final HttpStatus httpStatus;

	ErrorCode(String code, HttpStatus httpStatus) {
		this.code = code;
		this.httpStatus = httpStatus;
	}

	public String getCode() {
		return code;
	}

	public HttpStatus getHttpStatus() {
		return httpStatus;
	}
}


