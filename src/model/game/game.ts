export interface Game {
    readonly id: number;
    readonly gameTypeId: string;
    readonly categoryId: number;
    readonly score: number;
    readonly createdAt: Date;
}