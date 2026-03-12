/* DONE: jQuery tooltip calls the API and shows the author book count */
$(function () {
    $(document).tooltip({
        items: "[data-id]",
        content: function (response) {
            var id = $(this).attr("data-id");

            $.getJSON("/api/writers/" + id + "/bookcount/", function (data) {
                response("Author Book Count: " + data.count);
            }).fail(function () {
                response("Could not load author book count");
            });

            return "Loading...";
        }
    });
});