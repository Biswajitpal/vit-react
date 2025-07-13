import React, { useState } from 'react'
import { Button, Card, CardBody } from 'react-bootstrap'
import Rating from './rating'
import { CartState } from '../context/context'

const SingleProduct = ({product}) => {
  const [rate, setRate] = useState(2)
    const handelRating = (value)=>{
      setRate(value)
    }
  const {
    state: {cart},
    dispatch
  } = CartState()
  return (
    <div className=''>
        <Card style={{width: '250px', height: '300px'}}>
          <Card.Img
            variant='top' 
            src={product.image} 
            alt={product.name} 
            style={{ width: '100%', height: 'auto' }} 
          />

          <Card.Body>
            <Card.Title>{product?.name}</Card.Title>
            <Card.Subtitle style={{paddingBottom:10}}>
              <span>$ {product.price.split(".")[0]}</span>
              {product.fastDelivery ? <div>Fast delivery</div> : <div>4 days delivery</div>}
              <Rating rating={product.rating} handelRating={handelRating} style={{}} />
            </Card.Subtitle>
            {cart.some(p=>p.id===product.id) ? 
            <Button variant='danger'
              onClick={()=>{
                dispatch({
                  type: 'REMOVE_FROM_CART',
                  payload: product
                })
              }}
            >Remove from Cart</Button> :
            <Button onClick={()=>{
              dispatch({
                type: 'ADD_TO_CART',
                payload: product
              })
            }}disabled={!product.inStock} variant='primary'>Add to Cart</Button>}
          </Card.Body>
        </Card>      
    </div>
  )
}
export default SingleProduct
