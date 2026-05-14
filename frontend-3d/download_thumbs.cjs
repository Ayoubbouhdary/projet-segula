const fs = require('fs');
const https = require('https');
const path = require('path');

const RAW_URLS = {
  p208: 'https://upload.wikimedia.org/wikipedia/commons/9/9b/2020_Peugeot_208_GT_Line_Front.jpg',
  p208ev: 'https://upload.wikimedia.org/wikipedia/commons/a/ac/2020_Peugeot_e-208_GT_Front.jpg',
  p308: 'https://upload.wikimedia.org/wikipedia/commons/9/9b/2022_-_Peugeot_308_III_%28C%29_-_196.jpg',
  p508: 'https://upload.wikimedia.org/wikipedia/commons/3/31/2019_Peugeot_508_GT-Line_BlueHDi_1.5_%28130_PS%29_Front_%281%29.jpg',
  p508sw: 'https://upload.wikimedia.org/wikipedia/commons/6/69/2019_Peugeot_508_First_Edition_SW_BlueHDi_S_2.0_Front.jpg',
  oastra: 'https://upload.wikimedia.org/wikipedia/commons/7/71/Opel_Astra_L_GSe_1X7A7243.jpg',
  cc3: 'https://upload.wikimedia.org/wikipedia/commons/9/92/Citro%C3%ABn_C3_BlueHDi_100_Shine_%28III%29_%E2%80%93_Frontansicht%2C_24._Juni_2017%2C_D%C3%BCsseldorf.jpg',
  cc5x: 'https://upload.wikimedia.org/wikipedia/commons/d/df/Citro%C3%ABn_C5_X_PureTech_130_%282022%29_%2853048823247%29.jpg',
  ds3: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/DS_3_Crossback_E-Tense_IMG_9617.jpg',
  ds7: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/DS_7_Crossback_performance_line_petrol_white_front_view_in_Brunei.jpg',
  ppartner: 'https://upload.wikimedia.org/wikipedia/commons/b/b2/2019_Peugeot_Partner_Professional_L1_BlueHDi_1.5_Front.jpg',
  pexpert: 'https://upload.wikimedia.org/wikipedia/commons/9/9d/2017_Peugeot_Expert_Pro_2.0_Front.jpg',
  pboxer: 'https://upload.wikimedia.org/wikipedia/commons/5/50/Peugeot_Boxer_%282014%29_IMG_1829.jpg',
  cberlingo: 'https://upload.wikimedia.org/wikipedia/commons/f/fd/2019_Citro%C3%ABn_Berlingo_XL_%28front%29.jpg',
  cjumpy: 'https://upload.wikimedia.org/wikipedia/commons/2/27/2017_Citroen_Dispatch_1000_Enterprise_1.6_Front.jpg',
  cjumper: 'https://upload.wikimedia.org/wikipedia/commons/c/c9/Citro%C3%ABn_Jumper_%282014%29_IMG_0456.jpg',
  ocombo: 'https://upload.wikimedia.org/wikipedia/commons/5/58/2018_Opel_Combo_life_front_Ruesselsheim_LWEOS1818.jpg',
  ovivaro: 'https://upload.wikimedia.org/wikipedia/commons/2/2b/2019_Vauxhall_Vivaro_2700_Edition_1.5_Front.jpg',
  omovano: 'https://upload.wikimedia.org/wikipedia/commons/6/6c/Opel_Movano_B_front_20100705.jpg',
};

const outputDir = path.join(__dirname, 'public', 'veh_thumbs');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

function downloadImage(key, originalUrl) {
  return new Promise((resolve) => {
    const wsrvUrl = `https://wsrv.nl/?url=${encodeURIComponent(originalUrl.replace('https://', ''))}&w=400&output=webp&q=80`;
    const outputPath = path.join(outputDir, `${key}.webp`);
    
    https.get(wsrvUrl, (res) => {
      if (res.statusCode === 200) {
        const file = fs.createWriteStream(outputPath);
        res.pipe(file);
        file.on('finish', () => {
          file.close();
          console.log(`✅ Downloaded: ${key}`);
          resolve(true);
        });
      } else {
        console.error(`❌ Failed to download ${key}: ${res.statusCode}`);
        // Fallback to directly downloading from Wikimedia with a User-Agent
        https.get(originalUrl, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36' } }, (res2) => {
          if (res2.statusCode === 200) {
            const file = fs.createWriteStream(path.join(outputDir, `${key}.jpg`));
            res2.pipe(file);
            file.on('finish', () => {
              file.close();
              console.log(`✅ Downloaded directly: ${key}`);
              resolve(true);
            });
          } else {
             console.error(`❌❌ Failed direct download ${key}: ${res2.statusCode}`);
             resolve(false);
          }
        });
      }
    }).on('error', (err) => {
      console.error(`Error downloading ${key}:`, err.message);
      resolve(false);
    });
  });
}

async function run() {
  const entries = Object.entries(RAW_URLS);
  for (const [key, url] of entries) {
    await downloadImage(key, url);
    await new Promise(r => setTimeout(r, 500)); // Delay to prevent any rate limits
  }
  console.log('Done downloading thumbnails.');
}

run();
