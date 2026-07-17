// utils/AbilityProvider.js

'use client'

import React, { createContext, useMemo } from 'react'

import { useSelector } from 'react-redux'
import { createMongoAbility } from '@casl/ability'
import { createContextualCan, useAbility } from '@casl/react'

import { auth } from '@/libs/firebase'
import { convertPermissionsToAbility } from './permissions'
export const AbilityContext = createContext()
export const Can = createContextualCan(AbilityContext.Consumer)

const AbilityProvider = ({ children }) => {
  const [user, loading] = useAuthState(auth)

  // Simulasi permissions: bisa juga ambil dari Firestore/Realtime DB
  const userPermissions = user?.email === 'admin@email.com' ? ['manage', 'all'] : ['read', 'Article']
  const devPermissions = ['manage', 'all']
  const rules = convertPermissionsToAbility(devPermissions)

  const ability = useMemo(() => {
    return createMongoAbility(rules, {
      detectSubjectType: subject => subject
    })
  }, [rules])

  if (loading) return null // atau tampilkan loading indicator

  return <AbilityContext.Provider value={ability}>{children}</AbilityContext.Provider>
}

export default AbilityProvider
export const useAbilityContext = () => useAbility(AbilityContext)
