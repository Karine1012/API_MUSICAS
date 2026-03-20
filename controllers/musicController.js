// controllers/userController.js
const musicModel = require('../models/musicModels'); 

// 1. READ (GET /musicas) - Buscar todos 
exports.getMusic = async (req, res) => { 
  try { 
    const musicas = await musicModel.findAll(); 
    res.json(musicas);  
  } catch (err) { 
    console.error('Erro ao buscar a musica:', err); 
    res.status(500).json({ error: 'Erro interno ao buscar a musica' }); 
  } 
}; 

// 2. CREATE (POST /musica) - Criar novo 
exports.createMusic = async (req, res) => { 
    // Extraímos os 4 campos do corpo da requisição
    const { nome, cantor, anoLancamento,  linkMusica} = req.body;  
     
    // Validação: Todos os campos são obrigatórios para o cadastro
    if (!nome || !cantor || !anoLancamento || !linkMusica) { 
        return res.status(400).json({ error: 'Os campos nome, cantor, anoLancamento e linkMusica são obrigatórios.' }); 
    } 

    try { 
        // Passamos os 4 campos para o Model
        const newMusic = await musicModel.create(nome, cantor, anoLancamento, linkMusica); 
        res.status(201).json(newMusic);  
    } catch (err) { 
        console.error('Erro ao adicionar musica:', err); 
        res.status(500).json({ error: 'Erro interno ao adicionar musica' }); 
    } 
}; 

// 3. UPDATE (PUT /musica/:id) - Atualizar existente 
exports.updateMusic = async (req, res) => { 
    const id = req.params.id; // Captura ID da URL 
    const { nome, cantor, anoLancamento, linkMusica } = req.body; // Captura os novos dados
     
    // Validação mínima
    if (!nome || !cantor || !anoLancamento || !linkMusica) { 
        return res.status(400).json({ error: 'Todos os campos são necessários para atualização.' }); 
    } 

    try { 
        // Passamos o ID e os novos campos para o Model
        const updatedMusic = await musicModel.update(id, nome, cantor, anoLancamento, linkMusica); 
         
        if (!updatedMusic) { 
            return res.status(404).json({ error: 'Musica não encontrada.' }); 
        } 

        res.json(updatedMusic);  
    } catch (err) { 
        console.error('Erro ao atualizar musica:', err); 
        res.status(500).json({ error: 'Erro interno ao atualizar musica' }); 
    } 
}; 

// 4. DELETE (DELETE /musica/:id) - Remover existente 
exports.deleteMusic = async (req, res) => {
    const { id } = req.params;

    try {
        const deletedMusic = await musicModel.delete(id);
        
        if (!deletedMusic) {
            return res.status(404).json({ error: 'Musica não encontrado para exclusão.' });
        }
        
        // Retornamos a musica deletada ou apenas uma mensagem de sucesso
        res.json({ message: 'Musica removido com sucesso', music: deletedMusic });
    } catch (err) {
        console.error('Erro ao deletar musica:', err);
        res.status(500).json({ error: 'Erro interno ao deletar musica' });
    }
};
