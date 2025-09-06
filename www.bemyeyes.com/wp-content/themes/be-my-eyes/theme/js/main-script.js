// Very early console log to verify script is being loaded
console.log("%c MAIN SCRIPT LOADED ", "background: #FF5722; color: white; font-size: 14px; font-weight: bold; padding: 5px;");
console.log("Script load timestamp:", new Date().toISOString());
console.log("Page URL:", window.location.href);
console.log("Page path:", window.location.pathname);

// Check for category page
if (window.location.pathname.includes('/category/')) {
    console.log("%c CATEGORY PAGE DETECTED ", "background: #2196F3; color: white; font-size: 14px; font-weight: bold; padding: 5px;");
}

// Check if jQuery is available before document ready
if (typeof jQuery !== 'undefined') {
    console.log("jQuery is available globally:", jQuery.fn.jquery);
} else {
    console.error("jQuery is NOT available globally!");
}

// Check if ajax_object is available before document ready
if (typeof ajax_object !== 'undefined') {
    console.log("ajax_object is available globally:", ajax_object);
} else {
    console.error("ajax_object is NOT available globally!");
}

jQuery(document).ready(function($) {
    console.log("%c DOCUMENT READY FIRED ", "background: #4CAF50; color: white; font-size: 14px; font-weight: bold; padding: 5px;");
    console.log("Document ready timestamp:", new Date().toISOString());

    // Check if ajax_object is defined
    if (typeof ajax_object !== 'undefined') {
        console.log("ajax_object is defined inside document ready:", ajax_object);
    } else {
        console.error("ajax_object is NOT defined inside document ready!");
    }

    const version = '6.5'; // Update this manually as needed
    const today = new Date().toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    console.log(`Website Version: ${version}`);
    console.log(`Today's Date: ${today}`);



    //load more podcast using ajex js
    let page_podcast = 1;
    let loading_podcast = false;
    let selectedCategory_podcast = $(".selected-category-podcast").attr("data-value");


    function loadPosts_podcast(firstLoad = false) {
        if (loading_podcast) return;
        loading_podcast = true;

        $.ajax({
            url: ajax_object.ajax_url,
            type: "POST",
            dataType: "json",
            data: {
                action: "load_more_posts_podcast",
                page: page_podcast,
                category: selectedCategory_podcast,
            },
            beforeSend: function() {
                $("#view-more-btn-podcast").text("Loading...");
            },
            success: function(response) {
                if (response.html.trim()) {
                    $(".posts-container-podcast").append(response.html);
                    page_podcast++;
                    $("#view-more-btn-podcast").text("View More");
                }

                if (!response.has_more) {
                    $("#view-more-btn-podcast").addClass('hide-btn');
                }

                loading_podcast = false;
            }
        });
    }

    // Load initial posts and check if there's more data
    if ($(".posts-container-podcast").length) {
        loadPosts_podcast(true);
    }

    // Load more posts on button click
    $("#view-more-btn-podcast").click(function() {
        loadPosts_podcast();
    });


    //load more podcast using ajex js
    let page_solutions = 1;
    let loading_solutions = false;
    let selectedCategory_solutions = $(".selected-category-solutions").attr("data-value");


    function loadPosts_solutions(firstLoad = false) {
        if (loading_solutions) return;
        loading_solutions = true;

        $.ajax({
            url: ajax_object.ajax_url,
            type: "POST",
            dataType: "json",
            data: {
                action: "load_more_posts_solutions",
                page: page_solutions,
                category: selectedCategory_solutions,
            },
            beforeSend: function() {
                $("#view-more-btn-solutions").text("Loading...");
            },
            success: function(response) {
                if (response.html.trim()) {
                    $(".posts-container-solutions").append(response.html);
                    page_solutions++;
                    $("#view-more-btn-solutions").text("View More");
                }

                if (!response.has_more) {
                    $("#view-more-btn-solutions").addClass('hide-btn');
                }

                loading_solutions = false;
            }
        });
    }

    // Load initial posts and check if there's more data
    if ($(".posts-container-solutions").length) {
        loadPosts_solutions(true);
    }

    // Load more posts on button click
    $("#view-more-btn-solutions").click(function() {
        loadPosts_solutions();
    });

    //load more story using ajex js
    let page_story = 1;
    let loading_story = false;
    let featured_story = $(".featured-post-item").attr("data-featured-story");

    function loadPosts_story(firstLoad = false) {
        if (loading_story) return;
        loading_story = true;

        $.ajax({
            url: ajax_object.ajax_url,
            type: "POST",
            dataType: "json",
            data: {
                action: "load_more_posts_story",
                page: page_story,
                exclude_post: featured_story,
            },
            beforeSend: function() {
                $("#view-more-btn-stories").text("Loading...");
            },
            success: function(response) {
                if (response.html.trim()) {
                    $(".stories-container").append(response.html);
                    page_story++;
                    $("#view-more-btn-stories").text("View More");
                }

                if (!response.has_more) {
                    $("#view-more-btn-stories").addClass('hide-btn');
                }

                loading_story = false;
            }
        });
    }

    // Load initial posts and check if there's more data
    if ($(".stories-container").length) {
        loadPosts_story(true);
    }

    // Load more posts on button click
    $("#view-more-btn-stories").click(function() {
        loadPosts_story();
    });

    // Load more posts for latest-3-item block
    let page_latest_3_item = 1;
    let loading_latest_3_item = false;

    // Initialize latest-3-item block if it exists on the page
    if ($(".latest-3-item-container").length) {
        console.log("Found .latest-3-item-container in the DOM");

        // Check if the button exists
        if ($("#view-more-btn-latest-3-item").length) {
            console.log("Found #view-more-btn-latest-3-item in the DOM");
        } else {
            console.warn("Button #view-more-btn-latest-3-item NOT found in the DOM");
        }

        // Reset variables on page load
        page_latest_3_item = 1;
        loading_latest_3_item = false;
    } else {
        console.warn(".latest-3-item-container NOT found in the DOM");
    }

    function loadPosts_latest_3_item(firstLoad = false) {
        if (loading_latest_3_item) return;
        loading_latest_3_item = true;

        // Get the category slug from the data attribute
        const categorySlug = $(".latest-3-item-container").data("category");

        // Log for debugging
        console.log("Latest 3 Item - Category Slug:", categorySlug);

        // Log AJAX request details
        console.log("Latest 3 Item - AJAX Request:", {
            url: ajax_object.ajax_url,
            action: "load_more_latest_3_item_posts",
            page: page_latest_3_item,
            category: categorySlug
        });

        $.ajax({
            url: ajax_object.ajax_url,
            type: "POST",
            dataType: "json",
            data: {
                action: "load_more_latest_3_item_posts",
                page: page_latest_3_item,
                category: categorySlug
            },
            beforeSend: function() {
                $("#view-more-btn-latest-3-item").text("Loading...");
                console.log("Latest 3 Item - AJAX Request Sent");
            },
            success: function(response) {
                console.log("Latest 3 Item - AJAX Response:", response);
                console.log("Latest 3 Item - AJAX Request Successful!");

                // Log PHP debug information if available
                if (response.debug) {
                    console.log("%c PHP AJAX Handler Execution Details ", "background: #4CAF50; color: white; font-size: 12px; font-weight: bold; padding: 5px;");
                    console.log("PHP Handler Success:", response.debug.success);
                    console.log("PHP Handler Timestamp:", response.debug.timestamp);
                    console.log("Request Parameters:", response.debug.request_params);
                    console.log("Query Information:", response.debug.query_info);
                    console.log("HTML Content Length:", response.debug.html_length);

                    // Log detailed query information
                    if (response.debug.query_info) {
                        const {
                            found_posts,
                            post_count,
                            max_num_pages,
                            current_page
                        } = response.debug.query_info;
                        console.log(`Found ${found_posts} total posts, showing ${post_count} posts on page ${current_page} of ${max_num_pages}`);
                    }
                } else {
                    console.warn("PHP debug information not available in the response");
                }

                // Check if we have HTML content
                if (response.html && response.html.trim()) {
                    console.log("Latest 3 Item - HTML content received, length:", response.html.length);

                    // Log the first 100 characters of HTML for verification
                    console.log("Latest 3 Item - HTML preview:", response.html.substring(0, 100) + "...");

                    // Append the HTML content
                    $(".latest-3-item-container").append(response.html);
                    console.log("Latest 3 Item - HTML content appended to container");

                    // Update page counter and button text
                    page_latest_3_item++;
                    console.log("Latest 3 Item - Page counter incremented to:", page_latest_3_item);

                    $("#view-more-btn-latest-3-item").text("View More");
                    console.log("Latest 3 Item - Button text reset to 'View More'");
                } else {
                    console.warn("Latest 3 Item - No HTML content received in the response");
                }

                // Check if we have more posts
                console.log("Latest 3 Item - Has more posts:", response.has_more);
                if (!response.has_more) {
                    $("#view-more-btn-latest-3-item").addClass('hide-btn');
                    console.log("Latest 3 Item - No more posts, hiding 'View More' button");
                }

                loading_latest_3_item = false;
                console.log("Latest 3 Item - Loading flag reset to false");
            },
            error: function(xhr, status, error) {
                console.error("Latest 3 Item - AJAX Error Occurred!");
                console.error("Latest 3 Item - Error Details:", {
                    status: status,
                    statusText: xhr.statusText,
                    error: error,
                    readyState: xhr.readyState
                });

                // Try to parse the response text if available
                if (xhr.responseText) {
                    console.error("Latest 3 Item - Response Text:", xhr.responseText.substring(0, 200) + "...");

                    try {
                        const jsonResponse = JSON.parse(xhr.responseText);
                        console.error("Latest 3 Item - Parsed JSON Response:", jsonResponse);
                    } catch (e) {
                        console.error("Latest 3 Item - Could not parse response as JSON:", e.message);
                    }
                } else {
                    console.error("Latest 3 Item - No response text available");
                }

                // Check if the error might be related to the ajax_object
                if (typeof ajax_object === 'undefined' || !ajax_object.ajax_url) {
                    console.error("Latest 3 Item - ajax_object is not properly defined!");
                }

                // Update UI to show error
                $("#view-more-btn-latest-3-item").text("Error loading more posts");
                console.error("Latest 3 Item - Button text updated to show error");

                loading_latest_3_item = false;
                console.error("Latest 3 Item - Loading flag reset to false");
            }
        });
    }

    // Attach click handler to the latest-3-item view more button using event delegation
    console.log("%c SETTING UP CLICK HANDLER ", "background: #9C27B0; color: white; font-size: 14px; font-weight: bold; padding: 5px;");
    console.log("Target selector: #view-more-btn-latest-3-item");

    // Check if the button exists in the DOM at this point
    const buttonExists = $("#view-more-btn-latest-3-item").length > 0;
    console.log("Button exists in DOM at setup time:", buttonExists);
    if (buttonExists) {
        console.log("Button element:", $("#view-more-btn-latest-3-item")[0]);
    } else {
        console.warn("Button not found in DOM at setup time. Will use event delegation.");
    }

    // Add a direct click handler for testing
    $("#view-more-btn-latest-3-item").on("click", function() {
        console.log("%c DIRECT CLICK HANDLER FIRED ", "background: #E91E63; color: white; font-size: 14px; font-weight: bold; padding: 5px;");
    });

    // Add a global click handler to catch all clicks for debugging
    $(document).on("click", function(e) {
        console.log("Document click detected on:", e.target);

        // Check if the click was on or inside the button
        if ($(e.target).is("#view-more-btn-latest-3-item") || $(e.target).closest("#view-more-btn-latest-3-item").length) {
            console.log("%c CLICK DETECTED ON OR INSIDE BUTTON ", "background: #FF9800; color: white; font-size: 14px; font-weight: bold; padding: 5px;");
        }
    });

    // Main event delegation handler
    $(document).on("click", "#view-more-btn-latest-3-item", function(e) {
        e.preventDefault(); // Prevent any default action
        console.log("%c AJAX VIEW MORE BUTTON CLICKED ", "background: #4CAF50; color: white; font-size: 14px; font-weight: bold; padding: 5px;");
        console.log("Timestamp:", new Date().toISOString());
        console.log("Button element:", this);
        console.log("Button HTML:", $(this).prop('outerHTML'));
        console.log("Button is visible:", $(this).is(":visible"));
        console.log("Button dimensions:", {
            width: $(this).outerWidth(),
            height: $(this).outerHeight(),
            offset: $(this).offset()
        });
        console.log("Page type:", $('body').attr('class'));
        console.log("Current URL:", window.location.href);

        // Check if ajax_object is properly defined
        if (typeof ajax_object === 'undefined' || !ajax_object.ajax_url) {
            console.error("%c AJAX OBJECT ERROR ", "background: #F44336; color: white; font-size: 14px; font-weight: bold; padding: 5px;");
            console.error("ajax_object is not properly defined! This will prevent AJAX from working.");
            alert("Error: AJAX configuration is missing. Please contact the site administrator.");
            return;
        }

        // Check if the container exists
        const container = $(".latest-3-item-container");
        if (container.length === 0) {
            console.error("%c CONTAINER ERROR ", "background: #F44336; color: white; font-size: 14px; font-weight: bold; padding: 5px;");
            console.error("Container .latest-3-item-container not found in the DOM!");
            return;
        }

        // Get and validate the category slug
        const categorySlug = container.data("category");
        console.log("Category slug from data attribute:", categorySlug);

        if (!categorySlug) {
            console.warn("%c CATEGORY SLUG WARNING ", "background: #FF9800; color: white; font-size: 14px; font-weight: bold; padding: 5px;");
            console.warn("No category slug found in data-category attribute. This may cause issues with filtering posts.");
        }

        // Log the current state before loading more posts
        console.log("Current page number:", page_latest_3_item);
        console.log("Loading state:", loading_latest_3_item);
        console.log("AJAX URL:", ajax_object.ajax_url);

        // Log DOM structure for debugging
        console.log("Container HTML structure:", container.html().substring(0, 100) + "...");
        console.log("Number of posts in container:", container.children().length);

        try {
            // Call the function to load more posts
            console.log("%c CALLING LOAD POSTS FUNCTION ", "background: #4CAF50; color: white; font-size: 14px; font-weight: bold; padding: 5px;");
            loadPosts_latest_3_item();
            console.log("AJAX request initiated. Check network tab for request details.");
        } catch (error) {
            console.error("%c LOAD POSTS ERROR ", "background: #F44336; color: white; font-size: 14px; font-weight: bold; padding: 5px;");
            console.error("Error calling loadPosts_latest_3_item():", error);
        }
    });

    $('a[href=#]').click(function(event) {
        event.preventDefault();
    });
});


document.addEventListener("DOMContentLoaded", function() {
    const timelineContainer = document.getElementById("timeline-container");
    const showMoreBtn = document.getElementById("show-more-btn");
    if (showMoreBtn) {
        showMoreBtn.addEventListener("click", function() {
            if (timelineContainer.classList.contains("max-h-[300px]")) {
                timelineContainer.classList.remove("max-h-[300px]");
                timelineContainer.classList.add("max-h-[1000px]");
                showMoreBtn.textContent = "Show Less";
            } else {
                timelineContainer.classList.remove("max-h-[1000px]");
                timelineContainer.classList.add("max-h-[300px]");
                showMoreBtn.textContent = "Show More";
            }
        });
    }
});

jQuery(document).ready(function($) {
    let page = 1;
    let loading = false;
    let activeCategory = [];

    function loadPosts(firstLoad = false) {
        //if (loading) return;
        loading = true;

        if (firstLoad) {
            page = 1;
        }

        activeCategory = [];

        $(".category-checkbox:checked").each(function() {
            let category = $(this).val(); // Get category value
            activeCategory.push(category); // Push checked category
        });


        $.ajax({
            url: ajax_object.ajax_url,
            type: "POST",
            dataType: "json",
            data: {
                action: "load_more_posts",
                page: page,
                category_slug: activeCategory, // Send selected category slug
            },
            beforeSend: function() {
                $("#view-more-btn").text("Loading...");
            },
            success: function(response) {
                if (response.html.trim()) {
                    if (page === 1) {
                        $(".posts-container").html(response.html); // Replace posts on new category select
                    } else {
                        $(".posts-container").append(response.html); // Append for "View More"
                    }
                    page++;
                    $("#view-more-btn").text("View More");
                    $(".not-found-msg").hide();
                } else {
                    $(".posts-container").html('');
                    $(".not-found-msg").show();
                }

                if (response.has_more) {
                    $("#view-more-btn").removeClass('hide-btn');
                } else {
                    $("#view-more-btn").addClass('hide-btn');
                }

                loading = false;
            }
        });
    }



    $(".category-checkbox").change(function() {
        loadPosts(true); // Reload posts for selected categories
    });

    // Load more posts on "View More" button click
    $("#view-more-btn").click(function() {
        loadPosts();
    });

    // Initial posts load
    if ($(".posts-container").length) {
        activeCategory = $('.category-filters button.category-filter.btn-primary').attr("data-category"); // Set active category on page load.
        loadPosts(true);
    }



    $(document).on("click", ".hbspt-form input, .hbspt-form textarea", function() {
        let el = $(this);
        el.focus();
    });

});

function applyWordBreakOnZoom() {
    const zoomLevel = window.devicePixelRatio;

    // Remove all zoom classes before applying a new one
    const zoomClasses = [
        'zoom-25',
        'zoom-33',
        'zoom-50',
        'zoom-67',
        'zoom-75',
        'zoom-90',
        'zoom-100',
        'zoom-110',
        'zoom-125',
        'zoom-150',
        'zoom-175',
        'zoom-200',
        'zoom-250',
        'zoom-300',
        'zoom-400',
        'zoom-500'
    ];
    document.documentElement.classList.remove(...zoomClasses);

    // Determine which class to add based on zoom level
    if (zoomLevel < 0.3) {
        document.documentElement.classList.add('zoom-25');
    } else if (zoomLevel < 0.42) {
        document.documentElement.classList.add('zoom-33');
    } else if (zoomLevel < 0.59) {
        document.documentElement.classList.add('zoom-50');
    } else if (zoomLevel < 0.71) {
        document.documentElement.classList.add('zoom-67');
    } else if (zoomLevel < 0.825) {
        document.documentElement.classList.add('zoom-75');
    } else if (zoomLevel < 0.95) {
        document.documentElement.classList.add('zoom-90');
    } else if (zoomLevel < 1.05) {
        document.documentElement.classList.add('zoom-100');
    } else if (zoomLevel < 1.18) {
        document.documentElement.classList.add('zoom-110');
    } else if (zoomLevel < 1.38) {
        document.documentElement.classList.add('zoom-125');
    } else if (zoomLevel < 1.63) {
        document.documentElement.classList.add('zoom-150');
    } else if (zoomLevel < 1.88) {
        document.documentElement.classList.add('zoom-175');
    } else if (zoomLevel < 2.25) {
        document.documentElement.classList.add('zoom-200');
    } else if (zoomLevel < 2.75) {
        document.documentElement.classList.add('zoom-250');
    } else if (zoomLevel < 3.5) {
        document.documentElement.classList.add('zoom-300');
    } else if (zoomLevel < 4.5) {
        document.documentElement.classList.add('zoom-400');
    } else {
        document.documentElement.classList.add('zoom-500');
    }
}

applyWordBreakOnZoom();
window.addEventListener('resize', applyWordBreakOnZoom);

function waitForElement(selector, callback) {
    const el = document.querySelector(selector);
    if (el) {
        callback(el);
        return;
    }

    const observer = new MutationObserver(() => {
        const el = document.querySelector(selector);
        if (el) {
            observer.disconnect();
            callback(el);
        }
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true,
    });
}

waitForElement('.cky-btn-revisit-wrapper', (el) => {
    el.classList.add('bme-app-hide');
});