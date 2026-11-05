const imagen=document.getElementById("image")
imagen.addEventListener("mouseover", function(){
    imagen.setAttribute("src", "https://as1.ftcdn.net/v2/jpg/00/76/52/74/1000_F_76527475_6Wb1p8a7nC4Vm4D0aM48YYU4MZYWo4kk.jpg")
})
imagen.addEventListener("mouseleave", function(){
    imagen.setAttribute("src","https://images.pexels.com/photos/31047958/pexels-photo-31047958/free-photo-of-close-up-of-giant-panda-in-natural-habitat.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2")
})