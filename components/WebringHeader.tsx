import Logo from "./Logo";

export default function WebringHeader() {
  return (
    <div className="space-y-4 min-w-0 max-w-full">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-3 min-w-0 flex-shrink">
          <Logo />
          <div className="flex flex-col min-w-0">
            <div className="text-xs uppercase tracking-wide text-muted-foreground">
              THE OHIO STATE UNIVERSITY
            </div>
            <div className="text-2xl font-bold uppercase tracking-tight text-foreground">
              WEBRING
            </div>
          </div>
        </div>
        <div className="flex gap-4 text-sm text-muted-foreground flex-shrink-0 pr-2">
          <a
            href="#"
            className="underline hover:no-underline whitespace-nowrap flex items-center gap-1.5 group pr-1"
          >
            <span>what's a webring?</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1 inline-block">↵</span>
          </a>
          <a
            href="#contributing"
            className="underline hover:no-underline whitespace-nowrap flex items-center gap-1.5 group pr-1"
          >
            <span>how can i join?</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1 inline-block">↵</span>
          </a>
        </div>
      </div>
      
      <div className="space-y-3 text-sm text-foreground/80 leading-relaxed break-words max-w-full overflow-wrap-anywhere">
        <p className="break-words">
          Welcome to the webring of students studying Computer Science at{" "}
          <a 
            href="https://www.osu.edu" 
            className="text-scarlet underline hover:no-underline break-words"
            target="_blank"
            rel="noopener noreferrer"
          >
            The Ohio State University
          </a>{" "}
          in Columbus, Ohio. This is a project to show off one of the coolest group of students in the Big Ten, making them more visible to the world.
        </p>
        <p className="break-words">
          If you want to join, just open a PR ({""}
          <a 
            href="#contributing" 
            className="text-scarlet underline hover:no-underline break-words"
          >
            click me
          </a>
          ). Go Bucks!
        </p>
      </div>
    </div>
  );
}

