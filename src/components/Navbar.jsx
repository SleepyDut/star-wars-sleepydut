import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Navbar = () => {
	const { store, dispatch } = useGlobalReducer();

	return (
		<nav className="navbar navbar-light bg-light">
			<div className="container">
				<Link to="/">
					<i className="fs-1 text-dark fa-brands fa-galactic-republic"></i>
				</Link>
				<div className="ml-auto ">
					<div className="dropdown me-5">
						<button className="btn btn-primary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
							Favorites ({store.favorites.length})
						</button>
						<ul className="dropdown-menu">
							{store.favorites.length === 0 ? (
								<li><span className="dropdown-item-text">No favorites yet</span></li>
							) : (
								store.favorites.map((favorite, index) => (
									<li key={index} className="dropdown-item p-0">
										<div className="d-flex align-items-center justify-content-between w-100 px-3 py-2">
											<Link 
												className="text-decoration-none flex-grow-1" 
												to={favorite.type === 'character' ? `/single/${favorite.id}` : `/planet/${favorite.id}`}
											>
												{favorite.name} ({favorite.type})
											</Link>
											<div
												className="ms-2"
												onClick={(e) => {
													e.preventDefault();
													dispatch({
														type: 'remove_favorite',
														payload: {
															name: favorite.name,
															type: favorite.type
														}
													});
												}}
												style={{ fontSize: '12px', padding: '2px 6px' }}
											>
												<button type="button" class="btn-close" aria-label="Close"></button>
											</div>
										</div>
									</li>
								))
							)}
						</ul>
					</div>
				</div>
			</div>
		</nav>
	);
};