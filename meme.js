let canvas = document.getElementById("memeCanvas");
let ctx = canvas.getContext("2d");
let image = new Image();

document.getElementById("imageInput").addEventListener("change", function () {
    const file = this.files[0];
    const reader = new FileReader();
    reader.onload = function () {
        image.src = reader.result;
    };
    if (file) {
        reader.readAsDataURL(file);
    }
});

image.onload = function () {
    canvas.width = image.width;
    canvas.height = image.height;
    ctx.drawImage(image, 0, 0);
};

function generateMeme() {
    const topText = document.getElementById("topText").value.toUpperCase();
    const bottomText = document.getElementById("bottomText").value.toUpperCase();

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(image, 0, 0);

    ctx.fillStyle = "white";
    ctx.strokeStyle = "black";
    ctx.textAlign = "center";
    ctx.lineWidth = 2;

    const fontSize = canvas.width / 10;
    ctx.font = `${fontSize}px Impact`;

    // Top Text
    ctx.fillText(topText, canvas.width / 2, fontSize);
    ctx.strokeText(topText, canvas.width / 2, fontSize);

    // Bottom Text
    ctx.fillText(bottomText, canvas.width / 2, canvas.height - 20);
    ctx.strokeText(bottomText, canvas.width / 2, canvas.height - 20);
}

function downloadMeme() {
    const link = document.createElement("a");
    link.download = "meme.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
}
