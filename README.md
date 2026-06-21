# Web Development Project 3 - *Bollywood Flashback: Flashcards Part 2*

Submitted by: **Janavi Bhalala**

This web app: **Bollywood Flashback is an interactive Bollywood movie flashcard game where users guess the movie title from clues, submit answers, receive feedback, flip cards to reveal answers, and move forward or backward through the card set.**

Time spent: **2** hours spent in total

## Required Features

The following **required** functionality is completed:

  * [x] **The user can submit a guess into an input box before seeing the flipside of a card**

  * [x] Application features a clearly labeled input box with a submit button where users can type in a guess
  * [x] Clicking on the submit button with an incorrect answer shows visual feedback that it is wrong
  * [x] Clicking on the submit button with a correct answer shows visual feedback that it is correct

  * [x] **The user can navigate through an ordered list of cards**
  * [x] A forward/next button displayed on the card navigates to the next card in a set sequence when clicked
  * [x] A previous/back button displayed on the card returns to the previous card in the set sequence when clicked
  * [x] Both the next and back buttons have a visual indication that the user is at the beginning or end of the list, preventing wrap-around navigation

## Stretch Features

The following **optional** features are implemented:

* [ ] A shuffle button is available to randomize the order of the cards
* [ ] A user's answer may be counted as correct even when it is slightly different from the target answer
* [x] Cards have different visual styles such as color based on their category
* [x] Cards have different border colors based on difficulty: Easy, Medium, or Hard

## Additional Features

The following **additional** features are implemented:

* [x] The card resets to the clue side whenever the user navigates to a new card
* [x] The guess input and feedback message reset when moving to another card
* [x] A card progress indicator shows the current card number out of the total number of cards
* [x] The app continues the Bollywood/movie-night visual theme from Part 1

## Video Walkthrough

Here's a walkthrough of implemented required features:

<img src='walkthrough.gif' title='Video Walkthrough' width='600' alt='Video Walkthrough' />

GIF created with **ezGIF.com**.

## Notes

One challenge I encountered was changing the app from showing random cards in Part 1 to moving through the cards in an ordered sequence for Part 2. I solved this by tracking the current card index with state and creating separate functions for the next and back buttons.

Another challenge was making sure each card started fresh when the user navigated to a new one. I added reset behavior so the card flips back to the clue side, clears the input, and removes previous feedback.

## License

```
Copyright 2026 Janavi Bhalala

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
```
