import Image from 'next/image';

export default function Users() {
  return (
    <div className='mb-5'>
      <div className='border-neo rounded-lg p-2 flex flex-row gap-5'>
        <Image
        src='/profile.png'
        width={50}
        height={50} 
        alt='image'
        />
        <div>
        <h2 className='text-2xl font-bold'>Shivam Maurya</h2>
        <p>shivam@gmail.com</p>
        </div>
      </div>
    </div>
  )
}
