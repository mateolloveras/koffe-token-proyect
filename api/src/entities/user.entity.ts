import { Field, Int, ObjectType } from "@nestjs/graphql";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Wallet } from "./wallet.entity";

@Entity()
@ObjectType()
export class User {

    @Field()
    @PrimaryGeneratedColumn()
    id: number

    @Field()
    @Column()
    name: string

    @Field()
    @Column()
    lastName: string

    @Field()
    @Column()
    email: string

    @Field(() => [Wallet], { nullable: true })    
    @OneToMany(() => Wallet, (wallets) => wallets.user, { cascade: ['insert', 'update'] })
    wallets: Wallet[]
}