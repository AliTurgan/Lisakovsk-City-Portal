const form = document.getElementById("feedbackForm");

const username = document.getElementById("username");
const email = document.getElementById("email");
const topic = document.getElementById("topic");
const message = document.getElementById("message");
const agreement = document.getElementById("agreement");

const result = document.getElementById("result");

form.addEventListener("submit", function(event) {
    const nameValue = username.value.trim();
    const emailValue = email.value.trim();
    const topicValue = topic.value;
    const messageValue = message.value.trim();
    console.log("Имя:", nameValue);
    console.log("Email:", emailValue);
    console.log("Тема:", topicValue);
    console.log("Сообщение:", messageValue);

    const selectedContact = document.querySelector(
        'input[name="contact"]:checked'
    );
    if (selectedContact !== null) {
        console.log("Способ связи:", selectedContact.value);
    }

    console.log("Согласие:", agreement.checked)

    event.preventDefault();
    console.log("Форма отправлена!");
});

function showError(input, errorId, text) {
    const errorElement = document.getElementById(errorId);

    input.classList.add("invalid");
    input.classList.remove("valid");
    input.setAttribute("aria-invalid", "true");

    errorElement.textContent = text;
}

function clearError(input, errorId) {
    const errorElement = document.getElementById(errorId);
    input.classList.remove("invalid");
    input.classList.add("valid");
    input.setAttribute("aria-invalid", "false");
    errorElement.textContent = "";
}

function validateName() {
    const value = username.value.trim();

    if(value.length < 2) {
        showError(
            username,
            "nameError",
            "Имя не должно быть меньше 2-х символов!"
        )

        return false;
    }

    clearError(username, "nameError");

    return true;
}

username.addEventListener("input", validateName);
username.addEventListener("blur", validateName);

function validateEmail() {
    const value = email.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(value)) {
        showError(email, "emailError", "Введите корректный email");
        return false;
    }

    clearError(email, "emailError");
    return true;
}

email.addEventListener("input", validateEmail);
email.addEventListener("blur", validateEmail);

function validateTopic() {
    if (topic.value === "") {
        showError(
        topic,
        "topicError",
        "Выберите тему обращения"
        );
        return false;
    }

    clearError(topic, "topicError")
    return true;
}

topic.addEventListener("input", validateTopic);
topic.addEventListener("blur", validateTopic);

function validateText() {
    const text = message.value.trim();

    if(text.length < 20) {
        showError(
            message,
            "messageError",
            "Сообщение должно содержать минимум 20 символов"
        )

        return false;
    }

    if (text.length > 500) {
        showError(
            message,
            "messageError",
            "Сообщение превышает лимит в 500 символов"
        )

        return false;
    }

    clearError(message, "messageError");
    return true;
}

message.addEventListener("input", validateText);
message.addEventListener("blur", validateText);

form.addEventListener("submit", function(event) {
    event.preventDefault();
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isTopicValid = validateTopic();
    const isMessageValid = validateMessage();
    const isAgreementValid = validateAgreement();
    const isFormValid =
        isNameValid &&
        isEmailValid &&
        isTopicValid &&
        isMessageValid &&
        isAgreementValid;
    if (isFormValid) {
        console.log("Все данные корректны!");
    } else {
        console.log("Форма содержит ошибки!");
    }
});

const charCount = document.getElementById("charCount");
message.addEventListener("input", function() {
    const count = message.value.length;
    charCount.textContent = count;
    count.classList.toggle("warning", count > 450);
});

const themeSwither = document.getElementById("themeSwither")

themeSwither.addEventListener("click", function() {
    document.body.classList.toggle("dark");
    themeToggleBtn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});