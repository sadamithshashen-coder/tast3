<template>
  <q-card class="customer-card q-ma-md" :style="cardStyle">
    <q-card-section>
      <div class="row no-wrap items-center">
        <q-avatar size="48px" color="red" text-color="white" icon="person" class="q-mr-md" />
        <div class="col">
          <div class="text-h6">{{ customer.name }}</div>
          <div class="text-subtitle2">{{ customer.company }}</div>
        </div>
      </div>
    </q-card-section>

    <q-card-section class="q-pt-none">
      <p><q-icon name="email" class="q-mr-sm" /> {{ customer.email }}</p>
      <p><q-icon name="phone" class="q-mr-sm" /> {{ customer.phone }}</p>
    </q-card-section>

    <q-separator />

    <q-card-actions>
      <q-btn flat color="primary" icon="edit" label="Edit" @click="$emit('edit', customer)" />
      <q-btn flat color="red" icon="delete" label="Delete" @click="$emit('delete', customer)" />
      <q-space />
      <q-btn flat color="primary" icon="visibility" label="View" @click="$emit('view', customer)" />
    </q-card-actions>
  </q-card>
</template>

<script>
export default {
  name: 'CustomerCard',
  props: {
    customer: {
      type: Object,
      required: true
    },
    cardStyle: {
      type: Object,
      default: () => ({})
    }
  },
  emits: ['edit', 'delete', 'view']
}
</script>

<style scoped>
.customer-card {
  min-width: 300px;
  max-width: 400px;
  transition: box-shadow 0.3s ease;
}

.customer-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}
</style>