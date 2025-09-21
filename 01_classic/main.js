// 화면 크기 설정
const h_scr = window.innerWidth;
const v_scr = window.innerHeight; 
// 씬 생성
const scene = new THREE.Scene();
// 메인카메라 설정 - 3D객체들이 들어갈 무대를 만듬
const camera = new THREE.PerspectiveCamera( 45, h_scr/v_scr, 0.1, 1000 );
camera.position.z = 5;

// WebGL을 이용해 3D 그래픽을 그릴 렌더러를 만듬. {canvas: canvas} 부분에서 canvas라는 HTML 요소 필요
const renderer = new THREE.WebGLRenderer({canvas: canvas}); 
renderer.setSize( h_scr, v_scr ); 

// 큐브(박스) 생성 - 빨간색 큐브를 3D로 화면에 그린다.
// geometry(뼈대) + material(색/재질) = mesh(실제 오브젝트)
const geometry = new THREE.BoxGeometry(); // 뼈대(구조이자 오브젝트의 모양결정(여기서는 Box))
const material = new THREE.MeshBasicMaterial( { color: 0xff0000 } ); // 염료
const cube = new THREE.Mesh( geometry, material );
scene.add( cube );

// 최종적으로 씬과 카메라를 이용해 화면에 3D 큐브를 그린다.
renderer.render( scene, camera );