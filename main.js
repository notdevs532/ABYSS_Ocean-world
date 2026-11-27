import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js";

import { GLTFLoader } from "https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/controls/OrbitControls.js";


const loader = new GLTFLoader();
let submarine;
const keys = {};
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

orbitControls.enabled = false;

orbitControls.update();


const container =  document.getElementById("scene-container");
container.appendChild(renderer.domElement);

scene.background = new THREE.Color(0x001b2e);

const Light = new THREE.DirectionalLight(0xffffff, 2);
Light.position.set(5, 10, 5);
scene.add(Light);

const ambientLight = new THREE.AmbientLight(0xfffff, 1);
scene.add(ambientLight);


loader.load("underwater-reef/ABYSS_seafloor_terrain.glb", (gltf) => {
    const mainfloor = gltf.scene;
    mainfloor.traverse((child) => {
        if (child.isMesh) {

            child.material = child.material.clone();
            child.material.color.set(0xa6b5a0);
            child.material.roughness = 1;


            const position = child.geometry.attributes.position;
    for(let i = 0 ; i < position.count; i++) {

    const x = position.getX(i);
    const y = position.getY(i);
    const z = position.getZ(i);

    const distance = Math.abs(x);

    if(distance < 20 ) {
        const  depth = (1 - distance / 20) * 15;

        position.setY(i, position.getY(i) - depth);

    }
}

      position.needsUpdate = true;
      child.geometry.computeVertexNormals();
        }
    });

    mainfloor.position.set(0, 100, 0);
    mainfloor.scale.set(10, 10, 10);
    scene.add(mainfloor);

      mainfloor.updateMatrixWorld(true);

      const raycaster = new THREE.Raycaster();

      function scatterAsset(path, count, spread, baseScale) {

        loader.load(path, (gltf) => {
            const original = gltf.scene;

            for (let i = 0; i < count; i++) {
                const object = original.clone(true);
                const x = (Math.random() - 0.5) * spread;
                const z = (Math.random() - 0.5) * spread;
                const size = baseScale * (0.8 + Math.random() * 0.4);

                object.scale.multiplyScalar(size);
                object.rotation.y = Math.random() * Math.PI * 2;

                raycaster.set(
                    new THREE.Vector3(x, 100000, z),
                    new THREE.Vector3(0, -1, 0)
                );

                const hit = raycaster.intersectObject(mainfloor, true);
                if (hit.length > 0) {
                    object.position.set(x, hit[0].point.y, z);
                    scene.add(object);
                }
            }

            console.log("Loaded:", path);
        }, undefined, (error) => {
            console.error("Asset loading failed:", path, error);
        });

}


  scatterAsset("underwater-reef/coral-garden-tile-kit.glb", 65, 1400, 3);

  scatterAsset("underwater-reef/coral-pearl-clam.glb", 12, 1000, 1.5);

 scatterAsset("underwater-reef/glowing-sea-planets.glb", 8, 1000, 1.5);

 scatterAsset("underwater-reef/sunken-coral-airplane.glb", 2, 1800, 2);

  scatterAsset("underwater-reef/coral-throne-room.glb", 1, 1400, 2.5);

  scatterAsset("underwater-reef/mermaid-grotto.glb", 1, 1400, 2);

  scatterAsset("underwater-reef/sunken-pirate-shipwreck.glb", 1, 1800, 2);

  scatterAsset("underwater-reef/sunken-temple-ruines.glb", 1, 1400, 2);

scatterAsset("underwater-reef/undersea-submarine-dock.glb", 1, 1400, 2);

scatterAsset("underwater-reef/undersea-anchor-set.glb", 5, 1200, 1.5);

scatterAsset("underwater-reef/sunken-treasure-set.glb", 8, 1200, 1.5);

scatterAsset("underwater-reef/coral-checkpoint-ring.glb", 3, 1400, 2);


});


scene.fog = new THREE.Fog(0x001b2e,100, 1500);

loader.load("underwater-reef/yellow-submarine.glb", (gltf) => {
    submarine = gltf.scene;

     submarine.scale.set(1,1,1);
    submarine.position.set(0, -10, 0);
    submarine.rotation.x = Math.PI;

    scene.add(submarine);



});

window.addEventListener("keydown",(event) => {
    keys[event.key.toLowerCase()] = true;

});

window.addEventListener("keyup", (event) => {
    keys[event.key.toLowerCase()] = false;
});


function animate() {
   if (submarine ) {
    const speed = 2;

    if (keys["s"]) submarine.position.z += speed;
     if (keys["w"]) submarine.position.z -= speed;

      if (keys["a"]) submarine.position.x -= speed;
       if (keys["d"]) submarine.position.x += speed;

       if (keys["arrowright"]) submarine.position.x -= speed;
       if (keys["arrowleft"]) submarine.position.x += speed;

        if (keys["arrowup"]) submarine.position.y += speed;
         if (keys["arrowdown"]) submarine.position.y -= speed;

   }



if (submarine) {
    const targetPosition = new THREE.Vector3(
        submarine.position.x,
        submarine.position.y + 8,
        submarine.position.z + 25
    );

    camera.position.copy(targetPosition);

    camera.lookAt(
        submarine.position.x,
        submarine.position.y,
        submarine.position.z
    );
}
    requestAnimationFrame(animate);

    renderer.render(scene, camera);
}

animate();