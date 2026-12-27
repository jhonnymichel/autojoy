<template>
  <div class="flex h-screen flex-col">
    <!-- Static sidebar for desktop -->
    <div class="flex w-48 h-full flex-col dark:bg-gray-900 shrink-0">
      <!-- Sidebar component, swap this element with another sidebar if you like -->
      <slot name="sidebar-content"></slot>
    </div>
    <main class="flex-1 w-full h-full overflow-auto">
      <div class="p-4 sm:p-6 lg:p-8">
        <slot name="main-content"></slot>
      </div>
    </main>
  </div>
</template>

<script setup></script>
