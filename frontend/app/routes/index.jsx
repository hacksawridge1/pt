import { createBrowserRouter } from "react-router";

import { IndexPage } from "pages/index";

export let router = createBrowserRouter([
	{
		path: "/",
		element: <IndexPage />
	}
])
