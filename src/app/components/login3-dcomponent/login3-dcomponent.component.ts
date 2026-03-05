import { Component, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import * as THREE from 'three';


@Component({
  selector: 'app-login3-dcomponent',
  standalone: true,
  imports: [],
  templateUrl: './login3-dcomponent.component.html',
  styleUrl: './login3-dcomponent.component.css'
})
export class Login3DComponentComponent {

@ViewChild('canvasContainer', { static: true })
  canvasRef!: ElementRef;

  ngAfterViewInit(): void {

  const scene = new THREE.Scene();

  const width = this.canvasRef.nativeElement.clientWidth;
  const height = this.canvasRef.nativeElement.clientHeight;

  const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
  camera.position.z = 5;

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true
  });

  renderer.setSize(width, height);
  renderer.setClearColor(0x000000, 0); // 👈 totalmente transparente
  this.canvasRef.nativeElement.appendChild(renderer.domElement);

  const geometry = new THREE.BoxGeometry(2, 2, 2);

  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d')!;
  canvas.width = 512;
  canvas.height = 512;

  context.clearRect(0, 0, 512, 512);

  context.fillStyle = 'white';
  context.font = 'bold 120px Arial';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText('Login', 256, 256);

  const texture = new THREE.CanvasTexture(canvas);

  const materials = [
    new THREE.MeshBasicMaterial({ color: 0x00aaff }),
    new THREE.MeshBasicMaterial({ color: 0x00aaff }),
    new THREE.MeshBasicMaterial({ color: 0x00aaff }),
    new THREE.MeshBasicMaterial({ color: 0x00aaff }),
    new THREE.MeshBasicMaterial({ map: texture, color: 0x00aaff }), 
    new THREE.MeshBasicMaterial({ color: 0x00aaff })
  ];

  const cube = new THREE.Mesh(geometry, materials);
  scene.add(cube);

  const animate = () => {
    requestAnimationFrame(animate);

    cube.rotation.x += 0.01;
    cube.rotation.y += 0.01;

    renderer.render(scene, camera);
  };

  animate();
}

}
