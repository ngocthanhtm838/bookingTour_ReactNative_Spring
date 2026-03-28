CREATE TABLE IF NOT EXISTS password_reset_tokens (
    token_id        BINARY(16)     NOT NULL,
    user_id         BINARY(16)     NOT NULL,
    otp_hash        VARCHAR(255)   NOT NULL,
    expires_at      TIMESTAMP      NOT NULL,
    used            BOOLEAN        NOT NULL DEFAULT FALSE,
    created_at      TIMESTAMP      NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (token_id),
    CONSTRAINT fk_prt_user FOREIGN KEY (user_id) REFERENCES users(user_id)
);

CREATE INDEX idx_prt_user ON password_reset_tokens (user_id);
CREATE INDEX idx_prt_expires ON password_reset_tokens (expires_at);

