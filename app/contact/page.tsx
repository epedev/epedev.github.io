import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import TerminalWindow from "@/components/TerminalWindow";
import Cursor from "@/components/Cursor";

export const metadata = { title: "Contact — epedev" };

export default function Contact() {
  return (
    <main className="min-h-screen text-blue-200 font-mono">
      <Nav />
      <div className="max-w-2xl mx-auto px-4 py-16">
        <h1 className="text-xl text-amber-400 mb-8 tracking-tight">
          $ ./contact --send
        </h1>

        <TerminalWindow title="epedev@hunter:~/contact">
          <div className="text-blue-500">$ cat channels.txt</div>
          <div className="mt-2 space-y-2">
            <div>
              <span className="text-blue-600">github</span>{" "}
              <a
                href="https://github.com/epedev"
                className="text-blue-300 hover:text-amber-400 transition-colors"
              >
                github.com/epedev
              </a>
            </div>
            <div>
              <span className="text-blue-600">bugcrowd</span>{" "}
              <span className="text-blue-300">on request</span>
            </div>
          </div>
          <div className="mt-3 text-blue-500 flex items-center">
            $ <Cursor className="ml-1" />
          </div>
        </TerminalWindow>
      </div>
      <Footer />
    </main>
  );
}
