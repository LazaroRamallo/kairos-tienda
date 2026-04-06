export default {
  name: 'product',
  type: 'document',
  title: 'Productos',
  fields: [
    {
      name: 'name',
      type: 'string',
      title: 'Nombre'
    },
    {
      name: 'description',
      type: 'text',
      title: 'Descripción'
    },
    {
      name: 'price',
      type: 'number',
      title: 'Precio'
    },
    {
      name: 'image',
      type: 'image',
      title: 'Imagen del Producto',
      options: { hotspot: true }
    },
    {
      name: 'category',
      type: 'string',
      title: 'Categoría',
      options: {
        list: [
          { title: 'Lencería', value: 'lenceria' },
          { title: 'Body', value: 'body' },
          { title: 'Tops', value: 'tops' },
          { title: 'Vestidos', value: 'vestidos' },
          { title: 'Polleras', value: 'polleras' },
        ]
      }
    }
  ]
}