export function Footer() {
  return (
    <footer className="bg-[#231f20] text-white py-8 px-4">
      <div className="container mx-auto text-center">
        <p className="text-sm text-white/70 mb-2">
          © 2026 Robbins Research International, Inc. All rights reserved.
        </p>
        <p className="text-sm text-white/70 mb-4">
          9051 Mira Mesa Blvd P.O. Box 261229, San Diego, CA 92196
        </p>
        <div className="flex justify-center gap-4 text-sm">
          <a
            href="https://www.tonyrobbins.com/terms-of-use/"
            className="text-white/70 hover:text-white transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            Terms & Conditions
          </a>
          <span className="text-white/40">|</span>
          <a
            href="https://www.tonyrobbins.com/privacy-policy/"
            className="text-white/70 hover:text-white transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            Privacy Policy
          </a>
          <span className="text-white/40">|</span>
          <a
            href="/terms"
            className="text-white/70 hover:text-white transition-colors"
          >
            Summit Terms
          </a>
        </div>
      </div>
    </footer>
  );
}
