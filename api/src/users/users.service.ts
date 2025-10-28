import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/entities/user.entity';
import { CreateUserInput } from 'src/inputs/create-user.input';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {
    @InjectRepository(User)
    private readonly userRepository: Repository<User>

    async getAll(): Promise<User[]>{
        const users = await this.userRepository.find()

        if(!users) throw new NotFoundException("No se han encontrado usuarios")
        
        return users
    }

    async create(createUserInput: CreateUserInput): Promise<User>{
        const { email, walletAddress } = createUserInput;

        if (!walletAddress) throw new NotFoundException("Billetera no encontrada")
        
        if (!email) throw new NotFoundException("Este Email no se encuentra o no existe")
        
        const newUser = await this.userRepository.create(createUserInput)
        const userSaved = await this.userRepository.save(newUser)
        return userSaved
    }
    
    async deleteUser(id: number): Promise<User>{
        const user = await this.userRepository.findOneBy({id})

        if (!user) throw new NotFoundException("Usuario no encontrado")
        
        await this.userRepository.remove(user)

        return user
    }
}
