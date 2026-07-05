package com.stockmarket.controller;

import com.stockmarket.model.StockTransaction;
import com.stockmarket.service.StockTransactionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/stocks")
@CrossOrigin(origins = "*")
public class StockTransactionController {

    @Autowired
    private StockTransactionService service;

    @GetMapping("/transactions")
    public List<StockTransaction> getTransactions() {
        return service.getAllTransactions();
    }

    @GetMapping("/transactions/{ticker}")
    public List<StockTransaction> getTransactionsByTicker(@PathVariable String ticker) {
        return service.getTransactionsByTicker(ticker.toUpperCase());
    }

    @PostMapping("/trade")
    public StockTransaction executeTrade(@RequestBody StockTransaction transaction) {
        return service.recordTransaction(transaction);
    }
}
