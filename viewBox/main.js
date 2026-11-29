const r = require("raylib");

function setup() {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(500, 500, "view box");
  r.SetTargetFPS(60);
}

function update(world) {}

function draw(world) {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  r.EndDrawing();
}

function loop(world) {
  while (!r.WindowShouldClose()) {
    update(world);
    draw(world);
  }
}

function main() {
  const world = setup();
  loop(world);
  r.CloseWindow();
}

main();
