# Ideal Type World Cup

## Overview

This project is an "Ideal Type World Cup" website, similar to piku.co.kr. It allows users to choose between two options over several rounds until a single winner is determined. The application is built with modern HTML, CSS, and JavaScript, without any external frameworks.

## Design and Features

### Visual Design

*   **Aesthetics:** The application has a clean, modern, and visually appealing design. It uses a balanced layout, good spacing, and a pleasant color scheme.
*   **Responsiveness:** The layout is fully responsive and works well on both desktop and mobile devices.
*   **Interactivity:** The choices are presented as clickable cards that have hover effects. A progress bar shows the user's progress through the current round. The final winner is displayed prominently.
*   **Typography:** The font choice is modern and easy to read. Headings and other text elements are sized appropriately to create a clear visual hierarchy.

### Features

*   **Game Logic:** The game starts with a set of candidates (e.g., 16). In each round, the user is presented with two candidates and must choose one. The winners proceed to the next round. This continues until a single winner is left.
*   **Rounds:** The game progresses through rounds: Round of 16, Quarter-finals, Semi-finals, and the Final. The current round is displayed to the user.
*   **Randomization:** The candidates are shuffled at the beginning of the game and at the start of each new round to ensure a different experience each time.
*   **Winner Display:** At the end of the game, the winner is displayed with a larger image and a "Play Again" button to restart the game.
*   **Progress Bar:** A progress bar visually indicates the user's progress within the current round.

## Current Plan

The current plan is to create the initial version of the Ideal Type World Cup website.

### Steps:

1.  **Create `index.html`:** Set up the basic HTML structure for the game, including the title, round display, and containers for the two choices.
2.  **Create `style.css`:** Style the elements to create a visually appealing and responsive layout. This includes styling the choice cards, a progress bar, and the winner screen.
3.  **Create `main.js`:** Implement the game logic, including:
    *   A data structure for the candidates.
    *   Functions to manage the rounds and matches.
    *   Event listeners to handle user selections.
    *   Logic to determine the winner and display the final screen.
    *   A "Play Again" feature.
