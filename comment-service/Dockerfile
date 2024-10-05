# Use official Node.js image as base
FROM node:21-alpine

# Set the working directory in the container
WORKDIR /app

# Copy package.json and package-lock.json to container
COPY package*.json ./

# Install dependencies
# RUN npm install --production
RUN npm install 

# Copy the rest of the application code to the container
COPY . .

# Build the Next.js application
# RUN npm run build

# Expose the port that the app runs on
EXPOSE 3000

# Run the Next.js application
CMD ["npm", "run","dev"]
