async function sha256(str) {
    const buffer = new TextEncoder().encode(str);
    const hash = await crypto.subtle.digest("SHA-256", buffer);
    return [...new Uint8Array(hash)].map(x => x.toString(16).padStart(2, "0")).join("");
}

document.getElementById("signupForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;

    if (password.length < 8) {
        signupMsg.textContent = "Password must be at least 8 characters.";
        return;
    }

    let users = JSON.parse(localStorage.getItem("users") || "{}");

    if (users[email]) {
        signupMsg.textContent = "Account already exists.";
        return;
    }

    const salt = Math.random().toString(36).substr(2, 8);
    const hash = await sha256(password + salt);

    users[email] = { name, hash, salt };
    localStorage.setItem("users", JSON.stringify(users));

    signupMsg.style.color = "green";
    signupMsg.textContent = "Account created! Redirecting...";

    setTimeout(() => window.location.href = "login.html", 1200);
});
