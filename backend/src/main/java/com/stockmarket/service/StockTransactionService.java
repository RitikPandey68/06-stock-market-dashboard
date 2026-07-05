package com.stockmarket.service;

import com.stockmarket.model.StockTransaction;
import com.stockmarket.repository.StockTransactionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class StockTransactionService {

    @Autowired
    private StockTransactionRepository repository;

    public List<StockTransaction> getAllTransactions() {
        return repository.findAll();
    }

    public List<StockTransaction> getTransactionsByTicker(String ticker) {
        return repository.findByTickerOrderByTransactionTimeDesc(ticker);
    }

    @Transactional
    public StockTransaction recordTransaction(StockTransaction transaction) {
        return repository.save(transaction);
    }
}
