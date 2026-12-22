import "./style.css";
import * as Three from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const canvas = document.querySelector(
  "#element-of-domination",
) as HTMLCanvasElement;
const scene = new Three.Scene();
const camera = new Three.PerspectiveCamera(
  45,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
);
const controls = new OrbitControls(camera, canvas);
const renderer = new Three.WebGLRenderer({ canvas });
const ambientLight = new Three.AmbientLight(0xffffff, 2);
const dirLight1 = new Three.DirectionalLight(0xffffff, 2);
const loader = new GLTFLoader();

function anime() {
  controls.update();
  renderer.render(scene, camera);
}

controls.update();
scene.add(ambientLight);
scene.add(dirLight1);

camera.position.x = -1.75;
camera.position.y = 3.5;
camera.position.z = 3.78;

canvas.addEventListener("click", () => console.log(camera.position));

dirLight1.position.set(5, 10, 7.5);

renderer.setAnimationLoop(anime);
renderer.setSize(window.innerWidth, window.innerHeight);

loader.load(
  "./simple_megging.glb",
  (gltf) => {
    scene.add(gltf.scene);
  },
  undefined,
  (error) => {
    console.error("Error loading GLB:", error);
  },
);
