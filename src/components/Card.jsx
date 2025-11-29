import React from 'react'
import { FaRegFileAlt } from 'react-icons/fa';
import {LuDownload} from 'react-icons/lu';
import { IoClose} from "react-icons/io5";
import { motion } from "framer-motion"

function Card({data, constraintsRef}) {
  return (
    <motion.div
      drag
      dragConstraints={constraintsRef}
    //   dragMomentum={false}
      whileHover={{ scale: 1.02 }}
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      className='relative flex-shrink-0 h-72 w-60 rounded-[45px] bg-zinc-900/90 px-8 py-10 text-white overflow-hidden'
    >
      <FaRegFileAlt />
      <p className='text-xs mt-5 font-semibold leading-tight'>{data.desc}</p>
      <div className='footer absolute bottom-0 w-full left-0'>
        <div className='flex items-center justify-between mb-5 px-8 py-3'>
          <h5>{data.filesize}</h5>
          <span className='w-7 h-7 bg-zinc-600 rounded-full flex items-center justify-center'>
            {data.close ? <IoClose /> : <LuDownload size='0.7em' color='#000' />}
          </span>
        </div>
        {data.tag?.isOpen && (
          <div className={`tag w-full py-4 bg-${data.tag.tagColor}-600 flex items-center justify-center`}>
            <h3 className='text-sm font-semibold'>{data.tag.tagTitle}</h3>
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default Card
