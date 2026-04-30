const urlParams = new URLSearchParams(window.location.search);
const eventId = urlParams.get("id");

// قاعدة بيانات الفعاليات
const events = {
    1: {
        title: "مهرجان الثقافة الجامعي",
        date: "2026-05-20",
        location: "الحرم الرئيسي",
        category: "ثقافة",
        image: "img/event1.jpg",
        gallery: ["img/event1.jpg", "img/event2.jpg", "img/event3.jpg"],
        description:
            "مهرجان الثقافة الجامعي هو فعالية سنوية تجمع بين الفنون، المسرح، التراث، والإبداع الطلابي، بهدف تعزيز الهوية الثقافية داخل الجامعة."
    },
    2: {
        title: "بطولة كرة السلة",
        date: "2026-05-18",
        location: "الملعب",
        category: "رياضة",
        image: "img/event2.jpg",
        gallery: ["img/event2.jpg", "img/event3.jpg"],
        description:
            "بطولة كرة السلة تجمع فرق الكليات في منافسة حماسية، مع جوائز لأفضل الفرق واللاعبين وتشجيع للروح الرياضية."
    },
    3: {
        title: "حفل الموسيقى السنوي",
        date: "2026-05-22",
        location: "المسرح الجامعي",
        category: "موسيقى",
        image: "img/event4.jpg",
        gallery: ["img/event4.jpg", "img/event1.jpg"],
        description:
            "أمسية موسيقية مميزة تقدمها فرق طلابية موهوبة، تشمل عروضاً موسيقية متنوعة وتتيح للطلاب إبراز مواهبهم الفنية."
    },
    4: {
        title: "ورشة تطوير الويب",
        date: "2026-05-25",
        location: "قاعة المؤتمرات",
        category: "ورشات",
        image: "img/event5.jpeg",
        gallery: ["img/event5.jpeg", "img/event1.jpg"],
        description:
            "ورشة عملية لتعلم أساسيات تطوير الويب باستخدام HTML وCSS وJavaScript، مع تطبيقات عملية ومشاريع صغيرة."
    },
    5: {
        title: "معرض المشاريع الطلابية",
        date: "2026-05-28",
        location: "الحرم الرئيسي",
        category: "تقنية",
        image: "img/event3.jpg",
        gallery: ["img/event3.jpg", "img/event5.jpeg"],
        description:
            "معرض يعرض أفضل مشاريع الطلاب في مجالات التقنية والابتكار، مع فرصة للتقييم والتفاعل مع أصحاب المشاريع."
    }
};

const data = events[eventId];

// عرض بيانات الفعالية
if (data) {
    document.getElementById("event-title").textContent = data.title;
    document.getElementById("event-date").textContent = data.date;
    document.getElementById("event-location").textContent = data.location;

    const catEl = document.getElementById("event-category");
    catEl.textContent = data.category;

    if (data.category === "ثقافة") catEl.classList.add("bg-primary");
    if (data.category === "رياضة") catEl.classList.add("bg-success");
    if (data.category === "موسيقى") catEl.classList.add("bg-warning", "text-dark");
    if (data.category === "ورشات") catEl.classList.add("bg-danger");
    if (data.category === "تقنية") catEl.classList.add("bg-info", "text-dark");

    document.getElementById("event-image").src = data.image;
    document.getElementById("event-description").textContent = data.description;

    // معرض الصور
    const galleryContainer = document.getElementById("gallery-container");
    data.gallery.forEach(img => {
        galleryContainer.innerHTML += `
            <div class="col-4">
                <img src="${img}" class="img-fluid rounded">
            </div>
        `;
    });

    // فعاليات ذات صلة
    const relatedContainer = document.getElementById("related-events");
    Object.keys(events).forEach(id => {
        if (id !== eventId && events[id].category === data.category) {
            relatedContainer.innerHTML += `
                <div class="col-md-4">
                    <div class="card h-100">
                        <img src="${events[id].image}" class="card-img-top">
                        <div class="card-body">
                            <h5 class="card-title">${events[id].title}</h5>
                            <a href="event.html?id=${id}" class="btn btn-primary w-100 mt-2">عرض التفاصيل</a>
                        </div>
                    </div>
                </div>
            `;
        }
    });

    // تعبئة بيانات الـ Modal
    document.getElementById("modal-event-title").
    textContent = data.title;
    document.getElementById("modal-event-date").textContent = data.date;
    document.getElementById("modal-event-location").textContent = data.location;

    // زر تأكيد الحجز
    document.getElementById("confirmBooking").addEventListener("click", () => {
        document.getElementById("bookingSuccess").classList.remove("d-none");
    });

} else {
    document.getElementById("event-title").textContent = "الفعالية غير موجودة";
}