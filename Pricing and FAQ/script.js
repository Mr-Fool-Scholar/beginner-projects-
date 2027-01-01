const toggleBtn = document.querySelector("#toggle-btn");
const price1 = document.querySelector(".card1 h2");
const price2 = document.querySelector(".card2 h2");
const price3 = document.querySelector(".card3 h2");
/*creates a true/false state variable outside the click listener so it remembers
the current mode between clicks

It starts false because the page us going to show from montly*/
let isYearly = false;

toggleBtn.addEventListener("click", function(){
    /*turns true to false and false to true
    
    kinda like switching falsehood to reality and reality to falsehood*/
    isYearly = !isYearly;
    if(isYearly){
        /*it displays the following texts according to the condition
        
        Here, isYearly is a variable and it's value is set to false. so in the event listener
        the false value is dragged from the variable and the ! mark turns it into true like said before
        then we go to the condition, if the button is clicked and is yearly then it shows the following
        text using textContent but if it is clicked again then it goes into the else condition*/
        price1.textContent = "Basic: 100$/year";
        price2.textContent = "Intermediate: 300$/year";
        price3.textContent = "Pro: 500$/year";
        toggleBtn.textContent = "Switch to Monthly"
    }else{
        price1.textContent = "Basic: 10$/month"
        price2.textContent = "Intermediate: 30$/month"
        price3.textContent = "Pro: 50$/month"
        toggleBtn.textContent = "Switch to Yearly"
    } 
})
/*Unlike querySelector (which grabs only the first match),querySelectorAll grabs
 every FAQ question button on the page and packs them into a list.*/
const faqButton = document.querySelectorAll(".faqqn");
/*walks through each listed buttons*/
faqButton.forEach(function(btn){
    btn.addEventListener("click", function(){
        /*looks at the html element sitting directly underneath the button
        that was just clicked*/
        const answer = btn.nextElementSibling;
        /*if .hidden is currently on that answer then it removes the hidden class and vice versa*/
        answer.classList.toggle("hidden");
    });
});