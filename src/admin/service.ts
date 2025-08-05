import {BaseService} from '../model/base';
import {AdminRepository} from './repository';
import {AuthParams, AuthUser} from '../model/user';
import {NotFoundError, UnauthorizedError} from '../model/error';
import {compare} from 'bcrypt';
import jwt from 'jsonwebtoken';

export class AdminService extends BaseService {

	constructor(protected readonly repository: AdminRepository) {
		super(repository);
	}

	async authenticateUser({email, password}: AuthParams): Promise<AuthUser> {
		const user = await this.repository.findByEmailAndReturnPassword(email);
		if (!user) {
			throw new NotFoundError();
		}

		const result = await compare(password, user.password);
		if (!result) {
			throw new UnauthorizedError();
		}

		return this.getAuthUser(email);
	}

	private getSignedJwtToken(payload: { email: string }): string {
		return jwt.sign(payload, process.env.JWT_SECRET, {
			expiresIn: '10h'
		});
	}

	private async getAuthUser(email: string): Promise<AuthUser> {
		const user = await this.repository.findByEmail(email);
		const token = this.getSignedJwtToken({email});

		return {
			user,
			token
		};
	}
}
