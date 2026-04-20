import urllib.request
import re
import os

def download_images():
    search_urls = {
        'atasan_cowok.png': 'https://unsplash.com/s/photos/man-luxury-tailored',
        'atasan_cewek.png': 'https://unsplash.com/s/photos/woman-luxury-fashion',
        'bawahan_cowok.png': 'https://unsplash.com/s/photos/man-elegant-trousers',
        'bawahan_cewek.png': 'https://unsplash.com/s/photos/woman-minimalist-fashion',
        'aksesoris_cowok.png': 'https://unsplash.com/s/photos/luxury-watch-leather',
    }

    headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'}
    out_dir = r'd:\SEMESTER 4\PWEB\tubes\fashion-website\public\images'
    
    for filename, url in search_urls.items():
        try:
            req = urllib.request.Request(url, headers=headers)
            with urllib.request.urlopen(req) as response:
                html = response.read().decode('utf-8')
                
            # Unsplash page contains image URLs like https://images.unsplash.com/photo-...
            # We look for a high res photo
            matches = re.findall(r'https://images\.unsplash\.com/photo-[a-zA-Z0-9\-]+', html)
            
            # Pick a unique one that isn't a profile pic, usually the first or second matches are good
            img_url = matches[1] + "?w=800&q=80" if len(matches) > 1 else matches[0] + "?w=800&q=80"
            
            # Download the image
            print(f"Downloading {filename} from {img_url}")
            req_img = urllib.request.Request(img_url, headers=headers)
            with urllib.request.urlopen(req_img) as img_resp:
                img_data = img_resp.read()
                
            path = os.path.join(out_dir, filename)
            with open(path, 'wb') as f:
                f.write(img_data)
            print(f"Saved {filename}")
            
        except Exception as e:
            print(f"Failed for {filename}: {e}")

if __name__ == '__main__':
    download_images()
