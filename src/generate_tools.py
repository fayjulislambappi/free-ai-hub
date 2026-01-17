# generate_tools.py
import json
import random
from datetime import datetime

categories = [
    "Writing & Content", "Image Generation", "Video & Audio", "Code & Development",
    "Design & Creativity", "Marketing & SEO", "Education & Learning", "Productivity & Business",
    "Voice & Music", "Chatbots & Assistants", "Research & Analytics", "Data Science",
    "Gaming & Entertainment", "Health & Wellness", "Legal & Compliance", "Finance & Trading",
    "Social Media", "E-commerce", "3D & Animation", "Personal AI", "Accessibility",
    "Developer Tools", "APIs & Platforms", "Prompt Engineering", "No-Code Tools"
]

subcategories = {
    "Writing & Content": ["Copywriting", "Grammar Check", "Content Creation", "Paraphrasing", 
                         "Summarization", "Translation", "Blogging", "Script Writing", 
                         "Academic Writing", "Email Writing", "Social Media Content"],
    "Image Generation": ["AI Art", "Photo Editing", "Image Enhancement", "Background Removal",
                        "Avatar Creation", "Logo Design", "Image Upscaling", "Style Transfer",
                        "Sketch to Image", "Text to Image"],
    "Video & Audio": ["Video Editing", "Audio Editing", "Music Generation", "Podcast Tools",
                     "Voice Synthesis", "Lip Sync", "Video Generation", "Sound Effects",
                     "Video Upscaling", "Audio Separation"],
    "Code & Development": ["Code Generation", "Code Review", "Bug Detection", "Auto-completion",
                          "Documentation", "Testing", "DevOps", "Web Development",
                          "Mobile Development", "API Generation"],
    # ... add more subcategories for each category
}

real_tools = [
    {"name": "ChatGPT", "category": "Chatbots & Assistants", "popularity": 10},
    {"name": "Midjourney", "category": "Image Generation", "popularity": 9},
    {"name": "GitHub Copilot", "category": "Code & Development", "popularity": 9},
    # ... add 500+ real tool names
]

def generate_tool(id):
    tool = random.choice(real_tools)
    category = tool["category"]
    subcategory_list = subcategories.get(category, ["General"])
    
    return {
        "id": id,
        "name": tool["name"],
        "description": generate_description(category),
        "category": category,
        "subcategory": random.choice(subcategory_list),
        "url": f"https://{tool['name'].lower().replace(' ', '')}.com",
        "featured": random.random() < 0.1,
        "free": random.random() < 0.7,
        "popularity": tool["popularity"],
        "tags": generate_tags(category),
        "updated": datetime.now().isoformat()
    }

def generate_description(category):
    descriptions = {
        "Writing & Content": "AI-powered tool for creating high-quality content",
        "Image Generation": "Generate stunning images with artificial intelligence",
        "Video & Audio": "Professional video and audio editing with AI assistance",
        # ... add more
    }
    return descriptions.get(category, "Advanced AI tool for enhanced productivity")

def generate_tags(category):
    tags_map = {
        "Writing & Content": ["writing", "content", "seo", "blogging"],
        "Image Generation": ["art", "design", "images", "creativity"],
        # ... add more
    }
    return tags_map.get(category, ["ai", "productivity"])

# Generate 500 tools
tools = [generate_tool(i) for i in range(1, 501)]

# Save to JSON
with open('tools_data.json', 'w') as f:
    json.dump(tools, f, indent=2)

print(f"Generated {len(tools)} AI tools")