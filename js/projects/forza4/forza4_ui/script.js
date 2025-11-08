/*
 ** The Gameboard represents the state of the board
 ** Each square holds a Cell (defined later)
 ** and we expose a dropToken method to be able to add Cells to squares
 */

function Gameboard() {
  const rows = 6;
  const columns = 7;
  const board = [];

  // Crea la matrice 2D (row 0 in alto, column 0 a sinistra)
  for (let i = 0; i < rows; i++) {
    board[i] = [];
    for (let j = 0; j < columns; j++) {
      board[i].push(Cell());
    }
  }

  // Metodo per ottenere tutta la board (per la UI)
  const getBoard = () => board;

  // Droppa un token nella colonna scelta e restituisce la riga in cui cade, o -1 se mossa invalida
  const dropToken = (column, player) => {
    if (
      typeof column !== "number" ||
      column < 0 ||
      column >= columns ||
      player === 0
    ) {
      return -1;
    }

    // Cerca dal basso verso l'alto la prima cella vuota
    for (let r = rows - 1; r >= 0; r--) {
      if (board[r][column].getValue() === 0) {
        board[r][column].addToken(player);
        return r; // riga su cui è caduto il gettone
      }
    }

    // Colonna piena
    return -1;
  };

  // Conta quanti token consecutivi dello stesso player ci sono in una direzione + opposta (inclusa la cella di partenza)
  const countInDirection = (row, column, deltaX, deltaY, playerToken) => {
    let count = 1;

    // Direzione positiva
    let r = row + deltaY;
    let c = column + deltaX;
    while (
      r >= 0 &&
      r < rows &&
      c >= 0 &&
      c < columns &&
      board[r][c].getValue() === playerToken
    ) {
      count++;
      r += deltaY;
      c += deltaX;
    }

    // Direzione negativa
    r = row - deltaY;
    c = column - deltaX;
    while (
      r >= 0 &&
      r < rows &&
      c >= 0 &&
      c < columns &&
      board[r][c].getValue() === playerToken
    ) {
      count++;
      r -= deltaY;
      c -= deltaX;
    }

    return count;
  };

  // Controlla vittoria a partire dalla cella appena giocata
  const checkWin = (row, column, playerToken) => {
    // Quattro direzioni: verticale, orizzontale, due diagonali
    const directions = [
      { x: 0, y: 1 },  // verticale
      { x: 1, y: 0 },  // orizzontale
      { x: 1, y: 1 },  // diagonale \
      { x: 1, y: -1 }, // diagonale /
    ];

    for (const { x, y } of directions) {
      if (countInDirection(row, column, x, y, playerToken) >= 4) {
        return true;
      }
    }
    return false;
  };

  // Stampa la board in console (numeri 0/1/2)
  const printBoard = () => {
    const boardWithCellValues = board.map((row) =>
      row.map((cell) => cell.getValue())
    );
    console.log(boardWithCellValues);
  };

  // Interfaccia pubblica
  return { getBoard, dropToken, checkWin, printBoard, rows, columns };
}

/*
 ** A Cell represents one "square" on the board and can have one of
 ** 0: no token is in the square,
 ** 1: Player One's token,
 ** 2: Player 2's token
 */
function Cell() {
  let value = 0;

  // Accetta il token del player
  const addToken = (player) => {
    value = player;
  };

  // Legge il valore della cella
  const getValue = () => value;

  return {
    addToken,
    getValue,
  };
}

/*
 ** The GameController controls flow/state of turns and win detection
 */
function GameController(
  playerOneName = "Player One",
  playerTwoName = "Player Two"
) {
  const board = Gameboard();

  const players = [
    { name: playerOneName, token: 1 },
    { name: playerTwoName, token: 2 },
  ];

  let activePlayer = players[0];
  let gameOver = false;

  const switchPlayerTurn = () => {
    activePlayer = activePlayer === players[0] ? players[1] : players[0];
  };

  const getActivePlayer = () => activePlayer;
  const getBoard = () => board.getBoard();

  const printNewRound = () => {
    board.printBoard();
    if (!gameOver) console.log(`${getActivePlayer().name}'s turn.`);
  };

  const playRound = (column) => {
    if (gameOver) {
      console.log("Game over. Restart to play again.");
      return;
    }

    console.log(
      `Dropping ${getActivePlayer().name}'s token into column ${column}...`
    );

    const row = board.dropToken(column, getActivePlayer().token);

    if (row === -1) {
      console.log("Mossa non valida: colonna piena o indice fuori range. Riprova.");
      printNewRound();
      return; // non cambiare turno
    }

    // Controlla vittoria solo se la mossa è valida
    if (board.checkWin(row, column, getActivePlayer().token)) {
      board.printBoard();
      console.log(`Player ${getActivePlayer().name} wins!`);
      gameOver = true;
      return;
    }

    // Nessuna vittoria: cambia turno e continua
    switchPlayerTurn();
    printNewRound();
  };

  // Messaggio iniziale
  printNewRound();

  return {
    playRound,
    getActivePlayer,
    getBoard,
  };
}
function ScreenController(){
  const game = GameController();
  const boardElement = document.querySelector('.board');
  const turnElement = document.querySelector('.turn');

  const updateScreen = () => {
    // clean
    boardElement.innerHTML = '';

    const board = game.getBoard();
    const activePlayer = game.getActivePlayer();

    // show turn
    turnElement.textContent = `${activePlayer.name}'s turn`;
    
    // render board
    board.forEach((row) => {
      const rowElement = document.createElement('div');
      rowElement.classList.add('row');

      row.forEach((cell, index) => {
        const cellElement = document.createElement('button');
        cellElement.classList.add('cell');

        cellElement.dataset.column = index;
        cellElement.textContent = cell.getValue();
        rowElement.appendChild(cellElement);
      });

      boardElement.appendChild(rowElement);
    });
  }

  // event listener per click sulle celle
  function clickHandlerBoard(e){
    const selectedColumn = e.target.dataset.column;

    if (selectedColumn === undefined) {
      return;
    }

    game.playRound(parseInt(selectedColumn));
    updateScreen();
  }

  boardElement.addEventListener('click', clickHandlerBoard);

  // initial render
  updateScreen();

  return {
    updateScreen,
    clickHandlerBoard
  };
}


ScreenController();
