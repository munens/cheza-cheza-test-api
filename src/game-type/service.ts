import {BaseService} from '../model/base';
import {GameTypeRepository} from './repository';
import {GameType} from '../model/game-type';

export class GameTypeService extends BaseService {

	constructor(protected readonly repository: GameTypeRepository) {
		super(repository);
	}

	getGameTypes(): Promise<ReadonlyArray<GameType>> {
		return this.repository.find();
	}
}
