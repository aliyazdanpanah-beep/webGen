"use client"

interface IChildrenProp {
  children: React.ReactNode;
}

const Layout = ({ children }: IChildrenProp) => {
  return (
     <div>
       {children}
     </div>
  )
};

export default Layout;
