
/* =====================================
   LOCALCONNECT - JAVASCRIPT
===================================== */

document.addEventListener("DOMContentLoaded", function () {
    // Get page elements
    const searchForm = document.getElementById("searchForm");
    const searchInput = document.getElementById("serviceSearch");
    const searchMessage = document.getElementById("searchMessage");
    const serviceGrid = document.getElementById("serviceGrid");
    const emptyMessage = document.getElementById("emptyMessage");
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const currentYear = document.getElementById("currentYear");

    // Update the footer year automatically
    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    // Mobile navigation
    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            const isOpen = navLinks.classList.toggle("is-open");

            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.textContent = isOpen ? "Close" : "Menu";
        });

        // Close the menu after selecting a navigation link
        navLinks.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navLinks.classList.remove("is-open");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.textContent = "Menu";
            });
        });

        // Close the menu when switching to a desktop layout
        window.addEventListener("resize", function () {
            if (window.innerWidth > 650) {
                navLinks.classList.remove("is-open");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.textContent = "Menu";
            }
        });
    }

    // Service search and filtering
    if (searchForm && searchInput && serviceGrid) {
        const serviceItems = Array.from(
            serviceGrid.querySelectorAll(".service-item")
        );

        function searchServices(query) {
            const normalizedQuery = query.trim().toLowerCase();
            let visibleCount = 0;

            serviceItems.forEach(function (item) {
                const searchableText = item.textContent.toLowerCase();
                const matches = searchableText.includes(normalizedQuery);

                item.hidden = !matches;

                if (matches) {
                    visibleCount++;
                }
            });

            // Show or hide the empty state
            if (emptyMessage) {
                emptyMessage.hidden = visibleCount !== 0;
            }

            // Update the search message
            if (searchMessage) {
                searchMessage.classList.remove("error");

                if (normalizedQuery === "") {
                    searchMessage.textContent =
                        "Showing all available service categories.";
                } else if (visibleCount === 0) {
                    searchMessage.textContent =
                        "No matching category found. Try plumber, electrical, cleaning, tutoring, painting or repairs.";
                    searchMessage.classList.add("error");
                } else {
                    searchMessage.textContent =
                        visibleCount + (visibleCount === 1
                            ? " matching category found."
                            : " matching categories found.");
                }
            }

            return visibleCount;
        }

        // Filter categories when the user submits the search
        searchForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const query = searchInput.value.trim();

            if (!query) {
                if (searchMessage) {
                    searchMessage.textContent =
                        "Please enter a service name to search.";
                    searchMessage.classList.add("error");
                }

                searchInput.focus();
                return;
            }

            const count = searchServices(query);

            // Move to the results only when matches exist
            if (count > 0) {
                serviceGrid.scrollIntoView({
                    behavior: window.matchMedia(
                        "(prefers-reduced-motion: reduce)"
                    ).matches ? "auto" : "smooth",
                    block: "start"
                });
            }
        });

        // Restore all categories when the search is cleared
        searchInput.addEventListener("input", function () {
            if (searchInput.value.trim() === "") {
                searchServices("");
            }
        });
    }

    // Scroll reveal for sections, with a safe fallback
    const revealTargets = document.querySelectorAll(
        ".section-heading, .service-item, .step, .about-section"
    );

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if ("IntersectionObserver" in window && !reduceMotion) {
        revealTargets.forEach(function (element) {
            element.classList.add("reveal-pending");
        });

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        entry.target.classList.remove("reveal-pending");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12
            }
        );

        revealTargets.forEach(function (element) {
            revealObserver.observe(element);
        });
    } else {
        revealTargets.forEach(function (element) {
            element.classList.add("is-visible");
        });
    }

    console.log("LocalConnect JavaScript loaded successfully.");
});




/* =====================================
   SERVICES PAGE FILTERS
===================================== */

document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("providerSearchForm");

    // These elements exist only on services.html.
    if (!form) return;

    const searchInput = document.getElementById("providerSearch");
    const categorySelect = document.getElementById("categoryFilter");
    const locationInput = document.getElementById("locationFilter");
    const clearButton = document.getElementById("clearFilters");
    const emptyClearButton = document.getElementById("emptyClearFilters");
    const providerGrid = document.getElementById("providerGrid");
    const countMessage = document.getElementById("providerCount");
    const noProviders = document.getElementById("noProviders");
    const providers = Array.from(
        providerGrid.querySelectorAll(".provider-item")
    );

    function filterProviders() {
        const query = searchInput.value.trim().toLowerCase();
        const category = categorySelect.value.toLowerCase();
        const location = locationInput.value.trim().toLowerCase();

        let visibleCount = 0;

        providers.forEach(function (provider) {
            const name = provider.dataset.name.toLowerCase();
            const providerCategory = provider.dataset.category.toLowerCase();
            const providerLocation = provider.dataset.location.toLowerCase();
            const description =
                provider.querySelector(".provider-description")
                    .textContent.toLowerCase();

            const matchesSearch =
                !query ||
                name.includes(query) ||
                providerCategory.includes(query) ||
                description.includes(query);

            const matchesCategory =
                !category || providerCategory === category;

            const matchesLocation =
                !location || providerLocation.includes(location);

            const matches =
                matchesSearch && matchesCategory && matchesLocation;

            provider.hidden = !matches;

            if (matches) {
                visibleCount++;
            }
        });

        noProviders.hidden = visibleCount !== 0;

        countMessage.textContent = visibleCount === 0
            ? "No matching demo providers."
            : "Showing " + visibleCount +
              (visibleCount === 1
                  ? " demo provider."
                  : " demo providers.");

        return visibleCount;
    }

    function resetFilters() {
        form.reset();
        filterProviders();
        searchInput.focus();
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        filterProviders();
    });

    searchInput.addEventListener("input", filterProviders);
    categorySelect.addEventListener("change", filterProviders);
    locationInput.addEventListener("input", filterProviders);

    clearButton.addEventListener("click", resetFilters);
    emptyClearButton.addEventListener("click", resetFilters);

    filterProviders();
});



// LocalConnect provider details page
document.addEventListener("DOMContentLoaded", function () {
    const profile = document.getElementById("providerProfile");

    // Do nothing on pages that do not contain the provider profile.
    if (!profile) return;

    const providers = {
        "amit": {
            name: "Amit Sharma",
            category: "Plumbing",
            location: "Central area",
            description: "Sample listing for household plumbing and pipe repair services.",
            phone: "00000 00000"
        },
        "neha-electrical": {
            name: "Neha Electrical Services",
            category: "Electrical",
            location: "West area",
            description: "Sample listing for lighting and electrical maintenance services.",
            phone: "00000 00000"
        },
        "clean-home": {
            name: "Clean Home Team",
            category: "Home cleaning",
            location: "North area",
            description: "Sample listing for routine home cleaning services.",
            phone: "00000 00000"
        },
        "priya-learning": {
            name: "Priya Learning Centre",
            category: "Tutoring",
            location: "Central area",
            description: "Sample listing for educational support and tutoring.",
            phone: "00000 00000"
        },
        "colour-craft": {
            name: "Colour Craft Painters",
            category: "Painting",
            location: "South area",
            description: "Sample listing for home painting services.",
            phone: "00000 00000"
        },
        "everyday-repair": {
            name: "Everyday Repair Services",
            category: "General repairs",
            location: "West area",
            description: "Sample listing for everyday household maintenance.",
            phone: "00000 00000"
        }
    };

    const id = new URLSearchParams(window.location.search).get("id");
    const provider = id ? providers[id] : null;

    if (!provider) {
        profile.hidden = true;
        document.getElementById("providerNotFound").hidden = false;
        document.title = "Provider Not Found | LocalConnect";
        return;
    }

    document.getElementById("providerName").textContent = provider.name;
    document.getElementById("providerCategory").textContent = provider.category;
    document.getElementById("providerDescription").textContent = provider.description;
    document.getElementById("providerLocation").textContent = provider.location;
    document.getElementById("providerPhone").textContent =
        "Demo number: " + provider.phone;

    document.title = provider.name + " | LocalConnect";
});



/* ========================================
   LOCALCONNECT LOGIN & SIGNUP
   Frontend demonstration only.
   Real accounts require backend authentication.
======================================== */

document.addEventListener("DOMContentLoaded", function () {
  // Update the footer year on every page.
  document.querySelectorAll(".current-year, #currentYear").forEach(function (element) {
    element.textContent = new Date().getFullYear();
  });

  // Show or hide password.
  document.querySelectorAll(".password-toggle").forEach(function (button) {
    button.addEventListener("click", function () {
      const inputId = button.getAttribute("data-password-target");
      const passwordInput = document.getElementById(inputId);

      if (!passwordInput) return;

      const shouldShow = passwordInput.type === "password";
      passwordInput.type = shouldShow ? "text" : "password";
      button.textContent = shouldShow ? "Hide" : "Show";
      button.setAttribute(
        "aria-label",
        shouldShow ? "Hide password" : "Show password"
      );
    });
  });

  // Helper functions for form messages.
  function setError(id, message) {
    const element = document.getElementById(id);
    if (element) element.textContent = message;
  }

  function setMessage(id, message, type) {
    const element = document.getElementById(id);
    if (!element) return;

    element.textContent = message;
    element.className = "auth-message " + type;
  }

  function clearErrors(ids) {
    ids.forEach(function (id) {
      setError(id, "");
    });
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // LOGIN FORM
  const loginForm = document.getElementById("loginForm");

  if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
      event.preventDefault();

      clearErrors(["loginEmailError", "loginPasswordError"]);

      const email = document.getElementById("loginEmail").value.trim();
      const password = document.getElementById("loginPassword").value;

      let valid = true;

      if (!isValidEmail(email)) {
        setError("loginEmailError", "Enter a valid email address.");
        valid = false;
      }

      if (!password) {
        setError("loginPasswordError", "Enter your password.");
        valid = false;
      }

      if (!valid) {
        setMessage("loginMessage", "Please correct the fields above.", "error");
        return;
      }

      setMessage(
        "loginMessage",
        "Your form is valid, but login is not connected to an account system yet. Connect a backend to authenticate users.",
        "success"
      );
    });
  }

  // SIGNUP FORM
  const signupForm = document.getElementById("signupForm");

  if (signupForm) {
    signupForm.addEventListener("submit", function (event) {
      event.preventDefault();

      clearErrors([
        "signupNameError",
        "signupEmailError",
        "signupPhoneError",
        "signupPasswordError",
        "confirmPasswordError",
        "termsError"
      ]);

      const name = document.getElementById("signupName").value.trim();
      const email = document.getElementById("signupEmail").value.trim();
      const phone = document.getElementById("signupPhone").value.trim();
      const password = document.getElementById("signupPassword").value;
      const confirmPassword = document.getElementById("confirmPassword").value;
      const termsAccepted = document.getElementById("acceptTerms").checked;

      let valid = true;

      if (name.length < 2) {
        setError("signupNameError", "Enter your full name.");
        valid = false;
      }

      if (!isValidEmail(email)) {
        setError("signupEmailError", "Enter a valid email address.");
        valid = false;
      }

      if (!/^[0-9]{10}$/.test(phone)) {
        setError("signupPhoneError", "Enter a 10-digit mobile number.");
        valid = false;
      }

      if (password.length < 8) {
        setError(
          "signupPasswordError",
          "Your password must contain at least 8 characters."
        );
        valid = false;
      }

      if (confirmPassword !== password || !confirmPassword) {
        setError("confirmPasswordError", "The passwords do not match.");
        valid = false;
      }

      if (!termsAccepted) {
        setError("termsError", "Please accept the Terms of Service.");
        valid = false;
      }

      if (!valid) {
        setMessage("signupMessage", "Please correct the fields above.", "error");
        return;
      }

      setMessage(
        "signupMessage",
        "Form validation successful! This demo has not created an account. Add a secure backend to register users.",
        "success"
      );

      // Intentionally do not save passwords or personal details
      // in browser storage.
    });
  }
});
