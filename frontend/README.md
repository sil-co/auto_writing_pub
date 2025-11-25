## Quick Start 
### Set Up Environment Variables
- Create `.env.production` and `.env.development` files.
```.env.development
VITE_BASE_URL=http://localhost:5000
VITE_BASE_WS=ws://localhost:5000
VITE_BASE_IMAGE_URL=http://localhost:5000
VITE_BASE_SAMPLE_URL=http://localhost:5000/resources/sample/no_image.jpg
```

```.env.production
VITE_BASE_URL=http://your_server_url
VITE_BASE_WS=ws://your_server_url
VITE_BASE_IMAGE_URL=http://your_server_url
VITE_BASE_SAMPLE_URL=http://your_server_url/resources/sample/no_image.jpg
```

### Install Dependencies
- `cd frontend`
- `npm install` or `pnpm install`

### Run React
- `npm run dev` or `pnpm run dev`
