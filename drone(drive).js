const sumo = require("node-sumo");
const drone = sumo.createClient();

drone.connect(() => {
  console.log("Connected to Jumping Sumo!");

  // Optional but recommended: set a posture that allows driving & jumping
  if (typeof drone.postureJumper === "function") {
    drone.postureJumper();
  }

  const SPEED = 50; // 0..100
  const DRIVE_MS = 2000; // 3 seconds
  const TICK_MS = 200; // re-issue command every 200ms

  // Keep sending forward() so the motors don't time out
  const driveInterval = setInterval(() => {
    drone.forward(SPEED);
  }, TICK_MS);

  // Stop after DRIVE_MS
  setTimeout(() => {
    clearInterval(driveInterval);
    drone.stop();
    console.log("Stopped after 3 seconds.");
    // Cleanly disconnect and exit
    if (typeof drone.disconnect === "function") drone.disconnect();
    process.exit(0);
  }, DRIVE_MS);
});
