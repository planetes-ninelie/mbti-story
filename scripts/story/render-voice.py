"""Render the local voice library with Qwen3-TTS VoiceDesign, MLX Audio and lameenc."""
import argparse
import json
from pathlib import Path
import subprocess
import numpy as np
import lameenc
import mlx.core as mx
from mlx_audio.tts.utils import load_model

cast = {
    "narrator": "成年女旁白，温润沉静的中低音，讲述亲历往事，断句自然清晰",
    "vessel": "年轻女子，清冷知性，带一点漫不经心的笑意",
    "banner": "年轻男子，中低音，冷静沉着，咬字克制精准",
    "sovereign": "年轻女子，英气威严，声线坚定，语速利落",
    "wanderer": "年轻男子，清亮跳脱，像带着笑与旧友说话",
    "oracle": "年轻男子，温雅低沉，气息平稳，沉吟有余韵",
    "butterfly": "年轻女子，柔和细腻，声音轻，话里有坚定",
    "swordsman": "年轻男子，爽朗正直，声线明亮，语气诚恳",
    "rainbow": "年轻女子，活泼明快，音调有跳跃感",
    "minister": "年轻男子，严谨敦厚，重音分明，节奏平稳",
    "healer": "年轻女子，温柔体贴，中音圆润，语速从容",
    "admiral": "年轻女子，低音坚实，谈判时干脆果断",
    "umbrella": "年轻男子，文雅亲切，带着温和的笑意",
    "smith": "年轻男子，声音低哑寡言，短促沉着",
    "painter": "年轻女子，稍低的中性嗓音，沉静含蓄",
    "prince": "年轻男子，锋利自信，声音明亮有力量",
    "drummer": "年轻女子，成熟明艳，嗓音圆润灵动有笑意",
}
moods = {"calm":"自然平静","cold":"冷静疏离","angry":"压着怒气","sad":"黯然难过","smile":"含笑","soft":"温柔诚恳","plead":"恳切请求"}
parser = argparse.ArgumentParser()
parser.add_argument("model", help="Local Qwen3-TTS-12Hz-1.7B-VoiceDesign model")
parser.add_argument("--batch", type=int, default=8)
args = parser.parse_args()
out = Path('public/media/voice')
out.mkdir(exist_ok=True, parents=True)
lines = json.loads(subprocess.check_output(['node', 'scripts/story/voice-lines.mjs']))
pending = [line for line in lines if not (out / (line['key']+'.mp3')).is_file()]
print(f'{len(pending)} of {len(lines)} clips pending',flush=True)
if pending:
    model = load_model(args.model)
    mx.random.seed(2601)
    # Keep similar utterance lengths together to minimize batch padding.
    pending.sort(key=lambda line:(line['speaker']=='narrator',len(line['text'])))
    for index in range(0,len(pending),args.batch):
        batch = pending[index:index+args.batch]
        instructions = ['使用标准普通话，'+cast[line['speaker']]+'，语气'+moods[line['mood']]+'。' for line in batch]
        for result in model.batch_generate(texts=[line['text'] for line in batch],instructs=instructions,
                lang_code='Chinese', temperature=.65,max_tokens= min(1500,80+max(len(line['text']) for line in batch)*9)):
            line=batch[result.sequence_idx]
            pcm=(np.clip(np.asarray(result.audio).flatten(),-1,1)*32767).astype('<i2')
            encoder=lameenc.Encoder()
            encoder.set_in_sample_rate(result.sample_rate)
            encoder.set_channels(1)
            encoder.set_bit_rate(64)
            encoder.set_quality(2)
            temp=out/(line['key']+'.part')
            temp.write_bytes(encoder.encode(pcm.tobytes())+encoder.flush())
            temp.replace(out/(line['key']+'.mp3'))
        print(f'{index+len(batch)}/{len(pending)}',flush=True)
