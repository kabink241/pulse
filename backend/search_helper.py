# backend/search_helper.py
import httpx
from bs4 import BeautifulSoup
import re

def clean_query_for_search(query: str) -> str:
    query_upper = query.upper().strip()
    if query_upper == "SCAN" or "SCAN" in query_upper:
        return "Indian stock market news today livemint economictimes"
    if query_upper.startswith("DEEP "):
        subject = query[5:].strip()
        return f"{subject} stock news India livemint economictimes"
    if query_upper.startswith("ALERT "):
        subject = query[6:].strip()
        return f"{subject} regulation risk alert news India livemint"
    if query_upper.startswith("PATTERN "):
        subject = query[8:].strip()
        return f"{subject} historical pattern India stock market"
    if query_upper.startswith("COMPARE "):
        subject = query[8:].strip()
        return f"{subject} stock comparison results news India"
    if query_upper == "MACRO" or "MACRO" in query_upper:
        return "India macro economic indicators FII FPI flows RBI crude oil INR USD"
    # Fallback to query itself
    return f"{query} news India"

def search_ddg_snippets(query: str, max_results: int = 6) -> list:
    url = "https://html.duckduckgo.com/html/"
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/95.0.4472.124 Safari/537.36"
    }
    params = {"q": query}
    try:
        response = httpx.get(url, params=params, headers=headers, timeout=10)
        if response.status_code != 200:
            return []
        
        soup = BeautifulSoup(response.text, "html.parser")
        results = []
        for r in soup.find_all("div", class_="result")[:max_results]:
            snippet_elem = r.find("a", class_="result__snippet")
            snippet = snippet_elem.text.strip() if snippet_elem else ""
            
            link_elem = r.find("a", class_="result__url")
            title = link_elem.text.strip() if link_elem else "No Title"
            url_href = link_elem["href"] if link_elem else ""
            
            if snippet and title:
                results.append({
                    "title": title,
                    "url": url_href,
                    "snippet": snippet
                })
        return results
    except Exception as e:
        print("Error during DDG search:", str(e))
        return []

def get_signal_context(query: str) -> str:
    cleaned_q = clean_query_for_search(query)
    results = search_ddg_snippets(cleaned_q)
    
    if not results:
        # Fallback to general generic news searches
        results = search_ddg_snippets("Nifty Nifty50 news livemint")
        
    xml_output = ["<REAL_TIME_MEDIA_SIGNALS query=\"" + cleaned_q + "\">"]
    for i, r in enumerate(results):
        xml_output.append(f"  <record index=\"{i+1}\">")
        xml_output.append(f"    <source>{r['title']}</source>")
        xml_output.append(f"    <url>{r['url']}</url>")
        xml_output.append(f"    <snippet>{r['snippet']}</snippet>")
        xml_output.append("  </record>")
    xml_output.append("</REAL_TIME_MEDIA_SIGNALS>")
    
    return "\n".join(xml_output)
