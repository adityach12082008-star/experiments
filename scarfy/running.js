const r = require("raylib");

function setup() {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(1000, 1000, "scarfy");
  r.SetTargetFPS(60);

  const t = r.LoadRenderTexture(1000, 600);
  const scarfy = r.LoadTexture("./scarfy.png");

  r.BeginTextureMode(t);
  r.ClearBackground(r.BLACK);

  r.DrawTexture(scarfy, 0, 0, r.RAYWHITE);

  r.EndTextureMode();

  return { t, scarfy };
}

function update(world) {}

function draw(world) {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  r.DrawTextureRec(
    world.t.texture,
    {
      x: 0,
      y: 0,
      width: world.t.texture.width,
      height: -world.t.texture.height,
    },
    { x: 0, y: 300 },
    r.WHITE,
  );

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

  r.UnloadTexture(world.scarfy);
  r.UnloadRenderTexture(world.t);
  r.CloseWindow();
}

main();
