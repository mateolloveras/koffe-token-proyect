import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { WalletService } from './wallet.service';
import { Wallet } from 'src/entities/wallet.entity';
import { CreateWalletInput } from 'src/inputs/create-wallet.input';


@Resolver(() => Wallet)
export class WalletResolver {
  constructor(private readonly walletService: WalletService) {}

  @Mutation(()=> Wallet)
  async saveWallet(
    @Args('userId') userId: number,
    @Args('walletAddress') walletAddress: string
  ) {
    return this.walletService.createWallet(userId, walletAddress)
  }

  @Mutation(() => Wallet)
  async depositTokens(
    @Args('walletId') walletId: number,
    @Args('amount') amount: number,
  ) {
    return this.walletService.depositTokens(
      walletId,
      amount
    )
  }

  @Mutation(() => Wallet)
  async spendTokens(
    @Args('walletaId') walletId: number,
    @Args('amount') amount: number
  ) {
    return await this.walletService.spendTokens(walletId, amount)
  }

  @Query(() => [Wallet])
  async getWallets(){
    return await this.walletService.getWallets()
  }

  @Mutation(() => Wallet)
  async createWallet(
    @Args('userId') userId: number,
    @Args('walletAddress') walletAddress: string
  ) {
    return await this.walletService.createWallet(userId, walletAddress)
  }
}
