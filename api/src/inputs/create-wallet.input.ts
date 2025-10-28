import { Field, InputType, Int } from '@nestjs/graphql';
import { IsEthereumAddress, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';

@InputType()
export class CreateWalletInput {
  @Field()
  @IsString()
  @IsNotEmpty()
  @IsEthereumAddress()
  walletAddress: string;

  @Field(() => Int)
  @IsNumber()
  @IsNotEmpty()
  userId: number; // relación con User

  @Field(() => Int)
  @IsNumber()
  @Min(0)
  @IsOptional()
  balance?: number;
}
