import type { RegisterUserDto } from "../application/dto/register-user.dto";

export interface UserRepository {
  registerUser(registerUserDto: RegisterUserDto): Promise<void>
}