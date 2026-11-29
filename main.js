import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js";

import { GLTFLoader } from "https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/controls/OrbitControls.js";


const swimCreature = [];
const jellyfish = [];
const loader = new GLTFLoader();

let submarine;
const keys = {};

let cameraMode = 1;
 cameraMode = 2;
 cameraMode = 3;

 let  submarineSpeed = 0;
 const acceleration = 0.02;
 const maxSpeed = 2;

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

    
        });

}



scatterAsset("GLB/Rock_Cluster_Large.glb", 35, 800, 8, 0, 0);
scatterAsset("GLB/Rock_Cluster_Small.glb", 45, 800, 6, 0, 0);


scatterAsset("GLB/Staghorn_Coral.glb", 35, 800, 8, 0, 0);
scatterAsset("GLB/Brain_Coral.glb", 30, 800, 7, 0, 0);
scatterAsset("GLB/Coral_Cluster.glb", 30, 800, 7, 0, 0);
scatterAsset("GLB/Table_Coral.glb", 25, 800, 7, 0, 0);


scatterAsset("GLB/Kelp_Tall.glb", 30, 800, 5, 0, 0);
scatterAsset("GLB/Seagrass_Clump.glb", 40, 800, 5, 0, 0);

scatterAsset("GLB/Crab.glb", 35,  15000,  8 , 0, 0);

scatterAsset("GLB/Sea_Star.glb", 40, 15000 , 5,0,0 );

scatterAsset("GLB/Sea_Urchin.glb", 35, 15000, 5, 0, 0);

scatterAsset("GLB/Giant_Clam.glb", 20, 15000, 6, 0, 0);

scatterAsset("GLB/Sea_Fan.glb", 30, 15000, 7, 0, 0);

scatterAsset("GLB/Anemone.glb", 35, 15000, 6, 0, 0);


});

function floatAsset(path, count, spread, height, scale) {

    loader.load(path, (gltf) => {

        const original = gltf.scene;
        
        for (let i = 0; i < count; i++) {

            const creature = original.clone(true);

            creature.position.set(
                (Math.random() - 0.5) * spread,
                height + Math.random() * 100,
                (Math.random() - 0.5) * spread
            );

            creature.scale.multiplyScalar(scale);

            creature.rotation.y = Math.random() * Math.PI * 2;

            scene.add(creature);

               swimCreature.push({
        object:creature,
        speed: 0.5 + Math.random(),
         direction: Math.random() * Math.PI * 2,
        turnSpeed : (Math.random() - 0.5) * 0.4
    });

    if (path.includes("jellyfish")) {
        jellyfish.push({
            object: creature,
            baseY : creature.position.y,
            phase: Math.random() * Math.PI * 2,
            speed: 1 + Math.random()
        });
    }

        }



    })





}

floatAsset("GLB/Fish_School.glb", 50, 15000, -30, 10);

floatAsset("GLB/Fish_Blue.glb", 50, 15000, -30, 10);

floatAsset("GLB/Fish_Yellow.glb", 50, 15000, -30, 10);

floatAsset("GLB/Fish_Striped.glb", 50, 15000, -30, 10);

floatAsset("GLB/Jellyfish.glb", 35, 15000, -50, 8);

floatAsset("GLB/Manta_Ray.glb", 12, 15000, -100, 10);

floatAsset("GLB/Sea_Turtle.glb", 22, 15000, -40, 9);

floatAsset("GLB/Octopus.glb", 18, 15000, -30, 8);

floatAsset("GLB/Seahorse.glb",35, 15000, -20, 8);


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

 if (event.key === "1") cameraMode = 1;
if (event.key === "2") cameraMode = 2;
if (event.key === "3") cameraMode = 3;

});

window.addEventListener("keyup", (event) => {
    keys[event.key.toLowerCase()] = false;
});



function animate() {
   if (submarine ) {
    const speed = 2;

    if (keys["s"]) {submarineSpeed += acceleration;}
     if (keys["w"]) {submarineSpeed -= acceleration; }

         submarineSpeed = THREE.MathUtils.clamp(
            submarineSpeed,
            -maxSpeed,
            maxSpeed
         );

         submarine.translateZ(-submarineSpeed);

      if (keys["d"]) {
         submarine.rotation.y += 0.03;
         submarine.rotation.z = -0.15;
      }

       if (keys["a"]) {submarine.rotation.y -= 0.03;
        submarine.rotation.z = 0.15}

       if (keys["arrowleft"]) submarine.position.x -= speed;
       if (keys["arrowright"]) submarine.position.x += speed;

        if (keys["arrowup"]) submarine.rotation.x += 0.02;
         if (keys["arrowdown"]) submarine.rotation.x -= 0.02;

         if (!keys["a"] && !keys["d"]) {
            submarine.rotation.z *= 0.95;
         }

         if (!keys["w"] && !keys["s"]) {
            submarineSpeed *= 0.98;
         }

   };



if (submarine) {
    const targetPosition = new THREE.Vector3(
        submarine.position.x,
        submarine.position.y + 8,
        submarine.position.z + 25
    );
     if (cameraMode === 1) {

        camera.position.set(

            submarine.position.x,
            submarine.position.y + 8,
            submarine.position.z + 25,

        );

        camera.lookAt(
            submarine.position.x,
            submarine.position.y,
            submarine.position.z,
        );
    } else if (cameraMode === 2) {

        camera.position.set(

            submarine.position.x,
            submarine.position.y + 3,
            submarine.position.z + 5,

        );

        camera.lookAt(
            submarine.position.x,
            submarine.position.y + 3,
            submarine.position.z - 30,
        );

    } else if (cameraMode === 3) {

        camera.position.set(

            submarine.position.x + 40,
            submarine.position.y + 20,
            submarine.position.z + 40,

        );

        camera.lookAt(
            submarine.position.x,
            submarine.position.y,
            submarine.position.z,
        );
    }
}

    requestAnimationFrame(animate);

    renderer.render(scene, camera);


    const  delta = 0.016;

    swimCreature.forEach((fish) => {

        fish.direction += fish.turnSpeed * 0.016;


        fish.object.position.x += 
        Math.cos(fish.direction) * fish.speed ;

        fish.object.position.z += 
        Math.sin(fish.direction) * fish.speed;

        fish.object.rotation.y = fish.direction;
    });
    jellyfish.forEach((jelly) =>{ 

        jelly.object.position.y = 
        jelly.baseY + Math.sin(Date.now()* 0.001 * jelly.speed + jelly.phase) * 5;
    });
}

animate();