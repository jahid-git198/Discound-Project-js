function handalediscound() {
 let price = document.getElementById("price").value
 let  discound = document.getElementById("discound").value


let disprice = price * discound /100

let avaragediscound = price- disprice

 let rusult =  document.getElementById("result")
  rusult.innerText= " Final price " + avaragediscound


  localStorage.setItem( "jahid" , avaragediscound)

 


}

//  localstorage teke data neo 

 function getdata() {
     let savePrice = localStorage.getItem("jahid")

     if( savePrice){
       document.getElementById("result").innerText = " saved Price " + savePrice
     }
 }
 getdata()