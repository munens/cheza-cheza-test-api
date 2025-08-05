type score = 1 | 0 | null;

export interface CardScore {
    readonly id: number;
    readonly cardId: number;
    readonly gameId: number;
    readonly score: score;
    readonly createdAt: Date;
}