import { useState } from 'react'

function ButtonMsg() {
	const [imie, setImie] = useState(localStorage.getItem('imieUzytkownika') || '')

	function przedstawSie() {
		const wpisaneImie = prompt('Jak masz na imię?')

		if (wpisaneImie) {
			localStorage.setItem('imieUzytkownika', wpisaneImie)
			setImie(wpisaneImie)
		}
	}

	return (
		<div className='hello'>
			<button onClick={przedstawSie}>Przedstaw się</button>
			{imie && <p>Witaj ponownie, {imie}!</p>}
		</div>
	)
}

export default ButtonMsg
