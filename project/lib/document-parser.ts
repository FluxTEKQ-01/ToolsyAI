import pdf from 'pdf-parse'
import mammoth from 'mammoth'

export async function parseDocument(file: File): Promise<string> {
  const buffer = await file.arrayBuffer()
  const uint8Array = new Uint8Array(buffer)

  try {
    if (file.type === 'application/pdf') {
      const data = await pdf(uint8Array)
      return data.text
    } else if (file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
      const result = await mammoth.extractRawText({ buffer: uint8Array })
      return result.value
    } else {
      throw new Error('Unsupported file type')
    }
  } catch (error) {
    console.error('Document parsing error:', error)
    throw new Error('Failed to parse document')
  }
}