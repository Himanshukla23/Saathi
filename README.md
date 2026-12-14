# SAATHI – First 30-Day Worker Support Prototype

A mobile-first worker support prototype and HR/Operations console designed to help newly joined blue-collar workers (security guards, housekeeping staff, warehouse helpers) during their critical first 30 days.

## Key Features

- **Worker Mobile View (`Ramesh Kumar`)**
  - **Native Language Support:** Workers can choose **English**, **हिन्दी (Hindi)**, **தமிழ் (Tamil)**, **বাংলা (Bengali)**, **తెలుగు (Telugu)**, or **मराठी (Marathi)** from the header or Profile, translating the full worker flow while keeping HR records standardized.
  - **Home Dashboard:** Assigned SAATHI buddy (`Amit Kumar`), 30-day check-in timeline (Days 3, 7, 15, 30), and quick actions.
  - **Check-in Experience:** Simple prompt with conditional issue categories and automatic ticket creation.
  - **Raise an Issue:** Guided submission with category selection, concern description, preferred contact method, and unique mock ticket IDs (`STH-107+`).
  - **My Issues:** Live status tracking (`Submitted`, `In Progress`, `Resolved`), timeline updates, and worker resolution confirmation (`"Is your problem solved?"`) with one-tap reopening.
- **HR / Operations Desktop Dashboard**
  - Live KPIs (`Total New Joiners`, `Check-ins Completed`, `Open Issues`, `Resolved Issues`).
  - Issue management queue with filters (`All Issues`, `Open`, `In Progress`, `Resolved`) and search.
  - Issue Detail & Resolution view to assign teams (`HR`, `Operations`, `Payroll`), update statuses, and post worker-visible resolution notes.
  - New joiners roster tracking buddy assignments and 30-day check-in progress.
- **Demo Role Switcher & Persistence**
  - Switch instantly between **Worker View** and **HR / Ops View** in the top bar.
  - State persists in `localStorage` with a one-click **Reset Demo** button.

## Run Locally

Open `index.html` directly in your browser, or serve locally with Python:

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080`.
