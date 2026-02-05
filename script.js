const bookingForm = document.getElementById("bookingForm");
const confirmation = document.getElementById("confirmation");

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const packageChoice = document.getElementById("package").value;

  confirmation.textContent = `Thanks, ${name}! Your ${packageChoice} request has been received. We'll email your quote shortly.`;

  bookingForm.reset();
});
