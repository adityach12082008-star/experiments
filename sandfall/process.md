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

- I used isCellOccupied function because It is more readable when we are reading conditions we can understand easily !

- calcCellDimension -> because , I weil give some data like cellSize,col,row .It'll calculate based on this data and return it.

## MOVING THE CELL

AT STEP - 5

```js
for (let row = height - 2; row >= 0; row--)
  for (let col = 0; col < width; col++) {
    if (isCellOccupied(points, row, col)) {
      moveCell(points, row, col);
    }
  }
```

- I wrote moveCell inside for ,below if ,because....
  we should move the cells which were occupied.

- I wrote a seperate 2 line function -->`moveCell()` because ,it's responsibility is only to make it move.

**MAIN POINT**

```js
for (let row = height - 2; row >= 0; row--)
```

I wrote `height - 2` because we should update it from bottom to top,

- our valid indexes are 0 - 99 and cell moves 1 by 1
- A sandParticle at row 98 can move to row 99. after 99 to 100 which is invalid.
- So, we start processing from 98 because, sand particle at row 98 can move to 99, and cell at row 99 cannot move because we never process it 😉.

## ADD SPEED TO IT

AT STEP - 6

```js
for (let row = height - 1; row >= 0; row--)
  for (let col = 0; col < width; col++) {
    if (isCellOccupied(points, row, col)) {
      let targetRow = findTargetRow(points, speed, height, row, col);

      moveCell(points, row, targetRow, col);
    }
  }
```

- Here speed represents that, number of cells that moves per frame, So,we have to check for validity \
  -- Example :- \
   If speed = 3,
  we have to check the next 3 cells before moving it.

- `findTargetRow()` This function checks the space below a cell and finds how far it can move down within it's specified cells. It stops when it finds another cell or reaches the bottom of the grid.

- here I changed to `heighht - 1`, because...findTargetRow() already checks whether the next row goes outside the grid before accessing it.
- So,that we can safely start updating from 99th row.

## Added MouseEvent and generating sand

```js
THIS IS INSIDE UPDATE

  if (r.IsMouseButtonDown(r.MOUSE_BUTTON_LEFT)) {
    const mouse = r.GetMousePosition();
    createSand(points, mouse, cellSize);
  }

```

- I wrote like this because ,I'm explicitly saying that , sandShould only create when the mouse was pressed.

## moving cells diagonally

```js
const moveCellDiagonally = (points, row, col) => {
  const direction = r.GetRandomValue(0, 1) === 0 ? -1 : 1;
  const nextCol = col + direction;
  const nextRow = row + 1;

  if (isInBounds(points, nextRow, nextCol) && points[nextRow][nextCol] === 0) {
    points[row][col] = 0;
    points[nextRow][nextCol] = 1;
  }
};
```

- i am choosing the direction randomly ,-1 represents left side ,1 represents rightside
- and renamed moveCellVertically for vertical function.
