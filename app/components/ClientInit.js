'use client'

import { useEffect } from 'react'
import { initializeData } from '../data/dummyData'

export default function ClientInit() {
  useEffect(() => {
    initializeData()
  }, [])
  
  return null
}
