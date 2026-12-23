const flowerField=document.querySelector("#flowerField");
const flowerCount=24;
function createFlower(index){
const flower=document.createElement("div");
flower.className="flower";
flower.style.setProperty("--height",`${42+(index*17)%48}%`);
flower.style.setProperty("--scale",`${0.68+(index%5)*0.09}`);
flower.style.setProperty("--sway-delay",`${-(index%9)*0.47}s`);
flower.style.setProperty("--sway-duration",`${3.2+(index%5)*0.55}s`);
flower.style.setProperty("--bloom-delay",`${-(index%7)*0.31}s`);
const head=document.createElement("span");
head.className="flower-head";
for(let petalIndex=0;petalIndex<18;petalIndex++){
const petal=document.createElement("span");
petal.className="flower-petal";
petal.style.setProperty("--angle",`${petalIndex*20}deg`);
petal.style.setProperty("--petal-delay",`${-(petalIndex%6)*0.18}s`);
head.append(petal);
}
const center=document.createElement("span");
center.className="flower-center";
head.append(center);
const stem=document.createElement("span");
stem.className="flower-stem";
const leafOne=document.createElement("span");
leafOne.className="flower-leaf";
const leafTwo=document.createElement("span");
leafTwo.className="flower-leaf second";
flower.append(head,stem,leafOne,leafTwo);
return flower;
}
function createDriftingPetals(){
const layer=document.createElement("div");
layer.className="drifting-petals";
layer.setAttribute("aria-hidden","true");
for(let index=0;index<18;index++){
const petal=document.createElement("span");
petal.className="drifting-petal";
petal.style.setProperty("--left",`${(index*37)%100}%`);
petal.style.setProperty("--delay",`${-(index%9)*1.7}s`);
petal.style.setProperty("--duration",`${9+(index%7)*2}s`);
petal.style.setProperty("--size",`${7+(index%4)*3}px`);
layer.append(petal);
}
return layer;
}
function renderFlowers(){
flowerField.replaceChildren(...Array.from({length:flowerCount},(_,index)=>createFlower(index)),createDriftingPetals());
}
