import { motion, type Variants } from 'framer-motion'

interface TileProps {
  index: number
  total: number
  bgImage: string
}

const CLIP = 'polygon(0 0, 85% 0, 100% 50%, 85% 100%, 0 100%, 15% 50%)'

export const tileVariants: Variants = {
  hidden: { opacity: 0, x: 40, scale: 0.95 },
  show: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.65,
      ease: [0.22, 0.61, 0.36, 1] as [number, number, number, number],
    },
  },
}

export default function Tile({ index, total, bgImage }: TileProps) {
  // Each tile shows a horizontal slice of the shared image.
  // background-size covers the full row width (total tiles wide),
  // background-position-x shifts so each tile reveals its portion.
  const pct = total <= 1 ? 0 : (index / (total - 1)) * 100

  return (
    <motion.div
      variants={tileVariants}
      className="relative flex-shrink-0 group cursor-pointer"
      style={{
        width: 'clamp(150px, 18vw, 250px)',
        height: 'clamp(190px, 24vw, 340px)',
        marginRight: '-2px',
      }}
    >
      <div
        className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        style={{ clipPath: CLIP }}
      >
        {/* Continuous background image — same image, offset per tile */}
        <div
          className="w-full h-full transition-[filter] duration-500 ease-out group-hover:brightness-110"
          style={{
            backgroundImage: `url('${bgImage}')`,
            backgroundSize: `${total * 80}% auto`,
            backgroundPosition: `${pct}% center`,
            backgroundRepeat: 'no-repeat',
          }}
        />
      </div>
    </motion.div>
  )
}
