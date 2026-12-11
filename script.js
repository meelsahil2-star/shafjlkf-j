document.addEventListener("DOMContentLoaded", () => {
  // 1. Automatically calculate age from Date of Birth (2003-02-02)
  const dobElement = document.getElementById("dob");
  const ageElement = document.getElementById("age");

  function calculateAge(dobString) {
    const birthDate = new Date(dobString);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }
    return age;
  }

  if (dobElement && ageElement) {
    const dobValue = dobElement.getAttribute("data-dob");
    const age = calculateAge(dobValue);
    ageElement.textContent = `${age} Years`;
  }

  // 2. Dark Mode Toggle
  const themeToggleBtn = document.getElementById("theme-toggle");

  themeToggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    themeToggleBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
  });

  // 3. Print / Save as PDF Button
  const printBtn = document.getElementById("print-btn");

  printBtn.addEventListener("click", () => {
    window.print();
  });
});
