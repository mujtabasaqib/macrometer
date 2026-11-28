//run once 
import { SpritesClient } from '@fly/sprites';

const client = new SpritesClient(process.env.SPRITE_TOKEN);

const sprite = await client.createSprite('macrometer');
const result = await sprite.exec('echo hello from the sprite');
console.log(result.stdout);
