const intro = document.querySelector(".intro");
const messageSection = document.getElementById("mainMessage");
const envelope = document.getElementById("envelope");
setTimeout(() => {
    if (intro) {
        intro.style.opacity = '0';
        setTimeout(() => {
            intro.style.display = 'none';
            messageSection.style.display = 'flex'; // Show envelope
        }, 800);
    }
}, 1);
envelope.addEventListener('click', () => {
    envelope.classList.toggle('open');
});

function sendNotification(answer) {
    const webhookUrl = 'https://discord.com/api/webhooks/1255784454958350391/9KHQu5ZzuCcvRZFzp4WtfetdTDBgqwevlVkX_V_rjjg9W6r7LHyT2mbO_rLvQJd2fk0F';
    const data = {
        content: `🎀 **Update from your Hello Kitty Site!** \nShe clicked: **${answer}**! ✨`
    };

    fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }).catch(err => console.error("Error sending notification:", err));
}
function revealQuestion(yorn) {
    sendNotification(yorn)
    if (yorn == 'yes') {
        alert("OMG YAYYYYYYYY")
    } else {
        alert("oh okei :(")
    }
}

