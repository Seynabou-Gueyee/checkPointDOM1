document.addEventListener("DOMContentLoaded", function () {

  // Sélection des éléments
  const colorBox = document.getElementById("color-box");
  const changeColorBtn = document.getElementById("change-color-btn");

  
  function getRandomColor() {
    let hex = "#";
    const letters = "0123456789ABCDEF";

    for (let i = 0; i < 6; i++) {
      hex += letters[Math.floor(Math.random() * 16)];
    }
    return hex;
  }

  
  changeColorBtn.addEventListener("click", function () {
    const randomColor = getRandomColor();
    colorBox.style.backgroundColor = randomColor;
  });

});
