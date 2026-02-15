import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
    try {
        const directoryPath = path.join(process.cwd(), 'public', 'matcha_img_seq');

        if (!fs.existsSync(directoryPath)) {
            return NextResponse.json({ frames: [], total: 0 }, { status: 404 });
        }

        const files = fs.readdirSync(directoryPath)
            .filter(file => /\.(svg|png|jpg|jpeg|webp)$/i.test(file))
            .sort((a, b) => {
                // Sort numerically if possible, fallback to alphanumeric
                const numA = parseInt(a.match(/\d+/)?.[0] || '0');
                const numB = parseInt(b.match(/\d+/)?.[0] || '0');
                return numA - numB;
            });

        return NextResponse.json({ frames: files, total: files.length });
    } catch (error) {
        console.error('Error reading frames:', error);
        return NextResponse.json({ error: 'Failed to read frames' }, { status: 500 });
    }
}
