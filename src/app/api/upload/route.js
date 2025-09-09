import { NextResponse } from "next/server";
import path from "path";
import fs from "fs";
import { v4 as uuidv4 } from "uuid";
import axios from "axios";

export async function POST(req) {
  try {
    const body = await req.json();
    const { files, type, id } = body;

    if (!files || !Array.isArray(files) || !type || !id) {
      return NextResponse.json({ status: 'error', message: 'Missing files, type, or id' }, { status: 400 });
    }

    const uploadDir = path.join(process.cwd(), 'public', 'upload', type, id);
    fs.mkdirSync(uploadDir, { recursive: true });

    const savedFiles = [];

    for (const file of files) {
      const imageUrl = file.url;
      const fileExt = path.extname(imageUrl.split('?')[0]) || '.webp';
      const fileName = `${uuidv4()}${fileExt}`;
      const filePath = path.join(uploadDir, fileName);

      const writer = fs.createWriteStream(filePath);
      const response = await axios.get(imageUrl, { responseType: 'stream' });

      await new Promise((resolve, reject) => {
        response.data.pipe(writer);
        writer.on('finish', resolve);
        writer.on('error', reject);
      });

      savedFiles.push(`/upload/${type}/${id}/${fileName}`);
    }

    return new NextResponse(JSON.stringify({
      status: 'success',
      message: 'Files downloaded and saved',
      files: savedFiles
    }), {status: 200 });
  } catch (error) {
    return new NextResponse(JSON.stringify({ status: 'error', message: error.message }), { status: 500 });
  }
}
