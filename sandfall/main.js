const r = require("raylib");

const setup = () => {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(600, 600, "view box");
  r.SetTargetFPS(60);

  return {};
};
const update = (world) => {};

const draw = (world) => {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);
  r.DrawRectangle(100, 100, 100, 100, r.GRAY);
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
