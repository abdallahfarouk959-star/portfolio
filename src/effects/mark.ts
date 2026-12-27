// The masthead and intro use the same paths. Each bevel follows a tile diagonal.
export type Point = [number, number];
export const COLS = 38;
export const ROWS = 18;
export const A: Point[] = [[0, 0], [0, 11], [7, 18], [20, 18], [20, 0], [15, 0], [15, 5], [6, 5], [10, 9], [15, 9], [15, 14], [9, 14], [5, 10], [5, 0]];
export const F: Point[] = [[23, 0], [23, 18], [38, 18], [34, 14], [28, 14], [28, 11], [36, 11], [32, 7], [28, 7], [28, 0]];
export const markPath = [A, F].map(shape => 'M' + shape.map(([x, y]) => `${x} ${ROWS - y}`).join('L') + 'Z').join('');
