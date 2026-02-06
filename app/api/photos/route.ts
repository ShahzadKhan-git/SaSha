import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
    try {
        const photosDirectory = path.join(process.cwd(), 'public/photos/Sasha_img');
        const filenames = fs.readdirSync(photosDirectory);

        const images = filenames
            .filter((file) => /\.(jpg|jpeg|png|webp)$/i.test(file))
            .sort((a, b) => {
                const nameA = a.toLowerCase();
                const nameB = b.toLowerCase();
                if (nameA.includes('eye')) return -1;
                if (nameB.includes('eye')) return 1;
                return nameA.localeCompare(nameB);
            })
            .map((file) => `/photos/Sasha_img/${file}`);

        return NextResponse.json(images);
    } catch (error) {
        console.error("Error reading photo directory:", error);
        return NextResponse.json([], { status: 500 });
    }
}
