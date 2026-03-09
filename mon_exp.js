document.addEventListener("DOMContentLoaded",()=>{
    const descriptions={
        "hes.png": "Depuis 2024, je travaille régulièrement en tant qu'aide à la personne au sein de la résidence l'Hesperie UNIVI à Arradon. Dans ce cadre, j'accomplis de nombreuses tâches telles que le service du repas ou bien l'entretien de la résidence.",
        "stage.png":"Lors de mon stage au sein de l'entreprise Beezeelinx à Vannes, j'ai pu découvrir les nombreux problèmes auxquels sont confrontés les développeurs sur le terrain, ainsi que la méthode de travail qu'ils emploient.",
    };
    const zone =document.getElementById("description-text");
    document.addEventListener("click",(e)=>{
        const nom= e.target.getAttribute("src");
        zone.textContent = descriptions[nom] || null;
        
    })
});
