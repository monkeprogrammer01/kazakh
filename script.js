// ====== Переводы ======
const translations = {
    kz: {
        lessonTitle: "Сабақ — TASPA",
        tagline: "Өзге тілдің бәрін біл, өз тіліңді құрметте",
        navHome: "Басты бет",
        navCourses: "Курстар",
        navAbout: "Біз туралы",
        videoTitle: "Сабақ бейнесі",
        lessonName: "Сабақ: Қазақ тілі A1",
        lessonDesc: "Бұл сабақта негізгі сөздер мен тіркестерді үйренесіз.",
        progress: "Жалпы прогресс: 30%",
        submitQuiz: "Тексеру",
        markDone: "Өткен ретінде белгілеу",
        doneStatusDone: "Өтті",
        doneStatusNot: "Өтпеді"
    },
    ru: {
        lessonTitle: "Урок — TASPA",
        tagline: "Өзге тілдің бәрін біл, өз тіліңді құрметте",
        navHome: "Главная",
        navCourses: "Курсы",
        navAbout: "О нас",
        videoTitle: "Видео урока",
        lessonName: "Урок: Казахский язык A1",
        lessonDesc: "В этом уроке вы изучите основные слова и выражения.",
        progress: "Общий прогресс: 30%",
        submitQuiz: "Проверить",
        markDone: "Отметить как пройденный",
        doneStatusDone: "Пройден",
        doneStatusNot: "Не пройден"
    },
    en: {
        lessonTitle: "Lesson — TASPA",
        tagline: "Өзге тілдің бәрін біл, өз тіліңді құрметте",
        navHome: "Home",
        navCourses: "Courses",
        navAbout: "About",
        videoTitle: "Lesson Video",
        lessonName: "Lesson: Kazakh A1",
        lessonDesc: "In this lesson, you will learn basic words and phrases.",
        progress: "Overall progress: 30%",
        submitQuiz: "Check",
        markDone: "Mark as done",
        doneStatusDone: "Done",
        doneStatusNot: "Not done"
    }
};

// ====== Мультиязычность ======
function setLang(lang) {
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });
    localStorage.setItem("taspa_lang", lang);
}

// ====== База курсов ======
const COURSES = [
    {
        id: "kaz-a1",
        title: "Қазақ тілі A1",
        level: "A1",
        desc: "Бастапқы деңгей, негізгі сөздер мен тіркестер.",
        lessons: [
            {
                id: "a1-1",
                title: "Шылау және оның түрлері",
                video: "https://www.youtube.com/embed/spmF2fpqOSs?si=FzPkUOr2VY7BuCMz",
                text: "Шылау – сөздерді немесе сөйлемдерді өзара байланыстыратын, бірақ өздігінен мағына бермейтін көмекші сөздер.",
                quiz: [
                    {
                        q: "Шылау түрлерін табыңыз. Және, үшін, ғана",
                        choices: [
                            "Талғаулықты, ыңғайлас, толымсыз",
                            "Сөз тудырушы, сөз түрлендіруші, жалғау",
                            "Қарсылықты, демеулік, оқшау",
                            "Жалғаулық, септеулік, демеулік",
                            "Одағай, еліктеу сөз, үстеу"
                        ],
                        answer: 3
                    },
                    {
                        q: "Шылау қатысқан сөйлемді анықтаңыз.",
                        choices: [
                            "Оның ойын кейін білдім.",
                            "Гүлсім оны бұрын көрмеген екен.",
                            "Одан бұрын хабарды жеткізіпті.",
                            "Әрі жығыл десең, бері жығылады.",
                            "Бірге жатқан момындарға күн көрсетпейді."
                        ],
                        answer: 3
                    },
                    {
                        q: "Шылауға тән емес ерекшелікті табыңыз.",
                        choices: [
                            "Толық лексикалық мағынасы болмайды.",
                            "Түрленбейді.",
                            "Адамның әр түрлі көңіл-күйін білдіреді.",
                            "Сөйлем мүшесі бола алмайды.",
                            "Сөздерді байланыстырады не толық мағыналы сөзге қосымша мән үстейді."
                        ],
                        answer: 2
                    },
                    {
                        q: "«Сайын, қарай, соң, қабат» шылаулары қандай шылау тобына жатады?",
                        choices: [
                            "Қарсылықты",
                            "Демеулік",
                            "Талғаулықты",
                            "Шартты",
                            "Септеулік"
                        ],
                        answer: 4
                    },
                    {
                        q: "«-ды» шылауы қай сөзде нақтылау мәнді демеулік шылау болып тұр?",
                        choices: [
                            "Қараған(ды) жер.",
                            "Ол көргенін айтқан(ды).",
                            "Бала қаз(ды) қуды.",
                            "Әуелі қатты ұялып қысыл(ды).",
                            "Бар(ды) бағалай біл."
                        ],
                        answer: 1
                    }
                ]


            },
            {
                id: "a1-2",
                title: "Қарапайым сұрақтар",
                video: "",
                text: "Қалайсың? Қайдансың? т.б. сұрақтарды үйренеміз.",
                quiz: [
                    {q: "'Қалайсың?' — бұл:", choices: ["Қалайсың?", "Который час?", "Где ты?"], answer: 0}
                ]
            }
        ]
    },
    {
        id: "kaz-a2",
        title: "Қазақ тілі A2",
        level: "A2",
        desc: "Сөйлеу дағдыларын жетілдіру және қарапайым мәтіндерді оқу.",
        lessons: [
            {id: "a2-1", title: "Отбасы мен достар", video: "", text: "Сөздер: ана, әке, бауыр...", quiz: []},
            {id: "a2-2", title: "Нарықта", video: "", text: "Фразалар: Қанша тұрады? Мен аламын...", quiz: []}
        ]
    },
    {
        id: "kaz-b1",
        title: "Қазақ тілі B1",
        level: "B1",
        desc: "Күрделі мәтіндер мен пікірталастар үшін дайындық.",
        lessons: [
            {id: "b1-1", title: "Жұмыс және оқу", video: "", text: "Тақырыптар: жұмыс, білім, мансап...", quiz: []}
        ]
    }
];

// ====== Утилиты ======
function el(q) {
    return document.querySelector(q);
}

function elAll(q) {
    return document.querySelectorAll(q);
}

function qs(name) {
    return new URLSearchParams(location.search).get(name);
}

function findCourseById(id) {
    return COURSES.find(c => c.id === id);
}

function markLessonCompleted(lessonId) {
    const done = JSON.parse(localStorage.getItem("taspa_done") || "[]");
    if (!done.includes(lessonId)) {
        done.push(lessonId);
        localStorage.setItem("taspa_done", JSON.stringify(done));
    }
}

function isLessonDone(lessonId) {
    const done = JSON.parse(localStorage.getItem("taspa_done") || "[]");
    return done.includes(lessonId);
}

// ====== Рендер курсов на courses.html ======
function renderCourses(filterValue = "all") {
    const container = el("#course-container");
    if (!container) return;
    container.innerHTML = "";
    let filtered = filterValue === "all" ? COURSES : COURSES.filter(c => c.level === filterValue);
    filtered.forEach(course => {
        const card = document.createElement("div");
        card.className = "course-card card";
        card.innerHTML = `
          <div class="meta">${course.level}</div>
          <h3>${course.title}</h3>
          <p>${course.desc}</p>
          <div class="course-actions">
            <a class="btn primary" href="course.html?course=${course.id}">Көру</a>
          </div>
        `;
        container.appendChild(card);
    });
}

// ====== Фильтр по уровню ======
function setupFilter() {
    const filter = el("#filter-level");
    if (!filter) return;
    filter.addEventListener("change", () => renderCourses(filter.value));
    // сразу показать все
    renderCourses(filter.value || "all");
}

// ====== Страница конкретного курса ======
function renderCoursePage() {
    const container = el("#course-container");
    if (!container) return;

    const courseId = qs("course");
    const course = findCourseById(courseId);
    if (!course) {
        container.innerHTML = `<p>Курс табылмады. <a href="courses.html">Курстарға оралу</a></p>`;
        return;
    }

    container.innerHTML = `
    <div class="page-head">
      <div>
        <h1>${course.title}</h1>
        <div class="muted">${course.level} • ${course.lessons.length} сабақ</div>
        <p>${course.desc}</p>
      </div>
      <div class="center">
        <a class="btn primary" href="lesson.html?course=${course.id}&lesson=${course.lessons[0].id}">Бастау</a>
      </div>
    </div>
    <div class="lesson-wrap">
      <div>
        <div class="card video">
          <div style="padding:8px">
            <strong>Мазмұны</strong>
            <ul id="lessons-list" style="margin-top:12px"></ul>
          </div>
        </div>
      </div>
      <aside class="lesson-sidebar">
        <div class="lesson-meta">
          <div><strong>Прогресс</strong></div>
          <div style="margin-top:8px">Өтті: <span id="done-count">0</span> / ${course.lessons.length}</div>
        </div>
      </aside>
    </div>
    `;

    const list = el("#lessons-list");
    course.lessons.forEach(l => {
        const li = document.createElement("li");
        const done = isLessonDone(l.id) ? " ✅" : "";
        li.innerHTML = `<a href="lesson.html?course=${course.id}&lesson=${l.id}">${l.title}</a> <span class="muted">${done}</span>`;
        list.appendChild(li);
    });
    el("#done-count").textContent = course.lessons.filter(l => isLessonDone(l.id)).length;
}

// ====== Страница урока ======
function renderLessonPage() {
    const container = el("#lesson-container");
    if (!container) return;

    const courseId = qs("course");
    const lessonId = qs("lesson");
    const course = findCourseById(courseId);
    if (!course) {
        container.innerHTML = `<p>Курс табылмады. <a href="courses.html">Курстарға оралу</a></p>`;
        return;
    }

    const lesson = course.lessons.find(l => l.id === lessonId);
    if (!lesson) {
        container.innerHTML = `<p>Сабақ табылмады. <a href="course.html?course=${course.id}">Курске оралу</a></p>`;
        return;
    }

    container.innerHTML = `
    <div class="page-head">
      <div>
        <h1>${lesson.title}</h1>
        <div class="muted">${course.title} • ${course.level}</div>
      </div>
      <div class="center">
        <a class="btn ghost" href="course.html?course=${course.id}">Мазмұны</a>
      </div>
    </div>

    <div class="lesson-wrap">
      <div>
        <div class="video card">
          ${lesson.video ? `<div style="position:relative;padding-top:56.25%"><iframe src="${lesson.video}" style="position:absolute;inset:0;width:100%;height:100%;border:0" allowfullscreen></iframe></div>` : `<div style="padding:18px;color:var(--muted)">Видео жоқ</div>`}
          <div style="padding:12px">
            <h3>Материал</h3>
            <p>${lesson.text}</p>
          </div>
        </div>

        <div class="card" style="margin-top:12px;padding:12px">
          <h3>Тест</h3>
          <div id="quiz-area"></div>
          <div style="margin-top:12px">
            <button id="submit-quiz" class="btn primary">${translations.kz.submitQuiz}</button>
            <span id="quiz-result" style="margin-left:12px;color:var(--brand-dark);font-weight:700"></span>
          </div>
        </div>
      </div>

      <aside class="lesson-sidebar">
        <div class="lesson-meta">
          <div><strong>Әрекеттер</strong></div>
          <div style="margin-top:10px">
            <button id="mark-done" class="btn ghost">${translations.kz.markDone}</button>
          </div>
          <div style="margin-top:12px">
            <div class="muted">Статус:</div>
            <div id="done-status" style="margin-top:6px"></div>
          </div>
        </div>
      </aside>
    </div>
    `;

    // Quiz
    const qa = lesson.quiz || [];
    const quizArea = el("#quiz-area");
    quizArea.innerHTML = "";
    if (qa.length === 0) quizArea.innerHTML = `<div class="muted">Сұрақтар жоқ</div>`;
    qa.forEach((q, i) => {
        const field = document.createElement("div");
        field.style.padding = "8px 0";
        field.innerHTML = `<div style="font-weight:700">${i + 1}. ${q.q}</div>`;
        q.choices.forEach((ch, ci) => {
            const input = document.createElement("div");
            input.innerHTML = `
            <label style="display:block;margin-top:6px">
              <input type="radio" name="q-${i}" value="${ci}" /> ${ch}
            </label>
            `;
            field.appendChild(input);
        });
        quizArea.appendChild(field);
    });

    el("#submit-quiz").addEventListener("click", () => {
        if (qa.length === 0) {
            el("#quiz-result").textContent = "Сұрақтар жоқ";
            return;
        }
        let correct = 0;
        qa.forEach((q, i) => {
            const sel = document.querySelector(`input[name="q-${i}"]:checked`);
            const v = sel ? parseInt(sel.value, 10) : -1;
            if (v === q.answer) correct++;
        });
        el("#quiz-result").textContent = `Нәтиже: ${correct} / ${qa.length}`;
        if (correct === qa.length && qa.length > 0) {
            markLessonCompleted(lesson.id);
            updateDoneStatus(lesson.id);
        }
    });

    el("#mark-done").addEventListener("click", () => {
        markLessonCompleted(lesson.id);
        updateDoneStatus(lesson.id);
    });

    function updateDoneStatus(id) {
        const status = el("#done-status");
        if (isLessonDone(id)) status.innerHTML = `<span class="progress-pill">${translations.kz.doneStatusDone}</span>`;
        else status.innerHTML = `<span class="muted">${translations.kz.doneStatusNot}</span>`;
    }

    updateDoneStatus(lesson.id);
}

// ====== Инициализация ======
// document.addEventListener("DOMContentLoaded", () => {
//     const lang = localStorage.getItem("taspa_lang") || "kz";
//     setLang(lang);
//
//     setupFilter();      // для courses.html
//     renderCoursePage();  // для course.html
//     renderLessonPage();  // для lesson.html
// });

document.addEventListener("DOMContentLoaded", () => {
    const lang = localStorage.getItem("taspa_lang") || "kz";
    setLang(lang);

    const filter = document.getElementById("filter-level");
    const courseContainer = document.getElementById("course-container");
    const lessonContainer = document.getElementById("lesson-container");

    if (filter && courseContainer) {
        // Страница courses.html
        const applyFilter = () => {
            const v = filter.value || "all";
            const filtered = v === "all" ? COURSES : COURSES.filter(c => c.level === v);
            courseContainer.innerHTML = "";
            filtered.forEach(c => {
                const card = document.createElement("div");
                card.className = "course-card card";
                card.innerHTML = `
                  <div class="meta">${c.level}</div>
                  <h3>${c.title}</h3>
                  <p>${c.desc}</p>
                  <div class="course-actions">
                    <a class="btn primary" href="course.html?course=${c.id}">Көру</a>
                  </div>
                `;
                courseContainer.appendChild(card);
            });
        };
        filter.addEventListener("change", applyFilter);
        applyFilter();
    } else if (courseContainer) {
        // Страница course.html
        renderCoursePage();
    } else if (lessonContainer) {
        // Страница lesson.html
        renderLessonPage();
    }
});


/**
 * Түймені басқан кезде пайдаланушыны жаңа бетке бағыттайтын функция.
 */
function openLogin() {
    // Ашқыңыз келетін беттің URL мекенжайын көрсетіңіз
    const targetUrl = 'login.html';


    window.location.href = targetUrl;
}

// Түйме элементін аламыз
const button = document.getElementById('openPageButton');

// Түймені басу оқиғасына тыңдаушыны қосамыз
if (button) {
    button.addEventListener('click', openNewPage);
}