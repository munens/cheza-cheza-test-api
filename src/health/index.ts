import {HealthController} from './controller';
import {HealthService} from './service';
import {BaseModule} from '../model/base';

export class HealthModule extends BaseModule {

	controller: HealthController;
	private service: HealthService;

	init(): void {
		this.service = new HealthService();
		this.controller = new HealthController(this.service);
	}
}
