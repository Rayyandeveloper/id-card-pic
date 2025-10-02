function clearForm() {
    let name = document.getElementById("name").value = "";
    let fname = document.getElementById("fname").value = "";
}
function submit(){
    console.log("submit");
    let image = document.getElementById("image");
    let img = document.getElementById("img");
    if(image.files && image.files[0]){
    img.src = URL.createObjectURL(image.files[0]);
    img.style.display = "block";
    }
    let name = document.getElementById("name").value;
    let fname = document.getElementById("fname").value;
    
    // if(name != "" && fname != ""){
        let cards = document.getElementById("cards");
    cards.innerHTML = `
    <div id="card"><img class="cDesign" src="img/Gemini_Generated_Image_r96198r96198r961.png" alt=""><img style="display: none;" src="" alt="" id="img">
    <div id="data">
                <h5>Name : ${name}</h5>
                <h5>Father Name : ${fname}</h5>
            </div>
    </div>
    
    `
    cards.style.display = "block";
    let card = document.getElementById("card");
    card.style.display = "block";
    clearForm()

    // }
    // else{
    //     alert("Please fill in the input")
    // }
}

// document.getElementById("submit").addEventListener("click" , function(){
//     console.log("submit");
// })
// function clearForm(){
//     document.getElementById("infname").value = "";
//     document.getElementById("inlname").value = "";
//     document.getElementById("inrollnum").value = "";
//     document.getElementById("insec").value = "";
//    }

// function showform(){
//     document.getElementsById("userinfo").style.display="none";
//     document.getElementById("create").style.display="inline-block";
// }
// // let reset = document.getElementById("reset");

// document.getElementById("submit").addEventListener("click" , function(){

//     let name = document.getElementById("name").value;
//     let name = document.getElementById("fname").value;
    
//     if(fname == "" || lname == ""){
//         alert("Please fill in the input")
//         return;
//     }

//     // let fname = document.getElementById("fname");
//     // let lname = document.getElementById("lname");

//     // fname.innerHTML = infname;  
//     // lname.innerHTML = inlname;
//     // rollnum.innerHTML = inrollnum;
//     // sec.innerHTML = insec;  


//     let cards = `
//     <div class="idCard">
//         <h3 id="title">ID Card</h3>
//         <hr>
//         <p>First Name :${fname}</p>
//         <p>Last Name : ${lname}</p>         
//         </ul>
//     </div>`

// document.getElementById("cardbox") += cards;
// clearForm();
// showform();

// });
// // console.log(infname);
// // console.log(inlname);
// // console.log(inrollnum);
// // console.log(insec);

// // document.getElementById("create").addEventListener("click" , function(){
// //     document.getElementsById("userinfo").style.display="none";
// //     this.style.display= "none";
// // }
// // )

