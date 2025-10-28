import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Transactions } from 'src/entities/transactions.entity';
import { Wallet } from 'src/entities/wallet.entity';
import { Not, Repository } from 'typeorm';

@Injectable()
export class TransactionService {
    constructor(
        @InjectRepository(Transactions)
        private readonly  transactionsRepository: Repository<Transactions>,
        @InjectRepository(Wallet)
        private readonly  walletRepository: Repository<Wallet>,
    ){}

    async createTransactions(walletId: number, type: string, amount: number) {
        const wallet = await this.walletRepository.findOneBy({id: walletId})
        if(!wallet) throw new NotFoundException("Wallet no encontrada")
        if (amount <= 0) throw new BadRequestException("Monto invalido")

        if (type === 'purchase' && wallet.balance < amount) {
            throw new BadRequestException("Saldo insuficiente")
        }

        if (type === 'deposit') wallet.balance += amount
        if (type === 'transfer') wallet.balance -= amount

        const tx = this.transactionsRepository.create({
            wallet,
            type: 'deposit',
            amount
        })

        await this.walletRepository.save(wallet)    
        
        return this.transactionsRepository.save(tx)
    }

    async getHistory(walletId: number): Promise<Transactions[]> {
        return this.transactionsRepository.find({
            where: { wallet: { id: walletId } },
            order: { createdAt: 'DESC' }
        })
    }

    async getOneHistory(transactionId: number): Promise<Transactions> {
        const transaction = 
            await this.transactionsRepository.findOne({ where: { id: transactionId } })
        
        if (!transaction) throw new NotFoundException("No se encontro registro de transferencia")
        
        return transaction
    }

    async getUserHistory(userId: number) {
        const wallets = await this.walletRepository.find({
            where: { user: { id: userId } }
        })

        for (const wallet of wallets) {
            wallet.transactions = await this.getHistory(wallet.id)
        }

        return wallets
    }

    async getWalletsByUser(userId: number): Promise<Wallet[]> {
        const wallets = await this.walletRepository.find({
            where: { user: { id: userId } },
        });

        if (!wallets || wallets.length === 0) {
            throw new NotFoundException('No se encontraron wallets para este usuario');
        }

        return wallets;
    }
}
