
function createGrid(size) {
  const container = document.querySelector("#container");

  for (i = 0; i < size; i++) {
    let row = document.createElement("div");
    row.id = `row${i}`;

    container.appendChild(row);

    let rowDiv = document.querySelector(`#row${i}`);

    for (column = 0; column < size; column++) {
      let columnDiv = document.createElement("div");
      columnDiv.classList.add("cell");

      columnDiv.addEventListener("mouseenter", () => {
        columnDiv.style.background = "blue";
      })

      rowDiv.appendChild(columnDiv);
    }
  }
}


function clearGrid() {
  const container = document.querySelector("#container");
  
  let rows = document.querySelectorAll('[id^="row"]');
  rows.forEach (row => {
    row.remove();
  }) 
}

function gridSizePrompt() {
  let promptMessage = "Enter grid size (1 - 100)"
  let validNumber = false;
  let sizeString;
  let numberRegex = /^([1-9][0-9]?|100)$/;

  while(!validNumber) {
    sizeString = prompt(promptMessage, "16");   
    if (numberRegex.test(sizeString)) {
      validNumber = true;
      clearGrid();
      createGrid(Number(sizeString));
    } else if (sizeString === null) {
      validNumber = true;
    } else {
      promptMessage = "INVALID: Enter grid size (1 - 100)";
    }
  }
}

createGrid(16);