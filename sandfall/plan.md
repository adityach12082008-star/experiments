# SANDFALL - IMPLEMENTATION PLAN

~~**1. CREATE THE WINDOW**~~

~~- Initialize Raylib and set screen dimensions.~~

**2. CREATE THE GRID**

~~- Initialize the 2D array using Array.from().~~

~~- Calculate the rows and columns.~~

- Mark a cell as occupied to test the render logic.

**3. DRAW GRID**

- Render the cells which are marked as occupied.

**4. CREATE ONE SAND_PARTICLE**

- Place a particle in the grid and display it.

**5. MAKE IT FALL**

- Move the particle downward through empty cells.

**6. ADD FALLING SPEED**

- Control how many cells it moves vertically.

**7. HANDLE BOUNDARIES**

- Prevent particles from moving outside the grid.

**8. ADD MOUSE INTERACTION**

- Hold the mouse button to create particles.

**9. SUPPORT MULTIPLE PARTICLES**

- Update all particles from bottom to top.

**10. ADD DIAGONAL MOVEMENT**

- Randomly try left or right when blocked below.

```
Generate a random diagonal movement using a random value between 0 and 1.

If the random value is less than 0.5, move left; otherwise, move right.
```
