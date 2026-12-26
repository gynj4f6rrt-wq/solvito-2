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
const messages = {
  el: {
    online: (n) => n === 1 ? "1 άτομο online τώρα" : n + " άτομα online τώρα",
    title: "Σε βοήθησε αυτή η σελίδα;",
    vote: "👍 Με βοήθησε",
    thanks: "✓ Ευχαριστούμε για το like",
    helped: (n) => n === 1 ? "1 άτομο είπε ότι το βοήθησε" : n + " άτομα είπαν ότι τα βοήθησε",
    error: "Δεν καταχωρήθηκε τώρα. Δοκίμασε ξανά."
  },
  en: {
    online: (n) => n === 1 ? "1 person online now" : n + " people online now",
    title: "Did this page help you?",
    vote: "👍 It helped me",
    thanks: "✓ Thanks for your feedback",
    helped: (n) => n === 1 ? "1 person said it helped" : n + " people said it helped",
    error: "Couldn't save this right now. Please try again."
  },
  sq: {
    online: (n) => n === 1 ? "1 person online tani" : n + " persona online tani",
    title: "A të ndihmoi kjo faqe?",
    vote: "👍 Më ndihmoi",
    thanks: "✓ Faleminderit për përgjigjen",
    helped: (n) => n === 1 ? "1 person tha se u ndihmua" : n + " persona thanë se u ndihmuan",
    error: "Nuk u ruajt tani. Provo përsëri."
  },
  ru: {
    online: (n) => n === 1 ? "Сейчас онлайн: 1 человек" : "Сейчас онлайн: " + n + " чел.",
    title: "Вам помогла эта страница?",
    vote: "👍 Да, помогла",
    thanks: "✓ Спасибо за ответ",
    helped: (n) => n === 1 ? "1 человек сказал, что ему помогло" : n + " человек сказали, что им помогло",
    error: "Не удалось сохранить ответ. Попробуйте ещё раз."
  }
};
const copy = messages[locale];
let badge;
let feedback;
let heartbeatTimer;
let latestCount = 0;
let latestHelpfulCount = 0;
let currentUser = null;

function mountBadge() {
  const root = document.getElementById("root");
  const heading = root?.querySelector("h1");
  if (!heading) {
    badge?.remove();
    return;
  }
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
  latestCount = count;
  label.textContent = copy.online(count);
  badge.hidden = false;
  badge.style.display = "inline-flex";
}
function mountFeedback() {
  const root = document.getElementById("root");
  const hero = root?.querySelector("main > div.bg-yellow-300");
  if (!hero) {
    feedback?.remove();
    return;
  }
  if (!feedback) {
    feedback = document.createElement("section");
    feedback.id = "td-social-proof";
    feedback.setAttribute("aria-label", copy.title);
    feedback.style.cssText = "box-sizing:border-box;width:min(100% - 32px,1120px);margin:18px auto 28px;padding:20px 22px;border:1px solid #e8e3d6;border-radius:20px;background:#fff;box-shadow:0 8px 24px #1515150a;color:#171717;font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif";
    const row = document.createElement("div");
    row.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap";
    const left = document.createElement("div");
    left.style.cssText = "display:grid;gap:7px";
    const title = document.createElement("p");
    title.textContent = copy.title;
    title.style.cssText = "margin:0;font-size:18px;font-weight:750;line-height:1.35";
    const total = document.createElement("p");
    total.dataset.helpfulCount = "true";
    total.textContent = copy.helped(0);
    total.style.cssText = "margin:0;color:#57534e;font-size:14px;line-height:1.45";
    left.append(title, total);
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.helpfulVote = "true";
    button.textContent = copy.vote;
    button.style.cssText = "min-height:46px;padding:10px 17px;border:0;border-radius:13px;background:#214de2;color:#fff;font:700 15px/1.25 system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;cursor:pointer";
    button.addEventListener("click", async () => {
      if (!currentUser || button.disabled) return;
      button.disabled = true;
      button.setAttribute("aria-busy", "true");
      try {
        await firestoreSdk.setDoc(
          firestoreSdk.doc(database, "helpfulVotes", currentUser.uid),
          { createdAt: firestoreSdk.serverTimestamp() }
        );
        try { localStorage.setItem("td-helpful-voted-v1", "yes"); } catch {}
        button.textContent = copy.thanks;
        button.style.background = "#116b45";
      } catch (error) {
        console.error("Could not save helpful vote", error);
        button.disabled = false;
        button.removeAttribute("aria-busy");
        button.title = copy.error;
      }
    });
    const online = document.createElement("p");
    online.dataset.liveSummary = "true";
    online.style.cssText = "margin:15px 0 0;padding-top:13px;border-top:1px solid #eeece6;color:#4b5563;font-size:13px;font-weight:650";
    row.append(left, button);
    feedback.append(row, online);
  }
  if (!feedback.isConnected) hero.insertAdjacentElement("afterend", feedback);
  const online = feedback.querySelector("[data-live-summary]");
  if (online) online.textContent = copy.online(latestCount);
  const helped = feedback.querySelector("[data-helpful-count]");
  if (helped) helped.textContent = copy.helped(latestHelpfulCount);
  const vote = feedback.querySelector("[data-helpful-vote]");
  if (vote) {
    let voted = false;
    try { voted = localStorage.getItem("td-helpful-voted-v1") === "yes"; } catch {}
    if (voted) {
      vote.disabled = true;
      vote.textContent = copy.thanks;
      vote.style.background = "#116b45";
    } else if (!vote.hasAttribute("aria-busy")) {
      vote.disabled = false;
      vote.textContent = copy.vote;
      vote.style.background = "#214de2";
    }
  }
}

const root = document.getElementById("root");
const rootObserver = new MutationObserver(() => {
  mountBadge();
  mountFeedback();
});
if (root) rootObserver.observe(root, { childList: true, subtree: true });
mountBadge();
mountFeedback();

try {
  await authSdk.setPersistence(auth, authSdk.inMemoryPersistence);
  const { user } = await authSdk.signInAnonymously(auth);
  currentUser = user;
  const presenceRef = firestoreSdk.doc(database, "livePresence", user.uid);
  const refreshPresence = () => firestoreSdk.setDoc(presenceRef, {
    lastSeen: firestoreSdk.serverTimestamp(),
    expiresAt: firestoreSdk.Timestamp.fromMillis(Date.now() + 90_000)
  });
  await refreshPresence();
  heartbeatTimer = setInterval(() => {
    if (!document.hidden) refreshPresence().catch(() => {});
  }, 30_000);

  const summaryRef = firestoreSdk.doc(database, "liveSummary", "current");
  const unsubscribe = firestoreSdk.onSnapshot(summaryRef, (snapshot) => {
    if (snapshot.exists()) {
      const data = snapshot.data();
      const count = data.count;
      if (Number.isInteger(count) && count >= 0) showCount(count);
      const helpfulCount = data.helpfulCount;
      if (Number.isInteger(helpfulCount) && helpfulCount >= 0) {
        latestHelpfulCount = helpfulCount;
        mountFeedback();
      }
    }
  }, () => {
    rootObserver.disconnect();
    badge?.remove();
    feedback?.remove();
  });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) refreshPresence().catch(() => {});
  });
  window.addEventListener("pagehide", () => {
    clearInterval(heartbeatTimer);
    unsubscribe();
    firestoreSdk.deleteDoc(presenceRef).catch(() => {});
  }, { once: true });
} catch {
  rootObserver.disconnect();
  badge?.remove();
  feedback?.remove();
}
