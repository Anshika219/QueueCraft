# QueueCraft

A responsive web app for local service shops to manage slot bookings, live customer queues, and AI-assisted wait-time updates.

## Overview
QueueCraft helps local salons, studios, and repair shops replace manual notebooks and phone calls with a unified slot-booking and live queue platform. Customers can book slots and track their live position from any browser, while staff manage active queues and use AI to estimate wait times and draft polite customer updates.

## Core Features
- Role-based dashboards for Customers, Staff/Providers, and Shop Owners
- Service catalog with pricing, descriptions, and base durations
- Slot booking with availability checks, check-in, and rescheduling
- Live queue tracker showing real-time position and "Now Serving" status
- AI-powered wait-time estimation and message drafting (Gemini API)
- Post-service customer ratings and reviews

## Tech Stack
- **Frontend:** Next.js (React), Tailwind CSS
- **Backend:** Node.js, Express
- **Database:** PostgreSQL
- **Authentication:** JWT-based role authentication
- **AI Integration:** Gemini API
- **Deployment:** Vercel (frontend) & Render (backend + database)

## Project Structure
- `/frontend` — Next.js + Tailwind CSS web application
- `/backend` — Node.js/Express REST API & Gemini integration

## Setup Coming Soon
Full local installation instructions, environment variable templates (`.env.example`), and database initialization steps will be added as development progresses.