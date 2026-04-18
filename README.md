# CrowdWise India

## Chosen Vertical
**Physical Event Experience**

## Problem Statement
Large Indian cricket stadiums often face serious crowd-management problems during live events. Attendees regularly experience:
- congestion at entry gates
- long food and washroom queues
- chaotic exits after the match
- poor real-time movement decisions
- lack of predictive guidance about crowd build-up

These issues affect safety, comfort, and the overall fan experience.

## Solution
**CrowdWise India** is a smart and predictive stadium assistant designed for Indian cricket events.

It helps attendees make better movement decisions by analyzing:
- current location
- user need or destination
- current crowd level
- event phase
- user priority

The system also includes **CrowdSense**, a prediction layer that forecasts likely crowd build-up and advises whether the user should:

- **Move Now**
- **Wait**
- **Avoid**

## Key Features
- **Smart Navigation**  
  Recommends better gates, routes, and movement paths based on user context.

- **Queue Optimization**  
  Reduces time wasted at food stalls and washrooms.

- **Exit Intelligence**  
  Suggests safer exit routes during post-match crowd rush.

- **Predictive Congestion**  
  Forecasts future crowd increase during phases like pre-match, mid-innings, timeout, and match ending.

- **Interactive Stadium Zone Map**  
  Visualizes gates, blocks, food areas, washrooms, medical support, and exits.

- **Dark / Light Theme Toggle**  
  Improves usability and visual experience across environments.

- **Responsive UI**  
  Works across desktop, tablet, and mobile screens.

## How It Works
The user enters match-day context through the interface:
- current location
- destination / need
- crowd level
- event phase
- priority

The application then applies rule-based decision logic in JavaScript to:
1. evaluate current congestion
2. predict likely crowd changes
3. recommend a route or action
4. display a clear decision and reasoning

## CrowdSense Prediction Logic
The predictive layer works on event context. Example rules include:

- **Before Match** → entry gates may become crowded soon
- **Mid-Innings / Timeout** → food courts and washrooms may see queue spikes
- **Match Ending** → exits may become heavily congested
- **Medical Need** → emergency support overrides standard routing

## Sample Scenarios
1. **Entry + High Crowd + Before Match**  
   Suggest alternate gate and recommend moving immediately

2. **Food + Mid-Innings**  
   Predict rising food queues and recommend visiting now

3. **Washroom + Medium Crowd + Mid-Innings**  
   Predict moderate increase and suggest faster access

4. **Exit + Match Ending**  
   Predict major congestion and suggest Gate 5 / safer exit route

5. **Medical Need**  
   Direct immediate route to Medical Camp

## Technologies Used
- **HTML**
- **CSS**
- **JavaScript**

## File Structure
```bash
crowdwise-india/
│── index.html
│── style.css
│── script.js
│── README.md