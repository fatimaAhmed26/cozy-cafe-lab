//part  1
const titleEl =document.querySelector('#main-title')
titleEl.textContent = 'Welcome to the Cozy Cafe'
//part 2
const clBtn =document.querySelector('button')
const bodyEl = document.querySelector('body')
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