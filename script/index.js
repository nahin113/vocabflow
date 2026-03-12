const renderLessons = async ()=> {
    const url = await fetch(
      "https://openapi.programming-hero.com/api/levels/all"
    );
    const res = await url.json()

    displayLesson(res.data)
}


const renderLevelWord = async (id)=> {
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
                    <button class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class="fa-solid fa-circle-info"></i></button>
                    <button class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class="fa-solid fa-volume-high"></i></button>
                </div>
            </div>
        `;
        wordContainer.append(card)
    })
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