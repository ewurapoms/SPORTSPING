const form = document.getElementById("signupForm");
const result = document.getElementById("result");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;

  const res = await fetch("/api/signup", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email })
  });

  const data = await res.json();

  if (data.success) {
    result.innerText = "✅ You’re on the beta list!";
    form.reset();
  } else {
    result.innerText = "❌ Something went wrong.";
  }
});
