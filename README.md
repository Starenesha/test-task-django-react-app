# Test task for CloudLinux (Patchflow)

Simple Django DRF CRUD API + React.js Frontend App

##  Description of the idea

This project is a simple Q&A voting system built with Django (backend) and React (frontend).  
Users can log in, view a list of questions, and vote on different choices.  

The backend provides a REST API for managing questions and choices, while the frontend consumes this API to display interactive content.  

Additionally, using a message queue, the project integrates Celery for background processing.  
A recurring Celery task automatically creates a new Question every hour, each with a randomized number of Choices.  


## How to run this project

`docker-compose up --build`

API -> http://localhost:8000,
frontend -> http://localhost:3000

