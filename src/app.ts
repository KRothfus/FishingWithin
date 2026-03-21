// src/app.ts
const loginBtn = document.getElementById('login') as HTMLButtonElement;
const userField = document.getElementById('user-field') as HTMLInputElement;
const passField = document.getElementById('pass-field') as HTMLInputElement;

loginBtn?.addEventListener('click', async () => {
  const payload = {
    username: userField.value,
    password: passField.value
  };

  const response = await fetch('/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  if (response.ok) {
    alert("Logged in!");
  }
});