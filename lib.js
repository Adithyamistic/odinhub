

let myLibrary = [];

class Book{
  constructor(name,id,author,status){
    this.name=name;
    this.id=id;
    this.author=author;
    this.status=status;
  }
  tggle(){
    this.status=(this.status=="remaining")?"Already done reading":"remaining";
  }

}

function addBookToLibrary(name,author) {
  let id=crypto.randomUUID();
  let ithbook=new Book(name,id,author,"remaining");
  myLibrary.push(ithbook);
 
}
function remobvefromLibrary(id) {
 myLibrary=myLibrary.filter(element=>
    element.id!==id
  
  )
    display();
   }
 

function display(){
  let card=document.getElementById("show");
  card.innerHTML="";
    myLibrary.forEach(element => {
      let ele=document.createElement("div");
     ele.textContent=` Book :${element.name} written by ${element.author} 
     status:${element.status}`
      let ele2=document.createElement("button");
      let ele3=document.createElement("button");
      ele3.textContent="Status";
      ele2.className="rmvbtn";
      ele2.id=element.id;
      ele2.textContent="Remove";
  ele2.addEventListener("click",function(){
        remobvefromLibrary(ele2.id);
   })
   ele3.addEventListener("click",function(){
           element.tggle();
           display();
   })

       card.appendChild(ele);
       card.appendChild(ele2);
       card.appendChild(ele3);
    });
}


const dildo=document.querySelector("dialog");
const adbtn=document.getElementById("ad");
const okbtn=document.querySelector("dialog button");

adbtn.addEventListener("click",function(event){
  dildo.showModal();
  
})
okbtn.addEventListener("click",function(event){
  event.preventDefault();
  
   const bname=document.getElementById("bname").value.trim();
   const aname=document.getElementById("Aname").value.trim();
   addBookToLibrary(bname,aname);
     
    dildo.close();
})

// console.log(myLibrary);
document.getElementById("dis").addEventListener('click',function(){
  display();
})
console.log(myLibrary);
