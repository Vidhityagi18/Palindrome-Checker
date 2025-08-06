const userinput=document.getElementById("text-input");
const buttonIn=document.getElementById("check-btn");
const resDiv=document.getElementById("result");
const checkForPalindrome=input=>{
  const userValue=input;
  if(input===""){
    alert("Please input a value");
    return;
  }
   resDiv.replaceChildren();
   const lowerCase=input.replace(/[^A-Za-z0-9]/gi, '').toLowerCase();
   let resultMsg=`${userValue} ${lowerCase===[...lowerCase].reverse().join("")? "is": "is not "} a Palindrome`;
   const createNew=document.createElement('p');
   createNew.className="user-input";
   createNew.innerText=resultMsg;
   resDiv.appendChild(createNew);
   resDiv.classList.remove("hidden");
   
}

buttonIn.addEventListener("click",()=>{
  checkForPalindrome(userinput.value);
  userinput.value="";
})

