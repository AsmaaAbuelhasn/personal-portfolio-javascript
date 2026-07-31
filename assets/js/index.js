// ^ Write your JavaScript code here

var sections=document.querySelectorAll("section");
var links=document.querySelectorAll(".nav-links a");
var toggleTheme=document.querySelector("#theme-toggle-button")
var IconLight=document.querySelector(".theme-toggle-circle .fa-sun")
var IconDark=document.querySelector(".theme-toggle-circle .fa-moon")
var tabs=document.querySelectorAll(".portfolio-filter")
var items=document.querySelectorAll(".portfolio-item");
var testimonialCards=document.querySelectorAll(".testimonial-card");
var testimonialsCarousel=document.querySelector("#testimonials-carousel");
var nextTestimonialBtn=document.querySelector("#next-testimonial");
var prevTestimonialBtn=document.querySelector("#prev-testimonial");
var currentIndex=0;
var gearBtn=document.querySelector(".fa-gear");
var settingsSidebar=document.querySelector("#settings-sidebar");
var scrollUp=document.querySelector("#scroll-to-top");
var footer=document.querySelector("footer")
var heroSection=document.querySelector("#hero-section");
var fontsBtn=document.querySelectorAll(".font-option");
var colorThem=document.querySelector("#theme-colors-grid");
var priColor=localStorage.getItem("priColor")
var secColor=localStorage.getItem("secColor")
var resetSetting=document.querySelector("#reset-settings")
var closeSetting =document.querySelector("#close-settings")
if (priColor && secColor) {
    document.documentElement.style.setProperty("--color-primary", priColor);
    document.documentElement.style.setProperty("--color-secondary", secColor);
}

localStorage.setItem("test", "hello");
console.log(localStorage.getItem("test"))
var cartona=""
var purple={ primaryColor :"rgb(99,102,241)", secondaryColor:"rgb(139,92,246)"} 
  ,green={primaryColor :"rgb(16,185,129)",secondaryColor: "rgb(5,150,105)"}
  ,orange={primaryColor :"rgb(236,72,153)",secondaryColor:" rgb(249,115,22)"}
  ,blue={primaryColor :"rgb(59, 130, 246)",secondaryColor :" rgb(6, 182, 212)"}
  ,pink={primaryColor :"rgb(239, 68, 68)",secondaryColor:" rgb(244, 63, 94)"}
  ,yellow={primaryColor :"rgb(245, 158, 11)",secondaryColor:" rgb(234, 88, 12)"}

var colors=[purple,orange, green,blue,pink,yellow];
for(var i=0 ; i<colors.length ; i++){
    cartona +=  `<button class= " color-option w-12 h-12 rounded-full cursor-pointer transition-transform hover:scale-110 border-2 border-slate-200 dark:border-slate-700 hover:border-${colors[i].primaryColor} shadow-sm " data-color-primary="${colors[i].primaryColor}"   data-color-secondary="${colors[i].secondaryColor}"      style="background:linear-gradient(135deg,${colors[i].primaryColor},${colors[i].secondaryColor});"></button>`
}
colorThem.innerHTML=cartona;
        var colorOPtion=document.querySelectorAll(".color-option");

for(var i=0 ; i<colors.length ;i++){
    colorOPtion[i].addEventListener("click",function(e){
        var primaryColor=e.target.getAttribute("data-color-primary");
        var secondaryColor=e.target.getAttribute("data-color-secondary")
        console.log(primaryColor)
        console.log(secondaryColor)
       localStorage.setItem("priColor",primaryColor)
       localStorage.setItem("secColor",secondaryColor)
        document.querySelector("html").style=`--color-primary: ${primaryColor}; --color-secondary: ${secondaryColor}; `


    })
}



for(var i=0 ; i<fontsBtn.length ; i++){
    fontsBtn[i].addEventListener("click",function(e){
        for(var j=0 ; j<fontsBtn.length ; j++){
            fontsBtn[j].children[2].classList.replace("opacity-100","opacity-0")
        }
        
        var fontData=e.currentTarget.getAttribute("data-font")
        console.log(e.currentTarget.children[1]);
        document.body.classList.remove("font-tajawal","font-cairo","font-alexandria")
        document.body.classList.add(`font-${fontData}`)

        e.currentTarget.children[2].classList.replace("opacity-0","opacity-100")
        
    })
}

scrollUp.addEventListener("click",function(){
window.scrollTo(0,heroSection.offsetTop);
console.log("go up")
})

resetSetting.addEventListener("click",function(){
     document.body.classList.add("font-tajawal");
  document.querySelector("html").style=`--color-primary: rgb(99,102,241); --color-secondary: rgb(139,92,246); `
localStorage.setItem("priColor","rgb(99,102,241)")
       localStorage.setItem("secColor","rgb(139,92,246)")
})

gearBtn.addEventListener("click",function(){

        if (settingsSidebar.classList.contains("translate-x-full")) {

        settingsSidebar.classList.remove("translate-x-full");
        settingsSidebar.classList.add("translate-x-0");

    } else {

        settingsSidebar.classList.remove("translate-x-0");
        settingsSidebar.classList.add("translate-x-full");

    }

})

closeSetting.addEventListener("click",function(){
    console.log("Close me");
    
        settingsSidebar.classList.remove("translate-x-full");
        settingsSidebar.classList.add("translate-x-0")
   
})



    nextTestimonialBtn.addEventListener("click",function(){
        currentIndex++;
        if(currentIndex>2)
            currentIndex=0;
       testimonialsCarousel.style.transform=`translateX(${currentIndex * 33.3333}%)`;
       console.log("next");

    })
    prevTestimonialBtn.addEventListener("click",function(){
        currentIndex--;
        if(currentIndex<0)
            currentIndex=2;
       testimonialsCarousel.style.transform=`translateX(${currentIndex * 33.3333}%)`;
       console.log("prev")

    })



for(var i=0 ; i<tabs.length ; i++){
    tabs[i].addEventListener("click",function(e){
        console.log(e.target)
        for(var j=0 ; j<tabs.length ; j++){
            tabs[j].classList.remove("bg-linear-to-r", "from-primary", "to-secondary", "bg-linear-to-r", "from-primary", "to-secondary")
            tabs[j].classList.add("bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300","hover:bg-slate-100", "dark:hover:bg-slate-700", "border", "border-slate-300", "dark:border-slate-700")
        }
        e.target.classList.add("bg-linear-to-r", "from-primary", "to-secondary", "bg-linear-to-r", "from-primary", "to-secondary");
        e.target.classList.remove("bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300","hover:bg-slate-100", "dark:hover:bg-slate-700", "border", "border-slate-300", "dark:border-slate-700")

        var filter=e.target.getAttribute("data-filter");
        for(var k=0 ;k<items.length ; k++){
            if(filter==items[k].getAttribute("data-category")||filter=="all"){
                items[k].style.display="block";
            }
            else{
                items[k].style.display="none";
            }
            
        }
        //if(e.target.getAttribute("data-filter")!=items[i].getAttribute("data-category")){
           // items[i].classList.add("d-none")
       // }
    })
}




window.onscroll=function(){
 if(window.scrollY>=footer.offsetTop){
            scrollUp.classList.remove("opacity-0", "invisible")
            scrollUp.classList.add("opacity-100", "visible")
            console.log("in down");
         }
          else if(window.scrollY<=heroSection.offsetTop){
            scrollUp.classList.add("opacity-0", "invisible")
            scrollUp.classList.remove("opacity-100", "visible")
                        console.log("in up");

         }
    for(var i=0 ; i<sections.length ;i++){
        
        if(window.scrollY>=sections[i].offsetTop){

            for(var j=0 ;j<links.length ; j++){
                links[j].classList.remove("active");
               
            }
            links[i].classList.add("active")
            console.log()

                }

    }
    
}

toggleTheme.addEventListener("click",function(){
    console.log("light")
   document.documentElement.classList.toggle("dark");

})

