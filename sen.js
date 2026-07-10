// ===============================
// Fun With Me - sen.js
// ===============================

// Live caption update
for (let i = 1; i <= 5; i++) {

    const input = document.getElementById("text" + i);
    const caption = document.getElementById("caption" + i);

    if (input && caption) {

        input.addEventListener("input", function () {

            caption.textContent =
                this.value.trim() || "Your Text Here";

        });

    }

}

// Upload image
function changeImage(event, number) {

    const file = event.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (e) {

        document.getElementById("img" + number).src =
            e.target.result;

    };

    reader.readAsDataURL(file);

}

// Download Image
function downloadImage(number) {

    const img =
        document.getElementById("img" + number);

    const caption =
        document.getElementById("caption" + number).textContent;

    if (!img.complete) {

        alert("Image is still loading.");

        return;

    }

    const canvas =
        document.createElement("canvas");

    const ctx =
        canvas.getContext("2d");

    const image =
        new Image();

    image.crossOrigin = "anonymous";

    image.src = img.src;

    image.onload = function () {

        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;

        // Draw Image
        ctx.drawImage(
            image,
            0,
            0,
            canvas.width,
            canvas.height
        );

        // Bottom Gradient
        const gradient =
            ctx.createLinearGradient(
                0,
                canvas.height - 180,
                0,
                canvas.height
            );

        gradient.addColorStop(
            0,
            "rgba(0,0,0,0)"
        );

        gradient.addColorStop(
            1,
            "rgba(0,0,0,0.80)"
        );

        ctx.fillStyle = gradient;

        ctx.fillRect(
            0,
            canvas.height - 180,
            canvas.width,
            180
        );

        // Text Style
        ctx.fillStyle = "#ffffff";

        ctx.textAlign = "center";

        ctx.textBaseline = "middle";

        ctx.shadowColor = "black";
        ctx.shadowBlur = 10;

        // Auto Font Size
        let size = 50;

        do {

            ctx.font =
                "bold " + size + "px Poppins";

            size--;

        } while (
            ctx.measureText(caption).width >
                canvas.width - 80 &&
            size > 24
        );

        // Draw Caption
        ctx.fillText(
            caption,
            canvas.width / 2,
            canvas.height - 70
        );

        // Download
        const link =
            document.createElement("a");

        link.download =
            "FunWithMe_" +
            Date.now() +
            ".png";

        link.href =
            canvas.toDataURL("image/png");

        link.click();

        // Popup Animation
        const sparkle =
            document.getElementById(
                "sparkle" + number
            );

        sparkle.classList.add("show");

        setTimeout(function () {

            sparkle.classList.remove("show");

        }, 1800);

    };

    image.onerror = function () {

        alert(
            "Unable to load image."
        );

    };

}