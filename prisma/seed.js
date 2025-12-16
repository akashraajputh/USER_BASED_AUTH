const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcrypt')

async function main() {
  const prisma = new PrismaClient()
  const pwd = await bcrypt.hash('Admin@123', 10)
  const admin = await prisma.user.upsert({ where: { email: 'admin@example.com' }, update: {}, create: { name: 'System Administrator', email: 'admin@example.com', password: pwd, address: 'HQ', role: 'ADMIN' } })

  const ownerPwd = await bcrypt.hash('Owner@123', 10)
  const owner = await prisma.user.upsert({ where: { email: 'owner@example.com' }, update: {}, create: { name: 'Store Owner', email: 'owner@example.com', password: ownerPwd, address: 'Store address', role: 'OWNER' } })

  const store1 = await prisma.store.upsert({ where: { id: 1 }, update: { name: 'Alpha Books' }, create: { id: 1, name: 'Alpha Books', email: 'alpha@store.com', address: '123 Main St', ownerId: owner.id } })
  const store2 = await prisma.store.upsert({ where: { id: 2 }, update: { name: 'Beta Market' }, create: { id: 2, name: 'Beta Market', email: 'beta@store.com', address: '456 Side Ave', ownerId: owner.id } })

  await prisma.rating.createMany({ data: [ { value: 5, userId: admin.id, storeId: store1.id }, { value: 4, userId: admin.id, storeId: store2.id } ], skipDuplicates: true })

  console.log('Seed complete')
  await prisma.$disconnect()
}

main().catch(e => { console.error(e); process.exit(1) })
