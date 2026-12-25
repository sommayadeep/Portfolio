import {NextResponse} from 'next/server';
import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
export async function GET(){const pdf=await readFile(join(process.cwd(),'public','sommayadeep-CV.pdf'));return new NextResponse(pdf,{headers:{'Content-Type':'application/pdf','Content-Disposition':'inline; filename=Sommayadeep-Saha-Resume.pdf','Cache-Control':'public, max-age=3600'}})}
