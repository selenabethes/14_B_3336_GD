class Pembayaran {
  constructor(metode, biaya) {
    this.metode = metode
    this.biaya = biaya
  }
  bayar(jumlah) {
    const total = jumlah + this.biaya
    const rp = (n) => "Rp" + n.toLocaleString("id-ID")
    console.log(
      `Bayar via ${this.metode}: ${rp(jumlah)} + biaya ${rp(this.biaya)} = ${rp(total)}`
    )
    return total
  }
}

class Tunai extends Pembayaran {
  constructor() {
    super("Tunai", 0)
  }
}

class Transfer extends Pembayaran {
  constructor() {
    super("Transfer", 2500)
  }
}

class EWallet extends Pembayaran {
  constructor(provider) {
    super(`E-Wallet ${provider}`, 1000)
  }
  bayar(jumlah) {
    if (jumlah > 1000000) {
      throw new Error("Melebihi limit e-wallet")
    }
    return super.bayar(jumlah)
  }
}

class PembayaranFactory {
  static buat(jenis, opsi = {}) {
    switch (jenis) {
      case "tunai":
        return new Tunai()
      case "transfer":
        return new Transfer()
      case "ewallet":
        return new EWallet(opsi.provider || "Umum")
      default:
        throw new Error(`Metode pembayaran "${jenis}" tidak tersedia`)
    }
  }
}


[
  ["tunai", 100000],
  ["transfer", 100000],
  ["ewallet", 250000, { provider: "GoPay" }],
].forEach(([jenis, jumlah, opsi]) => {
  console.log("Total dibayar:", PembayaranFactory.buat(jenis, opsi).bayar(jumlah))
})

try {
  PembayaranFactory.buat("ewallet", { provider: "OVO" }).bayar(2000000)
} catch (e) {
  console.log("Error:", e.message)
}
try {
  PembayaranFactory.buat("kredit").bayar(1000)
} catch (e) {
  console.log("Error:", e.message)
}