import { Resolver, Query, Int, Float, Mutation, Args } from '@nestjs/graphql';
import { CoffeService } from './coffe.service';
import { Coffe } from 'src/entities/coffe.entity';
import { Wallet } from 'src/entities/wallet.entity';

@Resolver(() => Coffe)
export class CoffeResolver {
  constructor(private readonly coffeService: CoffeService) {}

  @Mutation(() => Wallet)
  async buyTokens(
    @Args('walletId', { type: () => Int }) walletId: number,
    @Args('amount', {type: () => Int}) amount: number
  ): Promise<Wallet> {

    return this.coffeService.buyTokens(walletId, amount, 'BUY_TOKENS')
  }

  @Mutation(() => String)
  async buyCoffe(
    @Args('walletId', { type: () => Int }) walletId: number,
    @Args('coffeId', { type: () => Int }) coffeId: number
  ) {
    return this.coffeService.buyCoffe(walletId, coffeId)
  }

  @Query(() => [Number])
  async availableCoffes() {
    return this.coffeService.getAvailableCoffes().then(coffes => coffes.map(c => c.id));
  }

  @Mutation(() => [Coffe])
  async createInitialCoffes() {
    const coffes = await this.coffeService.createInitialCoffes();
    return coffes;
  }
}
