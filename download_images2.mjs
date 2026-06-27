import fs from 'fs';
import path from 'path';

const basePath = path.resolve('public/imagens');

const targets = [
  { folder: "encontro9", file: "image1", query: "Calling of Saint Matthew Caravaggio" },
  { folder: "encontro9", file: "image2", query: "Christ and the Rich Young Ruler Hofmann" },
  { folder: "encontro10", file: "image1", query: "Saint Jerome in His Study Caravaggio" },
  { folder: "encontro10", file: "image2", query: "Gutenberg bible" },
  { folder: "encontro11", file: "image1", query: "Good Samaritan Rembrandt" },
  { folder: "encontro11", file: "image2", query: "Parable of the Workers in the Vineyard painting" },
  { folder: "encontro11", file: "image3", query: "Parable of the Mustard Seed" },
  { folder: "encontro11", file: "image4", query: "Return of the Prodigal Son Rembrandt" },
  { folder: "encontro12", file: "image1", query: "Christ sending out the seventy disciples painting" },
  { folder: "encontro12", file: "image2", query: "The Sower Van Gogh" },
  { folder: "encontro12", file: "image3", query: "Preaching of Saint John the Baptist" },
  { folder: "encontro13", file: "image1", query: "Ex-voto catholic painting" },
  { folder: "encontro13", file: "image2", query: "Ex-voto heart" },
  { folder: "encontro14", file: "image1", query: "Souls in Purgatory painting" },
  { folder: "encontro14", file: "image2", query: "Christian cemetery cross" }
];

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function fetchImage(query) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&generator=search&gsrsearch=${encodeURIComponent(query)}&gsrnamespace=6&gsrlimit=1&iiprop=url`;
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Bot' }});
    if (!res.ok) {
        console.error(`HTTP error! status: ${res.status}`);
        return null;
    }
    const data = await res.json();
    if (!data.query || !data.query.pages) return null;
    const pages = data.query.pages;
    const firstPageId = Object.keys(pages)[0];
    const imageInfo = pages[firstPageId].imageinfo;
    if (imageInfo && imageInfo.length > 0) {
      const imgUrl = imageInfo[0].url;
      // skip pdfs or non images
      if (imgUrl.toLowerCase().endsWith('.pdf') || imgUrl.toLowerCase().endsWith('.djvu')) {
         console.log('Skipping non-image file:', imgUrl);
         return null;
      }
      return imgUrl;
    }
  } catch (e) {
    console.error(`Failed to search for ${query}`, e.message);
  }
  return null;
}

async function run() {
  for (const t of targets) {
    console.log(`Searching for: ${t.query}`);
    const imgUrl = await fetchImage(t.query);
    if (!imgUrl) {
      console.log(`No image found for ${t.query}`);
      await sleep(2000); // Wait 2s to respect API
      continue;
    }
    console.log(`Found: ${imgUrl}`);
    
    // Download the image
    const response = await fetch(imgUrl, { headers: { 'User-Agent': 'Mozilla/5.0' }});
    if (response.ok) {
        const buffer = await response.arrayBuffer();
        
        const folderPath = path.join(basePath, t.folder);
        if (!fs.existsSync(folderPath)) {
        fs.mkdirSync(folderPath, { recursive: true });
        }
        
        const filePath = path.join(folderPath, `${t.file}.jpg`);
        fs.writeFileSync(filePath, Buffer.from(buffer));
        console.log(`Saved to ${filePath}`);
        
        // Delete the old webp if it exists
        const oldFile = path.join(folderPath, `${t.file}.webp`);
        if (fs.existsSync(oldFile)) {
        fs.unlinkSync(oldFile);
        console.log(`Deleted old file ${oldFile}`);
        }
    } else {
        console.log(`Failed to download ${imgUrl}`);
    }
    await sleep(2000); // Wait 2s to respect API
  }
}

run();
