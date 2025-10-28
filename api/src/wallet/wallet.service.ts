import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Transactions } from 'src/entities/transactions.entity';
import { User } from 'src/entities/user.entity';
import { Wallet } from 'src/entities/wallet.entity';
import { DeepPartial, Repository } from 'typeorm';

@Injectable()
export class WalletService {
  constructor(
    @InjectRepository(Wallet)
    private readonly walletRepository: Repository<Wallet>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Transactions)
    private readonly transactionsRepository: Repository<Transactions>,
  ){ }

  async createWallet(userId: number, walletAddress: string): Promise<Wallet>{
    const user = await this.userRepository.findOneBy({id: userId})
    if (!user) throw new NotFoundException("Usuario no encontrado")

    const exists = await this.walletRepository.findOne({ where: { walletAddress } });

    if (exists) throw new ConflictException("Wallet ya registrada");

    const wallet = await this.walletRepository.create({ walletAddress, user })
    const savedWallet = await this.walletRepository.save(wallet)

    return savedWallet
  }

  async depositTokens(walletId: number, amount: number): Promise<Wallet> {
    if (amount <= 0) throw new BadRequestException("Monto insuficiente")

    const wallet = await this.walletRepository.findOne({ where: { id: walletId}, relations: ['transactions'] })
    if (!wallet) throw new NotFoundException("Wallet no encontrada")

    wallet.balance += amount

    const tx = this.transactionsRepository.create(
      {
      wallet: wallet,
      type: 'deposit',
      amount: amount
      } as DeepPartial<Transactions>
    )
    await this.transactionsRepository.save(tx)

    return await this.walletRepository.save(wallet)
  }

  async spendTokens(walletId: number, amount: number): Promise<Wallet> {
    const wallet = await this.walletRepository.findOne({ where: { id: walletId}, relations: ['transactions'] })
    if (!wallet) throw new NotFoundException("Wallet no encontrada")

    if (wallet.balance < amount) throw new BadRequestException("Monto insuficiente")
    
    wallet.balance -= amount

    const tx = await this.transactionsRepository.create({
      wallet: wallet,
      type: 'purchase',
      amount: amount
    } as DeepPartial<Wallet>)
    await this.transactionsRepository.save(tx)

    await this.walletRepository.save(wallet)

    return wallet
  }

  async getWallets(): Promise<Wallet[]> {
    const wallets = await this.walletRepository.find()
    if (!wallets) throw new NotFoundException("Wallets no encontradas")

    return wallets
  }

  async save(wallet: Wallet): Promise<Wallet> {
    return this.walletRepository.save(wallet);
  }
}
