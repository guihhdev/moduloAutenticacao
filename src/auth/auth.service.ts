import { Injectable } from '@nestjs/common';
import * as jwt from 'jsonwebtoken';

type User = {
  email: string;
  password: string;
};

@Injectable()
export class AuthService {

  private users: User[] = []; // 👈 TIPAGEM CORRETA

  register(data: User) {
    this.users.push(data);
    return { message: "Usuário criado" };
  }

  login(data: User) {
    const user = this.users.find(
      (u: User) => u.email === data.email && u.password === data.password
    );

    if (!user) {
      return { error: "Usuário inválido" };
    }

    const token = jwt.sign(
      { email: user.email }, // 👈 agora TS sabe que user existe
      "segredo",
      { expiresIn: "1h" }
    );

    return { token };
  }
}