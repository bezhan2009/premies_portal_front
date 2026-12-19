import React from "react";
import { animateHorizon } from "./loginHorizon.js";

/** Star horizon behind the login card. Decoration only: it never takes input. */
export default function LoginStars() {
  const canvas = React.useRef(null);
  React.useEffect(() => (canvas.current ? animateHorizon(canvas.current) : undefined), []);
  return <div className="login-stars" aria-hidden="true"><canvas ref={canvas} /></div>;
}
