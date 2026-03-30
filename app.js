const btn_lang = document.querySelector(".btn_lang");
const btn_lang1 = document.querySelector(".btn_lang1");
const link1 = document.querySelector(".link1")
const link2 = document.querySelector(".link2")
const link3 = document.querySelector(".link3")
const link4 = document.querySelector(".link4")
const link5 = document.querySelector(".link5")
const text1 = document.querySelector(".text1")
const text2 = document.querySelector(".text2")
const text3 = document.querySelector(".text3")
const c1 = document.querySelector(".c1")
const c2 = document.querySelector(".c2")
const c3 = document.querySelector(".c3")
const c4 = document.querySelector(".c4")
const c5 = document.querySelector(".c5")
const c6 = document.querySelector(".c6")

const obj = {
    link1: "Uy",
    link2: "Haqida",
    link3: "Narxi",
    link4: "Aloqa",
    link5: "Blog",
    btn_lang1: "uz",
    text1: "O'rganish uchun cheksiz maqsadli joylar!",
    text2: "Bugun orzuingizdagi ta'tilga buyurtma bering.",
    text3: "Hoziroq band qiling!",
    c1: "Eng yaxshi tanlovlar",
    c2: "Ajoyib manzaraga ega 800 dan ortiq sayohat joylarini tanlang va yaqin atrofdagi qiziqarli tadbirlarga qo'shiling!",
    c3: "Sifat yo'riqnomasi",
    c4: "Sizni ushbu sohada 20 yildan ortiq tajribaga ega bo'lgan ekskursiya gidlarimiz kutib oladi.",
    c5: "Oson bron qilish",
    c6: "Sinfdagi eng yaxshi chipta bron qilish tizimi",
}

const obj2 = {
    link1: "Дом",
    link2: "О кем-то",
    link3: "Цены",
    link4: "Контакт",
    link5: "Блог",
    btn_lang1: "ru",
    text1: "Неограниченное количество мест для посещения!",
    text2: "Забронируйте отпуск своей мечты уже сегодня!",
    text3: "Забронируйте сейчас!",
    c1: "Лучшие варианты",
    c2: "Выберите из более чем 800 туристических направлений с захватывающими видами и примите участие в интересных мероприятиях поблизости!",
    c3: "Квалифицированное сопровождение",
    c4: "Вас встретят наши гиды с более чем 20-летним опытом работы в этой области.",
    c5: "Простое бронирование",
    c6: "Лучшая в своем классе система бронирования билетов",
}

btn_lang.addEventListener("click", () => {
    if (btn_lang1.textContent === obj.btn_lang1) {
        btn_lang1.textContent = obj2.btn_lang1;
        link1.textContent = obj2.link1;
        link2.textContent = obj2.link2;
        link3.textContent = obj2.link3;
        link4.textContent = obj2.link4;
        link5.textContent = obj2.link5;
        text1.textContent = obj2.text1;
        text2.textContent = obj2.text2;
        text3.textContent = obj2.text3;
        c1.textContent = obj2.c1;
        c2.textContent = obj2.c2;
        c3.textContent = obj2.c3;
        c4.textContent = obj2.c4;
        c5.textContent = obj2.c5;
        c6.textContent = obj2.c6;

    } else {
        btn_lang1.textContent = obj.btn_lang1;
        link1.textContent = obj.link1;
        link2.textContent = obj.link2;
        link3.textContent = obj.link3;
        link4.textContent = obj.link4;
        link5.textContent = obj.link5;
        text1.textContent = obj.text1;
        text2.textContent = obj.text2;
        text3.textContent = obj.text3;
        c1.textContent = obj.c1;
        c2.textContent = obj.c2;
        c3.textContent = obj.c3;
        c4.textContent = obj.c4;
        c5.textContent = obj.c5;
        c6.textContent = obj.c6;
    }
})
