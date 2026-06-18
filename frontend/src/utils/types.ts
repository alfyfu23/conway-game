export type Board = (0 | 1)[][];

export interface BoardMetaData {
    id: number;
    boardName: string;
    createdAt: number;
    userName: string;
}