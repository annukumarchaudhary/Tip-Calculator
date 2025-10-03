const billInput = document.getElementById("bill");
const tipButtons = document.querySelectorAll(".tip-buttons button");
const customTip = document.getElementById("customTip");
const peopleInput = document.getElementById("people");
const calculateBtn = document.getElementById("calculateBtn");
const tipAmount = document.getElementById("tipAmount");
const totalAmount = document.getElementById("totalAmount");

let selectedTip = 0;

// Tip button selection
tipButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    selectedTip = parseFloat(btn.dataset.tip);
    customTip.value = "";
  });
});

// Custom tip input
customTip.addEventListener("input", () => {
  selectedTip = parseFloat(customTip.value) || 0;
});

// Calculate tip
calculateBtn.addEventListener("click", () => {
  const bill = parseFloat(billInput.value);
  const people = parseInt(peopleInput.value) || 1;

  if (!bill || bill <= 0 || people <= 0) {
    alert("Please enter valid bill and people values!");
    return;
  }

  const tip = (bill * selectedTip) / 100;
  const total = (bill + tip) / people;

  tipAmount.textContent = tip.toFixed(2);
  totalAmount.textContent = total.toFixed(2);
});
