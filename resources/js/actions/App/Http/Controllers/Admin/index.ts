import KategoriProdukController from './KategoriProdukController'
import PenerimaanProdukController from './PenerimaanProdukController'
import PengeluaranProdukController from './PengeluaranProdukController'

const Admin = {
    KategoriProdukController: Object.assign(KategoriProdukController, KategoriProdukController),
    PenerimaanProdukController: Object.assign(PenerimaanProdukController, PenerimaanProdukController),
    PengeluaranProdukController: Object.assign(PengeluaranProdukController, PengeluaranProdukController),
}

export default Admin