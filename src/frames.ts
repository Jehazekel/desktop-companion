

import {Texture, Assets, Sprite} from "pixi.js";

const spinModules = import.meta.glob( "/src/assets/character/happy/*.png", { //"/src/assets/character/**/*.png"
    eager: true,
    import: "default" 
});

const sleepyModules = import.meta.glob( "/src/assets/character/sleepy/*.png", { 
    eager: true,
    import: "default" 
});

const normalModules = import.meta.glob( "/src/assets/character/normal/south.png", { 
    eager: true,
    import: "default" 
});


// console.log("spin Modules:", spinModules)


async function loadFiles (modules: Record<string, unknown>){
    let allTextures : Texture[]= []
    for(const path of Object.values(modules)){
        console.log(path)
        let imgTexture = await Assets.load(path as string);
        // return Texture.from(path as string);
        allTextures.push(imgTexture)
        
    
    }
    return allTextures
}


const SPIN_FRAMES = await loadFiles(spinModules);
const SLEEP_FRAMES = await loadFiles(sleepyModules);
const NORMAL_FRAMES = await loadFiles(normalModules);


// const frames = [
//   PIXI.Texture.from("//cha8r1.png"),
//   PIXI.Texture.from("/character/happy/char2.png"),
//   PIXI.Texture.from("/character/happy/char3.png"),
// ];

export  {
    NORMAL_FRAMES , 
    SPIN_FRAMES , 
    SLEEP_FRAMES
}