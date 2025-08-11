
let btn = document.querySelector("button");
let items = document.querySelectorAll(".item");
let Zoomin = false; // حالة افتراضية

function Zoom() {
    items.forEach(item => {
        if (Zoomin) {
            item.style.transform = "scale(1)";
        } else {
            item.style.transform = "scale(1.2)";
        }
    });
    Zoomin = !Zoomin; // قلب الحالة
}

btn.addEventListener("click", Zoom);