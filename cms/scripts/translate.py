"""Offline Chinese to English draft translation. Model and Python packages stay outside the app."""
import hashlib
import json
import re
import sys
import tempfile
import zipfile
from pathlib import Path

import ctranslate2
import sentencepiece

model = Path(sys.argv[1])
if hashlib.sha256(model.read_bytes()).hexdigest() != '62e7af5a3a48b530e47b7b3e5c78c2de79073ecd815750d2bf3ab35b4a67da2d':
    raise ValueError('Expected Argos translate-zh_en-1_9.argosmodel')
texts = json.load(sys.stdin)
parts = [re.split(r'(?<=[。？！；])|\n+', text) for text in texts]
with tempfile.TemporaryDirectory() as tmp, zipfile.ZipFile(model) as archive:
    base = Path(tmp) / 'translate-zh_en-1_9'
    for path in ['sentencepiece.model', 'model/config.json', 'model/model.bin', 'model/shared_vocabulary.json']:
        archive.extract('translate-zh_en-1_9/' + path, tmp)
    tokenizer = sentencepiece.SentencePieceProcessor(model_file=str(base / 'sentencepiece.model'))
    translator = ctranslate2.Translator(str(base / 'model'), device='cpu', compute_type='int8', intra_threads=4)
    source = sorted({s for group in parts for s in group if re.search('[一-鿿]', s)}, key=len)
    translations = {}
    for start in range(0, len(source), 32):
        batch = source[start:start+32]
        outputs = translator.translate_batch(tokenizer.encode(batch, out_type=str), beam_size=2, max_decoding_length=400)
        for text, output in zip(batch, outputs):
            translations[text] = ''.join(output.hypotheses[0]).replace('▁', ' ').strip() or text
    json.dump([' '.join(translations.get(s, s) for s in group).strip() for group in parts], sys.stdout)
