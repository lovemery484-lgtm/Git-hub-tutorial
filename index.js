const headers=document.getElementsByClassName("header");
headers[0].style.color="white";
headers[0].style.height="60px";
headers[0].style.Top="0px";
headers[0].style.left="0";
headers[0].style.fontFamily="Arial, sans-serif";
headers[0].style.backgroundColor="#190cd1ff";
headers[0].style.display="flex";
headers[0].style.Top='0';
headers[0].style.flexdirection="column";
headers[0].style.justifyContent="space-between";
headers[0].style.padding="0 20px";
console.log('header');
//nav left
const navs=document.getElementsByClassName("nav-left");
navs[0].style.float="left";
const navItems=navs[0].getElementsByTagName("a");
for(let i=0;i<navItems.length;i++){
    navItems[i].style.color="white";
    navItems[i].style.textDecoration="none";
    navItems[i].style.marginRight="15px";
    navItems[i].style.fontSize="18px";
    navItems[i].style.float="right";
}
console.log('navItem');

const navsRight=document.getElementsByClassName("nav-right");
navsRight[0].style.float="right";
const navItemsRight=navsRight[0].getElementsByTagName("a");
for(let i=0;i<navItemsRight.length;i++){
    navItemsRight[i].style.color="white";
    navItemsRight[i].style.textDecoration="none";
    navItemsRight[i].style.display='block';
    navItemsRight[i].style.marginLeft="15px";
    navItemsRight[i].style.fontSize="18px";
    navItemsRight[i].style.float="right";
}
console.log('navsRight');
hoverEffect(navItemsRight);
function hoverEffect(items){
    for(let i=0;i<items.length;i++){
        items[i].addEventListener("mouseover",function(){
            items[i].style.color="white";
        });
        items[i].addEventListener("mouseout",function(){
            items[i].style.color="grey";
        }); 
    }

const sidebar=document.getElementsByClassName('aside');
sidebar.style.backgroundColor="white";
console.log(sidebar);


// Selecting the heading element by its ID
const heading = document.getElementById("head");
 heading.textContent = "Welcome to the DOM tutorial";
 heading.style.color="blue";
 heading.style.textAlign="center";
 heading.style.marginTop="50px";
 heading.style.fontFamily="Arial, sans-serif";
 heading.style.fontSize="36px";
 heading.style.backgroundColor="#f0f0f0";
}
console.log(heading);
