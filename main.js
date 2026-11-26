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


loader.load("underwater-reef/ABYSS_seafloor_terrain.glb", (gltf) => {
    const mainfloor = gltf.scene;
    mainfloor.traverse((child) => {
        if (child.isMesh) {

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

 scatterAsset("underwater-reef/sunken-coral-airplane.glb", 4, 1800, 2);

    scatterAsset("underwater-reef/coral-garden-tile-kit.glb", 65,1400, 3);

    scatterAsset("underwater-reef/coral-checkpoint-ring.glb", 4, 1400, 2.5);

     scatterAsset("underwater-reef/coral-throne-room.glb", 4, 1400, 2.5);

     scatterAsset("underwater-reef/coral-pearl-clam.glb", 4, 1400, 2.5);

     scatterAsset("underwater-reef/coral-squid-on-mast.glb", 4, 1400, 2.5);

     scatterAsset("underwater-reef/glowing-sea-planets.glb", 4, 1400, 2.5);

      scatterAsset("underwater-low-poly-jellyfish-set.glb", 4, 1400, 2.5);

       scatterAsset("underwater-reef/mermaid-grotto.glb", 4, 1400, 2.5);

        scatterAsset("underwater-reef/undersea-anchor-set.glb", 4, 1400, 2.5);

         scatterAsset("underwater-reef/sunken-pirate-shipwreck.glb", 4, 1400, 2.5);

          scatterAsset("underwater-reef/sunken-temple-ruines.glb", 4, 1400, 2.5);

           scatterAsset("underwater-reef/sunken-treasure-set.glb", 4, 1400, 2.5);

            scatterAsset("underwater-reef/undersea-cave-tunnel-kit.glb", 4, 1400, 2.5);
     

             scatterAsset("underwater-reef/undersea-submarine-dock.glb", 4, 1400, 2.5);

              scatterAsset("underwater-reef/undersea-volcano-vent.glb", 4, 1400, 2.5);
});


scene.fog = new THREE.Fog(0x001b2e,100, 1500);

loader.load("underwater-reef/yellow-submarine.glb", (gltf) => {
    const submarine = gltf.scene;

    scene.add(submarine);
    submarine.scale.set(1,1,1);
    submarine.position.set(0, 10, 0);


});


function animate() {
    requestAnimationFrame(animate);
    orbitControls.update();
    renderer.render(scene, camera);
}

animate();