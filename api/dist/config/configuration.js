"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = () => ({
    env: process.env.NODE_ENV ?? 'development',
    app: {
        name: process.env.APP_NAME ?? 'api',
        port: Number(process.env.PORT ?? 3000),
    },
});
//# sourceMappingURL=configuration.js.map