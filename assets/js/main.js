const revealButton=document.querySelector("#revealButton");
const intro=document.querySelector("#inicio");
const garden=document.querySelector("#jardin");
revealButton.addEventListener("click",()=>{renderFlowers();intro.hidden=true;garden.hidden=false;garden.scrollIntoView({behavior:"smooth",block:"center"})});
const backButton=document.querySelector("#backButton");
const petalAtmosphere=document.querySelector("#petalAtmosphere");
function createAmbientPetal(){const petal=document.createElement("span");const duration=12+Math.random()*13;petal.className="ambient-petal";petal.style.setProperty("--left",`${Math.random()*100}%`);petal.style.setProperty("--size",`${7+Math.random()*10}px`);petal.style.setProperty("--duration",`${duration}s`);petal.style.setProperty("--delay",`${-Math.random()*duration}s`);petal.style.setProperty("--drift",`${-90+Math.random()*180}px`);petalAtmosphere.append(petal);}
for(let index=0;index<22;index++)createAmbientPetal();
backButton.addEventListener("click",()=>{garden.hidden=true;intro.hidden=false;window.scrollTo({top:0,behavior:"smooth"});});
