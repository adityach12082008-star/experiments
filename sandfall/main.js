const r = require("raylib");
const cells = require("./cells");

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

// I temporarily wrote this function here because ,I will add water,etc...Instead of creating sand file,I choosed to keep here
// when I added water ,I will create seperate files.

const createSand = (cells, mouse, cellSize) => {
  const col = Math.floor(mouse.x / cellSize);
  const row = Math.floor(mouse.y / cellSize);

  if (!cells[row] || cells[row][col] === undefined) return;

  if (cells[row][col] === 0) {
    cells[row][col] = 1;
  }
};

const update = (world) => {
  const { grid, speed, cellSize } = world;

  if (r.IsMouseButtonDown(r.MOUSE_BUTTON_LEFT)) {
    const mouse = r.GetMousePosition();

    createSand(grid.cells, mouse, cellSize);
  }

  cells.update(grid.cells, speed);
};

const draw = (world) => {
  const { grid, cellSize, sandColor, bgColor } = world;

  r.BeginDrawing();
  r.ClearBackground(bgColor);

  cells.draw(grid, cellSize, sandColor);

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
