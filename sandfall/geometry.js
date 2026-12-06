const isInBounds = (cells, row, col) => {
  return col >= 0 && col < cells[0].length && row >= 0 && row < cells.length;
};
exports.isInBounds = isInBounds;
