import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Coffe } from 'src/entities/coffe.entity';
import { Wallet } from 'src/entities/wallet.entity';
import { TransactionService } from 'src/transaction/transaction.service';
import { WalletService } from 'src/wallet/wallet.service';
import { Repository } from 'typeorm';


@Injectable()
export class CoffeService {
  constructor(
    @InjectRepository(Coffe)
    private readonly coffeRepository: Repository<Coffe>,
    @InjectRepository(Wallet)
    private readonly walletRepository: Repository<Wallet>,
    private readonly transactionsService: TransactionService,
    private readonly walletService: WalletService,
  ) { }

  async buyTokens(walletId: number, amount: number, type: string) {
    const wallet = await this.walletRepository.findOne({ where: { id: walletId } })

    if (!wallet) {
      throw new NotFoundException("Wallet no encontrada")
    }
    wallet!.balance += amount
    await this.walletService.save(wallet)

    await this.transactionsService.createTransactions(
      walletId,
      'BUY_TOKENS',
      amount,
    )

    return wallet
  }

  async buyCoffe(walletId: number, coffeId: number) {
    const wallet = await this.walletRepository.findOneBy({ id: walletId })
    const coffe = await this.coffeRepository.findOneBy({ id: coffeId })

    if (!wallet) throw new NotFoundException("Wallet no encontrada")
    if (!coffe) throw new NotFoundException("Cafe no disponible")

    if (wallet.balance < coffe.price) {
      throw new BadRequestException("Fondos insuficiente")
    }

    wallet.balance -= coffe.price
    await this.walletService.save(wallet)

    await this.transactionsService.createTransactions(
      walletId,
      'BUY_COFFE',
      coffe.price,
    )

    return `Compra de ${coffe.name} realizada correctamente.`
  }

  //obtener cafes disponibles
  async getAvailableCoffes(): Promise<Coffe[]> {
    const coffes = await this.coffeRepository.find()

    if(!coffes) throw new NotFoundException("No hay cafe disponible")
    
    return coffes
  }

  async createInitialCoffes(): Promise<Coffe[]> {
    const initialCoffes = [
      { name: 'Espresso', price: 10 },
      { name: 'Latte', price: 12 },
      { name: 'Cappuccino', price: 15 },
    ];

    const savedCoffes: Coffe[] = [];

    for (const c of initialCoffes) {
      const coffe = this.coffeRepository.create(c);
      savedCoffes.push(await this.coffeRepository.save(coffe));
    }

    return savedCoffes;
  }
}
