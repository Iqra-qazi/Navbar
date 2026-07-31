let tl=gsap.timeline()
tl.to("nav",{
    right:0,
    duration:1

})
tl.from("li",{
x:150,
duration:0.5,
stagger:0.5,
opacity:0
})
tl.from(".fa-xmark",{
opacity:0
})
tl.pause()
document.querySelector(".fa-bars").addEventListener("click",function(){
    console.log("click");
    tl.play()
})
document.querySelector(".fa-xmark").addEventListener("click",function(){
    tl.reverse()
})