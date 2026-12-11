import { FaGithub, FaLinkedin } from 'react-icons/fa';

export function Footer() {
  return (
    <footer className="border-t border-border py-12 bg-background mt-24">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-muted text-sm flex flex-col gap-1 items-center md:items-start">
          <p>© {new Date().getFullYear()} Snehal Patil. All rights reserved.</p>
          <p>Built with React & Tailwind CSS.</p>
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-4">
            <a href="https://github.com/snehal1931" target="_blank" rel="noreferrer" aria-label="GitHub" className="text-body hover:text-primary transition-colors">
              <FaGithub className="w-5 h-5" />
            </a>
            <a href="https://www.linkedin.com/in/snehal-patil-762373376/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-body hover:text-primary transition-colors">
              <FaLinkedin className="w-5 h-5" />
            </a>
            <a href="mailto:snehaldhanaji1996@gmail.com" className="text-body hover:text-primary transition-colors">
              <span className="text-sm font-medium">Email</span>
            </a>
          </div>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-sm font-medium text-primary hover:text-primary/80 transition-colors"
          >
            Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
}
