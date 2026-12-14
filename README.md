# Red-Tetris
**Stack** : 
  - Javascript (latest stable version)
  - React
  - Node.js (backend)

**Libraries** :
  - Loadash (functional construct for client-side)
  - Socket.io

**Requirements** : 
  - Asynchro
  - Reactive patterns
  - Unit tests
  - Single page app

**Principles** :
  - Functional construct for client-side
  - Oriented object for server-side
  - Logic for board and pieces using only _pure functions_
    
**Rules of the game (refer to original tetrimino)** :
  - 10 x 20
  - Pieces always spawn in the same direction
  - Same order of pieces fall down for every players
  - Each time play clears lines, opponent receives n-1 indestructible line at the bottom of the board

**Frontend** : 
Framework react, vu, ...

**Backend** :
Environnement node.js, .js
  - Communication (HTTPS, socket.io)
  - Scoring
  - Game logic
 

### Bonus 
- [ ] Reserve pieces (Press C to reserve a piece)
- [ ] increased gravity (speeds up with time)
- [ ] Pieces shadow (show landing location with shadow)
- [ ] Pieces colors original

      • I (straight line): Light blue / Cyan

      • O (2×2 square): Yellow

      • T (T-shape): Purple

      • S (stepped right): Green

      • Z (stepped left): Red
      
      • J (L-shape facing left): Blue
      
      • L (L-shape facing right): Orange
- [ ] Pieces order (7-bag randomizer system)
- [ ] Scoring system

### Thoughts
- [ ] Records for hightest scores, each player(user name) can have at more 1 record
- [ ] Each time before a game, user enters user name, allows to use a name already existing
- [ ] Add a button for BEGIN/READY?
- [ ] No Login/Authnz
- [ ] Maximum 2 players
