
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Coffe } from '../entities/coffe.entity';
import { CoffeService } from './coffe.service';
import { CoffeResolver } from './coffe.resolver';
import { WalletModule } from '../wallet/wallet.module';
import { TransactionModule } from '../transaction/transaction.module';
import { Wallet } from 'src/entities/wallet.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Coffe, Wallet]),
    WalletModule,
    TransactionModule,
  ],
  providers: [CoffeService, CoffeResolver],
  exports: [CoffeService],
})
export class CoffeModule {}
