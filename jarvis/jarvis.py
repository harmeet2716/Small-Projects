import pyttsx3
import datetime
import speech_recognition as sr
import wikipedia


engine = pyttsx3.init('sapi5')
voices=engine.getProperty('voices')
#print(voices[0].id)
engine.setProperty('voices',voices[0].id)



def speak(audio):
    engine.say(audio)
    engine.runAndWait()
def wishMe():
    hour = int(datetime.datetime.now().hour)
    if hour>=0 and hour<12:
        speak("Good Morning")
    elif hour>=12 and hour<18:
        speak("Good Afternoon")
    else:
        speak("Good Evening")
    speak("I am Jarvis Sir. Please tell me how may i help you")
    
def takecommand():
    # it takes microphone input from the usser and return string output
    r=sr.Recognizer()
    with sr.Microphone() as source:
        print("Listening...")
        r.pause_threshold = 1
        audio =r.listen(source)
        
        
        
    try:
        print("Rcognizing....")
        query =r.recognize_google(audio,Language='en-in')
        print ("User said:",query)
        
    except Exception as e:
        # print(e)
        
        print("Say that again please....")
        return "None"
    return query

if __name__ =="__main__":
    wishMe()
    takecommand()
    # while True:
    #     query = takecommand().lower()
    #     if 'wikipedia' in query:
    #         speak('Searching Wikipedia...')
    #         query = query.replace("wikipedia","")
    #         result=wikipedia.summary(query,sentences=2)
    #         speak("According to wikipedia")
    #         print(result)
    #         speak(result)
    # #logic to exicuting taske