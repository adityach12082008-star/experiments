const r = require("raylib");
const { isInBounds } = require("./geometry");

const calcCellDimension = (cellSize, colIndex, rowIndex) => {
  return {
    x: cellSize * colIndex,
    y: cellSize * rowIndex,
    width: cellSize,
    height: cellSize,
  };
};

const isCellOccupied = (cells, row, col) => {
  return cells[row][col] === 1;
};

const drawOccupiedCell = (cells, row, col, cellSize, color) => {
  if (isCellOccupied(cells, row, col)) {
    const cellDimension = calcCellDimension(cellSize, col, row);
    r.DrawRectangleRec(cellDimension, color);
  }
};

const draw = ({ cells, width, height }, cellSize, color) => {
  for (let row = 0; row < height; row++)
    for (let col = 0; col < width; col++) {
      drawOccupiedCell(cells, row, col, cellSize, color);
    }
};

const moveCellVertically = (cells, row, targetRow, col) => {
  cells[row][col] = 0;
  cells[targetRow][col] = 1;
};

const moveCellDiagonally = (cells, row, col) => {
  const direction = r.GetRandomValue(0, 1) === 0 ? -1 : 1;
  const nextCol = col + direction;
  const nextRow = row + 1;

  if (isInBounds(cells, nextRow, nextCol) && cells[nextRow][nextCol] === 0) {
    cells[row][col] = 0;
    cells[nextRow][nextCol] = 1;
  }
};

const findTargetRow = (cells, speed, height, row, col) => {
  let targetRow = row;

  for (let step = 1; step <= speed; step++) {
    let nextRow = row + step;

    if (nextRow >= height || isCellOccupied(cells, nextRow, col)) {
      break;
    }

    targetRow = nextRow;
  }
  return targetRow;
};

const update = ({ height, width, cells }, speed) => {
  for (let row = height - 1; row >= 0; row--)
    for (let col = width - 1; col >= 0; col--) {
      if (isCellOccupied(cells, row, col)) {
        let targetRow = findTargetRow(cells, speed, height, row, col);

        if (targetRow > row) {
          moveCellVertically(cells, row, targetRow, col);
        } else {
          moveCellDiagonally(cells, targetRow, col);
        }
      }
    }
};

module.exports = { draw, update };
