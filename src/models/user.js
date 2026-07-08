'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method untuk mendefinisikan relasi/asosiasi.
     * Metode ini dipanggil secara otomatis oleh src/models/index.js.
     */
    static associate(models) {
      // Contoh relasi ke depan jika User memiliki banyak Ticket:
      // this.hasMany(models.Ticket, { foreignKey: 'userId', as: 'tickets' });
    }
  }

  User.init({
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true // Validasi level database tambahan
      }
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false
    }
  }, {
    sequelize,
    modelName: 'User',
    tableName: 'users', // Menentukan nama tabel di database secara eksplisit (jamak)
    timestamps: true,   // Otomatis membuat kolom createdAt & updatedAt
    underscored: true,
    
    // --- FITUR KEAMANAN & DX TAMBAHAN ---
    scopes: {
      // Default scope dijalankan setiap kali melakukan query (misal: User.findAll())
      defaultScope: {
        attributes: { 
          exclude: ['password'] // Otomatis menyembunyikan password demi keamanan
        }
      },
      // Scope khusus jika Anda benar-benar butuh memanggil password (misal saat proses Login)
      withPassword: {
        attributes: {},
      }
    }
  });

  return User;
};