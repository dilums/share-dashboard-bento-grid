"use client"

import { useState, useEffect } from "react"

export function QRCodeDisplay() {
  const [isScanning, setIsScanning] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setIsScanning(true)
      setTimeout(() => setIsScanning(false), 1000)
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative mx-auto w-48 h-48 rounded-lg bg-white p-4 transition-all duration-300 hover:scale-105">
      <div className="relative h-full w-full">
        {/* QR Code corners */}
        <div className="absolute top-0 left-0 h-8 w-8 border-l-4 border-t-4 border-primary rounded-tl-lg transition-all duration-300 group-hover:border-primary/80" />
        <div className="absolute top-0 right-0 h-8 w-8 border-r-4 border-t-4 border-primary rounded-tr-lg transition-all duration-300 group-hover:border-primary/80" />
        <div className="absolute bottom-0 left-0 h-8 w-8 border-l-4 border-b-4 border-primary rounded-bl-lg transition-all duration-300 group-hover:border-primary/80" />
        <div className="absolute bottom-0 right-0 h-8 w-8 border-r-4 border-b-4 border-primary rounded-br-lg transition-all duration-300 group-hover:border-primary/80" />

        {/* Simplified QR Code pattern */}
        <svg viewBox="0 0 100 100" className="h-full w-full">
          {/* Top-left position marker */}
          <rect x="5" y="5" width="25" height="25" fill="none" stroke="black" strokeWidth="2" />
          <rect x="10" y="10" width="15" height="15" fill="black" />

          {/* Top-right position marker */}
          <rect x="70" y="5" width="25" height="25" fill="none" stroke="black" strokeWidth="2" />
          <rect x="75" y="10" width="15" height="15" fill="black" />

          {/* Bottom-left position marker */}
          <rect x="5" y="70" width="25" height="25" fill="none" stroke="black" strokeWidth="2" />
          <rect x="10" y="75" width="15" height="15" fill="black" />

          {/* Data pattern */}
          {Array.from({ length: 15 }).map((_, i) => (
            <g key={i}>
              {Array.from({ length: 15 }).map((_, j) => {
                const shouldRender = (i + j) % 3 === 0 || (i * j) % 5 === 0
                if (!shouldRender || (i < 4 && j < 4) || (i < 4 && j > 10) || (i > 10 && j < 4)) return null
                return (
                  <rect
                    key={`${i}-${j}`}
                    x={35 + j * 4}
                    y={35 + i * 4}
                    width="3"
                    height="3"
                    fill="black"
                    className="animate-in fade-in duration-500"
                    style={{ animationDelay: `${(i + j) * 20}ms` }}
                  />
                )
              })}
            </g>
          ))}
        </svg>

        {/* Scanning line effect */}
        {isScanning && (
          <div className="absolute inset-0 overflow-hidden rounded">
            <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent animate-scan" />
          </div>
        )}
      </div>
    </div>
  )
}
