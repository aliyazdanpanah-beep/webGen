import "./page.css";

interface ILoginItem {
  id?: string;
  user?: string;
  pass?: number;
  genders?: string;
  age?: number;
}

interface IApiRespanse {
  login: ILoginItem[]
}

async function Service() {
  const result = await fetch("http://localhost:4000/login");

  console.log("status :", result.status)
  console.log("OK! :", result.ok)

  const responseData = (await result.json()) as IApiRespanse;

  // const firstItem = responseData.login[0]
  // console.log(firstItem.user)

  return (
    <div className="sginInWrapper">
      <div className="sginIn">
        <form>
          <div className="user">
            <input type="text" placeholder="Set Username" required />
          </div>
          <div className="pass">
            <input type="password" placeholder="Set Password" required />
          </div>
          <div className="name">
            <input type="text" placeholder="Gender" required />
          </div>
          <div className="age">
            <input type="text" placeholder="Age" required />
          </div>
          <div className="submit">
            <input type="submit" value={"Create Account"} />
          </div>
        </form>
      </div>
    </div>
  );
}

export default Service;
