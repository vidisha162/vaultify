import Rail     from "./Rail";
import Topbar   from "./Topbar";

const Layout = ({ children }) => (
  <div className="flex h-screen bg-v-bg overflow-hidden">
    <Rail />
    <div className="flex-1 flex flex-col min-w-0">
      <Topbar />
      <main className="flex-1 overflow-y-auto page-enter">
        {children}
      </main>
    </div>
  </div>
);

export default Layout;