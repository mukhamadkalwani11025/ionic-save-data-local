import { CommonModule } from '@angular/common';
import { Component, ChangeDetectorRef } from '@angular/core'; // <--- TAMBAH ChangeDetectorRef
import { RouterLink } from '@angular/router';
import { IonContent, IonHeader, IonItem, IonLabel, IonList, IonTitle, IonToolbar, IonButtons, IonButton, IonFab, IonFabButton, IonIcon } from '@ionic/angular/standalone';
import { AlertController } from '@ionic/angular';

// 1. Import Icon
import { addIcons } from 'ionicons';
import { add,trash,create } from 'ionicons/icons';

// 2. Import Service Data
import { DataMahasiswaService } from '../services/data-mahasiswa.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [CommonModule, RouterLink, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel,
    IonButtons, IonButton, IonFab, IonFabButton, IonIcon],
})
export class HomePage {

  // Array awal kosong
  dataMahasiswa: any[] = [];

  constructor(
    private dataService: DataMahasiswaService,
    private cdr: ChangeDetectorRef, // <--- INJECT DI SINI
    private alertCtrl: AlertController 
  ) {
    // daftarkan icon yang dipakai
    addIcons({ add,trash,create
    });
  }

  // Jalan setiap kali masuk halaman
  async ionViewWillEnter() {
    await this.loadData();
  }

  // Fungsi muat data
  async loadData() {
    this.dataMahasiswa = await this.dataService.getData();
    this.cdr.detectChanges();
  }

  // fungsi hapus data
  async konfirmasiHapus(id: number) {
  const alert = await this.alertCtrl.create({
    header: 'Konfirmasi',
    message: 'Apakah Anda yakin ingin menghapus data ini?',
    buttons: [
      {
        text: 'No',
        role: 'cancel'
      },
      {
        text: 'Yes',
        handler: async () => {
          await this.dataService.hapusData(id);
          await this.loadData();
        }
      }
    ]
  });

  await alert.present();
}


// Fungsi Update
async editMahasiswa(mhs: any) {
  const alert = await this.alertCtrl.create({
    header: 'Edit Mahasiswa',
    inputs: [
      {
        name: 'nama',
        type: 'text',
        value: mhs.nama,
        placeholder: 'Nama'
      },
      {
        name: 'jurusan',
        type: 'text',
        value: mhs.jurusan,
        placeholder: 'Jurusan'
      }
    ],
    buttons: [
      {
        text: 'Batal',
        role: 'cancel'
      },
      {
        text: 'Simpan',
        handler: async (data) => {
          mhs.nama = data.nama;
          mhs.jurusan = data.jurusan;

          await this.dataService.updateData(mhs);
          await this.loadData();
        }
      }
    ]
  });

  await alert.present();
}


}
