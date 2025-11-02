// DOM Elements
const billInput = document.querySelector('.input_1');
const tipButtons = document.querySelectorAll('.btn');
const customTipInput = document.querySelector('.input_btn');
const peopleInput = document.querySelector('.input_2');
const tipAmountDisplay = document.querySelector('.tip_amount .amount');
const totalAmountDisplay = document.querySelector('.total_amount .amount');
const resetButton = document.querySelector('.btn1');
const peopleError = document.createElement('div');

// Default values
let tipPercentage = 0;
let bill = 0;
let people = 0;

// Functions to handle calculations
function calculate() {
  // Get bill and number of people
  bill = parseFloat(billInput.value) || 0;
  people = parseInt(peopleInput.value) || 0;

  // Check for "Number of People" error
  if (people <= 0) {
    showPeopleError("Can't be zero");
    peopleInput.classList.add('error'); // Add red border on error
    resetButton.disabled = true; // Disable reset if invalid input
    return;
  } else {
    showPeopleError(""); // Clear error
    peopleInput.classList.remove('error'); // Remove red border on valid input
  }

  // Calculate tip based on selected percentage
  const tipAmount = bill * (tipPercentage / 100);
  const totalAmount = bill + tipAmount;
  
  // Calculate per person values
  const tipPerPerson = (tipAmount / people).toFixed(2);
  const totalPerPerson = (totalAmount / people).toFixed(2);

  // Display the result
  tipAmountDisplay.textContent = `$${tipPerPerson}`;
  totalAmountDisplay.textContent = `$${totalPerPerson}`;

  // Enable reset button after calculation
  resetButton.disabled = false;
  resetButton.classList.add('active'); // Change the color of the reset button when active
}

// Show error under "Number of People" input
function showPeopleError(message) {
  const errorText = document.getElementById('peopleError');
  if (!errorText) {
    const errorMessage = document.createElement('p');
    errorMessage.id = 'peopleError';
    errorMessage.style.color = 'red';
    errorMessage.style.fontSize = '0.8rem';
    errorMessage.textContent = message;
    peopleInput.parentNode.appendChild(errorMessage);
  } else {
    errorText.textContent = message;
  }
}

// Reset the calculator
function resetCalculator() {
  billInput.value = '';
  customTipInput.value = '';
  peopleInput.value = '';
  tipAmountDisplay.textContent = '$0.00';
  totalAmountDisplay.textContent = '$0.00';
  tipPercentage = 0;
  tipButtons.forEach(btn => btn.classList.remove('active'));
  showPeopleError(""); // Clear error on reset
  resetButton.disabled = true; // Disable the reset button after reset
  resetButton.classList.remove('active'); // Remove the active state from the reset button
  peopleInput.classList.remove('error'); // Remove error state
}

// Event Listeners for the Tip Buttons
tipButtons.forEach(button => {
  button.addEventListener('click', () => {
    // Remove active class from all buttons
    tipButtons.forEach(btn => btn.classList.remove('active'));
    // Add active class to the clicked button
    button.classList.add('active');
    
    // Set the tip percentage based on button click
    tipPercentage = parseInt(button.textContent) || 0;
    calculate();
  });
});

// Event Listener for Custom Tip Input
customTipInput.addEventListener('input', () => {
  const customTip = parseFloat(customTipInput.value) || 0;
  tipPercentage = customTip;
  tipButtons.forEach(btn => btn.classList.remove('active')); // Remove active class from all buttons
  calculate();
});

// Event Listener for People Input
peopleInput.addEventListener('input', calculate);

// Event Listener for Reset Button
resetButton.addEventListener('click', resetCalculator);

// Event Listener for Bill Input
billInput.addEventListener('input', calculate);

// Disable the reset button initially
resetButton.disabled = true;
resetButton.classList.remove('active'); // Remove reset button color by default
