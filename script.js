document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("page-header");
  const greetingName = "The Life of a Developer";

  if (header) {
    const hour = new Date().getHours();
    const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
    header.textContent = `${greeting}, welcome to ${greetingName}`;
  }

  const contactForm = document.getElementById("contact-form");
  const statusBox = document.getElementById("form-status");

  if (contactForm && statusBox) {
    const submitButton = contactForm.querySelector("button[type='submit']");
    const originalButtonText = submitButton?.textContent || "Submit";

    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const name = contactForm.elements.name.value.trim();
      const email = contactForm.elements.email.value.trim();
      const message = contactForm.elements.message.value.trim();
      const errors = [];

      if (!name) {
        errors.push("Please enter your name.");
      }
      if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
        errors.push("Please enter a valid email address.");
      }
      if (!message) {
        errors.push("Please enter a message.");
      }

      if (errors.length > 0) {
        statusBox.textContent = errors.join(" ");
        statusBox.className = "form-status error";
        if (submitButton) {
          submitButton.classList.add("btn-error");
          submitButton.textContent = "⚠ Fix errors";
          setTimeout(() => {
            submitButton.classList.remove("btn-error");
            submitButton.textContent = originalButtonText;
          }, 2000);
        }
        return;
      }

      const formData = {
        name,
        email,
        message,
        submittedAt: new Date().toISOString(),
      };

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.classList.add("btn-loading");
        submitButton.textContent = "⏳ Sending...";
      }
      statusBox.textContent = "Sending message...";
      statusBox.className = "form-status";

      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        });

        if (!response.ok) {
          throw new Error(`Network response was not ok (${response.status}).`);
        }

        const result = await response.json();
        statusBox.textContent = `Thanks, ${name}! Your message was sent successfully.`;
        statusBox.className = "form-status success";
        contactForm.reset();
        
        if (submitButton) {
          submitButton.classList.remove("btn-loading");
          submitButton.classList.add("btn-success");
          submitButton.textContent = "✓ Sent!";
          setTimeout(() => {
            submitButton.classList.remove("btn-success");
            submitButton.textContent = originalButtonText;
            submitButton.disabled = false;
          }, 3000);
        }
        console.log("AJAX response:", result);
      } catch (error) {
        statusBox.textContent = "Sorry, there was a problem sending your message. Please try again later.";
        statusBox.className = "form-status error";
        
        if (submitButton) {
          submitButton.classList.remove("btn-loading");
          submitButton.classList.add("btn-error");
          submitButton.textContent = "✗ Failed";
          setTimeout(() => {
            submitButton.classList.remove("btn-error");
            submitButton.textContent = originalButtonText;
            submitButton.disabled = false;
          }, 3000);
        }
        console.error("AJAX submit failed:", error);
      }
    });
  }

  const backToTop = document.createElement("button");
  backToTop.type = "button";
  backToTop.className = "back-to-top";
  backToTop.textContent = "Back to top";
  backToTop.style.display = "none";
  document.body.appendChild(backToTop);

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", () => {
    backToTop.style.display = window.scrollY > 300 ? "block" : "none";
  });
});