import { invoke } from "@tauri-apps/api/core";
import {AnimatedSprite} from "pixi.js";

function enableClickThroughs(){
    (async ()=>{
        console.log('Enabling...')
        // Enable click-through (let clicks pass through to desktop/apps beneath)
        await invoke("set_ignore_cursor_events", { ignore: true });
    })()
}


function disableClickThroughs(){
    (async ()=>{
        console.log('Disabling...')
        // Disable click-through (make window interactive)
        await invoke("set_ignore_cursor_events", { ignore: false }); 
    })()
}

// Call once after sprite is set up, and again whenever sprite moves
function updateSpriteBounds(animation : AnimatedSprite) {
    
    async function setNewBounds(animation : AnimatedSprite){
      const bounds = animation.getBounds();
      await invoke("set_sprite_bounds", {
        x: bounds.x,
        y: bounds.y,
        width: bounds.width,
        height: bounds.height
      });
  }

  (async()=>await setNewBounds(animation))()
}


export {
    enableClickThroughs ,
    disableClickThroughs ,
    updateSpriteBounds
}