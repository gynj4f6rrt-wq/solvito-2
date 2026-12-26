const firebaseBase = "https://www.gstatic.com/firebasejs/13.5.0/";
const [appSdk, authSdk, databaseSdk] = await Promise.all([
  import(firebaseBase + "firebase-app.js"),
  import(firebaseBase + "firebase-auth.js"),
  import(firebaseBase + "firebase-database.js")
]);

const firebaseConfig = {
  apiKey: "AIzaSyArs_XtPjd_Jrur2a1sMwqyjFCnzK1WxmM",
  authDomain: "solvito-admin.firebaseapp.com",
  databaseURL: "https://solvito-admin-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "solvito-admin",
  storageBucket: "solvito-admin.firebasestorage.app",
  messagingSenderId: "733390887070",
  appId: "1:733390887070:web:fa24b6f21627cd78d1438f"
};
const appName = "ti-dikaioumai-live-presence";
const firebaseApp = appSdk.getApps().find((item) => item.name === appName)
  || appSdk.initializeApp(firebaseConfig, appName);
const auth = authSdk.getAuth(firebaseApp);
const database = databaseSdk.getDatabase(firebaseApp);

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
    vote: "👍 Ναι, με βοήθησε",
    thanks: "✓ Ευχαριστούμε για το like",
    helped: (n) => n === 1 ? "1 άτομο δήλωσε ότι το βοήθησε" : n + " άτομα δήλωσαν ότι τους βοήθησε",
    error: "Δεν καταχωρήθηκε τώρα. Δοκίμασε ξανά."
  },
  en: {
    online: (n) => n === 1 ? "1 person online now" : n + " people online now",
    title: "Your feedback matters",
    subtitle: "Tell us whether this guide was useful.",
    vote: "👍 It helped me",
    thanks: "✓ Thanks for your feedback",
    helped: (n) => n === 1 ? "1 person said it helped" : n + " people said it helped",
    error: "Couldn't save this right now. Please try again."
  },
  sq: {
    online: (n) => n === 1 ? "1 person online tani" : n + " persona online tani",
    title: "Mendimi yt ka rëndësi",
    subtitle: "Na thuaj nëse udhëzuesi të ndihmoi.",
    vote: "👍 Më ndihmoi",
    thanks: "✓ Faleminderit për përgjigjen",
    helped: (n) => n === 1 ? "1 person tha se u ndihmua" : n + " persona thanë se u ndihmuan",
    error: "Nuk u ruajt tani. Provo përsëri."
  },
  ru: {
    online: (n) => n === 1 ? "Сейчас онлайн: 1 человек" : "Сейчас онлайн: " + n + " чел.",
    title: "Ваше мнение важно",
    subtitle: "Расскажите, был ли полезен этот гид.",
    vote: "👍 Да, помогла",
    thanks: "✓ Спасибо за ответ",
    helped: (n) => n === 1 ? "1 человек сказал, что ему помогло" : n + " человек сказали, что им помогло",
    error: "Не удалось сохранить ответ. Попробуйте ещё раз."
  }
};
const copy = messages[locale];
let badge;
let feedback;
let currentUser;
let stopPresence = () => {};
let stopVotes = () => {};

function mount() {
  const root = document.getElementById("root");
  const heading = root?.querySelector("h1");
  const hero = root?.querySelector("main > div.bg-yellow-300");
  if (!heading || !hero) {
    badge?.remove();
    feedback?.remove();
    return;
  }
  if (!badge) {
    badge = document.createElement("div");
    badge.id = "td-live-presence";
    badge.setAttribute("role", "status");
    badge.setAttribute("aria-live", "polite");
    badge.setAttribute("aria-atomic", "true");
    badge.hidden = true;
    badge.style.cssText = "display:inline-flex;align-items:center;gap:9px;width:max-content;max-width:100%;box-sizing:border-box;margin:10px 0 16px;padding:8px 13px;border:1px solid #dce9df;border-radius:999px;background:#f4faf5;color:#1b5131;font:650 13px/1.35 system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;letter-spacing:0";
    const dot = document.createElement("span");
    dot.setAttribute("aria-hidden", "true");
    dot.style.cssText = "display:inline-block;flex:0 0 9px;width:9px;height:9px;border-radius:50%;background:#20a464;box-shadow:0 0 0 3px #20a4641c";
    const label = document.createElement("span");
    label.dataset.liveCount = "true";
    badge.append(dot, label);
  }
  if (!badge.isConnected) heading.insertAdjacentElement("afterend", badge);
  if (!feedback) {
    feedback = document.createElement("section");
    feedback.id = "td-social-proof";
    feedback.setAttribute("aria-label", copy.title);
    feedback.style.cssText = "box-sizing:border-box;width:min(100% - 32px,1120px);margin:18px auto 30px;padding:22px 24px;border:1px solid #e5e9f2;border-radius:20px;background:linear-gradient(135deg,#fff 0%,#fbfcff 100%);box-shadow:0 12px 30px rgba(20,35,75,.07);color:#171a24;font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif";
    const row = document.createElement("div");
    row.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap";
    const left = document.createElement("div");
    left.style.cssText = "display:grid;gap:6px;flex:1 1 240px";
    const title = document.createElement("p");
    title.textContent = copy.title;
    title.style.cssText = "margin:0;font-size:20px;font-weight:760;letter-spacing:-.02em;line-height:1.3";
    const subtitle = document.createElement("p");
    subtitle.textContent = copy.subtitle;
    subtitle.style.cssText = "margin:0;color:#626b7a;font-size:14px;line-height:1.5";
    const total = document.createElement("p");
    total.dataset.helpfulCount = "true";
    total.textContent = copy.helped(0);
    total.style.cssText = "margin:0;color:#3e4758;font-size:13px;font-weight:650;line-height:1.45";
    left.append(title, subtitle, total);
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.helpfulVote = "true";
    button.textContent = copy.vote;
    button.style.cssText = "min-height:46px;padding:11px 18px;border:0;border-radius:12px;background:#214de2;color:#fff;font:700 14px/1.25 system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;cursor:pointer;box-shadow:0 5px 12px rgba(33,77,226,.18);transition:transform .15s ease,background .15s ease";
    button.addEventListener("click", async () => {
      if (!currentUser || button.disabled) return;
      button.disabled = true;
      button.setAttribute("aria-busy", "true");
      try {
        await databaseSdk.set(databaseSdk.ref(database, "helpfulVotes/" + currentUser.uid), true);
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
    online.style.cssText = "margin:15px 0 0;padding:12px 14px;border:1px solid #e8ebf2;border-radius:12px;background:#f7f8fb;color:#3e4758;font-size:13px;font-weight:650;line-height:1.4";
    row.append(left, button);
    feedback.append(row, online);
  }
  if (!feedback.isConnected) hero.insertAdjacentElement("afterend", feedback);
}

const root = document.getElementById("root");
const rootObserver = new MutationObserver(mount);
if (root) rootObserver.observe(root, { childList: true, subtree: true });
mount();

try {
  await authSdk.setPersistence(auth, authSdk.browserLocalPersistence);
  const { user } = await authSdk.signInAnonymously(auth);
  currentUser = user;
  const presenceRoot = databaseSdk.ref(database, "presence/" + user.uid);
  const connectedRef = databaseSdk.ref(database, ".info/connected");
  const stopConnection = databaseSdk.onValue(connectedRef, async (snapshot) => {
    if (snapshot.val() !== true) return;
    try {
      const connectionRef = databaseSdk.push(presenceRoot);
      await databaseSdk.onDisconnect(connectionRef).remove();
      await databaseSdk.set(connectionRef, true);
    } catch (error) {
      console.error("Could not register live presence", error);
    }
  });
  const stopLive = databaseSdk.onValue(databaseSdk.ref(database, "presence"), (snapshot) => {
    const people = snapshot.val() || {};
    const count = Object.keys(people).length;
    mount();
    const label = badge?.querySelector("[data-live-count]");
    if (label) {
      label.textContent = copy.online(count);
      badge.hidden = false;
      badge.style.display = "inline-flex";
    }
    const online = feedback?.querySelector("[data-live-summary]");
    if (online) online.textContent = copy.online(count);
  });
  const stopHelpful = databaseSdk.onValue(databaseSdk.ref(database, "helpfulVotes"), (snapshot) => {
    const count = Object.keys(snapshot.val() || {}).length;
    mount();
    const total = feedback?.querySelector("[data-helpful-count]");
    if (total) total.textContent = copy.helped(count);
    const button = feedback?.querySelector("[data-helpful-vote]");
    if (button && snapshot.child(user.uid).exists()) {
      button.disabled = true;
      button.textContent = copy.thanks;
      button.style.background = "#116b45";
    }
  });
  stopPresence = () => { stopConnection(); stopLive(); };
  stopVotes = stopHelpful;
  window.addEventListener("pagehide", () => {
    rootObserver.disconnect();
    stopPresence();
    stopVotes();
  }, { once: true });
} catch (error) {
  console.error("Could not initialize anonymous counters", error);
  rootObserver.disconnect();
  badge?.remove();
  feedback?.remove();
}
