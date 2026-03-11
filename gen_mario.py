matrix_idle = [
    "....RRRRR.......",
    "...RRRRRRRRR....",
    "...BBBSSKS......",
    "..BSBSSSKSSS....",
    "..BSBBSSSKSSS...",
    "..BBSSSSKKKK....",
    "....SSSSSSS.....",
    "..RRRORRORRR....",
    ".RRRRROOOORRRR..",
    ".WWROOYOOYORWW..",
    "..WROOOOOOOORW..",
    "...OOOOOOOOOO...",
    "...OOO....OOO...",
    "..BBB......BBB..",
    ".BBBB......BBBB."
]

matrix_run = [
    "....RRRRR.......",
    "...RRRRRRRRR....",
    "...BBBSSKS......",
    "..BSBSSSKSSS....",
    "..BSBBSSSKSSS...",
    "..BBSSSSKKKK....",
    "....SSSSSSS.....",
    "..RRRORRORRR....",
    ".RRRRROOOORRRR..",
    ".WWROOYOOYORWW..",
    "..WROOOOOOOORW..",
    "...OOOOOOOOOO...",
    "....OOO..OOO....",
    "...BBB....BBB...",
    "......BBBB......"
]

matrix_jump = [
    "....RRRRR.......",
    "...RRRRRRRRR....",
    "...BBBSSKS......",
    "..BSBSSSKSSS....",
    "..BSBBSSSKSSS...",
    "..BBSSSSKKKK....",
    "....SSSSSSS.....",
    "....RORRR.......",
    "...RRRORRRR.....",
    "..RRRROOOORR....",
    "..WROOYOOYORW...",
    "...ROOOOOOOOR...",
    "...OOOOOOOOOO...",
    "......OO..OOO...",
    ".......BBB..BBB.",
    "......BBBB..BBBB"
]

colors = {
    'R': '#e52521',
    'B': '#732c0d',
    'S': '#ffcc99',
    'K': '#000000',
    'O': '#0058f8',
    'Y': '#ffcc00',
    'W': '#ffffff',
    '.': None
}

def generate_box_shadow(matrix, pixel_size=4):
    shadows = []
    for r, row in enumerate(matrix):
        for c, char in enumerate(row):
            if char in colors and colors[char]:
                color = colors[char]
                x = (c) * pixel_size
                y = (r) * pixel_size
                shadows.append(f"        {x}px {y}px 0 0 {color}")
    return ",\n".join(shadows)

print("/* Mario Idle Sprite */")
print(f"box-shadow:\n{generate_box_shadow(matrix_idle)};")

print("\n/* Mario Run Sprite */")
print(f"box-shadow:\n{generate_box_shadow(matrix_run)};")

print("\n/* Mario Jump Sprite */")
print(f"box-shadow:\n{generate_box_shadow(matrix_jump)};")
