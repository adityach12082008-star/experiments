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
