import { useEffect } from 'react'
import { SHOP } from './shop'

export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = `${title} | ${SHOP.name}`
  }, [title])
}
