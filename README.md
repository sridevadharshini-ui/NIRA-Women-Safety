# NIRA – Smart Women Safety & Emergency Assistance Platform

**Your Safety Companion**

NIRA is a web-based women safety and emergency assistance platform designed to support personal safety through GPS location access, trusted emergency contacts, an SOS assistance feature, and an AI-powered safety assistant.

## About the Project

Personal safety is an important concern, especially when travelling alone or facing unexpected situations.

NIRA aims to provide a simple and accessible platform where users can access essential safety tools and receive AI-powered safety guidance.

## Key Features

### 1. Smart SOS Assistance
- SOS activation with a 5-second countdown.
- Option to cancel the SOS process.
- Prepares an emergency message with available location information.
- Provides an option to open the device's SMS application.

### 2. GPS Location Tracking
- Retrieves the user's current location using browser geolocation.
- Displays latitude and longitude.
- Provides a Google Maps location link.

### 3. Trusted Emergency Contacts
- Add and manage trusted contacts.
- Edit and delete saved contacts.
- Supports up to five emergency contacts.
- Stores contact information locally in the browser.

### 4. AI Safety Assistant
- Gemini-powered conversational assistant.
- Provides personal safety guidance.
- Supports travel safety and basic cyber safety questions.
- Offers emergency guidance and supportive responses.
- Supports responses in the user's language when possible.

### 5. Chat History Management
- Saves conversations using browser LocalStorage.
- Restores previous conversations after refreshing.
- Includes a Clear Chat option.
- Displays an animated typing indicator.

### 6. Responsive User Interface
- Mobile-friendly interface.
- Responsive dashboard.
- Designed for desktop and mobile screen sizes.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Python, FastAPI |
| AI Integration | Google Gemini API |
| Location Services | Browser Geolocation API |
| Maps | Google Maps |
| Local Storage | Browser LocalStorage |
| API Communication | REST API |
| Development Tools | VS Code, Git, GitHub |

## Project Structure

```text
NIRA/
│
├── index.html
├── style.css
├── script.js
├── .gitignore
│
└── backend/
    ├── main.py
    ├── requirements.txt
    ├── test_gemini.py
    └── .gitignore
```

## Installation and Setup

### Prerequisites

- Python 3.12+
- pip
- Git
- A modern web browser
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/sridevadharshini-ui/NIRA-Women-Safety.git
```

### 2. Navigate to the Project

```bash
cd NIRA-Women-Safety
```

### 3. Set Up the Backend

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```powershell
.\venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

### 4. Configure Environment Variables

Create a `.env` file inside the backend folder.

Add your Gemini API key:

```env
GEMINI_API_KEY=your_api_key_here
```

Never upload your API key to GitHub or share it publicly.

### 5. Start the Backend

```bash
uvicorn main:app --reload
```

Backend API:

```text
http://127.0.0.1:8000
```

API documentation:

```text
http://127.0.0.1:8000/docs
```

### 6. Run the Frontend

Open the project folder in VS Code.

Use the Live Server extension to launch `index.html`.

Allow browser location permission when testing GPS functionality.

## Future Enhancements

- Android application development.
- Secure user authentication.
- Cloud-based emergency contact management.
- Improved emergency notification integration.
- Advanced location-sharing capabilities.
- Additional AI-powered safety features.

## Project Goals

NIRA aims to combine accessible web technologies and AI assistance to create a practical women safety prototype.

## Important Safety Disclaimer

NIRA is an academic prototype and is not a replacement for official emergency services.

The SOS feature prepares an emergency message and opens the device's SMS application when supported. It does not automatically send SMS messages or contact emergency services.

Location access depends on browser permissions and device support.

For immediate emergencies in India, contact **112**.

## Developer

**Sri Deva Dharshini B**

B.E. Computer & Communication Engineering

VSB Engineering College, Karur

GitHub: [sridevadharshini-ui](https://github.com/sridevadharshini-ui)

---

**NIRA – Your Safety Companion**

## 📸 Project Screenshots

### Desktop Dashboard
![NIRA Dashboard](screenshots/dashboard.png)

### Emergency Contacts
![Emergency Contacts](screenshots/emergency-contacts.png)

### Mobile Responsive View
![Mobile View](screenshots/mobile-view.png)