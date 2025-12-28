# Unit Converter API

A simple Unit Converter REST API built using Node.js and Express.
This API allows conversion between different units of length, weight, and temperature using dynamic routes.

- 
👨‍💻 Author
Virendra D. Verma
<a href="https://www.linkedin.com/in/dharmendraverma95/" target="_blank">🧑‍💻 LinkedIn Profile </a> | <a href="https://www.behance.net/dhirukumar" target="_blank">🧑‍💻 Behance Profile </a>

- 

### Features

- Convert length units (Kilometers ↔ Miles)
- Convert weight units (Kilograms ↔ Pounds)
- Convert temperature units (Celsius ↔ Fahrenheit)
- Dynamic URL-based conversion
- JSON responses with proper error handling

Technologies Used

- Node.js
- Express.js

### Running the Server

- Start the server using:
- node app.js

- The server will run on:
- http://localhost:3000

## API Endpoints
### Health Check

### GET /
- Checks whether the API is running.

# Response:

## Unit Converter API is running

### Unit Conversion
- GET /convert/:type/:from/:to/:value

- Route Parameters:
- type: conversion category (length, weight, temperature)
- from: source unit
- to: target unit
- value: numeric value to convert

## Example Requests
### Length Conversion
- GET /convert/length/km/miles/10

### Response:
{
  "type": "length",
  "from": "km",
  "to": "miles",
  "input": 10,
  "output": 6.21
}

### Weight Conversion
- GET /convert/weight/kg/lb/5

### Temperature Conversion
- GET /convert/temperature/c/f/100

## Supported Conversions

### Length

km → miles
miles → km

### Weight

kg → lb
lb → kg

### Temperature

c → f
f → c