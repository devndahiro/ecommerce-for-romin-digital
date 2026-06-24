import { Test, TestingModule } from '@nestjs/testing';
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from '../src/modules/auth/auth.service';
import { PrismaService } from '../src/prisma/prisma.service';
import * as bcrypt from 'bcrypt';

class PrismaMock extends PrismaService {
  users: any[] = [];
  user = {
    findUnique: ({ where: { email, id } }: any) => {
      if (email) return Promise.resolve(this.users.find((u) => u.email === email) || null);
      if (id) return Promise.resolve(this.users.find((u) => u.id === id) || null);
      return Promise.resolve(null);
    },
    create: ({ data }: any) => {
      const u = { ...data, id: 'u1' };
      this.users.push(u);
      return Promise.resolve(u);
    },
  } as any;
}

describe('AuthService', () => {
  let service: AuthService;
  let prisma: PrismaMock;

  beforeEach(async () => {
    prisma = new PrismaMock();
    const module: TestingModule = await Test.createTestingModule({
      imports: [
        JwtModule.register({ secret: 'test', signOptions: { expiresIn: '1h' } }),
      ],
      providers: [AuthService, { provide: PrismaService, useValue: prisma }],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('hashes password on register and returns token', async () => {
    const res = await service.register({ name: 'T', email: 't@example.com', password: 'secret12' });
    expect(res.accessToken).toBeDefined();
    const created = prisma.users[0];
    expect(created).toBeDefined();
    const isHash = await bcrypt.compare('secret12', created.passwordHash);
    expect(isHash).toBe(true);
  });

  it('issues token on login', async () => {
    const hash = await bcrypt.hash('secret12', 10);
    prisma.users.push({ id: 'u1', name: 'T', email: 't@example.com', passwordHash: hash, role: 'CUSTOMER' });
    const res = await service.login({ email: 't@example.com', password: 'secret12' });
    expect(res.accessToken).toBeDefined();
  });
});
