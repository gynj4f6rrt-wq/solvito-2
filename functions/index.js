const { initializeApp } = require("firebase-admin/app");
const { getFirestore, Timestamp } = require("firebase-admin/firestore");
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
    const [presenceSnapshot, helpfulSnapshot] = await Promise.all([
      database.collection("livePresence")
        .where("expiresAt", ">", Timestamp.now())
        .count()
        .get(),
      database.collection("helpfulVotes").count().get()
    ]);
    await database.doc("liveSummary/current").set({
      count: presenceSnapshot.data().count,
      helpfulCount: helpfulSnapshot.data().count
    });
  }
);
