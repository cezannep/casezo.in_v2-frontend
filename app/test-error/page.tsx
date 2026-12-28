'use client';

export default function TestErrorPage() {
    throw new Error('Simulated global error');
}