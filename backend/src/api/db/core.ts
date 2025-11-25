import { PrismaClient } from '@prisma/client';

class DatabaseCore {
    private prisma: PrismaClient;

    constructor() {
        this.prisma = new PrismaClient();
    }
}

export default DatabaseCore;
