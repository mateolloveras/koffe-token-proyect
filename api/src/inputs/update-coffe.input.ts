import { Field, Float, InputType, Int, PartialType } from '@nestjs/graphql';
import { CreateCoffeInput } from './create-coffe.input';
import { IsNumber, IsOptional, Min } from 'class-validator';

@InputType()
export class UpdateCoffeInput extends PartialType(CreateCoffeInput) {
  @Field(() => Int)
  @IsNumber()
  @IsOptional()
  @Min(1)
  id?: number;
}
