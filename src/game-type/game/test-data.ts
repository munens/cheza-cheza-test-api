const cardTemplateCategories = [
	{
		id: 1,
		cardTemplateId: 1,
		categoryId: 1,
		createdAt: new Date(),
	},
	{
		id: 2,
		cardTemplateId: 2,
		categoryId: 2,
		createdAt: new Date(),
	}
];

const cardTemplates = [
	{
		id: 1,
		prompt: 'Gor Mahia',
		isActive: true,
		createdAt: new Date()
	},
	{
		id: 2,
		prompt: 'AFC Leopards',
		isActive: true,
		createdAt: new Date()
	}
];

const cards = [
	{
		id: 1,
		cardTemplateId: 1,
		gameId: 1,
		createdAt: new Date()
	},
	{
		id: 2,
		cardTemplateId: 2,
		gameId: 1,
		createdAt: new Date()
	}
];

export {
	cardTemplates,
	cardTemplateCategories,
	cards
};