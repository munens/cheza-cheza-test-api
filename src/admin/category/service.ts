import {BaseService} from '../../model/base';
import {CategoryRepository} from './repository';
import {BadRequestError, ConflictError} from '../../model/error';
import {CategoryParams} from '../../model/category';
import {Category} from '@cheza-cheza/common/model';

export class CategoryService extends BaseService {

	constructor(protected readonly repository: CategoryRepository) {
		super(repository);
	}

	async createCategory(categoryParams: CategoryParams): Promise<void> {
		const categories = await this.repository.findCategories();
		if (categories.find((category) => category.name === categoryParams.name)) {
			throw new ConflictError(`category with name ${categoryParams.name} already exists`);
		}

		await this.repository.insertCategory(categoryParams);

		return;
	}
}
