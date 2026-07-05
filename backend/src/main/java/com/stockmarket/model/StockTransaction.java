package com.stockmarket.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "stock_transactions")
public class StockTransaction {

    // NOTE ON TIMESCALEDB 5TB TRANSACTION LOGGING HYPERTABLE:
    // In production, TimescaleDB partitions this table into time chunks automatically.
    // DDL Execution:
    // SELECT create_hypertable('stock_transactions', 'transaction_time');
    //
    // Compression policy setup for 5TB storage efficiency:
    // ALTER TABLE stock_transactions SET (
    //     timescaledb.compress,
    //     timescaledb.compress_segmentby = 'ticker',
    //     timescaledb.compress_orderby = 'transaction_time DESC'
    // );
    // SELECT add_compression_policy('stock_transactions', INTERVAL '7 days');

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String ticker;

    @Column(nullable = false)
    private String companyName;

    @Column(nullable = false)
    private String type; // BUY or SELL

    @Column(nullable = false)
    private Integer shares;

    @Column(nullable = false)
    private Double price;

    @Column(name = "transaction_time", nullable = false)
    private LocalDateTime transactionTime;

    // Constructors, Getters & Setters
    public StockTransaction() {
        this.transactionTime = LocalDateTime.now();
    }

    public StockTransaction(String ticker, String companyName, String type, Integer shares, Double price) {
        this.ticker = ticker;
        this.companyName = companyName;
        this.type = type;
        this.shares = shares;
        this.price = price;
        this.transactionTime = LocalDateTime.now();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTicker() { return ticker; }
    public void setTicker(String ticker) { this.ticker = ticker; }
    public String getCompanyName() { return companyName; }
    public void setCompanyName(String companyName) { this.companyName = companyName; }
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    public Integer getShares() { return shares; }
    public void setShares(Integer shares) { this.shares = shares; }
    public Double getPrice() { return price; }
    public void setPrice(Double price) { this.price = price; }
    public LocalDateTime getTransactionTime() { return transactionTime; }
    public void setTransactionTime(LocalDateTime transactionTime) { this.transactionTime = transactionTime; }
}
