import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'

interface DeleteTaskConfirmProps {
  taskTitle: string;
  onClose: () => void;
  onConfirm: () => void;
}

const DeleteTaskConfirm = ({ taskTitle, onClose, onConfirm }: DeleteTaskConfirmProps) => {
  return (
    <div className='fixed inset-0 flex items-center justify-center bg-black/70 p-4' style={{ zIndex: 10000 }}>
      <Card className='max-w-md w-full' style={{ zIndex: 10001, maxHeight: '90vh', overflow: 'auto' }}>
        <CardHeader>
          <CardTitle>Confirmar Exclusão</CardTitle>
        </CardHeader>
        <CardContent className='flex flex-col gap-4'>
          <p>Tem certeza que deseja excluir a tarefa "{taskTitle}"?</p>
          <div className='flex justify-end gap-2'> 
            <Button type="button" variant="outline" onClick={onClose}>Cancelar</Button>
            <Button type="button" onClick={onConfirm}>Excluir</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default DeleteTaskConfirm

