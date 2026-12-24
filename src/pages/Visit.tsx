import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import PageHeader from '../components/layout/PageHeader'
import BookSection from '../components/sections/BookSection'
import Studio from '../components/sections/Studio'
import { contact } from '../data/site'

export default function Visit() {
  const { hash } = useLocation()
  useEffect(() => {
    if (!hash) return
    const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 1100)
    return () => clearTimeout(t)
  }, [hash])
  return (
    <>
      <PageHeader label="Visit" title="See it in" accent="person" text={`${contact.address}. Call or WhatsApp ${contact.phone}, or book a fitting below.`} />
      <Studio />
      <BookSection />
    </>
  )
}
