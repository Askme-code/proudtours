document.addEventListener("DOMContentLoaded", () => {
  // Initialize date picker
  flatpickr(".datepicker", {
    minDate: "today",
    dateFormat: "Y-m-d",
    disableMobile: "true",
  })

  // Show/hide accommodation options based on selection
  const accommodationYes = document.getElementById("accommodationYes")
  const accommodationNo = document.getElementById("accommodationNo")
  const accommodationOptions = document.getElementById("accommodationOptions")

  if (accommodationYes && accommodationNo && accommodationOptions) {
    accommodationYes.addEventListener("change", function () {
      if (this.checked) {
        accommodationOptions.classList.remove("d-none")
      }
    })

    accommodationNo.addEventListener("change", function () {
      if (this.checked) {
        accommodationOptions.classList.add("d-none")
      }
    })
  }

  // Form validation and AJAX submission
  const bookingForm = document.getElementById("bookingForm")
  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault()

      // Basic form validation
      const firstName = document.getElementById("firstName").value
      const lastName = document.getElementById("lastName").value
      const email = document.getElementById("email").value
      const phone = document.getElementById("phone").value
      const tourType = document.getElementById("tourType").value
      const tourDate = document.getElementById("tourDate").value
      const adults = document.getElementById("adults").value
      const termsCheck = document.getElementById("termsCheck").checked

      if (!firstName || !lastName || !email || !phone || !tourType || !tourDate || !adults || !termsCheck) {
        showNotification("Please fill in all required fields", "error")
        return
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(email)) {
        showNotification("Please enter a valid email address", "error")
        return
      }

      // Show loading state
      const submitBtn = bookingForm.querySelector('button[type="submit"]')
      const originalBtnText = submitBtn.innerHTML
      submitBtn.disabled = true
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Processing...'

      // Prepare form data
      const formData = new FormData(bookingForm)

      // Submit form using fetch API
      fetch(bookingForm.action, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      })
        .then((response) => {
          if (response.ok) {
            return response.json()
          } else {
            throw new Error("Network response was not ok")
          }
        })
        .then((data) => {
          // Success - clear form and show success message
          bookingForm.reset()
          showNotification(
            "Thank you for your booking request! We will contact you shortly to confirm your tour.",
            "success"
          )

          // Scroll to top of form
          const formContainer = document.querySelector(".booking-form-container")
          if (formContainer) {
            formContainer.scrollIntoView({ behavior: "smooth" })
          }
        })
        .catch((error) => {
          // Error - show error message
          showNotification(
            "Oops! There was a problem submitting your booking. Please try again or contact us directly.",
            "error"
          )
          console.error("Error:", error)
        })
        .finally(() => {
          // Reset button state
          submitBtn.disabled = false
          submitBtn.innerHTML = originalBtnText
        })
    })
  }

  // Update form based on tour selection
  const tourTypeSelect = document.getElementById("tourType")
  const tourDurationSelect = document.getElementById("tourDuration")

  if (tourTypeSelect && tourDurationSelect) {
    tourTypeSelect.addEventListener("change", function () {
      const selectedTour = this.value

      // Set appropriate default duration based on tour type
      if (
        selectedTour === "Prison Island Tour" ||
        selectedTour === "Stone Town Tour" ||
        selectedTour === "Spice Tour" ||
        selectedTour === "Jozani Forest"
      ) {
        tourDurationSelect.value = "Half Day"
      } else if (selectedTour === "Safari Blue" || selectedTour === "Dolphin Tour") {
        tourDurationSelect.value = "Full Day"
      } else if (selectedTour === "Serengeti Safari" || selectedTour === "Ngorongoro Crater") {
        tourDurationSelect.value = "3 Days"
      }

      // Show/hide climbing experience field
      const climbingExperience = document.getElementById("climbingExperienceGroup")
      if (climbingExperience) {
        if (selectedTour === "Mount Kilimanjaro" || selectedTour === "Mount Meru") {
          climbingExperience.classList.remove("d-none")
        } else {
          climbingExperience.classList.add("d-none")
        }
      }
    })
  }

  // Helper function to show notifications
  function showNotification(message, type = "success") {
    const notification = document.createElement("div")
    notification.className = `notification ${type}`
    notification.innerHTML = `<i class="fas ${
      type === "success" ? "fa-check-circle" : "fa-exclamation-circle"
    }"></i> ${message}`
    document.body.appendChild(notification)

    setTimeout(() => {
      notification.classList.add("show")
    }, 100)

    setTimeout(() => {
      notification.classList.remove("show")
      setTimeout(() => {
        document.body.removeChild(notification)
      }, 500)
    }, 5000)
  }

  // Download functionality
  window.startDownload = function() {
    // Redirect to Google Drive link
    window.open("https://drive.google.com/file/d/1qvQei8ZtQO2qgH3z268DkdoDFUw7WV54/view?usp=drive_link", "_blank");
    
    // Show success toast
    const toast = new bootstrap.Toast(document.getElementById('downloadToast'));
    toast.show();
  }
})
