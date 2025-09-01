import type { RegisterUserDto } from "~/modules/user/application/dto/register-user.dto"
import { RegisterUser } from "~/modules/user/application/useCase/register-user"
import { UserApiRepository } from "~/modules/user/infrastructure/user-api-repository"

export const useAuth = () => {
  const userRepository = new UserApiRepository()
  const registerUserUseCase = new RegisterUser(userRepository)

  const register = async (registerUserDto: RegisterUserDto): Promise<void> => {
    registerUserUseCase.execute(registerUserDto)
  }

  return {
    register
  }
}