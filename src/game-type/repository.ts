import {Knex} from 'knex';
import {BaseRepository} from '../model/base';
import {GameType} from '../model/game-type';

export class GameTypeRepository extends BaseRepository {

	constructor(knexClient: Knex) {
		super(knexClient, 'game_types');
	}

	find(): Promise<ReadonlyArray<GameType>> {
		return this.knexClient(this.tableName)
			.where('deletedAt', null)
			.not.returning(['deletedAt'])
			.then((data) => data);
	}
}
