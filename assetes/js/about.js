const images = document.querySelectorAll('img')
const divAll = document.querySelectorAll('.gallery .image')
const left =  document.querySelector('.left')
const right = document.querySelector('.right')

divAll.forEach(div=>{
    

})
divAll.forEach(div=>{
    let i = document.createElement('i')
    div.appendChild(i)
    
    div.addEventListener('mouseover',()=>{
         i.classList.add('fa')
        i.classList.add('fa-plus')
    })
     div.addEventListener('mouseleave',()=>{
        i.classList.remove('fa')
    })
})

let prupImg = document.querySelector('.prup img')
images.forEach(image=>{
    image.addEventListener('click',()=>{
        prupImg.src =  image.src
        document.querySelector('.prup').classList.add('active')
    })
})


document.querySelector('.prup .remove').addEventListener('click',()=>{
    document.querySelector('.prup').classList.remove('active')
})

let lenImg = 0

right.addEventListener('click',()=>{
    left.style.opacity = 1
    for(let i = 0 ; i < images.length;i++){
        if(prupImg.src ===images[i].src){
            lenImg = i
            lenImg++
            if(lenImg == images.length -1){
                    right.style.opacity = .3
                    return 
            } 
            prupImg.src = images[lenImg].src
            right.style.opacity = 1
            return 
        }
    }
})

left.addEventListener('click',()=>{
        right.style.opacity = 1
         for(let i = 0 ; i < images.length;i++){
        if(prupImg.src ===images[i].src){
            lenImg = i
            lenImg--
            if(lenImg < 0){
                    left.style.opacity = .3
                    return 
            } 
            prupImg.src = images[lenImg].src
            
            left.style.opacity = 1
            return 
        }
    }  
    }
  

)

