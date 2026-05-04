# Feedback Components

Reference for Element Plus feedback/notification components.

## Message

Lightweight toast notifications (programmatic):

```ts
import { ElMessage } from 'element-plus'

// Basic usage
ElMessage('This is a message')
ElMessage.success('Success message')
ElMessage.warning('Warning message')
ElMessage.info('Info message')
ElMessage.error('Error message')

// With options
ElMessage({
  message: 'Congrats, this is a success message',
  type: 'success',
  duration: 3000,
  showClose: true,
  offset: 20,
})

// Grouping messages
ElMessage({ message: 'Repeated message', grouping: true })

// Close all
ElMessage.closeAll()
```

## Message Box

Modal dialog boxes (programmatic):

```ts
import { ElMessageBox, ElMessage } from 'element-plus'

// Alert
ElMessageBox.alert('This is an alert message', 'Title', {
  confirmButtonText: 'OK',
  callback: () => { ElMessage.info('Callback executed') },
})

// Confirm
ElMessageBox.confirm('This will permanently delete the file. Continue?', 'Warning', {
  confirmButtonText: 'Delete',
  cancelButtonText: 'Cancel',
  type: 'warning',
}).then(() => {
  ElMessage.success('Deleted successfully')
}).catch(() => {})

// Prompt
ElMessageBox.prompt('Please enter your email', 'Tip', {
  confirmButtonText: 'Submit',
  cancelButtonText: 'Cancel',
  inputPattern: /[\w!#$%&'*+/=?^_`{|}~-]+(?:\.[\w!#$%&'*+/=?^_`{|}~-]+)*@(?:[\w](?:[\w-]*[\w])?\.)+[\w](?:[\w-]*[\w])?/,
  inputErrorMessage: 'Invalid Email',
}).then(({ value }) => {
  ElMessage.success(`Your email is: ${value}`)
}).catch(() => {})

// Custom content with VNode
ElMessageBox({
  title: 'Custom Message',
  message: h('p', null, [
    h('span', null, 'Message can be '),
    h('i', { style: 'color: teal' }, 'VNode'),
  ]),
})
```

## Notification

System notifications in the corner:

```ts
import { ElNotification } from 'element-plus'

// Basic
ElNotification({
  title: 'Title',
  message: 'This is the notification message',
  duration: 4500,
})

// Types
ElNotification.success({ title: 'Success', message: 'Operation completed' })
ElNotification.warning({ title: 'Warning', message: 'Please check your input' })
ElNotification.info({ title: 'Info', message: 'This is an info message' })
ElNotification.error({ title: 'Error', message: 'Something went wrong' })

// With HTML
ElNotification({
  title: 'HTML Message',
  dangerouslyUseHTMLString: true,
  message: '<strong>This is <i>HTML</i> content</strong>',
})

// Position
ElNotification({
  title: 'Position',
  message: 'Custom position',
  position: 'top-right', // top-right, top-left, bottom-right, bottom-left
})

// Close all
ElNotification.closeAll()
```

## Dialog

Modal dialog component:

```vue
<template>
  <el-button @click="visible = true">Open Dialog</el-button>

  <el-dialog v-model="visible" title="Dialog Title" width="500" :before-close="handleClose">
    <p>Dialog content goes here</p>
    <template #footer>
      <el-button @click="visible = false">Cancel</el-button>
      <el-button type="primary" @click="handleConfirm">Confirm</el-button>
    </template>
  </el-dialog>

  <!-- Nested dialog -->
  <el-dialog v-model="outerVisible" title="Outer Dialog">
    <p>Outer content</p>
    <el-button @click="innerVisible = true">Open Inner Dialog</el-button>
    <el-dialog v-model="innerVisible" title="Inner Dialog" append-to-body>
      <p>Inner content</p>
    </el-dialog>
  </el-dialog>

  <!-- Custom header/footer -->
  <el-dialog v-model="visible">
    <template #header="{ close, titleId, titleClass }">
      <h4 :id="titleId" :class="titleClass">Custom Header</h4>
    </template>
    <p>Content</p>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessageBox } from 'element-plus'

const visible = ref(false)
const outerVisible = ref(false)
const innerVisible = ref(false)

const handleClose = (done: () => void) => {
  ElMessageBox.confirm('Are you sure to close?')
    .then(() => done())
    .catch(() => {})
}
</script>
```

### Dialog Sizes

```vue
<el-dialog v-model="visible" width="50%">Default</el-dialog>
<el-dialog v-model="visible" width="500px">Fixed width</el-dialog>
<el-dialog v-model="visible" fullscreen>Fullscreen</el-dialog>
```

## Drawer

Side panel:

```vue
<template>
  <el-button @click="drawer = true">Open Drawer</el-button>

  <el-drawer v-model="drawer" title="Drawer Title" direction="rtl" size="50%">
    <p>Drawer content</p>
  </el-drawer>

  <!-- Nested drawer -->
  <el-drawer v-model="outerDrawer" title="Outer Drawer">
    <el-button @click="innerDrawer = true">Open Nested Drawer</el-button>
    <el-drawer v-model="innerDrawer" title="Inner Drawer" append-to-body>
      <p>Nested drawer content</p>
    </el-drawer>
  </el-drawer>
</template>

<script setup lang="ts">
const drawer = ref(false)
const outerDrawer = ref(false)
const innerDrawer = ref(false)
</script>
```

## Alert

Inline alert banners:

```vue
<el-alert title="Success Alert" type="success" show-icon />
<el-alert title="Info Alert" type="info" show-icon />
<el-alert title="Warning Alert" type="warning" show-icon />
<el-alert title="Error Alert" type="error" show-icon />

<!-- Closable -->
<el-alert title="Closable Alert" type="success" closable />

<!-- With description -->
<el-alert title="Alert with description" type="success" description="This is a detailed description" />

<!-- Custom close text -->
<el-alert title="Custom close" type="info" closable close-text="Got it" />

<!-- Centered -->
<el-alert title="Centered" type="success" center :closable="false" />
```

## Loading

Loading indicator:

```vue
<!-- Full page loading -->
<div v-loading="loading">
  <p>Content</p>
</div>

<!-- With text -->
<div v-loading="loading" element-loading-text="Loading...">
  <p>Content</p>
</div>

<!-- Fullscreen -->
<div v-loading.fullscreen.lock="loading">
  <p>Content</p>
</div>

<!-- Directive with options -->
<div v-loading="loading" element-loading-text="Loading..." element-loading-background="rgba(0, 0, 0, 0.8)">
  <p>Content</p>
</div>

<!-- Service usage -->
import { ElLoading } from 'element-plus'
const loadingInstance = ElLoading.service({ fullscreen: true, text: 'Loading...' })
loadingInstance.close()
```

## Popconfirm

```vue
<el-popconfirm title="Are you sure to delete?" @confirm="handleDelete">
  <template #reference>
    <el-button>Delete</el-button>
  </template>
</el-popconfirm>

<el-popconfirm
  title="Are you sure?"
  confirm-button-text="Yes"
  cancel-button-text="No"
  icon-color="#626AEF"
  @confirm="handleDelete"
>
  <template #reference>
    <el-button>Custom Popconfirm</el-button>
  </template>
</el-popconfirm>
```

## Popover

```vue
<el-popover trigger="hover" placement="top" width="200">
  <template #reference>
    <el-button>Hover me</el-button>
  </template>
  <p>This is the popover content</p>
</el-popover>

<!-- With form -->
<el-popover trigger="click" placement="right" width="300">
  <template #reference>
    <el-button>Click me</el-button>
  </template>
  <el-form>
    <el-form-item label="Name">
      <el-input v-model="name" />
    </el-form-item>
  </el-form>
</el-popover>
```

## Tooltip

```vue
<el-tooltip content="Tooltip content" placement="top">
  <el-button>Hover me</el-button>
</el-tooltip>

<!-- Rich content -->
<el-tooltip placement="top">
  <template #content>
    <p>Rich tooltip content</p>
    <p>Multiple lines supported</p>
  </template>
  <el-button>Hover me</el-button>
</el-tooltip>

<!-- All placements -->
<el-tooltip content="Top Left" placement="top-start">
  <el-button>Top Start</el-button>
</el-tooltip>
```

## Tour

Step-by-step guide:

```vue
<template>
  <el-button ref="ref1" @click="open = true">Take a Tour</el-button>
  <el-input ref="ref2" />
  <el-button ref="ref3">Submit</el-button>

  <el-tour v-model="open">
    <el-tour-step :target="ref1?.$el" title="Click to start tour">
      Click this button to begin
    </el-tour-step>
    <el-tour-step :target="ref2?.$el" title="Enter your info">
      Fill in the input field
    </el-tour-step>
    <el-tour-step :target="ref3?.$el" title="Submit">
      Click submit when done
    </el-tour-step>
  </el-tour>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const open = ref(false)
const ref1 = ref()
const ref2 = ref()
const ref3 = ref()
</script>