let agenda = {
    contatti: [
        {
            'nome': 'Nicola',
            'telefono': '3331111111'
        },
        {
            'nome': 'Lorenzo',
            'telefono': '3332222222'
        },
        {
            'nome': 'Anna',
            'telefono': '3333333333'
        },
        {
            'nome': 'Jenny',
            'telefono': '3334444444'
        }
    ],
    show: function() {
        this.contatti.forEach(contatto => {
            console.log(`Nome: ${contatto.nome}, Telefono: ${contatto.telefono}`);
            
        });
    },
    mostra: function(nome) {
        let contatto = this.contatti.find(contatto => contatto.nome.toLowerCase());
        if(contatto) {
            console.log(`Nome: ${contatto.nome}, Telefono: ${contatto.telefono}`);
        }
        else {
            console.log('Contatto non trovato');
            
        }
    },
    delete: function(nome) {
        let contatto = this.contatti.findIndex(
            contatto => contatto.nome.toLowerCase() === nome.toLowerCase()
        );
        if(contatto !== -1) {
            this.contatti.splice(contatto, 1);
            console.log('Contatto eliminato con successo');
        }
        else {
            console.log('Contatto non trovato');
        }
    },
    add: function(nome, telefono) {
        if(!nome || !telefono) {
            console.log("Nome e telefono obbligatori");
            return;
        }
        this.contatti.push({nome, telefono});
        console.log('Contatto aggiunto con successo');
    },
    modifica: function(nome, name, telefono) {
        let contatto = this.contatti.find(
            contact => contact.nome.toLowerCase() === nome.toLowerCase()
        );
        if(contatto) {
            contatto.nome = name;
            contatto.telefono = telefono;
            console.log('Contatto modificato con successo');   
        }
        else {
            console.log('Contatto non trovato');            
        }
    }
};
agenda.show();
agenda.mostra();
agenda.delete('Lorenzo');
console.log(agenda.delete);
agenda.add('Marco', '1234567');
console.log(agenda.add);
agenda.modifica('Jenny', 'Mario Verdi', '11223344');
console.log(agenda.contatti);






