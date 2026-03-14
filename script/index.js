const createElement = (arr)=>{
    const htmlElements = arr.map(el => `<span class="btn">${el}</span>`)
    return htmlElements.join(" ")
}

function pronounceWord(word) {
    const utterance = new SpeechSynthesisUtterance(word)
    utterance.lang = "en-EN"
    window.speechSynthesis.speak(utterance)
}

const maageSpinner = (status)=> {
    if(status) {
        document.querySelector('#spinner').classList.remove("hidden")
        document.querySelector('#word-container').classList.add("hidden")
    }
    else {
        document.querySelector("#word-container").classList.remove("hidden");
        document.querySelector("#spinner").classList.add("hidden");
    }
}

const renderLessons = async ()=> {
    const url = await fetch(
      "https://openapi.programming-hero.com/api/levels/all"
    );
    const res = await url.json()

    displayLesson(res.data)
}


const renderLevelWord = async (id)=> {
    maageSpinner(true)
    const url = await fetch(`https://openapi.programming-hero.com/api/level/${id}`)
    const res = await url.json()
    removeActive()
    document.querySelector(`#lesson-btn-${id}`).classList.add('active')
    displayLevelWord(res.data)
}

const removeActive = ()=> {
    const allLesson = document.querySelectorAll(".lesson-class")

    allLesson.forEach(lesson => {
        lesson.classList.remove('active')
    })
}

const displayLevelWord = (words)=> {
    const wordContainer = document.querySelector('#word-container')
    wordContainer.innerHTML = ""

    if(words.length === 0) {
        wordContainer.innerHTML = `
        <div class="text-center col-span-full rounded-xl space-y-6 py-10 font-bangla">
            <img class="mx-auto" src="./assets/alert-error.png" alt="">
            <p class="text-xl font-medium text-gray-400">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
            <h2 class="font-bold text-4xl">নেক্সট Lesson এ যান</h2>
          </div>
        `;
        maageSpinner(false)
        return
    }

    words.forEach(word => {
        const card = document.createElement('div')
        card.innerHTML = `
         <div class="bg-white rounded-xl shadow-sm text-center py-10 px-5 space-y-4">
                <h2 class="font-bold text-2xl">${
                  word.word ? word.word : "শব্দ পাওয়া যায় নি"
                }</h2>
                <p class="font-semibold">Meaning/Pronunciation</p>
                <p class="font-bangla text-2xl font-medium">"${
                  word.meaning ? word.meaning : "অর্থ পাওয়া যায় নি"
                }/${
          word.pronunciation ? word.pronunciation : "pronunciation পাওয়া যায় নি"
        }"</p>
                <div class="flex justify-between items-center">
                    <button onclick="loadWordDetail(${
                      word.id
                    })" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class="fa-solid fa-circle-info"></i></button>
                    <button onclick="pronounceWord('${word.word}')" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class="fa-solid fa-volume-high"></i></button>
                </div>
            </div>
        `;
        wordContainer.append(card)
    })
    maageSpinner(false)
}


const loadWordDetail = async (id)=> {
    const url = await fetch(`https://openapi.programming-hero.com/api/word/${id}`);
    const res = await url.json()
    displayWordDetails(res.data)
}

const displayWordDetails = (word)=> {
 const detailsContainer = document.querySelector('#details-container')
 detailsContainer.innerHTML = `
  <div>
            <h2 class="text-2xl font-bold">${word.word}(<i class="fa-solid fa-microphone-lines"></i> :${word.pronunciation})</h2>
          </div>
          <div>
            <h2 class="font-bold">Meaning</h2>
            <p>${word.meaning}</p>
          </div>
          <div>
            <h2 class="font-bold">Example</h2>
            <p>${word.sentence}</p>
          </div>
          <div>
            <h2 class="font-bold">Synonym</h2>
            <div>${createElement(word.synonyms)}</div>
          </div>
 `;
 document.querySelector("#word_modal").showModal();
}

const displayLesson = (lessons)=> {
    const levelContainer = document.querySelector('#level-container')
    levelContainer.innerHTML = ""

    lessons.forEach(lesson => {
        const btnDiv = document.createElement('div')
        btnDiv.innerHTML = `
        <button id="lesson-btn-${lesson.level_no}" onclick="renderLevelWord(${lesson.level_no})"  class="btn btn-outline btn-primary lesson-class"><i class="fa-solid fa-book-open"></i>Lesson - ${lesson.level_no}</button>
        `;
        levelContainer.append(btnDiv)
    })
}

renderLessons()

document.querySelector('#btn-search').addEventListener("click", async ()=> {
    removeActive()
    const input = document.querySelector("#input-search")
    const searchValue =input.value.trim().toLowerCase()

    const url = await fetch("https://openapi.programming-hero.com/api/words/all");
    const res = await url.json()

    const allWords = res.data

    const filterWords = allWords.filter(word=> word.word.toLowerCase().includes(searchValue))

    displayLevelWord(filterWords)

})