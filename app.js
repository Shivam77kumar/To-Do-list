const titleInput=document.getElementById("title")

const descriptionInput=document.getElementById("description")

const btn=document.getElementById("Task")

const displayDiv=document.getElementById("second")


btn.addEventListener("click",() =>{

   const title =titleInput.value

   const description= descriptionInput.value
  
   const element= document.createElement("div")

   const heading=document.createElement("h3")
   const des= document.createElement("p")
   const delbtn=document.createElement("button")

   delbtn.addEventListener("click" , ()=>{
    element.remove()
   })

   heading.innerText=title
   des.innerText=description
   delbtn.innerText="Delete"

   element.append(heading,des,delbtn)

   if(title.length>0&&description.length>0){
   displayDiv.append(element)
   }

  titleInput.value = ""
descriptionInput.value = ""

      if(title.length==0&&description.length==0){

        alert("Write Task First")
      }
})