import init, { process_image } from '../../wasm-lib/pkg/wasm_lib.js';

['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
    document.body.addEventListener(eventName, e => {
        e.preventDefault();
        e.stopPropagation();
    }, { passive: false });
});

console.log('Global drag listeners attached.');

async function run() {
    const dropZone = document.getElementById('drop-zone');
    dropZone.innerHTML = '<p>Loading Wasm...</p>';

    try {
        await init();
        console.log('Wasm initialized successfully!');
        dropZone.innerHTML = '<p>Drag & Drop Image Here (Ready!)</p>';
        dropZone.style.borderColor = '#444';
    } catch (err) {
        console.error('Failed to initialize Wasm:', err);
        dropZone.innerHTML = '<p style="color:red">Failed to load Wasm</p>';
        return;
    }

    const resultDiv = document.getElementById('result');
    const outputImage = document.getElementById('output-image');
    const statsText = document.getElementById('stats');
    const downloadBtn = document.getElementById('download-btn');
    const modal = document.getElementById('modal');
    const modalImage = document.getElementById('modal-image');

    // Modal Interaction
    outputImage.addEventListener('click', () => {
        modalImage.src = outputImage.src;
        modal.classList.remove('hidden');
    });

    modal.addEventListener('click', () => {
        modal.classList.add('hidden');
    });

    // UI Feedback for drag interaction
    dropZone.addEventListener('dragenter', highlight, false);
    dropZone.addEventListener('dragover', highlight, false);
    dropZone.addEventListener('dragleave', unhighlight, false);
    dropZone.addEventListener('drop', handleDrop, false);

    function highlight(e) {
        dropZone.style.borderColor = '#646cff';
        dropZone.style.backgroundColor = '#1a1a1a';
    }

    function unhighlight(e) {
        dropZone.style.borderColor = '#444';
        dropZone.style.backgroundColor = 'transparent';
    }

    function handleDrop(e) {
        unhighlight(e);
        const dt = e.dataTransfer;
        const files = dt.files;
        handleFiles(files);
    }

    function handleFiles(files) {
        if (files.length > 0) {
            console.log('Processing file:', files[0].name);
            processFile(files[0]);
        }
    }

    async function processFile(file) {
        if (!file.type.startsWith('image/')) {
            alert('Please drop an image file.');
            return;
        }

        const startTime = performance.now();
        dropZone.innerHTML = '<p>Processing...</p>';

        try {
            const buffer = await file.arrayBuffer();
            const data = new Uint8Array(buffer);

            const width = parseInt(document.getElementById('width').value) || 300;
            const height = parseInt(document.getElementById('height').value) || 300;
            const isGrayscale = document.getElementById('grayscale').checked;

            console.log(`Processing with: ${width}x${height}, Grayscale: ${isGrayscale}`);

            // Call Rust
            const resultData = process_image(data, width, height, isGrayscale);

            const endTime = performance.now();
            const timeTaken = (endTime - startTime).toFixed(2);

            const blob = new Blob([resultData], { type: 'image/png' });
            const url = URL.createObjectURL(blob);

            outputImage.src = url;
            downloadBtn.href = url;

            statsText.textContent = `Processed in ${timeTaken} ms (Original: ${(file.size / 1024 / 1024).toFixed(2)} MB)`;
            resultDiv.classList.remove('hidden');
            dropZone.innerHTML = '<p>Drag & Drop Image Here</p>';

        } catch (error) {
            console.error('Error processing image:', error);
            alert('Failed to process image. See console for details.');
            dropZone.innerHTML = '<p>Error processing image</p>';
        }
    }
}

run();
