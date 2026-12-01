const r = require("raylib");
const { aditya } = require("./aditya.js");

const setup = function () {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(600, 600, "view box");
  r.SetTargetFPS(60);

  const pixel = { size: 1 };
  const bitmap = aditya;
  const croppedBitmap = {};
  const viewBox = {
    x: 0,
    y: 0,
    width: 200,
    height: 200,
    speed: 10,
  };

  return { bitmap, pixel, viewBox, croppedBitmap };
};

const grayscale = function (brightness) {
  return {
    r: brightness,
    g: brightness,
    b: brightness,
    a: 255,
  };
};

const calcPixelDim = function (pixel, colIndex, rowIndex, position) {
  return {
    x: pixel.size * colIndex + position.x,
    y: pixel.size * rowIndex + position.y,
    width: pixel.size,
    height: pixel.size,
  };
};

const drawBitmap = function (bitmap, pixel, position) {
  const height = bitmap.points.length;
  const width = bitmap.points[0].length;

  for (let row = 0; row < height; row++) {
    for (let col = 0; col < width; col++) {
      const color = grayscale(bitmap.points[row][col]);
      const pixelDim = calcPixelDim(pixel, col, row, position);

      r.DrawRectangleRec(pixelDim, color);
    }
  }
};

const cropBitmap = function (bitmap, rowStart, rowEnd, colStart, colEnd) {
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
};

const update = function (world) {
  const { bitmap, viewBox, pixel } = world;
  const viewBoxMaxLimit = r.GetScreenWidth();

  switch (true) {
    case r.IsKeyDown(r.KEY_RIGHT):
      if (viewBox.x + viewBox.width < viewBoxMaxLimit) {
        viewBox.x += viewBox.speed;
      }
      break;

    case r.IsKeyDown(r.KEY_LEFT):
      if (viewBox.x > 0) {
        viewBox.x -= viewBox.speed;
      }
      break;

    case r.IsKeyDown(r.KEY_UP):
      if (viewBox.y > 0) {
        viewBox.y -= viewBox.speed;
      }
      break;

    case r.IsKeyDown(r.KEY_DOWN):
      if (viewBox.y + viewBox.height < viewBoxMaxLimit) {
        viewBox.y += viewBox.speed;
      }
      break;
  }

  const colStart = Math.floor(viewBox.x / pixel.size);
  const colEnd = Math.floor((viewBox.x + viewBox.width) / pixel.size);
  const rowStart = Math.floor(viewBox.y / pixel.size);
  const rowEnd = Math.floor((viewBox.y + viewBox.height) / pixel.size);

  world.croppedBitmap = cropBitmap(bitmap, rowStart, rowEnd, colStart, colEnd);
};

const draw = function (world) {
  const {
    viewBox: { x, y },
  } = world;
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  drawBitmap(world.croppedBitmap, world.pixel, { x, y });

  r.EndDrawing();
};

const loop = function (world) {
  while (!r.WindowShouldClose()) {
    update(world);
    draw(world);
  }
};

const main = function () {
  const world = setup();
  loop(world);
  r.CloseWindow();
};

main();
