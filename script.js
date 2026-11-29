
let model;
let maxPredictions;

// Lokasi model AI
const MODEL_URL = "./";

const uploadBtn = document.getElementById("uploadBtn");
const cameraBtn = document.getElementById("cameraBtn");
const imageInput = document.getElementById("imageInput");
const preview = document.getElementById("preview");
const result = document.getElementById("result");

// Memuat model AI
async function loadModel() {
    try {
        result.innerHTML = "<p>Memuat model AI...</p>";

        model = await tmImage.load(
            MODEL_URL + "model.json",
            MODEL_URL + "metadata.json"
        );

        maxPredictions = model.getTotalClasses();

        result.innerHTML = `
            <h3>Model AI Siap!</h3>
            <p>MangoScan 2-1E berhasil memuat model deteksi daun mangga.</p>
        `;

    } catch (error) {
        result.innerHTML = `
            <h3>Gagal Memuat Model</h3>
            <p>Periksa kembali lokasi file model.</p>
        `;

        console.error(error);
    }
}

// Tombol upload foto
uploadBtn.addEventListener("click", () => {
    imageInput.click();
});

// Membaca gambar yang diunggah
imageInput.addEventListener("change", (event) => {
    const file = event.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = (e) => {
        const image = new Image();

        image.onload = async () => {
            preview.innerHTML = "";
            preview.appendChild(image);

            await predictImage(image);
        };

        image.src = e.target.result;
    };

    reader.readAsDataURL(file);
});

// Prediksi gambar
async function predictImage(image) {
    if (!model) {
        result.innerHTML = "<p>Model AI belum siap.</p>";
        return;
    }

    result.innerHTML = "<p>Sedang menganalisis gambar...</p>";

    const predictions = await model.predict(image);

    predictions.sort((a, b) => b.probability - a.probability);

    const bestPrediction = predictions[0];

    result.innerHTML = `
        <h3>Hasil Prediksi</h3>
        <h2>${bestPrediction.className}</h2>
        <p>Tingkat keyakinan AI: ${(bestPrediction.probability * 100).toFixed(2)}%</p>
    `;
}

// Memuat model ketika website dibuka
loadModel();
