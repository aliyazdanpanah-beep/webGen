interface IChildrenProp {
  children: React.ReactNode;
}

const Layout = ({ children }: IChildrenProp) => {
  <div> {children} </div>;
};

export default Layout;
