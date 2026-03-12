// ================================================================
// jQuery Event Handling Examples
// ================================================================

// ================================================================
// 1. BASIC EVENT LISTENERS
// ================================================================

/**
 * Attaching event handlers
 */
function basicEventListeners() {
    // Click event
    $('#button').click(function() {
        console.log('Button clicked');
    });
    
    // Double click
    $('#button').dblclick(function() {
        console.log('Button double-clicked');
    });
    
    // Mouse events
    $('#box').mouseover(function() {
        console.log('Mouse over box');
    });
    
    $('#box').mouseout(function() {
        console.log('Mouse left box');
    });
    
    $('#box').mouseenter(function() {
        console.log('Mouse entered box');
    });
    
    $('#box').mouseleave(function() {
        console.log('Mouse left box');
    });
    
    $('#box').mousemove(function(e) {
        console.log('Mouse X:', e.pageX, 'Y:', e.pageY);
    });
}

/**
 * Focus and blur events
 */
function focusBlurEvents() {
    $('input').focus(function() {
        console.log('Input focused');
        $(this).addClass('focused');
    });
    
    $('input').blur(function() {
        console.log('Input lost focus');
        $(this).removeClass('focused');
    });
}

/**
 * Keyboard events
 */
function keyboardEvents() {
    $(document).keydown(function(e) {
        console.log('Key pressed:', e.which);
        
        // Detect specific keys
        if (e.which === 13) {  // Enter
            console.log('Enter key pressed');
        }
        if (e.which === 27) {  // Escape
            console.log('Escape key pressed');
        }
    });
    
    $(document).keyup(function(e) {
        console.log('Key released:', e.which);
    });
    
    $(document).keypress(function(e) {
        console.log('Key:', String.fromCharCode(e.which));
    });
}

/**
 * Change event on form elements
 */
function changeEvents() {
    $('select').change(function() {
        const selected = $(this).val();
        console.log('Selected:', selected);
    });
    
    $('input[type="checkbox"]').change(function() {
        const isChecked = $(this).prop('checked');
        console.log('Checked:', isChecked);
    });
    
    $('textarea').change(function() {
        const text = $(this).val();
        console.log('Text changed:', text);
    });
}

// ================================================================
// 2. EVENT DELEGATION (KEY CONCEPT)
// ================================================================

/**
 * ❌ WRONG: Method doesn't work for dynamically added elements
 */
function wrongEventDelegation() {
    // Attaches handler only to existing elements
    $('.delete-btn').click(function() {
        $(this).closest('li').remove();
    });
    
    // Later when dynamically adding item:
    $('#list').append('<li><button class="delete-btn">Delete</button></li>');
    // ❌ New button has NO click handler!
}

/**
 * ✓ CORRECT: Event delegation handles dynamic elements
 */
function correctEventDelegation() {
    // Attach handler to parent that exists
    $(document).on('click', '.delete-btn', function() {
        $(this).closest('li').remove();
    });
    
    // Later when dynamically adding item:
    $('#list').append('<li><button class="delete-btn">Delete</button></li>');
    // ✓ New button automatically has the handler (works!)
}

/**
 * Event delegation best practices
 */
function eventDelegationBestPractices() {
    // Attach to closest parent that exists (not document)
    // More efficient than attaching to document
    $('#item-list').on('click', '.item', itemClickHandler);
    $('#item-list').on('dblclick', '.item', itemDoubleClickHandler);
    $('#item-list').on('mouseover', '.item', itemHoverHandler);
    
    // Form inputs
    $('#form').on('submit', 'form', formSubmitHandler);
    $('#form').on('change', 'input[type="checkbox"]', checkboxChangeHandler);
    
    // Nested delegation
    $('table').on('click', 'td', function() {
        // Handler fires for clicks on td elements
    });
}

// ================================================================
// 3. THE EVENT OBJECT
// ================================================================

/**
 * Understanding event object properties
 */
function understandEventObject() {
    $('#element').click(function(event) {
        // Event type
        console.log(event.type);                    // 'click'
        
        // Target information
        console.log(event.target);                  // Element clicked
        console.log(event.currentTarget);           // Element handler attached to
        console.log($(event.target));               // jQuery wrapped target
        
        // Coordinates
        console.log(event.pageX, event.pageY);      // Page relative
        console.log(event.clientX, event.clientY);  // Viewport relative
        console.log(event.screenX, event.screenY);  // Screen relative
        
        // Key information (for keyboard events)
        console.log(event.keyCode);                 // ASCII code
        console.log(event.which);                   // Cross-browser
        
        // Modifier keys
        console.log(event.ctrlKey);                 // Ctrl pressed?
        console.log(event.shiftKey);                // Shift pressed?
        console.log(event.altKey);                  // Alt pressed?
        console.log(event.metaKey);                 // Cmd/Meta pressed?
        
        // Prevent default behavior
        event.preventDefault();
        
        // Stop event bubbling
        event.stopPropagation();
        
        // Both prevent and stop
        return false;
    });
}

/**
 * Practical event object usage
 */
function practicalEventUsage() {
    // Prevent form submission
    $('form').submit(function(e) {
        e.preventDefault();
        console.log('Form prevented from submitting');
    });
    
    // Detect keyboard shortcuts
    $(document).keydown(function(e) {
        // Ctrl+S save
        if (e.ctrlKey && e.which === 83) {
            e.preventDefault();
            saveDocument();
        }
        
        // Cmd+S on Mac
        if (e.metaKey && e.which === 83) {
            e.preventDefault();
            saveDocument();
        }
    });
    
    // Click outside to close menu
    $(document).click(function(e) {
        const $menu = $('#menu');
        
        if (!$(e.target).closest('#menu-btn').length && !$(e.target).closest($menu).length) {
            $menu.fadeOut();
        }
    });
}

// ================================================================
// 4. MULTIPLE EVENT LISTENERS
// ================================================================

/**
 * Binding multiple events
 */
function multipleEventListeners() {
    const handler = function() {
        console.log('Handler called');
    };
    
    // Method 1: Chain multiple handlers
    $('#element')
        .click(handler)
        .mouseover(handler)
        .mouseout(handler);
    
    // Method 2: Bind same handler to multiple events
    $('#element').on('click mouseover mouseout', handler);
    
    // Method 3: Different handlers for different events
    $('#element')
        .on('click', clickHandler)
        .on('mouseover', hoverHandler)
        .on('change', changeHandler);
    
    // Method 4: Object syntax with .on()
    $('#element').on({
        click: clickHandler,
        mouseover: hoverHandler,
        change: changeHandler
    });
}

// ================================================================
// 5. ONE-TIME EVENTS
// ================================================================

/**
 * Events that fire only once
 */
function oneTimeEvents() {
    // One-time click
    $('#button').one('click', function() {
        console.log('This handler fires only once');
    });
    
    // One-time with delegation
    $(document).one('click', '.init-btn', function() {
        initializeComponent();
    });
}

// ================================================================
// 6. REMOVING EVENT HANDLERS
// ================================================================

/**
 * Unbinding events
 */
function removingEventHandlers() {
    const myHandler = function() {
        console.log('Handler');
    };
    
    // Attach with named function (for later removal)
    $('#button').on('click', myHandler);
    
    // Remove specific handler
    $('#button').off('click', myHandler);
    
    // Remove all handlers of type
    $('#button').off('click');
    
    // Remove all handlers
    $('#button').off();
    
    // Remove delegated handlers
    $(document).off('click', '.item');
}

/**
 * Temporary event handling
 */
function temporaryEvents() {
    // Use .one() for one-time handlers
    $('#button').one('click', function() {
        console.log('Only fires once');
    });
    
    // Or manually remove after first use
    $('#button').on('click', function handler() {
        console.log('Handler');
        $(this).off('click', handler);  // Remove self
    });
}

// ================================================================
// 7. HOVER EVENTS
// ================================================================

/**
 * Hover method (mouseenter + mouseleave)
 */
function hoverEvents() {
    $('.item').hover(
        function() {
            // Mouse enter
            $(this).addClass('hovered');
            $(this).find('.details').slideDown();
        },
        function() {
            // Mouse leave
            $(this).removeClass('hovered');
            $(this).find('.details').slideUp();
        }
    );
}

/**
 * Difference between mouseover and mouseenter
 */
function mouseover_vs_mouseenter() {
    // mouseover: bubbles, fires even when entering child elements
    $('#parent').mouseover(function(e) {
        if (e.target === this) {
            console.log('Entered parent (no child nodes)');
        }
    });
    
    // mouseenter: doesn't bubble, fires only when entering element
    $('#parent').mouseenter(function() {
        console.log('Entered parent (regardless of children)');
    });
}

// ================================================================
// 8. EVENT NAMESPACING
// ================================================================

/**
 * Using event namespaces for organization
 */
function eventNamespacing() {
    // Attach with namespace
    $('#element').on('click.myApp', function() {
        console.log('Click in myApp namespace');
    });
    
    $('#element').on('click.otherApp', function() {
        console.log('Click in otherApp namespace');
    });
    
    // Remove specific namespaced handler
    $('#element').off('click.myApp');
    
    // Remove all namespaced events
    $('#element').off('.myApp');
    
    // Trigger specific namespace
    $('#element').trigger('click.myApp');
}

// ================================================================
// 9. PRACTICAL EVENT EXAMPLES
// ================================================================

/**
 * Example 1: Form validation on input
 */
function formValidation() {
    $('#email-input').on('blur', function() {
        const email = $(this).val();
        const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        
        if (isValid) {
            $(this).removeClass('error').addClass('valid');
        } else {
            $(this).removeClass('valid').addClass('error');
        }
    });
}

/**
 * Example 2: Search with debounce
 */
function searchWithDebounce() {
    let searchTimeout;
    
    $('#search-input').on('keyup', function() {
        clearTimeout(searchTimeout);
        const query = $(this).val();
        
        searchTimeout = setTimeout(function() {
            if (query.length >= 2) {
                performSearch(query);
            }
        }, 300);  // Wait 300ms after typing stops
    });
}

/**
 * Example 3: Auto-save on input change
 */
function autoSaveOnChange() {
    $('#document').on('change', 'input, textarea', function() {
        const fieldName = $(this).attr('name');
        const value = $(this).val();
        
        $.post('/api/save', {
            field: fieldName,
            value: value
        }, function() {
            console.log('Saved:', fieldName);
        });
    });
}

/**
 * Example 4: Click outside to close modal
 */
function closeModalOnClickOutside() {
    $(document).click(function(e) {
        const $modal = $('#modal');
        const $trigger = $('#modal-trigger');
        
        // Check if click is outside modal and trigger
        if (!$(e.target).closest($modal).length && 
            !$(e.target).closest($trigger).length) {
            $modal.fadeOut();
        }
    });
}

/**
 * Example 5: Right-click context menu
 */
function customContextMenu() {
    $(document).on('contextmenu', '.item', function(e) {
        e.preventDefault();
        
        // Position menu at cursor
        $('#context-menu')
            .css({
                top: e.pageY + 'px',
                left: e.pageX + 'px'
            })
            .show();
    });
    
    // Close menu on click elsewhere
    $(document).click(function() {
        $('#context-menu').hide();
    });
}

/**
 * Example 6: Drag and drop files
 */
function fileDropZone(dropZoneSelector) {
    const $dropZone = $(dropZoneSelector);
    
    // dragover
    $dropZone.on('dragover', function(e) {
        e.preventDefault();
        $(this).addClass('active');
    });
    
    // dragleave
    $dropZone.on('dragleave', function() {
        $(this).removeClass('active');
    });
    
    // drop
    $dropZone.on('drop', function(e) {
        e.preventDefault();
        $(this).removeClass('active');
        
        const files = e.originalEvent.dataTransfer.files;
        handleFiles(files);
    });
}

/**
 * Example 7: Keyboard shortcuts
 */
function keyboardShortcuts() {
    $(document).keydown(function(e) {
        // Check for key combinations
        if (e.ctrlKey || e.metaKey) {
            switch(String.fromCharCode(e.which).toLowerCase()) {
                case 's':  // Ctrl+S
                    e.preventDefault();
                    saveDocument();
                    break;
                case 'n':  // Ctrl+N
                    e.preventDefault();
                    newDocument();
                    break;
                case 'z':  // Ctrl+Z
                    e.preventDefault();
                    undo();
                    break;
            }
        }
    });
}

/**
 * Example 8: Scroll events
 */
function scrollEvents() {
    $(window).on('scroll', function() {
        const scrollTop = $(this).scrollTop();
        
        // Sticky header
        if (scrollTop > 100) {
            $('#header').addClass('sticky');
        } else {
            $('#header').removeClass('sticky');
        }
        
        // Back-to-top button
        if (scrollTop > 200) {
            $('#back-to-top').fadeIn();
        } else {
            $('#back-to-top').fadeOut();
        }
    });
    
    // Click to scroll top
    $('#back-to-top').click(function() {
        $('html, body').animate({ scrollTop: 0 }, 300);
    });
}

/**
 * Example 9: Window resize events
 */
function resizeEvents() {
    $(window).on('resize', function() {
        const width = $(this).width();
        const height = $(this).height();
        
        // Adjust layout based on screen size
        if (width < 768) {
            $('#sidebar').hide();
        } else {
            $('#sidebar').show();
        }
    });
}

/**
 * Example 10: Page visibility
 */
function pageVisibilityEvents() {
    $(document).on('visibilitychange', function() {
        if (document.hidden) {
            console.log('Page hidden');
            pauseVideoPlayback();
        } else {
            console.log('Page visible');
            resumeVideoPlayback();
        }
    });
}

// ================================================================
// HELPER FUNCTIONS
// ================================================================

function saveDocument() {
    console.log('Document saved');
}

function newDocument() {
    console.log('New document created');
}

function undo() {
    console.log('Undo performed');
}

function performSearch(query) {
    console.log('Searching for:', query);
}

function handleFiles(files) {
    console.log('Files received:', files);
}

function pauseVideoPlayback() {
    console.log('Video paused');
}

function resumeVideoPlayback() {
    console.log('Video resumed');
}

function itemClickHandler() {
    console.log('Item clicked');
}

function itemDoubleClickHandler() {
    console.log('Item double-clicked');
}

function itemHoverHandler() {
    console.log('Item hovered');
}

function formSubmitHandler(e) {
    e.preventDefault();
    console.log('Form submitted');
}

function checkboxChangeHandler() {
    console.log('Checkbox changed');
}

function initializeComponent() {
    console.log('Component initialized');
}

// ================================================================
// Export for module usage
// ================================================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        basicEventListeners,
        eventDelegationBestPractices,
        multipleEventListeners,
        formValidation,
        searchWithDebounce,
        autoSaveOnChange,
        closeModalOnClickOutside,
        customContextMenu,
        fileDropZone,
        keyboardShortcuts,
        scrollEvents,
        resizeEvents,
        pageVisibilityEvents
    };
}
