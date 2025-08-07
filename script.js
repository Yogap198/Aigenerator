const generateBtn = document.getElementById("generateBtn");
const saveBtn = document.getElementById("saveBtn");
const downloadBtn = document.getElementById("downloadBtn");
const promptInput = document.getElementById("promptInput");
const imageSection = document.getElementById("imageSection");
const generatedImage = document.getElementById("generatedImage");
const imageList = document.getElementById("imageList");

const apiKey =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

function saveImageToLocalStorage(url) {
  let saved = JSON.parse(localStorage.getItem("savedImages") || "[]");
  saved.push(url);
  localStorage.setItem("savedImages", JSON.stringify(saved));
  loadSavedImages();
}

function loadSavedImages() {
  imageList.innerHTML = "";
  let saved = JSON.parse(localStorage.getItem("savedImages") || "[]");
  saved.forEach((url) => {
    const img = document.createElement("img");
    img.src = url;
    imageList.appendChild(img);
  });
}

async function generateImage() {
  const prompt = promptInput.value.trim();
  if (!prompt) return alert("Masukkan deskripsi dulu!");

  const response = await fetch("https://api.openai.com/v1/images/generations", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      prompt,
      n: 1,
      size: "512x512",
    }),
  });

  const data = await response.json();
  const imageUrl = data.data[0].url;

  generatedImage.src = imageUrl;
  imageSection.classList.remove("hidden");
}

generateBtn.addEventListener("click", generateImage);

saveBtn.addEventListener("click", () => {
  const url = generatedImage.src;
  saveImageToLocalStorage(url);
});

downloadBtn.addEventListener("click", () => {
  const a = document.createElement("a");
  a.href = generatedImage.src;
  a.download = "generated-image.png";
  a.click();
});

window.onload = loadSavedImages;