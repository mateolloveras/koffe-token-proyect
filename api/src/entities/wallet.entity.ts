import { Field, ObjectType } from "@nestjs/graphql";
import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { User } from "./user.entity";
import { Transactions } from "./transactions.entity";

@Entity()
@ObjectType()
export class Wallet {

    @Field()
    @PrimaryGeneratedColumn()
    id: number

    @Field()
    @Column()
    walletAddress: string

    @Field()
    @Column({ default: 0 })
    balance: number

    @Field(() => User)
    @ManyToOne(() => User, (user) => user.wallets, { onDelete: "CASCADE" })
    user: User

    @Field(() => [Transactions], { nullable: true })
    @OneToMany(() => Transactions, (transactions) => transactions.wallet, { cascade: ['insert', 'update'] })
    transactions: Transactions[]

}