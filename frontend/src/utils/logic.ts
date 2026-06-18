import { BOARD_LENGTH } from "../constants/constants";
import { Board } from "./types";

export const getBlankBoard = (): Board => Array.from(
    { length: BOARD_LENGTH },
    () => Array<0>(BOARD_LENGTH).fill(0),
);

export const boardToString = (board: Board): string => {
    return board.map((row) => row.join("")).join("");
};

export const stringToBoard = (str: string): Board => {
    if (str.length !== BOARD_LENGTH * BOARD_LENGTH) {
        throw new Error("Invalid parameter");
    }

    const board: Board = [];
    for (let i = 0; i < BOARD_LENGTH; ++i) {
        const row: (0 | 1)[] = [];
        for (let j = 0; j < BOARD_LENGTH; ++j) {
            const val = Number(str[i * BOARD_LENGTH + j]);
            if (val !== 0 && val !== 1) {
                return getBlankBoard();
            }

            row.push(val);
        }

        board.push(row);
    }

    return board;
};

export const stepBoard = (board: Board): Board => {
    const newBoard: Board = [];

    for (let i = 0; i < BOARD_LENGTH; i++) {
        newBoard.push([]);
        for (let j = 0; j < BOARD_LENGTH; j++) {
            const left = (j - 1 + BOARD_LENGTH) % BOARD_LENGTH;
            const right = (j + 1) % BOARD_LENGTH;
            const up = (i - 1 + BOARD_LENGTH) % BOARD_LENGTH;
            const down = (i + 1) % BOARD_LENGTH;
            const list = [[up, j], [up, right], [i, right], [down, right], [down, j], [down, left], [i, left], [up, left]];

            let alive = 0;
            list.forEach((neighbor) => {
                if (board[neighbor[0]][neighbor[1]] === 1) {
                    alive++;
                }
            });

            const current = board[i][j];
            if (current === 1) {
                if (alive <= 1 || alive >= 4) {
                    newBoard[i].push(0);
                }
                else {
                    newBoard[i].push(1);
                }
            }
            else {
                if (alive === 3) {
                    newBoard[i].push(1);
                }
                else {
                    newBoard[i].push(0);
                }
            }
        }
    }

    return newBoard;
};

export const flipCell = (board: Board, i: number, j: number): Board => {
    const newBoard: Board = [];
    for (let row = 0; row < BOARD_LENGTH; row++) {
        const newRow: (0 | 1)[] = [];
        for (let col = 0; col < BOARD_LENGTH; col++) {
            newRow.push(row === i && col === j ? (board[row][col] === 0 ? 1 : 0) : board[row][col]);
        }
        newBoard.push(newRow);
    }
    return newBoard;
};
