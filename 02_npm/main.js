import * as THREE from 'three';

import { WEBGL } from './WebGL.js';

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
    const renderer  = new THREE.WebGLRenderer()
    renderer.setSize(window.innerWidth, window.innerHeight)
    document.body.appendChild(renderer.domElement)

    // MASH 추가하기 + 도형크기 설정 + 도형 색 설정(0x004fff)
    const geometry = new THREE.BoxGeometry(1,1,1)
    const meterial = new THREE.MeshBasicMaterial({color : 0x004fff})

    // 도형 만들기
    const cube = new THREE.Mesh(geometry, meterial);
    scene.add( cube );

    //특정 3d 도형에 애니메이션 적용하기
    // ...existing code...
    function render(time) {
        time *= 0.001;

        // 도형 회전시키기
        cube.rotation.x = time;
        cube.rotation.y = time;

        // 씬을 렌더링
        renderer.render(scene, camera);

        requestAnimationFrame(render);
    }
    requestAnimationFrame(render)
    } 
    else {
        var warning = WEBGL.getWebGLErrorMessage()
        document.body.appendChild(warning)
    }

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
