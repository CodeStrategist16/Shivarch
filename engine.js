/* =========================================================
   SHIVARCH — INTERACTION ENGINE
   ========================================================= */

   /* =====================================================
       LIVE METRICS COUNTERS
       ===================================================== */

    async function loadPlatformMetrics() {
        if (!supabaseClient) return;

        // Fetch total approved creators count
        const { count: creatorCount, error: creatorError } = await supabaseClient
            .from("creators")
            .select("*", { count: "exact", head: true });

        // Fetch total brand campaigns count
        const { count: campaignCount, error: campaignError } = await supabaseClient
            .from("brand_campaigns")
            .select("*", { count: "exact", head: true });

        if (!creatorError) {
            const statCreators = document.getElementById("statCreators");
            if (statCreators) statCreators.textContent = `${creatorCount || 0}+`;
        }

        if (!campaignError) {
            const statCampaigns = document.getElementById("statCampaigns");
            if (statCampaigns) statCampaigns.textContent = `${campaignCount || 0}+`;
        }
    }

    // Call it inside your initialization block
    loadPlatformMetrics();
const SUPABASE_URL = "https://uzgzyahffnkhqcimtwwz.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_4oLCcfk-00cDGa-fPBzwKQ_FFDx9kmq"; 

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       INITIALIZATION & SUPABASE CONFIG
       ===================================================== */

    const SUPABASE_URL = "YOUR_SUPABASE_URL";
    const SUPABASE_ANON_KEY = "YOUR_SUPABASE_ANON_KEY";

    const supabaseClient = window.supabase 
        ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) 
        : null;

    if (typeof AOS !== "undefined") {
        AOS.init({
            once: true,
            offset: 70,
            duration: 750,
            easing: "ease-out-cubic"
        });
    }

    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }


    /* =====================================================
       MOBILE NAVIGATION
       ===================================================== */

    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const mobileMenu = document.getElementById("mobileMenu");

    if (mobileMenuBtn && mobileMenu) {

        mobileMenuBtn.addEventListener("click", () => {

            const isOpen = !mobileMenu.classList.contains("hidden");

            mobileMenu.classList.toggle("hidden");

            mobileMenuBtn.setAttribute(
                "aria-expanded",
                String(!isOpen)
            );

            const icon = mobileMenuBtn.querySelector("[data-lucide]");

            if (icon) {
                icon.setAttribute(
                    "data-lucide",
                    isOpen ? "menu" : "x"
                );

                lucide.createIcons();
            }
        });


        document.querySelectorAll(".mobile-link").forEach(link => {

            link.addEventListener("click", () => {

                mobileMenu.classList.add("hidden");

                mobileMenuBtn.setAttribute(
                    "aria-expanded",
                    "false"
                );

                const icon = mobileMenuBtn.querySelector("[data-lucide]");

                if (icon) {
                    icon.setAttribute(
                        "data-lucide",
                        "menu"
                    );

                    lucide.createIcons();
                }
            });

        });
    }


    /* =====================================================
       CREATOR FILTER & DYNAMIC LOADING SYSTEM
       ===================================================== */

    const nicheButtons = document.querySelectorAll(".niche-btn");
    const followerFilter = document.getElementById("followerFilter");
    let creatorCards = document.querySelectorAll(".creator-card");

    let selectedNiche = "all";
    let selectedFollowerRange = "all";


    function matchesFollowerRange(followers) {

        switch (selectedFollowerRange) {

            case "10-25":
                return followers >= 10 && followers <= 25;

            case "25-50":
                return followers > 25 && followers <= 50;

            case "50-100":
                return followers > 50 && followers <= 100;

            case "100plus":
                return followers > 100;

            default:
                return true;
        }
    }


    function filterCreators() {

        let visibleCount = 0;

        creatorCards.forEach(card => {

            const niche = card.dataset.niche;
            const followers = Number(card.dataset.followers);

            const nicheMatch = selectedNiche === "all" || niche === selectedNiche;
            const followerMatch = matchesFollowerRange(followers);
            const visible = nicheMatch && followerMatch;


            if (visible) {

                card.classList.remove("hidden");

                requestAnimationFrame(() => {
                    card.style.opacity = "1";
                    card.style.transform = "";
                });

                visibleCount++;

            } else {

                card.style.opacity = "0";
                card.style.transform = "scale(0.97)";

                setTimeout(() => {
                    card.classList.add("hidden");
                }, 180);
            }

        });

        updateEmptyState(visibleCount);
    }


    async function loadCreators() {
        const creatorGrid = document.getElementById("creatorGrid");
        if (!creatorGrid || !supabaseClient) return;

        const { data: creators, error } = await supabaseClient
            .from("creators")
            .select("*");

        if (error) {
            console.error("Error fetching creators:", error.message);
            return;
        }

        if (creators && creators.length > 0) {
            creatorGrid.innerHTML = "";

            creators.forEach(creator => {
                const card = document.createElement("div");
                card.className = "creator-card bg-white rounded-2xl p-6 border border-gray-100 shadow-sm transition-all duration-300";
                card.setAttribute("data-niche", creator.niche);
                card.setAttribute("data-followers", creator.followers);

                card.innerHTML = `
                    <div class="flex items-center gap-4">
                        <img src="${creator.image_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}" alt="${creator.name}" class="w-14 h-14 rounded-full object-cover">
                        <div>
                            <h4 class="font-semibold text-gray-900">${creator.name}</h4>
                            <p class="text-sm text-purple-600">@${creator.handle}</p>
                        </div>
                    </div>
                    <p class="text-sm text-gray-600 mt-4">${creator.bio || 'Verified content creator & digital influencer.'}</p>
                    <div class="mt-4 flex items-center justify-between text-xs text-gray-500 pt-3 border-t border-gray-50">
                        <span>Niche: <strong class="capitalize text-gray-700">${creator.niche}</strong></span>
                        <span>Followers: <strong class="text-gray-700">${creator.followers}K+</strong></span>
                    </div>
                `;
                creatorGrid.appendChild(card);
            });

            creatorCards = document.querySelectorAll(".creator-card");
            filterCreators();
        }
    }


    function updateEmptyState(count) {

        let emptyState = document.getElementById("creatorEmptyState");

        if (count === 0) {

            if (!emptyState) {

                emptyState = document.createElement("div");
                emptyState.id = "creatorEmptyState";
                emptyState.className = "col-span-full text-center py-16";

                emptyState.innerHTML = `
                    <div class="w-14 h-14 mx-auto rounded-full bg-purple-100 text-purple-700 flex items-center justify-center">
                        <i data-lucide="search-x" class="w-6 h-6"></i>
                    </div>

                    <h3 class="text-lg font-semibold mt-4">
                        No creators found
                    </h3>

                    <p class="text-sm text-gray-500 mt-2">
                        Try changing your niche or follower range.
                    </p>
                `;

                document.getElementById("creatorGrid")?.appendChild(emptyState);

                lucide.createIcons();
            }

        } else if (emptyState) {

            emptyState.remove();
        }
    }


    nicheButtons.forEach(button => {

        button.addEventListener("click", () => {

            nicheButtons.forEach(btn => {

                btn.classList.remove(
                    "active",
                    "bg-purple-700",
                    "text-white"
                );

                btn.classList.add(
                    "bg-white",
                    "border",
                    "border-gray-200",
                    "text-gray-600"
                );

            });


            button.classList.add(
                "active",
                "bg-purple-700",
                "text-white"
            );

            button.classList.remove(
                "bg-white",
                "border",
                "border-gray-200",
                "text-gray-600"
            );


            selectedNiche = button.dataset.niche;

            filterCreators();
        });

    });


    if (followerFilter) {

        followerFilter.addEventListener("change", event => {

            selectedFollowerRange = event.target.value;

            filterCreators();
        });

    }


    /* =====================================================
       MODAL SYSTEM
       ===================================================== */

    const modal = document.getElementById("campaignModal");
    const closeModalButton = document.getElementById("closeModalBtn");
    const brandFormContainer = document.getElementById("brandFormContainer");
    const creatorFormContainer = document.getElementById("creatorFormContainer");
    const successContainer = document.getElementById("successContainer");
    const brandForm = document.getElementById("brandForm");
    const creatorForm = document.getElementById("creatorForm");


    function openModal(type) {

        if (!modal) return;

        modal.classList.remove("hidden");
        document.body.style.overflow = "hidden";

        brandFormContainer?.classList.toggle("hidden", type !== "brand");
        creatorFormContainer?.classList.toggle("hidden", type !== "creator");
        successContainer?.classList.add("hidden");

        setTimeout(() => {

            const firstInput = modal.querySelector(
                ".modal-form-view:not(.hidden) input"
            );

            firstInput?.focus();

        }, 100);
    }


    function closeModal() {

        if (!modal) return;

        modal.classList.add("hidden");
        document.body.style.overflow = "";

        successContainer?.classList.add("hidden");
        brandFormContainer?.classList.remove("hidden");
        creatorFormContainer?.classList.add("hidden");
    }


    document.querySelectorAll(".openBrandModalBtn").forEach(button => {
        button.addEventListener("click", () => openModal("brand"));
    });


    document.querySelectorAll(".openCreatorModalBtn").forEach(button => {
        button.addEventListener("click", () => openModal("creator"));
    });


    closeModalButton?.addEventListener("click", closeModal);


    modal?.addEventListener("click", event => {
        if (event.target === modal) {
            closeModal();
        }
    });


    document.addEventListener("keydown", event => {
        if (
            event.key === "Escape" &&
            modal &&
            !modal.classList.contains("hidden")
        ) {
            closeModal();
        }
    });


    /* =====================================================
       FORM SUBMISSION & SUPABASE BACKEND
       ===================================================== */

    function showSuccess(formContainer) {

        formContainer?.classList.add("hidden");
        successContainer?.classList.remove("hidden");

        if (typeof lucide !== "undefined") {
            lucide.createIcons();
        }
    }


    brandForm?.addEventListener("submit", async event => {
        event.preventDefault();

        const formData = new FormData(brandForm);
        const payload = {
            name: formData.get("name"),
            email: formData.get("email"),
            company: formData.get("company"),
            budget: formData.get("budget")
        };

        if (supabaseClient) {
            const { error } = await supabaseClient
                .from("brand_campaigns")
                .insert([payload]);

            if (error) {
                console.error("Error saving brand campaign:", error.message);
                alert("Submission failed. Please check your network or inputs.");
                return;
            }
        }

        showSuccess(brandFormContainer);
    });


    creatorForm?.addEventListener("submit", async event => {
        event.preventDefault();

        const formData = new FormData(creatorForm);
        const payload = {
            name: formData.get("name"),
            email: formData.get("email"),
            handle: formData.get("handle"),
            niche: formData.get("niche")
        };

        if (supabaseClient) {
            const { error } = await supabaseClient
                .from("creator_signups")
                .insert([payload]);

            if (error) {
                console.error("Error saving creator signup:", error.message);
                alert("Submission failed. Please check your network or inputs.");
                return;
            }
        }

        showSuccess(creatorFormContainer);
    });


    document.getElementById("closeSuccessBtn")?.addEventListener("click", () => {
        brandForm?.reset();
        creatorForm?.reset();
        closeModal();
    });


    /* =====================================================
       HEADER SCROLL EFFECT
       ===================================================== */

    const navbar = document.querySelector("nav");
    let lastScroll = 0;

    window.addEventListener(
        "scroll",
        () => {
            const currentScroll = window.scrollY;

            if (!navbar) return;

            if (currentScroll > 40) {
                navbar.classList.add("shadow-sm");
            } else {
                navbar.classList.remove("shadow-sm");
            }

            lastScroll = currentScroll;
        },
        { passive: true }
    );


    /* =====================================================
       SMOOTH ANCHOR NAVIGATION
       ===================================================== */

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", event => {

            const targetId = anchor.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            const offset = 80;
            const position = target.getBoundingClientRect().top + window.scrollY - offset;

            window.scrollTo({
                top: position,
                behavior: "smooth"
            });

        });

    });


    /* =====================================================
       BUTTON RIPPLE EFFECT
       ===================================================== */

    document.querySelectorAll("button").forEach(button => {

        button.addEventListener("click", event => {

            const ripple = document.createElement("span");
            const rect = button.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);

            ripple.style.position = "absolute";
            ripple.style.width = `${size}px`;
            ripple.style.height = `${size}px`;
            ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
            ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
            ripple.style.borderRadius = "50%";
            ripple.style.background = "rgba(255,255,255,0.2)";
            ripple.style.pointerEvents = "none";
            ripple.style.transform = "scale(0)";
            ripple.style.animation = "shivarchRipple 0.6s ease-out";

            button.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);

        });

    });


    /* =====================================================
       INITIAL LOAD & FILTER
       ===================================================== */

    loadCreators();

});