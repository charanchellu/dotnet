/**
 * MULTIPLE INHERITANCE USING INTERFACES
 * TypeScript classes can extend only one class, so SmartPhone implements
 * both Camera and MusicPlayer interfaces to provide both capabilities.
 */

interface Camera {
    takePhoto(): void;
}

interface MusicPlayer {
    playMusic(track: string): void;
}

class SmartPhone implements Camera, MusicPlayer {
    constructor(public model: string) {}

    takePhoto(): void {
        console.log(`${this.model}: Photo captured.`);
    }

    playMusic(track: string): void {
        console.log(`${this.model}: Playing "${track}".`);
    }
}

const phone = new SmartPhone("Pixel Nova");
phone.takePhoto();
phone.playMusic("Dreams");

export {};
