let boxes=document.querySelectorAll(".box");  
let msgcontainer=document.querySelector(".msg-container");
let newbtn=document.querySelector("#new-btn");
let resetbtn=document.querySelector("#reset-btn");
let msg=document.querySelector("p");



let turno=true;   //-----playerO is on turn
let count=0;
let winner=false;



//_______________________________________________________________________________           
//going for boxes

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("box is clcked");
        count++;
        if(turno==true){
            box.innerText="O";
            turno=false;
        }
        else{
            box.innerText="X";
            turno=true;
        }
        box.disabled=true;
        checkwin();
   

        if(count%9==0 && winner==false){
            tiemsg();

        }
    });
});
//_______________________________________________________________________________                
//tie pattern


//_______________________________________________________________________________
//win pattern
const winpatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];//-----inside the boxes, all the box are arranged as an array element,,so to use them use:=boxes[pattern[0]]-----pattern is basically a value like in array

const checkwin=()=>{
    for(let pattern of winpatterns){
    let pos1=boxes[pattern[0]].innerText;
    let pos2=boxes[pattern[1]].innerText;
    let pos3=boxes[pattern[2]].innerText;
   
     
         if(pos1!="" && pos2!="" && pos3!=""){
            if(pos1===pos2 && pos2===pos3){
              disablebox();
              winmsg(pos1); //-------pos1 will work as an argument
              enablmsg();  //=-------enable the msg container
            winner=true;
            break; //-------After detecting a win, the function keeps looping through patterns, which is unnecessary (though harmless in this small app). Better to break.
            }
  
              
        
        }
       

    }}


//_______________________________________________________________________________

function emptybox(){
    boxes.forEach((box)=>{
        box.innerText="";

    });
}
//_______________________________________________________________________________
//disabling boxes;
function disablebox(){
   boxes.forEach((box)=>{
    box.disabled=true;
    
   });
}

//_______________________________________________________________________________
function enablebox(){
   boxes.forEach((box)=>{
    box.disabled=false;
    
   });
}
//_______________________________________________________________________________
//winning msg
function winmsg(winner){
msg.innerText=`congratulation,player ${winner} has won the match`;
}
//_______________________________________________________________________________
//tiemsg
function tiemsg(){
     enablmsg();
    msg.innerText="Match has tie";
}
//_______________________________________________________________________________
//enabling msgcontainer
function enablmsg(){
   msgcontainer.classList.remove("hide");
}
//_______________________________________________________________________________
//new game/
 
   newbtn.addEventListener("click",()=>{

         emptybox();
        msgcontainer.classList.add("hide");
        enablebox();
        turno=true;
          count=0;
        winner=false;
    }
   );


//_______________________________________________________________________________
//reset btn
 
   resetbtn.addEventListener("click",()=>{

         emptybox();
        msgcontainer.classList.add("hide");
      enablebox();
        turno=true;
        count=0;
        winner=false;
    }
   );