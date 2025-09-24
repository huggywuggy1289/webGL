import * as THREE from 'three';

import { WEBGL } from './WebGL.js';
import { velocity } from 'three/tsl';


/* 
  과제01_20220625 손재윤
  사용한 Three.js 방법: npm (Vite)

  구현 항목:
  1. 지오메트리 사각큐브와 구 각각 1개
  2. 서로 다른 material (MeshBasicMaterial + MeshNormalMaterial)
  3. 애니메이션 -> 여러각도의 회전 + 좌우 진동
  4. id 기반 캔버스 제거 >> renderer.domElement를 동적 추가
*/

if(WEBGL.isWebGLAvailable()){
    console.log(THREE)

    // SCENE
    const scene = new THREE.Scene()
    // 씬에 색 넣기
    scene.background = new THREE.Color(0x999999)

    //CAMERA = 1
    const camera = new THREE.PerspectiveCamera(
        70,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    )

    // 도형이 안보이는 경우를 대비해 카메라 위치 조장
    camera.position.z = 3

    // RENDERER + 렌더러 사이즈 세팅 + 노출시킬 곳 지정
    const renderer  = new THREE.WebGLRenderer({ antialias: true })
    renderer.setSize(window.innerWidth, window.innerHeight)
    document.body.appendChild(renderer.domElement)

    // MASH 추가하기 + 도형크기 설정 + 도형 색 설정(0x004fff)
    const geometry = new THREE.BoxGeometry(1,1,1)
    const meterial = new THREE.MeshBasicMaterial({color : 0x004fff})

    // 큐브 만들기
    const cube = new THREE.Mesh(geometry, meterial);
    scene.add( cube );

    // 원만들기
    const sphereGeo = new THREE.SphereGeometry(0.6, 32, 16);
    const sphereMat = new THREE.MeshNormalMaterial();
    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    sphere.position.x = 1.2; // 공의 시작 위치
    let velocityX = 0.02; // 공의 이동 속도
    scene.add(sphere);

    //특정 3d 도형에 애니메이션 적용하기
    function render(time) {
        time *= 0.001;

        // 큐브 회전시키기
        cube.rotation.x = time;
        cube.rotation.y = time;

        // 원 회전시키기
        sphere.rotation.x = -time * 0.8;
        sphere.rotation.y = -time * 0.6;

        // 씬을 렌더링
        renderer.render(scene, camera);

        requestAnimationFrame(render);
    }

    // 애니메이션 적용하기(25점)
    function animate() {
        // 큐브
        cube.rotation.x += 0.01;
        cube.rotation.y += 0.01;

        // 원
        sphere.rotation.x += 0.1;
        sphere.rotation.y += 0.1;

        // 원이 화면 내에서 튕겨지는 모션
        sphere.position.x += velocityX;
        const limit = 2.5;
        if(sphere.position.x > limit || sphere.position.x < -limit){
            velocityX = -velocityX;
        }

        renderer.render( scene, camera );
        }
        renderer.setAnimationLoop( animate );

    requestAnimationFrame(render)
    } 
    else {
        var warning = WEBGL.getWebGLErrorMessage()
        document.body.appendChild(warning)
    }


// 애니메이팅 참고: https://carrotweb.tistory.com/296
// function animate() {
//     box1Group.rotation.x += 0.01;
//     box1Group.rotation.y += 0.01;
//     box1Group.rotation.z += 0.01;
//     controls.update();
//     renderer.render(scene, camera);
//     requestAnimationFrame(animate);
// };


// 교안 예시 코드
// 1.
// const h_scr = window.innerWidth;
// const v_scr = window.innerHeight; 
// const scene = new THREE.Scene();
// const camera = new THREE.PerspectiveCamera( 45, h_scr/v_scr, 0.1, 1000 );
// camera.position.z = 5;

// 2.
// const renderer = new THREE.WebGLRenderer({canvas: canvas}); 
// renderer.setSize( h_scr, v_scr ); 

// 3.
// const geometry = new THREE.BoxGeometry();
// const material = new THREE.MeshBasicMaterial( { color: 0xff0000 } );
// const cube = new THREE.Mesh( geometry, material );
// scene.add( cube );
