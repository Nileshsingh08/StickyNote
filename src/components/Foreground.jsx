import React, { useRef } from 'react'
import Card from './Card'



function Foreground() {
    const data = [
        {
            desc: "lorem ekdn ajffrt numl byhitk addye",
            filesize: "0.9mb",
            close: true,
            tag: {isOpen: true, tagTitle: "Downlod now", tagColor: "green"},
            
        },
        {
            desc: "lorem ekdn ajffrt numl byhitk addye",
            filesize: "0.9mb",
            close: false,
            tag: {isOpen: false, tagTitle: "Downlod now", tagColor: "green"},
            
        },
        {
            desc: "lorem ekdn ajffrt numl byhitk addye",
            filesize: "0.9mb",
            close: false,
            tag: {isOpen: true, tagTitle: "Downlod now", tagColor: "red"},
            
        },
    ]

    const containerRef = useRef(null)

    return (
        <>
             <div ref={containerRef} className='fixed top-0 left-0 z-[3] w-full h-full bg-sky-800/200 flex gap-10 flex-wrap p-5'>
                { 
                data.map((item,index) =>(
                        <Card key={index} data={item} constraintsRef={containerRef} />
                ))
                }
         </div>
        </>
    )
}

export default Foreground
