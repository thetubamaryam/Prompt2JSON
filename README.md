# 📘 Prompt2JSON  

**Prompt2JSON – A Chrome Extension for Converting Prompts to JSON**  

---

## 🔹 Brief Summary  
A lightweight Chrome extension that automatically converts text prompts into valid JSON format with customizable output options.  

---

## 🔹 Overview  
Prompt2JSON is designed to help developers, data scientists, and researchers quickly convert unstructured prompts into structured JSON data. It reduces manual formatting effort and ensures consistency when working with APIs, configurations, or structured inputs.  

---

## 📸 Screenshots

### 1. Extension in Browser
![Extension](./screenshots/extension.png)  
This is how the Prompt2JSON extension looks in the browser toolbar.

### 2. Popup Window
![Popup](./screenshots/popup.png)  
When you click the extension icon, a popup appears where you can enter your natural language prompt.

### 3. JSON Output
![Output](./screenshots/output.png)  
After entering a prompt, the tool automatically converts it into structured JSON format.


## 🔹 Problem Statement  
Many developers and users often need to convert free-text prompts into JSON for use in APIs, AI models, or configuration files. Doing this manually is time-consuming and error-prone, especially with larger or repeated prompts. A simple, browser-based solution was needed.  

---

## 🔹 Tools & Technologies  
- **Frontend**: HTML, CSS  
- **Logic**: JavaScript (Vanilla JS)  
- **Platform**: Chrome Extension (Manifest V3)  
- **Version Control**: Git & GitHub  

---

## 🔹 Methods  
1. Input prompt is captured through the extension interface.  
2. JavaScript functions parse and transform the text into structured JSON.  
3. The JSON output is displayed in a styled container with background customization.  
4. Users can copy or directly use the generated JSON.  

---

## 🔹 Output Example  

```json
{
  "prompt": "Create a reminder for my meeting at 10 AM",
  "time": "10:00 AM",
  "type": "reminder"
}
```

## 🔹 ⚙️ Installation
1. Clone this repo or download as ZIP.
2. Open Chrome and go to `chrome://extensions/`.
3. Enable **Developer mode**.
4. Click **Load unpacked** and select this project folder.
5. The extension will appear in your browser toolbar.

## 🖊️ Usage
- Click the extension icon.
- Enter any natural language prompt.
- Get the JSON output instantly!
