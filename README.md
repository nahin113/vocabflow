# 📚 VocabFlow – Interactive Vocabulary Learning App

VocabFlow is a dynamic vocabulary learning platform built with **HTML, CSS, and JavaScript**.  
It allows users to explore vocabulary by levels, view word details, search vocabulary, save words, and listen to pronunciation using the **Web Speech API**.

---

## 🚀 API Endpoints

### Get All Levels

https://openapi.programming-hero.com/api/levels/all

### Get Words by Level

https://openapi.programming-hero.com/api/level/{id}

Example:
https://openapi.programming-hero.com/api/level/5

### Get Word Details

https://openapi.programming-hero.com/api/word/{id}

Example:
https://openapi.programming-hero.com/api/word/5

### Get All Words

https://openapi.programming-hero.com/api/words/all

---

## ⚙️ Features

### 1. Dynamic Lesson Levels

- Fetch lesson levels from API
- Automatically generate lesson buttons
- Display lessons dynamically on page load

### 2. Vocabulary Cards by Level

- Clicking a lesson loads vocabulary
- Each card shows:
  - Word
  - Meaning
  - Pronunciation
  - Action buttons
- Shows **"No Word Found"** if a lesson has no words

### 3. Active Lesson Button

The selected lesson button is highlighted so users know which lesson is active.

### 4. Vocabulary Details Modal

Clicking the details icon opens a modal showing:

- Word with pronunciation
- Example sentence
- Synonyms
- "Complete Learning" button

Data is loaded dynamically from the API.

### 5. Error Handling

- Avoid displaying `undefined` or `null`
- Display proper messages if data is missing

### 6. Loading Spinner

Shows a loading spinner while vocabulary data is loading from the API.

### 7. Search Functionality

Users can search vocabulary instantly.

Features:

- Real-time search
- Displays matching words
- Resets active lesson button

### 8. Save Word Feature

- Users can save vocabulary using a heart icon
- Saved words appear in a separate section

### 9. Voice Pronunciation

Uses the Web Speech API to pronounce vocabulary words.

Example function:

```javascript
function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN";
  window.speechSynthesis.speak(utterance);
}
```
