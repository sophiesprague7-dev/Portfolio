const topBtn = document.getElementById("top-btn");

window.onscroll = function () {
  if (
    document.body.scrollTop > 300 ||
    document.documentElement.scrollTop > 300
  ) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
};

topBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Form validation
document
  .getElementById("contact-form")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const msg = document.getElementById("message");
    if (name && email && message) {
      msg.textContent = "thank you for your message";
      msg.style.color = "green";
    } else msg.textContent = "please fill in fields";
    msg.style.color = "black";
    alert("Form submitted successfully!");
    event.target.reset();

    console.log({ name, email, message: msg.textContent });
  });
