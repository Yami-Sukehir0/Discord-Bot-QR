<<<<<<< HEAD
# Discord QR Code Generator Bot

A Discord bot that generates QR codes from text messages using the QuickChart API. The bot allows users to create customizable QR codes with adjustable size and color options.

## Features

- Generate QR codes from text messages in Discord
- Customizable size (100-1000 pixels)
- Customizable color using hex codes
- Easy-to-use command interface
- Error handling for invalid inputs

## Commands

- `!qr <text>` - Generates a QR code with default size (300px) and black color
- `!qr [--size <number>] <text>` - Generates a QR code with custom size
- `!qr [--color <hex_code>] <text>` - Generates a QR code with custom color
- `!qr [--size <number>] [--color <hex_code>] <text>` - Generates a QR code with both custom size and color

### Examples

- `!qr Hello World` - Creates a default QR code
- `!qr --size 500 Hello World` - Creates a QR code with size 500x500px
- `!qr --color FF0000 Hello World` - Creates a QR code in red color
- `!qr --size 400 --color 00FF00 Hello World` - Creates a green QR code with size 400x400px

## Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd discord-qr-bot
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory:

   ```
   DISCORD_TOKEN=your_discord_bot_token_here
   ```

4. Run the bot:
   ```bash
   node src/index.js
   ```

## Configuration

### Environment Variables

- `DISCORD_TOKEN` - Your Discord bot token (required)

### Intents

The bot requires the following Discord intents:

- Guilds
- Guild Messages
- Message Content
- Direct Messages

## Project Structure

```
src/
├── index.js              # Main bot file
├── utils/
│   ├── qrParser.js       # QR command parsing utilities
│   └── qrApi.js          # QR code API utilities
└── controllers/          # Future controller files
```

## API

This bot uses the [QuickChart QR Code API](https://quickchart.io/qr-code/) to generate QR codes.

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add some amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Troubleshooting

### Common Issues

- **Bot not responding**: Ensure the Discord token is correct and the bot has proper permissions
- **Invalid QR codes**: Check that the text is not too long (max 1000 characters)
- **Wrong colors/sizes**: Verify hex color format (6 digits) and size range (100-1000)

### Error Messages

- `"Missing value after --size"`: Specify a number after the --size flag
- `"--size must be a number"`: Use only numeric values for size
- `"Missing value after --color"`: Specify a hex code after the --color flag
- `"--color must be a valid hexadecimal color"`: Use a valid 6-digit hex code
- `"Missing text to encode"`: Provide text to generate a QR code
- `"Text too long (max 1000 chars)"`: Reduce the length of your text

## Development

To run the bot in development mode, use nodemon:

```bash
npm install -g nodemon
nodemon src/index.js
```

## Acknowledgments

- Thanks to [QuickChart](https://quickchart.io/) for providing the QR code generation API
- Built with [Discord.js](https://discord.js.org/)
=======
# Discord-Bot-QR
>>>>>>> 2b660db6093ef733ca4963651967c0a3ccfc056e
