// index.js
import app from './app.js';
import './src/models/relaciones.js';
import sequelize from './src/config/database.js';

async function main() {
  try {
    const forceSync = process.argv.includes('--force');

    await sequelize.sync({ force: forceSync });
    console.log(`Base de datos sincronizada${forceSync ? ' (force: true)' : ''}!`);

    const PORT = process.env.PORT || 3005;

    app.listen(PORT, () => {
      console.log(`Aplicación ejecutándose en el puerto ${PORT}`);
    });
  } catch (error) {
    console.error('Error al iniciar la aplicación:', error);
    process.exit(1);
  }
}

main();
