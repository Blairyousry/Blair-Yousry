import React from 'react';
import blair3d from '../assets/blair-3d.png';

export function Hero() {
  return (
    <header className="hero" id="home">
      <img className="hp" src={blair3d} alt="Blair Yousry, 3D cartoon portrait" />
      <div className="hr">Clean, fast websites that make your brand <em>look sharp.</em></div>
      <h1 className="hn">Bl<span className="la">a</span>ir</h1>
      <div className="hb">Junior web developer from Alexandria. I build with <b>React</b>, test everything I ship, and care how it feels on a phone.</div>
      <div className="hbtn"><a className="pill p" href="#projects">View my work</a><a className="pill" href="#contact">Get in touch</a></div>
    </header>
  );
}
