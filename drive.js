// file: run-sequence.mjs (or .js if "type":"module")
import sumo from "node-sumo";
import sequence from "./sequence.json" with { type: "json" };

const drone = sumo.createClient();
const delay = (ms) => new Promise((res) => setTimeout(res, ms));

drone.connect(async () => {
  console.log("Connected to Jumping Sumo!");

  const { speed, tick, movements } = sequence;

  // Re-issue any command every `tick`
  const keepIssuing = (fn) => setInterval(() => fn(speed), tick);

  const drive = async (direction, duration) => {
    const cmd = 
      direction === "forward"
        ? drone.forward?.bind(drone)
        : drone.backward?.bind(drone);

    const id = keepIssuing(cmd);
    await delay(duration);
    clearInterval(id);
    drone.stop?.();
    await delay(150);
  };

  const turnInPlace = async (direction, duration) => {
    // Try several method names some clients use:
    const cmd =
      direction === "left"
        ? drone.left?.bind(drone)
        : drone.right?.bind(drone);

    const id = keepIssuing(cmd);
    await delay(duration);
    clearInterval(id);
    drone.stop?.();
    await delay(150);
  };

  // Run movements sequentially
  for (const step of movements) {
    const { action, time } = step;

    if (action === "forward" || action === "backward") {
      console.log(`Driving ${action} for ${time} ms...`);
      await drive(action, time);
    } else if (action === "left" || action === "right") {
      const duration = 450; // default turn time
      console.log(`Turning ${action} for ${duration} ms...`);
      await turnInPlace(action, duration);
    } else {
      console.warn(`Unknown action '${action}' — skipping.`);
    }
  }

  
  drone.animationsSpin();
  await delay(1500);

  console.log("Sequence complete. Disconnecting...");
  drone.disconnect?.();
  process.exit(0);
});
