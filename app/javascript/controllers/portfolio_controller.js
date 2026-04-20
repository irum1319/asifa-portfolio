import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  connect() {
    this.setupNavbar()
    this.setupMobileNav()
    this.setupScrollAnimations()
    this.setupContactForm()
    this.setupActiveNav()
  }

  setupNavbar() {
    const navbar = document.getElementById("navbar")
    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) {
        navbar.classList.add("scrolled")
      } else {
        navbar.classList.remove("scrolled")
      }
    })
  }

  setupMobileNav() {
    const toggle = document.getElementById("nav-toggle")
    const links = document.getElementById("nav-links")

    if (toggle && links) {
      toggle.addEventListener("click", () => {
        toggle.classList.toggle("open")
        links.classList.toggle("open")
      })

      links.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
          toggle.classList.remove("open")
          links.classList.remove("open")
        })
      })
    }
  }

  setupScrollAnimations() {
    const animatedElements = document.querySelectorAll("[data-animate]")

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add("visible")
          }, index * 100)
          observer.unobserve(entry.target)
        }
      })
    }, {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px"
    })

    animatedElements.forEach(el => observer.observe(el))
  }

  setupActiveNav() {
    const sections = document.querySelectorAll("section[id]")
    const navLinks = document.querySelectorAll(".nav-link")

    window.addEventListener("scroll", () => {
      let current = ""
      sections.forEach(section => {
        const sectionTop = section.offsetTop - 100
        if (window.scrollY >= sectionTop) {
          current = section.getAttribute("id")
        }
      })

      navLinks.forEach(link => {
        link.classList.remove("active")
        if (link.getAttribute("href") === `#${current}`) {
          link.classList.add("active")
        }
      })
    })
  }

  setupContactForm() {
    const form = document.getElementById("contact-form")
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault()
        const btn = form.querySelector("button[type='submit']")
        const originalText = btn.textContent
        btn.textContent = "Message Sent!"
        btn.style.background = "#22c55e"
        setTimeout(() => {
          btn.textContent = originalText
          btn.style.background = ""
          form.reset()
        }, 2000)
      })
    }
  }
}
