
  
    // تحديث الساعة
    function updateClock() {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const seconds = String(now.getSeconds()).padStart(2, '0');
      document.getElementById('clock').textContent = `${hours}:${minutes}:${seconds}`;
    }
    setInterval(updateClock, 1000);
    updateClock();

    // تبديل الوضع (نهار/ليل)
    const modeBtn = document.getElementById("modeBtn");
    modeBtn.addEventListener("click", () => {
      document.body.classList.toggle("light");
      if (document.body.classList.contains("light")) {
        modeBtn.textContent = "🌙 ليل";
      } else {
        modeBtn.textContent = "☀️ نهار";
      }
    });