import Navbar from '@/components/Navbar'

export default function ResourceDetailLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <Navbar />
      {children}
    </>
  )
}
