// ================================================================
// jQuery Effects and Animations Examples
// ================================================================

// ================================================================
// 1. BASIC SHOW/HIDE EFFECTS
// ================================================================

/**
 * Show and hide elements with duration
 */
function demonstrateShowHide() {
    // Instant show/hide
    $('#element').show();
    $('#element').hide();
    $('#element').toggle();
    
    // With duration (milliseconds)
    $('#element').show(300);                // 300ms
    $('#element').hide(500);
    $('#element').toggle(400);
    
    // With named durations
    $('#element').show('slow');             // 600ms
    $('#element').hide('fast');             // 200ms
    
    // With callback function
    $('#element').show(300, function() {
        console.log('Show animation complete');
    });
}

/**
 * ❌ WRONG: Not waiting for animation to complete
 */
function wrongAnimationSequence() {
    $('#box').bounce();      // Custom animation
    $('#box').remove();      // ❌ Removes immediately, before bounce finishes
}

/**
 * ✓ CORRECT: Using callback to wait for animation
 */
function correctAnimationSequence() {
    $('#box').bounce(function() {  // With callback
        $('#box').remove();        // Removes after bounce
    });
}

// ================================================================
// 2. FADE EFFECTS
// ================================================================

function demonstrateFadeEffects() {
    // Fade in/out/toggle
    $('#element').fadeIn();           // Fade to opacity 1
    $('#element').fadeOut();          // Fade to opacity 0
    $('#element').fadeToggle();       // Toggle fade
    
    // With duration
    $('#element').fadeIn(300);
    $('#element').fadeOut(500);
    $('#element').fadeToggle('slow');
    
    // Fade to specific opacity
    $('#element').fadeTo(300, 0.5);   // 50% opacity over 300ms
    $('#element').fadeTo('fast', 0.3);
    
    // With callback
    $('#element').fadeOut(300, function() {
        console.log('Fade complete');
    });
}

/**
 * Practical example: Fade elements in sequence
 */
function fadeElementsInSequence() {
    $('#element1').fadeIn(300, function() {
        $('#element2').fadeIn(300, function() {
            $('#element3').fadeIn(300);
        });
    });
}

// ================================================================
// 3. SLIDE EFFECTS
// ================================================================

function demonstrateSlideEffects() {
    // Slide down/up/toggle
    $('#element').slideDown();        // Slide down (increase height)
    $('#element').slideUp();          // Slide up (decrease height)
    $('#element').slideToggle();      // Toggle slide
    
    // With duration
    $('#element').slideDown(300);
    $('#element').slideUp(500);
    $('#element').slideToggle('slow');
    
    // With callback
    $('#element').slideDown(300, function() {
        console.log('Slide down complete');
    });
}

/**
 * Practical: Accordion-style menu
 */
function createAccordion() {
    $(function() {
        // Hide all sections except first
        $('.section-content').not(':first').hide();
        
        // Handle click
        $('.section-header').click(function() {
            // Slide up all other sections
            $('.section-content').not($(this).next()).slideUp();
            
            // Toggle clicked section
            $(this).next('.section-content').slideToggle();
        });
    });
}

// ================================================================
// 4. CUSTOM ANIMATIONS
// ================================================================

/**
 * Using .animate() for custom animations
 */
function demonstrateCustomAnimations() {
    // Animate CSS properties
    $('#box').animate({
        left: '250px',
        opacity: 0.5,
        height: '400px'
    }, 1000);
    
    // With options
    $('#box').animate(
        {
            left: '250px',
            backgroundColor: '#ff0000'
        },
        {
            duration: 1000,
            easing: 'linear',
            complete: function() {
                console.log('Animation complete');
            }
        }
    );
    
    // Common easing functions: 'linear', 'swing'
    $('#box').animate({ left: '250px' }, 1000, 'linear');
}

/**
 * ❌ WRONG: Animating non-numeric properties
 */
function wrongAnimateUsage() {
    // ❌ Colors, sizes in px - be careful
    $('#element').animate({
        backgroundColor: '#ff0000'  // ❌ Won't animate (non-numeric)
    }, 1000);
}

/**
 * ✓ CORRECT: Only animate numeric properties
 */
function correctAnimateUsage() {
    // ✓ These animate properly
    $('#element').animate({
        left: '250px',           // ✓ Numeric
        opacity: 0.5,            // ✓ Numeric (0-1)
        height: '200px',         // ✓ Numeric
        marginLeft: '50px'       // ✓ Numeric
    }, 1000);
}

/**
 * Chain multiple animations
 */
function chainedAnimations() {
    $('#element')
        .animate({ left: '100px' }, 500)
        .animate({ top: '100px' }, 500)
        .animate({ left: '0px' }, 500)
        .animate({ top: '0px' }, 500);
}

/**
 * Animation with step function (fire during animation)
 */
function animationWithSteps() {
    $('#progress').animate(
        { width: '100%' },
        {
            duration: 5000,
            step: function(now) {
                // Update progress display
                $('.progress-text').text(Math.round(now) + '%');
            },
            complete: function() {
                console.log('Animation finished');
            }
        }
    );
}

// ================================================================
// 5. DELAYS AND QUEUE CONTROL
// ================================================================

/**
 * Delay between animations
 */
function demonstrateDelay() {
    $('#element')
        .fadeIn(300)              // Fade in over 300ms
        .delay(2000)              // Wait 2 seconds
        .fadeOut(300)             // Fade out over 300ms
        .delay(1000)
        .fadeIn(300);
}

/**
 * Clearing and controlling animation queue
 */
function controlAnimationQueue() {
    // Stop current animation
    $('#element').stop();         // Stop, leave current state
    $('#element').stop(true);     // Clear queue
    $('#element').stop(true, true); // Clear queue and jump to end
    
    // Finish all animations immediately
    $('#element').finish();
    
    // Clear queue without stopping current
    $('#element').clearQueue();
}

/**
 * Practical: Stop animation on hover
 */
function stopAnimationOnHover() {
    $('#slider-container').hover(
        function() {
            // Mouse enter - stop slideshow
            $('.slides').stop(true, true);
        },
        function() {
            // Mouse leave - resume slideshow
            animateSlides();
        }
    );
}

/**
 * Get queue length
 */
function checkQueueLength() {
    const queueLength = $('#element').queue().length;
    console.log('Animations queued:', queueLength);
    
    // Get complete queue
    const queue = $('#element').queue();
    console.log('Queue:', queue);
}

// ================================================================
// 6. MULTIPLE EFFECTS TOGETHER
// ================================================================

/**
 * Combination: Slide and Fade
 */
function combinedEffects() {
    // Slide down while fading in
    $('#element')
        .slideDown(300)
        .animate({ opacity: 1 }, { queue: false, duration: 300 });
    
    // Without queue: false, animations run sequentially
}

/**
 * Practical: Loading indicator with alternating colors
 */
function loadingIndicator() {
    $(function() {
        setInterval(function() {
            $('#spinner')
                .animate({ opacity: 0.3 }, 500)
                .animate({ opacity: 1 }, 500);
        }, 1000);
    });
}

// ================================================================
// 7. EFFECTS WITH EVENT HANDLERS
// ================================================================

/**
 * Show/Hide based on events
 */
function effectsWithEvents() {
    // Click to toggle visibility
    $('#toggle-btn').click(function() {
        $('#content').slideToggle(300);
        $(this).text($(this).text() === 'Show' ? 'Hide' : 'Show');
    });
    
    // Hover effects
    $('.card').hover(
        function() {
            // Mouse enter
            $(this).animate({ translateY: '-10px' }, 200);
        },
        function() {
            // Mouse leave
            $(this).animate({ translateY: '0px' }, 200);
        }
    );
}

// ================================================================
// 8. PRACTICAL EXAMPLES
// ================================================================

/**
 * Example 1: Smooth scroll to element
 */
function smoothScrollToElement(selector) {
    const target = $(selector);
    
    if (target.length) {
        $('html, body').animate(
            {
                scrollTop: target.offset().top - 100  // 100px offset from top
            },
            800  // 800ms duration
        );
    }
}

// Usage
$(function() {
    $('a[href^="#"]').click(function(e) {
        e.preventDefault();
        const target = $(this).attr('href');
        smoothScrollToElement(target);
    });
});

/**
 * Example 2: Animated counter
 */
function animateCounter(selector, targetValue, duration = 2000) {
    const $element = $(selector);
    
    $element.animate(
        { counter: 0 },
        {
            duration: duration,
            step: function(now) {
                $element.text(Math.ceil(now));
            },
            complete: function() {
                $element.text(targetValue);
            }
        }
    );
}

// Usage
$(function() {
    animateCounter('#user-count', 1000);
    animateCounter('#product-count', 5000);
});

/**
 * Example 3: Notification toast with auto-hide
 */
function showNotification(message, duration = 3000) {
    const $notification = $('<div class="notification">' + message + '</div>')
        .appendTo('body')
        .css({
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '20px',
            backgroundColor: '#4CAF50',
            color: 'white',
            borderRadius: '4px',
            zIndex: 9999,
            opacity: 0
        })
        .animate({ opacity: 1 }, 300);
    
    // Auto-hide
    setTimeout(function() {
        $notification.animate({ opacity: 0 }, 300, function() {
            $notification.remove();
        });
    }, duration);
}

// Usage
$(function() {
    showNotification('Item added to cart!');
});

/**
 * Example 4: Image gallery with lightbox effect
 */
class ImageGalleryLightbox {
    constructor(gallerySelector) {
        this.$gallery = $(gallerySelector);
        this.initializeLightbox();
    }
    
    initializeLightbox() {
        // Create lightbox HTML
        this.$lightbox = $(`
            <div class="lightbox" style="display: none; position: fixed; 
                top: 0; left: 0; width: 100%; height: 100%; 
                background: rgba(0,0,0,0.8); z-index: 10000;">
                <div class="lightbox-content" style="position: absolute; 
                    top: 50%; left: 50%; transform: translate(-50%, -50%);">
                    <img class="lightbox-image" style="max-width: 90vw; max-height: 90vh;">
                    <span class="lightbox-close" style="position: absolute; 
                        top: 20px; right: 30px; color: white; font-size: 40px; 
                        cursor: pointer;">&times;</span>
                </div>
            </div>
        `).appendTo('body');
        
        // Click image to open lightbox
        this.$gallery.on('click', 'img', (e) => {
            const src = $(e.target).attr('src');
            this.$lightbox.find('.lightbox-image').attr('src', src);
            this.$lightbox.fadeIn(300);
        });
        
        // Click to close
        this.$lightbox.on('click', () => {
            this.$lightbox.fadeOut(300);
        });
    }
}

/**
 * Example 5: Progress bar animation
 */
function updateProgressBar(percentage) {
    const $progressBar = $('#progress-bar');
    
    $progressBar.animate(
        { width: percentage + '%' },
        {
            duration: 800,
            easing: 'easeInOutQuad'
        }
    );
    
    // Update text
    $progressBar.text(percentage + '%');
}

/**
 * Example 6: Pulse effect
 */
function pulseEffect(selector, times = 3) {
    const $element = $(selector);
    let count = 0;
    
    function pulse() {
        if (count < times * 2) {
            if (count % 2 === 0) {
                $element.animate({ opacity: 0.5 }, 300);
            } else {
                $element.animate({ opacity: 1 }, 300);
            }
            count++;
            setTimeout(pulse, 300);
        }
    }
    
    pulse();
}

/**
 * Example 7: Shake effect (error notification)
 */
function shakeEffect(selector, distance = 5, duration = 100) {
    const $element = $(selector);
    const originalPosition = $element.css('left');
    
    function shake(times) {
        if (times > 0) {
            $element
                .animate({ left: distance }, duration)
                .animate({ left: -distance }, duration, function() {
                    shake(times - 1);
                });
        } else {
            $element.animate({ left: originalPosition }, duration);
        }
    }
    
    shake(3);
}

/**
 * Example 8: Typewriter effect (text animation)
 */
function typewriterEffect(selector, text, speed = 50) {
    const $element = $(selector);
    $element.text('');
    
    let index = 0;
    
    function type() {
        if (index < text.length) {
            $element.text($element.text() + text.charAt(index));
            index++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Usage
$(function() {
    typewriterEffect('#text-container', 'Welcome to jQuery animations!', 50);
});

// ================================================================
// 9. PERFORMANCE TIPS
// ================================================================

/**
 * ❌ WRONG: Animating many elements causes performance issues
 */
function wrongManyAnimations() {
    // Animating 100+ elements at once = slow
    for (let i = 0; i < 100; i++) {
        $('.box:eq(' + i + ')').animate({ left: '100px' }, 1000);
    }
}

/**
 * ✓ CORRECT: Use CSS animations for many elements
 */
function correctManyAnimations() {
    // Use CSS instead (GPU accelerated)
    $('.box').addClass('animate-to-right');
    
    // CSS in stylesheet:
    // @keyframes slideRight {
    //   from { left: 0; }
    //   to { left: 100px; }
    // }
    // .animate-to-right {
    //   animation: slideRight 1s ease-out;
    // }
}

/**
 * ✓ Disable animations on low-performance devices
 */
function respectUserPreferences() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
        // Skip jQuery animations, use instant changes
        $.fn.animate = function(props, duration, easing, complete) {
            return this.each(function() {
                $(this).css(props);
                if (complete) {
                    complete.call(this);
                }
            });
        };
    }
}

// ================================================================
// Export for module usage
// ================================================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        smoothScrollToElement,
        animateCounter,
        showNotification,
        ImageGalleryLightbox,
        updateProgressBar,
        pulseEffect,
        shakeEffect,
        typewriterEffect,
        createAccordion
    };
}
