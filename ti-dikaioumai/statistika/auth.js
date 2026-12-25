const firebaseBase = "https://www.gstatic.com/firebasejs/13.5.0/";
const [appSdk, authSdk, databaseSdk] = await Promise.all([
  import(firebaseBase + "firebase-app.js"),
  import(firebaseBase + "firebase-auth.js"),
  import(firebaseBase + "firebase-database.js")
]);
const firebaseConfig = {
  apiKey: "AIzaSyArs_XtPjd_Jrur2a1sMwqyjFCnzK1WxmM",
  authDomain: "solvito-admin.firebaseapp.com",
  projectId: "solvito-admin",
  storageBucket: "solvito-admin.firebasestorage.app",
  messagingSenderId: "733390887070",
  appId: "1:733390887070:web:fa24b6f21627cd78d1438f"
};
const appName = "ti-dikaioumai-live-presence";
const app = appSdk.getApps().find((item) => item.name === appName)
  || appSdk.initializeApp(firebaseConfig, appName);
const auth = authSdk.getAuth(app);
await authSdk.setPersistence(auth, authSdk.inMemoryPersistence);

const gate = document.getElementById("gate");
const dashboard = document.getElementById("dashboard");
const loginButton = document.getElementById("google-login");
const message = document.getElementById("auth-message");

loginButton.addEventListener("click", async () => {
  loginButton.disabled = true;
  message.textContent = "Σύνδεση…";
  try {
    const provider = new authSdk.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    const result = await authSdk.signInWithPopup(auth, provider);
    const user = result.user;
    if (user.email?.toLowerCase() !== "janicenolli602@gmail.com" || !user.emailVerified) {
      await authSdk.signOut(auth);
      throw new Error("Χρειάζεται ο επαληθευμένος λογαριασμός διαχειριστή.");
    }
    message.textContent = "";
    gate.hidden = true;
    dashboard.hidden = false;
    window.__tdStatsUser = user;
    const module = await import("./dashboard.js?v=1");
    await module.startDashboard();
  } catch (error) {
    message.textContent = error?.message || "Δεν έγινε η σύνδεση. Δοκίμασε ξανά.";
    loginButton.disabled = false;
  }
});

document.getElementById("logout").addEventListener("click", async () => {
  await authSdk.signOut(auth);
  dashboard.hidden = true;
  gate.hidden = false;
  loginButton.disabled = false;
  message.textContent = "Έχεις αποσυνδεθεί.";
});
