import React from 'react'

export default function Hero() {
  return (
    <div className="hero bg-white text-black min-h-screen">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <img
      src="https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp"
      className="max-w-sm rounded-lg shadow-2xl"
    />
    <div>
      <h1 className="text-5xl font-bold">100M LIKE Token 👍</h1>
      <p className="py-6">
        $LIKE is a fun meme token inspired by internet culture. It's highly 
        speculative, meant for meme enthusiasts and crypto collectors. 
        The token has an extremely low price per unit, making it accessible 
        for small investments.
      </p>
       <a href='https://app.uniswap.org/explore/tokens/base/0xe3d8f268fb0bcff87a5dd661631ee3a636716b07' className="btn btn-info mr-6 rounded-lg" target="_blank" rel="noopener noreferrer">Buy Tokens</a>
    </div>
  </div>
</div>
  )
}
