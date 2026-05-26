export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
   <> 
       
        {children}
         <footer style={{backgroundColor:"pink",padding:"1rem"}}>
          Header
        </footer>
       </>
  )
}