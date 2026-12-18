import kategori from './kategori'
import produk from './produk'
import penerimaan from './penerimaan'
import pengeluaran from './pengeluaran'

const admin = {
    kategori: Object.assign(kategori, kategori),
    produk: Object.assign(produk, produk),
    penerimaan: Object.assign(penerimaan, penerimaan),
    pengeluaran: Object.assign(pengeluaran, pengeluaran),
}

export default admin