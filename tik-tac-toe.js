let board = ["XXX", "OOO", "   "];
const winLines = [
    [[0,0],[0,1],[0,2]],   // top row
    [[1,0],[1,1],[1,2]],   // middle row
    [[2,0],[2,1],[2,2]],   // bottom row
    [[0,0],[1,0],[2,0]],   // left column
    [[0,1],[1,1],[2,1]],   // middle column
    [[0,2],[1,2],[2,2]],   // right column
    [[0,0],[1,1],[2,2]],   // diagonal \
    [[0,2],[1,1],[2,0]],   // diagonal /
];
function validateTicTacToe(board) {
    let xCount = 0;
    let oCount = 0;
    for (let row of board) {
        for (let cell of row) {
            if (cell === "X") xCount++;
            if (cell === "O") oCount++;
        }
    }

    if(!countRule(xCount,oCount)){
        return false;
    } 
    const xWon = hasWon(board, "X");
    const oWon = hasWon(board, "O");
   
    if (xWon && oWon) return false;
    if (xWon && xCount !== oCount + 1) return false;
    if (oWon && xCount !== oCount) return false;

    return true;
}

function countRule(xCount,oCount){
    return xCount === oCount || xCount === oCount + 1;
}

validateTicTacToe(board);

function hasWon(board, player){
    for (const [[r1,c1], [r2,c2], [r3,c3]] of winLines) {
        if (board[r1][c1] === player &&
            board[r2][c2] === player &&
            board[r3][c3] === player) {
        return true;
        }
  }
  return false;
}

const tests = [
    ["X  ", "   ", "   "],
    ["O  ", "   ", "   "],
    ["X X", " O ", "   "],
    ["XOX", " X ", "   "],
    ["XXX", "OO ", "   "],
    ["XXX", "   ", "OOO"],
];

for (const b of tests) console.log(validateTicTacToe(b));