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
        <div className="flex gap-4 text-sm text-muted-foreground flex-shrink-0">
          <a href="#" className="underline hover:no-underline whitespace-nowrap">
            what's a webring?
          </a>
          <a href="#contributing" className="underline hover:no-underline whitespace-nowrap">
            how can i join?
          </a>
        </div>
      </div>
      
      <div className="space-y-3 text-sm text-foreground/80 leading-relaxed break-words max-w-full overflow-wrap-anywhere">
        <p className="break-words">
          Welcome to the official webring of students studying Computer Science at{" "}
          <a 
            href="https://www.osu.edu" 
            className="text-scarlet underline hover:no-underline break-words"
            target="_blank"
            rel="noopener noreferrer"
          >
            The Ohio State University
          </a>{" "}
          in Columbus, Ohio. This is an ongoing project to document and connect one of the most talented student bodies in the Big Ten, making them more visible to the world.
        </p>
        <p className="break-words">
          If you're one of us, we welcome you with open arms (or in this case,{" "}
          <a 
            href="#contributing" 
            className="text-scarlet underline hover:no-underline break-words"
          >
            open PRs
          </a>
          ). Go Bucks!
        </p>
      </div>
    </div>
  );
}

