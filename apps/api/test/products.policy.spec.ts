import { Test, TestingModule } from '@nestjs/testing';
import { ProductsService } from '../src/modules/products/products.service';
import { PrismaService } from '../src/prisma/prisma.service';

class PrismaMock extends PrismaService {
  products: any[] = [];
  sellers: any[] = [];
  product = {
    findMany: ({ where: { approvalStatus } }: any) => {
      const list = this.products.filter((p) => p.approvalStatus === approvalStatus);
      return Promise.resolve(list);
    },
    findUnique: ({ where: { id } }: any) => {
      return Promise.resolve(this.products.find((p) => p.id === id) || null);
    },
    create: ({ data }: any) => {
      const p = { ...data, id: `p${this.products.length + 1}` };
      this.products.push(p);
      return Promise.resolve(p);
    },
    update: ({ where: { id }, data }: any) => {
      const idx = this.products.findIndex((p) => p.id === id);
      if (idx === -1) return Promise.reject(new Error('not found'));
      this.products[idx] = { ...this.products[idx], ...data };
      return Promise.resolve(this.products[idx]);
    },
  } as any;
  sellerProfile = {
    findUnique: ({ where: { userId } }: any) => {
      return Promise.resolve(this.sellers.find((s) => s.userId === userId) || null);
    },
  } as any;
}

describe('Products policy', () => {
  let service: ProductsService;
  let prisma: PrismaMock;

  beforeEach(async () => {
    prisma = new PrismaMock();
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProductsService, { provide: PrismaService, useValue: prisma }],
    }).compile();
    service = module.get(ProductsService);
  });

  it('public list returns only approved products', async () => {
    prisma.products.push(
      { id: 'p1', name: 'A', approvalStatus: 'APPROVED', sellerId: 's1', price: 10 },
      { id: 'p2', name: 'B', approvalStatus: 'PENDING', sellerId: 's1', price: 5 },
    );
    const list = await service.listPublic();
    expect(list.length).toBe(1);
    expect(list[0].id).toBe('p1');
  });

  it('seller must be approved to create a product', async () => {
    prisma.sellers.push({ id: 's1', userId: 'u1', status: 'APPROVED' });
    const p = await service.createBySeller('u1', {
      name: 'Phone',
      description: 'Nice',
      price: 100,
      images: [],
      category: 'Electronics',
      condition: 'NEW' as any,
      stock: 1,
    } as any);
    expect(p.approvalStatus).toBe('PENDING');
  });

  it('unapproved seller cannot create', async () => {
    prisma.sellers.push({ id: 's2', userId: 'u2', status: 'PENDING' });
    await expect(
      service.createBySeller('u2', {
        name: 'Laptop',
        description: 'Good',
        price: 200,
        images: [],
        category: 'Electronics',
        condition: 'USED' as any,
        stock: 1,
      } as any),
    ).rejects.toThrow();
  });
});
