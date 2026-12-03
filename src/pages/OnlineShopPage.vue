<template>
  <q-page class="q-pa-lg">

    <div class="shop-page">
      <h2 class="text-h4 text-primary q-my-lg text-center">
        {{ $t('MENU.ONLINE_SHOP_TITLE') }}
      </h2>

      <div class="row q-col-gutter-lg justify-center">
        <div
          v-for="product in products"
          :key="product.id"
          class="col-12 col-sm-6 col-md-4"
        >
          <q-card flat bordered class="product-card full-height">
            <q-img
              :src="product.image"
              :alt="$t(product.nameKey)"
              class="product-img"
              fit="contain"
            />

            <q-card-section>
              <div class="text-h6 text-primary">{{ $t(product.nameKey) }}</div>
              <div class="text-subtitle1 text-weight-bold q-mt-sm">
                {{ product.price }}
              </div>
              <p class="text-body2 q-mt-sm q-mb-md">
                {{ $t(product.descKey) }}
              </p>
              <div class="text-caption q-mb-md">
                {{ $t('MENU.ONLINE_SHOP_STOCK') }}: {{ product.stock }}
              </div>
              <q-btn
                unelevated
                color="primary"
                no-caps
                :label="$t('MENU.ONLINE_SHOP_ADD_TO_CART')"
                class="full-width"
              />
            </q-card-section>
          </q-card>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
const products = [
  {
    id: 1,
    image: '/assets/img/book_GhjF.png',
    nameKey: 'MENU.ONLINE_SHOP_PRODUCT_1_NAME',
    descKey: 'MENU.ONLINE_SHOP_PRODUCT_1_DESC',
    price: '24,99 US$',
    stock: 15,
  },
  {
    id: 2,
    image: '/assets/img/p-blanco1_GhjF.jpg',
    nameKey: 'MENU.ONLINE_SHOP_PRODUCT_2_NAME',
    descKey: 'MENU.ONLINE_SHOP_PRODUCT_2_DESC',
    price: '29,99 US$',
    stock: 10,
  },
  {
    id: 3,
    image: '/assets/img/p-negro2_GhjF.jpg',
    nameKey: 'MENU.ONLINE_SHOP_PRODUCT_3_NAME',
    descKey: 'MENU.ONLINE_SHOP_PRODUCT_3_DESC',
    price: '29,99 US$',
    stock: 10,
  },
]
</script>

<style scoped>
.shop-page {
  max-width: 1200px;
  margin: 0 auto;
}

.product-card {
  border-radius: 12px;
  overflow: hidden;
}

.product-img {
  height: 280px;
  background: #fff;
}

.full-height {
  height: 100%;
}
</style>
