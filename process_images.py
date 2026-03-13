import os
import sys
from rembg import remove
from PIL import Image

def process():
    folder = "e:/Dopamine Website/public/images/faculty"
    images = [
        ("physics", "physics.jpg"),
        ("math", "math.png"),
        ("biology", "biology.png"),
        ("chemistry", "chemistry.jpg")
    ]
    
    for name, filename in images:
        path = os.path.join(folder, filename)
        if not os.path.exists(path):
            print(f"File not found: {path}")
            continue
            
        print(f"Processing {name}...")
        try:
            with open(path, "rb") as i:
                input_data = i.read()
                
            output_data = remove(input_data)
            
            out_path = os.path.join(folder, f"{name}_transparent.png")
            with open(out_path, "wb") as o:
                o.write(output_data)
                
            print(f"Saved {out_path}")
        except Exception as e:
            print(f"Error processing {name}: {e}")

if __name__ == "__main__":
    process()
