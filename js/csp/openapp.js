/* Moved out of an inline <script> so the page works under a CSP without 'unsafe-inline' (28 Dec 2026). */
      if (window.location.pathname.replace(/\/+$/, "") === "/openapp") {
        window.location.replace(
          "https://lemeowapis.meowadvancedintelligence.com/openapp" +
            window.location.search +
            window.location.hash,
        );
      }
    
