'use client'
import{useRouter} from 'next/navigation'
import{useState} from 'react'

interface EditTopicFormProps{
  id: string
  title: string
  description: string
}

export default function EditTopicForm({id, title, description}: EditTopicFormProps){
  const [newTitle, setNewTitle] = useState(title)
  const [newDescription, setNewDescription] = useState(description)
  const router = useRouter()
  
  return (
    <div>
      <form className='flex flex-col gap-3'>
        <input
          type="text"
          className='border border-slate-500 p-4'
          placeholder='Topic Title'
          onChange={(e:React.ChangeEvent<HTMLInputElement>) => setNewTitle(e.target.value)}
          value = {newTitle}
        />
        <textarea
          className='border border-slate-500 p-4 h-32' placeholder='Topic Description'
          onChange={(e:React.ChangeEvent<HTMLTextAreaElement>) => setNewDescription(e.target.value)
          }
          value = {newDescription}
        />
        <button className='bg-green-800 hover:bg-green-900 text-white font-bold px-6 py-3 w-fit rounded-md' type = "submit">
            Update Topic
        </button>
    </form>
    </div>
  )
}
