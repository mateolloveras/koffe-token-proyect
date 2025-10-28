import { Resolver, Query, Args, Mutation } from '@nestjs/graphql';
import { BlockchainService } from './blockchain.service';

@Resolver()
export class BlockchainResolver {
  constructor(private blockchainService: BlockchainService) {}

  @Query(() => String)
  async getBalance(@Args('address') address: string) {
    const balance = await this.blockchainService.getBalance(address);
    return balance.toString();
  }

  @Mutation(() => String)
  async transfer(
    @Args('to') to: string,
    @Args('amount') amount: number,
  ) {
    return await this.blockchainService.transfer(to, amount);
  }
}
