$(document).ready(function(){
                    <button class="likeBtn">Like</button>

                    <span class="likeCount">${post.likes}</span>

                    <button class="deleteBtn" data-index="${index}">Delete</button>

                </div>

            `);

            // Fade in effect

            postElement.hide().fadeIn(1000);

            $("#postsContainer").append(postElement);

        });
    }

    // Like functionality

    $(document).on("click", ".likeBtn", function(){

        let likeCount = $(this).siblings(".likeCount");

        let currentLikes = parseInt(likeCount.text());

        likeCount.text(currentLikes + 1);

        $(this).toggleClass("liked");
    });

    // Delete functionality

    $(document).on("click", ".deleteBtn", function(){

        const index = $(this).data("index");

        const confirmDelete = confirm("Are you sure you want to delete this post?");

        if(confirmDelete){

            posts.splice(index, 1);

            localStorage.setItem("posts", JSON.stringify(posts));

            loadPosts();
        }
    });

});