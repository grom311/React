const initialState = []

// {
//     type: 'ADD_NAME',
//     payload: '',
// }

function reducer(state, action) {
  if (action.type === 'ADD_NAME') {
    return [...state, action.payload]
  }
  return state
}

let newState = reducer(initialState, { type: 'ADD_NAME', payload: 'Siarhei' })

console.log(newState)
