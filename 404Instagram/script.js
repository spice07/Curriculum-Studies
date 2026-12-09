
const photos = [
    "images/ヒント1元画像.jpg",
    "images/ヒント2元画像.jpg",
    "images/ヒント3元画像.jpg",
    "images/ヒント4元画像.jpg",
    "images/ヒント5元画像.jpg"
];
// 写真ごとのロック状態
// 1枚目だけ最初から解除済み
let unlockedPhotos = photos.map((photo, index) => {
    return index === 0;
});

let currentIndex = 0;

// 写真の切り替え
function changePhoto(direction) {

    currentIndex += direction;

    if (currentIndex < 0) {
        currentIndex = photos.length - 1;
    }

    if (currentIndex >= photos.length) {
        currentIndex = 0;
    }

    updatePhoto();

    // 拡大表示中なら拡大画像も更新
    const lightbox = document.getElementById("lightbox");

    if (lightbox.classList.contains("active")) {
        document.getElementById("large-photo").src =
            photos[currentIndex];
    }
}
// 現在の写真のロック表示を更新
function updateLock() {

    const lockOverlay = document.getElementById("lock-overlay");

    if (unlockedPhotos[currentIndex]) {
        lockOverlay.classList.add("hidden");
    } else {
        lockOverlay.classList.remove("hidden");
    }
}

// 現在の写真のロックを解除
function unlockCurrentPhoto() {

    unlockedPhotos[currentIndex] = true;

    updateLock();
}

// 写真・ドットの更新
function updatePhoto() {

    document.getElementById("main-photo").src =
        photos[currentIndex];

    const dots = document.getElementById("dots");

    dots.innerHTML = "";

    photos.forEach((photo, index) => {

        const dot = document.createElement("div");

        dot.className = "dot";

        if (index === currentIndex) {
            dot.classList.add("active");
        }

        dots.appendChild(dot);
    });
    updateLock();
}

// 初期化
updatePhoto();

// フルサイズ表示
function openLightbox() {

    // ロック中なら拡大表示しない
    if (!unlockedPhotos[currentIndex]) return;

    // 以下は既存の処理を残す
    
    const lightbox = document.getElementById("lightbox");

    document.getElementById("large-photo").src =
        photos[currentIndex];

    lightbox.classList.add("active");
}

// フルサイズを閉じる
function closeLightbox(event) {

    if (
        event.target.id === "lightbox" ||
        event.target.className === "close-button"
    ) {
        document.getElementById("lightbox")
            .classList.remove("active");
    }
}

// Escキー
document.addEventListener("keydown", function(event) {

    const lightbox = document.getElementById("lightbox");

    // 拡大表示中のみ左右キーを有効化
    //if (lightbox.classList.contains("active")) {

        if (event.key === "ArrowRight") {
            event.preventDefault();
            changePhoto(1);
        }

        if (event.key === "ArrowLeft") {
            event.preventDefault();
            changePhoto(-1);
        }

        if (event.key === "Escape") {
            lightbox.classList.remove("active");
        }
    //}
});

// スマホのスワイプ操作
let touchStartX = 0;

const photoContainer = document.querySelector(".photo-container");

photoContainer.addEventListener("touchstart", function(event) {
    touchStartX = event.touches[0].clientX;
}, { passive: true });

photoContainer.addEventListener("touchend", function(event) {

    const touchEndX = event.changedTouches[0].clientX;
    const diff = touchEndX - touchStartX;

    if (Math.abs(diff) > 50) {
        changePhoto(diff < 0 ? 1 : -1);
    }

}, { passive: true });
