import re
import codecs

def update_main_js():
    path = r'd:\SEMESTER 4\PWEB\tubes\fashion-website\public\main.js'
    with codecs.open(path, 'r', 'utf-8') as f:
        content = f.read()

    # Gender replacements globally (except maybe image paths)
    # We will rename the keys and variables
    # Let's fix the image paths temporarily so they don't break when we replace cowok/cewek
    content = content.replace("cowok.png", "MALE_IMG.png")
    content = content.replace("cewek.png", "FEMALE_IMG.png")
    
    # Replace the words
    content = content.replace('cowok', 'pria')
    content = content.replace('cewek', 'wanita')
    content = content.replace('Cowok', 'Pria')
    content = content.replace('Cewek', 'Wanita')

    # Restore image paths
    content = content.replace('MALE_IMG.png', 'cowok.png')
    content = content.replace('FEMALE_IMG.png', 'cewek.png')

    # Product names replacements
    replacements = {
        'Hoodie Oversized "DRIP"': 'Classic Cashmere Top',
        'Kaos Grafis "URBAN NOISE"': 'Signature Cotton Tee',
        'Jaket Bomber "STREET GHOST"': 'Tailored Wool Jacket',
        'Kemeja Flanel Oversized': 'Linen Resort Shirt',
        'Hoodie Zip "VOID"': 'Merino Wool Knit',
        'Kaos Basic Heavy Cotton': 'Essential Silk Blend Tee',
        'Crop Hoodie "PASTEL DRIP"': 'Cashmere Cropped Knit',
        'Oversized Jacket "FEMME"': 'Double Breasted Blazer',
        'Kaos Grafis "GIRL BOSS"': 'Ribbed Silk Top',
        'Kemeja Street "BUTTERFLY"': 'Satin Wrap Blouse',
        'Crop Top "NEON WAVE"': 'Minimalist Cotton Top',
        'Sweater Crop "ZEPHYR"': 'Fine Knit Sweater',
        'Cargo Pants "TACTICAL"': 'Tailored Straight Trousers',
        'Jogger "STEALTH MODE"': 'Pleated Wool Pants',
        'Jeans Baggy "DISTRESSED"': 'Classic Selvedge Denim',
        'Cargo Shorts "URBAN OPS"': 'Linen Tailored Shorts',
        'Trousers "MINIMAL EDGE"': 'Slim Fit Chinos',
        'Jeans Slim "PHANTOM"': 'Black Wash Denim',
        'Wide Leg Pants "CLOUD"': 'Flowing Silk Trousers',
        'Mini Skirt "GRUNGE FAIRY"': 'A-Line Wool Skirt',
        'Cargo Pants "FEMME FORCE"': 'High-Waisted Tailored Pants',
        'Rok Midi Satin "AURORA"': 'Satin Slip Skirt',
        'Jeans Boyfriend "INDIE"': 'Classic Straight Denim',
        'Legging Street "FLUX"': 'Ribbed Knit Leggings',
        'Snapback "CIPHER"': "Men's Linen Hat",
        'Chain Necklace "SILVER DRIP"': 'Minimalist Silver Pendant',
        'Kacamata "DARK VOID"': 'Acetate Sunglasses',
        'Bucket Hat "URBAN DRIFT"': 'Cotton Twill Cap',
        'Sling Bag "STEALTH"': 'Textured Leather Crossbody',
        'Gelang Tali "CIRCUIT"': 'Braided Leather Bracelet',
        'Mini Bag "LUNA"': 'Leather Top Handle Bag',
        'Layered Necklace "HALO"': 'Gold Plated Collar',
        'Scrunchie Set "Y2K VIBES"': 'Silk Scarf',
        'Kacamata "CAT EYE"': 'Oversized Acetate Shades',
        'Tote Bag "FEMME STREET"': 'Canvas & Leather Tote',
        'Bucket Hat "PASTEL CLOUD"': 'Wool Fedora',
        
        # UI Texts
        '🛒 Tambah ke Keranjang': 'Add to Cart',
        '✅ Ditambahkan!': 'Added',
        'Ditambahkan!': 'Added',
        'masuk ke keranjang. 🔥': 'added to your bag.',
        'Keranjang': 'Shopping Bag',
        'item di keranjangmu.': 'items in your bag.',
        'Koleksi atasan streetwear terbaik untuk pria — oversized, grafis, dan penuh drip.': 'Koleksi atasan eksklusif untuk pria — potongan presisi dengan material premium.',
        'Atasan kece untuk wanita — dari crop top hingga oversized jacket yang stylish.': 'Koleksi atasan wanita — keanggunan abadi dalam setiap jahitan.',
        'Celana streetwear dengan fit yang sempurna untuk tampilan urban setiap hari.': 'Koleksi celana pria — siluet tegas untuk tampilan formal maupun kasual.',
        'Wide leg, rok, jeans — koleksi bawahan feminin dengan sentuhan urban.': 'Koleksi celana dan rok wanita — memadukan kenyamanan dengan estetika modern.',
        'Topi, kalung, dan aksesoris drip lainnya untuk menyempurnakan look pria.': 'Aksesori pria — detail terkecil yang menyempurnakan penampilan Anda.',
        'Bag, kalung, dan aksesoris cantik untuk melengkapi outfit wanita street.': 'Aksesori wanita — dari perhiasan minimalis hingga tas kulit premium.',
        '🔥 TRENDING': 'EXC',
    }

    for old_str, new_str in replacements.items():
        content = content.replace(old_str, new_str)
        
    with codecs.open(path, 'w', 'utf-8') as f:
        f.write(content)

if __name__ == '__main__':
    update_main_js()
