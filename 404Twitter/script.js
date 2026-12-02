
let currentImageIndex = 0;

// 写真一覧を取得
function getImages() {
    return Array.from(
        document.querySelectorAll(".photos img")
    );
}

// 画像を拡大
function openImage(img) {
    const images = getImages();

    currentImageIndex = images.indexOf(img);

    showLargeImage();
}

// 拡大画像を更新
function showLargeImage() {
    const images = getImages();

    if (images.length === 0) return;

    document.getElementById("largeImage").src =
        images[currentImageIndex].src;

    document.getElementById("lightbox")
        .classList.add("active");
}

// 前後の画像に切り替え
function changeLargeImage(direction) {
    const images = getImages();

    currentImageIndex += direction;

    if (currentImageIndex < 0) {
        currentImageIndex = images.length - 1;
    }

    if (currentImageIndex >= images.length) {
        currentImageIndex = 0;
    }

    showLargeImage();
}

// 拡大表示を閉じる
function closeImage(event) {
    if (
        event.target.id === "lightbox" ||
        event.target.className === "close-button"
    ) {
        document.getElementById("lightbox")
            .classList.remove("active");
    }
}

// キーボード操作
document.addEventListener("keydown", function(event) {
    const lightbox = document.getElementById("lightbox");

    if (!lightbox.classList.contains("active")) return;

    if (event.key === "ArrowRight") {
        event.preventDefault();
        changeLargeImage(1);
    }

    if (event.key === "ArrowLeft") {
        event.preventDefault();
        changeLargeImage(-1);
    }

    if (event.key === "Escape") {
        lightbox.classList.remove("active");
    }
});
