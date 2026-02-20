"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.dto = void 0;
class dto {
    constructor(msg, _success, _data) {
        this.message = '';
        this.success = false;
        this.message = msg || "";
        this.success = _success || false;
        this.data = _data || undefined;
    }
}
exports.dto = dto;
