// ================================================================
// jQuery AJAX and HTTP Request Examples
// ================================================================

// ================================================================
// 1. BASIC $.AJAX() METHOD
// ================================================================

/**
 * ✓ CORRECT: Comprehensive AJAX example
 */
function basicAjaxExample() {
    $.ajax({
        url: '/api/users',              // Endpoint
        method: 'GET',                  // HTTP method
        dataType: 'json',               // Expected response type
        success: function(data) {
            console.log('Success:', data);
        },
        error: function(jqXHR, status, error) {
            console.error('Error:', error);
            console.error('Status:', jqXHR.status);
        },
        complete: function() {
            console.log('Request complete (success or error)');
        }
    });
}

/**
 * ❌ WRONG: Not handling errors
 */
function wrongAjaxExample() {
    $.ajax({
        url: '/api/users',
        success: function(data) {
            // What if request fails? No error handling!
            $('#content').html(data);
        }
        // ❌ No error handler = silent failures
    });
}

/**
 * ✓ CORRECT: Always handle errors
 */
function correctAjaxExample() {
    $.ajax({
        url: '/api/users',
        method: 'GET',
        success: function(data) {
            $('#content').html(data);
        },
        error: function(jqXHR, status, error) {
            // Handle different error types
            if (status === 'timeout') {
                alert('Request timed out');
            } else if (jqXHR.status === 404) {
                alert('Resource not found');
            } else if (jqXHR.status === 500) {
                alert('Server error');
            } else {
                alert('Error: ' + error);
            }
        }
    });
}

// ================================================================
// 2. SHORTHAND AJAX METHODS
// ================================================================

function demonstrateShorthandMethods() {
    // $.get() - Simple GET request
    $.get('/api/users', function(data) {
        console.log('Users:', data);
    });
    
    // $.get() with params
    $.get('/api/users', { page: 1, limit: 10 }, function(data) {
        console.log('Paginated users:', data);
    });
    
    // $.post() - Simple POST request
    $.post('/api/users', {
        name: 'John Doe',
        email: 'john@example.com'
    }, function(response) {
        console.log('Created user:', response);
    });
    
    // $.getJSON() - GET and parse as JSON
    $.getJSON('/api/users/1', function(user) {
        console.log('User:', user.name);
    });
    
    // $.load() - Load HTML into element
    $('#content').load('/pages/about.html', function() {
        console.log('Content loaded');
    });
    
    // $.load() with params
    $('#content').load('/pages/search.php', { q: 'jquery' });
    
    // $.load() with callback
    $('#content').load('/pages/partial.html', function(response, status, xhr) {
        if (status === 'error') {
            console.error('Error loading:', xhr.status);
        }
    });
}

// ================================================================
// 3. SENDING DATA
// ================================================================

/**
 * Different ways to send data
 */
function demonstrateSendingData() {
    // As object (auto serialized)
    $.post('/api/users', {
        name: 'John',
        email: 'john@example.com',
        age: 30
    }, function(response) {
        console.log('User created');
    });
    
    // As query string
    $.get('/api/search', { q: 'laptop', sort: 'price' });
    // Results in: /api/search?q=laptop&sort=price
    
    // As JSON
    $.ajax({
        url: '/api/users',
        method: 'POST',
        contentType: 'application/json',
        data: JSON.stringify({
            name: 'John',
            email: 'john@example.com'
        }),
        success: function(response) {
            console.log('Created:', response);
        }
    });
    
    // Form data
    const formData = new FormData($('#myForm')[0]);
    $.ajax({
        url: '/api/upload',
        method: 'POST',
        data: formData,
        processData: false,         // Don't process data
        contentType: false,         // Don't set contentType
        success: function(response) {
            console.log('Uploaded:', response);
        }
    });
}

/**
 * Send form data via AJAX
 */
function submitFormViaAjax(formSelector) {
    $(formSelector).submit(function(e) {
        e.preventDefault();
        
        $.ajax({
            url: $(this).attr('action'),
            method: $(this).attr('method') || 'POST',
            data: $(this).serialize(),          // Serialize form
            dataType: 'json',
            success: function(response) {
                console.log('Form submitted:', response);
                // Show success message
                alert('Form submitted successfully!');
            },
            error: function(error) {
                console.error('Form submission failed:', error);
                alert('Error submitting form');
            }
        });
    });
}

// ================================================================
// 4. RESPONSE HANDLING
// ================================================================

/**
 * Handling different response types
 */
function handleDifferentResponses() {
    // JSON response
    $.ajax({
        url: '/api/users',
        dataType: 'json',
        success: function(data) {
            // data is already parsed object
            console.log(data.name);
        }
    });
    
    // HTML response
    $.ajax({
        url: '/api/template',
        dataType: 'html',
        success: function(html) {
            $('#container').html(html);
        }
    });
    
    // XML response
    $.ajax({
        url: '/api/data.xml',
        dataType: 'xml',
        success: function(xml) {
            $(xml).find('user').each(function() {
                const name = $(this).find('name').text();
                console.log(name);
            });
        }
    });
    
    // Plain text response
    $.ajax({
        url: '/api/text',
        dataType: 'text',
        success: function(text) {
            console.log(text);
        }
    });
}

/**
 * ❌ WRONG: Not checking response status
 */
function wrongResponseHandling() {
    $.ajax({
        url: '/api/users',
        success: function(response) {
            // Assume response is always valid
            displayUsers(response);  // May fail if response is error
        }
    });
}

/**
 * ✓ CORRECT: Validate response
 */
function correctResponseHandling() {
    $.ajax({
        url: '/api/users',
        dataType: 'json',
        success: function(response) {
            // Check if response indicates success
            if (response.success === true) {
                displayUsers(response.data);
            } else {
                console.error('Server returned error:', response.message);
            }
        },
        error: function(jqXHR, status, error) {
            if (jqXHR.status === 401) {
                // Unauthorized - redirect to login
                window.location.href = '/login';
            } else if (jqXHR.status === 403) {
                // Forbidden
                alert('You do not have permission');
            } else {
                alert('Error: ' + error);
            }
        }
    });
}

// ================================================================
// 5. THE JQXHR OBJECT
// ================================================================

/**
 * Understanding the jqXHR object
 */
function understandJqXHR() {
    $.ajax({
        url: '/api/users',
        success: function(data, textStatus, jqXHR) {
            console.log('Data:', data);
            console.log('Status:', textStatus);      // 'success', 'notmodified', etc.
            console.log('Response headers:', jqXHR.getAllResponseHeaders());
            console.log('HTTP status:', jqXHR.status); // 200, 404, 500, etc.
        },
        error: function(jqXHR, textStatus, error) {
            console.log('Status code:', jqXHR.status);
            console.log('Status text:', jqXHR.statusText);
            console.log('Response text:', jqXHR.responseText);
            console.log('Error type:', textStatus);   // 'error', 'timeout', 'abort'
        }
    });
}

// ================================================================
// 6. AJAX WITH AUTHENTICATION
// ================================================================

/**
 * Sending authentication token with AJAX
 */
function setAjaxAuthToken(token) {
    $.ajaxSetup({
        headers: {
            'Authorization': 'Bearer ' + token
        }
    });
}

/**
 * Or set per request
 */
function authenticatedAjaxRequest(token) {
    $.ajax({
        url: '/api/secure/users',
        headers: {
            'Authorization': 'Bearer ' + token,
            'X-Requested-With': 'XMLHttpRequest'
        },
        success: function(data) {
            console.log('Secure data:', data);
        }
    });
}

// Usage
$(function() {
    const token = localStorage.getItem('authToken');
    if (token) {
        setAjaxAuthToken(token);
    }
});

// ================================================================
// 7. GLOBAL AJAX HANDLERS
// ================================================================

/**
 * Global AJAX event handlers
 */
function setupGlobalAjaxHandlers() {
    $(document)
        .ajaxStart(function() {
            // Show loading indicator when AJAX starts
            $('#loading').show();
            $('body').css('cursor', 'wait');
        })
        .ajaxStop(function() {
            // Hide loading indicator when AJAX completes
            $('#loading').hide();
            $('body').css('cursor', 'auto');
        })
        .ajaxError(function(event, jqXHR, settings, error) {
            // Handle all AJAX errors globally
            console.error('AJAX Error:', error);
            
            // Redirect to login if unauthorized
            if (jqXHR.status === 401) {
                window.location.href = '/login';
            }
        })
        .ajaxSuccess(function(event, jqXHR, settings) {
            // Handle all successful AJAX requests
            console.log('AJAX Success:', settings.url);
        });
}

// ================================================================
// 8. PROMISES AND DEFERRED OBJECTS
// ================================================================

/**
 * AJAX returns Deferred/Promise objects
 */
function ajaxPromises() {
    // Using .done(), .fail(), .always()
    $.get('/api/users')
        .done(function(data) {
            console.log('Users loaded:', data);
        })
        .fail(function(error) {
            console.error('Failed to load users:', error);
        })
        .always(function() {
            console.log('Request complete');
        });
    
    // Chain with .then()
    $.get('/api/users/1')
        .then(function(user) {
            console.log('User loaded:', user);
            // Can return another promise
            return $.get('/api/users/' + user.id + '/posts');
        })
        .then(function(posts) {
            console.log('User posts:', posts);
        });
}

/**
 * Multiple AJAX requests with $.when()
 */
function multipleAjaxRequests() {
    const request1 = $.get('/api/users');
    const request2 = $.get('/api/products');
    const request3 = $.get('/api/categories');
    
    $.when(request1, request2, request3)
        .done(function(users, products, categories) {
            console.log('Users:', users[0]);
            console.log('Products:', products[0]);
            console.log('Categories:', categories[0]);
        })
        .fail(function() {
            alert('One or more requests failed');
        });
}

// ================================================================
// 9. PRACTICAL EXAMPLES
// ================================================================

/**
 * Example 1: Auto-save form fields
 */
function autoSaveForm(formSelector, interval = 10000) {
    setInterval(function() {
        const $form = $(formSelector);
        
        $.ajax({
            url: $form.attr('action'),
            method: 'POST',
            data: $form.serialize(),
            success: function() {
                showNotification('Form saved');
            },
            error: function() {
                showNotification('Save failed', 'error');
            }
        });
    }, interval);
}

/**
 * Example 2: Infinite scroll pagination
 */
function infiniteScroll(contentSelector, apiUrl) {
    let page = 1;
    let loading = false;
    
    $(window).on('scroll', function() {
        // Check if scrolled to bottom
        if ($(window).scrollTop() >= $(document).height() - $(window).height() - 100) {
            if (!loading) {
                loading = true;
                page++;
                
                $.get(apiUrl, { page: page }, function(data) {
                    $(contentSelector).append(data);
                    loading = false;
                });
            }
        }
    });
}

/**
 * Example 3: Real-time search results
 */
function realtimeSearch(inputSelector, resultsSelector, apiUrl) {
    let searchTimeout;
    
    $(inputSelector).on('keyup', function() {
        clearTimeout(searchTimeout);
        const query = $(this).val();
        
        if (query.length < 2) {
            $(resultsSelector).empty();
            return;
        }
        
        // Debounce: wait 300ms before searching
        searchTimeout = setTimeout(function() {
            $.ajax({
                url: apiUrl,
                data: { q: query },
                success: function(results) {
                    $(resultsSelector).empty();
                    
                    if (results.length === 0) {
                        $(resultsSelector).html('<p>No results found</p>');
                    } else {
                        results.forEach(function(result) {
                            const html = '<div class="result">' + result.name + '</div>';
                            $(resultsSelector).append(html);
                        });
                    }
                }
            });
        }, 300);
    });
}

/**
 * Example 4: Upload progress
 */
function uploadWithProgress(fileInputSelector, uploadUrl) {
    $(fileInputSelector).change(function() {
        const formData = new FormData();
        formData.append('file', this.files[0]);
        
        $.ajax({
            url: uploadUrl,
            type: 'POST',
            data: formData,
            processData: false,
            contentType: false,
            xhr: function() {
                const xhr = new window.XMLHttpRequest();
                
                // Progress event
                xhr.upload.addEventListener('progress', function(e) {
                    if (e.lengthComputable) {
                        const percentComplete = (e.loaded / e.total) * 100;
                        $('#progress-bar').css('width', percentComplete + '%');
                        $('#progress-text').text(Math.round(percentComplete) + '%');
                    }
                });
                
                return xhr;
            },
            success: function(response) {
                alert('Upload complete!');
            }
        });
    });
}

/**
 * Example 5: Polling (periodically fetch updates)
 */
function pollForUpdates(apiUrl, interval = 5000) {
    setInterval(function() {
        $.ajax({
            url: apiUrl,
            success: function(data) {
                // Update UI with new data
                updateNotifications(data);
            }
        });
    }, interval);
}

/**
 * Example 6: Request with timeout
 */
function ajaxWithTimeout(url, timeout = 5000) {
    $.ajax({
        url: url,
        timeout: timeout,  // 5 seconds
        success: function(data) {
            console.log('Data:', data);
        },
        error: function(jqXHR, status, error) {
            if (status === 'timeout') {
                alert('Request timed out. Please try again.');
            }
        }
    });
}

/**
 * Example 7: Retry failed requests
 */
function ajaxWithRetry(url, maxRetries = 3) {
    let retryCount = 0;
    
    function makeRequest() {
        $.ajax({
            url: url,
            success: function(data) {
                console.log('Success:', data);
            },
            error: function() {
                if (retryCount < maxRetries) {
                    retryCount++;
                    console.log('Retrying... (attempt ' + retryCount + ')');
                    setTimeout(makeRequest, 1000);  // Wait 1 second before retry
                } else {
                    alert('Failed after ' + maxRetries + ' attempts');
                }
            }
        });
    }
    
    makeRequest();
}

// ================================================================
// HELPER FUNCTIONS
// ================================================================

function showNotification(message, type = 'success') {
    const $notification = $('<div class="notification ' + type + '">' + message + '</div>')
        .appendTo('body')
        .fadeIn(300);
    
    setTimeout(() => {
        $notification.fadeOut(300, () => $notification.remove());
    }, 3000);
}

function displayUsers(users) {
    const $list = $('#users-list');
    $list.empty();
    
    users.forEach(user => {
        $list.append('<li>' + user.name + ' - ' + user.email + '</li>');
    });
}

function updateNotifications(data) {
    const $notifications = $('#notifications');
    $notifications.empty();
    
    data.forEach(notification => {
        $notifications.append('<div>' + notification.message + '</div>');
    });
}

// ================================================================
// Export for module usage
// ================================================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        basicAjaxExample,
        setAjaxAuthToken,
        setupGlobalAjaxHandlers,
        autoSaveForm,
        infiniteScroll,
        realtimeSearch,
        uploadWithProgress,
        pollForUpdates,
        ajaxWithTimeout,
        ajaxWithRetry
    };
}
