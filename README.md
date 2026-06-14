# Web Development Project 2 - *Bollywood Flashback*

Submitted by: Janavi Bhalala

This web app: Bollywood Flashback is a fun flashcard guessing game where users test their Bollywood movie knowledge by guessing the movie from clues, iconic moments, and plot hints. Users can click a card to flip between the clue and the answer, then click a button to get a random new movie card.

Time spent: **3** hours spent in total

## Required Features

The following **required** functionality is completed:

* [x] **The app displays the title of the card set, a short description, and the total number of cards**

  * [x] Title of card set is displayed
  * [x] A short description of the card set is displayed
  * [x] A list of card pairs is created
  * [x] The total number of cards in the set is displayed

* [x] **A single card at a time is displayed**

  * [x] A single card is displayed at a time
  * [x] Only one half of the information pair is displayed at a time

* [x] **Clicking on the card flips the card over, showing the corresponding component of the information pair**

  * [x] Clicking on a card flips it over, showing the back with corresponding information
  * [x] Clicking on a flipped card again flips it back, showing the front

* [x] **Clicking the next button displays a random new card**

  * [x] The next card is selected at random instead of sequential order

## Stretch Features

The following **optional** features are implemented:

* [ ] Cards contain images in addition to or in place of text
* [x] Cards have different visual styles such as color based on their category

  * [x] Cards have different border colors based on difficulty: Easy, Medium, or Hard

## Additional Features

The following **additional** features are implemented:

* [x] Added a Bollywood/movie-night inspired visual theme.
* [x] Added difficulty labels to each flashcard.
* [x] Added hover effects and smooth visual transitions.
* [x] The card resets to the clue side whenever a new random card is shown.

## Video Walkthrough

Here's a walkthrough of implemented required features:

<img src='walkthrough.gif' title='Video Walkthrough' width='600' alt='Video Walkthrough' />

GIF created with **ezGIF**.

## Notes

One challenge I encountered was making sure the next button selected a random card instead of simply moving through the cards in order. I solved this by generating a random index and checking that it was not the same as the current card.

Another challenge was keeping the flashcard behavior clear for the user. I added labels for the clue side and answer side, as well as a short tap hint so users know they can click the card to flip it.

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
