import {CardTemplateParams} from './card-template-params';

export interface CardTemplate extends CardTemplateParams {
    readonly id: number;
    readonly createdAt: Date;
}