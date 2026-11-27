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


function scatterAsset(path, count, spread, baseScale, centerX = 0, centerZ = 0) {

        loader.load(path, (gltf) => {
            const original = gltf.scene;


            const  terrianBounds = new THREE.Box3().setFromObject(mainfloor);
            const terrianSize = new THREE.Vector3();
            terrianBounds.getSize(terrianSize);

            for (let i = 0; i < count; i++) {
                const object = original.clone(true);

                let x,  z;

                if (centerX === 0 && centerZ === 0) {
                  
                    x = terrianBounds.min.x + Math.random() * terrianSize.x;
                    z = terrianBounds.min.z + Math.random() * terrianSize.z;
              
                } else {
                  x =  centerX +(Math.random() - 0.5) * spread;
                 z = centerZ + (Math.random() - 0.5) * spread;
                }
              
                const size = baseScale * (0.8 + Math.random() * 0.4);

                object.scale.multiplyScalar(size);
                object.rotation.y = Math.random() * Math.PI * 2;

                raycaster.set(
                    new THREE.Vector3(x, terrianBounds.max.y + 1000, z),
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


scatterAsset("GLB/Rock_Cluster_Large.glb", 500, 15800, 8, 0, 0);

scatterAsset("GLB/Staghorn_Coral.glb", 520, 15000, 8, 0, 0);

scatterAsset("GLB/Brain_Coral.glb", 495, 14800, 7, 0, 0);

scatterAsset("GLB/Kelp_Tall.glb", 500, 12000, 5, 0, 0);

scatterAsset("GLB/Sea_Fan.glb", 530, 14500, 7, 0, 0);

scatterAsset("GLB/Seagrass_Clump.glb", 405, 15050, 5, 0,0);

scatterAsset("GLB/Coral_Cluster.glb", 500, 14800, 7, 0, 0);

scatterAsset("GLB/Plate_Coral.glb", 497, 14000, 7, 0, 0);

scatterAsset("GLB/Tube_Sponges.glb", 500, 15000, 6, 0, 0);

scatterAsset("GLB/Anemone.glb", 430, 14300, 6, 0, 0);

scatterAsset("GLB/Sea_Urchin.glb", 502, 14500, 7, 0, 0);

scatterAsset("GLB/Shell_Set.glb", 500,14900, 8, 0, 0);

scatterAsset("GLB/Amphora_Pair.glb", 500, 14550, 4, 500, 300);

scatterAsset("GLB/Barrel.glb", 440, 15050, 4, 500, 300);

scatterAsset("GLB/Cannon.glb", 525, 15200, 3, 500, 300);

scatterAsset("GLB/Diving_Helmet.glb", 504, 15700, 4, 500, 300);

scatterAsset("GLB/Message_Bottle.glb", 505, 15600, 4, 500, 300);

scatterAsset("GLB/Rock_Cluster_Small.glb", 502, 14800, 6, 0, 0);

scatterAsset("GLB/Broken_Mast.glb", 505,14500, 3, 500, 300);

scatterAsset("GLB/Anchor.glb", 505, 15500, 3, 500, 300);

scatterAsset("GLB/Treasure_Chest.glb", 500, 14800, 3, 500, 300);

scatterAsset("GLB/Giant_Clam.glb", 409,14300, 4, 0, 0);

scatterAsset("GLB/Sea_Urchin.glb", 505, 14600, 4, 0, 0);

scatterAsset("GLB/Sea_Star.glb",497,15500, 5, 0, 0);

scatterAsset("GLB/Shell_Set.glb", 500, 15200, 4, 0, 0);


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