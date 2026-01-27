export default function Footer() {
  return (
    <footer className="py-12 border-t border-zinc-900 text-center text-zinc-600 text-sm">
      <p>&copy; {new Date().getFullYear()} Wendell Barnes. All rights reserved.</p>
      <p className="mt-2">Built with Next.js, Tailwind, & Framer Motion.</p>
    </footer>
  );
}
