function updateLiveInfo() {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('uz-UZ', {hour: '2-digit', minute:'2-digit', second:'2-digit'});
    const dateStr = now.toLocaleDateString('uz-UZ', {day: 'numeric', month: 'long'});
    document.getElementById('live-clock').innerText = `BUGUN: ${dateStr} | ${timeStr}`;
}

setInterval(updateLiveInfo, 1000);
updateLiveInfo();

console.log("SSH | Suvonov Sherzod portali 100% aktiv holatda.");