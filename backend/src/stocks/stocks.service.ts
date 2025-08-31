import { Injectable } from '@nestjs/common';
import { FileService } from '../file.service'; // Добавьте этот импорт
import { Stock } from './entities/stock.entity'; // Добавьте этот импорт
import { CreateStockDto } from './dto/create-stock.dto';
import { UpdateStockDto } from './dto/update-stock.dto';

@Injectable()
export class StocksService {
  constructor(private readonly fileService: FileService<Stock[]>) {}

  findAll(): Stock[] {
    return this.fileService.read();
  }

  create(createStockDto: CreateStockDto): void {
    const stocks = this.fileService.read();
    const newStock = { id: stocks.length + 1, ...createStockDto };
    stocks.push(newStock);
    this.fileService.write(stocks);
  }

  findOne(id: number): Stock | undefined {
    return this.fileService.read().find((stock: Stock) => stock.id === id);
  }

  update(id: number, updateStockDto: UpdateStockDto): void {
    const stocks = this.fileService.read();
    const index = stocks.findIndex((stock: Stock) => stock.id === id);
    if (index !== -1) {
      stocks[index] = { ...stocks[index], ...updateStockDto };
      this.fileService.write(stocks);
    }
  }

  remove(id: number): void {
    const stocks = this.fileService.read().filter((stock: Stock) => stock.id !== id);
    this.fileService.write(stocks);
  }
}