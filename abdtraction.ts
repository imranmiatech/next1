// oop -abstraction

//idea

// implemenation pore korbo

/* 

1. interface
2. abstract close

*/

// interface MediaPlayer {
//     play(): void;
//     pause(): void;
//     stop(): void;
// }
// // implementation
// class MusicPlayer implements MediaPlayer {
//   play(){
//     console.log('Playing Music....')
//   }
//    pause(){
//     console.log('Playing pause....')
//   }
//   stop(){
//     console.log('Playing stop....')
//   }
// }

// const imranPlayer = new MusicPlayer()
// imranPlayer.play()

abstract class MediaPlayer {
    abstract play(): void;
    abstract pause(): void;
    abstract stop(): void;
}

class imranPlayer extends MediaPlayer{
    play(): void {
         console.log('Playing Music....')
    }
     pause(){
    console.log('Playing pause....')
  }
  stop(){
    console.log('Playing stop....')
  }
}
const imranPlayer1 = new imranPlayer()
imranPlayer1.play()