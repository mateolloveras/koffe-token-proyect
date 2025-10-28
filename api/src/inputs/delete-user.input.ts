import { InputType, IntersectionType, PartialType, PickType } from "@nestjs/graphql";
import { User } from "src/entities/user.entity";
import { CreateUserInput } from "./create-user.input";
import { IsInt } from "class-validator";

@InputType()
export class DeleteUserInput extends IntersectionType(
    PickType(User, ['id']),
    PartialType(CreateUserInput),
    InputType
) {
    @IsInt({ message: "El id del usuario debe ser un entero" })
    id: number
}