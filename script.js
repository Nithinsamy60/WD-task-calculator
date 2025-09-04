// Create calculator dynamically using DOM
const app = document.getElementById("app");

// Calculator container
const calculator = document.createElement("div");
calculator.className = "calculator";
app.appendChild(calculator);

// Display
const display = document.createElement("input");
display.type = "text";
display.className = "form-control display";
display.disabled = true;
calculator.appendChild(display);

// Button Layout
const buttons = [
  ["C", "←", "%", "/"],
  ["7", "8", "9", "*"],
  ["4", "5", "6", "-"],
  ["1", "2", "3", "+"],
  ["0", "00", ".", "="],
];

buttons.forEach(row => {
  const rowDiv = document.createElement("div");
  rowDiv.className = "d-flex mb-2";
  row.forEach(btn => {
    const button = document.createElement("button");
    button.innerText = btn;
    button.className = "btn btn-outline-dark flex-fill mx-1";
    button.onclick = () => handleButton(btn);
    rowDiv.appendChild(button);
  });
  calculator.appendChild(rowDiv);
});

// Button Functionality
function handleButton(value) {
  if (value === "C") {
    display.value = "";
  } else if (value === "←") {
    display.value = display.value.slice(0, -1);
  } else if (value === "=") {
    try {
      display.value = eval(display.value);
    } catch {
      alert("Invalid Expression");
    }
  } else {
    display.value += value;
  }
}

// Keyboard Input: Allow only numbers
document.addEventListener("keydown", (e) => {
  if (e.key >= "0" && e.key <= "9") {
    display.value += e.key;
  } else if (["+", "-", "*", "/", "%", "."].includes(e.key)) {
    display.value += e.key;
  } else if (e.key === "Enter") {
    try {
      display.value = eval(display.value);
    } catch {
      alert("Invalid Expression");
    }
  } else if (e.key === "Backspace") {
    display.value = display.value.slice(0, -1);
  } else if (e.key !== "Shift") {
    alert("Only numbers are allowed");
  }
});
