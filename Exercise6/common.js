$(document).ready(function () {
  const userUrl = "https://jsonplaceholder.typicode.com/users";
  const postUrl = "https://jsonplaceholder.typicode.com/posts";

  // 1. Pull data using AJAX
  function fetchUsers() {
    $.ajax({
      type: "GET", // Use GET to retrieve data
      url: userUrl,
      dataType: "json",
      success: function (users) {
        users.forEach((user) => appendUserRow(user));
      },
    });
  }

  function appendUserRow(user) {
    $("#user-list").append(`
            <li data-id="${user.id}">
                <span class="name-display">${user.name}</span>
                <div class="actions">
                    <button class="view-btn">View</button>
                    <button class="delete-btn">Delete</button>
                </div>
            </li>
        `);
  }

  // 2. Add User Button (1) logic
  $("#add-user-btn").on("click", function () {
    $("#add-user-form").toggle();
  });

  $("#submit-new-user").on("click", function () {
    let name = $("#new-user-name").val();
    if (name) {
      appendUserRow({ id: Date.now(), name: name }); // Simulate adding
      $("#new-user-name").val("");
      $("#add-user-form").hide();
    }
  });

  // 3. Delete Button (2) logic
  $(document).on("click", ".delete-btn", function () {
    $(this).closest("li").remove();
  });

  // 4. View Button (3) & Popup (4) logic
  $(document).on("click", ".view-btn", function () {
    const userId = $(this).closest("li").data("id");

    // Fetch user detail for specific ID
    $.ajax({
      type: "GET",
      url: `${userUrl}/${userId}`,
      dataType: "json",
      success: function (user) {
        $("#details-content").html(`
                    <p><strong>Email:</strong> ${user.email}</p>
                    <p><strong>Address:</strong> ${user.address.street}, ${user.address.city}</p>
                    <p><strong>Phone:</strong> ${user.phone}</p>
                    <p><strong>Website:</strong> ${user.website}</p>
                `);

        // Fetch Blog Articles for this user
        fetchPosts(userId);
        $("#user-modal").show();
      },
    });
  });

  function fetchPosts(userId) {
    $("#blog-articles").empty();
    $.ajax({
      type: "GET",
      url: postUrl,
      dataType: "json",
      success: function (posts) {
        // Filter posts by userId
        const userPosts = posts.filter((p) => p.userId == userId);
        userPosts.forEach((post) => {
          $("#blog-articles").append(`<li>${post.title}</li>`);
        });
      },
    });
  }

  // Close Modal
  $(".close-modal").on("click", () => $("#user-modal").hide());

  fetchUsers(); // Initialize on load
});
