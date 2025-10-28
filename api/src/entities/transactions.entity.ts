import { Field, ObjectType } from "@nestjs/graphql";
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Wallet } from "./wallet.entity";
import { Coffe } from "./coffe.entity";

@ObjectType()
@Entity()
export class Transactions {
    @Field()
    @PrimaryGeneratedColumn()
    id: number

    @Field()
    @Column()
    amount: number

    @Field()
    @Column()
    type: 'deposit' | 'purchase' | 'transfer'

    @Field()
    @CreateDateColumn()
    createdAt: Date

    @Field(() => Wallet)
    @ManyToOne(() => Wallet, (wallet) => wallet.transactions, { onDelete: 'CASCADE' })
    wallet: Wallet;
    
    @Field(() => Coffe, { nullable: true })
    @ManyToOne(() => Coffe, (coffe) => coffe.transactions, {
        nullable: true, onDelete: 'SET NULL' 
        })
    coffe: Coffe
}