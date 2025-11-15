// let inneruploadimage=document.querySelector(".inner-upload.image")
// let input=inneruploadimage.querySelector("input")
// let image=document.querySelector("#image")
// let button=document.querySelector("button")
// let text=document.querySelector("#text")
// let output=document.querySelector(".output")

// let loading=document.querySelector("#loading")

// const Api_url="https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=AIzaSyD8xy9jBcsHUg_jjo3KPatyyMJGu3KJxrE"



// let fileDetails={
//     mime_type:null,
//     data:null
    
// }
// async function generateResponse() {
//     const RequestOption={
//         method:"POST",
//         headers:{
//             "Content-Type" : "applecation/josn"
//         },
//         body:JSON.stringify({
//             "contents":[{
//                 "parts":[
//                     {"text":"Solve the mathametical problem with proper steps of solution"},
//                     {
//                         "inline_data":{
//                             "mime_type":fileDetails.mime_type,
//                             "data": fileDetails.data
//                         }
//                     }
//                 ]
//             }]
//         })
//     }

//     try{
//         let response = await fetch(Api_url,RequestOption)
//         let data=await response.json()
//         let apiResponse=data.candidate[0].content.parts[0].text.replace(/\*\*(.*?)\*\*/g,"$1").trim()
    
        
//         text.innerHTML=apiResponse
//         output.style.display="block"

//     }
//     catch(e){
//         console.log(e)

//     }

//     finally{

//          loading.style.display="none"
//     }
// }





// input.addEventListener("change",()=>{
//     const file=input.files[0]
// if(!file)return
// let reader=new FileReader()
// reader.onload = (e)=>{

//     let base64data=e.target.result.split(",")[1]
//     fileDetails.mime_type=file.type
//     fileDetails.data=base64data 

//     inneruploadimage.querySelector("span").style.display="none"
// inneruploadimage.querySelector("#icon").style.display="none"
// image.style.display="block"
// //image src
// image.src = `data:${fileDetails.mime_type};base64,${fileDetails.data}`;
// output.style.display="none"
// }

// reader.readAsDataURL(file)
// })
// button.addEventListener("click",()=>{
//     loading.style.display="block"
//     generateResponse()

// })






// inneruploadimage.addEventListener("click",()=>{
//     input.click()
// });

//========================================================

let inneruploadimage = document.querySelector(".inner-upload-image");
let input = inneruploadimage.querySelector("input");
let image = document.querySelector("#image");
let button = document.querySelector("button");
let text = document.querySelector("#text");
let output = document.querySelector(".output");
let loading = document.querySelector("#loading");

const Api_url =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=AIzaSyD8xy9jBcsHUg_jjo3KPatyyMJGu3KJxrE";

let fileDetails = {
  mime_type: null,
  data: null,
};

async function generateResponse() {
  const RequestOption = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            {
              text: "Solve the mathematical problem with proper steps of solution",
            },
            {
              inline_data: {
                mime_type: fileDetails.mime_type,
                data: fileDetails.data,
              },
            },
          ],
        },
      ],
    }),
  };

  try {
    let response = await fetch(Api_url, RequestOption);
    let data = await response.json();

    // Validate if response contains the expected data
    if (data && data.candidates && data.candidates.length > 0) {
      let apiResponse = data.candidates[0].content.parts[0].text.replace(
        /\*\*(.*?)\*\*/g,
        "$1"
      ).trim();

      text.innerHTML = apiResponse;
      output.style.display = "block";
    } else {
      text.innerHTML = "No valid response received.";
      output.style.display = "block";
    }
  } catch (e) {
    console.error("Error:", e);
    text.innerHTML = "Error occurred while processing the request.";
    output.style.display = "block";
  } finally {
    loading.style.display = "none";
  }
}

// Handle image selection
input.addEventListener("change", () => {
  const file = input.files[0];
  if (!file) return;

  let reader = new FileReader();
  reader.onload = (e) => {
    let base64data = e.target.result.split(",")[1];
    fileDetails.mime_type = file.type;
    fileDetails.data = base64data;

    inneruploadimage.querySelector("span").style.display = "none";
    inneruploadimage.querySelector("#icon").style.display = "none";
    image.style.display = "block";
    image.src = `data:${fileDetails.mime_type};base64,${fileDetails.data}`;
    output.style.display = "none";
  };

  reader.readAsDataURL(file);
});

// Handle button click to process the image
button.addEventListener("click", () => {
  if (!fileDetails.data) {
    alert("Please select an image first.");
    return;
  }
  loading.style.display = "block";
  generateResponse();
});

// Trigger file input on clicking upload div
inneruploadimage.addEventListener("click", () => {
  input.click();
});
