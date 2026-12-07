/* =========================================================
   AUTOPRIME DEALER — MAIN.JS
   Gambar: URL Unsplash (stabil, sesuai tipe kendaraan)
   ========================================================= */

(function () {
  "use strict";

  /* =======================================================
     0. UTIL: FORMAT RUPIAH
     ======================================================= */
  function formatRupiah(value) {
    var number = Number(value) || 0;
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(number);
  }

  /* =======================================================
     1. NOTIFICATION SYSTEM (TOAST)
     ======================================================= */
  function ensureNotifContainer() {
    var container = document.getElementById("notifContainer");
    if (!container) {
      container = document.createElement("div");
      container.id = "notifContainer";
      container.className = "notif-container";
      container.setAttribute("aria-live", "polite");
      container.setAttribute("aria-atomic", "false");
      document.body.appendChild(container);
    }
    return container;
  }

  function showNotification(message, type, duration) {
    type = type || "info";
    duration = typeof duration === "number" ? duration : 6500;

    var container = ensureNotifContainer();
    var notif = document.createElement("div");
    notif.className = "notif notif--" + type;
    notif.setAttribute("role", "status");

    var icons = { info: "ℹ", success: "✓", warning: "⚠", promo: "🔥" };
    var iconEl = document.createElement("span");
    iconEl.className = "notif-icon";
    iconEl.textContent = icons[type] || "ℹ";

    var textEl = document.createElement("span");
    textEl.className = "notif-text";
    textEl.innerHTML = message;

    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "notif-close";
    closeBtn.setAttribute("aria-label", "Tutup notifikasi");
    closeBtn.textContent = "×";

    notif.appendChild(iconEl);
    notif.appendChild(textEl);
    notif.appendChild(closeBtn);
    container.appendChild(notif);

    window.requestAnimationFrame(function () {
      notif.classList.add("notif--show");
    });

    var dismissTimer = null;

    function dismiss() {
      if (!notif.parentNode) return;
      if (dismissTimer) clearTimeout(dismissTimer);
      notif.classList.remove("notif--show");
      notif.classList.add("notif--hide");
      setTimeout(function () {
        if (notif.parentNode) notif.parentNode.removeChild(notif);
      }, 320);
    }

    closeBtn.addEventListener("click", dismiss);
    if (duration > 0) dismissTimer = setTimeout(dismiss, duration);
  }

  window.AutoPrimeNotif = { show: showNotification };

  document.addEventListener("DOMContentLoaded", function () {
    var pathname = window.location.pathname || "/";
    var filename = pathname.substring(pathname.lastIndexOf("/") + 1) || "index.html";
    var pageKey = filename.replace(".html", "") || "index";

    var pageNotifs = {
      index: { type: "promo", msg: "<strong>Promo Spesial!</strong> DP mulai 10% + gratis service 4x. Berlaku hingga akhir bulan." },
      katalog: { type: "info", msg: "<strong>15 unit</strong> tersedia hari ini. Gunakan filter di samping untuk menemukan kendaraan impian Anda." },
      kredit: { type: "success", msg: "Simulasi kredit gratis. Persetujuan rata-rata <strong>1x24 jam</strong> melalui 12 mitra leasing." },
      "test-drive": { type: "warning", msg: "Slot test drive akhir pekan <strong>terbatas</strong>. Booking sekarang sebelum kehabisan!" },
      kontak: { type: "info", msg: "Customer service online <strong>08.00 – 20.00 WIB</strong>. Kami siap membantu Anda." },
    };

    var config = pageNotifs[pageKey] || pageNotifs.index;
    setTimeout(function () {
      showNotification(config.msg, config.type, 7000);
    }, 1100);
  });

  /* =======================================================
     2. MOBILE NAVBAR TOGGLE
     ======================================================= */
  var navToggle = document.getElementById("navToggle");
  var mainNav = document.getElementById("mainNav");

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* =======================================================
     3. QUICK FILTER DI BERANDA
     ======================================================= */
  var quickFilterForm = document.getElementById("quickFilterForm");

  if (quickFilterForm) {
    quickFilterForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var jenis = document.getElementById("qfJenis").value;
      var kondisi = document.getElementById("qfKondisi").value;
      var harga = document.getElementById("qfHarga").value;

      var params = new URLSearchParams();
      if (jenis && jenis !== "Semua") params.set("jenis", jenis);
      if (kondisi && kondisi !== "Semua") params.set("kondisi", kondisi);
      if (harga) params.set("maxHarga", harga);

      var query = params.toString();
      window.location.href = "katalog.html" + (query ? "?" + query : "");
    });
  }

  /* =======================================================
     4. DATA KENDARAAN — SEMUA URL UNSPLASH (STABIL)
     ======================================================= */
  var vehicles = [
    {
      id: 1,
      name: "Toyota Avanza 1.5 G",
      brand: "Toyota",
      type: "Mobil",
      condition: "Baru",
      transmission: "Matik",
      year: 2024,
      price: 265000000,
      label: "MPV",
      badge: "Promo",
      image: "https://images.unsplash.com/photo-1550355291-bbee04a92027?w=800&q=80",
    },
    {
      id: 2,
      name: "Honda HR-V 1.5 SE",
      brand: "Honda",
      type: "Mobil",
      condition: "Baru",
      transmission: "Matik",
      year: 2024,
      price: 385000000,
      label: "SUV",
      badge: "Baru",
      image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&q=80",
    },
    {
      id: 3,
      name: "Yamaha NMAX 155",
      brand: "Yamaha",
      type: "Motor",
      condition: "Baru",
      transmission: "Matik",
      year: 2024,
      price: 32500000,
      label: "Skutik",
      badge: "Promo",
      image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=800&q=80",
    },
    {
      id: 4,
      name: "Toyota Kijang Innova Zenix",
      brand: "Toyota",
      type: "Mobil",
      condition: "Baru",
      transmission: "Matik",
      year: 2023,
      price: 495000000,
      label: "MPV",
      badge: "Baru",
      image: "https://images.unsplash.com/photo-1550355291-bbee04a92027?w=800&q=80",
    },
    {
      id: 5,
      name: "Mitsubishi Xpander Ultimate",
      brand: "Mitsubishi",
      type: "Mobil",
      condition: "Baru",
      transmission: "Matik",
      year: 2024,
      price: 315000000,
      label: "MPV",
      badge: "Baru",
      image: "https://images.unsplash.com/photo-1550355291-bbee04a92027?w=800&q=80",
    },
    {
      id: 6,
      name: "Honda Vario 160 CBS",
      brand: "Honda",
      type: "Motor",
      condition: "Baru",
      transmission: "Matik",
      year: 2024,
      price: 28500000,
      label: "Skutik",
      badge: "Promo",
      image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800&q=80",
    },
    {
      id: 7,
      name: "Suzuki Ertiga GX",
      brand: "Suzuki",
      type: "Mobil",
      condition: "Baru",
      transmission: "Manual",
      year: 2024,
      price: 245000000,
      label: "MPV",
      badge: "Baru",
      image: "https://images.unsplash.com/photo-1550355291-bbee04a92027?w=800&q=80",
    },
    {
      id: 8,
      name: "Kawasaki Ninja 250",
      brand: "Kawasaki",
      type: "Motor",
      condition: "Bekas",
      transmission: "Manual",
      year: 2021,
      price: 55000000,
      label: "Sport",
      badge: "Bekas",
      image: "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?w=800&q=80",
    },
    {
      id: 9,
      name: "Honda BeAT CBS",
      brand: "Honda",
      type: "Motor",
      condition: "Baru",
      transmission: "Matik",
      year: 2024,
      price: 18500000,
      label: "Skutik",
      badge: "Baru",
      image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800&q=80",
    },
    {
      id: 10,
      name: "Toyota Rush 1.5 G",
      brand: "Toyota",
      type: "Mobil",
      condition: "Bekas",
      transmission: "Manual",
      year: 2021,
      price: 215000000,
      label: "SUV",
      badge: "Bekas",
      image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80",
    },
    {
      id: 11,
      name: "Mitsubishi Pajero Sport Dakar",
      brand: "Mitsubishi",
      type: "Mobil",
      condition: "Bekas",
      transmission: "Matik",
      year: 2020,
      price: 465000000,
      label: "SUV",
      badge: "Bekas",
      image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=80",
    },
    {
      id: 12,
      name: "Yamaha Mio",
      brand: "Yamaha",
      type: "Motor",
      condition: "Baru",
      transmission: "Matik",
      year: 2024,
      price: 17500000,
      label: "Skutik",
      badge: "Promo",
      image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=800&q=80",
    },
    {
      id: 13,
      name: "Toyota Agya 1.0 G",
      brand: "Toyota",
      type: "Mobil",
      condition: "Baru",
      transmission: "Matik",
      year: 2024,
      price: 175000000,
      label: "Hatchback",
      badge: "Baru",
      image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80",
    },
    {
      id: 14,
      name: "Yamaha Fazzio",
      brand: "Yamaha",
      type: "Motor",
      condition: "Baru",
      transmission: "Matik",
      year: 2024,
      price: 27500000,
      label: "Skutik",
      badge: "Baru",
      image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=800&q=80",
    },
    {
      id: 15,
      name: "Yamaha XSR 155",
      brand: "Yamaha",
      type: "Motor",
      condition: "Bekas",
      transmission: "Manual",
      year: 2022,
      price: 78500000,
      label: "Sport",
      badge: "Bekas",
      image: "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?w=800&q=80",
    },
  ];

  /* =======================================================
     5. KATALOG KENDARAAN INTERAKTIF
     ======================================================= */
  var catalogGrid = document.getElementById("catalogGrid");
  var brandFilters = document.getElementById("brandFilters");
  var priceRange = document.getElementById("priceRange");
  var priceValue = document.getElementById("priceValue");
  var resultCount = document.getElementById("resultCount");
  var pagination = document.getElementById("pagination");
  var sortBy = document.getElementById("sortBy");
  var resetFilter = document.getElementById("resetFilter");

  if (catalogGrid) {
    var PER_PAGE = 6;
    var currentPage = 1;
    var selectedBrands = new Set();

    var brands = Array.from(
      new Set(
        vehicles.map(function (v) {
          return v.brand;
        }),
      ),
    ).sort();

    if (brandFilters) {
      brandFilters.innerHTML = brands
        .map(function (brand) {
          return '<label class="check">' + '<input type="checkbox" name="merek" value="' + brand + '" /> ' + brand + "</label>";
        })
        .join("");
    }

    function getRadioValue(name) {
      var checked = document.querySelector('input[name="' + name + '"]:checked');
      return checked ? checked.value : "Semua";
    }

    function getMaxPrice() {
      return priceRange ? Number(priceRange.value) : 600000000;
    }

    function updatePriceLabel() {
      if (priceRange && priceValue) {
        var valueInMillions = Math.round(Number(priceRange.value) / 1000000);
        priceValue.textContent = "Rp " + valueInMillions + " jt";
      }
    }

    function filterVehicles() {
      var kategori = getRadioValue("kategori");
      var kondisi = getRadioValue("kondisi");
      var transmisi = getRadioValue("transmisi");
      var maxPrice = getMaxPrice();

      return vehicles.filter(function (vehicle) {
        var matchKategori = kategori === "Semua" || vehicle.type === kategori;
        var matchKondisi = kondisi === "Semua" || vehicle.condition === kondisi;
        var matchTransmisi = transmisi === "Semua" || vehicle.transmission === transmisi;
        var matchBrand = selectedBrands.size === 0 || selectedBrands.has(vehicle.brand);
        var matchPrice = vehicle.price <= maxPrice;
        return matchKategori && matchKondisi && matchTransmisi && matchBrand && matchPrice;
      });
    }

    function sortVehicles(list) {
      var mode = sortBy ? sortBy.value : "default";
      var sorted = list.slice();
      if (mode === "termurah")
        sorted.sort(function (a, b) {
          return a.price - b.price;
        });
      else if (mode === "termahal")
        sorted.sort(function (a, b) {
          return b.price - a.price;
        });
      else if (mode === "terbaru")
        sorted.sort(function (a, b) {
          return b.year - a.year;
        });
      return sorted;
    }

    function renderCatalog() {
      var filtered = sortVehicles(filterVehicles());
      var totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
      if (currentPage > totalPages) currentPage = totalPages;

      var start = (currentPage - 1) * PER_PAGE;
      var pageItems = filtered.slice(start, start + PER_PAGE);

      if (resultCount) resultCount.textContent = filtered.length;

      if (pageItems.length === 0) {
        catalogGrid.innerHTML = '<div class="panel" style="grid-column:1/-1;text-align:center;">' + "<h3>Tidak ada unit yang sesuai filter.</h3>" + "<p>Silakan ubah filter atau klik Reset.</p>" + "</div>";
      } else {
        catalogGrid.innerHTML = pageItems
          .map(function (vehicle) {
            var badgeClass = vehicle.badge === "Promo" ? "badge--promo" : vehicle.badge === "Bekas" ? "badge--bekas" : "badge--baru";

            return (
              '<article class="unit-card">' +
              '<div class="unit-thumb">' +
              '<img src="' +
              vehicle.image +
              '" ' +
              'alt="' +
              vehicle.name +
              " — " +
              vehicle.label +
              '" ' +
              'data-vehicle-id="' +
              vehicle.id +
              '" loading="lazy" />' +
              '<span class="badge ' +
              badgeClass +
              '">' +
              vehicle.badge +
              "</span>" +
              '<span class="thumb-type">' +
              vehicle.label +
              "</span>" +
              "</div>" +
              '<div class="unit-body">' +
              '<p class="unit-brand">' +
              vehicle.brand +
              " • " +
              vehicle.year +
              "</p>" +
              '<h3 class="unit-name">' +
              vehicle.name +
              "</h3>" +
              '<ul class="unit-specs">' +
              "<li>" +
              vehicle.type +
              "</li>" +
              "<li>" +
              vehicle.transmission +
              "</li>" +
              "<li>" +
              vehicle.label +
              "</li>" +
              "</ul>" +
              '<p class="unit-price">' +
              formatRupiah(vehicle.price) +
              "</p>" +
              '<p class="unit-price-note">Harga OTR • Jakarta</p>' +
              '<div class="unit-actions">' +
              '<a href="#" class="btn btn-outline btn-sm detail-btn" data-id="' +
              vehicle.id +
              '">Detail Unit</a>' +
              '<a href="kredit.html" class="btn btn-primary btn-sm">Simulasi Kredit</a>' +
              "</div>" +
              "</div>" +
              "</article>"
            );
          })
          .join("");
      }

      renderPagination(totalPages);
    }

    function renderPagination(totalPages) {
      if (!pagination) return;
      if (totalPages <= 1) {
        pagination.innerHTML = "";
        return;
      }

      var html = "";
      html += '<button type="button" data-page="' + (currentPage - 1) + '" ' + (currentPage === 1 ? "disabled" : "") + ">Prev</button>";
      for (var i = 1; i <= totalPages; i += 1) {
        html += '<button type="button" data-page="' + i + '" ' + (i === currentPage ? 'class="active"' : "") + ">" + i + "</button>";
      }
      html += '<button type="button" data-page="' + (currentPage + 1) + '" ' + (currentPage === totalPages ? "disabled" : "") + ">Next</button>";
      pagination.innerHTML = html;
    }

    /* Fallback: jika foto gagal dimuat, tampilkan nama unit */
    document.addEventListener(
      "error",
      function (event) {
        var target = event.target;
        if (!target || target.tagName !== "IMG") return;
        var thumb = target.closest ? target.closest(".unit-thumb") : null;
        if (!thumb) return;

        target.style.display = "none";
        thumb.classList.add("unit-thumb--fallback");

        if (!thumb.querySelector(".thumb-label")) {
          var card = target.closest(".unit-card");
          var nameEl = card ? card.querySelector(".unit-name") : null;
          var unitName = nameEl ? nameEl.textContent.trim() : target.alt || "Unit";
          var label = document.createElement("span");
          label.className = "thumb-label";
          label.textContent = unitName;
          thumb.appendChild(label);
        }
      },
      true,
    );

    document.querySelectorAll('input[name="kategori"], input[name="kondisi"], input[name="transmisi"]').forEach(function (radio) {
      radio.addEventListener("change", function () {
        currentPage = 1;
        renderCatalog();
      });
    });

    if (brandFilters) {
      brandFilters.addEventListener("change", function (event) {
        var target = event.target;
        if (target && target.name === "merek") {
          if (target.checked) selectedBrands.add(target.value);
          else selectedBrands.delete(target.value);
          currentPage = 1;
          renderCatalog();
        }
      });
    }

    if (priceRange) {
      priceRange.addEventListener("input", function () {
        updatePriceLabel();
        currentPage = 1;
        renderCatalog();
      });
    }

    if (sortBy) {
      sortBy.addEventListener("change", function () {
        currentPage = 1;
        renderCatalog();
      });
    }

    if (pagination) {
      pagination.addEventListener("click", function (event) {
        var button = event.target.closest("button[data-page]");
        if (!button || button.disabled) return;
        var page = Number(button.getAttribute("data-page"));
        if (page >= 1) {
          currentPage = page;
          renderCatalog();
          catalogGrid.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }

    if (catalogGrid) {
      catalogGrid.addEventListener("click", function (event) {
        var detailButton = event.target.closest(".detail-btn");
        if (detailButton) {
          event.preventDefault();
          var id = Number(detailButton.getAttribute("data-id"));
          var vehicle = vehicles.find(function (item) {
            return item.id === id;
          });
          if (vehicle) {
            showNotification("<strong>" + vehicle.name + "</strong><br>" + formatRupiah(vehicle.price) + " • " + vehicle.transmission + " • " + vehicle.year + " • " + vehicle.condition, "info", 6000);
          }
        }
      });
    }

    if (resetFilter) {
      resetFilter.addEventListener("click", function () {
        document.querySelector('input[name="kategori"][value="Semua"]').checked = true;
        document.querySelector('input[name="kondisi"][value="Semua"]').checked = true;
        document.querySelector('input[name="transmisi"][value="Semua"]').checked = true;
        selectedBrands = new Set();
        if (brandFilters) {
          brandFilters.querySelectorAll('input[name="merek"]').forEach(function (cb) {
            cb.checked = false;
          });
        }
        if (priceRange) {
          priceRange.value = 600000000;
          updatePriceLabel();
        }
        if (sortBy) sortBy.value = "default";
        currentPage = 1;
        renderCatalog();
      });
    }

    (function applyQueryParams() {
      var params = new URLSearchParams(window.location.search);
      var jenis = params.get("jenis");
      var kondisi = params.get("kondisi");
      var maxHarga = params.get("maxHarga");

      if (jenis === "Mobil" || jenis === "Motor") {
        var radio = document.querySelector('input[name="kategori"][value="' + jenis + '"]');
        if (radio) radio.checked = true;
      }
      if (kondisi === "Baru" || kondisi === "Bekas") {
        var radio2 = document.querySelector('input[name="kondisi"][value="' + kondisi + '"]');
        if (radio2) radio2.checked = true;
      }
      if (maxHarga && priceRange) {
        var numeric = Number(maxHarga);
        if (numeric >= 20000000 && numeric <= 600000000) priceRange.value = numeric;
      }
    })();

    updatePriceLabel();
    renderCatalog();
  }

  /* =======================================================
     6. KALKULATOR SIMULASI KREDIT
     ======================================================= */
  var creditForm = document.getElementById("creditForm");

  if (creditForm) {
    var hargaKendaraan = document.getElementById("hargaKendaraan");
    var dpPersen = document.getElementById("dpPersen");
    var dpValue = document.getElementById("dpValue");
    var tenor = document.getElementById("tenor");
    var sukuBunga = document.getElementById("sukuBunga");
    var resAngsuran = document.getElementById("resAngsuran");
    var resDP = document.getElementById("resDP");
    var resPokok = document.getElementById("resPokok");
    var resBunga = document.getElementById("resBunga");
    var resTotal = document.getElementById("resTotal");

    function hitungKredit() {
      var harga = Number(hargaKendaraan.value) || 0;
      var dpPercent = Number(dpPersen.value) || 0;
      var tenorBulan = Number(tenor.value) || 12;
      var bungaTahunan = Number(sukuBunga.value) || 0;

      var dp = harga * (dpPercent / 100);
      var pokok = Math.max(0, harga - dp);
      var totalBunga = pokok * (bungaTahunan / 100) * (tenorBulan / 12);
      var totalPembayaran = pokok + totalBunga;
      var angsuran = tenorBulan > 0 ? totalPembayaran / tenorBulan : 0;

      if (dpValue) dpValue.textContent = dpPercent + "%";
      if (resAngsuran) resAngsuran.textContent = formatRupiah(angsuran);
      if (resDP) resDP.textContent = formatRupiah(dp);
      if (resPokok) resPokok.textContent = formatRupiah(pokok);
      if (resBunga) resBunga.textContent = formatRupiah(totalBunga);
      if (resTotal) resTotal.textContent = formatRupiah(totalPembayaran);
    }

    [hargaKendaraan, dpPersen, tenor, sukuBunga].forEach(function (input) {
      if (input) {
        input.addEventListener("input", hitungKredit);
        input.addEventListener("change", hitungKredit);
      }
    });
    hitungKredit();
  }

  /* =======================================================
     7. VALIDASI FORM UMUM
     ======================================================= */
  function showFormMessage(form, text, type) {
    var message = form.querySelector(".form-message");
    if (message) {
      message.textContent = text;
      message.classList.remove("success", "error");
      message.classList.add(type);
    }
  }

  function validateField(field) {
    var value = field.value.trim();
    var isValid = true;
    field.classList.remove("invalid");

    if (field.hasAttribute("required") && value === "") isValid = false;
    if (isValid && field.type === "email" && value !== "") {
      isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }
    if (isValid && field.getAttribute("data-type") === "wa" && value !== "") {
      isValid = /^[0-9+\-\s]{10,15}$/.test(value);
    }
    if (!isValid) field.classList.add("invalid");
    return isValid;
  }

  document.querySelectorAll("form[data-validate]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var fields = form.querySelectorAll("input, select, textarea");
      var valid = true;
      fields.forEach(function (field) {
        if (!validateField(field)) valid = false;
      });
      if (!valid) {
        showFormMessage(form, "Mohon lengkapi data dengan benar.", "error");
        showNotification("Mohon lengkapi semua data dengan benar.", "warning", 4000);
        return;
      }
      showFormMessage(form, "Terima kasih! Data Anda berhasil dikirim. Tim AutoPrime akan menghubungi Anda.", "success");
      showNotification("✓ Data berhasil dikirim. Tim AutoPrime akan menghubungi Anda segera.", "success", 6000);
      form.reset();
      form.querySelectorAll(".invalid").forEach(function (field) {
        field.classList.remove("invalid");
      });
    });
    form.querySelectorAll("input, select, textarea").forEach(function (field) {
      field.addEventListener("input", function () {
        field.classList.remove("invalid");
      });
    });
  });

  /* =======================================================
     8. SET MIN DATE TEST DRIVE
     ======================================================= */
  var tdTanggal = document.getElementById("tdTanggal");
  if (tdTanggal) {
    var today = new Date();
    var yyyy = today.getFullYear();
    var mm = String(today.getMonth() + 1).padStart(2, "0");
    var dd = String(today.getDate()).padStart(2, "0");
    tdTanggal.min = yyyy + "-" + mm + "-" + dd;
  }

  /* =======================================================
     9. FAQ AKORDEON
     ======================================================= */
  document.querySelectorAll(".faq-question").forEach(function (button) {
    button.addEventListener("click", function () {
      var item = button.closest(".faq-item");
      var isOpen = item.classList.toggle("open");
      button.setAttribute("aria-expanded", String(isOpen));
    });
  });

  /* =======================================================
     10. DEALER LOCATOR
     ======================================================= */
  var dealerList = document.getElementById("dealerList");
  var dealerSearch = document.getElementById("dealerSearch");

  if (dealerList) {
    var dealers = [
      { name: "AutoPrime Jakarta Selatan", city: "Jakarta", address: "Jl. Raya Automotive No. 88, Jakarta Selatan 12560", phone: "(021) 7500 1234", hours: "Senin – Minggu, 08.00 – 20.00" },
      { name: "AutoPrime Bandung", city: "Bandung", address: "Jl. Soekarno-Hatta No. 212, Bandung 40223", phone: "(022) 7300 5678", hours: "Senin – Sabtu, 08.00 – 19.00" },
      { name: "AutoPrime Surabaya", city: "Surabaya", address: "Jl. Ahmad Yani No. 145, Surabaya 60241", phone: "(031) 8800 9012", hours: "Senin – Minggu, 08.00 – 20.00" },
      { name: "AutoPrime Medan", city: "Medan", address: "Jl. Gatot Subroto No. 77, Medan 20112", phone: "(061) 4500 3344", hours: "Senin – Sabtu, 08.00 – 18.00" },
      { name: "AutoPrime Semarang", city: "Semarang", address: "Jl. Majapahit No. 301, Semarang 50192", phone: "(024) 6700 7788", hours: "Senin – Sabtu, 08.00 – 19.00" },
      { name: "AutoPrime Yogyakarta", city: "Yogyakarta", address: "Jl. Ringroad Utara No. 56, Yogyakarta 55283", phone: "(0274) 880 990", hours: "Senin – Minggu, 09.00 – 18.00" },
    ];

    function renderDealers(keyword) {
      var query = (keyword || "").toLowerCase().trim();
      var filtered = dealers.filter(function (dealer) {
        if (!query) return true;
        return dealer.city.toLowerCase().indexOf(query) !== -1 || dealer.name.toLowerCase().indexOf(query) !== -1 || dealer.address.toLowerCase().indexOf(query) !== -1;
      });

      if (filtered.length === 0) {
        dealerList.innerHTML = '<div class="panel" style="grid-column:1/-1;text-align:center;">' + "<h3>Diler tidak ditemukan.</h3>" + "<p>Coba kata kunci lain.</p></div>";
        return;
      }

      dealerList.innerHTML = filtered
        .map(function (dealer) {
          var mapsQuery = encodeURIComponent(dealer.name + " " + dealer.address);
          return (
            '<article class="dealer-card">' +
            "<h3>" +
            dealer.name +
            "</h3>" +
            "<p>" +
            dealer.address +
            "</p>" +
            "<p>Telp: " +
            dealer.phone +
            "</p>" +
            "<p>Jam buka: " +
            dealer.hours +
            "</p>" +
            '<a class="btn btn-outline btn-sm" href="https://www.google.com/maps/search/?api=1&query=' +
            mapsQuery +
            '" target="_blank" rel="noopener">Petunjuk Arah</a>' +
            "</article>"
          );
        })
        .join("");
    }

    if (dealerSearch) {
      dealerSearch.addEventListener("input", function () {
        renderDealers(dealerSearch.value);
      });
    }
    renderDealers("");
  }
})();
