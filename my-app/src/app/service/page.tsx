import "./page.css";

interface ILoginItem {
  user?: string;
  pass?: string;
  gender?: string;
  age?: string;
}

interface ILoginResponse {
  login: {
    statuse: boolean;
    data: ILoginItem[];
  };
}

async function Service() {
  try {
    const result = await fetch("http://localhost:4000/login");
    const responseData = (await result.json()) as ILoginResponse;
    
    // دسترسی به اولین آیتم در آرایه data
    const data = responseData.login.data[0];

    console.log("Password:", data?.pass);
    console.log("Age:", data?.age);
    console.log("Full data:", data);

    return (
      <div className="sginInWrapper">
        <div className="sginIn">
          <form>
            <div className="user">
              <input 
                type="text" 
                placeholder="Set Username" 
                defaultValue={data?.user || ""}
                required 
              />
            </div>
            <div className="pass">
              <input 
                type="password" 
                placeholder="Set Password" 
                defaultValue={data?.pass || ""}
                required 
              />
            </div>
            <div className="name">
              <input 
                type="text" 
                placeholder="Gender" 
                defaultValue={data?.gender || ""}
                required 
              />
            </div>
            <div className="age">
              <input 
                type="text" 
                placeholder="Age" 
                defaultValue={data?.age || ""}
                required 
              />
            </div>
            <div className="submit">
              <input type="submit" value={"Create Account"} />
            </div>
          </form>
        </div>
      </div>
    );
  } catch (error) {
    console.error("Error fetching data:", error);
    return <div>Error loading data</div>;
  }
}

export default Service;