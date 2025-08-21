<script lang="ts" setup>
import { useForm, useField } from 'vee-validate'
import type { FieldContext } from 'vee-validate'
import { computed, onMounted, reactive, ref } from 'vue'
import { useAxios } from '../composables/axios'
import type { TodoItem } from '../classes/TodoItem'

const api = useAxios()

const active = ref(5)
const todoList = ref([] as TodoItem[])
const completeTodo = (id: number) => {
  active.value = id
  var todo = todoList.value.find((x) => x.id === id)
  todo!.isComplete = true
}
const getTodos = async () => {
  const response = await api.get('/todo')
  todoList.value = response.data
}

interface TodoForm {
  title: string
  description: string
  isCompleted: boolean
  createdAt: string
  completedAt: string
}

const { handleSubmit } = useForm<TodoForm>({
  validationSchema: {
    title: 'min:2|max:200',
    description: 'min:2|max:200',
    isCompleted: 'boolean'
    // createdAt: 'isoDate',
    // completedAt: 'isoDate'
  }
})

// const [title, titleAttrs] = todoForm.defineField('title')
// const [description, descriptionAttrs] = todoForm.defineField('description')
// const [createdAt, createdAtAttrs] = todoForm.defineField('createdAt')
// const [completedAt, completedAtAttrs] = todoForm.defineField('completedAt')
// const [isCompleted, isCompletedAttrs] = todoForm.defineField('isCompleted')

const something = ref('')
const title: FieldContext<string> = useField('title')
const description: FieldContext<string> = useField('description')
const isCompleted: FieldContext<boolean> = useField('isCompleted')
const createdAt: FieldContext<string> = useField('createdAt')
const completedAt: FieldContext<string> = useField('completedAt')

// const item = ref({} as TodoItem)

// const { handleSubmit } = useForm()

const onSubmit = handleSubmit((values: TodoForm) => {
  // submit form values

  console.log({ values })
  api.post('/todos', values)
})

onMounted(async () => await getTodos())
</script>

<template>
  <!-- <pre>{{ todoList }}</pre> -->
  <div>
    <div>
      <pre>{{ active }}</pre>
      <button @click="getTodos">load todos</button>
    </div>
    <br />
    <pre>asdf{{ title.value.value }}</pre>
    <form @submit="onSubmit">
      <BaseInput v-model="title.value.value" title="Title"></BaseInput>
      <BaseInput v-model="description.value.value" title="Description"></BaseInput>

      <div>
        <label for="isCompleted">Is Completed</label>
        <input name="isCompleted" v-model="isCompleted.value.value" type="checkbox" />
      </div>
      <!-- 
      <input name="createdAt" v-model="createdAt.value.value" type="text" />
      <input name="completedAt" v-model="completedAt.value.value" type="text" /> -->

      <button type="submit">Add Todo</button>
    </form>
    <br />
    <div>
      <ul>
        <li v-for="todo in todoList" :key="todo.id">
          <button @click="completeTodo(todo.id)">{{ todo.isComplete }}</button>{{ todo.title }}
        </li>
      </ul>
    </div>
  </div>
</template>
