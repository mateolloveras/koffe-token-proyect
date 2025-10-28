import { Field, InputType, Int, PartialType } from '@nestjs/graphql';
import { CreateWalletInput } from './create-wallet.input';
import { IsNumber, IsOptional } from 'class-validator';

@InputType()
export class UpdateWalletInput extends PartialType(CreateWalletInput) {
  @Field(() => Int)
  @IsNumber()
  @IsOptional()
  id?: number;
}
