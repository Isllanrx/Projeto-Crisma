import fs from 'fs';
import path from 'path';

const basePath = path.resolve('public/imagens');

const targets = [
  { folder: "encontro2", file: "image1", query: "Christ in the Wilderness Ivan Kramskoi" },
  { folder: "encontro6", file: "image2", query: "Raphael Marriage of the Virgin" },
  { folder: "encontro6", file: "image3", query: "Our Lady of Fatima" },
  { folder: "encontro6", file: "image4", query: "Nossa Senhora Aparecida" },
  { folder: "encontro7", file: "image1", query: "Baptism of Christ Piero della Francesca" },
  { folder: "encontro7", file: "image2", query: "Sacrament of Matrimony painting Giotto" },
  { folder: "encontro8", file: "image1", query: "Widow's Mite painting" },
  { folder: "encontro9", file: "image1", query: "Calling of Saint Matthew Caravaggio" },
  { folder: "encontro9", file: "image2", query: "Christ and the Rich Young Ruler Hofmann" },
  { folder: "encontro10", file: "image1", query: "Saint Jerome in His Study Caravaggio" },
  { folder: "encontro10", file: "image2", query: "Illuminated manuscript bible" },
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
  { folder: "encontro14", file: "image2", query: "Christian cemetery cross sunset" },
  { folder: "encontro15", file: "image1", query: "Annunciation Fra Angelico" },
  { folder: "encontro15", file: "image2", query: "Advent wreath" },
  { folder: "encontro15", file: "image3", query: "Nativity scene painting" },
  { folder: "encontro15", file: "image4", query: "Adoration of the Shepherds painting" }
];

async function fetchImage(query) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&generator=search&gsrsearch=${encodeURIComponent(query)}&gsrnamespace=6&gsrlimit=1&iiprop=url`;
  try {
    const res = await fetch(url);
    const data = await res.json();
    if (!data.query || !data.query.pages) return null;
    const pages = data.query.pages;
    const firstPageId = Object.keys(pages)[0];
    const imageInfo = pages[firstPageId].imageinfo;
    if (imageInfo && imageInfo.length > 0) {
      return imageInfo[0].url;
    }
  } catch (e) {
    console.error(`Failed to search for ${query}`, e);
  }
  return null;
}

async function run() {
  for (const t of targets) {
    console.log(`Searching for: ${t.query}`);
    const imgUrl = await fetchImage(t.query);
    if (!imgUrl) {
      console.log(`No image found for ${t.query}`);
      continue;
    }
    console.log(`Found: ${imgUrl}`);
    
    // Download the image
    const response = await fetch(imgUrl);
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
  }
}

run();
