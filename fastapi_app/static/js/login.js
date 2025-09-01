document.addEventListener("DOMContentLoaded", () => {
    const registerForm = document.getElementById("registerForm");
    const loginForm = document.getElementById("loginForm");
    const messageBox = document.getElementById("message");

    registerForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const email = document.getElementById("regEmail").value;
        const password = document.getElementById("regPassword").value;

        try {
            const response = await fetch("/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();
            messageBox.innerText = response.ok ? "✅ Registered successfully!" : `❌ ${data.detail}`;
            messageBox.className = response.ok ? "success" : "error";
        } catch {
            messageBox.innerText = "❌ Error connecting to server.";
            messageBox.className = "error";
        }
    });

    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        try {
            const response = await fetch("/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();
            messageBox.innerText = response.ok ? "✅ Logged in successfully!" : `❌ ${data.detail}`;
            messageBox.className = response.ok ? "success" : "error";
        } catch {
            messageBox.innerText = "❌ Error connecting to server.";
            messageBox.className = "error";
        }
    });
});
