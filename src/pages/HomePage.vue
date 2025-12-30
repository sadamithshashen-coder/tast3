<template>
  <q-layout view="hHh Lpr lFf">
    <!-- Header -->
    <q-header elevated class="bg-black text-white">
      <q-toolbar>
        <q-toolbar-title>
          <span class="text-red">Customer Management System</span>
        </q-toolbar-title>
        
        <q-btn flat round dense icon="menu" @click="leftDrawerOpen = !leftDrawerOpen" />
      </q-toolbar>
    </q-header>

    <!-- Left Drawer -->
    <q-drawer
      v-model="leftDrawerOpen"
      show-if-above
      bordered
      class="bg-grey-2"
    >
      <q-list>
        <q-item clickable v-ripple>
          <q-item-section>
            <q-item-label>Home</q-item-label>
          </q-item-section>
        </q-item>
        
        <q-item clickable v-ripple>
          <q-item-section>
            <q-item-label>Customers</q-item-label>
          </q-item-section>
        </q-item>
        
        <q-item clickable v-ripple>
          <q-item-section>
            <q-item-label>Orders</q-item-label>
          </q-item-section>
        </q-item>
        
        <q-item clickable v-ripple>
          <q-item-section>
            <q-item-label>Reports</q-item-label>
          </q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <!-- Main Content -->
    <q-page-container>
      <q-page class="bg-white">
        <!-- Hero Section -->
        <div class="hero-section bg-black text-white q-py-xl">
          <div class="row justify-center items-center q-px-md">
            <div class="col-12 col-md-8 text-center">
              <h1 class="text-h2 text-weight-bold q-mb-md">
                <span class="text-red">Customer</span> Management System
              </h1>
              <p class="text-h5 q-mb-xl">
                Efficiently manage your customers and business operations
              </p>
              <div class="q-gutter-md">
                <q-btn 
                  unelevated 
                  color="red" 
                  size="lg" 
                  label="Get Started" 
                  @click="showCustomerDialog = true"
                />
                <q-btn 
                  outline 
                  color="white" 
                  size="lg" 
                  label="Learn More" 
                />
              </div>
            </div>
          </div>
        </div>

        <!-- Features Section -->
        <div class="q-py-xl">
          <div class="row justify-center q-px-md">
            <div class="col-12 text-center q-mb-xl">
              <h2 class="text-h3 text-weight-bold">Key Features</h2>
              <p class="text-subtitle1">Powerful tools to manage your customer relationships</p>
            </div>
          </div>

          <div class="row q-col-gutter-xl justify-center q-px-md">
            <div class="col-12 col-md-3">
              <q-card class="feature-card q-ma-md">
                <q-card-section class="text-center">
                  <q-icon name="people" size="4rem" color="red" class="q-mb-md" />
                  <h4 class="q-mt-none q-mb-md">Customer Management</h4>
                  <p>Easily add, edit, and manage customer information with our intuitive interface.</p>
                </q-card-section>
              </q-card>
            </div>

            <div class="col-12 col-md-3">
              <q-card class="feature-card q-ma-md">
                <q-card-section class="text-center">
                  <q-icon name="receipt" size="4rem" color="red" class="q-mb-md" />
                  <h4 class="q-mt-none q-mb-md">Order Tracking</h4>
                  <p>Track orders from creation to fulfillment with real-time updates.</p>
                </q-card-section>
              </q-card>
            </div>

            <div class="col-12 col-md-3">
              <q-card class="feature-card q-ma-md">
                <q-card-section class="text-center">
                  <q-icon name="analytics" size="4rem" color="red" class="q-mb-md" />
                  <h4 class="q-mt-none q-mb-md">Analytics</h4>
                  <p>Gain insights with powerful analytics and reporting tools.</p>
                </q-card-section>
              </q-card>
            </div>
          </div>
        </div>

        <!-- Customer Stats Section -->
        <div class="stats-section bg-black text-white q-py-xl">
          <div class="row justify-center q-px-md">
            <div class="col-12 text-center q-mb-xl">
              <h2 class="text-h3 text-weight-bold">Business Statistics</h2>
            </div>
          </div>

          <div class="row justify-around q-px-md">
            <div class="col-6 col-md-2 text-center q-mb-lg">
              <div class="text-h3 text-red">250+</div>
              <div class="text-subtitle1">Customers</div>
            </div>
            <div class="col-6 col-md-2 text-center q-mb-lg">
              <div class="text-h3 text-red">1.2K+</div>
              <div class="text-subtitle1">Orders</div>
            </div>
            <div class="col-6 col-md-2 text-center q-mb-lg">
              <div class="text-h3 text-red">98%</div>
              <div class="text-subtitle1">Satisfaction</div>
            </div>
            <div class="col-6 col-md-2 text-center q-mb-lg">
              <div class="text-h3 text-red">24/7</div>
              <div class="text-subtitle1">Support</div>
            </div>
          </div>
        </div>

        <!-- Customer Management Section -->
        <div class="q-py-xl">
          <div class="row justify-center q-px-md">
            <div class="col-12 text-center q-mb-xl">
              <h2 class="text-h3 text-weight-bold">Manage Your Customers</h2>
              <p class="text-subtitle1">Simple and efficient customer management tools</p>
            </div>
          </div>

          <div class="row justify-center q-px-md">
            <div class="col-12 col-md-10">
              <q-table
                title="Customer List"
                :rows="customers"
                :columns="columns"
                row-key="id"
                :filter="filter"
                class="bg-white"
              >
                <template v-slot:top-right>
                  <q-input 
                    borderless 
                    dense 
                    debounce="300" 
                    color="red"
                    v-model="filter" 
                    placeholder="Search"
                  >
                    <template v-slot:append>
                      <q-icon name="search" />
                    </template>
                  </q-input>
                  <q-btn 
                    class="q-ml-md" 
                    color="red" 
                    label="Add Customer" 
                    @click="showCustomerDialog = true"
                  />
                </template>
              </q-table>
            </div>
          </div>
        </div>
      </q-page>
    </q-page-container>

    <!-- Customer Dialog -->
    <q-dialog v-model="showCustomerDialog">
      <q-card style="min-width: 400px;">
        <q-card-section>
          <div class="text-h6">Add New Customer</div>
        </q-card-section>

        <q-card-section class="q-pt-none">
          <q-input dense v-model="newCustomer.name" label="Name" />
          <q-input dense v-model="newCustomer.email" label="Email" class="q-mt-md" />
          <q-input dense v-model="newCustomer.phone" label="Phone" class="q-mt-md" />
          <q-input dense v-model="newCustomer.company" label="Company" class="q-mt-md" />
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="Cancel" color="grey" v-close-popup />
          <q-btn flat label="Add" color="red" @click="addCustomer" v-close-popup />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-layout>
</template>

<script>
import { ref } from 'vue'

export default {
  name: 'HomePage',
  setup() {
    const leftDrawerOpen = ref(false)
    const showCustomerDialog = ref(false)
    const filter = ref('')
    const newCustomer = ref({
      name: '',
      email: '',
      phone: '',
      company: ''
    })

    const customers = ref([
      { id: 1, name: 'John Doe', email: 'john@example.com', phone: '123-456-7890', company: 'ABC Corp' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '098-765-4321', company: 'XYZ Ltd' },
      { id: 3, name: 'Robert Johnson', email: 'robert@example.com', phone: '555-123-4567', company: 'Tech Solutions' },
      { id: 4, name: 'Emily Davis', email: 'emily@example.com', phone: '555-987-6543', company: 'Global Enterprises' }
    ])

    const columns = [
      { name: 'id', label: 'ID', field: 'id', sortable: true },
      { name: 'name', label: 'Name', field: 'name', sortable: true },
      { name: 'email', label: 'Email', field: 'email' },
      { name: 'phone', label: 'Phone', field: 'phone' },
      { name: 'company', label: 'Company', field: 'company', sortable: true }
    ]

    const addCustomer = () => {
      const id = Math.max(...customers.value.map(c => c.id)) + 1
      customers.value.push({
        id: id,
        name: newCustomer.value.name,
        email: newCustomer.value.email,
        phone: newCustomer.value.phone,
        company: newCustomer.value.company
      })
      newCustomer.value = { name: '', email: '', phone: '', company: '' }
    }

    return {
      leftDrawerOpen,
      showCustomerDialog,
      filter,
      newCustomer,
      customers,
      columns,
      addCustomer
    }
  }
}
</script>

<style>
.hero-section {
  background: linear-gradient(135deg, #000000 0%, #333333 100%);
}

.feature-card {
  height: 100%;
  transition: transform 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-5px);
}

.stats-section {
  background: linear-gradient(135deg, #000000 0%, #222222 100%);
}

.q-table {
  box-shadow: 0 1px 5px rgba(0, 0, 0, 0.2);
}
</style>