console.log("JS Connected!");

/* finds the html elements to read, hide, or show later */
const mainPage = document.querySelector("#main-page");
const billSplit = document.querySelector("#bill-split");
const billInput = document.querySelector("#quantity");
const billBtn = document.querySelector("#bill-btn");

/* tells the button to run this function only when the user clicks */
billBtn.addEventListener("click", function () {
  /* grabs the value typed in and converts it from a string to a number */
  const billAmount = Number(billInput.value);
  console.log(billAmount);

  /* if the bill amount is less than 1 then it sends an alert to the user */
  if (billAmount < 1) {
    alert("Please enter a bill amount of at least 1");
  } else {
    /* adds the hidden class which makes the main page disappear */
    mainPage.classList.add("hidden");
    /* removes the hidden class from billSplit to make the next page appear */
    billSplit.classList.remove("hidden");
  }
});
const confirmBtn = document.querySelector("#confirm-btn");
const yesRadio = document.querySelector("#yes");
const noRadio = document.querySelector("#no");
const pplBox = document.querySelector("#ppl-box");
const feedBack = document.querySelector("#feedback");
confirmBtn.addEventListener("click", function(){
    /**checks which radio button has ben selected*/
    if(yesRadio.checked) {
        billSplit.classList.add("hidden");
        pplBox.classList.remove("hidden");
    }else if (noRadio.checked) { 
        billSplit.classList.add("hidden");
        feedBack.classList.remove("hidden");
    }else{
        alert("Please select at least one of the buttons");
    }
});
const qty1 = document.querySelector("#quantity1");
const pplBtn = document.querySelector("#ppl-btn");
pplBtn.addEventListener("click", function(){
    const peopleCount = Number(qty1.value);
    console.log(peopleCount);
    if(peopleCount < 2){
        alert("The least amount of required people is 2");
    }else{
        pplBox.classList.add("hidden");
        feedBack.classList.remove("hidden");
    }
});
const pplFeedback = document.querySelector(".ppl-feedback");
const likeyesRadio = document.querySelector("#like-yes");
const likenoRadio = document.querySelector("#like-no");
const confirmBtn2 = document.querySelector("#confirm-btn2");
const Gratitude = document.querySelector("#gratitude");
const tips = document.querySelector("#tips");
confirmBtn2.addEventListener("click", function(){
    if(likeyesRadio.checked){
       feedBack.classList.add("hidden");
       tips.classList.remove("hidden");
    }else if(likenoRadio.checked){
        feedBack.classList.add("hidden");
        Gratitude.classList.remove("hidden");
    }else{
        alert("Select one of the options before proceeding");
    }
});
const hellYeah = document.querySelector("#hell-yeah");
const hellNo = document.querySelector("#hell-no");
const confirmBtn3 = document.querySelector("#confirm-btn3");
const tipsPage = document.querySelector("#tips-page");
confirmBtn3.addEventListener("click", function(){
    if(hellYeah.checked){
        tips.classList.add("hidden");
        tipsPage.classList.remove("hidden");
    }else if(hellNo.checked){
        tips.classList.add("hidden");
        Gratitude.classList.remove("hidden");
    } else("Select one of the options to proceed");
});
const tipBtn1 = document.querySelector("#tip-btn1");
const tipBtn2 = document.querySelector("#tip-btn2");
const tipBtn3 = document.querySelector("#tip-btn3");
tipBtn1.addEventListener("click", function(){
        tipsPage.classList.add("hidden");
        Gratitude.classList.remove("hidden");
});
tipBtn2.addEventListener("click", function(){
        tipsPage.classList.add("hidden");
        Gratitude.classList.remove("hidden");
});
tipBtn2.addEventListener("click", function(){
        tipsPage.classList.add("hidden");
        Gratitude.classList.remove("hidden");
});