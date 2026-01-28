// Instagram App configuration
const INSTAGRAM_APP_ID = "YOUR_INSTAGRAM_APP_ID"; // Replace with your Instagram App ID
const REDIRECT_URI = window.location.origin + window.location.pathname; // Current page URL

// DOM elements
const statusDiv = document.getElementById("status");
const userInfoDiv = document.getElementById("user-info");
const loginSection = document.getElementById("login-section");
const loginBtn = document.getElementById("login-btn");
const logoutBtn = document.getElementById("logout-btn");
const userName = document.getElementById("user-name");
const userId = document.getElementById("user-id");
const userPicture = document.getElementById("user-picture");

// Check if user is already logged in (from URL fragment or localStorage)
window.onload = function () {
  const urlParams = new URLSearchParams(window.location.hash.substring(1));
  const accessToken = urlParams.get("access_token");

  if (accessToken) {
    // User has returned from Instagram with access token
    localStorage.setItem("instagram_access_token", accessToken);
    window.history.replaceState({}, document.title, window.location.pathname); // Clean URL
    getUserInfo(accessToken);
  } else if (localStorage.getItem("instagram_access_token")) {
    // User is already logged in
    getUserInfo(localStorage.getItem("instagram_access_token"));
  } else {
    showLoginButton();
  }
};

// Show login button
function showLoginButton() {
  statusDiv.innerHTML = "Please log in with Instagram.";
  userInfoDiv.style.display = "none";
  loginSection.style.display = "block";
}

// Get user information from Instagram API
function getUserInfo(accessToken) {
  fetch(
    `https://graph.instagram.com/me?fields=id,username&access_token=${accessToken}`,
  )
    .then((response) => response.json())
    .then((data) => {
      if (data.error) {
        console.error("Error fetching user info:", data.error);
        showLoginButton();
        return;
      }

      statusDiv.innerHTML = "Welcome! You are logged in.";
      userName.innerHTML = data.username;
      userId.innerHTML = `User ID: ${data.id}`;
      userPicture.src =
        "https://via.placeholder.com/100x100?text=Instagram+User"; // Placeholder image
      userInfoDiv.style.display = "block";
      loginSection.style.display = "none";
    })
    .catch((error) => {
      console.error("Error:", error);
      showLoginButton();
    });
}

// Login with Instagram
loginBtn.addEventListener("click", function () {
  const authUrl = `https://api.instagram.com/oauth/authorize?client_id=${INSTAGRAM_APP_ID}&redirect_uri=${encodeURIComponent(REDIRECT_URI)}&scope=user_profile,user_media&response_type=token`;
  window.location.href = authUrl;
});

// Logout
logoutBtn.addEventListener("click", function () {
  localStorage.removeItem("instagram_access_token");
  showLoginButton();
});
