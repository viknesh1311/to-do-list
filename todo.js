$(document).ready(function() {

    $("#addBtn").click(function() {
        let task=$("#todoInput").val();
        if(task!==""){
            $("#todoList").append("<li>" + task + "<li>");
            $("#todoList").val("");
        }
    });
    //mark task as done when clicked
    $("#todoList").on("click", "li", function() {
        $(this).toggleClass("done");
    });
    //remove task on dble click
    $("#todoList").on("dblclick", "li", function(){
        $(this).remove();
    });
});