import { useThem } from "@/context/toggle/toggle";

export interface IContainer {
  children: React.ReactNode;
}

const Container = ({ children }: IContainer) => {
  const {isDark} = useThem()
  return <div className="container mx-auto"
    style={isDark? {background: '#131313'} : {background: '#fff'}}
  > {children} </div>;
};

export default Container;
