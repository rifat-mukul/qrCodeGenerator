const generateBtn = document.getElementById('generateBtn');
const inputText = document.getElementById('inputText');
const imgBox = document.getElementById('img-box');
const qrCodeImage = document.getElementById('qrCodeImage');

generateBtn.addEventListener('click', () => {
    const text = inputText.value.trim();

    if (text.length > 0) {
        generateBtn.innerText = "Generating...";
        
        const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(text)}`;
        
        qrCodeImage.src = qrCodeUrl;

        qrCodeImage.onload = () => {
            imgBox.classList.add('show');
            generateBtn.innerText = "Generate QR Code";
        };
    } else {
        inputText.classList.add('error');
        inputText.style.borderColor = '#ef4444';
        setTimeout(() => {
            inputText.style.borderColor = '#e5e7eb';
        }, 1000);
    }
});