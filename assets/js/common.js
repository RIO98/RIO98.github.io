$(document).ready(function() {
    $('a.abstract').click(function() {
        $(this).closest('.pub-body').find('.abstract.hidden').toggleClass('open');
    });
    $('a.bibtex').click(function() {
        $(this).closest('.pub-body').find('.bibtex.hidden').toggleClass('open');
    });
    $('a').removeClass('waves-effect waves-light');

    $('.copy-bib-btn').on('click', function() {
        var btn = $(this);
        var text = btn.closest('.bibtex-wrap').find('pre').text().trim();
        if (!navigator.clipboard) {
            return;
        }
        navigator.clipboard.writeText(text).then(function() {
            var orig = btn.text();
            btn.addClass('copied').text('Copied!');
            window.setTimeout(function() {
                btn.removeClass('copied').text(orig);
            }, 1500);
        });
    });
});
