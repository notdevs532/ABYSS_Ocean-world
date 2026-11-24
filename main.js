import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js";


import { OrbitControls } from "https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/controls/OrbitControls.js";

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

const container =  document.getElementById("scene-container");
container.appendChild(renderer.domElement);


const sphere =  new THREE.SphereGeometry(1,32,32);
const material =  new THREE.MeshBasicMaterial({ color: 0x00ff00 });
const mesh =  new THREE.Mesh(sphere, material);
mesh.position.set(0, 0, 0);
scene.add(mesh);


renderer.render(scene, camera);