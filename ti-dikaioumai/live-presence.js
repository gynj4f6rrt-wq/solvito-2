const firebaseBase = "https://www.gstatic.com/firebasejs/13.5.0/";
const [appSdk, authSdk, firestoreSdk] = await Promise.all([
  import(firebaseBase + "firebase-app.js"),
  import(firebaseBase + "firebase-auth.js"),
  import(firebaseBase + "firebase-firestore.js")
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
const firebaseApp = appSdk.getApps().find((item) => item.name === appName)
  || appSdk.initializeApp(firebaseConfig, appName);
const auth = authSdk.getAuth(firebaseApp);
const database = firestoreSdk.getFirestore(firebaseApp);

const locale = (() => {
  const path = location.pathname;
  if (path.startsWith("/ti-dikaioumai/en/")) return "en";
  if (path.startsWith("/ti-dikaioumai/sq/")) return "sq";
  if (path.startsWith("/ti-dikaioumai/ru/")) return "ru";
  return "el";
})();

const badgeText = {
  el: (count) => count === 1 ? "1 άτομο online τώρα" : count + " άτομα online τώρα",
  en: (count) => count === 1 ? "1 person online now" : count + " people online now",
  sq: (count) => count === 1 ? "1 person online tani" : count + " persona online tani",
  ru: (count) => count === 1 ? "Сейчас онлайн: 1 человек" : "Сейчас онлайн: " + count + " чел."
};

let badge;
let presenceRef;
let heartbeatTimer;
let latestPresence = [];

function mountBadge() {
  const root = document.getElementById("root");
  const heading = root?.querySelector("h1");
  if (!heading) return;
  if (!badge) {
    badge = document.createElement("div");
    badge.id = "td-live-presence";
    badge.setAttribute("role", "status");
    badge.setAttribute("aria-live", "polite");
    badge.setAttribute("aria-atomic", "true");
    badge.hidden = true;
    badge.style.cssText = "display:inline-flex;align-items:center;gap:9px;width:max-content;max-width:100%;box-sizing:border-box;margin:8px 0 14px;padding:8px 13px;border:1px solid #ded7c3;border-radius:999px;background:#fffdf5;color:#292821;font:600 14px/1.35 system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;letter-spacing:0";
    const dot = document.createElement("span");
    dot.setAttribute("aria-hidden", "true");
    dot.style.cssText = "display:inline-block;flex:0 0 9px;width:9px;height:9px;border-radius:50%;background:#20a464;box-shadow:0 0 0 3px #20a4641c";
    const label = document.createElement("span");
    label.dataset.liveCount = "true";
    badge.append(dot, label);
  }
  if (!badge.isConnected) heading.insertAdjacentElement("afterend", badge);
}

function showCount(count) {
  mountBadge();
  const label = badge?.querySelector("[data-live-count]");
  if (!label) return;
  label.textContent = badgeText[locale](count);
  badge.hidden = false;
  badge.style.display = "inline-flex";
}

function countActive(snapshot) {
  const now = Date.now();
  return snapshot.docs.reduce((count, item) => {
    const expiresAt = item.data().expiresAt?.toMillis?.() ?? 0;
    return count + (expiresAt > now ? 1 : 0);
  }, 0);
}

const rootObserver = new MutationObserver(mountBadge);
rootObserver.observe(document.getElementById("root"), { childList: true, subtree: true });
mountBadge();

try {
  await authSdk.setPersistence(auth, authSdk.inMemoryPersistence);
  const { user } = await authSdk.signInAnonymously(auth);
  presenceRef = firestoreSdk.doc(database, "livePresence", user.uid);

  const refreshPresence = () => firestoreSdk.setDoc(presenceRef, {
    lastSeen: firestoreSdk.serverTimestamp(),
    expiresAt: firestoreSdk.Timestamp.fromMillis(Date.now() + 90_000)
  });

  await refreshPresence();
  heartbeatTimer = setInterval(() => {
    if (!document.hidden) refreshPresence().catch(() => {});
  }, 30_000);

  const activeQuery = firestoreSdk.query(
    firestoreSdk.collection(database, "livePresence"),
    firestoreSdk.where("expiresAt", ">", firestoreSdk.Timestamp.now())
  );

  firestoreSdk.onSnapshot(activeQuery, (snapshot) => {
    latestPresence = snapshot;
    showCount(countActive(latestPresence));
  }, () => {
    rootObserver.disconnect();
    badge?.remove();
  });

  const recountTimer = setInterval(() => {
    if (latestPresence) showCount(countActive(latestPresence));
  }, 15_000);

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) refreshPresence().catch(() => {});
  });
  window.addEventListener("pagehide", () => {
    clearInterval(heartbeatTimer);
    clearInterval(recountTimer);
    firestoreSdk.deleteDoc(presenceRef).catch(() => {});
  }, { once: true });
} catch {
  rootObserver.disconnect();
  badge?.remove();
}
