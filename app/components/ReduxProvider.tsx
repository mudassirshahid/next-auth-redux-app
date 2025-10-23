'use client'

import { ReactNode } from 'react'
import { Provider } from 'react-redux'
import { persistor, store } from '../redux/store'
import { PersistGate } from 'redux-persist/integration/react'

interface Props {
  children: ReactNode
}

export default function ReduxProvider({ children }: Props) {
  return (
    <Provider store={store}>
      <PersistGate loading={<div>Loading...</div>} persistor={persistor}>
      {children}
      </PersistGate>
    </Provider>
  )
}
