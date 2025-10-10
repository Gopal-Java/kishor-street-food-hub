# kishor-street-food-hub
A full-stack web application for Kishor Restaurant — authentic Bengali street food featuring Biryani, Momo, Noodles, Moglai Paratha, and more. Built with React.js and Node.js.


kishor-street-food-hub/
│
├── client/          # React frontend (UI)
├── server/          # Node.js + Express backend (APIs)
├── .github/         # GitHub workflows (if any)
├── .gitignore       # Ignored files and folders
└── README.md        # Project documentation


| Area            | Technology                                                          |
| --------------- | ------------------------------------------------------------------- |
| Frontend        | React.js, HTML5, CSS3, Bootstrap/Tailwind                           |
| Backend         | Node.js, Express.js                                                 |
| Database        | MongoDB (or any NoSQL DB)                                           |
| Version Control | Git + GitHub                                                        |
| Deployment      | Vercel / Render / GitHub Pages (client) & Render / Railway (server) |


git clone https://github.com/<your-username>/kishor-street-food-hub.git
cd kishor-street-food-hub


cd server
npm install
npm start

cd ../client
npm install
npm start

Frontend: http://localhost:3000
Backend: http://localhost:5000


More details ----

## Build & Setup Instructions

1. Install Node.js and npm from https://nodejs.org/

2. Clone or copy the project files to your workspace.

3. Open a terminal and run the following commands:

### Install dependencies

```
cd client
npm install
cd ../server
npm install
```

### Start the servers

Open two terminals:

**Terminal 1 (Frontend):**
```
cd client
npm start
```

**Terminal 2 (Backend):**
```
cd server
npm start
```

4. Access the site in your browser at http://localhost:3000

5. Owner/Admin page is at http://localhost:3000/owner (password: kishore2025)

---


# Kishore Restaurant Website

**Restaurant Name:** Kishore Restaurant
**Address:** Vill- Nasaratpur Rail Bazar, Samudragarh
**Phone:** 08551909940
**Opening Hours:** Everyday 05:00 to 22:30

This is a full-featured web application for Kishore Restaurant, including:
- User login and management
- Restaurant contact info (see above)
- Table booking system
- Online food ordering with customer details
- Mobile number verification (required)
- Delivery address (name, postcode, village, landmark, phone required; email optional)
- Admin order management: orders are listed for restaurant admin with customer and delivery details

## Tech Stack
- Frontend: React
- Backend: Node.js/Express
- Database: MongoDB

## Getting Started
1. Install dependencies in both `client` and `server` folders:
	- `cd client && npm install`
	- `cd ../server && npm install`
2. Start development servers:
	- `cd client && npm start` (for frontend)
	- `cd server && npm start` (for backend)

## Features
- Authentication (login/register)
- Table booking system
- Online food ordering with customer details and delivery address
- Mobile number verification
- Admin order list and management
- Restaurant info display
- Owner Status page: Summaries of order details and booking details for admin, powered by in-memory database

---
Replace placeholder assets and configuration with your own details as needed.

