function contador(){
    let contador = 0
    let x = document.getElementById("n1").value;
    
    const array = x.split("")
    
    for(let i=0; i<array.length; i++){
        if(array[i]=="a"){
            contador++;
        }
    }
        
        document.getElementById("output").innerHTML = `La oracion tiene ${contador} letras A`;
}