const VALID_CODE = "SPORTSPING-ACCRA";

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const invite = document.getElementById("invite").value;

  if (invite !== VALID_CODE) {
    result.innerText = "❌ Invalid pilot invite code";
    return;
  }

  const res = await fetch("/api/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email })
  });

  const data = await res.json();

  result.innerText = data.success
    ? "✅ Added to beta list"
    : "❌ Try again";
});
