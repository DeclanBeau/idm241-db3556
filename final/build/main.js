const shuffleButton = document.getElementById('shuffle');
const repeatButton = document.getElementById('repeat');
const dot = document.getElementById('dot');
const repeatDot = document.getElementById('repeat-dot');
const label = document.getElementById('label');
const repeatLabel = document.getElementById('repeat-label');
const repeatOne = document.getElementById('repeat-one');
const repeatIcons = repeatButton.querySelectorAll('svg');
const shuffleGreen = document.querySelector(".shuffle-green");
const repeatGreen = document.querySelector(".repeat-green");
const skipButton = document.getElementById("skip");
const skipGreen = document.querySelector(".skip-green");
const lastButton = document.getElementById("last");
const lastGreen = document.querySelector(".last-green");

let repeatState = 0;


shuffleButton.addEventListener('click', function () {
    shuffleButton.classList.toggle('active');
    dot.classList.toggle('active');

    if (shuffleButton.classList.contains('active')) {
        label.textContent = 'Disable Shuffle';
    } else {
        label.textContent = 'Enable Shuffle';
    }
});

shuffleButton.addEventListener("mouseenter", function (event) {
    if (!shuffleButton.classList.contains("active")) {
        const rect = shuffleButton.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        shuffleGreen.style.transition = "none";
        shuffleGreen.style.clipPath = `circle(0% at ${x}% ${y}%)`;
        void shuffleGreen.getBoundingClientRect();
        shuffleGreen.style.transition = "clip-path 500ms ease";
        shuffleGreen.style.clipPath = `circle(150% at ${x}% ${y}%)`;
    }
});

shuffleButton.addEventListener("mouseleave", function (event) {
    if (!shuffleButton.classList.contains("active")) {
        const rect = shuffleButton.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        shuffleGreen.style.clipPath = `circle(0% at ${x}% ${y}%)`;
    }
});


lastButton.addEventListener("mouseenter", function (event) {
    if (!lastButton.classList.contains("active")) {
        const rect = lastButton.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        lastGreen.style.transition = "none";
        lastGreen.style.clipPath = `circle(0% at ${x}% ${y}%)`;
        void lastGreen.getBoundingClientRect();
        lastGreen.style.transition = "clip-path 500ms ease";
        lastGreen.style.clipPath = `circle(150% at ${x}% ${y}%)`;
    }
});

lastButton.addEventListener("mouseleave", function (event) {
    if (!lastButton.classList.contains("active")) {
        const rect = lastButton.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        lastGreen.style.clipPath = `circle(0% at ${x}% ${y}%)`;
    }
});

lastButton.addEventListener("click", function (event) {
    lastButton.classList.remove("sliding");
    void lastButton.offsetWidth;
    lastButton.classList.add("sliding");
});

lastButton.addEventListener("animationend", function () {
    lastButton.classList.remove("sliding");
});


skipButton.addEventListener("mouseenter", function (event) {
    if (!skipButton.classList.contains("active")) {
        const rect = skipButton.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        skipGreen.style.transition = "none";
        skipGreen.style.clipPath = `circle(0% at ${x}% ${y}%)`;
        void skipGreen.getBoundingClientRect();
        skipGreen.style.transition = "clip-path 500ms ease";
        skipGreen.style.clipPath = `circle(150% at ${x}% ${y}%)`;
    }
});

skipButton.addEventListener("mouseleave", function (event) {
    if (!skipButton.classList.contains("active")) {
        const rect = skipButton.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        skipGreen.style.clipPath = `circle(0% at ${x}% ${y}%)`;
    }
});

skipButton.addEventListener("click", function (event) {
    skipButton.classList.remove("sliding");
    void skipButton.offsetWidth;
    skipButton.classList.add("sliding");
});

skipButton.addEventListener("animationend", function () {
    skipButton.classList.remove("sliding");
});

repeatButton.addEventListener("mouseenter", function (event) {
    if (!repeatButton.classList.contains("active")) {
        const rect = repeatButton.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        repeatGreen.style.transition = "none";
        repeatGreen.style.clipPath = `circle(0% at ${x}% ${y}%)`;
        void repeatGreen.getBoundingClientRect();
        repeatGreen.style.transition = "clip-path 500ms ease";
        repeatGreen.style.clipPath = `circle(150% at ${x}% ${y}%)`;
    }
});

repeatButton.addEventListener("mouseleave", function (event) {
    if (!repeatButton.classList.contains("active")) {
        const rect = repeatButton.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        repeatGreen.style.clipPath = `circle(0% at ${x}% ${y}%)`;
    }
});

repeatButton.addEventListener('click', function () {

    repeatState++;

    if (repeatState > 2) {
        repeatState = 0;
    }

    if (repeatState === 0) {
        repeatButton.classList.remove('active');
        repeatDot.classList.remove('active');
        repeatOne.classList.remove('active');

        repeatLabel.textContent = 'Enable Repeat';

    } else if (repeatState === 1) {

        repeatButton.classList.add('active');
        repeatOne.classList.remove('active');

        repeatDot.classList.add('active');

        repeatLabel.textContent = 'Enable Repeat One';
    } else if (repeatState === 2) {
        repeatButton.classList.add('active');
        repeatOne.classList.add('active');

        repeatDot.classList.add('active');

        repeatLabel.textContent = 'Disable Repeat';
    }
});

repeatButton.addEventListener('mouseenter', function () {

    if (!repeatButton.classList.contains('active')) {
        repeatIcons.forEach(function (icon) {
            icon.classList.add('spin');
        });
    }
});

repeatIcons.forEach(function (icon) {
    icon.addEventListener('animationend', function () {
        icon.classList.remove('spin');
    });
});