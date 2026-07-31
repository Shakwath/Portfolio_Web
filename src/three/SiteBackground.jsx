import React, { useMemo, useRef, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";



/* ==========================
   AI PARTICLE NETWORK
========================== */

function NeuralParticles({ mouse, scroll }) {

  const pointsRef = useRef();
  const linesRef = useRef();


  const count = 220;



  const positions = useMemo(()=>{

    const arr = new Float32Array(count*3);

    for(let i=0;i<count;i++){

      const radius =
      2 + Math.random()*5;


      const angle =
      Math.random()*Math.PI*2;


      arr[i*3] =
      Math.cos(angle)*radius;


      arr[i*3+1] =
      (Math.random()-0.5)*6;


      arr[i*3+2] =
      Math.sin(angle)*radius;

    }


    return arr;


  },[]);




  useFrame((state,delta)=>{


    if(!pointsRef.current)
    return;



    const t =
    state.clock.elapsedTime;



    pointsRef.current.rotation.y +=
    delta*0.02;



    pointsRef.current.position.y =
    Math.sin(t*0.4)*0.2
    -
    scroll.current*2;



    pointsRef.current.position.x +=

    (
      mouse.current.x*0.3 -
      pointsRef.current.position.x

    )*0.01;



  });



return (

<points ref={pointsRef}>


<bufferGeometry>

<bufferAttribute

attach="attributes-position"

count={count}

array={positions}

itemSize={3}

/>


</bufferGeometry>



<pointsMaterial

color="#22D3EE"

size={0.035}

transparent

opacity={0.45}

/>



</points>


);

}







/* ==========================
      ENERGY CORE
========================== */


function EnergyCore({scroll,mouse}){


const core = useRef();

const ring = useRef();



useFrame((state,delta)=>{


const t =
state.clock.elapsedTime;



if(core.current){


core.current.rotation.y +=
delta*0.25;


core.current.rotation.x =
Math.sin(t*0.5)*0.3;



core.current.position.y +=

(
-scroll.current*4 -
core.current.position.y

)*0.02;



core.current.rotation.z +=
mouse.current.x*0.002;


}



if(ring.current){

ring.current.rotation.z +=
delta*0.15;

}


});




return (

<group
position={[4,0,-5]}
>


<mesh ref={core}>


<icosahedronGeometry

args={[1.4,2]}

/>


<meshBasicMaterial

color="#10B981"

wireframe

transparent

opacity={0.25}

/>


</mesh>





<mesh ref={ring}>


<torusGeometry

args={[
2,
0.008,
16,
150
]}

/>


<meshBasicMaterial

color="#22D3EE"

transparent

opacity={0.25}

/>


</mesh>



</group>

);


}







/* ==========================
      SMALL GRID
========================== */


function SoftGrid(){


return (

<gridHelper

args={[

18,

35,

"#0f766e",

"#082f3b"

]}

position={[0,-4,-8]}

scale={[1,0.35,1]}

material-opacity={0.08}

material-transparent={true}

/>


);


}








/* ==========================
       CAMERA
========================== */


function CameraMove({mouse}){


const {camera}=useThree();



useFrame(()=>{


camera.position.x +=

(
mouse.current.x*0.4 -
camera.position.x

)*0.02;



camera.position.y +=

(
-mouse.current.y*0.25 -
camera.position.y

)*0.02;



camera.lookAt(0,0,0);


});



return null;


}







/* ==========================
       MAIN
========================== */


export default function SiteBackground(){


const mouse =
useRef({
x:0,
y:0
});


const scroll =
useRef(0);





useEffect(()=>{


const move=(e)=>{


mouse.current={

x:
(e.clientX/window.innerWidth)*2-1,


y:
(e.clientY/window.innerHeight)*2-1

};


};



const scrolling=()=>{


scroll.current =
window.scrollY /
(
document.body.scrollHeight -
window.innerHeight
);


};



window.addEventListener(
"pointermove",
move
);


window.addEventListener(
"scroll",
scrolling
);



return()=>{


window.removeEventListener(
"pointermove",
move
);


window.removeEventListener(
"scroll",
scrolling
);



};


},[]);






return (

<div

className="
fixed
inset-0
z-0
pointer-events-none
overflow-hidden
bg-[#020617]
"

>


<Canvas

camera={{

position:[0,0,8],

fov:55

}}

gl={{

alpha:true,

antialias:true

}}

>



<fog

attach="fog"

args={[
"#020617",
7,
25
]}

/>



<ambientLight intensity={0.3}/>



<SoftGrid/>



<NeuralParticles

mouse={mouse}

scroll={scroll}

/>



<EnergyCore

mouse={mouse}

scroll={scroll}

/>



<CameraMove

mouse={mouse}

/>



</Canvas>





{/* soft color atmosphere */}

<div

className="
absolute
inset-0
bg-gradient-to-br
from-cyan-500/5
via-transparent
to-emerald-500/5
"

/>


</div>


);

}