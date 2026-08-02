import { useEffect, useRef } from "react"
import profileImg from "../assets/profile.jpg"

function PixelCanvas() {
    const canvasRef = useRef(null)

    useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    const img = new Image()
    img.crossOrigin = "anonymous"
    img.src = profileImg

    const chars = ["@", "#", "S", "%", "?", "*", "+", ";", ":", ",", "."]
    const gap = 4
    let dots = []

    img.onload = () => {
        canvas.width = 280
        canvas.height = 320
        ctx.drawImage(img, 0, 0, 280, 320)
        const pixels = ctx.getImageData(0, 0, 300, 350).data
        ctx.clearRect(0, 0, canvas.width, canvas.height)

        for (let y = 0; y < 350; y += gap) {
            for (let x = 0; x < 300; x += gap) {
                const index = (y * 300 + x) * 4
                const r = pixels[index]
                const g = pixels[index + 1]
                const b = pixels[index + 2]
                const brightness = (r + g + b) / 3

                if (brightness > 80 && brightness < 250) {
                    const charIndex = Math.floor((brightness / 255) * (chars.length - 1))
                    dots.push({
                        x: Math.random() * 300,
                        y: Math.random() * 350,
                        originX: x,
                        originY: y,
                        char: chars[charIndex],
                        alpha: brightness / 255
                    })
                }
            }
        }

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height)
            ctx.font = "5px monospace"
            let settled = true

            dots.forEach(dot => {
                dot.x += (dot.originX - dot.x) * 0.08
                dot.y += (dot.originY - dot.y) * 0.08
                if (Math.abs(dot.x - dot.originX) > 0.5) settled = false
                ctx.fillStyle = `rgba(160, 176, 196, ${dot.alpha})`
                ctx.fillText(dot.char, dot.x, dot.y)
            })

            if (!settled) requestAnimationFrame(animate)
        }

        animate()
    }
}, [])

    return <canvas ref={canvasRef} className="pixel_canvas" />
}

export default PixelCanvas