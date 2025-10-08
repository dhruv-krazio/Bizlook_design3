import { motion } from 'framer-motion'

export default function Modal({open, onClose, children}){
  if(!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black opacity-30" onClick={onClose}></div>
      <motion.div initial={{scale:0.95, opacity:0}} animate={{scale:1, opacity:1}} className="relative bg-white rounded-lg p-6 z-10 w-full max-w-md">
        {children}
      </motion.div>
    </div>
  )
}
