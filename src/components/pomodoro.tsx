'use client'

export default function Pomodoro() {
  return (
    <div className="w-full h-[60vh] rounded-lg overflow-hidden">
      <iframe
        src="https://app.flocus.com"
        className="w-full h-full border-0"
        title="Flocus Pomodoro Timer"
        allow="fullscreen"
      ></iframe>
    </div>
  )
}
