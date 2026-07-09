const passwordDisplay = document.getElementById("passwordDisplay");
const copyButton = document.getElementById("copyButton");
const lengthSlider = document.getElementById("lengthSlider");
const lengthValue = document.getElementById("lengthValue");
const uppercaseCheckbox = document.getElementById("uppercaseCheckbox");
const lowercaseCheckbox = document.getElementById("lowercaseCheckbox");
const numbersCheckbox = document.getElementById("numbersCheckbox");
const symbolsCheckbox = document.getElementById("symbolsCheckbox");
const strengthIndicator = document.getElementById("strengthIndicator");
const generateButton = document.getElementById("generateButton");

const charSets = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{};:'\",.<>/?\\|`",
};

function updateLengthValue() {
  lengthValue.textContent = lengthSlider.value;
}

function getSelectedCharSets() {
  const selected = [];
  if (uppercaseCheckbox.checked) selected.push(charSets.uppercase);
  if (lowercaseCheckbox.checked) selected.push(charSets.lowercase);
  if (numbersCheckbox.checked) selected.push(charSets.numbers);
  if (symbolsCheckbox.checked) selected.push(charSets.symbols);
  return selected;
}

function generatePassword() {
  const selectedSets = getSelectedCharSets();
  const length = Number(lengthSlider.value);

  if (selectedSets.length === 0) {
    passwordDisplay.textContent = "Select at least one character set";
    return;
  }

  const allChars = selectedSets.join("");
  let password = "";

  for (let i = 0; i < length; i += 1) {
    const randomIndex = Math.floor(Math.random() * allChars.length);
    password += allChars[randomIndex];
  }

  passwordDisplay.textContent = password;
  updateStrengthIndicator();
}

function calculateStrength() {
  const length = Number(lengthSlider.value);
  const selectedSets = getSelectedCharSets().length;
  let score = 0;

  if (length >= 12) score += 1;
  if (length >= 16) score += 1;
  if (selectedSets >= 3) score += 1;
  if (selectedSets === 4) score += 1;

  return score;
}

function updateStrengthIndicator() {
  const score = calculateStrength();
  strengthIndicator.classList.remove("strength-weak", "strength-medium", "strength-strong");

  if (score <= 1) {
    strengthIndicator.textContent = "Weak";
    strengthIndicator.classList.add("strength-weak");
  } else if (score === 2 || score === 3) {
    strengthIndicator.textContent = "Medium";
    strengthIndicator.classList.add("strength-medium");
  } else {
    strengthIndicator.textContent = "Strong";
    strengthIndicator.classList.add("strength-strong");
  }
}

function copyPassword() {
  const password = passwordDisplay.textContent;

  if (!password || password === "Your password will appear here" || password === "Select at least one character set") {
    return;
  }

  navigator.clipboard.writeText(password).then(() => {
    copyButton.textContent = "Copied!";
    setTimeout(() => {
      copyButton.textContent = "Copy";
    }, 1500);
  });
}

lengthSlider.addEventListener("input", () => {
  updateLengthValue();
  updateStrengthIndicator();
});

uppercaseCheckbox.addEventListener("change", updateStrengthIndicator);
lowercaseCheckbox.addEventListener("change", updateStrengthIndicator);
numbersCheckbox.addEventListener("change", updateStrengthIndicator);
symbolsCheckbox.addEventListener("change", updateStrengthIndicator);

generateButton.addEventListener("click", generatePassword);
copyButton.addEventListener("click", copyPassword);

updateLengthValue();
updateStrengthIndicator();
