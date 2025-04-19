import React from 'react'
import { Button, Form, Stack } from 'react-bootstrap'

const Filter = () => {
  return (
    <div className='filters'>
      <span className='title'>Filter Products</span>
      <span>
        <Form.Check
          inline
          label="Ascending"
          name="Group1"
          type="radio"
          id={`inline-1`}
        />
      </span>
      <span>
        <Form.Check
          inline
          label="Descending"
          name="Group1"
          type="radio"
          id={`inline-2`}
        />
      </span>
      <span>
        <Form.Check
          inline
          label="Include Out of Stock"
          name="Group1"
          type="checkbox"
          id={`inline-3`}
        />
      </span>
      <span>
        <Form.Check
          inline
          label="First Delivery Only"
          name="Group1"
          type="checkbox"
          id={`inline-4`}
        />
      </span>
      <Button variant='light'> clear Filters</Button>
    </div>
  )
}

export default Filter
