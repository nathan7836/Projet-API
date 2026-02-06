from pypdf import PdfReader

try:
    reader = PdfReader("/Users/nathanlamtara/Desktop/Tp API Nathan/API_My_Social_Network.pdf")
    text = ""
    for page in reader.pages:
        text += page.extract_text() + "\n"
    
    with open("specifications.txt", "w") as f:
        f.write(text)
    print("Text extracted to specifications.txt")
except Exception as e:
    print(f"Error reading PDF: {e}")
