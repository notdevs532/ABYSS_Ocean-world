import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js";

import { GLTFLoader } from "https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/controls/OrbitControls.js";


const loader = new GLTFLoader();
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camera.position.set(0, 0, 5);

const renderer =  new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);



const orbitControls = new OrbitControls(camera, renderer.domElement);
orbitControls.enableDamping = true;
orbitControls.dampingFactor = 0.05;
orbitControls.minDistance = 0.1;
orbitControls.maxDistance = 200;

orbitControls.target.set(0, 0, 0);
orbitControls.update();


const container =  document.getElementById("scene-container");
container.appendChild(renderer.domElement);

scene.background = new THREE.Color(0x001b2e);

const Light = new THREE.DirectionalLight(0xffffff, 2);
Light.position.set(5, 10, 5);
scene.add(Light);

const ambientLight = new THREE.AmbientLight(0xfffff, 1);
scene.add(ambientLight);


const floorGeometry = new THREE.PlaneGeometry(100, 100);
const floorMaterial = new THREE.MeshStandardMaterial({ color : 0xA88F59});
const floor = new THREE.Mesh(floorGeometry, floorMaterial);
floor.rotation.x = -Math.PI / 2;
scene.add(floor);

const fog = new THREE.Fog(0x001b2e,10, 80);
scene.add(fog);

loader.load("underwater-reef/yellow-submarine.glb", (gltf) => {
    const submarine = gltf.scene;

    scene.add(submarine);
    submarine.scale.set(1,1,1);
    submarine.postion.set(0, 0, 0);

});


function animate() {
    requestAnimationFrame(animate);
    orbitControls.update();
    renderer.render(scene, camera);
}

animate();