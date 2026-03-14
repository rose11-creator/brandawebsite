const createBtn = document.getElementById("createBtn");
const selectionNextBtn = document.getElementById("selectionNextBtn");
const consentCheckbox = document.getElementById("consent");
const passwordInput = document.getElementById("password");
const togglePasswordBtn = document.querySelector(".toggle-password");
const categoriesNextBtn = document.getElementById("categoriesNextBtn");
const verifyBtn = document.getElementById("verifyBtn");

const screens = {
  register: document.getElementById("screen-register"),
  selection: document.getElementById("screen-selection"),
  categories: document.getElementById("screen-categories"),
  otp: document.getElementById("screen-otp"),
};

function showScreen(screenId) {
  Object.values(screens).forEach((screen) => {
    if (screen?.classList) {
      screen.classList.remove("active");
    }
  });

  const target = screens[screenId];
  if (target?.classList) {
    target.classList.add("active");
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

createBtn?.addEventListener("click", () => showScreen("selection"));

if (selectionNextBtn) {
  selectionNextBtn.disabled = true;
}

consentCheckbox?.addEventListener("change", () => {
  if (selectionNextBtn) {
    selectionNextBtn.disabled = !consentCheckbox.checked;
  }
});

if (togglePasswordBtn && passwordInput) {
  togglePasswordBtn.addEventListener("click", () => {
    const isHidden = passwordInput.type === "password";
    passwordInput.type = isHidden ? "text" : "password";
    togglePasswordBtn.setAttribute(
      "aria-label",
      isHidden ? "Hide password" : "Show password"
    );
    togglePasswordBtn.classList.toggle("active", isHidden);
  });
}

selectionNextBtn?.addEventListener("click", () => showScreen("categories"));
categoriesNextBtn?.addEventListener("click", () => showScreen("otp"));
verifyBtn?.addEventListener("click", () => {
  alert("Welcome to Branda!");
});

const resendBtn = document.getElementById("resendBtn");
resendBtn?.addEventListener("click", () => {
  alert("A new code has been sent.");
});

/* OTP auto advance */
const otpInputs = Array.from(document.querySelectorAll(".otp input"));

otpInputs.forEach((input, index) => {
  input.addEventListener("input", () => {
    if (input.value.length === 1 && index < otpInputs.length - 1) {
      otpInputs[index + 1].focus();
    }
  });

  input.addEventListener("keydown", (event) => {
    if (event.key === "Backspace" && !input.value && index > 0) {
      otpInputs[index - 1].focus();
    }
  });
});

/* Tags selection */
document.querySelectorAll(".tag").forEach((tag) => {
  tag.addEventListener("click", () => tag.classList.toggle("active"));
});
