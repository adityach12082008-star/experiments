## About SCREEN object

- I used uppercase SCREEN because it stores fixed values like screen width, height, and FPS that don't change while the program runs.

- Uppercase naming makes constants easy to identify.

## Grid object

```js
const grid = {
  width: SCREEN.WIDTH / cellSize,
  height: SCREEN.HEIGHT / cellSize,
  points: [],
};

grid.points = Array.from({ length: grid.height }, () =>
  Array.from({ length: grid.width }, () => 0),
);
```

- By writing `points : []`, inside the grid object,I'm explicitly saying that ..points are the part of my grid structure.

- I didn't use the `Array.from()` outside the object , because it is complex operation ,
  compare ....width: SCREEN.WIDTH / cellSize --> this is simpler that Array.from () .

- that is the reason ,I kept `width,height` inside grid object

## drawCells

AT STEP-3

```js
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
        const cellDimension = getCellDimension(cellSize, col, row);
        r.DrawRectangleRec(cellDimension, r.GOLD);
      }
    }
};
```

- I used isCell occupied function because It is more readable when we are reading conditions we can understand easily !

- calcCellDimension -> because , I weil give some data like cellSize,col,row .It'll calculate based on this data and return it.
