import { SettingsIcon } from 'lucide-react'
import { Button } from './components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from './components/ui/avatar'

const links = [
  {
    title: 'Google',
    image: 'https://www.gstatic.com/images/branding/searchlogo/ico/favicon.ico',
    short: 'Go',
    url: 'https://google.com',
  },
  {
    title: 'Link 2',
    image: 'https://www.gstatic.com/images/branding/searchlogo/ico/favicon.ico',
    short: 'Li',
    url: '#',
  },
  {
    title: 'Link 3',
    image: 'https://www.gstatic.com/images/branding/searchlogo/ico/favicon.ico',
    short: 'Li',
    url: '#',
  },
  {
    title: 'Link 4',
    image: 'https://www.gstatic.com/images/branding/searchlogo/ico/favicon.ico',
    short: 'Li',
    url: '#',
  },
]
function App() {
  const bg = 'https://images.unsplash.com/photo-1764014588206-3c2647a34911'
  return (
    <div
      className='bg-slate-800 h-screen w-screen'
      style={{
        background: `url(${bg}) no-repeat center center / cover`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div id='header' className='w-full'>
        <div className='flex justify-between items-center p-4'>
          <h1 className='text-lg font-bold'>Welcome, Stello</h1>
          <div className='flex justify-center items-center gap-2'>
            <Button>Sign in</Button>
            <Button>
              <SettingsIcon />
            </Button>
          </div>
        </div>
      </div>

      <div id='content'>
        <div id='links' className='bg-white/30 backdrop-blur-md p-4 max-w-2xl mx-auto rounded-lg'>
          <div className='grid grid-cols-6 grid-rows-3 gap-4'>
            {links.map((link) => (
              <a key={link.title} href={link.url} className='flex flex-col gap-2 items-center'>
                <Avatar className='w-16 h-16 rounded-lg'>
                  <AvatarImage src={link.image} />
                  <AvatarFallback>{link.short}</AvatarFallback>
                </Avatar>
                <div className='font-medium'>{link.title}</div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
