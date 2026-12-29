// CareerIQ authentication interface.
// Development preview only.
// No credentials are transmitted or stored.

"use strict";

const getElement = id => document.getElementById(id);

function setError(inputId, message) {

    const input = getElement(inputId);
    const error = getElement(`${inputId}-error`);

    if (!input || !error) {
        return;
    }

    error.textContent = message;

    input.setAttribute(
        "aria-invalid",
        message ? "true" : "false"
    );

}

function showMessage(id, message, type) {

    const element = getElement(id);

    if (!element) {
        return;
    }

    element.textContent = message;
    element.className = `form-message ${type}`;
    element.hidden = false;

}

function hideMessage(id) {

    const element = getElement(id);

    if (element) {
        element.hidden = true;
        element.textContent = "";
    }

}

function validateEmail(inputId) {

    const input = getElement(inputId);
    const email = input.value.trim();

    if (!email) {

        setError(inputId, "Email address is required.");
        return false;

    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

        setError(inputId, "Enter a valid email address.");
        return false;

    }

    setError(inputId, "");
    return true;

}

// Password visibility

function initializePasswordToggles() {

    document
        .querySelectorAll("[data-password-target]")
        .forEach(button => {

            button.addEventListener("click", () => {

                const input = getElement(
                    button.dataset.passwordTarget
                );

                if (!input) {
                    return;
                }

                const visible = input.type === "password";

                input.type = visible
                    ? "text"
                    : "password";

                button.textContent = visible
                    ? "Hide"
                    : "Show";

                button.setAttribute(
                    "aria-pressed",
                    String(visible)
                );

            });

        });

}

// Password strength estimation

function getPasswordRules(password) {

    return {
        length: Array.from(password).length >= 15,
        lowercase: /[a-z]/.test(password),
        uppercase: /[A-Z]/.test(password),
        number: /[0-9]/.test(password),
        symbol: /[^a-zA-Z0-9\s]/.test(password)
    };

}

function updatePasswordStrength() {

    const input = getElement("register-password");
    const bar = getElement("strength-bar");
    const meter = getElement("strength-meter");
    const label = getElement("strength-label");

    if (!input || !bar || !meter || !label) {
        return;
    }

    const password = input.value;
    const rules = getPasswordRules(password);

    let score = Object.values(rules)
        .filter(Boolean).length;

    if (!rules.length) {
        score = Math.min(score, 2);
    }

    if (!password) {
        score = 0;
    }

    let description = "Not entered";
    let color = "#f87171";

    if (score === 1 || score === 2) {

        description = "Weak";

    } else if (score === 3) {

        description = "Moderate";
        color = "#fbbf24";

    } else if (score === 4) {

        description = "Good";
        color = "#a78bfa";

    } else if (score === 5) {

        description = "Strong by basic rules";
        color = "#4ade80";

    }

    bar.style.width = `${score * 20}%`;
    bar.style.background = color;

    meter.setAttribute("aria-valuenow", String(score));
    meter.setAttribute("aria-valuetext", description);

    label.textContent =
        `Password strength: ${description}`;

    document
        .querySelectorAll("[data-rule]")
        .forEach(item => {

            item.classList.toggle(
                "met",
                Boolean(rules[item.dataset.rule])
            );

        });

}

// Registration validation

function validateName() {

    const name = getElement("register-name")
        .value.trim();

    if (!name) {

        setError(
            "register-name",
            "Full name is required."
        );

        return false;

    }

    if (name.length > 100) {

        setError(
            "register-name",
            "Name must not exceed 100 characters."
        );

        return false;

    }

    setError("register-name", "");
    return true;

}

function validateRegistrationPassword() {

    const password = getElement(
        "register-password"
    ).value;

    if (Array.from(password).length < 15) {

        setError(
            "register-password",
            "Use at least 15 characters."
        );

        return false;

    }

    setError("register-password", "");
    return true;

}

function validateConfirmPassword() {

    const password = getElement(
        "register-password"
    ).value;

    const confirmation = getElement(
        "confirm-password"
    ).value;

    if (!confirmation) {

        setError(
            "confirm-password",
            "Confirm your password."
        );

        return false;

    }

    if (password !== confirmation) {

        setError(
            "confirm-password",
            "Passwords do not match."
        );

        return false;

    }

    setError("confirm-password", "");
    return true;

}

function focusFirstInvalid(form) {

    const invalid = form.querySelector(
        '[aria-invalid="true"]'
    );

    if (invalid) {
        invalid.focus();
    }

}

function resetPasswordVisibility(form) {

    form.querySelectorAll(
        "[data-password-target]"
    ).forEach(button => {

        const input = getElement(
            button.dataset.passwordTarget
        );

        if (input) {
            input.type = "password";
        }

        button.textContent = "Show";
        button.setAttribute("aria-pressed", "false");

    });

}

function initializeRegistration() {

    const form = getElement("register-form");

    if (!form) {
        return;
    }

    const password = getElement("register-password");
    const confirmation = getElement("confirm-password");

    password.addEventListener("input", () => {

        updatePasswordStrength();

        if (password.getAttribute("aria-invalid") === "true") {
            validateRegistrationPassword();
        }

        if (confirmation.value) {
            validateConfirmPassword();
        }

    });

    confirmation.addEventListener("input", () => {

        if (confirmation.getAttribute("aria-invalid") === "true") {
            validateConfirmPassword();
        }

    });

    form.addEventListener("submit", event => {

        event.preventDefault();

        hideMessage("register-message");

        const results = [
            validateName(),
            validateEmail("register-email"),
            validateRegistrationPassword(),
            validateConfirmPassword()
        ];

        if (!results.every(Boolean)) {

            showMessage(
                "register-message",
                "Correct the highlighted fields and try again.",
                "error"
            );

            focusFirstInvalid(form);
            return;

        }

        form.reset();
        resetPasswordVisibility(form);
        updatePasswordStrength();

        showMessage(
            "register-message",
            "Form validation successful. No account was created. Backend authentication will be available in a future update.",
            "success"
        );

    });

}

// Login validation

function initializeLogin() {

    const form = getElement("login-form");

    if (!form) {
        return;
    }

    form.addEventListener("submit", event => {

        event.preventDefault();

        hideMessage("login-message");

        const emailValid = validateEmail("login-email");

        const password = getElement(
            "login-password"
        ).value;

        const passwordValid = password.length > 0;

        setError(
            "login-password",
            passwordValid
                ? ""
                : "Password is required."
        );

        if (!emailValid || !passwordValid) {

            showMessage(
                "login-message",
                "Correct the highlighted fields and try again.",
                "error"
            );

            focusFirstInvalid(form);
            return;

        }

        getElement("login-password").value = "";

        resetPasswordVisibility(form);

        showMessage(
            "login-message",
            "Form validation successful. You have not been signed in. Server authentication is not yet available.",
            "success"
        );

    });

}

// Application initialization

document.addEventListener("DOMContentLoaded", () => {

    document.querySelectorAll("[data-year]")
        .forEach(element => {

            element.textContent =
                new Date().getFullYear();

        });

    initializePasswordToggles();
    initializeRegistration();
    initializeLogin();
    updatePasswordStrength();

    document.querySelectorAll("form input")
        .forEach(input => {

            input.addEventListener("input", () => {

                hideMessage("login-message");
                hideMessage("register-message");

            });

        });

    console.log(
        "CareerIQ authentication interface loaded successfully."
    );

});