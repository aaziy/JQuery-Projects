// ================================================================
// jQuery Basic Concepts and DOM Manipulation Examples
// ================================================================

// ================================================================
// 1. SELECTORS AND ELEMENT FINDING
// ================================================================

// Basic selectors
$(function() {
    // ✓ CORRECT: Using ID selector
    $('#main-header').text('Welcome'); // Find by ID
    
    // ✓ CORRECT: Using class selector
    $('.button').addClass('highlight'); // Find all elements with class
    
    // ✓ CORRECT: Using element selector
    $('p').css('color', 'blue'); // Find all p tags
});

/**
 * Advanced selector example
 */
function demonstrateSelectors() {
    // Find all inputs inside a form
    $('form input');
    
    // Find elements with specific attributes
    $('[data-id="5"]');
    $('input[type="text"]');
    
    // Find multiple types
    $('h1, h2, h3');
    
    // Hierarchical selection
    $('#container > li');      // Direct children only
    $('#container li');        // All descendants
}

// ================================================================
// 2. ELEMENT FILTERING AND TRAVERSAL
// ================================================================

function demonstrateTraversal() {
    const list = $('#todo-list');
    
    // Find children/parents/siblings
    list.find('li');           // Find descendants
    list.children('li');       // Find direct children
    list.parent();             // Get parent
    list.parents();            // Get all parents
    list.siblings();           // Get sibling elements
    
    // Filter results
    list.find('li').filter('.completed');  // Filter matching selector
    list.find('li').first();   // Get first
    list.find('li').last();    // Get last
    list.find('li').eq(2);     // Get by index
    
    // Check if element exists
    if (list.length) {
        console.log('Element found');
    }
}

// ================================================================
// 3. CONTENT MANIPULATION
// ================================================================

/**
 * ❌ WRONG: Manipulating content inefficiently
 */
function wrongContentManipulation() {
    // Inefficient: Multiple DOM queries
    const $container = $('#container'); // 1st query
    $container.text('Text');
    $('#container').append('<p>New</p>'); // 2nd query
    $('#container').html('<div>Content</div>'); // 3rd query
}

/**
 * ✓ CORRECT: Cache selector and manipulate
 */
function correctContentManipulation() {
    const $container = $('#container'); // Single query, cached
    
    // Get content
    const text = $container.text();
    const html = $container.html();
    
    // Set content (removes old content)
    $container.text('New text');
    $container.html('<b>Bold HTML</b>');
    
    // Append/Prepend (adds to existing)
    $container.append('<p>At end</p>');
    $container.prepend('<p>At start</p>');
    
    // Replace content
    $container.replaceWith('<section>Replaced</section>');
}

// ================================================================
// 4. ATTRIBUTE AND DATA MANIPULATION
// ================================================================

function demonstrateAttributes() {
    const $element = $('img#profile');
    
    // Get/Set attributes
    $element.attr('src');                    // Get src
    $element.attr('src', '/new-image.jpg'); // Set src
    $element.attr({                         // Set multiple
        src: '/image.jpg',
        alt: 'Profile image',
        'data-id': '123'
    });
    
    // Check attribute exists
    if ($element.attr('data-id')) {
        console.log('Has data-id attribute');
    }
    
    // Remove attribute
    $element.removeAttr('disabled');
    
    // Use .prop() for properties (checked, selected, disabled)
    $('input[type="checkbox"]').prop('checked', true);
    $('input[type="checkbox"]').prop('checked', false);
    
    // Store/retrieve data
    $element.data('userId', 123);
    const userId = $element.data('userId'); // Retrieve as 123 (number)
    
    // Getting data-* attributes
    $element.data('firstName');  // Gets value of data-first-name attribute
}

// ================================================================
// 5. CLASS MANIPULATION
// ================================================================

function demonstrateClasses() {
    const $button = $('#submit-btn');
    
    // Add class
    $button.addClass('active');
    $button.addClass('highlight primary'); // Multiple
    
    // Remove class
    $button.removeClass('disabled');
    $button.removeClass('highlight primary'); // Multiple
    
    // Toggle class
    $button.toggleClass('active');
    
    // Check if has class
    if ($button.hasClass('disabled')) {
        console.log('Button is disabled');
    }
    
    // Replace class
    $button.removeClass('primary').addClass('secondary');
}

// ================================================================
// 6. ELEMENT CREATION AND MANIPULATION
// ================================================================

/**
 * ❌ WRONG: Creating multiple elements inefficiently
 */
function wrongElementCreation() {
    const items = ['Apple', 'Banana', 'Orange'];
    
    items.forEach(item => {
        $('#list').append('<li>' + item + '</li>'); // Creates DOM node each time
    });
}

/**
 * ✓ CORRECT: Build HTML string and append once
 */
function correctElementCreation() {
    const items = ['Apple', 'Banana', 'Orange'];
    
    // Build HTML string
    let html = '';
    items.forEach(item => {
        html += '<li>' + item + '</li>';
    });
    
    // Append once (single DOM operation)
    $('#list').html(html);
}

/**
 * Alternative: Using jQuery to create elements
 */
function createElementsWithJQuery() {
    const $ul = $('<ul></ul>').attr('id', 'items');
    
    $.each(['Apple', 'Banana', 'Orange'], function(index, item) {
        $ul.append($('<li></li>').text(item));
    });
    
    $('#container').append($ul);
}

/**
 * Clone elements
 */
function demonstrateCloning() {
    const $original = $('#template');
    
    // Clone without event handlers
    const $clone1 = $original.clone();
    
    // Clone with event handlers
    const $clone2 = $original.clone(true);
    
    // Clone and insert
    $original.clone().appendTo('#output');
}

// ================================================================
// 7. CSS STYLE MANIPULATION
// ================================================================

function demonstrateStyles() {
    const $box = $('.box');
    
    // Get style
    const color = $box.css('color');
    const fontSize = $box.css('font-size');
    
    // Set single style
    $box.css('color', 'red');
    $box.css('background-color', '#f0f0f0');
    
    // Set multiple styles at once
    $box.css({
        color: 'white',
        backgroundColor: 'black',
        borderRadius: '5px',
        padding: '10px'
    });
    
    // Increase numeric values
    const currentWidth = parseInt($box.css('width'));
    $box.css('width', (currentWidth + 50) + 'px');
    
    // Compute final style (includes cascading CSS)
    const computedColor = $box.css('color'); // Gets actual rendered color
}

// ================================================================
// 8. SIZE AND POSITION
// ================================================================

function demonstrateSizeAndPosition() {
    const $element = $('#content');
    
    // Dimensions
    $element.width();           // Content width
    $element.height();          // Content height
    $element.innerWidth();      // Width + padding
    $element.innerHeight();     // Height + padding
    $element.outerWidth();      // Width + padding + border
    $element.outerHeight();     // Height + padding + border
    $element.outerHeight(true); // Height + padding + border + margin
    
    // Set dimensions
    $element.width(300);
    $element.height(200);
    
    // Offset (from document)
    const offset = $element.offset();
    console.log(offset.top, offset.left);
    
    // Position (from parent/positioned ancestor)
    const position = $element.position();
    console.log(position.top, position.left);
    
    // Scroll position
    $(window).scrollTop();      // Vertical scroll
    $(window).scrollLeft();     // Horizontal scroll
}

// ================================================================
// 9. FORM MANIPULATION
// ================================================================

function demonstrateForms() {
    const $form = $('#contact-form');
    
    // Get form values
    const name = $('[name="name"]').val();
    const email = $('[name="email"]').val();
    
    // Set form values
    $('[name="email"]').val('user@example.com');
    $('[name="country"]').val('USA');
    
    // Checkbox/Radio
    $('[name="agree"]').prop('checked', true);
    
    // Select option
    $('[name="options"]').val('option2');
    
    // Clear form
    $form[0].reset(); // Using vanilla JS
    // OR
    $('input, textarea').val('');
    $('input[type="checkbox"]').prop('checked', false);
    
    // Form serialization
    const formData = $form.serialize();
    console.log(formData); // "name=John&email=john@test.com"
    
    const arrayData = $form.serializeArray();
    console.log(arrayData);
    // [
    //   { name: 'name', value: 'John' },
    //   { name: 'email', value: 'john@test.com' }
    // ]
}

// ================================================================
// 10. CHECKING ELEMENT STATE
// ================================================================

function checkElementState() {
    const $element = $('#element');
    
    // Check if element exists
    if ($element.length) {
        console.log('Element exists');
    }
    
    // Check if visible/hidden
    if ($element.is(':visible')) {
        console.log('Element is visible');
    }
    
    if ($element.is(':hidden')) {
        console.log('Element is hidden');
    }
    
    // Check states
    if ($('input').is(':checked')) {
        console.log('Input is checked');
    }
    
    if ($('input').is(':disabled')) {
        console.log('Input is disabled');
    }
    
    // Test custom condition
    if ($element.hasClass('active')) {
        console.log('Has active class');
    }
}

// ================================================================
// 11. PRACTICAL EXAMPLE: Todo List Item Manager
// ================================================================

class TodoItemManager {
    constructor(itemSelector) {
        this.$items = $(itemSelector);
        this.initializeItems();
    }
    
    initializeItems() {
        this.$items.each((index, element) => {
            this.enhanceItem($(element));
        });
    }
    
    enhanceItem($item) {
        // Add delete button
        const $deleteBtn = $('<button class="delete">X</button>');
        $item.append($deleteBtn);
        
        // Store original text
        $item.data('originalText', $item.find('span').text());
        
        // Add click handler
        $deleteBtn.on('click', () => {
            this.deleteItem($item);
        });
    }
    
    deleteItem($item) {
        const text = $item.data('originalText');
        console.log('Deleting:', text);
        
        $item.fadeOut(300, function() {
            $(this).remove();
        });
    }
    
    addItem(text) {
        const newItem = $('<li><span>' + text + '</span></li>');
        this.enhanceItem(newItem);
        $('#todo-list').append(newItem);
        newItem.fadeIn();
    }
}

// Usage
$(function() {
    const manager = new TodoItemManager('#todo-list li');
    
    // Add event for new items
    $('#add-btn').on('click', function() {
        const text = $('#todo-input').val();
        if (text) {
            manager.addItem(text);
            $('#todo-input').val('');
        }
    });
});

// ================================================================
// 12. UTILITY FUNCTIONS
// ================================================================

/**
 * Check if element is in viewport
 */
function isInViewport($element) {
    const elementTop = $element.offset().top;
    const elementBottom = elementTop + $element.outerHeight();
    const viewportTop = $(window).scrollTop();
    const viewportBottom = viewportTop + $(window).height();
    
    return elementBottom > viewportTop && elementTop < viewportBottom;
}

/**
 * Highlight element for debugging
 */
function debugHighlight($element) {
    // ✓ CORRECT: Safe way to add temporary styles
    const originalStyles = {
        outline: $element.css('outline'),
        backgroundColor: $element.css('backgroundColor')
    };
    
    $element.css({
        outline: '3px solid red',
        backgroundColor: 'rgba(255, 0, 0, 0.1)'
    });
    
    // Restore after 3 seconds
    setTimeout(function() {
        $element.css(originalStyles);
    }, 3000);
}

/**
 * Safe element content update
 */
function safeUpdateContent($element, htmlContent) {
    // ✓ CORRECT: Using text for plain text, html for HTML
    if (htmlContent.includes('<')) {
        // Has HTML tags
        $element.html(htmlContent);
    } else {
        // Plain text is safer (prevents XSS)
        $element.text(htmlContent);
    }
}

/**
 * Batch element updates
 */
function updateMultipleElements(updates) {
    // ✓ CORRECT: Batch updates together
    const $container = $('#container');
    
    // Detach for faster updates
    $container.detach();
    
    // Make all changes
    $.each(updates, function(selector, content) {
        $(selector).html(content);
    });
    
    // Reattach to DOM
    $container.appendTo('body');
}

// ================================================================
// Export for module usage
// ================================================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        TodoItemManager,
        isInViewport,
        debugHighlight,
        safeUpdateContent,
        updateMultipleElements
    };
}
