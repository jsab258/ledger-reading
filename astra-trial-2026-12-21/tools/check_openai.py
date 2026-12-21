#!/usr/bin/env python3
"""Prints 'openai ok' if api.openai.com answers with the key the environment attaches; never reads or prints a key."""
import urllib.request, urllib.error
try:
    with urllib.request.urlopen('https://api.openai.com/v1/models', timeout=30) as r:
        print('openai ok' if r.status == 200 else f'openai status {r.status}')
except urllib.error.HTTPError as e:
    print(f'openai refused: HTTP {e.code} (401 means the key is not attached in this environment)')
