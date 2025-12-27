import "./page.css";

async function Service() {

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
