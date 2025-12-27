import React from 'react'
import BankStatement from './BankStatement'
import BankStatement_Ad from './BankStatement_Ad'
const Ad = () => {
  return (
    <>
      <div className='flex-1 flex-col justify-center items-center'>
        <BankStatement  />
        <BankStatement_Ad />
      </div>
    </>
  )
}

export default Ad