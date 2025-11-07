document.addEventListener("DOMContentLoaded", () => {
  // Navbar scroll effect
  const navbar = document.querySelector(".navbar");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // Back to top button
  const backToTopButton = document.getElementById("back-to-top");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      backToTopButton.classList.add("show");
    } else {
      backToTopButton.classList.remove("show");
    }
  });

  backToTopButton.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  // Mobile Bottom Navigation
  const mobileNavItems = document.querySelectorAll(".mobile-nav-item");

  mobileNavItems.forEach((item) => {
    item.addEventListener("click", function () {
      // Remove active class from all items
      mobileNavItems.forEach((navItem) => {
        navItem.classList.remove("active");
      });

      // Add active class to clicked item
      this.classList.add("active");

      // If it's a hash link, handle smooth scrolling
      const href = this.getAttribute("href");
      if (href.startsWith("#") && href !== "#") {
        const targetElement = document.querySelector(href);
        if (targetElement) {
          const navbarHeight = document.querySelector(".navbar").offsetHeight;
          const mobileNavHeight =
            document.querySelector(".mobile-bottom-nav").offsetHeight;
          const targetPosition =
            targetElement.getBoundingClientRect().top +
            window.pageYOffset -
            navbarHeight -
            20;

          window.scrollTo({
            top: targetPosition,
            behavior: "smooth",
          });
        }
      }
    });
  });

  // Update active nav item based on scroll position
  window.addEventListener("scroll", () => {
    const scrollPosition = window.scrollY;

    // Get all sections
    const sections = document.querySelectorAll("section");

    // Find the current section
    let currentSection = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.offsetHeight;

      if (
        scrollPosition >= sectionTop &&
        scrollPosition < sectionTop + sectionHeight
      ) {
        currentSection = section.getAttribute("id");
      }
    });

    // Update active nav item
    if (currentSection) {
      mobileNavItems.forEach((item) => {
        item.classList.remove("active");
        const href = item.getAttribute("href");
        if (href === `#${currentSection}`) {
          item.classList.add("active");
        }
      });
    }
  });

  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();

        const navbarHeight = document.querySelector(".navbar").offsetHeight;
        const mobileNavHeight = document.querySelector(".mobile-bottom-nav")
          ? document.querySelector(".mobile-bottom-nav").offsetHeight
          : 0;
        const targetPosition =
          targetElement.getBoundingClientRect().top +
          window.pageYOffset -
          navbarHeight -
          20;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });

        // Close mobile menu if open
        const navbarCollapse = document.querySelector(".navbar-collapse");
        if (navbarCollapse.classList.contains("show")) {
          navbarCollapse.classList.remove("show");
        }
      }
    });
  });

  // Hero Slider
  const heroSlides = document.querySelectorAll(".hero-slide");
  const sliderDots = document.querySelectorAll(".slider-dot");
  let currentSlide = 0;
  let slideInterval;

  function showSlide(index) {
    // Hide all slides
    heroSlides.forEach((slide) => {
      slide.classList.remove("active");
    });

    // Remove active class from all dots
    sliderDots.forEach((dot) => {
      dot.classList.remove("active");
    });

    // Show the selected slide and activate corresponding dot
    heroSlides[index].classList.add("active");
    sliderDots[index].classList.add("active");

    currentSlide = index;
  }

  function nextSlide() {
    let next = currentSlide + 1;
    if (next >= heroSlides.length) {
      next = 0;
    }
    showSlide(next);
  }

  // Initialize slider
  if (heroSlides.length > 0) {
    // Start automatic slideshow
    slideInterval = setInterval(nextSlide, 5000);

    // Add click event to dots
    sliderDots.forEach((dot, index) => {
      dot.addEventListener("click", () => {
        clearInterval(slideInterval);
        showSlide(index);
        slideInterval = setInterval(nextSlide, 5000);
      });
    });
<<<<<<< HEAD
  }// Tour Modal
const $ = window.jQuery;

$("#tourModal").on("show.bs.modal", function (event) {
  const button = $(event.relatedTarget);
  const tourName = button.data("tour");
  const modal = $(this);

  // Get the image from the card
  const tourCard = button.closest('.tour-card');
  const cardImage = tourCard.find('img').attr('src');

  // Update modal title and image
  modal.find("#modalTourTitle").text(tourName);
  modal.find("#modalTourImg").attr("src", cardImage);

  // Helper function to set modal contents
function setTourDetails(modal, highlights, description, inclusions) {
  const highlightsList = highlights.map((h) => `<li>${h}</li>`).join("");
  const inclusionsList = inclusions.map((i) => `<li>${i}</li>`).join("");

  modal.find("#modalTourHighlights").html(highlightsList);
  modal.find("#modalTourDescription").text(description);
  modal.find("#modalTourIncludes").html(inclusionsList); // ✅ Correct ID
}

  // Set content per tour
  switch (tourName) {
    case "Stone Town Tour":
      setTourDetails(
        modal,
        [
          "UNESCO World Heritage site tour",
          "Visit the Old Fort, House of Wonders & Slave Market",
          "Explore local spice & souvenir markets",
          "Learn the history of Arab and European influences",
          "See Freddie Mercury's birthplace"
        ],
        "Explore Zanzibar’s historical and cultural capital. Walk the narrow alleys, admire the unique architecture, and learn the deep history of trade, slavery, and culture that shaped the island.",
        [
          "Professional guide",
          "Entrance fees",
          "Bottled water",
          "Hotel pickup/drop-off (Stone Town area only)"
        ]
      );
      break;

    case "Safari Blue":
      setTourDetails(
        modal,
        [
          "Sail on a traditional dhow",
          "Snorkel in coral reefs",
          "Swim in clear turquoise waters",
          "Seafood BBQ lunch on sandbank",
          "Visit Kwale Island"
        ],
        "Safari Blue is Zanzibar’s most famous sea adventure — a full day of snorkeling, sailing, seafood feasting, and exploring the stunning Indian Ocean islands.",
        [
          "Professional guide",
          "Snorkeling gear",
          "Seafood BBQ lunch",
          "Soft drinks and fruits"
          
        ]
      );
      break;

    case "Prison Island Tour":
      setTourDetails(
        modal,
        [
          "Boat trip to Changuu Island",
          "See giant Aldabra tortoises",
          "Swim and snorkel in crystal waters",
          "Explore the old prison ruins"
        ],
        "Discover Prison Island (Changuu), home to giant tortoises and fascinating colonial history. Perfect for swimming and snorkeling near Stone Town.",
        [
          "Boat transport",
          "Entrance fees",
          "Snorkeling gear",
          "Bottled water"
        ]
      );
      break;

    case "Spice Tour":
      setTourDetails(
        modal,
        [
          "Visit local spice plantations",
          "Learn about Zanzibar’s spice heritage",
          "Taste and smell fresh spices",
          "See tropical fruits and medicinal plants"
        ],
        "Zanzibar is known as the 'Spice Island'. On this aromatic tour, experience the scents and flavors that made Zanzibar a global spice hub.",
        [
          "Professional guide",
          "Tasting session",
          "Entrance fees",
          "Transportation (optional)"
        ]
      );
      break;

    case "Jozani Forest":
      setTourDetails(
        modal,
        [
          "See Red Colobus monkeys",
          "Nature walk through mangroves",
          "Learn about conservation efforts",
          "Explore tropical forest trails"
        ],
        "Venture into Jozani Chwaka Bay National Park, home to the endangered Red Colobus monkeys and rich biodiversity.",
        [
          "Park entrance fee",
          "Guided walk",
          "Bottled water"
          
        ]
      );
      break;

    case "Dolphin Tour":
      setTourDetails(
        modal,
        [
          "Swim with dolphins at Kizimkazi",
          "Snorkeling in clear water",
          "Boat ride with local fishermen",
          "Visit a beautiful beach"
        ],
        "Join this thrilling excursion to Kizimkazi and swim alongside wild dolphins in their natural habitat. Perfect for nature and sea lovers.",
        [
          "Boat ride",
          "Snorkeling gear",
          "Guide",
          
        ]
      );
      break;

    case "Nakupenda Sand Bank":
      setTourDetails(
        modal,
        [
          "Relax on Nakupenda Sandbank",
          "Snorkel in turquoise waters",
          "Seafood lunch on the beach",
          "Sunbathe on white sands"
        ],
        "Escape to Nakupenda Sandbank, a pristine paradise just off Stone Town. Swim, snorkel, and unwind on the most beautiful beach in Zanzibar.",
        [
          "Boat trip",
          "Seafood lunch",
          "Snorkeling gear",
          "Water and fruits"
        ]
      );
      break;

    case "Sunset Dhow Cruise":
      setTourDetails(
        modal,
        [
          "Sail on a traditional dhow at sunset",
          "Live Swahili music and drums",
          "Tropical drinks on board",
          "View Stone Town skyline from the sea"
        ],
        "Experience the romance of Zanzibar sunsets aboard a traditional dhow. Enjoy the sea breeze, live music, and magical evening views.",
        [
          "Dhow sailing trip",
          "Snacks and drinks",
          "Live entertainment"
        ]
      );
      break;

    case "Local Village Tour":
      setTourDetails(
        modal,
        [
          "Visit authentic Zanzibari villages",
          "Meet locals and learn daily life",
          "Participate in cultural activities",
          "Taste local food"
        ],
        "Immerse yourself in Zanzibari culture by visiting traditional villages, interacting with locals, and learning about island life.",
        [
          "Guided tour",
          "Cultural activities",
          "Local lunch"
          
        ]
      );
      break;

    case "Cooking Class":
    case "Zanzibar Cooking Class":
      setTourDetails(
        modal,
        [
          "Learn to cook Zanzibari dishes",
          "Visit local market for ingredients",
          "Hands-on spice preparation",
          "Enjoy your own cooked meal"
        ],
        "Cook authentic Zanzibari dishes under guidance of a local chef. Start with market shopping, then prepare and enjoy your flavorful meal.",
        [
          "Cooking class materials",
          "Market visit",
          "Chef instructor",
          "Meal tasting"
        ]
      );
      break;

    case "Mnemba Island":
    case "Mnemba Island Tour":
      setTourDetails(
        modal,
        [
          "Snorkeling at Mnemba Atoll",
          "Spot dolphins",
          "Swim in crystal-clear waters",
          "Relax on the beach"
        ],
        "Visit the famous Mnemba Atoll for world-class snorkeling and dolphin spotting — a must-do ocean experience in Zanzibar.",
        [
          "Boat trip",
          "Snorkeling gear",
          "Guide"
          
        ]
      );
      break;

    case "Serengeti Safari":
      setTourDetails(
        modal,
        [
          "Game drives in Serengeti National Park",
          "Witness the Great Migration (seasonal)",
          "See lions, elephants, zebras, and wildebeest",
          "Stay in safari lodges or camps"
        ],
        "Explore the iconic Serengeti National Park, home to the world’s greatest wildlife spectacle. Experience unforgettable safari adventures.",
        [
          "Park fees",
          "Game drives",
          "Professional guide",
          "Full-board accommodation"
        ]
      );
      break;

    case "Ngorongoro Crater":
      setTourDetails(
        modal,
        [
          "Visit UNESCO-listed Ngorongoro Crater",
          "Game drives in the crater floor",
          "Spot Big Five animals",
          "Picnic lunch in the wild"
        ],
        "Discover Ngorongoro Crater, known as the ‘Garden of Eden’, for its rich wildlife and stunning natural scenery.",
        [
          "Park entry",
          "Safari vehicle",
          "Guide and driver",
          "Meals during safari"
        ]
      );
      break;

    case "Mikumi National Park":
      setTourDetails(
        modal,
        [
          "Game drives in Mikumi",
          "See elephants, lions, zebras, giraffes",
          "Scenic landscapes",
          "Birdwatching opportunities"
        ],
        "Mikumi National Park offers an authentic Tanzanian safari close to Dar es Salaam, ideal for short or multi-day trips.",
        [
          "Park fees",
          "Guide",
          "Transportation",
          "Meals"
        ]
      );
      break;

    case "Mount Kilimanjaro":
      setTourDetails(
        modal,
        [
          "Climb Africa’s highest mountain",
          "Choice of several routes",
          "Experienced mountain guides",
          "Spectacular sunrise from Uhuru Peak"
        ],
        "Challenge yourself to climb Mount Kilimanjaro — the highest peak in Africa and one of the world’s great trekking experiences.",
        [
          "Professional guides and porters",
          "Camping equipment",
          "Meals and water",
          "Park and climbing permits"
        ]
      );
      break;

    case "Mount Meru":
      setTourDetails(
        modal,
        [
          "Climb Tanzania’s second-highest peak",
          "Panoramic views of Kilimanjaro",
          "Wildlife encounters during trek",
          "Experienced climbing team"
        ],
        "Mount Meru offers a shorter, scenic alternative to Kilimanjaro, with forest trails and stunning crater views.",
        [
          "Guides and porters",
          "Accommodation on mountain",
          "Meals during climb",
          "Park permits"
        ]
      );
      break;

    case "Tarangire National Park":
      setTourDetails(
        modal,
        [
          "See large elephant herds",
          "View ancient baobab trees",
          "Game drives and photography",
          "Spot lions, giraffes, zebras"
        ],
        "Tarangire National Park is known for its iconic baobab trees and huge elephant herds — a wildlife photographer’s paradise.",
        [
          "Safari vehicle and driver-guide",
          "Park entry fees",
          "Meals during tour",
          "Bottled water"
        ]
      );
      break;

    default:
      modal.find("#modalTourTitle").text("Tour Details");
      modal.find("#modalTourDescription").text("Please select a valid tour.");
  }
});
=======
  }

  // Tour Modal
  const $ = window.jQuery; // Declare $ as jQuery
  $("#tourModal").on("show.bs.modal", function (event) {
    const button = $(event.relatedTarget);
    const tourName = button.data("tour");
    const modal = $(this);

    // Get the image from the tour card that triggered the modal
    const tourCard = button.closest('.tour-card');
    const cardImage = tourCard.find('img').attr('src');

    // Set tour details based on the selected tour
    modal.find("#modalTourTitle").text(tourName);
    modal.find("#modalTourImg").attr("src", cardImage);

    // Set tour details
    switch (tourName) {
      case "Stone Town Tour":
        setTourDetails(
          modal,
          [
            "UNESCO World Heritage site tour",
            "Visit historical sites like the Old Fort",
            "Explore local markets",
            "Visit the former Slave Market",
            "See the birthplace of Freddie Mercury",
          ],
          "Explore the historical and cultural heart of Zanzibar with our guided Stone Town tour. Walk through narrow alleys, visit historical buildings, and learn about the island's rich history including its past as a major trading hub and the dark history of the slave trade.",
          [
            "Professional English-speaking guide",
            "Bottled water",
            "Entrance fees to historical sites",
            "Hotel pickup and drop-off (Stone Town area) (not included in the price, read more on price page)",
          ]
        );
        break;
      case "Safari Blue":
        setTourDetails(
          modal,
          [
            "Sail on a traditional dhow",
            "Snorkeling in coral reefs",
            "Swim in crystal clear waters",
            "Delicious seafood BBQ lunch",
            "Visit Kwale Island",
          ],
          "Safari Blue is the ultimate sea adventure in Zanzibar. Sail on a traditional dhow to pristine snorkeling spots where you can explore vibrant coral reefs and marine life. Enjoy a delicious seafood BBQ lunch on a beautiful sandbank and relax on the stunning beaches of Kwale Island.",
          [
            "Professional guides",
            "Snorkeling equipment",
            "Seafood BBQ lunch",
            "Fresh tropical fruits",
            "Soft drinks and water",
            "Hotel pickup and drop-off (not included in the price, read more on price page)",
          ]
        );
        break;
      // ... continue with other cases, but remove the tourImage assignments since we're using the card images
      // Continue with all other tour cases, removing the tourImage assignments
    }
  });
>>>>>>> fff214adc799c92e54c3ff46b0cdfe8f80b83d14

  function setTourDetails(modal, highlights, description, includes) {
    // Set highlights
    const highlightsList = modal.find("#modalTourHighlights");
    highlightsList.empty();
    highlights.forEach((highlight) => {
      highlightsList.append(`<li>${highlight}</li>`);
    });

    // Set description
    modal.find("#modalTourDescription").text(description);

    // Set includes
    const includesList = modal.find("#modalTourIncludes");
    includesList.empty();
    includes.forEach((item) => {
      includesList.append(`<li>${item}</li>`);
    });
  }

  // Review System
  const reviewForm = document.getElementById("reviewForm");
  const submitReviewBtn = document.getElementById("submitReview");

  // Handle star rating selection
  if (document.querySelector(".rating-input")) {
    const stars = document.querySelectorAll(".rating-input i");
    const ratingInput = document.getElementById("reviewRating");

    function highlightStars(rating) {
      stars.forEach((star) => {
        const starRating = star.getAttribute("data-rating");
        if (starRating <= rating) {
          star.classList.remove("far");
          star.classList.add("fas");
        } else {
          star.classList.remove("fas");
          star.classList.add("far");
        }
      });
    }

    stars.forEach((star) => {
      star.addEventListener("mouseover", function () {
        const rating = this.getAttribute("data-rating");
        highlightStars(rating);
      });

      star.addEventListener("mouseout", () => {
        const rating = ratingInput.value;
        highlightStars(rating);
      });

      star.addEventListener("click", function () {
        const rating = this.getAttribute("data-rating");
        ratingInput.value = rating;
        highlightStars(rating);
      });
    });
  }

  // Handle review submission
  if (submitReviewBtn) {
    submitReviewBtn.addEventListener("click", () => {
      if (reviewForm.checkValidity()) {
        const name = document.getElementById("reviewName").value;
        const email = document.getElementById("reviewEmail").value;
        const tour = document.getElementById("reviewTour").value;
        const rating = document.getElementById("reviewRating").value;
        const reviewText = document.getElementById("reviewText").value;

        if (rating === "0") {
          showNotification("Please select a rating", "error");
          return;
        }

        // In a real application, this would send the review to a server
        // For now, we'll just show a success message and close the modal
        showNotification(
          "Thank you for your review! It will be published after moderation.",
          "success"
        );

        // Save review to localStorage for demonstration purposes
        saveReview({
          name,
          email,
          tour,
          rating,
          reviewText,
          date: new Date().toISOString(),
        });

        // Close the modal
        $("#reviewModal").modal("hide");

        // Reset the form
        reviewForm.reset();
        if (document.querySelector(".rating-input")) {
          const stars = document.querySelectorAll(".rating-input i");
          stars.forEach((star) => {
            star.classList.remove("fas");
            star.classList.add("far");
          });
        }
      } else {
        reviewForm.reportValidity();
      }
    });
  }

  // Save review to localStorage
  function saveReview(review) {
    const reviews = JSON.parse(localStorage.getItem("tourReviews") || "[]");
    reviews.push(review);
    localStorage.setItem("tourReviews", JSON.stringify(reviews));
  }

  // Form submission with AJAX
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      // Basic form validation
      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      const message = document.getElementById("message").value;
      const tour = document.getElementById("tour").value;

      if (!name || !email || !message) {
        showNotification("Please fill in all required fields", "error");
        return;
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showNotification("Please enter a valid email address", "error");
        return;
      }

      // Show loading state
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML =
        '<i class="fas fa-spinner fa-spin mr-2"></i> Sending...';

      // Prepare form data
      const formData = new FormData(contactForm);

      // Submit form using fetch API
      fetch(contactForm.action, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      })
        .then((response) => {
          if (response.ok) {
            return response.json();
          } else {
            throw new Error("Network response was not ok");
          }
        })
        .then((data) => {
          // Success - clear form and show success message
          contactForm.reset();
          showNotification(
            "Thank you! Your message has been sent successfully.",
            "success"
          );

          // Save submission to localStorage for admin dashboard
          const submission = {
            id: "c" + Date.now(),
            date: new Date().toISOString(),
            name: name,
            email: email,
            subject: tour !== "General Inquiry" ? tour : "General Inquiry",
            message: message,
            tour: tour,
            status: "unread",
            notes: [],
          };

          saveSubmission(submission, "contact");

          // Add this line to send email notification
          sendEmailNotification("contact", submission);
        })
        .catch((error) => {
          // Error - show error message
          showNotification(
            "Oops! There was a problem sending your message. Please try again.",
            "error"
          );
          console.error("Error:", error);
        })
        .finally(() => {
          // Reset button state
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnText;
        });
    });
  }

  // Save submission to localStorage for admin dashboard
  function saveSubmission(submission, type) {
    let submissions = [];

    if (type === "contact") {
      submissions = JSON.parse(
        localStorage.getItem("contactSubmissions") || "[]"
      );
      submissions.push(submission);
      localStorage.setItem("contactSubmissions", JSON.stringify(submissions));
    } else if (type === "booking") {
      submissions = JSON.parse(
        localStorage.getItem("bookingSubmissions") || "[]"
      );
      submissions.push(submission);
      localStorage.setItem("bookingSubmissions", JSON.stringify(submissions));
    }
  }

  // Add this function to the script.js file, after the saveSubmission function

  // Send email notification for new submissions
  async function sendEmailNotification(type, data) {
    try {
      // Check if email notifications are enabled
      const emailSettings = JSON.parse(
        localStorage.getItem("emailSettings") || "{}"
      );

      if (!emailSettings.enabled) {
        return; // Email notifications are disabled
      }

      // Check if this type of notification is enabled
      if (type === "contact" && !emailSettings.contactEnabled) {
        return;
      }

      if (type === "booking" && !emailSettings.bookingEnabled) {
        return;
      }

      // Send notification to API endpoint
      const response = await fetch(
        "https://your-api-endpoint.com/api/send-notification",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            type,
            data,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        console.error("Failed to send email notification:", result.error);
      }
    } catch (error) {
      console.error("Error sending email notification:", error);
    }
  }

  // Notification function
  window.showNotification = (message, type = "success") => {
    const notification = document.createElement("div");
    notification.className = `notification ${type}`;
    notification.innerHTML = `<i class="fas ${
      type === "success" ? "fa-check-circle" : "fa-exclamation-circle"
    }"></i> ${message}`;
    document.body.appendChild(notification);

    setTimeout(() => {
      notification.classList.add("show");
    }, 100);

    setTimeout(() => {
      notification.classList.remove("show");
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 500);
    }, 5000);
  };

  // Language switcher
  window.changeLanguage = (lang) => {
    const currentLang = document.getElementById("current-language");
    const langMap = {
      en: "EN",
      fr: "FR",
      pl: "PL",
      sw: "SW",
    };

    if (currentLang) {
      currentLang.textContent = langMap[lang];
    }

    // In a real application, this would load translated content
    // This is just a simulation for demonstration purposes
    showNotification(`Language changed to ${getLanguageName(lang)}`, "success");

    // Save language preference to localStorage
    localStorage.setItem("preferredLanguage", lang);
  };

  function getLanguageName(code) {
    const languages = {
      en: "English",
      fr: "French",
      pl: "Polish",
      sw: "Swahili",
    };
    return languages[code] || "Unknown";
  }

  // Tour booking function
  window.bookTour = (tourName) => {
    // Redirect to booking page with tour pre-selected
    window.location.href = `booking.html?tour=${encodeURIComponent(tourName)}`;
  };

  // Check for URL parameters (for booking page)
  function getUrlParameter(name) {
    name = name.replace(/[[]/, "\\[").replace(/[\]]/, "\\]");
    const regex = new RegExp("[\\?&]" + name + "=([^&#]*)");
    const results = regex.exec(location.search);
    return results === null
      ? ""
      : decodeURIComponent(results[1].replace(/\+/g, " "));
  }

  // Pre-select tour if coming from main page
  const tourParam = getUrlParameter("tour");
  if (tourParam && document.getElementById("tourType")) {
    const tourSelect = document.getElementById("tourType");
    for (let i = 0; i < tourSelect.options.length; i++) {
      if (tourSelect.options[i].value === tourParam) {
        tourSelect.selectedIndex = i;
        break;
      }
    }
  }

  // Add CSS for notifications
  const style = document.createElement("style");
  style.textContent = `
    .notification {
      position: fixed;
      bottom: 20px;
      left: 20px;
      padding: 15px 25px;
      border-radius: 5px;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
      display: flex;
      align-items: center;
      z-index: 9999;
      transform: translateY(100px);
      opacity: 0;
      transition: all 0.3s ease;
    }
    
    .notification.show {
      transform: translateY(0);
      opacity: 1;
    }
    
    .notification i {
      margin-right: 10px;
      font-size: 1.2rem;
    }
    
    .notification.success {
      background-color: #d4af37;
      color: #212529;
    }
    
    .notification.error {
      background-color: #dc3545;
      color: white;
    }
  `;
  document.head.appendChild(style);

  // Image lazy loading
  if ("loading" in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach((img) => {
      img.src = img.dataset.src;
    });
  } else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement("script");
    script.src =
      "https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js";
    document.body.appendChild(script);
  }

  // Initialize Bootstrap (if not already initialized)
  let bootstrap = window.bootstrap;
  if (typeof bootstrap === "undefined") {
    bootstrap = {}; // Or load it some other way, e.g., using import
  }

  // Add admin dashboard link to footer
  const footerLinks = document.querySelectorAll(".footer-links");
  if (footerLinks.length > 0) {
    const adminLinkItem = document.createElement("li");
    const adminLink = document.createElement("a");
    adminLink.href = "admin/index.html";
    adminLink.textContent = "Admin Dashboard";
    adminLinkItem.appendChild(adminLink);
    footerLinks[0].appendChild(adminLinkItem);
  }
});

// Check for saved language preference on page load
document.addEventListener("DOMContentLoaded", () => {
  const savedLanguage = localStorage.getItem("preferredLanguage");
  if (savedLanguage) {
    changeLanguage(savedLanguage);
  }
});
// script.js
window.addEventListener("scroll", function () {
  const nav = document.querySelector(".navbar");
  nav.classList.toggle("scrolled", window.scrollY > 50);
});
// JavaScript to toggle the menu on small screens
async function loadReviews() {
  const { data: reviews, error } = await supabase
    .from('reviews')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error("Error loading reviews:", error.message);
    return;
  }

  reviews.forEach((rev) => {
    const item = `<div><strong>${rev.name}</strong>: ${rev.review} (${rev.rating} stars)</div>`;
    document.getElementById("reviewDisplay").innerHTML += item;
  });
}

loadReviews();

// Initialize AOS Animation Library
AOS.init({
    duration: 800,
    easing: 'ease-in-out',
    once: true,
    offset: 100
});

// Initialize Flatpickr Date Picker
document.addEventListener('DOMContentLoaded', function() {
    // Initialize date picker with minimum date as tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    flatpickr("#tourDate", {
        minDate: tomorrow,
        dateFormat: "Y-m-d",
        altInput: true,
        altFormat: "F j, Y",
        disableMobile: "true"
    });

    // Form handling
    const bookingForm = document.getElementById('bookingForm');
    const tourType = document.getElementById('tourType');
    const climbingExperienceGroup = document.getElementById('climbingExperienceGroup');
    const accommodationYes = document.getElementById('accommodationYes');
    const accommodationNo = document.getElementById('accommodationNo');
    const accommodationOptions = document.getElementById('accommodationOptions');

    // Show/hide climbing experience based on tour selection
    if (tourType) {
        tourType.addEventListener('change', function() {
            const selectedTour = this.value.toLowerCase();
            if (selectedTour.includes('kilimanjaro') || selectedTour.includes('mount meru')) {
                climbingExperienceGroup.classList.remove('d-none');
            } else {
                climbingExperienceGroup.classList.add('d-none');
            }
        });
    }

    // Show/hide accommodation options
    if (accommodationYes && accommodationNo) {
        accommodationYes.addEventListener('change', function() {
            if (this.checked) {
                accommodationOptions.classList.remove('d-none');
            }
        });

        accommodationNo.addEventListener('change', function() {
            if (this.checked) {
                accommodationOptions.classList.add('d-none');
            }
        });
    }

    // Form validation and submission
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm()) {
                // Show loading state
                const submitBtn = this.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Sending...';
                submitBtn.disabled = true;

                // Collect form data
                const formData = new FormData(this);
                const formObject = {};
                formData.forEach((value, key) => {
                    formObject[key] = value;
                });

                // Send to Formspree
                fetch(this.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                })
                .then(response => response.json())
                .then(data => {
                    if (data.ok) {
                        showToast('Success!', 'Your booking request has been sent successfully.', 'success');
                        bookingForm.reset();
                    } else {
                        throw new Error('Network response was not ok');
                    }
                })
                .catch(error => {
                    showToast('Error!', 'There was a problem sending your booking request. Please try again.', 'error');
                })
                .finally(() => {
                    // Reset button state
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                });
            }
        });
    }
});

// Form validation function
function validateForm() {
    let isValid = true;
    const requiredFields = document.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            isValid = false;
            field.classList.add('is-invalid');
            
            // Add error message
            let errorDiv = field.nextElementSibling;
            if (!errorDiv || !errorDiv.classList.contains('invalid-feedback')) {
                errorDiv = document.createElement('div');
                errorDiv.className = 'invalid-feedback';
                field.parentNode.appendChild(errorDiv);
            }
            errorDiv.textContent = 'This field is required';
        } else {
            field.classList.remove('is-invalid');
            const errorDiv = field.nextElementSibling;
            if (errorDiv && errorDiv.classList.contains('invalid-feedback')) {
                errorDiv.remove();
            }
        }
    });

    // Validate email format
    const emailField = document.getElementById('email');
    if (emailField && emailField.value.trim()) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailField.value.trim())) {
            isValid = false;
            emailField.classList.add('is-invalid');
            let errorDiv = emailField.nextElementSibling;
            if (!errorDiv || !errorDiv.classList.contains('invalid-feedback')) {
                errorDiv = document.createElement('div');
                errorDiv.className = 'invalid-feedback';
                emailField.parentNode.appendChild(errorDiv);
            }
            errorDiv.textContent = 'Please enter a valid email address';
        }
    }

    // Validate phone number
    const phoneField = document.getElementById('phone');
    if (phoneField && phoneField.value.trim()) {
        const phoneRegex = /^\+?[\d\s-]{8,}$/;
        if (!phoneRegex.test(phoneField.value.trim())) {
            isValid = false;
            phoneField.classList.add('is-invalid');
            let errorDiv = phoneField.nextElementSibling;
            if (!errorDiv || !errorDiv.classList.contains('invalid-feedback')) {
                errorDiv = document.createElement('div');
                errorDiv.className = 'invalid-feedback';
                phoneField.parentNode.appendChild(errorDiv);
            }
            errorDiv.textContent = 'Please enter a valid phone number';
        }
    }

    return isValid;
}

// Toast notification function
function showToast(title, message, type = 'success') {
    const toastEl = document.getElementById('downloadToast');
    const toast = new bootstrap.Toast(toastEl);
    const toastBody = toastEl.querySelector('.toast-body');
    
    // Set toast color based on type
    toastEl.className = `toast align-items-center text-white border-0 bg-${type}`;
    
    // Update toast content
    toastBody.innerHTML = `<strong>${title}</strong><br>${message}`;
    
    toast.show();
}

// Download function
function startDownload() {
    showToast('Download Started', 'Your download will begin shortly...', 'success');

    setTimeout(() => {
        const link = document.createElement('a');
        link.href = "https://drive.google.com/drive/folders/1iwYmJteUnch_UVFLprFyeKK3GwDOgHZ2?usp=drive_link";
        link.target = "_blank"; // Open in new tab
        link.download = "booking-info.pdf";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }, 1000);
}

// Language switcher
function changeLanguage(lang) {
    const currentLang = document.getElementById('current-language');
    if (currentLang) {
        currentLang.textContent = lang.toUpperCase();
    }
    
    // Update URL without page reload
    const currentUrl = window.location.href;
    const newUrl = currentUrl.split('?')[0] + '?lang=' + lang;
    window.history.pushState({ lang: lang }, '', newUrl);
}

// Back to top button functionality
document.addEventListener('DOMContentLoaded', function() {
    const backToTopButton = document.getElementById('back-to-top');
    
    if (backToTopButton) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopButton.classList.add('show');
            } else {
                backToTopButton.classList.remove('show');
            }
        });

        backToTopButton.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});

// Handle form field interactions
document.addEventListener('DOMContentLoaded', function() {
    // Add animation to form fields when focused
    const formFields = document.querySelectorAll('.form-control');
    formFields.forEach(field => {
        field.addEventListener('focus', function() {
            this.closest('.form-group').classList.add('focused');
        });
        
        field.addEventListener('blur', function() {
            if (!this.value) {
                this.closest('.form-group').classList.remove('focused');
            }
        });
        
        // Initialize with focused class if field has value
        if (field.value) {
            field.closest('.form-group').classList.add('focused');
        }
    });

    // Number input controls
    const numberInputs = document.querySelectorAll('input[type="number"]');
    numberInputs.forEach(input => {
        input.addEventListener('keydown', function(e) {
            // Allow only numbers, backspace, delete, and arrow keys
            if (!((e.keyCode > 47 && e.keyCode < 58) || // numbers
                  (e.keyCode > 95 && e.keyCode < 106) || // numpad
                  e.keyCode === 8 || // backspace
                  e.keyCode === 46 || // delete
                  (e.keyCode >= 37 && e.keyCode <= 40))) { // arrows
                e.preventDefault();
            }
        });
    });
<<<<<<< HEAD
})

document.addEventListener('DOMContentLoaded', () => {
  const wrapper = document.querySelector('.news-wrapper');
  const prevBtn = document.querySelector('.news-prev');
  const nextBtn = document.querySelector('.news-next');

  let scrollAmount = 0;
  const scrollStep = 340; // width of one card including margin

  nextBtn.addEventListener('click', () => {
    wrapper.scrollBy({ left: scrollStep, behavior: 'smooth' });
  });

  prevBtn.addEventListener('click', () => {
    wrapper.scrollBy({ left: -scrollStep, behavior: 'smooth' });
  });

  // Auto scroll every 5 seconds
  setInterval(() => {
    wrapper.scrollBy({ left: scrollStep, behavior: 'smooth' });
  }, 5000);
});

=======
});
>>>>>>> fff214adc799c92e54c3ff46b0cdfe8f80b83d14
