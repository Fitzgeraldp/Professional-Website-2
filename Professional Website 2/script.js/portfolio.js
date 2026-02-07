
document.addEventListener("DOMContentLoaded", () => {
  const linkedinLink = document.getElementById("https://www.linkedin.com/in/patrick-fitzgerald-123456789/");
  const githubLink = document.getElementById("https://github.com/patrickfitzgerald");
  const websiteLink = document.getElementById("website-link"); // Add in link for wills website when created
  const feedback = document.getElementById("feedback")


  
});  
  /*
// portfolio.js

;

  // Validate all links on page load
  const links = [linkedinLink, githubLink, websiteLink];
  links.forEach(link => {
    if (!link.href || link.href === "https://#" || link.href === "#") {
      link.style.color = "red";
      feedback.textContent = "⚠️ Some portfolio links are missing or need updating.";
    }
  });

  // Add hover effect for better UX
  links.forEach(link => {
    link.addEventListener("mouseover", () => {
      link.style.textDecoration = "underline";
      link.style.color = "#0077b5"; // nice blue hover color
    });

    link.addEventListener("mouseout", () => {
      link.style.textDecoration = "none";
      link.style.color = "";
    });
  });

  // Add confirmation before opening external links
  links.forEach(link => {
    link.addEventListener("click", (e) => {
      const confirmLeave = confirm(`You are about to open: ${link.href}\n\nContinue?`);
      if (!confirmLeave) {
        e.preventDefault();
      }
    });
  });

  // Example: dynamically update website link
  websiteLink.href = "https://patrickfitzgerald.dev"; // ✅ replace with your real URL
});
*/