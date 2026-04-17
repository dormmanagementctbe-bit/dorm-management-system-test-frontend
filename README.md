# Dorm Management System – Frontend

## Overview

This repository contains the frontend application for the Dorm Management System.
The system is designed to improve dormitory management at Addis Ababa Institute of Technology by providing a modern, user-friendly interface for students and administrators.

## Purpose

The frontend provides:

- User interfaces for students and dorm administrators
- Authentication and dashboard views
- Interaction with backend APIs
- Real-time updates and data visualization

## Tech Stack

- React
- Vite
- TypeScript/Javascript

## Branching Strategy

We follow a structured workflow:

- `main` → Production
- `dev` → Integration & testing
- `feature/*` → Individual developer work

### Workflow

1. Create a branch from `dev`
2. Work on your feature
3. Push your branch
4. Create Pull Request → `dev`
5. Requires **2 approvals** before merging

Example:
feature/login-page → dev

## Setup Instructions

### 1. Clone the repository

git clone <repo-url>

### 2. Navigate into project

cd frontend

### 3. Install dependencies

npm install

### 4. Run development server

npm run dev

## Environment Variables

Create a `.env` file:

VITE_API_BASE_URL=http://localhost:3000

## Contribution Guidelines

- Do not push directly to `main` or `dev`
- Always create feature branches
- Write clear commit messages
- Ensure code is tested before PR

## Status

🚧 Project setup phase

## License

This project is for academic and institutional use.
