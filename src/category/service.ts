import {BaseService} from '../model/base';
import {CategoryRepository} from './repository';
import {Category} from '@cheza-cheza/common/model';


export class CategoryService extends BaseService {

	constructor(protected readonly repository: CategoryRepository) {
		super(repository);
	}

	getCategories(): Promise<ReadonlyArray<Category>> {
		return this.repository.findCategories();
	}
}
