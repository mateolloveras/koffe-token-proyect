import { Args, Int, Mutation, Query, Resolver } from '@nestjs/graphql';
import { TransactionService } from './transaction.service';
import { Transactions } from 'src/entities/transactions.entity';
import { Wallet } from 'src/entities/wallet.entity';
import { CreateTransactionInput } from 'src/inputs/create-transactions.input';

@Resolver()
export class TransactionResolver {
  constructor(private readonly transactionService: TransactionService) {}

  @Mutation(() => Transactions)
  async makeTransactions(
    @Args('transactionInput') transactionInput: CreateTransactionInput
  ) {
    return this.transactionService.createTransactions(
      transactionInput.walletId,
      transactionInput.type,
      transactionInput.amount
    )
  }

  @Query(() => [Transactions])
  async getTransactions(
    @Args('walletId') walletId: number,
  ): Promise<Transactions[]> {
    return this.transactionService.getHistory(walletId)
  }

  @Query(() => Transactions)
  async getTransaction(
    @Args('transactionId') transactionId: number
  ): Promise<Transactions> {
    return this.transactionService.getOneHistory(transactionId)
  }

  @Query(() => [Wallet], { name: 'userHistory' })
    async getUserHistory(
    @Args('userId', { type: () => Int }) userId: number
  ): Promise<Wallet[]> {
    return this.transactionService.getUserHistory(userId)
  }
}