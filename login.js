async function sha256(str) {
    const buffer = new TextEncoder().encode(str);
    const hash = await crypto.subtle.digest("SHA-256", buffer);
    return [...new Uint8Array(hash)].map(x => x.toString(16).padStart(2, "0")).join("");
}

document.getElementById("loginForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const email = loginEmail.value.trim().toLowerCase();
    const password = loginPassword.value;

    const users = JSON.parse(localStorage.getItem("users") || "{}");

    if (!users[email]) {
        loginMsg.textContent = "No account found.";
        return;
    }

    const expected = await sha256(password + users[email].salt);

    if (expected === users[email].hash) {
        loginMsg.style.color = "green";
        loginMsg.textContent = "Login successful!";

        setTimeout(() => window.location.href = "index.html", 1000);
    } else {
        loginMsg.textContent = "Incorrect password.";
    }
});
