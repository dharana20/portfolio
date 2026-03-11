import re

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

idle_css = generate_box_shadow(matrix_idle)
run_css = generate_box_shadow(matrix_run)
jump_css = generate_box_shadow(matrix_jump)

css_template = f"""/* Player Sprite (Mario) Placeholder CSS shapes */
#mario {{
    position: absolute;
    bottom: 40px;
    left: 100px;
    width: 4px;
    height: 4px;
    z-index: 100;
    transition: bottom 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    background: transparent;
}}

.mario-idle {{
    box-shadow:
{idle_css};
}}

.mario-run {{
    box-shadow:
{run_css};
    animation: walk 0.2s infinite alternate;
}}

@keyframes walk {{
    0% {{ transform: scaleY(1) translateY(0); }}
    100% {{ transform: scaleY(0.95) translateY(2px); }}
}}

.mario-jump {{
    bottom: 180px !important;
    box-shadow:
{jump_css} !important;
}}"""

# Read style.css
with open('style.css', 'r', encoding='utf-8') as f:
    content = f.read()

# Pattern to find the section to replace
pattern = re.compile(
    r'/\* Player Sprite \(Mario\) Placeholder CSS shapes \*/\n#mario \{.*?(?=\n/\* Blink Animation for Action text \*/)', 
    re.DOTALL
)

if pattern.search(content):
    new_content = pattern.sub(css_template + "\n\n", content)
    with open('style.css', 'w', encoding='utf-8') as f:
        f.write(new_content)
    print("Successfully replaced mario CSS!")
else:
    print("Could not find Target section in style.css")
