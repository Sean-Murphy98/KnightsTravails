class Node {
  constructor(moves, id) {
    this.moves = moves;
    this.id = id;
  }
}
export function generateNodes() {
  const adjMatrix = [[], [], [], [], [], [], [], []];

  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      const moves = getMoves(x, y);
      const id = x + y * 8;
      const node = new Node(moves, id);
      adjMatrix[([x], [y])].push(node);
    }
  }
  return adjMatrix;
}

function getMoves(startRow, startCol) {
  const moves = [
    [startRow - 2, startCol + 1],
    [startRow - 1, startCol + 2],
    [startRow + 1, startCol + 2],
    [startRow + 2, startCol + 1],
    [startRow + 2, startCol - 1],
    [startRow + 1, startCol - 2],
    [startRow - 1, startCol - 2],
    [startRow - 2, startCol - 1],
  ];
  const possibleMoves = [];
  //get all avaliable moves
  for (let i = 0; i < moves.length; i++) {
    const x = moves[i][0];
    const y = moves[i][1];

    //only generates moves within the board limits
    if (x >= 0 && x < 8 && y >= 0 && y < 8) {
      possibleMoves.push([x, y]);
    }
  }
  return possibleMoves;
}

export function knightMoves(start, end) {
  if (start[0] === end[0] && start[1] === end[1]) return true;
  let found = false;
  let visited = [];
  let visitedCoOrd = [];
  let q = [];
  let possibleMoves = [];
  let startId = start[0] + start[1] * 8;
  visited.push(startId);
  visitedCoOrd.push(start);
  const adjMatrix = generateNodes();
  let currentNode = adjMatrix[start[0]][start[1]];
  possibleMoves = currentNode.moves;
  q.push(...possibleMoves);
  let current = null;
  let i = 0;
  let paths = [];
  current = q[0];
  while (current[0] !== end[0] || current[1] !== end[1]) {
    if (!visited.includes(currentNode.id)) {
      visited.push(currentNode.id);
      visitedCoOrd.push(current);
      possibleMoves = currentNode.moves;
      q.push(...possibleMoves);
    }
    q.shift();
    i++;
    current = q[0];
    currentNode = adjMatrix[current[0]][current[1]];
  }
  visited.push(currentNode.id);
  visitedCoOrd.push(current);
  let path = buildPath(adjMatrix, visitedCoOrd, visited, start);
  let length = path.length - 1;
  console.log(`You made it in ${length} moves! Here's your path:`);
  path.forEach((element) => {
    console.log(element);
  });
}

function buildPath(adjMatrix, visitedCoOrd, visited, start) {
  let lastHop = visitedCoOrd.pop();
  let path = [];
  let lastNode = adjMatrix[lastHop[0]][lastHop[1]];
  let j = 0;
  let ind = -1;
  path.unshift([lastHop[0], lastHop[1]]);
  while (j < 64) {
    for (let i = 0; i < lastNode.moves.length; i++) {
      let curMove = lastNode.moves[i];
      ind = visited.indexOf(adjMatrix[curMove[0]][curMove[1]].id);
      if (ind !== -1) {
        path.unshift([curMove[0], curMove[1]]);
        if (curMove[0] === start[0] && curMove[1] == start[1]) {
          return path;
        }
        console.log(path);
        lastHop = visitedCoOrd[ind];
        visitedCoOrd.splice(ind);
        visited.splice(ind);
        lastNode = adjMatrix[lastHop[0]][lastHop[1]];
      }
    }
    j++;
  }
}
