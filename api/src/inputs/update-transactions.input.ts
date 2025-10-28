import { Field, InputType, Int, PartialType } from '@nestjs/graphql';
import { IsNumber, IsOptional } from 'class-validator';
import { CreateTransactionInput } from './create-transactions.input';

@InputType()
export class UpdateTransactionInput extends PartialType(CreateTransactionInput) {
  @Field(() => Int)
  @IsNumber()
  @IsOptional()
  id?: number;
}
