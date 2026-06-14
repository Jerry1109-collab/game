let pos = 0;

let love = 50;
let fame = 50;
let money = 50;
let happy = 50;

const boardData = [
"初遇","定情","月下","苦讀","中進士",
"赴任","等待","反對","勸說","失聯",
"功成","另娶","病重","抉擇","重逢",
"愧疚","回憶","選擇","最後","結局"
];

function initBoard() {
  const board = document.getElementById("board");
  board.innerHTML = "";
  for (let i = 0; i < 20; i++) {
    const cell = document.createElement("div");
    cell.className = "cell";
    cell.id = "cell" + i;
    cell.innerText = i + 1;
    board.appendChild(cell);
  }
  updatePlayer();
}

function updatePlayer() {
  document.querySelectorAll(".cell").forEach(c => c.classList.remove("player"));
  document.getElementById("cell" + pos).classList.add("player");
}

function updateUI() {
  document.getElementById("love").innerText = love;
  document.getElementById("fame").innerText = fame;
  document.getElementById("money").innerText = money;
  document.getElementById("happy").innerText = happy;
}

function rollDice() {
  let dice = Math.floor(Math.random() * 6) + 1;
  pos += dice;

  if (pos >= 19) {
    pos = 19;
    endGame();
  }

  eventTrigger();
  updatePlayer();
  updateUI();

  document.getElementById("posText").innerText =
    "目前位置：" + boardData[pos];
}

function eventTrigger() {
  let text = "";

  switch (pos) {
    case 0:
      love += 10;
      happy += 10;
      text = "初遇霍小玉，心動開始";
      break;

    case 4:
      fame += 20;
      money += 10;
      text = "金榜題名！";
      break;

    case 7:
      text = "家人反對！";
      love -= 20;
      break;

    case 9:
      text = "逐漸失聯...";
      love -= 20;
      happy -= 10;
      break;

    case 11:
      money += 20;
      fame += 10;
      text = "另娶名門女子";
      break;

    case 12:
      text = "霍小玉病重...";
      break;

    case 13:
      if (confirm("要去探望霍小玉嗎？")) {
        love += 20;
        happy += 20;
        text = "重逢感動";
      } else {
        fame += 10;
        love -= 20;
        text = "錯過最後機會";
      }
      break;

    case 19:
      endGame();
      break;

    default:
      text = "人生繼續...";
  }

  document.getElementById("eventText").innerText = text;
}

function endGame() {
  let result = "";

  if (love > 80 && happy > 80) {
    result = "❤️ 真愛結局：白頭偕老";
  } else if (fame > 100) {
    result = "📜 功名結局：名滿天下但孤獨";
  } else if (love < 30) {
    result = "💔 原著結局：失去霍小玉";
  } else {
    result = "🌸 平凡結局：人生仍在繼續";
  }

  document.getElementById("eventText").innerText = result;
}

function restart() {
  pos = 0;
  love = 50;
  fame = 50;
  money = 50;
  happy = 50;
  initBoard();
  updateUI();
  document.getElementById("eventText").innerText = "重新開始遊戲";
}

initBoard();
updateUI();
