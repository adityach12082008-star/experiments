const r = require("raylib");

const setup = () => {
  const SCREEN = {
    WIDTH: 600,
    HEIGHT: 600,
    FPS: 60,
  };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(SCREEN.WIDTH, SCREEN.HEIGHT, "sandbox");
  r.SetTargetFPS(SCREEN.FPS);

  const cellSize = 6;
  const speed = 1;
  const sandColor = { r: 230, g: 194, b: 136, a: 255 };

  const grid = {
    width: SCREEN.WIDTH / cellSize,
    height: SCREEN.HEIGHT / cellSize,
    points: [],
  };

  grid.points = Array.from({ length: grid.height }, () =>
    Array.from({ length: grid.width }, () => 0),
  );

  return { grid, cellSize, speed, sandColor };
};

const createSand = (points, mouse, cellSize) => {
  const col = Math.floor(mouse.x / cellSize);
  const row = Math.floor(mouse.y / cellSize);

  if (points[row][col] === 0) {
    points[row][col] = 1;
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

const isCellOccupied = (points, row, col) => {
  return points[row][col] === 1;
};

const drawCells = (points, width, height, cellSize, color) => {
  for (let row = 0; row < height; row++)
    for (let col = 0; col < width; col++) {
      if (isCellOccupied(points, row, col)) {
        const cellDimension = calcCellDimension(cellSize, col, row);
        r.DrawRectangleRec(cellDimension, color);
      }
    }
};

const moveCell = (points, row, targetRow, col) => {
  points[row][col] = 0;
  points[targetRow][col] = 1;
};

const findTargetRow = (points, speed, height, row, col) => {
  let targetRow = row;

  for (let step = 1; step <= speed; step++) {
    let nextRow = row + step;

    if (nextRow >= height || isCellOccupied(points, nextRow, col)) break;

    targetRow = nextRow;
  }
  return targetRow;
};

const update = (world) => {
  const {
    grid: { points, width, height },
    speed,
    cellSize,
  } = world;

  if (r.IsMouseButtonDown(r.MOUSE_BUTTON_LEFT)) {
    const mouse = r.GetMousePosition();
    createSand(points, mouse, cellSize);
  }

  for (let row = height - 1; row >= 0; row--)
    for (let col = 0; col < width; col++) {
      if (isCellOccupied(points, row, col)) {
        let targetRow = findTargetRow(points, speed, height, row, col);

        moveCellDownward(points, row, targetRow, col);
      }
    }
};

const draw = (world) => {
  const {
    grid: { points, width, height },
    cellSize,
    sandColor,
  } = world;

  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  drawCells(points, width, height, cellSize, sandColor);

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
