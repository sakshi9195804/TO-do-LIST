let btn=document.querySelector("button");
let input=document.querySelector("input");
let ul=document.querySelector("ul");

btn.addEventListener("click",function(){
    let item=document.createElement("li");
    item.innerText=input.value;

    let delbtn=document.createElement("button");
    delbtn.innerText="delete"
    delbtn.classList.add("delete");

    item.appendChild(delbtn);
    ul.appendChild(item);
    console.log(input.value);
    input.value="";


    ul.addEventListener("click",function(event){
        if(event.target .nodeName=="BUTTON"){
            let listItem=event.target.parentElement;
            listItem.remove();
            console.log("deleted");
        }else{
            console.log("don't delete");
        }
        console.dir(event.target.nodeName);
        console.log("button clicked");
    })

    // let delbtns=document.querySelectorAll(".delete");
    // for(delbtn of delbtns){
    //     delbtn.addEventListener("click",function(){
    //         console.log("cliked");
    //     })
    // }


})