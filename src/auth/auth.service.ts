import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {
  register(body: { email: string; password: string }) {
    // For now, just return the data
    return {
      message: 'User registered successfully!',
      data: body,
    };
  }
}
