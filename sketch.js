let video;
let detector;
let detections = [];

// Request the back camera
const constraints = {
  audio: false,
  video: {
    facingMode: { exact: "environment" }, // forces back camera
  },
};

function preload() {
  detector = ml5.objectDetection("cocossd");
  console.log("uuu");
}

function gotDetections(results) {
  detections = results;

  console.log(detections);
}

function setup() {
  createCanvas(640, 480);

  video = createCapture(constraints, () => {
    console.log("camera ready");
  });
  video.size(width, height);
  video.hide();

  detector.detectStart(video, gotDetections);
}

function draw() {
  image(video, 0, 0);

  for (let i = 0; i < detections.length; i += 1) {
    let detection = detections[i];

    if (detection.label !== "person") {
      // Draw bounding box
      stroke(0, 255, 0);
      strokeWeight(4);
      noFill();
      rect(detection.x, detection.y, detection.width, detection.height);

      // Draw label
      noStroke();
      fill(255);
      textSize(24);
      //text(detection.label, detection.x + 10, detection.y + 24);
      text("pulire pls :)", detection.x + 10, detection.y + 24);
    }
  }
}
