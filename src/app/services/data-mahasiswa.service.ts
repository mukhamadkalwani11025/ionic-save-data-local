import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root'
})
export class DataMahasiswaService {

  // Kunci penyimpanan (nama laci di penyimpanan)
  private KEY_MAHASISWA = 'data_mahasiswa_app';

  constructor() { }

  // ===============================
  // FUNGSI 1: Membaca Data
  // ===============================
  async getData() {
    const { value } = await Preferences.get({ key: this.KEY_MAHASISWA });
    return value ? JSON.parse(value) : [];
  }

  // ===============================
  // FUNGSI 2: Menambah Data Baru
  // ===============================
  async tambahData(mahasiswaBaru: any) {
    const dataLama = await this.getData();

    // Buat ID unik otomatis
    mahasiswaBaru.id = Date.now();
    dataLama.push(mahasiswaBaru);

    return await Preferences.set({
      key: this.KEY_MAHASISWA,
      value: JSON.stringify(dataLama)
    });
  }

  // ===============================
  // FUNGSI 3: Menghapus Data
  // ===============================
  async hapusData(id: number) {
    // 1. Ambil data lama
    const dataLama = await this.getData();

    // 2. Filter → buang data yang ID-nya sama dengan id yang dikirim
    const dataBaru = dataLama.filter((item: any) => item.id !== id);

    // 3. Simpan kembali data yang sudah difilter
    return await Preferences.set({
      key: this.KEY_MAHASISWA,
      value: JSON.stringify(dataBaru)
    });
  }

  // FUNGSI UPDATE DATA
  async updateData(dataUpdate: any) {
    const dataLama = await this.getData();

    const index = dataLama.findIndex(
      (item: any) => item.id === dataUpdate.id
    );

    if (index !== -1) {
      dataLama[index] = dataUpdate;
    }

    return await Preferences.set({
      key: this.KEY_MAHASISWA,
      value: JSON.stringify(dataLama)
    });
  }

}
