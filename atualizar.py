"""Busca data de lançamento, Metacritic e preço (R$) na Steam e grava steam.js."""
import json, re, time, urllib.request
from datetime import datetime

ids = re.findall(r"\bid:\s*(\d+)", open("games.js", encoding="utf-8").read())
texto = open("steam.js", encoding="utf-8").read()
dados = json.loads(texto[texto.index("{"):texto.rindex("}") + 1])

def data(s):
    for formato in ("%d %b, %Y", "%b %d, %Y"):
        try:
            return datetime.strptime(s, formato).date().isoformat()
        except ValueError:
            pass

for i in ids:
    url = f"https://store.steampowered.com/api/appdetails?appids={i}&cc=br&l=english"
    try:
        with urllib.request.urlopen(url, timeout=20) as r:
            jogo = json.load(r)[i]["data"]
        preco = jogo.get("price_overview", {}).get("final")
        novo = {
            "lancamento": data(jogo.get("release_date", {}).get("date", "")),
            "metacritic": jogo.get("metacritic", {}).get("score"),
            "preco": 0 if jogo.get("is_free") else preco / 100 if preco is not None else None,
        }
        dados[i] = {k: v for k, v in novo.items() if v is not None}
        print("ok", i)
    except Exception as erro:  # mantém o valor anterior
        print("falhou", i, erro)
    time.sleep(1.5)

open("steam.js", "w", encoding="utf-8").write(f"const STEAM = {json.dumps(dados, indent=1)};\n")
