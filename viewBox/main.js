const r = require("raylib");
const { wolverine } = require("./wolverine");

function setup() {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(600, 600, "view box");
  r.SetTargetFPS(60);

  let bitmap = wolverine;
  const viewBox = {
    x: 200,
    y: 200,
    width: 200,
    height: 200,
  };
  const pixel = { width: 20, height: 20 };
  return { bitmap, pixel, viewBox };
}

function grayscale(brightness) {
  return {
    r: brightness,
    g: brightness,
    b: brightness,
    a: 200,
  };
}

function calcPixelDim(pixel, colIndex, rowIndex) {
  return {
    x: pixel.width * colIndex,
    y: pixel.width * rowIndex,
    width: pixel.width,
    height: pixel.height,
  };
}

function drawBitmap(bitmap, pixel) {
  const height = bitmap.points.length;
  const width = bitmap.points[0].length;

  for (let row = 0; row < height; row++)
    for (let col = 0; col < width; col++) {
      const color = grayscale(bitmap.points[row][col]);
      const pixelDim = calcPixelDim(pixel, col, row);

      r.DrawRectangleRec(pixelDim, color);
    }
}

function cropBitmap(bitmap, rowStart, rowEnd, colStart, colEnd) {
  let points = [];

  for (let i = rowStart; i < rowEnd; i++) {
    let row = [];
    for (let j = colStart; j < colEnd; j++) {
      row.push(bitmap.points[i][j]);
    }
    points.push(row);
  }

  const width = points[0].length;
  const height = points.length;
  return { points, width, height };
}

function update(world) {
  const { viewBox, pixel } = world;

  if (r.IsKeyDown(r.KEY_RIGHT)) {
    viewBox.x += 10;
  }
  if (r.IsKeyDown(r.KEY_LEFT)) {
    viewBox.x -= 10;
  }
  if (r.IsKeyDown(r.KEY_UP)) {
    viewBox.y -= 10;
  }
  if (r.IsKeyDown(r.KEY_DOWN)) {
    viewBox.y += 10;
  }
}

function draw(world) {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  r.DrawRectangleLinesEx(world.viewBox, 2, r.RED);
  drawBitmap(world.bitmap, world.pixel);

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
