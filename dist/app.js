// src/app.ts
const loginBtn = document.getElementById('login');
const userField = document.getElementById('user-field');
const passField = document.getElementById('pass-field');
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
export {};
//# sourceMappingURL=app.js.map