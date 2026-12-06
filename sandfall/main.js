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

  const grid = {
    width: SCREEN.WIDTH / cellSize,
    height: SCREEN.HEIGHT / cellSize,
    points: [],
  };

  grid.points = Array.from({ length: grid.height }, () =>
    Array.from({ length: grid.width }, () => 0),
  );

  grid.points[0][1] = 1;
  grid.points[1][1] = 1;
  grid.points[2][1] = 1;
  grid.points[10][30] = 1;
  grid.points[10][50] = 1;

  return { grid, cellSize };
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

const drawCells = (points, width, height, cellSize) => {
  for (let row = 0; row < height; row++)
    for (let col = 0; col < width; col++) {
      if (isCellOccupied(points, row, col)) {
        const cellDimension = calcCellDimension(cellSize, col, row);
        r.DrawRectangleRec(cellDimension, r.GOLD);
      }
    }
};

const moveCell = (points, row, col) => {
  points[row][col] = 0;
  points[row + 1][col] = 1;
};

const update = (world) => {
  const {
    grid: { points, width, height },
  } = world;

  for (let row = height - 2; row >= 0; row--)
    for (let col = 0; col < width; col++) {
      if (isCellOccupied(points, row, col)) {
        moveCell(points, row, col);
      }
    }
};

const draw = (world) => {
  const {
    grid: { points, width, height },
    cellSize,
  } = world;

  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  drawCells(points, width, height, cellSize);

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
