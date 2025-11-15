let speech=new SpeechSynthesisUtterance();

let voices=[];


let voiceSelect=document.querySelector("select");

window.speechSynthesis.onvoiceschanged = () =>{
    voices= window.speechSynthesis.getVoices();
    speech.voice = voices[0];

    voices.forEach((voice,i)=>(voiceSelect.options[i]=new Option(voice.name,i)));


};

voiceSelect.addEventListener("change",()=>{
    speech.voice=voices[voiceSelect.value];
});

document.querySelector("button").addEventListener("click",()=>{
    speech.text=document.querySelector("textarea").value;
    window.speechSynthesis.speak(speech)
})
//----------------------------------------------with chat gpt----------------------------------------------------------------------------------------


//====================================================

// let speech = new SpeechSynthesisUtterance();
// let voices = [];
// let voiceSelect = document.querySelector("select");

// // Function to load voices
// function loadVoices() {
//     voices = window.speechSynthesis.getVoices();
//     if (voices.length === 0) return;

//     voiceSelect.innerHTML = ""; // Clear old options

//     voices.forEach((voice, i) => {
//         let option = new Option(voice.name, i);
//         voiceSelect.add(option);
//     });

//     speech.voice = voices[0]; // Set default voice
// }

// // Load voices properly
// window.speechSynthesis.onvoiceschanged = loadVoices;
// loadVoices(); // Ensure it runs initially

// // Change voice when selecting from dropdown
// voiceSelect.addEventListener("change", () => {
//     let selectedIndex = parseInt(voiceSelect.value);
//     if (!isNaN(selectedIndex)) {
//         speech.voice = voices[selectedIndex];
//     }
// });

// // Speak text when button is clicked
// document.querySelector("button").addEventListener("click", () => {
//     window.speechSynthesis.cancel(); // Stop any ongoing speech

//     let text = document.querySelector("textarea").value.trim();

//     if (text === "") {
//         alert("Please enter text to speak.");
//         return;
//     }

//     speech.text = text;
//     window.speechSynthesis.speak(speech);
// });
