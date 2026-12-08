import { useState } from 'react'
import Header from './Header'
import Card from './Card'
import ButtonMsg from './ButtonMsg'
import './style.css'

const zawodnicy = [
	['Ksawery Wozniak', 'polsko-szkocki arcymistrz 2800 elo chess.com'],
	['Magnus Carlsen', 'Norweski arcymistrz, wielokrotny mistrz świata.'],
	['Garry Kasparov', 'Legendarny szachista, mistrz świata w latach 1985–2000.'],
	['Hikaru Nakamura', 'Amerykański arcymistrz znany także z transmisji internetowych.'],
	['Judit Polgár', 'Węgierska szachistka uznawana za jedną z najlepszych w historii.'],
	['Jan-Krzysztof Duda', 'Polski arcymistrz, zwycięzca Pucharu Świata FIDE w 2021 roku.'],
	['Bobby Fischer', 'Amerykański mistrz świata z 1972 roku.'],
]

const ciekawostki = [
	'Najkrótsza możliwa partia szachów może zakończyć się matem już po dwóch ruchach białych.',
	'Szachy mają setki lat historii i rozwinęły się z gry znanej jako czaturanga.',
	'W szachach każda figura porusza się w inny sposób.',
	'Remis może nastąpić między innymi przez pat lub trzykrotne powtórzenie pozycji.',
]

function App() {
	const [szukanaFraza, setSzukanaFraza] = useState('')
	const [ciemnyMotyw, setCiemnyMotyw] = useState(false)

	const wylosowanaCiekawostka = ciekawostki[Math.floor(Math.random() * ciekawostki.length)]

	const znalezieniZawodnicy = zawodnicy.filter(zawodnik =>
		zawodnik[0].toLowerCase().includes(szukanaFraza.toLowerCase()),
	)

	return (
		<div className={ciemnyMotyw ? 'app dark' : 'app'}>
			<Header />
			<main>
				<div className='top-buttons'>
					<button onClick={() => setCiemnyMotyw(!ciemnyMotyw)}>{ciemnyMotyw ? 'Jasny motyw' : 'Ciemny motyw'}</button>
					<ButtonMsg />
				</div>

				<section className='welcome'>
					<h2>Witaj w świecie szachów!</h2>
					<p>Poznaj zawodników i dowiedz się o nich czegoś nowego.</p>
				</section>

				<section className='players'>
					<h2>Zawodnicy szachowi</h2>
					<input
						type='text'
						placeholder='Szukaj zawodnika...'
						value={szukanaFraza}
						onChange={event => setSzukanaFraza(event.target.value)}
					/>

					<div className='cards'>
						{znalezieniZawodnicy.length > 0 &&
							znalezieniZawodnicy.map(zawodnik => (
								<Card key={zawodnik[0]} name={zawodnik[0]} description={zawodnik[1]} />
							))}
					</div>
				</section>

				<section className='fact'>
					<h2>Ciekawostka szachowa</h2>
					<p>{wylosowanaCiekawostka}</p>
				</section>
			</main>
			<footer>Miniszachy</footer>
		</div>
	)
}

export default App
