const r = require("raylib");

const setup = () => {
  const SCREEN = {
    WIDTH: 600,
    HEIGHT: 600,
    FPS: 60,
  };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(SCREEN.WIDTH, SCREEN.HEIGHT, "sand fall");
  r.SetTargetFPS(SCREEN.FPS);

  const cellSize = 6;
  const speed = 1;
  const sandColor = { r: 230, g: 194, b: 136, a: 255 };
  const bgColor = { r: 32, g: 37, b: 43, a: 255 };

  const grid = {
    width: SCREEN.WIDTH / cellSize,
    height: SCREEN.HEIGHT / cellSize,
    cells: [],
  };

  grid.cells = Array.from({ length: grid.height }, () =>
    Array.from({ length: grid.width }, () => 0),
  );

  return { grid, cellSize, speed, sandColor, bgColor };
};

const createSand = ({ cells }, mouse, cellSize) => {
  const col = Math.floor(mouse.x / cellSize);
  const row = Math.floor(mouse.y / cellSize);

  if (!cells[row] || cells[row][col] === undefined) return;

  if (cells[row][col] === 0) {
    cells[row][col] = 1;
  }
};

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

const drawCells = ({ cells, width, height }, cellSize, color) => {
  for (let row = 0; row < height; row++)
    for (let col = 0; col < width; col++) {
      drawOccupiedCell(cells, row, col, cellSize, color);
    }
};

const isInBounds = (cells, row, col) => {
  return col >= 0 && col < cells[0].length && row >= 0 && row < cells.length;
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

    if (nextRow >= height || isCellOccupied(cells, nextRow, col)) break;

    targetRow = nextRow;
  }
  return targetRow;
};

const updateCells = ({ height, width, cells }, speed) => {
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

const update = (world) => {
  const { grid, speed, cellSize } = world;

  if (r.IsMouseButtonDown(r.MOUSE_BUTTON_LEFT)) {
    const mouse = r.GetMousePosition();
    if (mouse.y >= 0 && mouse.y < grid.height * cellSize) {
      createSand(grid, mouse, cellSize);
    }
  }

  updateCells(grid, speed);
};

const draw = (world) => {
  const { grid, cellSize, sandColor, bgColor } = world;

  r.BeginDrawing();
  r.ClearBackground(bgColor);

  drawCells(grid, cellSize, sandColor);

  r.EndDrawing();
};

const loop = (world) => {
  while (!r.WindowShouldClose()) {
    update(world);
    draw(world);
  }
};

const main = () => {
  const world = setup();
  loop(world);
  r.CloseWindow();
};

main();
