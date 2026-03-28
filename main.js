const cells = $(".cell")
const winner = $("#winner")
let player = "X"
let gameOver = false  // prevent moves after someone wins

// All possible winning combinations
const wins = [
[0,1,2],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6]
]

// When a cell is clicked
cells.click(function(){
    if(!gameOver && $(this).text() === ""){
        $(this).text(player) // place X or Y
        checkWin()            // check if current move wins
        player = player === "X" ? "Y" : "X" // switch player
    }
})

function checkWin(){
    for(let w of wins){
        let a = cells.eq(w[0]).text()
        let b = cells.eq(w[1]).text()
        let c = cells.eq(w[2]).text()

        if(a !== "" && a === b && b === c){
            // Highlight winning cells 
            [cells.eq(w[0]), cells.eq(w[1]), cells.eq(w[2])].forEach(cell => {
                cell.css({
                    "background-color": "#45d918" // light background for winning cells
                })
            })

            gameOver = true // stop more of moves
        }
    }
}

// Reset button functionality
const resetBtn = $("#resetBtn")

resetBtn.click(function(){
    // Clear all cell texts
    cells.text("")
    // Remove any background or line-through styles
    cells.css({
        "background-color": "",
        "text-decoration": "none",
        "text-decoration-color": ""
    })
    // Clear the winner message
    winner.html("")
    // Reset game state
    player = "X"
    gameOver = false
})