import type { RegisterUserDto } from "~/modules/user/application/dto/register-user.dto";
import type { UserRepository } from "~/modules/user/domain/user";

export class UserApiRepository implements UserRepository {
  async registerUser(registerUserDto: RegisterUserDto): Promise<void> {
    await $fetch('/api/users', {
      method: 'POST', 
      body: registerUserDto
    })
  }
}