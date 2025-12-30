import { Link, Route, Switch } from "wouter";
import "./styles/global.css";
import { LikesCounter } from "./likes-counter";

function Page1() {
  return (
    <div>
      <span>Page 1</span>
      <div className="w-20">
        <LikesCounter slug={"page-one-store"} />
      </div>
    </div>
  );
}
function Page2() {
  return (
    <div>
      <span>Page 1</span>
      <div className="w-20">
        <LikesCounter slug={"page-two-store"} />
      </div>
    </div>
  );
}

function App() {
  return (
    <div>
      <div className="flex flex-row gap-2 p-4">
        <Link href="/" className="rounded border border-gray-800 px-2 py-1">
          Page one
        </Link>
        <Link href="/two" className="rounded border border-gray-800 px-2 py-1">
          Page two
        </Link>
      </div>
      <div className="p-4 border border-orange-600">
        <span>Content:</span>
        <Switch>
          <Route path="/" component={Page1} />
          <Route path="/two" component={Page2} />
        </Switch>
      </div>
    </div>
  );
}

export default App;
