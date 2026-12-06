import { useState } from 'react'
import { GlassBadge, GlassButton, GlassCard, GlassTabs } from './components/liquid-glass'

const REPO = 'https://github.com/sniff-yt/Windows'
const B = import.meta.env.BASE_URL

const FEATURES = [
  ['🏠', 'A home that’s actually useful', 'Saved servers with one-tap Join, Mojang’s latest news and patch notes, and mod update hints, all on the first screen.'],
  ['⚡', 'Performance presets', 'Battery, Balanced and Shaders presets tune resolution scale and RAM for your GPU, with a shader cache and ANGLE picker for fine control.'],
  ['🎮', 'Nova Phone controls', 'An analog stick with push-to-sprint, thumb-reach buttons and zero added input delay. Every key fires on touch-down.'],
  ['🧩', 'One-tap Modrinth installs', 'Sodium, Iris and popular shader packs, checked against Modrinth’s SHA-512. Iris pulls in exactly the Sodium it requires.'],
  ['🎵', 'Music from your phone', 'Plays your own songs in a media service, so they keep going while Minecraft runs. Pause and skip from the notification.'],
  ['🎨', 'Dark teal, glass-smooth UI', 'Space Grotesk and Inter on grainy teal art, tuned for contrast. Upstream screens pick up the same theme.'],
] as const

const PRESETS = {
  battery: ['Battery', 'Lowest resolution scale for your GPU tier and a smaller shader cache. Longest play time, coolest phone.'],
  balanced: ['Balanced', 'The default. A resolution scale and RAM amount picked from your GPU tier and device memory.'],
  shaders: ['Shaders', 'Raises RAM and the shader cache for shader packs like Iris with Complementary Reimagined.'],
} as const
type Preset = keyof typeof PRESETS

const STEPS = [
  ['Fork or clone the repo', 'It holds the patches, tools and the GitHub Actions workflow.'],
  ['Add your own keys', 'Set OAUTH_CLIENT_ID (your Azure app) and optionally CURSEFORGE_API_KEY as Actions secrets.'],
  ['Run the workflow', 'NovaLauncher Android APK clones Zalith Launcher 2, applies the patches and builds an arm64 APK.'],
  ['Install and play', 'Download the APK artifact, install it next to the original launcher and sign in with Microsoft.'],
] as const

export function App() {
  const [preset, setPreset] = useState<Preset>('balanced')
  return (
    <>
      <div className="bg-art" />
      <header className="wrap flex items-center justify-between py-5">
        <a href="#top" className="flex items-center gap-2.5 font-display text-xl font-bold">
          <img src={`${B}assets/nova_logo.png`} alt="" width={32} height={32} className="rounded-lg" />
          Nova
        </a>
        <nav className="flex items-center gap-2 text-sm">
          <a href="#features" className="hidden px-3 py-2 text-[var(--text2)] hover:text-white sm:block">Features</a>
          <a href="#performance" className="hidden px-3 py-2 text-[var(--text2)] hover:text-white sm:block">Performance</a>
          <a href="#build" className="hidden px-3 py-2 text-[var(--text2)] hover:text-white sm:block">Build</a>
          <GlassButton size="sm" asChild><a href={REPO} target="_blank" rel="noreferrer">GitHub</a></GlassButton>
        </nav>
      </header>

      <main id="top">
        <section className="wrap flex flex-col items-center pt-16 pb-24 text-center sm:py-28">
          <GlassBadge dotColor="#a66bff">Android</GlassBadge>
          <img src={`${B}assets/nova_wordmark.png`} alt="NOVA" className="mt-8 w-[min(80%,460px)]" />
          <h1 className="mt-8 text-4xl font-bold leading-[1.05] sm:text-6xl">
            Everything you need <br /><span className="grad">to play.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-[var(--text2)]">
            NovaLauncher is a fast, polished Minecraft Java launcher for your phone, built on Zalith Launcher 2 with a new home screen, touch controls and one-tap performance tuning.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <GlassButton size="lg" material="tinted" className="bg-indigo-500 text-white" asChild>
              <a href={`${REPO}/actions`} target="_blank" rel="noreferrer">Get the APK</a>
            </GlassButton>
            <GlassButton size="lg" asChild><a href="#build">Build it yourself</a></GlassButton>
          </div>
        </section>

        <section id="features" className="wrap py-16">
          <h2 className="text-3xl font-bold sm:text-4xl">Built for phones, <span className="grad">not ported to them.</span></h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(([icon, title, text]) => (
              <GlassCard key={title} className="rounded-3xl">
                <div className="p-6">
                  <div className="text-3xl">{icon}</div>
                  <h3 className="mt-3 text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[var(--text2)]">{text}</p>
                </div>
              </GlassCard>
            ))}
          </div>
        </section>

        <section id="performance" className="wrap py-16">
          <h2 className="text-3xl font-bold sm:text-4xl">Pick a preset. <span className="grad">Keep playing.</span></h2>
          <p className="mt-3 max-w-xl text-[var(--text2)]">Nova detects your GPU (Adreno, Mali or other) and tunes the settings for it. Change any value later and it simply shows as Custom.</p>
          <div className="mt-8">
            <GlassTabs
              name="Performance preset"
              aria-label="Performance preset"
              value={preset}
              onValueChange={setPreset}
              options={(Object.keys(PRESETS) as Preset[]).map((k) => ({ value: k, label: PRESETS[k][0] }))}
            />
          </div>
          <GlassCard className="mt-6 max-w-xl rounded-3xl">
            <p className="p-6 text-[17px] leading-relaxed">{PRESETS[preset][1]}</p>
          </GlassCard>
        </section>

        <section id="build" className="wrap py-16">
          <h2 className="text-3xl font-bold sm:text-4xl">Build it in <span className="grad">four steps.</span></h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {STEPS.map(([title, text], i) => (
              <GlassCard key={title} className="rounded-3xl">
                <div className="flex gap-4 p-6">
                  <span className="font-display text-4xl font-bold grad">{i + 1}</span>
                  <div>
                    <h3 className="text-lg font-semibold">{title}</h3>
                    <p className="mt-1 text-[15px] text-[var(--text2)]">{text}</p>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <GlassButton asChild><a href={`${REPO}/blob/main/CHANGES.md`} target="_blank" rel="noreferrer">Read the changelog</a></GlassButton>
            <GlassButton asChild><a href={REPO} target="_blank" rel="noreferrer">View source</a></GlassButton>
          </div>
        </section>
      </main>

      <footer className="wrap border-t border-white/10 py-10 text-sm text-[var(--text2)]">
        <p>NovaLauncher is an unofficial project built on <a className="underline" href="https://github.com/ZalithLauncher/ZalithLauncher2">Zalith Launcher 2</a> and licensed GPL-3.0. UI by <a className="underline" href="https://github.com/bilalgursen/liquid-glass">Liquid Glass UI</a> (MIT).</p>
        <p className="mt-2">Not affiliated with Mojang or Microsoft. Minecraft is a trademark of Mojang Synergies AB. You need to own the game to play.</p>
      </footer>
    </>
  )
}
