export interface GameScoreDto {
	readonly gameTypeId: number;
	readonly gameId: number;
	readonly gameTypeName: string;
	readonly gameLength: number;
	readonly questionCount: number;
	readonly categoryId: number;
	readonly categoryName: string;
	readonly gameScore: number;
	readonly createdAt: Date;
}