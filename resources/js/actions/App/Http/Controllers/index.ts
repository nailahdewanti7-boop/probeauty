import DashboardController from './DashboardController'
import ProdukController from './ProdukController'
import RiwayatStokController from './RiwayatStokController'
import LaporanPersediaanController from './LaporanPersediaanController'
import Admin from './Admin'
import Settings from './Settings'

const Controllers = {
    DashboardController: Object.assign(DashboardController, DashboardController),
    ProdukController: Object.assign(ProdukController, ProdukController),
    RiwayatStokController: Object.assign(RiwayatStokController, RiwayatStokController),
    LaporanPersediaanController: Object.assign(LaporanPersediaanController, LaporanPersediaanController),
    Admin: Object.assign(Admin, Admin),
    Settings: Object.assign(Settings, Settings),
}

export default Controllers