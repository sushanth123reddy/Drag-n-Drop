const dropArea = document.getElementById("drop-area");
const fileInput = document.getElementById("fileInput");
const fileList = document.getElementById("file-list");

// Prevent default behaviors
["dragenter", "dragover", "dragleave", "drop"].forEach(eventName => {
    dropArea.addEventListener(eventName, preventDefaults, false);
});

function preventDefaults(e) {
    e.preventDefault();
    e.stopPropagation();
}

// Highlight area
["dragenter", "dragover"].forEach(eventName => {
    dropArea.addEventListener(eventName, () => {
        dropArea.classList.add("highlight");
    });
});

["dragleave", "drop"].forEach(eventName => {
    dropArea.addEventListener(eventName, () => {
        dropArea.classList.remove("highlight");
    });
});

// Handle dropped files
dropArea.addEventListener("drop", handleDrop);
fileInput.addEventListener("change", handleFiles);

function handleDrop(e) {
    const files = e.dataTransfer.files;
    displayFiles(files);
}

function handleFiles() {
    const files = fileInput.files;
    displayFiles(files);
}

function displayFiles(files) {
    fileList.innerHTML = "";

    Array.from(files).forEach(file => {
        const div = document.createElement("div");
        div.textContent = `${file.name} (${(file.size / 1024).toFixed(2)} KB)`;
        fileList.appendChild(div);
    });
}
