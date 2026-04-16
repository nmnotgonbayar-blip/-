import urllib.request
import urllib.parse
import re
import json

def get_image(query):
    try:
        url = 'https://html.duckduckgo.com/html/?q=' + urllib.parse.quote(query + ' high quality photoshoot wallpaper')
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'})
        html = urllib.request.urlopen(req).read().decode('utf-8')
        links = re.findall(r'vqd=\"([^\"]+)\"', html)
        if not links: return "No VQD"
        vqd = links[0]
        
        search_url = 'https://duckduckgo.com/i.js?q=' + urllib.parse.quote(query + ' high quality photoshoot wallpaper') + '&o=json&vqd=' + vqd
        req2 = urllib.request.Request(search_url, headers={'User-Agent': 'Mozilla/5.0'})
        res = json.loads(urllib.request.urlopen(req2).read().decode('utf-8'))
        
        # return DuckDuckGo proxy URL so we avoid CORS/hotlink protection
        params = urllib.parse.urlencode({'u': res['results'][0]['image']})
        return 'https://external-content.duckduckgo.com/iu/?' + params
    except Exception as e:
        return "Error: " + str(e)

people = ["Song Hye Kyo", "Lee Min Ho", "Park Seo Joon", "Cha Eun Woo", "NewJeans singer", "Lee Ji Eun IU", "G-Dragon BigBang", "Jungkook BTS", "BTS kpop group", "Blackpink kpop group"]
for p in people:
    print(f"{p}|{get_image(p)}")
