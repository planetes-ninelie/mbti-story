import { onBeforeUnmount, onMounted, ref } from 'vue'
import type { CharacterId, Mood, SceneId } from '../types.ts'
import { narratorProfile, voiceProfiles } from '../data/sound.ts'
import { speechText, voiceKey } from '../text.ts'

const music = {
  palace: 'court',
  east: 'court',
  teahouse: 'road',
  road: 'road',
  archive: 'secret',
  armory: 'secret',
  brothel: 'secret',
  infirmary: 'garden',
  tribunal: 'court',
  lantern: 'secret',
  pavilion: 'road',
  coast: 'tide',
  border: 'tide',
  garden: 'garden',
  temple: 'garden',
} satisfies Record<SceneId, string>

export function useStoryAudio() {
  const musicAvailable = ref(typeof Audio === 'function')
  const voiceAvailable = ref(musicAvailable.value)
  const musicOn = ref(musicAvailable.value)
  const voiceOn = ref(voiceAvailable.value)
  let soundtrack: HTMLAudioElement | undefined
  let previousTrack: HTMLAudioElement | undefined
  let speech: HTMLAudioElement | undefined
  let fallback: SpeechSynthesisUtterance | undefined
  let fading: number | undefined
  let track = ''
  let desired = 'court'
  let active = false
  let unlocked = false
  const volume = () => (speech || fallback ? 0.1 : 0.27)

  function stopMusic() {
    window.clearInterval(fading)
    previousTrack?.pause()
    previousTrack = undefined
    soundtrack?.pause()
  }
  function syncMusic() {
    if (!unlocked || !active || !musicOn.value || document.hidden) {
      stopMusic()
      return
    }
    if (soundtrack && track === desired) {
      if (soundtrack.paused) {
        soundtrack.volume = volume()
        void soundtrack.play().catch(() => {})
      }
      return
    }
    window.clearInterval(fading)
    previousTrack?.pause()
    previousTrack = soundtrack
    const previousVolume = previousTrack?.volume ?? 0
    track = desired
    soundtrack = new Audio('media/music/' + track + '.wav')
    soundtrack.loop = true
    soundtrack.volume = 0
    void soundtrack.play().catch(() => {})
    const start = performance.now()
    fading = window.setInterval(() => {
      const fraction = Math.min(1, (performance.now() - start) / 450)
      if (soundtrack) soundtrack.volume = volume() * fraction
      if (previousTrack) previousTrack.volume = previousVolume * (1 - fraction)
      if (fraction === 1) {
        previousTrack?.pause()
        previousTrack = undefined
        window.clearInterval(fading)
      }
    }, 35)
  }
  function stopVoice() {
    if (fallback) {
      fallback.onend = fallback.onerror = null
      fallback = undefined
      window.speechSynthesis?.cancel()
    }
    if (speech) {
      speech.onended = null
      speech.onerror = null
      speech.pause()
      speech = undefined
    }
    if (soundtrack) soundtrack.volume = volume()
  }
  function speak(line: string, speaker: CharacterId | 'narrator', mood: Mood) {
    stopVoice()
    if (!line || !active || !unlocked || !voiceOn.value || document.hidden)
      return
    const clip = new Audio(
      'media/voice/' + voiceKey(speaker, mood, line) + '.mp3',
    )
    // Allow a little more space between phrases in the narrated passages.
    if (speaker === 'narrator') clip.playbackRate = 0.91
    speech = clip
    const finished = () => {
      if (speech === clip) stopVoice()
    }
    const useDeviceVoice = () => {
      if (speech !== clip) return
      finished()
      const synthesis = window.speechSynthesis
      if (!synthesis || !window.SpeechSynthesisUtterance) return
      const profile =
        speaker === 'narrator' ? narratorProfile : voiceProfiles[speaker]
      const chinese = synthesis
        .getVoices()
        .filter(
          (voice) => voice.localService && /^(zh|cmn)(-|$)/i.test(voice.lang),
        )
      const pattern =
        profile.gender === 'male'
          ? /男|\bmale\b|yunxi|yunjian|yunyang|kangkang/i
          : /女|female|xiao|tingting|meijia|sinji/i
      const local =
        chinese.find((voice) => pattern.test(voice.name)) ?? chinese[0]
      if (!local) return
      const message = new SpeechSynthesisUtterance(speechText(line))
      fallback = message
      message.voice = local
      message.lang = local.lang
      message.rate = profile.rate
      message.pitch = profile.pitch
      if (soundtrack) soundtrack.volume = volume()
      message.onend = message.onerror = () => {
        if (fallback === message) {
          fallback = undefined
          if (soundtrack) soundtrack.volume = volume()
        }
      }
      synthesis.speak(message)
    }
    clip.onended = finished
    clip.onerror = useDeviceVoice
    if (soundtrack) soundtrack.volume = volume()
    void clip.play().catch(useDeviceVoice)
  }
  function unlock() {
    unlocked = true
    syncMusic()
  }
  function setContext(scene: SceneId | undefined, ending: boolean, mood: Mood) {
    desired = ending
      ? 'farewell'
      : mood === 'angry'
        ? 'tide'
        : music[scene ?? 'palace']
    syncMusic()
  }
  function setActive(value: boolean) {
    active = value
    if (!value) stopVoice()
    syncMusic()
  }
  function toggleMusic() {
    musicOn.value = !musicOn.value
    unlock()
  }
  function toggleVoice() {
    voiceOn.value = !voiceOn.value
    unlock()
    if (!voiceOn.value) stopVoice()
  }
  function visibility() {
    if (document.hidden) stopVoice()
    syncMusic()
  }
  onMounted(() => document.addEventListener('visibilitychange', visibility))
  onBeforeUnmount(() => {
    document.removeEventListener('visibilitychange', visibility)
    stopVoice()
    stopMusic()
  })
  return {
    musicAvailable,
    voiceAvailable,
    musicOn,
    voiceOn,
    unlock,
    setContext,
    setActive,
    toggleMusic,
    toggleVoice,
    speak,
    stopVoice,
  }
}
