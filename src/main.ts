import { invoke } from "@tauri-apps/api/core";
import * as PIXI from "pixi.js";
import { NORMAL_FRAMES, SLEEP_FRAMES, SPIN_FRAMES } from "./frames";
import { disableClickThroughs, enableClickThroughs, updateSpriteBounds } from "./rustHandlers";

import { listen } from '@tauri-apps/api/event';

// let greetInputEl: HTMLInputElement | null;
// let greetMsgEl: HTMLElement | null;

// async function greet() {
//   if (greetMsgEl && greetInputEl) {
//     // Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
//     greetMsgEl.textContent = await invoke("greet", {
//       name: greetInputEl.value,
//     });
//   }
// }

// window.addEventListener("DOMContentLoaded", () => {
//   greetInputEl = document.querySelector("#greet-input");
//   console.log(greetInputEl)
//   greetMsgEl = document.querySelector("#greet-msg");
//   document.querySelector("#greet-form")?.addEventListener("submit", (e) => {
//     e.preventDefault();
//     greet();
//   });
// });





// create PIXI
const app = new PIXI.Application();

await app.init({
  // width: 800,
  // height: 600,
  // backgroundColor: 'transparent',
  width: window.innerWidth,
  height: window.innerHeight,
  backgroundAlpha: 0,        // transparent background
  resolution: window.devicePixelRatio || 1,
  autoDensity: true,
});

// await PIXI.Assets.load("src/assets/character/spritesheet.json");


// On init — start in click-through mode


function main(){
  // disableClickThroughs()
  let isOverSprite = false;
  
  const container = document.getElementById("game-container");

  if (!container) {
    throw new Error("Container not found");
  }
  const canvasElement = app.canvas
  // canvasElement.height = '100%'
  // canvasElement.width = '100%'
  container.appendChild(canvasElement);

  function setAnimation(oldAnimation: PIXI.AnimatedSprite | undefined, frames: PIXI.Texture[], animationSpeed: number= 0.15) {
    console.log('Setting Animation...', frames)
    
    const animation = new PIXI.AnimatedSprite(frames);
  
    animation.x = app.screen.width / 2;
    animation.y = app.screen.height / 2;
    animation.anchor.set(0.5);  // centers the sprite
    animation.textures = frames;
    animation.animationSpeed = animationSpeed;
    animation.play();
    
    
    animation.eventMode = "static";
    animation.cursor = "pointer";

    

    // call on change of position
    // updateSpriteBounds(animation);
    
    if(oldAnimation)
      app.stage.removeChildren();
    
    app.stage.addChild(animation);
    return animation
  }
  // const anim = new PIXI.AnimatedSprite(sheet.animations["idle"]);
  console.log("Frames loaded:", frames.length);
  
  
  let anim : PIXI.AnimatedSprite | undefined =  setAnimation(undefined, NORMAL_FRAMES) ;
  

  function spin(){
    let newAnim = setAnimation(anim, SPIN_FRAMES)
    anim = newAnim
  }
  

  function idle(){
    let newAnim = setAnimation(anim, NORMAL_FRAMES)
    anim = newAnim
  }

  // if(!anim)
  //   idle();


  // Listen on the sprite itself for mouseover events
  
  app.stage.eventMode = "static";
  app.stage.hitArea = app.screen;

  
  // block click throughs
  // anim?.on("mouseenter", async () => {
  //   isOverSprite = true;
  //   console.log('Entering...')
  //   spin();
    
  //   disableClickThroughs()
  // });
  
  // //allow click throughs
  // anim?.on("mouseleave", async () => {
  //   isOverSprite = false;
  //   console.log('Leaving...')
  //   // setAnimation(SLEEP_FRAMES);
  //   idle();
  //   enableClickThroughs()
  // });
      
//   app.stage.on('pointermove', (e) => {
//     if(!anim) return 
//   const over = anim.getBounds().containsPoint(
//     e.global.x,
//     e.global.y
//   );

//   if (over && !isOverSprite) {
//     isOverSprite = true;
//     spin();
//     disableClickThroughs();
//   } else if (!over && isOverSprite) {
//     isOverSprite = false;
//     idle();
//     enableClickThroughs();
//   }
// });




  // Call whenever sprite moves
  // app.ticker.add(() => {
  //   if (isWalking) {
  //     anim.x += speed * direction;
  //     updateSpriteBounds(); // keep Rust in sync
  //     // ... rest of movement logic
  //   }
  // });

  
  listen('pet-enter', () => {
    console.log('entered')
    spin();
  });

  listen('pet-leave', () => {
    
    console.log('left')
    idle();
  });

  // window.addEventListener("resize", () => {
  //   app.renderer.resize(container.clientWidth, container.clientHeight);
  // });
};


main();

// const desktopAppWindow = getCurrentWindow();
// Ignore clicks (turn click-through ON)
// await desktopAppWindow.setIgnoreCursorEvents(true);

// Capture clicks again (turn click-through OFF)
// await desktopAppWindow.setIgnoreCursorEvents(false);