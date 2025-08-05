import {AdminRepository} from './repository';
import {AdminService} from './service';
import {Knex} from 'knex';
import {NotFoundError, UnauthorizedError} from '../model/error';
import bcrypt from 'bcrypt';

describe('AdminService', () => {

	const mockKnexClient = (() => ({
		queryBuilder: jest.fn()
	})) as unknown as Knex;

	const user = {email: 'munens@m.com'};

	const repository = new AdminRepository(mockKnexClient);
	const service = new AdminService(repository);

	afterEach(() => {
		jest.resetAllMocks();
	});

	describe('authenticateUser', () => {

		const auth = {...user, password: 'hello'};

		it('should throw if a user cannot be found', async () => {

			repository.findByEmailAndReturnPassword = jest.fn().mockResolvedValue(null);

			try {
				await service.authenticateUser(auth);
			} catch (err) {
				expect(err).toBeInstanceOf(NotFoundError);
			}

			expect(repository.findByEmailAndReturnPassword).toBeCalledTimes(1);
		});

		it('should throw an UnauthorizedError if password comparison fails', async () => {

			repository.findByEmailAndReturnPassword = jest.fn().mockResolvedValue(auth);
			repository.findByEmail = jest.fn().mockResolvedValue(user);

			const spy = jest.spyOn(bcrypt, 'compare');
			spy.mockImplementation(async () => false);

			try {
				await service.authenticateUser(auth);
			} catch (err) {
				expect(err).toBeInstanceOf(UnauthorizedError);
			}
		});

		it('should insert a user if password comparison is successful', async () => {

			repository.findByEmailAndReturnPassword = jest.fn().mockResolvedValue(auth);
			repository.findByEmail = jest.fn().mockResolvedValue(user);

			const spy = jest.spyOn(bcrypt, 'compare');
			spy.mockImplementation(async () => true);

			const result = await service.authenticateUser(auth);

			expect(Object.keys(result)).toEqual(['user', 'token']);
		});
	});

});
