import { Field, InputType } from "@nestjs/graphql";
import { IsEmail, IsNotEmpty, IsString } from "class-validator";

@InputType()
export class CreateUserInput {

    @Field()
    @IsNotEmpty()
    @IsString()
    name: string
    
    @Field()
    @IsNotEmpty()
    @IsString()
    lastName: string
    
    @Field()
    @IsEmail()
    email: string
    
    @Field()
    @IsNotEmpty()
    walletAddress: string
}