from google import genai

mygenai= genai.client(api_key="AIzaSyBcmplF-2_sFnRHOcD1sGEvEW27s6_U2s8")


mychat = mygenai.chts.creat(modl = "gemini-2.5-flash")

myfile = mygenai.files.upload(file="images (1).jpg")

#multimodal --> understand text,image , audio, video ,file
#text modal, multimodal model

while True:

      question = input("USER:")

      response = mychat.send_message([question,myfile])

      print("mygenai", response.text)
