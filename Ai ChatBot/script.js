let voices = [];
let isMuted = false;  // ✅ Global mute state
let currentUtterance = null;  // ✅ Stores ongoing speech
let lastSpokenText = "";  // ✅ Stores last AI response

window.speechSynthesis.onvoiceschanged = () => {
    voices = window.speechSynthesis.getVoices();
};

let user = {
    message: null,
    file: {
        mime_type: null,
        data: null
    }
};

let prompt = document.querySelector("#prompt");
let submitBtn = document.querySelector("#submit");
let chatContainer = document.querySelector(".chat-container");
let imageBtn = document.querySelector("#image");
let imageInput = document.querySelector("#image input");

const Api_Url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=AIzaSyD8xy9jBcsHUg_jjo3KPatyyMJGu3KJxrE";

// **Generate AI Response**
async function generateResponse(aiChatBox) {
    let text = aiChatBox.querySelector(".ai-chat-area");

    let requestOptions = {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            "contents": [{ "parts": [{ text: user.message }] }]
        })
    };

    try {
        let response = await fetch(Api_Url, requestOptions);
        let data = await response.json();
        let apiResponse = data.candidates[0].content.parts[0].text.replace(/\*\*(.*?)\*\*/g, "$1").trim();

        text.innerHTML = apiResponse;
        lastSpokenText = apiResponse; // ✅ Store last spoken text

        // **Voice Controls UI**
        let controlContainer = document.createElement("div");
        controlContainer.classList.add("voice-controls");

        let voiceSelect = document.createElement("select");
        voiceSelect.classList.add("voice-select");
        voices.forEach((voice, i) => {
            const option = new Option(voice.name, i);
            voiceSelect.appendChild(option);
        });

        let muteBtn = document.createElement("button");
        muteBtn.classList.add("muteBtn");
        updateMuteButton(muteBtn);

        controlContainer.appendChild(voiceSelect);
        controlContainer.appendChild(muteBtn);
        aiChatBox.appendChild(controlContainer);

        function speak() {
            if (!isMuted && lastSpokenText) {
                if (currentUtterance) {
                    window.speechSynthesis.cancel();  // Stop previous speech
                }
                currentUtterance = new SpeechSynthesisUtterance(lastSpokenText);
                currentUtterance.voice = voices[voiceSelect.value] || voices[0];
                window.speechSynthesis.speak(currentUtterance);
            }
        }

        speak(); // ✅ Speak AI response if unmuted

        // **Voice Selection Change**
        voiceSelect.addEventListener("change", () => {
            if (!isMuted) {
                window.speechSynthesis.cancel();
                speak();
            }
        });

        // **Mute/Unmute Toggle**
        muteBtn.addEventListener("click", () => {
            isMuted = !isMuted;
            updateMuteButton(muteBtn);

            if (isMuted) {
                window.speechSynthesis.cancel();  // Stop all speech
            } else {
                speak(); // ✅ Restart speech if unmuted
            }
        });

    } catch (error) {
        console.log("Error fetching response:", error);
        text.innerHTML = "Error: Unable to generate response.";
    } finally {
        chatContainer.scrollTo({ top: chatContainer.scrollHeight, behavior: "smooth" });
    }
}

// **Update Mute Button Icon**
function updateMuteButton(muteBtn) {
    muteBtn.innerHTML = isMuted 
        ? `<img src="mute.svg" alt="Muted">`
        : `<img src="umute.svg" alt="Unmuted">`;
}

// **Create Chat Box**
function createChatBox(html, classes) {
    let div = document.createElement("div");
    div.innerHTML = html;
    div.classList.add(classes);
    return div;
}

// **Handle User Chat & AI Response**
function handleChatResponse(userMessage) {
    if (!userMessage.trim()) return;
    user.message = userMessage;
    let html = `<img src="user.png" alt="User" id="userImage" width="8%">
        <div class="user-chat-area">
        ${user.message}
        ${user.file.data ? `<img src="data:${user.file.mime_type};base64,${user.file.data}" class="chooseimg" />` : ""}
        </div>`;

    prompt.value = "";
    let userChatBox = createChatBox(html, "user-chat-box");
    chatContainer.appendChild(userChatBox);

    // ✅ Reset user.file after displaying the image (Fixes image appearing again)
    user.file = { mime_type: null, data: null };

    chatContainer.scrollTo({ top: chatContainer.scrollHeight, behavior: "smooth" });

    setTimeout(() => {
        let html = `<img src="ai.png" alt="AI" id="aiImage" width="10%">
            <div class="ai-chat-area">
            <img src="loading.webp" alt="Loading" class="load" width="50px">
            </div>`;

        let aiChatBox = createChatBox(html, "ai-chat-box");
        chatContainer.appendChild(aiChatBox);
        generateResponse(aiChatBox);

    }, 600);
}

// **Event Listeners**
prompt.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        handleChatResponse(prompt.value);
    }
});

submitBtn.addEventListener("click", () => {
    handleChatResponse(prompt.value);
});

imageInput.addEventListener("change", () => {
    const file = imageInput.files[0];
    if (!file) return;
    let reader = new FileReader();
    reader.onload = (e) => {
        let base64string = e.target.result.split(",")[1];
        user.file = {
            mime_type: file.type,
            data: base64string
        };
    };

    reader.readAsDataURL(file);
});

imageBtn.addEventListener("click", () => {
    imageInput.click();
});
