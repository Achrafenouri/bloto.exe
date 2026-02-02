// ===== Scroll Reveal Effect =====
const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if(top < window.innerHeight - 80){
      el.classList.add("active");
    }
  });
});

// ===== Scan Simulation =====
const startScanBtn = document.querySelector(".btn.primary");
startScanBtn.addEventListener("click", () => {
  const targetUrl = prompt("Enter the URL or IP you want to scan:");
  if(!targetUrl) return alert("Scan cancelled");

  // Create a fake scanning process
  let progress = 0;
  const scanOutput = document.createElement("div");
  scanOutput.style.background = "#111";
  scanOutput.style.padding = "20px";
  scanOutput.style.margin = "20px auto";
  scanOutput.style.maxWidth = "600px";
  scanOutput.style.border = "1px solid #22d3ee";
  scanOutput.style.borderRadius = "10px";
  scanOutput.style.color = "#34ffd2";
  scanOutput.innerHTML = <h3>Scanning ${targetUrl} ...</h3><p id="scanProgress">0%</p>;
  document.body.appendChild(scanOutput);

  const interval = setInterval(() => {
    progress += Math.floor(Math.random()*10)+5; // Random progress increment
    if(progress >= 100) progress = 100;
    scanOutput.querySelector("#scanProgress").textContent = progress + "%";
    if(progress === 100){
      clearInterval(interval);
      scanOutput.innerHTML += <p>✅ Scan Complete! Detected 3 vulnerabilities (demo).</p>;
      scanOutput.innerHTML += <p>Download full report: <a href="#" style="color:#22d3ee">DemoReport.pdf</a></p>;
    }
  }, 500);
});

// ===== View Demo Report =====
const demoBtn = document.querySelectorAll(".btn")[1];
demoBtn.addEventListener("click", () => {
  alert("Opening demo PDF report...");
  window.open("DemoReport.pdf","_blank");
});