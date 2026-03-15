
const BASE_URL = "https://api.frankfurter.app/latest?from";

const Dropdowns = document.querySelectorAll(".dropdown select");
const BTN = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");

const msg = document.querySelector(".msg");
 

// set a defualt select USD to INR
for(let select of Dropdowns){
    for(currCode in countryList){
        //add in options
        // creating an option element 
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;
        if(select.name === "from" && currCode === "USD"){
            newOption.selected = "selected"
        }else if(select.name === "too" && currCode === "INR"){
            newOption.selected = "selected"
        }
         select.append(newOption);  // sabhi countries ko select ke andar add kr rhe hai
         // also need to change flag
    }

    select.addEventListener("change" , (evt) => {
            updateFlag(evt.target);  // target tells kis jagah change kr rhe hai
    });
}

const updateFlag = (element) =>{
    let currCode  = element.value;
    let countryCode = countryList[currCode]; // IN 
    // a link 
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    // img access
    let img =  element.parentElement.querySelector("img");
    img.src = newSrc;
}


// _____________________________________________________________________________

 BTN.addEventListener("click" , async (evt) => { // making it async
    evt.preventDefault();  // sabhi defaults ko close kr do

    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;
    if(amtVal === "" || amtVal < 1){
        amtVal = 1;
        amount.value = "1";
    };

    // console.log(fromCurr.value);
    // console.log(toCurr.value);
    //for exchange rate 
    let URL = `${BASE_URL}=${fromCurr.value}&to=${toCurr.value}`;
  
    let response = await fetch(URL);
    let data = await response.json();
    // console.log(data);
    let rate = data.rates[toCurr.value];
    console.log(rate); // print exchange rate 

    let finalAmount = amtVal*rate ;
    msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
    console.log(finalAmount);


});