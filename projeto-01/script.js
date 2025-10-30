const textArea = document.getElementById('text');
const voiceSelect = document.getElementById('voiceSelect');
const langSelect = document.getElementById('langSelect');
const speedSelect = document.getElementById('speedSelect');
const speakBtn = document.querySelector('.button');

const synth = window.speechSynthesis;
let voices = []

function populateVoices(){
    voices = synth.getVoices();

    voiceSelect.innerHTML = '';
    langSelect.innerHTML = '';

    const langs = new Set();

    voices.forEach(voice => {
        langs.add(voice.lang);
    })

    langs.forEach(lang => {
        const option = document.createElement('option')
        option.value = lang;
        option.textContent = lang;
        langSelect.appendChild(option);
    })

    voices.forEach(voice => {
        const option = document.createElement('option')
        option.value = voice.name;
        option.textContent = voice.name;
        voiceSelect.appendChild(option);
    })
}

synth.onvoiceschanged = populateVoices;
populateVoices();

const speeds = [0.5, 0.75, 1, 1.25, 1.5, 2];
speeds.forEach(rate => {
    const option = document.createElement('option');
    option.value = rate;
    option.textContent = rate + 'x'
    speedSelect.appendChild(option);
})

speakBtn.addEventListener('click', () => {
    const text = textArea.value;
    if(!text) return alert('Digite algum texto!');

    const utterance = new SpeechSynthesisUtterance(text);

    const selectedVoice = voices.find(voice => voice.name === voiceSelect.value)
    if(selectedVoice) utterance.voice = selectedVoice;

    utterance.rate = parseFloat(speedSelect.value) || 1;

    synth.speak(utterance);
})