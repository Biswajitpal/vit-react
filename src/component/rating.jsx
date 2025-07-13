import React from 'react'
import { AiFillStar, AiOutlineStar } from 'react-icons/ai'

const Rating = ({rating, handelRating, style}) => {
  return (
    <div>
      {
        [...Array(5)].map((_, i)=>(
          <span key={i} onClick={()=> handelRating(i+1)} style={style}>
            {rating>i ? <AiFillStar fontSize="15px" /> : <AiOutlineStar fontSize="15px" />}
          </span>
        ))
      }
      
        {rating}     
    </div>
  )
}

export default Rating
