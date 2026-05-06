const API_BASE_URL = "https://api.freeapi.app/api/v1/users";

// Helper to show notifications
function showNotification(message, isSuccess = true) {
    const notificationArea = document.getElementById("notification-area");
    if (!notificationArea) return;
    
    notificationArea.classList.remove("hidden");
    
    const bgClass = isSuccess ? "bg-green-100" : "bg-red-100";
    const borderClass = isSuccess ? "border-green-400" : "border-red-400";
    const textClass = isSuccess ? "text-green-700" : "text-red-700";
    
    notificationArea.innerHTML = `
        <div class="${bgClass} border ${borderClass} ${textClass} px-4 py-3 rounded relative mb-2" role="alert">
            <span class="block sm:inline">${message}</span>
        </div>
    `;

    // Auto-hide after 3 seconds
    setTimeout(() => {
        notificationArea.classList.add("hidden");
    }, 3000);
}

// 1. Registration Flow
const registrationForm = document.getElementById("registration-form");
if (registrationForm) {
    registrationForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        // Get values properly
        const username = document.getElementById("reg-username").value;
        const email = document.getElementById("reg-email").value;
        const password = document.getElementById("reg-password").value;
        const role = document.getElementById("reg-role").value;

        const formData = { username, email, password, role };

        try {
            const response = await fetch(`${API_BASE_URL}/register`, {
                method: "POST",
                headers: { 'Content-Type': "application/json" },
                body: JSON.stringify(formData)
            });
            const data = await response.json();

            if (response.ok && data.success) {
                showNotification("Registration successful! Redirecting to login...", true);
                setTimeout(() => {
                    window.location.href = "login.html";
                }, 1500);
            } else {
                showNotification(data.message || "Registration Failed", false);
            }
        } catch (error) {
            showNotification("Error during registration", false);
        }
    });
}

// 2. Login Flow
const loginForm = document.getElementById("login-form");
if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const username = document.getElementById("login-username").value;
        const password = document.getElementById("login-password").value;

        try {
            const response = await fetch(`${API_BASE_URL}/login`, {
                method: "POST",
                headers: { 'Content-Type': "application/json" },
                // Important: Need to include credentials for sessions/cookies
                credentials: "include", 
                body: JSON.stringify({ username, password })
            });
            const data = await response.json();

            if (response.ok && data.success) {
                showNotification("Login successful!", true);
                setTimeout(() => {
                    window.location.href = "profile.html";
                }, 1000);
            } else {
                showNotification(data.message || "Login Failed", false);
            }
        } catch (error) {
            showNotification("Error during login", false);
        }
    });
}

// 3. Profile Flow (Get Current User)
const profileNameDisplay = document.getElementById("profile-name-display");
if (profileNameDisplay) {
    // We are on the profile page, let's fetch current user info
    async function loadUserProfile() {
        try {
            const response = await fetch(`${API_BASE_URL}/current-user`, {
                method: "GET",
                headers: { 'Accept': "application/json" },
                credentials: "include",
            });
            
            const data = await response.json();

            if (response.ok && data.success) {
                const user = data.data;
                document.getElementById("profile-name-display").textContent = user.username;
                document.getElementById("profile-role-display").textContent = user.role;
                document.getElementById("profile-username").textContent = user.username;
                document.getElementById("profile-email").textContent = user.email;
                document.getElementById("profile-role").textContent = user.role;
            } else {
                // If unauthorized or error, redirect back to login
                window.location.href = "login.html";
            }
        } catch (error) {
            console.error("Failed to load profile", error);
            window.location.href = "login.html";
        }
    }
    
    // Call the function on load
    loadUserProfile();
}

// 4. Logout Flow
const logoutBtn = document.getElementById("logout-btn");
if (logoutBtn) {
    logoutBtn.addEventListener("click", async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(`${API_BASE_URL}/logout`, {
                method: "POST", // Needs to be POST for FreeAPI logout
                headers: { 'Accept': "application/json" },
                credentials: "include",
            });
            
            if (response.ok) {
                window.location.href = "login.html";
            } else {
                showNotification("Failed to logout.", false);
            }
        } catch (error) {
            showNotification("Error during logout.", false);
        }
    });
}