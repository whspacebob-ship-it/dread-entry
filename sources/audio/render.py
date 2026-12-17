"""Rebuild the twelve shipped Dread Entry tracks from the original scores."""
import argparse
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
import json
from pathlib import Path
import shutil
import subprocess
import sys
from tempfile import TemporaryDirectory
from urllib.parse import quote
from urllib.request import urlopen

SOURCE = Path(__file__).resolve().parent
SAMPLE_REVISION = "440300901dfe9275fd84e0b7763af1f8443ae62e"
SAMPLE_URL = f"https://raw.githubusercontent.com/sgossner/VSCO-2-CE/{SAMPLE_REVISION}/"


def fetch_sample(sample, directory):
    path = sample["path"]
    with urlopen(SAMPLE_URL + quote(path), timeout=60) as response:
        audio = response.read()
    if sha256(audio).hexdigest() != sample["sha256"]:
        raise ValueError(f"Unexpected contents for {path}")
    (directory / Path(path).name).write_bytes(audio)


def render(output):
    if output.exists():
        raise FileExistsError(f"Choose a new output directory: {output}")
    samples = json.loads((SOURCE / "samples.json").read_text(encoding="utf-8"))
    with TemporaryDirectory(prefix="dread-entry-audio-") as temporary:
        work = Path(temporary)
        (work / "sounds").mkdir()
        with ThreadPoolExecutor(max_workers=6) as pool:
            list(pool.map(lambda sample: fetch_sample(sample, work), samples))
        for script in ("synthesize.py", "orchestrate.py", "dive.py"):
            subprocess.run([sys.executable, str(SOURCE / script)], cwd=work, check=True)
        shutil.copytree(work / "sounds", output)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path, help="New directory for the rendered WAV files")
    render(parser.parse_args().output.resolve())
