import SelecaoRepository from '../repositories/SelecaoRepository.js'

class SelecaoController {
    


    async index(req, res) {
        try {
            const resultado = await SelecaoRepository.findAll()
            res.status(200).json(resultado)
        } catch (erro) {
            res.status(404).json({ 'erro': erro })
        }
    }

    async show(req, res) {
        try {
            const id = req.params.id
            const resultado = await SelecaoRepository.findById(id)
            res.status(200).json(resultado[0])
        } catch (erro) {
            res.status(404).json({ 'erro': erro })
        }
    }


    async store(req, res) {
        try {
            const { selecao, grupo } = req.body;
            
            if (!selecao || !grupo) {
                return res.status(400).json({ 
                    message: 'Dados obrigatórios: selecao e grupo' 
                });
            }
            
            const novaSelecao = await SelecaoRepository.create({ selecao, grupo });
            res.status(201).json({ 
                message: 'Seleção criada com sucesso',
                data: novaSelecao 
            });
        } catch (error) {
            console.error('Erro ao criar seleção:', error);
            res.status(500).json({ message: 'Erro ao criar seleção' });
        }
    }
    async update(req, res) {
        try {
            const { id } = req.params;
            const { selecao, grupo } = req.body;
            
            if (!selecao || !grupo) {
                return res.status(400).json({ 
                    message: 'Dados obrigatórios: selecao e grupo' 
                });
            }
            
            const selecaoExistente = await SelecaoRepository.findById(id);
            if (!selecaoExistente) {
                return res.status(404).json({ message: 'Seleção não encontrada' });
            }
            
            const selecaoAtualizada = await SelecaoRepository.update(id, { selecao, grupo });
            res.json({ 
                message: 'Seleção atualizada com sucesso',
                data: selecaoAtualizada 
            });
        } catch (error) {
            console.error('Erro ao atualizar seleção:', error);
            res.status(500).json({ message: 'Erro ao atualizar seleção' });
        }
    }
    async delete(req, res) {
        try {
            const { id } = req.params;
            
            const selecaoExistente = await SelecaoRepository.findById(id);
            if (!selecaoExistente) {
                return res.status(404).json({ message: 'Seleção não encontrada' });
            }
            
            await SelecaoRepository.delete(id);
            res.json({ message: 'Seleção deletada com sucesso' });
        } catch (error) {
            console.error('Erro ao deletar seleção:', error);
            res.status(500).json({ message: 'Erro ao deletar seleção' });
        }
    }
}



export default new SelecaoController()