// console.log(name)
// let name = "ahmed"



// if(false){
//     console.log(name)
//     let name = "ahmed"
// }

// const interval = setInterval(() =>{console.log("hello")},1000)

// setTimeout(()=>clearInterval(interval),3000)

// let products = document.querySelector("#products")
// let product =document.createElement("div")
// // product.style.color = "red"
// product.style.cssText = `
//                         border-radius:50px;
//                         color:red;
//                         width:fit-content;
//                         padding:10px
//     `
// // product.innerHTML ="this is a div"
// product.setAttribute("id","test")

// // console.log(product)
// products.appendChild(product)

// // product.addEventListener("mouseover",() =>{
// //     product.style.backgroundColor = "yellow"
// // })
// let img = document.createElement("img")
// img.setAttribute("src","#")
// img.setAttribute("alt","this is image")
// product.appendChild(img)
// let p = document.createElement("p")
// p.innerHTML = "hello"
// product.appendChild(p)
// let products = document.querySelector("#products")
// // href,src,alt

// let product = createDom("div",products,"","card","myproduct")
// let img = createDom("img",product,"","image-fluid","","","image.png","camera")
// let des = createDom("p",product,"this is a product","","","","","")
// let button = createDom("button",product,"add chart","","","","","")

const productsObj = [
  {
    id: 1,
    image: "https://picsum.photos/id/1015/600/400",
    url: "https://example.com/product1",
    text: "Mountain view backpack"
  },
  {
    id: 2,
    image: "https://picsum.photos/id/1025/600/400",
    url: "https://example.com/product2",
    text: "Cute running dog"
  },
  {
    id: 3,
    image: "https://picsum.photos/id/1003/600/400",
    url: "https://example.com/product3",
    text: "Beautiful lake"
  },
  {
    id: 4,
    image: "https://picsum.photos/id/1005/600/400",
    url: "https://example.com/product5",
    text: "City skyline"
  },
  {
    id: 5,
    image: "https://picsum.photos/id/1006/600/400",
    url: "https://example.com/product6",
    text: "Snowy mountain"
  },
  {
    id: 6,
    image: "https://picsum.photos/id/1012/600/400",
    url: "https://example.com/product8",
    text: "Ocean waves"
  },

  {
    id: 8,
    image: "https://picsum.photos/id/1020/600/400",
    url: "https://example.com/product10",
    text: "Hot air balloons"
  }
];
let products = document.querySelector("#products")

function createDom(ele,parent,text,classes,id,href,src,alt){
    let myElement = document.createElement(ele)
    parent.appendChild(myElement)
    if (text) myElement.innerHTML = text
    if(classes) myElement.className=classes
    if(id) myElement.id = id
    if(href) myElement.setAttribute("href",href)
    if(src) myElement.setAttribute("src",src)
    if(alt) myElement.setAttribute("alt",alt)
    return myElement
}



let renderproducts=(list)=>{
    products.innerHTML = ""
list.forEach( ele => {
    let card = createDom("div",products,"","card",ele.id)
    let img = createDom("img",card,"","image-fluid","","",ele.image,ele.text)
    let p = createDom("p",card,ele.text,"","")
    let a = createDom("a",card,"vist","line-non","",ele.url)
    let btn = createDom("button",card,`add chart ${ele.id}`)
    btn.addEventListener("click",()=>{
        btn.innerHTML = `product ${ele.id} added`
    })

})
}



// input.addEventListener("input", () => {
//   let keyword = input.value.toLowerCase();

//   let filtered = productsObj.filter(prod =>
//     prod.text.toLowerCase().includes(keyword)
//   );

//   renderProducts(filtered);
// });

renderproducts(productsObj)

let input = document.querySelector("#input")
input.setAttribute("placeholder","search")
input.addEventListener("input",()=>{
    input.style.border="1px solid red"
    let newList = productsObj.filter(ele => ele.text.toLowerCase().includes(input.value.toLowerCase()))
    renderproducts(newList)
})
