import re

def reduce_font_sizes(content):
    # Mapping of current to smaller
    mapping = {
        r'\btext-6xl\b': 'text-5xl',
        r'\btext-5xl\b': 'text-4xl',
        r'\btext-4xl\b': 'text-3xl',
        r'\btext-3xl\b': 'text-2xl',
        r'\btext-2xl\b': 'text-xl',
        r'\btext-xl\b': 'text-lg',
        r'\btext-lg\b': 'text-base',
        r'\btext-base\b': 'text-sm',
        r'\btext-sm\b': 'text-xs'
        # Leaving text-xs as is, otherwise it gets too small
    }
    
    # We have to be careful with md:text-5xl etc.
    # The regex \b matches word boundaries, so it handles md:text-5xl well.
    # Let's apply replacements in order of largest to smallest to avoid double replacement.
    # Actually if we just do a single pass with a regex OR it's safer.
    
    # regex to match any of the keys
    pattern = re.compile(r'\b(text-6xl|text-5xl|text-4xl|text-3xl|text-2xl|text-xl|text-lg|text-base|text-sm)\b')
    
    def replacer(match):
        val = match.group(1)
        map_dict = {
            'text-6xl': 'text-5xl',
            'text-5xl': 'text-4xl',
            'text-4xl': 'text-3xl',
            'text-3xl': 'text-2xl',
            'text-2xl': 'text-xl',
            'text-xl': 'text-lg',
            'text-lg': 'text-base',
            'text-base': 'text-sm',
            'text-sm': 'text-xs'
        }
        return map_dict[val]
        
    return pattern.sub(replacer, content)

with open('/home/rupesh/Public/D/index.html', 'r') as f:
    content = f.read()

new_content = reduce_font_sizes(content)

with open('/home/rupesh/Public/D/index.html', 'w') as f:
    f.write(new_content)

print("Font sizes reduced successfully in index.html.")
