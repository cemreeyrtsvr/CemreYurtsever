"""Öne çıkan projedeki örnek cümleleri Emel Neural sesiyle seslendirir.

Her cümle için public/audio/ altına bir mp3 yazar; her kelimenin başlangıç ve
bitiş zamanını da public/audio/zamanlama.json dosyasına koyar. Site bu dosyayı
bulursa "Sesli dinle" düğmesini gösterir ve okunan kelimeyi işaretler.

Kullanım (proje klasöründe):
    pip install edge-tts
    python scripts/ses-uret.py

Cümleleri değiştirirsen src/content.js içindeki ASSISTANT_SENTENCES ile aynı tut.
"""

import asyncio
import json
from pathlib import Path

import edge_tts

VOICE = "tr-TR-EmelNeural"  # sesli asistanın kullandığı ses
SENTENCES = [
    "Dikkat! Önünüzde bir bisiklet var.",
    "Sağ tarafınızda bir kapı var.",
    "Solunuzdaki kişi önünüze geçti.",
]

OUT = Path(__file__).resolve().parent.parent / "public" / "audio"


async def speak(index: int, text: str) -> dict:
    communicate = edge_tts.Communicate(text, VOICE, boundary="WordBoundary")
    words = []
    audio_name = f"cumle-{index + 1}.mp3"

    with open(OUT / audio_name, "wb") as audio:
        async for chunk in communicate.stream():
            if chunk["type"] == "audio":
                audio.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                # edge-tts zamanları 100 nanosaniye birimiyle verir
                start = chunk["offset"] / 10_000_000
                end = (chunk["offset"] + chunk["duration"]) / 10_000_000
                words.append({"text": chunk["text"], "start": round(start, 3), "end": round(end, 3)})

    return {"text": text, "audio": f"/audio/{audio_name}", "words": words}


async def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    data = [await speak(i, text) for i, text in enumerate(SENTENCES)]
    (OUT / "zamanlama.json").write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    for item in data:
        print(f"{item['audio']}: {len(item['words'])} kelime")
    print(f"Tamam: {OUT}")


if __name__ == "__main__":
    asyncio.run(main())
