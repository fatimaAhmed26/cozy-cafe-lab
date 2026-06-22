//part  1
const titleEl =document.querySelector('#main-title')
titleEl.textContent = 'Welcome to the Cozy Cafe'
titleEl.style.TextAlign === 'center '
//part 2
const clBtn =document.querySelector('button')
const bodyEl = document.querySelector('body')
const UlEl = document.querySelector('ul')
 clBtn.addEventListener( 

    'click' , function(){
        if( bodyEl.style.backgroundColor === 'pink' ){
            // clBtn.style.backgroundColor ='lightblue'
            console.log('is is clicked ')
        }else{
             bodyEl.style.backgroundColor ='pink'
        }
        
    }
)
//part 3
const   QOTDEl= document.querySelector('#quote-of-the-day')
    QOTDEl.textContent= 'Be the change you want to see '


//part 4
const hTEl =document.querySelector('.highlight-title')
hTEl.style.fontStyle ='italic'

//part 5 

//target  the element 
const liEl = document.querySelector('#cafe-specialties')
const li= document.createElement("li")
li.textContent ='Rose Cake'
liEl.append(li)

//part 6 
const liEl2 = document.querySelector('#past-menu-items')
const li2= document.createElement("li")
li2.textContent ='Karak'
liEl2.append(li2)

//part 6
const divEl =document.querySelector('.blog-post').parentElement
const nwediv = document.createElement('div')
const newh3 =document.createElement('h3')
newh3.textContent='Karak Tea Tasting Event'
const newp =document.createElement('p')
newp.textContent ='hiiiiii'
divEl.append(nwediv)
nwediv.append(newh3)
nwediv.append(newp)
