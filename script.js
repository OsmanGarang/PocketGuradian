const budgetForm = document.getElementById("budgetForm");

if (budgetForm) {
  const incomeInput = document.getElementById("income");
  const resetBtn = document.getElementById("resetBtn");
  const errorMessage = document.getElementById("errorMessage");
  const scoreValue = document.getElementById("scoreValue");
  const scoreFill = document.getElementById("scoreFill");
  const statusBadge = document.getElementById("statusBadge");
  const foodValue = document.getElementById("foodValue");
  const lifestyleValue = document.getElementById("lifestyleValue");
  const savingsValue = document.getElementById("savingsValue");
  const emergencyValue = document.getElementById("emergencyValue");

  function formatRM(value) {
    return `RM ${value.toFixed(2)}`;
  }

  function getStatus(score) {
    if (score <= 30) {
      return {
        text: "High Risk Spender",
        color: "var(--red)"
      };
    }

    if (score <= 60) {
      return {
        text: "Balanced Spender",
        color: "var(--yellow)"
      };
    }

    return {
      text: "Future Investor",
      color: "var(--green)"
    };
  }

  function calculateBudget(event) {
    event.preventDefault();

    const income = Number(incomeInput.value);

    if (!income || income <= 0) {
      errorMessage.textContent = "Please enter a valid monthly allowance.";
      return;
    }

    errorMessage.textContent = "";

    const food = income * 0.4;
    const lifestyle = income * 0.3;
    const savings = income * 0.2;
    const emergency = income * 0.1;
    const score = (savings / income) * 100;
    const status = getStatus(score);

    foodValue.textContent = formatRM(food);
    lifestyleValue.textContent = formatRM(lifestyle);
    savingsValue.textContent = formatRM(savings);
    emergencyValue.textContent = formatRM(emergency);

    scoreValue.textContent = `${Math.round(score)}%`;
    statusBadge.textContent = status.text;
    scoreFill.style.width = "0";

    setTimeout(function () {
      scoreFill.style.width = `${score}%`;
      scoreFill.style.background = status.color;
    }, 50);
  }

  function resetCalculator() {
    incomeInput.value = "";
    errorMessage.textContent = "";
    scoreValue.textContent = "--";
    statusBadge.textContent = "Waiting for calculation";
    scoreFill.style.width = "0";
    foodValue.textContent = "RM 0.00";
    lifestyleValue.textContent = "RM 0.00";
    savingsValue.textContent = "RM 0.00";
    emergencyValue.textContent = "RM 0.00";
    incomeInput.focus();
  }

  budgetForm.addEventListener("submit", calculateBudget);
  resetBtn.addEventListener("click", resetCalculator);
}
