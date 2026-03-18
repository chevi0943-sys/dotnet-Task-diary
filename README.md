Event Management System (Full-Stack)
A complete Full-Stack application for managing calendar events. This project consists of a RESTful Web API backend and a Dynamic Web Frontend.
<img width="1395" height="829" alt="image" src="https://github.com/user-attachments/assets/74fa5a84-d6d8-4721-8b60-c4ffc7789b64" />

🌟 Key Features
Interactive Calendar: Visual representation of events using FullCalendar.

Full CRUD Operations: Add, view, update, and delete events directly from the UI.

RESTful Communication: Frontend-Backend integration using Axios for HTTP requests.

Data Persistence: Server-side logic to maintain data consistency during the session.

API Documentation: Fully documented endpoints using Swagger.

📂 Project Architecture
1. Backend (Server)
Located in /server/dotnet2.
Built with ASP.NET Core Web API, it handles the business logic and data management.

Event Model: Defines event properties (ID, Title, Dates).

Events Controller: Manages the API endpoints.

2. Frontend (Client)
Located in /client.
Built with HTML5, JavaScript (ES6), and CSS3.

Axios: Handles asynchronous calls to the backend.

FullCalendar API: Renders the events on a monthly/weekly grid.

🚀 How to Run the Project
Step 1: Start the Backend
Open your terminal and navigate to:

Bash
cd server/dotnet2
Run the server:

Bash
dotnet run
The server will start (usually at http://localhost:5000 or 5100). Note the URL for the next step.

Step 2: Start the Frontend
Ensure the API URL in your client-side JavaScript (e.g., in index.html or a separate script file) matches the local server URL from Step 1.

Open /client/index.html in any modern web browser.

Use the interface to add, edit, or remove events and see them update on the calendar instantly.

🛠 Tech Stack
Backend: C#, .NET Core Web API.

Frontend: JavaScript (Vanilla), Axios, FullCalendar library, HTML5/CSS3.

Tools: Visual Studio 2022, VS Code, Swagger UI.
