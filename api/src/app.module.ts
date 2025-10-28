import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { UsersModule } from './users/users.module';
import { WalletModule } from './wallet/wallet.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Wallet } from './entities/wallet.entity';
import { Transactions } from './entities/transactions.entity';
import { Coffe } from './entities/coffe.entity';
import { BlockchainModule } from './blockchain/blockchain.module';
import { ApolloServerPluginLandingPageLocalDefault } from '@apollo/server/plugin/landingPage/default';
import { TransactionModule } from './transaction/transaction.module';
import { CoffeModule } from './coffe/coffe.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',             
      database: 'database.sqlite', 
      entities: [User, Wallet, Transactions, Coffe], 
      synchronize: true,          
    }),
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: true,
      playground: false,
      plugins: [ApolloServerPluginLandingPageLocalDefault()],
    }),
    UsersModule,
    WalletModule,
    BlockchainModule,
    TransactionModule,
    CoffeModule
  ],
})
export class AppModule {}
