// TABS JS
function makeTabActive() {
    var url = window.location.href;
    var indexof = url.indexOf("#");

    if (indexof > 0) {
        var activeTab = url.substring(indexof + 1);

        if (typeof activeTab != 'undefined' && activeTab !== '' && activeTab !== '#') {
            jQuery(".tab-pane").removeClass("active in show");
            jQuery("#" + activeTab).addClass("active in show");

            jQuery(".nav-tabs li a").removeClass("active");
            jQuery(".nav-tabs li a[href='#" + activeTab + "']").addClass("active");
        }
    }
}
