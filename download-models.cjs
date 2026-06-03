// download-models.cjs
const https = require('https');
const fs = require('fs');
const path = require('path');

const models = [
    { url: 'https://raw.githubusercontent.com/justadudewhohacks/face-api.js/master/weights/tiny_face_detector_model-weights_manifest.json', dest: 'public/models/tiny_face_detector_model-weights_manifest.json' },
    { url: 'https://raw.githubusercontent.com/justadudewhohacks/face-api.js/master/weights/tiny_face_detector_model.bin', dest: 'public/models/tiny_face_detector_model.bin' },
    { url: 'https://raw.githubusercontent.com/justadudewhohacks/face-api.js/master/weights/face_expression_model-weights_manifest.json', dest: 'public/models/face_expression_model-weights_manifest.json' },
    { url: 'https://raw.githubusercontent.com/justadudewhohacks/face-api.js/master/weights/face_expression_model.bin', dest: 'public/models/face_expression_model.bin' },
];

function downloadFile(url, dest) {
    return new Promise((resolve, reject) => {
        const dir = path.dirname(dest);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }

        const file = fs.createWriteStream(dest);
        https.get(url, (response) => {
            if (response.statusCode !== 200) {
                reject(new Error(`Failed to get '${url}' (${response.statusCode})`));
                return;
            }
            response.pipe(file);
            file.on('finish', () => {
                file.close();
                console.log(`✅ Downloaded: ${path.basename(dest)}`);
                resolve();
            });
            file.on('error', reject);
        }).on('error', reject);
    });
}

async function downloadAll() {
    console.log('Starting download of face-api models...');
    for (const model of models) {
        try {
            await downloadFile(model.url, model.dest);
        } catch (err) {
            console.error(`❌ Error downloading ${model.url}: ${err.message}`);
        }
    }
    console.log('Download process complete.');
}

downloadAll();