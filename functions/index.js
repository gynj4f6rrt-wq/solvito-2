const { initializeApp } = require("firebase-admin/app");
const { getFirestore, Timestamp, FieldValue } = require("firebase-admin/firestore");
const { onSchedule } = require("firebase-functions/v2/scheduler");

initializeApp();
const database = getFirestore();

exports.refreshLiveCount = onSchedule(
  {
    schedule: "every 1 minutes",
    timeZone: "Europe/Athens",
    region: "europe-west1",
    maxInstances: 1,
    timeoutSeconds: 60,
    memory: "256MiB"
  },
  async () => {
    const activeSince = Timestamp.fromMillis(Date.now() + 120_000);
    const snapshot = await database
      .collection("livePresence")
      .where("expiresAt", ">", Timestamp.now())
      .count()
      .get();
    const count = snapshot.data().count;
    await database.doc("liveSummary/current").set({
      count,
      updatedAt: FieldValue.serverTimestamp(),
      activeWindowEndsAt: activeSince
    });
  }
);
