// Passenger Counter App
// Counts people entering and lets the user save the current count.

// Called by the "Increment" button: adds 1 to the displayed count.
function btn_add() {
  // Element that shows the current count
  const div1 = document.getElementById("text-result");
  // Read the current count as text and convert it to a number
  var current_value = div1.innerText;
  const current_value_in_num = Number(current_value);
  // Show the count increased by one
  div1.textContent = current_value_in_num + 1;
}

// Called by the "Save" button: stores the current count and resets the counter.
function btn_save() {
  // Element that shows the current count
  const div1 = document.getElementById("text-result");
  var current_value = div1.innerText;
  const saved_value = document.getElementById("text-result").innerText;
  // Element that shows the last saved count
  const saved_value_span = document.getElementById("saved_value");
  // Copy the current count into the "Saved Value" display
  saved_value_span.textContent = current_value;
  // Reset the counter back to zero
  div1.textContent = "0";
}
