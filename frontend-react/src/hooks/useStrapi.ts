import { useEffect, useState } from 'react'
import { fetchAPI } from '../services/api'

//TS Generics 
export function useStrapi<T>(endpoint: string) {

  const [state, setState] = useState<{
    endpoint: string
    data: T | null
    loading: boolean
    error: string | null
  }>({
    endpoint,
    data: null,
    loading: true,
    error: null,
  })

  useEffect(() => {

    const controller = new AbortController()

    setState({
      endpoint,
      data: null,
      loading: true,
      error: null,
    })

    fetchAPI<T>(endpoint, controller.signal)
      .then(data => {
        if (!controller.signal.aborted) {
          setState({
            endpoint,
            data,
            loading: false,
            error: null,
          })
        }
      })
      .catch((err: unknown) => {
        if (!controller.signal.aborted) {
          setState({
            endpoint,
            data: null,
            loading: false,
            error: err instanceof Error
              ? err.message
              : 'Failed to fetch data',
          })
        }
      })

    return () => controller.abort()

  }, [endpoint])

  if (state.endpoint !== endpoint) {
    return { data: null, loading: true, error: null }
  }

  return {
    data: state.data,
    loading: state.loading,
    error: state.error,
  }
}