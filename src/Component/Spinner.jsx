import React, { Component } from 'react'
import lading from './Lading.gif'

const Spinner = () => {
    return (
      <div className='text-center'>
            <img className='my-3' src={lading} alt="loading" />
      </div>
    )
}

export default Spinner