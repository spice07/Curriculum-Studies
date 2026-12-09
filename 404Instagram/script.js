
/* =========================
   写真設定
========================= */

// 使用する写真
const photos = [
    "images/photo1.jpg",
    "images/photo2.jpg",
    "images/photo3.jpg",
    "images/photo4.jpg",
    "images/photo5.jpg"
];

// 現在表示している写真の番号
let currentIndex = 0;

// 写真ごとのロック状態
// true = 解除済み
// false = ロック中
// 最初の写真だけ解除済みにする
let unlockedPhotos = photos.map((photo, index) => {
    return index === 0;
});


/* =========================
   初期化
========================= */

document.addEventListener("DOMContentLoaded", function() {

    createDots();

    updatePhoto();

});


/* =========================
   ページドット作成
========================= */

function createDots() {

    const dotsContainer = document.getElementById("dots");

    dotsContainer.innerHTML = "";

    photos.forEach((photo, index) => {

        const dot = document.createElement("span");

        dot.classList.add("dot");

        dot.addEventListener("click", function() {
            currentIndex = index;
            updatePhoto();
        });

        dotsContainer.appendChild(dot);

    });

}


/* =========================
   写真表示更新
========================= */

function updatePhoto() {

    const mainPhoto = document.getElementById("main-photo");

    // 写真を変更
    mainPhoto.src = photos[currentIndex];

    // ドットを更新
    const dots = document.querySelectorAll(".dot");

    dots.forEach((dot, index) => {

        if (index === currentIndex) {
            dot.classList.add("active");
        } else {
            dot.classList.remove("active");
        }

    });

    // ロック表示を更新
    updateLock();

}


/* =========================
   ロック表示
========================= */

function updateLock() {

    const lockOverlay = document.getElementById("lock-overlay");

    const lockText = document.getElementById("lock-text");

    if (unlockedPhotos[currentIndex]) {

        // 解除済みならロックを隠す
        lockOverlay.classList.add("hidden");

    } else {

        // ロック中なら表示する
        lockOverlay.classList.remove("hidden");

        // 写真番号を表示
        lockText.textContent = (currentIndex + 1) + "枚目";

    }

}


/* =========================
   ロック解除
========================= */

function unlockCurrentPhoto() {

    // 現在の写真を解除済みにする
    unlockedPhotos[currentIndex] = true;

    // 表示更新
    updateLock();

}


/* =========================
   写真切り替え
========================= */

function changePhoto(direction) {

    currentIndex += direction;

    // 最後から最初へ
    if (currentIndex >= photos.length) {
        currentIndex = 0;
    }

    // 最初から最後へ
    if (currentIndex < 0) {
        currentIndex = photos.length - 1;
    }

    updatePhoto();

}


/* =========================
   拡大表示
========================= */

function openLightbox() {

    // ロック中なら拡大しない
    if (!unlockedPhotos[currentIndex]) {
        return;
    }

    const lightbox = document.getElementById("lightbox");

    const largePhoto = document.getElementById("large-photo");

    largePhoto.src = photos[currentIndex];

    lightbox.classList.add("active");

}


/* =========================
   拡大表示中の写真切り替え
========================= */

function changeLargePhoto(direction) {

    currentIndex += direction;

    if (currentIndex >= photos.length) {
        currentIndex = 0;
    }

    if (currentIndex < 0) {
        currentIndex = photos.length - 1;
    }

    // ロック中なら拡大表示せず、通常画面に戻す
    if (!unlockedPhotos[currentIndex]) {

        closeLightbox();

        updatePhoto();

        return;
    }

    updatePhoto();

    // 拡大画像も更新
    document.getElementById("large-photo").src =
        photos[currentIndex];

}


/* =========================
   拡大表示終了
========================= */

function closeLightbox(event) {

    if (event) {

        // 背景または×ボタンを押した場合だけ閉じる
        if (
            event.target.id !== "lightbox" &&
            !event.target.classList.contains("close-button")
        ) {
            return;
        }

    }

    document.getElementById("lightbox")
        .classList.remove("active");

}


/* =========================
   キーボード操作
========================= */

document.addEventListener("keydown", function(event) {

    const lightbox = document.getElementById("lightbox");

    // 拡大表示中
    if (lightbox.classList.contains("active")) {

        if (event.key === "ArrowRight") {
            event.preventDefault();
            changeLargePhoto(1);
        }

        if (event.key === "ArrowLeft") {
            event.preventDefault();
            changeLargePhoto(-1);
        }

        if (event.key === "Escape") {
            event.preventDefault();
            closeLightbox();
        }

    } else {

        // 通常の写真表示中
        if (event.key === "ArrowRight") {
            event.preventDefault();
            changePhoto(1);
        }

        if (event.key === "ArrowLeft") {
            event.preventDefault();
            changePhoto(-1);
        }

    }

});

/* =========================
   スマホのスワイプ操作
========================= */

let touchStartX = 0;
let touchEndX = 0;

const photoContainer = document.querySelector(".photo-container");

photoContainer.addEventListener("touchstart", function(event) {

    touchStartX = event.changedTouches[0].screenX;

}, { passive: true });


photoContainer.addEventListener("touchend", function(event) {

    touchEndX = event.changedTouches[0].screenX;

    const difference = touchEndX - touchStartX;

    // 小さな動きは無視
    if (Math.abs(difference) < 50) {
        return;
    }

    if (difference < 0) {

        // 左スワイプ：次の写真
        changePhoto(1);

    } else {

        // 右スワイプ：前の写真
        changePhoto(-1);

    }

}, { passive: true });
