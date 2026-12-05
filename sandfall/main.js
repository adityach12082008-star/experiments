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

  const cellSize = 5;

  const grid = {
    width: SCREEN.WIDTH / cellSize,
    height: SCREEN.HEIGHT / cellSize,
    points: [],
  };

  grid.points = Array.from({ length: grid.height }, () =>
    Array.from({ length: grid.width }, () => 0),
  );

  return { grid };
};

const update = (world) => {};

const draw = (world) => {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  r.DrawRectangle(100, 100, 100, 100, r.WHITE);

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
