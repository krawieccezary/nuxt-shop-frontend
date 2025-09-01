import type { UserRepository } from "../../domain/user";
import type { RegisterUserDto } from "../dto/register-user.dto";

export class RegisterUser {
  constructor(
    private readonly userRepository: UserRepository
  ) {}

  execute(registerUserDto: RegisterUserDto): void {
    this.userRepository.registerUser(registerUserDto)
  }
}