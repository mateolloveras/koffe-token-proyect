import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Transactions } from 'src/entities/transactions.entity';
import { WalletModule } from 'src/wallet/wallet.module';
import { TransactionService } from './transaction.service';
import { Wallet } from 'src/entities/wallet.entity';


@Module({
  imports: [
    TypeOrmModule.forFeature([Transactions, Wallet]),
    forwardRef(() => WalletModule),
  ],
  providers: [TransactionService],
  exports: [TransactionService],
})
export class TransactionModule {}