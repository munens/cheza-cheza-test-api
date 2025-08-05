import {BaseService} from '../../../model/base';
import {CardTemplateRepository} from './repository';
import {CardTemplateParams} from '../../../model/card-template';
import {BadRequestError, ConflictError} from '../../../model/error';

export class CardTemplateService extends BaseService {

	constructor(protected readonly repository: CardTemplateRepository) {
		super(repository);
	}

	async createCardTemplate(categoryId: number, cardTemplateParams: CardTemplateParams): Promise<undefined> {
		const category = await this.repository.findCategoryById(categoryId);
		if (!category) {
			throw new BadRequestError(`category, ${categoryId} is invalid`);
		}

		const cardTemplates = await this.repository.findByCategoryId(categoryId);
		const prompt = cardTemplateParams.prompt;
		const doesPromptAlreadyExistForCategory = Boolean(cardTemplates.find(
			(cardTemplate) => cardTemplate.prompt === prompt
		));
		if (doesPromptAlreadyExistForCategory) {
			throw new ConflictError(`card template with prompt, '${prompt}' already exists`);
		}

		const [{id: cardTemplateId}] = await this.repository.insertCardTemplate(cardTemplateParams);

		await this.repository.insertCardTemplateCategory(categoryId, cardTemplateId);

		return;
	}
}
