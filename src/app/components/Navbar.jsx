import React from 'react'

export default function Navbar() {
  return (
    <div className="navbar bg-slate-200 text-black shadow-sm">
  <div className="flex-1">
    <a className="p-3 font-bold text-xl">LikeCoin</a>
  </div>
  <div className="flex-none">

    <a href='https://app.uniswap.org/explore/tokens/base/0xe3d8f268fb0bcff87a5dd661631ee3a636716b07' className="btn btn-info mr-6 rounded-lg" target="_blank" rel="noopener noreferrer">Buy Tokens</a>


    <div className="dropdown dropdown-end">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
        <div className="w-10 rounded-full">
          <img
            alt="Tailwind CSS Navbar component"
            src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
        </div>
      </div>


    </div>
  </div>
</div>
  )
}
