import { Field, Float, ObjectType } from "@nestjs/graphql";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Transactions } from "./transactions.entity";

@Entity()
@ObjectType()
export class Coffe {
    @Field()
    @PrimaryGeneratedColumn()
    id: number

    @Field()
    @Column()
    name: string

    @Field(() => Float)
    @Column('float')
    price: number

    @Field()
    @Column('int', { default: 0 })
    stock: number

    @Field(() => [Transactions], { nullable: true })
    @OneToMany(() => Transactions, (tx) => tx.coffe, { cascade: true })
    transactions?: Transactions[]
}