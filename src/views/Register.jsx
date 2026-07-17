'use client'

// React
import { useState } from 'react'

// Next
import Link from 'next/link'

// Firebase
import { createUserWithEmailAndPassword } from 'firebase/auth'

// MUI
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import Checkbox from '@mui/material/Checkbox'
import Button from '@mui/material/Button'
import FormControlLabel from '@mui/material/FormControlLabel'
import Divider from '@mui/material/Divider'

// Utils / Components
import classnames from 'classnames'
import Logo from '@components/layout/shared/Logo'
import { useImageVariant } from '@core/hooks/useImageVariant'
import { useSettings } from '@core/hooks/useSettings'
import { auth } from '@/libs/firebase'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'

const Register = ({ mode }) => {
  // Form States
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isPasswordShown, setIsPasswordShown] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const router = useRouter()
  // Image variants
  const { settings } = useSettings()
  const darkImg = '/images/pages/auth-v2-mask-2-dark.png'
  const lightImg = '/images/pages/auth-v2-mask-2-light.png'
  const darkIllustration = '/images/illustrations/auth/v2-register-dark.png'
  const lightIllustration = '/images/illustrations/auth/v2-register-light.png'
  const borderedDarkIllustration = '/images/illustrations/auth/v2-register-dark-border.png'
  const borderedLightIllustration = '/images/illustrations/auth/v2-register-light-border.png'
  const backgroundImg = '/images/backgrounds/back3.jpg'

  const authBackground = useImageVariant(mode, lightImg, darkImg)
  const characterIllustration = useImageVariant(
    mode,
    lightIllustration,
    darkIllustration,
    borderedLightIllustration,
    borderedDarkIllustration
  )

  const handleClickShowPassword = () => setIsPasswordShown(show => !show)

  const handleRegister = async e => {
    e.preventDefault()
    setError('')
    setSuccess('')
    console.log(name)

    if (!email || !password) {
      setError('Email and password are required.')
      return
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password)
      const user = userCredential.user
      await updateProfile(user, {
        displayName: name
      })
      toast.success('Registration successful!')
      router.push('/login')
    } catch (err) {
      setError(err.message)
      toast.error('Something went wrong. Your account may not be registered. Please try again.')
    }
  }

  return (
    <div className='flex bs-full justify-center'>
      <div className='relative w-[1300px] h-screen overflow-hidden max-md:hidden'>
        <img src={backgroundImg} alt='Background' className='object-cover w-full h-full' />
      </div>

      <div className='flex justify-center items-center bs-full bg-backgroundPaper !min-is-full p-6 md:!min-is-[unset] md:p-12 md:is-[480px]'>
        <Link href='/' className='absolute block-start-5 sm:block-start-[38px] inline-start-6 sm:inline-start-[38px]'>
          <Logo />
        </Link>

        <div className='flex flex-col gap-5 is-full sm:is-auto md:is-full sm:max-is-[400px] md:max-is-[unset] mbs-11 sm:mbs-14 md:mbs-0'>
          <div>
            <Typography variant='h4'>
              Starts Here with <span className='text-yellow-500'>Rasanara</span>.
            </Typography>
            <Typography className='mbs-1'>
              Berkreasi Lebih Cerdas Bersama AI <br />
              Daftarkan Dirimu dan Mulai Sekarang!
            </Typography>
          </div>

          <form noValidate autoComplete='off' onSubmit={handleRegister} className='flex flex-col gap-5'>
            <TextField fullWidth label='Nama' value={name} onChange={e => setName(e.target.value)} />

            <TextField fullWidth label='Email' value={email} onChange={e => setEmail(e.target.value)} />

            <TextField
              fullWidth
              label='Password'
              type={isPasswordShown ? 'text' : 'password'}
              value={password}
              onChange={e => setPassword(e.target.value)}
              InputProps={{
                endAdornment: (
                  <InputAdornment position='end'>
                    <IconButton edge='end' onClick={handleClickShowPassword} onMouseDown={e => e.preventDefault()}>
                      <i className={isPasswordShown ? 'ri-eye-off-line' : 'ri-eye-line'} />
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />
            <Button className='bg-yellow-500' fullWidth variant='contained' type='submit'>
              Sign Up
            </Button>

            <div className='flex justify-center items-center flex-wrap gap-2'>
              <Typography>Already have an account?</Typography>
              <Typography className='text-yellow-500' component={Link} href='/login'>
                Sign in instead
              </Typography>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Register
