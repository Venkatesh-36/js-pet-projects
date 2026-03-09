document.getElementById("add").addEventListener('click',function(){
    let display = document.getElementById("display").value;
    if(!display) return;
    document.getElementById("display").value = "";
    let ul = document.getElementById("para");
    let btn = document.createElement("div");
    btn.classList.add("btn-con");
    let li = document.createElement("li");
    let edit = document.createElement("button");
    let del = document.createElement("button");
    del.innerHTML = '<i class="fa-solid fa-trash" style="color: #c01c28;"></i>';
    edit.innerHTML = '<i class="fa-solid fa-pen" style="color: #2ec27e;"></i>';
    let span = document.createElement("span");
    span.textContent = display;
    btn.append(edit,del);
    li.append(span,btn);
    li.classList.add("btn");
    ul.appendChild(li);
    let count = ul.getElementsByTagName("li").length;
    document.getElementById("count").innerText = "Total : "+count;
   
    del.addEventListener('click',()=>{
        li.remove();
        let count = ul.getElementsByTagName("li").length;
        document.getElementById("count").innerText = "Total : "+count;
    });
    edit.addEventListener('click',()=>{
        let input = document.createElement("input");
        input.value = span.textContent.trim();
        li.replaceChild(input, span);
        input.focus();
        input.addEventListener('keypress',()=>{
            if(event.key == "Enter"){
                span.textContent = input.value + " ";
                li.replaceChild(span, input);
            }
        })
    })
});
document.getElementById("clear").addEventListener("click",function(){
    para = document.getElementById("para");
    para.textContent = "";
});