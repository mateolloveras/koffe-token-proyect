import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { UsersService } from './users.service';
import { User } from 'src/entities/user.entity';
import { CreateUserInput } from 'src/inputs/create-user.input';
import { BadRequestException } from '@nestjs/common';


@Resolver(() => User)
export class UsersResolver {
  constructor(private readonly usersService: UsersService) {}

  @Query(() => [User], { name: 'users' })
  async getAll() {
    return this.usersService.getAll();
  }

  @Mutation(() => User)
  async createUser(
    @Args('createUserInput') createUserInput: CreateUserInput,
  ): Promise<User> {
    try {
      const user = await this.usersService.create(createUserInput)
      return user
    } catch (error) {
      throw new BadRequestException("Error al crear el Usuario")
    }
  }

  @Mutation(() => User)
  async deleteUser(@
    Args('id') id: number,
  ): Promise<User> {
    try {
      const deleteUser = await this.usersService.deleteUser(id)
      return deleteUser
    } catch (error) {
      throw new BadRequestException("Error al eliminar el usuario")
    }
  }
}
