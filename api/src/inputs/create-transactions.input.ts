import { Field, InputType, Int } from '@nestjs/graphql';
import { IsEnum, IsNotEmpty, IsNumber, IsOptional } from 'class-validator';

export enum TransactionType {
  DEPOSIT = 'deposit',
  PURCHASE = 'purchase',
  TRANSFER = 'transfer',
}

@InputType()
export class CreateTransactionInput {
  @Field(() => Int)
  @IsNumber()
  @IsNotEmpty()
  amount: number;

  @Field(() => TransactionType)
  @IsEnum(TransactionType)
  type: TransactionType;

  @Field(() => Int)
  @IsNumber()
  @IsNotEmpty()
  walletId: number; // relación con Wallet

  @Field(() => Int, { nullable: true })
  @IsNumber()
  @IsOptional()
  coffeId?: number; // relación con Coffe (nullable)
}
