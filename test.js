const sequence = require("./sequence.json");

const sumo = require("node-sumo");
const drone = sumo.createClient();

drone.connect(() => {
  console.log("Connected to Jumping Sumo!");

  // Optional but recommended: set a posture that allows driving & jumping
  if (typeof drone.postureJumper === "function") {
    drone.postureJumper();
  }

  const { speed, tick, movements } = sequence;
  const SPEED = speed; // 0..100
  const TICK_MS = tick; // re-issue command every 200ms

  for (let i = 0; i < movements.length; i++) {
    const { action, time } = movements[i];

    function drive(direction, time) {
      const driveInterval = setInterval(() => {
        if (direction === "forward") {
          drone.forward(SPEED);
        } else {
          drone.backward(SPEED);
        }
      }, TICK_MS);

      setTimeout(() => {
        clearInterval(driveInterval);
        drone.stop();
      }, time);
    }

    function turn(direction) {
      if (direction === "left") {
        drone.left(SPEED);
      } else {
        drone.right(SPEED);
      }
    }

    switch (action) {
      case "forward":
        drive(action, time);
        continue;
      case "backward":
        drive(action, time);
        continue;
      case "left":
        turn("left");
        continue;
      case "right":
        turn("right");
        continue;
      default:
        console.log("Error occured");
    }

    if (i === movements.length - 1) {
      drone.disconnect();
      process.exit(0);
    }
  }

  // for (const movement of movements) {
  //     const { action, time } = movement;

  //     function drive(direction, time) {

  //       const driveInterval = setInterval(() => {
  //         if (direction === "forward") {
  //           drone.forward(SPEED)
  //         } else {
  //           drone.backward(SPEED)
  //         }
  //       }, TICK_MS);

  //       setTimeout(() => {
  //         clearInterval(driveInterval);
  //         drone.stop();
  //       }, time)
  //     }

  //     function turn(direction) {
  //       if (direction === "left") {
  //         drone.left(SPEED)
  //       } else {
  //         drone.right(SPEED)
  //       }
  //     }

  //     switch (action) {
  //       case "forward":
  //             drive(action, time)
  //             continue;
  //         case "backward":
  //             drive(action,time)
  //             continue;
  //         case "left":
  //             turn("left")
  //             continue;
  //         case "right":
  //             turn("right")
  //             continue;
  //         default:
  //             console.log("Error occured");
  //     }
  // }
});
