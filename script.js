import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.166.1/build/three.module.js";

const scene = new THREE.Scene();

let journeyStarted = false;
let speed = 0;

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);

// ---------------- EARTH ----------------

const geometry = new THREE.SphereGeometry(0.65, 64, 64);

const loader = new THREE.TextureLoader();
const earthTexture = loader.load("texture/earth.jpg");

const material = new THREE.MeshPhongMaterial({
    map: earthTexture,
    shininess: 35
});

const earth = new THREE.Mesh(geometry, material);
earth.position.set(0, -1.5, 0);
scene.add(earth);

// ---------------- ATMOSPHERE ----------------

const glowGeometry = new THREE.SphereGeometry(0.70, 64, 64);

const glowMaterial = new THREE.MeshBasicMaterial({
    color: 0x7fdfff,
    transparent: true,
    opacity: 0.3
});

const glow = new THREE.Mesh(glowGeometry, glowMaterial);
glow.position.copy(earth.position);
scene.add(glow);

// ---------------- STARS ----------------

const starsGeometry = new THREE.BufferGeometry();
const vertices = [];

for (let i = 0; i < 8000; i++) {

    vertices.push(
        (Math.random() - 0.5) * 1000,
        (Math.random() - 0.5) * 1000,
        (Math.random() - 0.5) * 1000
    );

}

starsGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(vertices, 3)
);

const starsMaterial = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.8,
    transparent: true
});

const stars = new THREE.Points(starsGeometry, starsMaterial);
scene.add(stars);

// ---------------- SUN ----------------

const sunGeometry = new THREE.SphereGeometry(2.5, 64, 64);

const sunMaterial = new THREE.MeshBasicMaterial({
    color: 0xffdd66
});

const sun = new THREE.Mesh(sunGeometry, sunMaterial);
sun.position.set(20, 8, -30);
scene.add(sun);

// ---------------- LIGHTS ----------------

const sunLight = new THREE.PointLight(0xffffff, 25);
sunLight.position.set(20, 8, -30);
scene.add(sunLight);

scene.add(new THREE.AmbientLight(0xffffff, 2));

// ---------------- CAMERA ----------------

camera.position.set(0, 0, 3);
camera.lookAt(0, -1.5, 0);

// ---------------- BUTTON ----------------

const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", () => {

    document.getElementById("ui").style.transition = "1s";
    document.getElementById("ui").style.opacity = "0";

    journeyStarted = true;

});

// ---------------- ANIMATION ----------------

function animate() {

    requestAnimationFrame(animate);

    earth.rotation.y += 0.0005;
    glow.rotation.y += 0.0005;

    earth.position.y = -1.5 + Math.sin(Date.now() * 0.001) * 0.05;
    glow.position.y = earth.position.y;

    stars.rotation.y += 0.0001;

    starsMaterial.opacity = 0.8 + Math.sin(Date.now() * 0.002) * 0.2;

    if (journeyStarted) {

        speed += 0.01;

        // Earth slowly moves away
        earth.position.z -= speed;
        glow.position.z = earth.position.z;

        // Earth slowly shrinks
        earth.scale.multiplyScalar(0.999);
        glow.scale.copy(earth.scale);

        // Faster stars
        stars.rotation.y += 0.002;

    }

    renderer.render(scene, camera);

}

animate();

// ---------------- RESIZE ----------------

window.addEventListener("resize", () => {

    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);

});