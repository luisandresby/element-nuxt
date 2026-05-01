# Form Components

Reference for Element Plus form components.

## Form

Container for form items with validation support:

```vue
<template>
  <el-form
    :model="form"
    :rules="rules"
    ref="formRef"
    label-width="120px"
    label-position="right"
    size="default"
  >
    <el-form-item label="Username" prop="username">
      <el-input v-model="form.username" />
    </el-form-item>
    <el-form-item>
      <el-button type="primary" @click="submit">Submit</el-button>
      <el-button @click="reset">Reset</el-button>
    </el-form-item>
  </el-form>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'

const formRef = ref<FormInstance>()
const form = reactive({ username: '', email: '' })
const rules = reactive<FormRules>({
  username: [
    { required: true, message: 'Required', trigger: 'blur' },
    { min: 3, max: 20, message: '3-20 characters', trigger: 'blur' },
  ],
})

const submit = async () => {
  await formRef.value?.validate()
  // form is valid
}
const reset = () => formRef.value?.resetFields()
</script>
```

## Input

```vue
<!-- Basic -->
<el-input v-model="text" placeholder="Enter text" />

<!-- With prefix/suffix -->
<el-input v-model="text">
  <template #prefix><el-icon><Search /></el-icon></template>
  <template #suffix><el-icon><Close /></el-icon></template>
</el-input>

<!-- With prepend/append -->
<el-input v-model="text">
  <template #prepend>https://</template>
  <template #append>.com</template>
</el-input>

<!-- Textarea -->
<el-input v-model="text" type="textarea" :rows="4" />

<!-- Password -->
<el-input v-model="password" type="password" show-password />

<!-- Disabled/Readonly -->
<el-input v-model="text" disabled />
<el-input v-model="text" readonly />

<!-- Clearable -->
<el-input v-model="text" clearable />

<!-- Character count -->
<el-input v-model="text" maxlength="100" show-word-limit />

<!-- Sizes -->
<el-input v-model="text" size="large" />
<el-input v-model="text" />
<el-input v-model="text" size="small" />
```

## Select

```vue
<el-select v-model="value" placeholder="Select option" clearable filterable>
  <el-option label="Option 1" value="1" />
  <el-option label="Option 2" value="2" />
  <el-option label="Option 3" value="3" />
</el-select>

<!-- Multiple -->
<el-select v-model="values" multiple placeholder="Select multiple">
  <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value" />
</el-select>

<!-- Grouped -->
<el-select v-model="value">
  <el-option-group label="Group 1">
    <el-option label="Option 1" value="1" />
  </el-option-group>
  <el-option-group label="Group 2">
    <el-option label="Option 2" value="2" />
  </el-option-group>
</el-select>

<!-- Disabled option -->
<el-option label="Disabled" value="3" disabled />
```

## Radio

```vue
<!-- Radio Group -->
<el-radio-group v-model="value">
  <el-radio value="1">Option 1</el-radio>
  <el-radio value="2">Option 2</el-radio>
  <el-radio value="3">Option 3</el-radio>
</el-radio-group>

<!-- Button style -->
<el-radio-group v-model="value">
  <el-radio-button value="1">Option 1</el-radio-button>
  <el-radio-button value="2">Option 2</el-radio-button>
</el-radio-group>
```

## Checkbox

```vue
<!-- Single -->
<el-checkbox v-model="checked">Agree to terms</el-checkbox>

<!-- Checkbox Group -->
<el-checkbox-group v-model="values">
  <el-checkbox value="1">Option 1</el-checkbox>
  <el-checkbox value="2">Option 2</el-checkbox>
  <el-checkbox value="3">Option 3</el-checkbox>
</el-checkbox-group>

<!-- Indeterminate -->
<el-checkbox v-model="checkAll" :indeterminate="isIndeterminate" @change="handleCheckAll">
  Select All
</el-checkbox>
```

## DatePicker

```vue
<!-- Date -->
<el-date-picker v-model="date" type="date" placeholder="Pick a date" />

<!-- DateTime -->
<el-date-picker v-model="dateTime" type="datetime" placeholder="Pick a date and time" />

<!-- Date Range -->
<el-date-picker v-model="dateRange" type="daterange" start-placeholder="Start" end-placeholder="End" />

<!-- Month/Year -->
<el-date-picker v-model="month" type="month" placeholder="Pick a month" />
<el-date-picker v-model="year" type="year" placeholder="Pick a year" />

<!-- Shortcuts -->
<el-date-picker v-model="date" type="date" :shortcuts="shortcuts" />
```

## TimePicker

```vue
<el-time-picker v-model="time" placeholder="Pick a time" />
<el-time-picker v-model="timeRange" is-range start-placeholder="Start" end-placeholder="End" />
```

## Switch

```vue
<el-switch v-model="value" />
<el-switch v-model="value" active-text="ON" inactive-text="OFF" />
<el-switch v-model="value" :active-value="1" :inactive-value="0" />
<el-switch v-model="value" inline-prompt active-text="Y" inactive-text="N" />
```

## Slider

```vue
<el-slider v-model="value" />
<el-slider v-model="value" :min="0" :max="100" :step="5" />
<el-slider v-model="value" range />
<el-slider v-model="value" :marks="marks" />
<el-slider v-model="value" disabled />
```

## Upload

```vue
<el-upload
  action="/api/upload"
  :on-success="handleSuccess"
  :on-error="handleError"
  :before-upload="beforeUpload"
  :limit="5"
  :file-list="fileList"
>
  <el-button type="primary">Click to upload</el-button>
  <template #tip>
    <div class="el-upload__tip">jpg/png files with size less than 5MB</div>
  </template>
</el-upload>

<!-- Drag and drop -->
<el-upload drag action="/api/upload">
  <el-icon class="el-icon--upload"><upload-filled /></el-icon>
  <div class="el-upload__text">Drop file here or <em>click to upload</em></div>
</el-upload>

<!-- Picture list -->
<el-upload
  action="/api/upload"
  list-type="picture-card"
  :on-preview="handlePictureCardPreview"
  :on-remove="handleRemove"
>
  <el-icon><Plus /></el-icon>
</el-upload>
```

## Cascader

```vue
<el-cascader v-model="value" :options="options" :props="{ expandTrigger: 'hover' }" />
<el-cascader v-model="value" :options="options" filterable />
<el-cascader v-model="value" :options="options" :props="{ multiple: true }" />
```

## Rate

```vue
<el-rate v-model="value" />
<el-rate v-model="value" :max="10" />
<el-rate v-model="value" allow-half />
<el-rate v-model="value" disabled />
<el-rate v-model="value" :colors="['#99A9BF', '#F7BA2A', '#FF9900']" />
```

## ColorPicker

```vue
<el-color-picker v-model="color" />
<el-color-picker v-model="color" show-alpha />
<el-color-picker v-model="color" :predefine="predefineColors" />
```

## Transfer

```vue
<el-transfer v-model="value" :data="data" :titles="['Source', 'Target']" filterable />
```

## InputNumber

```vue
<el-input-number v-model="num" :min="1" :max="10" />
<el-input-number v-model="num" :step="0.5" :precision="2" />
<el-input-number v-model="num" controls-position="right" />
```

## Autocomplete

```vue
<el-autocomplete
  v-model="query"
  :fetch-suggestions="querySearch"
  placeholder="Search..."
  @select="handleSelect"
/>
```

## Mention

```vue
<el-mention v-model="value" :options="options" :prefix="['@', '#']" />