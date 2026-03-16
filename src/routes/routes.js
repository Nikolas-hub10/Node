import { Router } from 'express';
import SelecaoControllers from '../controllers/SelecaoControllers';

const router = Router();

// Rota de saúde da API

router.get('/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        message: 'API funcionando corretamente :)',
        timestamp: new Date().toISOString(),
    });
});

// Rotas das seleções
router.get('/selecoes', SelecaoControllers.index);
router.get('/selecoes/:id', SelecaoControllers.show);
router.post('/selecoes', SelecaoControllers.store);
router.put('/selecoes/:id', SelecaoControllers.update);
router.delete('/selecoes/:id', SelecaoControllers.delete);

export default router;