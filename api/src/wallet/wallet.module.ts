// wallet.module.ts
import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WalletService } from './wallet.service';
import { Wallet } from 'src/entities/wallet.entity';
import { User } from 'src/entities/user.entity';
import { TransactionModule } from 'src/transaction/transaction.module';
import { Transactions } from 'src/entities/transactions.entity';
import { WalletResolver } from './wallet.resolver';


@Module({
  imports: [
    TypeOrmModule.forFeature([Wallet, User, Transactions]),
    forwardRef(() => TransactionModule),
  ],
  providers: [WalletService, WalletResolver],
  exports: [WalletService],
})
export class WalletModule {}
