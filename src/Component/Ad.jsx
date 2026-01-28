import React from 'react'
import BankStatement from './BankStatement'
import BankStatement_Ad from './BankStatement_Ad'
const Ad = () => {
  return (
    <>
      <div className='flex-1 flex-col justify-center items-center dark:bg-gray-900 dark:border-white dark:text-white'>
        <BankStatement  />
        <BankStatement_Ad />
      </div>
    </>
  )
}

export default Ad