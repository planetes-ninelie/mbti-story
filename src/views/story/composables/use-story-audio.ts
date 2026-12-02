import { onBeforeUnmount, onMounted, ref } from 'vue'
import { musicProfiles } from '../data/sound.ts'
import type { MusicProfile, SceneId, VoiceProfile } from '../types.ts'
import { speechText } from '../text.ts'

const voiceNames = {
  male: /男|\bmale\b|yunxi|yunjian|yunyang|kangkang|yunfeng|yunye|yunlin|yuncheng|yunzhou|yunhao|yunshan/i,
  female:
    /女|female|xiao|yunxia|yunna|yunqin|yunwan|yunwen|xuanxuan|ruirui|mengmeng|shuang|yuyao|yuan/i,
}

export function useStoryAudio() {
  const musicAvailable = ref<boolean>(typeof window.AudioContext === 'function')
  const synthesis = window.speechSynthesis
  const voiceAvailable = ref<boolean>(
    Boolean(synthesis && window.SpeechSynthesisUtterance),
  )
  const musicOn = ref<boolean>(musicAvailable.value)
  const voiceOn = ref<boolean>(voiceAvailable.value)
  let context: AudioContext | undefined
  let master: GainNode | undefined
  let padGain: GainNode | undefined
  let pads: OscillatorNode[] = []
  const notes = new Set<OscillatorNode>()
  let timer: number | undefined
  let active = false
  let unlocked = false
  let disposed = false
  let profile: MusicProfile = musicProfiles.palace
  let utterance: SpeechSynthesisUtterance | undefined

  function stopMusic() {
    window.clearTimeout(timer)
    timer = undefined
    for (const node of [...pads, ...notes]) {
      node.stop()
      node.disconnect()
    }
    notes.clear()
    pads = []
    padGain?.disconnect()
    padGain = undefined
  }

  function pluck() {
    if (!context || !master || !pads.length) return
    const oscillator = context.createOscillator()
    const envelope = context.createGain()
    const now = context.currentTime
    oscillator.type = profile.wave
    oscillator.frequency.value =
      profile.scale[Math.floor(Math.random() * profile.scale.length)]
    envelope.gain.setValueAtTime(0.0001, now)
    envelope.gain.linearRampToValueAtTime(profile.melody, now + 0.02)
    envelope.gain.exponentialRampToValueAtTime(0.0001, now + 1.4)
    oscillator.connect(envelope).connect(master)
    notes.add(oscillator)
    oscillator.onended = () => {
      notes.delete(oscillator)
      oscillator.disconnect()
      envelope.disconnect()
    }
    oscillator.start()
    oscillator.stop(now + 1.5)
    timer = window.setTimeout(
      pluck,
      profile.tempo * (0.7 + Math.random() * 0.8),
    )
  }

  function syncMusic() {
    if (disposed || !active || !musicOn.value || document.hidden) {
      stopMusic()
      if (context?.state === 'running') void context.suspend().catch(() => {})
      return
    }
    if (!context || !master) return
    const current = context
    void current
      .resume()
      .then(() => {
        if (
          disposed ||
          !active ||
          !musicOn.value ||
          document.hidden ||
          pads.length ||
          !master
        )
          return
        const gain = current.createGain()
        padGain = gain
        gain.gain.value = profile.padGain
        gain.connect(master)
        pads = [1, 1.5].map((multiplier) => {
          const oscillator = current.createOscillator()
          oscillator.frequency.value = profile.pad * multiplier
          oscillator.connect(gain)
          oscillator.start()
          return oscillator
        })
        pluck()
      })
      .catch(() => {
        if (!disposed) musicOn.value = false
      })
  }

  function unlock() {
    unlocked = true
    if (!context && musicOn.value && musicAvailable.value) {
      try {
        context = new AudioContext()
        master = context.createGain()
        master.gain.value = 0.55
        master.connect(context.destination)
      } catch {
        musicAvailable.value = false
        musicOn.value = false
      }
    }
    syncMusic()
  }

  function setScene(scene?: SceneId) {
    profile = musicProfiles[scene ?? 'palace']
    if (padGain && context && pads.length) {
      const now = context.currentTime
      padGain.gain.setTargetAtTime(profile.padGain, now, 0.1)
      pads.forEach((oscillator, index) =>
        oscillator.frequency.setTargetAtTime(
          profile.pad * (index ? 1.5 : 1),
          now,
          0.1,
        ),
      )
    }
  }

  function stopVoice() {
    if (utterance) synthesis?.cancel()
    utterance = undefined
  }
  function speak(line: string, profile: VoiceProfile) {
    stopVoice()
    const text = speechText(line)
    if (!unlocked || !active || !voiceOn.value || document.hidden || !text)
      return
    const message = new SpeechSynthesisUtterance(text)
    const voices = synthesis
      .getVoices()
      .filter((voice) => /^(zh|cmn|yue)(-|$)/i.test(voice.lang))
    const voice =
      voices.find((voice) => voiceNames[profile.gender].test(voice.name)) ??
      voices[0]
    if (voice) message.voice = voice
    message.lang = voice?.lang ?? 'zh-CN'
    message.rate = profile.rate
    message.pitch = profile.pitch
    message.onend = message.onerror = () => {
      if (utterance === message) utterance = undefined
    }
    utterance = message
    synthesis.speak(message)
  }

  function toggleMusic() {
    musicOn.value = !musicOn.value
    if (musicOn.value) unlock()
    else syncMusic()
  }
  function toggleVoice() {
    voiceOn.value = !voiceOn.value
    if (!voiceOn.value) stopVoice()
  }
  function setActive(value: boolean) {
    active = value
    syncMusic()
    if (!value) stopVoice()
  }
  function visibility() {
    if (document.hidden) stopVoice()
    syncMusic()
  }
  onMounted(() => document.addEventListener('visibilitychange', visibility))
  onBeforeUnmount(() => {
    disposed = true
    document.removeEventListener('visibilitychange', visibility)
    stopVoice()
    stopMusic()
    if (context) void context.close().catch(() => {})
  })
  return {
    musicAvailable,
    voiceAvailable,
    musicOn,
    voiceOn,
    unlock,
    setScene,
    setActive,
    toggleMusic,
    toggleVoice,
    speak,
    stopVoice,
  }
}
