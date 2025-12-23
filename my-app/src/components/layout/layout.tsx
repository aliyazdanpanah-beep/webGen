import { ThemContext } from "@/context/toggle/toggle"

const Layout = ({children}: {children: React.ReactNode}) => {
  return <ThemContext> {children} </ThemContext>
}

export default Layout