import logo from '../assets/shl-logo.png'

export default function Logo({ size = 48, className = '' }) {
  return (
    <img
      src={logo}
      alt="SHL"
      width={size}
      height={size}
      className={`block object-contain ${className}`}
      style={{ width: 'auto', height: size, maxHeight: size }}
    />
  )
}
