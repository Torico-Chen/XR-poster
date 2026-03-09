let video;
let faceMesh;
let faces = [];

let t = 0;
let pg;

let msg = "Don't\nlook\naway";


let canvasW = 700;
let canvasH = 1080;



let lastFaceTime = 0;
let holdTime = 600;



function setup() {

    createCanvas(canvasW, canvasH);

    video = createCapture(VIDEO);
    video.size(width, height);
    video.hide();

    faceMesh = ml5.faceMesh(video, () => {
        console.log("FaceMesh ready");
        detectFace();
    });

    pixelDensity(1);

    pg = createGraphics(width, height);
    pg.pixelDensity(1);

    pg.textSize(width * 0.22);
    pg.textAlign(CENTER, CENTER);
    pg.textLeading(width * 0.25);

}



function detectFace() {

    faceMesh.detect(video).then(results => {

        faces = results;

        if (faces.length > 0) {
            lastFaceTime = millis();
        }

        detectFace();

    });

}



function draw() {

    background(0);


    let faceDetected = millis() - lastFaceTime < holdTime;

    drawNoise(faceDetected);

}



function drawNoise(showText) {

    fill(255, 0, 0);
    noStroke();

    pg.background(0);

    if (showText) {

        pg.fill(255);
        pg.text(msg, width / 2, height / 2);

    }

    pg.loadPixels();

    let step = 14;

    for (let x = 0; x < width; x += step) {
        for (let y = 0; y < height; y += step) {

            let pixelIndex = 4 * (Math.floor(x) + Math.floor(y) * width);
            let brightnessVal = pg.pixels[pixelIndex];

            let d = 0;

            let n = noise(x * 0.01, y * 0.01, t);

            if (brightnessVal > 128) {


                d = step * 0.6 + n * 40;

            } else {


                d = n * 18;

            }

            if (d > 0.5) {
                circle(x, y, d);
            }

        }
    }

    t += 0.03;

}