// The dictionary: common English words of 3 to 7 letters, curated for this game. A word
// only counts when it is in this list, so every rack is judged the same way. One set
// per length, so lookups are a single Set test.

export const WORDS_3 = new Set([
  'ace', 'act', 'add', 'age', 'ago', 'aid', 'aim', 'air', 'ale', 'all', 'and', 'ant',
  'ape', 'apt', 'arc', 'are', 'arm', 'art', 'ash', 'ask', 'ate', 'awe', 'axe', 'bad',
  'bag', 'ban', 'bar', 'bat', 'bay', 'bed', 'bee', 'beg', 'bet', 'bid', 'big', 'bin',
  'bit', 'bow', 'box', 'boy', 'bud', 'bug', 'bun', 'bus', 'but', 'buy', 'cab', 'can',
  'cap', 'car', 'cat', 'cod', 'cog', 'con', 'cop', 'cow', 'coy', 'cry', 'cup', 'cut',
  'dad', 'dam', 'day', 'den', 'dew', 'did', 'die', 'dig', 'dim', 'dip', 'dog', 'dot',
  'dry', 'dub', 'due', 'dug', 'ear', 'eat', 'eel', 'egg', 'ego', 'elf', 'elk', 'elm',
  'end', 'era', 'eve', 'eye', 'fan', 'far', 'fat', 'fee', 'few', 'fig', 'fin', 'fir',
  'fit', 'fix', 'flu', 'fly', 'fog', 'for', 'fox', 'fun', 'fur', 'gag', 'gap', 'gas',
  'gay', 'gem', 'get', 'gig', 'gin', 'god', 'got', 'gum', 'gun', 'gut', 'guy', 'gym',
  'ham', 'has', 'hat', 'hay', 'hen', 'her', 'hey', 'hid', 'him', 'hip', 'his', 'hit',
  'hog', 'hot', 'how', 'hub', 'hue', 'hug', 'hum', 'hut', 'ice', 'ill', 'ink', 'inn',
  'ion', 'its', 'jam', 'jar', 'jaw', 'jet', 'job', 'jog', 'joy', 'jug', 'jut', 'keg',
  'ken', 'key', 'kid', 'kin', 'kit', 'lab', 'lad', 'lag', 'lap', 'law', 'lay', 'leg',
  'let', 'lid', 'lie', 'lip', 'lit', 'log', 'lot', 'low', 'mad', 'man', 'map', 'mar',
  'mat', 'may', 'men', 'met', 'mix', 'mob', 'mom', 'mop', 'mud', 'mug', 'mum', 'nap',
  'net', 'new', 'nil', 'nod', 'nor', 'not', 'now', 'nut', 'oak', 'oar', 'oat', 'odd',
  'off', 'oil', 'old', 'one', 'opt', 'orb', 'ore', 'our', 'out', 'owe', 'owl', 'own',
  'pad', 'pal', 'pan', 'par', 'pat', 'pay', 'pea', 'pen', 'per', 'pet', 'pie', 'pig',
  'pin', 'pit', 'ply', 'pod', 'pop', 'pot', 'pro', 'pry', 'pub', 'pun', 'pup', 'put',
  'rag', 'ram', 'ran', 'rap', 'rat', 'raw', 'ray', 'red', 'rib', 'rid', 'rig', 'rim',
  'rip', 'rob', 'rod', 'rot', 'row', 'rub', 'rug', 'run', 'rut', 'sad', 'sag', 'sap',
  'sat', 'saw', 'say', 'sea', 'see', 'set', 'sew', 'she', 'shy', 'sin', 'sip',
  'sir', 'sit', 'six', 'ski', 'sky', 'sly', 'sob', 'sod', 'son', 'sow', 'soy', 'spa',
  'spy', 'sty', 'sub', 'sue', 'sum', 'sun', 'tab', 'tag', 'tan', 'tap', 'tar', 'tax',
  'tea', 'ten', 'the', 'tie', 'tin', 'tip', 'toe', 'ton', 'too', 'top', 'tow', 'toy',
  'try', 'tub', 'tug', 'two', 'use', 'van', 'vet', 'via', 'vow', 'war', 'was', 'wax',
  'way', 'web', 'wed', 'wet', 'who', 'why', 'wig', 'win', 'wit', 'wok', 'won', 'yak',
  'yam', 'yap', 'yaw', 'yep', 'yes', 'yet', 'you', 'zip', 'zoo',
]);

export const WORDS_4 = new Set([
  'able', 'acid', 'aged', 'also', 'area', 'army', 'away', 'baby', 'back', 'bake', 'ball', 'band',
  'bank', 'bare', 'bark', 'barn', 'base', 'bath', 'beam', 'bean', 'bear', 'beat', 'beef', 'beer',
  'bell', 'belt', 'bend', 'bent', 'best', 'bike', 'bill', 'bind', 'bird', 'bite', 'blow', 'blue',
  'boat', 'body', 'boil', 'bold', 'bolt', 'bond', 'bone', 'book', 'boom', 'boot', 'bore', 'born',
  'boss', 'both', 'bowl', 'bulk', 'bull', 'bump', 'burn', 'bury', 'bush', 'busy', 'cafe', 'cage',
  'cake', 'call', 'calm', 'came', 'camp', 'cane', 'cape', 'card', 'care', 'cart', 'case', 'cash',
  'cast', 'cave', 'cell', 'cent', 'chap', 'char', 'chat', 'chef', 'chew', 'chin', 'chip', 'chop',
  'cite', 'city', 'clad', 'clam', 'clan', 'clap', 'claw', 'clay', 'clip', 'club', 'clue', 'coal',
  'coat', 'code', 'coil', 'coin', 'cold', 'comb', 'come', 'cone', 'cook', 'cool', 'cope', 'copy',
  'cord', 'core', 'cork', 'corn', 'cost', 'cozy', 'crab', 'crew', 'crib', 'crop', 'crow', 'cube',
  'cuff', 'cure', 'curl', 'cute', 'dare', 'dark', 'dart', 'dash', 'data', 'date', 'dawn', 'daze',
  'dead', 'deal', 'dear', 'debt', 'deck', 'deed', 'deep', 'deer', 'dell', 'demo', 'dent', 'deny',
  'desk', 'dial', 'dice', 'died', 'diet', 'dime', 'dine', 'ding', 'dirt', 'dish', 'dive', 'dock',
  'does', 'doll', 'door', 'dose', 'down', 'drag', 'draw', 'drew', 'drop', 'drum', 'duck', 'dude',
  'dull', 'dump', 'dune', 'dust', 'duty', 'each', 'earl', 'earn', 'ease', 'east', 'easy', 'echo',
  'edge', 'edit', 'else', 'emit', 'envy', 'epic', 'even', 'ever', 'evil', 'exam', 'exit', 'face',
  'fact', 'fade', 'fail', 'fair', 'fall', 'fame', 'fare', 'farm', 'fast', 'fate', 'fear', 'feat',
  'feed', 'feel', 'feet', 'fell', 'felt', 'fern', 'file', 'fill', 'film', 'find', 'fine', 'fire',
  'firm', 'fish', 'fist', 'flag', 'flap', 'flat', 'fled', 'flee', 'flew', 'flex', 'flip', 'flow',
  'foam', 'foil', 'fold', 'folk', 'fond', 'font', 'food', 'fool', 'foot', 'ford', 'fore', 'fork',
  'form', 'fort', 'foul', 'four', 'fowl', 'free', 'frog', 'from', 'fuel', 'full', 'fund', 'funk',
  'gain', 'gale', 'game', 'garb', 'gate', 'gave', 'gaze', 'gear', 'gene', 'gift', 'gill', 'girl',
  'give', 'glad', 'glow', 'glue', 'goal', 'goat', 'gold', 'golf', 'gone', 'gong', 'good', 'gore',
  'gown', 'grab', 'gram', 'gray', 'grey', 'grid', 'grin', 'grip', 'grit', 'grow', 'gulf', 'guru',
  'gust', 'guts', 'hail', 'hair', 'half', 'hall', 'halo', 'hand', 'hang', 'hard', 'harm', 'harp',
  'hate', 'haul', 'have', 'hawk', 'haze', 'head', 'heal', 'heap', 'hear', 'heat', 'heed', 'heel',
  'held', 'hell', 'helm', 'help', 'herb', 'herd', 'here', 'hero', 'hers', 'hide', 'high', 'hill',
  'hint', 'hire', 'hiss', 'hive', 'hoax', 'hold', 'hole', 'holy', 'home', 'hood', 'hook', 'hoop',
  'hope', 'horn', 'hose', 'host', 'hour', 'huge', 'hull', 'hunt', 'hurl', 'hurt', 'hush', 'hype',
  'icon', 'idea', 'idle', 'inch', 'into', 'iron', 'isle', 'item', 'jail', 'jazz', 'jeep', 'jerk',
  'jest', 'join', 'joke', 'jolt', 'july', 'jump', 'june', 'junk', 'jury', 'just', 'keen', 'keep',
  'kept', 'kick', 'kill', 'kind', 'king', 'kiss', 'kite', 'knee', 'knew', 'knit', 'knot', 'know',
  'lace', 'lack', 'lady', 'laid', 'lake', 'lamb', 'lamp', 'land', 'lane', 'last', 'late', 'lawn',
  'lazy', 'lead', 'leaf', 'leak', 'lean', 'leap', 'left', 'lend', 'lens', 'lent', 'less', 'liar',
  'lick', 'life', 'lift', 'like', 'lily', 'limb', 'lime', 'line', 'link', 'lion', 'list', 'live',
  'load', 'loaf', 'loan', 'lock', 'loft', 'lone', 'long', 'look', 'loom', 'loop', 'lord', 'lore',
  'lose', 'loss', 'lost', 'loud', 'love', 'luck', 'lump', 'lung', 'lure', 'lush', 'made', 'maid',
  'mail', 'main', 'make', 'male', 'mall', 'malt', 'mane', 'many', 'mare', 'mark', 'mart', 'mask',
  'mass', 'mate', 'math', 'maze', 'meal', 'mean', 'meat', 'meet', 'meld', 'melt', 'memo', 'mend',
  'menu', 'mere', 'mesh', 'mess', 'mice', 'mild', 'mile', 'milk', 'mill', 'mime', 'mind', 'mine',
  'mint', 'miss', 'mist', 'moan', 'mock', 'mode', 'mold', 'mole', 'mood', 'moon', 'moor', 'more',
  'moss', 'most', 'moth', 'move', 'much', 'muck', 'muff', 'mule', 'muse', 'mush', 'must', 'mute',
  'myth', 'nail', 'name', 'navy', 'near', 'neat', 'neck', 'need', 'neon', 'nest', 'news', 'next',
  'nice', 'nick', 'nine', 'node', 'none', 'nook', 'noon', 'norm', 'nose', 'note', 'noun', 'nova',
  'nude', 'null', 'numb', 'nuts', 'oath', 'obey', 'odds', 'odor', 'okay', 'omit', 'once', 'only',
  'onto', 'onyx', 'open', 'oral', 'ours', 'oval', 'oven', 'over', 'pace', 'pack', 'pact', 'page',
  'paid', 'pain', 'pair', 'pale', 'palm', 'pane', 'pang', 'pant', 'papa', 'park', 'part', 'pass',
  'past', 'path', 'pave', 'peak', 'peal', 'pear', 'peas', 'peat', 'peck', 'peek', 'peel', 'peep',
  'peer', 'pegs', 'pelt', 'pens', 'perk', 'perm', 'pest', 'pets', 'pick', 'pies', 'pigs', 'pile',
  'pill', 'pine', 'ping', 'pink', 'pins', 'pint', 'pipe', 'pips', 'pits', 'pity', 'plan', 'play',
  'plod', 'plop', 'plot', 'ploy', 'plug', 'plum', 'plus', 'poem', 'poet', 'poke', 'pole', 'poll',
  'pond', 'pool', 'poor', 'pope', 'pore', 'pork', 'port', 'pose', 'posh', 'post', 'pots', 'pour',
  'pout', 'pram', 'pray', 'prep', 'prey', 'prim', 'prop', 'prow', 'puck', 'puff', 'pull', 'pulp',
  'puma', 'pump', 'punk', 'puns', 'punt', 'pups', 'pure', 'purr', 'push', 'puts', 'putt', 'quad',
  'quay', 'quid', 'quip', 'quit', 'quiz', 'race', 'rack', 'rage', 'raid', 'rail', 'rain', 'rake',
  'ramp', 'rang', 'rank', 'rant', 'rare', 'rash', 'rate', 'rats', 'rave', 'rays', 'read', 'real',
  'ream', 'reap', 'rear', 'reel', 'rely', 'rent', 'rest', 'rice', 'rich', 'ride', 'rife', 'rigs',
  'rill', 'rime', 'ring', 'riot', 'ripe', 'rise', 'risk', 'rite', 'road', 'roam', 'roar', 'robe',
  'rock', 'rode', 'role', 'roll', 'roof', 'rook', 'room', 'root', 'rope', 'rose', 'rosy', 'rout',
  'rove', 'rows', 'rubs', 'rude', 'rugs', 'ruin', 'rule', 'rump', 'runs', 'runt', 'ruse', 'rush',
  'rust', 'ruts', 'sack', 'safe', 'saga', 'sage', 'said', 'sail', 'sake', 'sale', 'salt', 'same',
  'sand', 'sane', 'sang', 'sank', 'sash', 'save', 'saws', 'says', 'scam', 'scan', 'scar', 'scat',
  'seal', 'seam', 'seat', 'sect', 'seed', 'seek', 'seem', 'seen', 'seep', 'seer', 'self', 'sell',
  'semi', 'send', 'sent', 'sets', 'sewn', 'sham', 'shed', 'shin', 'ship', 'shoe', 'shop', 'shot',
  'show', 'shut', 'sick', 'side', 'sigh', 'sign', 'silk', 'sill', 'sing', 'sink', 'sins', 'sire',
  'site', 'sits', 'size', 'skid', 'skin', 'skip', 'skis', 'slab', 'slam', 'slap', 'sled', 'slim',
  'slip', 'slit', 'slot', 'slow', 'slug', 'slum', 'smug', 'snag', 'snap', 'snip', 'snob', 'snow',
  'snug', 'soak', 'soap', 'soar', 'sobs', 'sock', 'soda', 'sofa', 'soft', 'soil', 'sold', 'sole',
  'solo', 'some', 'song', 'sons', 'soon', 'soot', 'sore', 'sort', 'soul', 'soup', 'sour', 'spam',
  'span', 'spar', 'spat', 'spec', 'sped', 'spin', 'spit', 'spot', 'spun', 'spur', 'stab', 'stag',
  'star', 'stay', 'stem', 'step', 'stew', 'stir', 'stop', 'stow', 'stub', 'stun', 'such', 
  'sued', 'suit', 'sums', 'sung', 'sunk', 'sure', 'surf', 'swab', 'swam', 'swap', 'sway', 'swim',
  'swum', 'tabs', 'tack', 'taco', 'tact', 'tail', 'take', 'tale', 'talk', 'tall', 'tame', 'tank',
  'tape', 'taps', 'tare', 'task', 'taut', 'taxi', 'teal', 'team', 'tear', 'teas', 'tech', 'teem',
  'teen', 'tell', 'temp', 'tend', 'tent', 'term', 'tern', 'test', 'text', 'than', 'that', 'thaw',
  'them', 'then', 'they', 'thin', 'this', 'thud', 'thug', 'thus', 'tick', 'tide', 'tidy', 'tied',
  'tier', 'ties', 'tiff', 'tile', 'till', 'tilt', 'time', 'tins', 'tint', 'tiny', 'tips', 'tire',
  'tits', 'toad', 'toes', 'toil', 'told', 'toll', 'tomb', 'tone', 'tons', 'tool', 'toot', 'tops',
  'tore', 'torn', 'toss', 'tote', 'tots', 'tour', 'tout', 'town', 'toys', 'tram', 'trap', 'tray',
  'tree', 'trek', 'trim', 'trio', 'trip', 'trod', 'trot', 'true', 'trug', 'tube', 'tuck', 'tues',
  'tuft', 'tugs', 'tune', 'turf', 'turn', 'tusk', 'tuts', 'tutu', 'twig', 'twin', 'twit', 'type',
  'ugly', 'undo', 'unit', 'unto', 'upon', 'urge', 'used', 'user', 'uses', 'vain', 'vale', 'vamp',
  'vane', 'vans', 'vary', 'vase', 'vast', 'veal', 'verb', 'very', 'vest', 'veto', 'vial', 'vice',
  'view', 'vile', 'vine', 'visa', 'void', 'volt', 'vote', 'wade', 'wage', 'wail', 'wait', 'wake',
  'wale', 'walk', 'wall', 'wand', 'wane', 'want', 'ward', 'ware', 'warm', 'warn', 'warp', 'wars',
  'wart', 'wary', 'wash', 'wasp', 'wast', 'watt', 'wave', 'wavy', 'ways', 'weak', 'weal', 'wear',
  'webs', 'weed', 'week', 'weep', 'weir', 'well', 'went', 'were', 'west', 'wets', 'wham', 'what',
  'when', 'whim', 'whip', 'whir', 'whit', 'whoa', 'whom', 'wick', 'wide', 'wife', 'wild', 'will',
  'wilt', 'wily', 'wind', 'wine', 'wing', 'wink', 'wins', 'wipe', 'wire', 'wise', 'wish', 'wisp',
  'with', 'wits', 'woes', 'woke', 'wolf', 'womb', 'wonk', 'wood', 'woof', 'wool', 'woos', 'word',
  'wore', 'work', 'worm', 'worn', 'wort', 'wove', 'wows', 'wrap', 'wren', 'writ', 'xray', 'yaks',
  'yams', 'yard', 'yarn', 'yawn', 'yaws', 'year', 'yeas', 'yell', 'yeti', 'yews', 'yolk', 'yore',
  'your', 'yowl', 'zero', 'zest', 'zinc', 'zing', 'zone', 'zoom',
]);

export const WORDS_5 = new Set([
  'about', 'above', 'abuse', 'actor', 'acute', 'adapt', 'admit', 'adopt', 'adult', 'after', 'again', 'agent',
  'agree', 'ahead', 'alarm', 'album', 'alert', 'alike', 'alive', 'allow', 'alone', 'along', 'aloud', 'alpha',
  'alter', 'among', 'anger', 'angle', 'angry', 'ankle', 'annoy', 'apart', 'apple', 'apply', 'april', 'arena',
  'argue', 'arise', 'armor', 'aroma', 'array', 'arrow', 'aside', 'asset', 'atlas', 'audio', 'audit', 'avoid',
  'awake', 'award', 'aware', 'awful', 'bacon', 'badge', 'baker', 'basic', 'basin', 'basis', 'batch', 'beach',
  'beard', 'beast', 'beefy', 'began', 'begin', 'being', 'belly', 'below', 'bench', 'berry', 'bible', 'birth',
  'black', 'blade', 'blame', 'blank', 'blast', 'blend', 'bless', 'blind', 'block', 'blood', 'bloom', 'blown',
  'blues', 'blunt', 'board', 'bonus', 'boost', 'booth', 'bound', 'brain', 'brand', 'brave', 'bread', 'break',
  'brick', 'bride', 'brief', 'bring', 'broad', 'broke', 'brook', 'broom', 'brown', 'brush', 'build', 'built',
  'bunch', 'burnt', 'burst', 'buyer', 'cabin', 'cable', 'camel', 'canal', 'candy', 'canoe', 'cargo', 'carry',
  'catch', 'cause', 'cease', 'chain', 'chair', 'chalk', 'chaos', 'charm', 'chart', 'chase', 'cheap', 'check',
  'cheek', 'cheer', 'chest', 'chief', 'child', 'chill', 'chord', 'chose', 'civil', 'claim', 'class', 'clean',
  'clear', 'clerk', 'click', 'cliff', 'climb', 'clock', 'close', 'cloth', 'cloud', 'coach', 'coast', 'color',
  'comic', 'couch', 'could', 'count', 'court', 'cover', 'crack', 'craft', 'crash', 'crazy', 'cream', 'creek',
  'crime', 'crisp', 'cross', 'crowd', 'crown', 'crude', 'cruel', 'crush', 'curve', 'cycle', 'daily', 'dance',
  'death', 'delay', 'dense', 'depth', 'devil', 'diary', 'dirty', 'doubt', 'dozen', 'draft', 'drama', 'dream',
  'dress', 'drift', 'drink', 'drive', 'eager', 'eagle', 'early', 'earth', 'eight', 'elbow', 'elder', 'elect',
  'elite', 'email', 'empty', 'enemy', 'enjoy', 'enter', 'entry', 'equal', 'error', 'essay', 'event', 'every',
  'exact', 'exist', 'extra', 'faith', 'false', 'fancy', 'fault', 'favor', 'fence', 'fiber', 'field', 'fifth',
  'fifty', 'fight', 'final', 'first', 'flame', 'flash', 'fleet', 'flesh', 'float', 'flood', 'floor', 'flour',
  'fluid', 'focus', 'force', 'forth', 'forum', 'found', 'frame', 'fresh', 'front', 'fruit', 'funny', 'ghost',
  'giant', 'given', 'glass', 'glory', 'glove', 'grade', 'grain', 'grand', 'grant', 'grape', 'graph', 'grasp',
  'grass', 'grave', 'great', 'green', 'greet', 'grief', 'group', 'guard', 'guess', 'guest', 'guide', 'habit',
  'happy', 'heart', 'heavy', 'hello', 'hence', 'hobby', 'honor', 'horse', 'hotel', 'house', 'human', 'humor',
  'hurry', 'ideal', 'image', 'imply', 'index', 'inner', 'input', 'issue', 'jeans', 'joint', 'judge', 'juice',
  'knife', 'knock', 'label', 'labor', 'large', 'later', 'laugh', 'layer', 'learn', 'least', 'leave', 'legal',
  'lemon', 'level', 'light', 'limit', 'local', 'loose', 'lunch', 'magic', 'major', 'march', 'marry', 'match',
  'maybe', 'mayor', 'media', 'metal', 'might', 'minor', 'model', 'money', 'month', 'moral', 'motor', 'mount',
  'mouse', 'mouth', 'movie', 'music', 'nerve', 'never', 'night', 'noise', 'north', 'novel', 'nurse', 'occur',
  'ocean', 'offer', 'often', 'order', 'organ', 'other', 'ought', 'outer', 'owner', 'paint', 'panel', 'panic',
  'paper', 'party', 'pause', 'peace', 'phase', 'phone', 'photo', 'piano', 'piece', 'pilot', 'pitch', 'place',
  'plain', 'plane', 'plant', 'plate', 'point', 'pound', 'power', 'press', 'price', 'pride', 'prime', 'print',
  'prior', 'prize', 'proof', 'proud', 'prove', 'pulse', 'queen', 'quick', 'quiet', 'quite', 'radio', 'raise',
  'range', 'rapid', 'reach', 'react', 'ready', 'refer', 'relax', 'reply', 'right', 'river', 'rough', 'round',
  'route', 'royal', 'rural', 'salad', 'scale', 'scare', 'scene', 'scope', 'score', 'scrap', 'sense', 'serve',
  'seven', 'shade', 'shake', 'shall', 'shame', 'shape', 'share', 'sharp', 'sheep', 'sheet', 'shelf', 'shell',
  'shift', 'shine', 'shirt', 'shock', 'shoot', 'shore', 'short', 'shout', 'sight', 'silly', 'since', 'skill',
  'skirt', 'sleep', 'slice', 'slide', 'slope', 'small', 'smart', 'smell', 'smile', 'smoke', 'snake', 'solar',
  'solid', 'solve', 'sorry', 'sound', 'south', 'space', 'spare', 'speak', 'speed', 'spell', 'spend', 'split',
  'spoke', 'sport', 'staff', 'stage', 'stair', 'stake', 'stand', 'stare', 'start', 'state', 'steak', 'steal',
  'steam', 'steel', 'steep', 'steer', 'stick', 'still', 'stock', 'stone', 'stood', 'store', 'storm', 'story',
  'stove', 'straw', 'strip', 'study', 'stuff', 'style', 'sugar', 'sulky', 'super', 'surge', 'sweet', 'swing',
  'table', 'taste', 'teach', 'thank', 'theft', 'their', 'theme', 'there', 'these', 'thick', 'thing', 'think',
  'third', 'those', 'three', 'throw', 'thumb', 'tight', 'title', 'toast', 'today', 'tooth', 'topic', 'total',
  'touch', 'tough', 'towel', 'tower', 'trace', 'track', 'trade', 'train', 'tread', 'treat', 'trend', 'trial',
  'tribe', 'trick', 'troop', 'truck', 'trump', 'trunk', 'trust', 'truth', 'twice', 'uncle', 'under', 'union',
  'until', 'upper', 'upset', 'urban', 'usual', 'value', 'video', 'virus', 'visit', 'voice', 'waste', 'watch',
  'water', 'weigh', 'wheat', 'wheel', 'where', 'which', 'while', 'white', 'whole', 'whose', 'woman', 'world',
  'worry', 'worth', 'would', 'wound', 'woven', 'write', 'wrong', 'wrote', 'yacht', 'yield', 'young', 'yours',
  'youth',
]);

export const WORDS_6 = new Set([
  'absent', 'accept', 'access', 'accuse', 'across', 'action', 'active', 'actual', 'advice', 'advise', 'affair', 'affect',
  'afford', 'afraid', 'agency', 'agenda', 'almost', 'always', 'amount', 'animal', 'answer', 'anyone', 'anyway', 'appeal',
  'appear', 'around', 'arrive', 'artist', 'asleep', 'aspect', 'assert', 'assess', 'assign', 'assist', 'assume', 'assure',
  'attack', 'attend', 'august', 'author', 'autumn', 'avenue', 'ballet', 'banana', 'banner', 'barely', 'barrel', 'basket',
  'battle', 'beauty', 'become', 'before', 'behalf', 'behave', 'behind', 'belief', 'belong', 'beside', 'betray', 'better',
  'beyond', 'bitter', 'border', 'borrow', 'bother', 'bottle', 'bottom', 'bought', 'bounce', 'branch', 'breath', 'breeze',
  'bridge', 'bright', 'bronze', 'bubble', 'bucket', 'budget', 'bullet', 'burden', 'butter', 'button', 'camera', 'campus',
  'cancel', 'cancer', 'candle', 'canvas', 'carbon', 'career', 'carpet', 'castle', 'casual', 'center', 'chance', 'change',
  'charge', 'cheese', 'choice', 'choose', 'chosen', 'church', 'circle', 'clause', 'clever', 'client', 'clinic', 'coffee',
  'collar', 'colony', 'column', 'combat', 'comedy', 'common', 'copper', 'corner', 'cotton', 'county', 'couple', 'course',
  'cousin', 'create', 'credit', 'crisis', 'critic', 'custom', 'damage', 'danger', 'dealer', 'debate', 'decade', 'decide',
  'defeat', 'defend', 'define', 'degree', 'demand', 'depend', 'deputy', 'derive', 'desert', 'design', 'desire', 'detail',
  'detect', 'device', 'differ', 'dinner', 'direct', 'divide', 'doctor', 'dollar', 'domain', 'double', 'driver', 'during',
  'easily', 'editor', 'effect', 'effort', 'either', 'emerge', 'employ', 'enable', 'energy', 'engage', 'engine', 'enough',
  'ensure', 'entire', 'escape', 'estate', 'exceed', 'except', 'excuse', 'expand', 'expect', 'expert', 'export', 'expose',
  'extend', 'fabric', 'factor', 'family', 'famous', 'farmer', 'father', 'fellow', 'female', 'fierce', 'figure', 'finger',
  'finish', 'flavor', 'flight', 'flower', 'follow', 'forest', 'forget', 'formal', 'format', 'former', 'freeze', 'french',
  'friend', 'future', 'galaxy', 'garden', 'gather', 'gender', 'genius', 'gentle', 'glance', 'global', 'govern', 'ground',
  'growth', 'guilty', 'guitar', 'handle', 'happen', 'health', 'height', 'hidden', 'hollow', 'honest', 'hungry', 'ignore',
  'impact', 'import', 'impose', 'income', 'indeed', 'infant', 'inform', 'injury', 'insect', 'inside', 'insist', 'intend',
  'intent', 'invent', 'invest', 'invite', 'island', 'itself', 'jacket', 'junior', 'launch', 'lawyer', 'leader', 'league',
  'legend', 'length', 'lesson', 'letter', 'likely', 'liquid', 'listen', 'little', 'living', 'locate', 'manage', 'manner',
  'market', 'master', 'matter', 'medium', 'member', 'memory', 'mental', 'method', 'middle', 'minute', 'mirror', 'modern',
  'modest', 'moment', 'mostly', 'mother', 'motion', 'murder', 'muscle', 'museum', 'mutual', 'myself', 'narrow', 'nation',
  'native', 'nature', 'nearly', 'nobody', 'normal', 'notice', 'notion', 'number', 'object', 'obtain', 'occupy', 'office',
  'oppose', 'option', 'orange', 'origin', 'output', 'palace', 'parent', 'partly', 'peanut', 'pencil', 'people', 'pepper',
  'period', 'permit', 'person', 'phrase', 'planet', 'player', 'please', 'plenty', 'pocket', 'poetry', 'police', 'policy',
  'potato', 'powder', 'praise', 'prefer', 'pretty', 'priest', 'prince', 'prison', 'profit', 'prompt', 'proper', 'public',
  'punish', 'purple', 'rather', 'really', 'reason', 'recent', 'record', 'reduce', 'reform', 'refuse', 'regard', 'region',
  'relate', 'relief', 'remain', 'remind', 'remote', 'remove', 'repair', 'repeat', 'report', 'rescue', 'resist', 'result',
  'retain', 'retire', 'return', 'reveal', 'review', 'reward', 'sample', 'scheme', 'school', 'scream', 'screen', 'script',
  'search', 'season', 'second', 'secret', 'sector', 'secure', 'select', 'senior', 'series', 'settle', 'severe', 'shadow',
  'should', 'shower', 'signal', 'silver', 'simple', 'simply', 'single', 'sister', 'slight', 'smooth', 'social', 'source',
  'speech', 'sphere', 'spirit', 'spread', 'spring', 'square', 'stable', 'status', 'steady', 'stream', 'street', 'stress',
  'strict', 'strike', 'string', 'stroke', 'strong', 'studio', 'stupid', 'submit', 'sudden', 'suffer', 'summer', 'supply',
  'survey', 'switch', 'symbol', 'system', 'target', 'temple', 'tennis', 'theory', 'though', 'threat', 'throat', 'ticket',
  'toilet', 'tomato', 'tongue', 'toward', 'travel', 'unable', 'unique', 'united', 'unless', 'useful', 'valley', 'victim',
  'vision', 'visual', 'volume', 'wealth', 'weapon', 'weight', 'widely', 'window', 'winner', 'winter', 'within', 'wonder',
  'wooden', 'worker', 'writer', 'yellow',
]);

export const WORDS_7 = new Set([
  'ancient', 'appoint', 'approve', 'article', 'ashamed', 'assault', 'athlete', 'attempt', 'attract', 'average', 'baggage', 'balance',
  'bandage', 'bargain', 'barrier', 'bedroom', 'believe', 'benefit', 'between', 'bicycle', 'biology', 'brother', 'capable', 'capital',
  'captain', 'capture', 'careful', 'ceiling', 'central', 'century', 'certain', 'chamber', 'channel', 'chapter', 'charity', 'chicken',
  'citizen', 'classic', 'climate', 'collect', 'college', 'comfort', 'command', 'comment', 'company', 'compare', 'compete', 'complex',
  'compose', 'concept', 'concern', 'concert', 'conduct', 'confirm', 'confuse', 'connect', 'consist', 'contact', 'contain', 'content',
  'contest', 'context', 'control', 'convert', 'correct', 'crucial', 'culture', 'curious', 'current', 'curtain', 'declare', 'delight',
  'deliver', 'deposit', 'despite', 'develop', 'diagram', 'diamond', 'digital', 'discuss', 'disease', 'dismiss', 'display', 'economy',
  'element', 'embrace', 'emotion', 'english', 'episode', 'evening', 'examine', 'example', 'excited', 'exhaust', 'expense', 'explain',
  'explode', 'explore', 'express', 'extreme', 'fashion', 'feather', 'feature', 'federal', 'feeling', 'fiction', 'fifteen', 'finance',
  'fishing', 'fitness', 'fortune', 'forward', 'freedom', 'gallery', 'general', 'genuine', 'gesture', 'grocery', 'harvest', 'healthy',
  'history', 'holiday', 'horizon', 'however', 'hundred', 'husband', 'illegal', 'imagine', 'impress', 'improve', 'include', 'initial',
  'inquiry', 'insight', 'inspire', 'install', 'instead', 'intense', 'involve', 'january', 'journal', 'journey', 'justice', 'kingdom',
  'kitchen', 'largely', 'leather', 'lecture', 'library', 'license', 'machine', 'married', 'meaning', 'measure', 'medical', 'mention',
  'message', 'mistake', 'morning', 'natural', 'neglect', 'neither', 'network', 'neutral', 'nothing', 'nuclear', 'observe', 'obvious',
  'officer', 'operate', 'opinion', 'outcome', 'outline', 'outside', 'overall', 'package', 'partner', 'passage', 'passion', 'patient',
  'pattern', 'perfect', 'perform', 'perhaps', 'picture', 'plastic', 'popular', 'portion', 'possess', 'poverty', 'precise', 'predict',
  'prepare', 'present', 'prevent', 'primary', 'private', 'problem', 'proceed', 'process', 'produce', 'product', 'profile', 'program',
  'project', 'promise', 'promote', 'propose', 'protect', 'provide', 'publish', 'purpose', 'quality', 'quarter', 'realize', 'receive',
  'reflect', 'regular', 'release', 'replace', 'request', 'require', 'reserve', 'resolve', 'respect', 'respond', 'revenue', 'satisfy',
  'scholar', 'science', 'section', 'segment', 'serious', 'service', 'session', 'several', 'shelter', 'silence', 'similar', 'society',
  'soldier', 'someone', 'special', 'station', 'stomach', 'strange', 'stretch', 'student', 'subject', 'succeed', 'success', 'suggest',
  'support', 'suppose', 'surface', 'survive', 'suspect', 'teacher', 'thought', 'through', 'tonight', 'traffic', 'trouble', 'typical',
  'uniform', 'unknown', 'unusual', 'usually', 'various', 'vehicle', 'venture', 'victory', 'village', 'violent', 'virtual', 'visible',
  'visitor', 'weather', 'weekend', 'welcome', 'western', 'whereas', 'whether', 'whisper', 'without', 'witness',
]);

/** Every word the game accepts, whatever its length. */
export const DICTIONARY = new Set([...WORDS_3, ...WORDS_4, ...WORDS_5, ...WORDS_6, ...WORDS_7]);

/** True when `word` (lowercase) is a word the game accepts. */
export function isWord(word) {
  return word.length >= 3 && word.length <= 7 && DICTIONARY.has(word);
}

/**
 * Whether `word` can be spelled from the letters in `rack` (each rack tile once).
 * `rack` is an array of single letters.
 */
export function canSpell(word, rack) {
  const left = rack.map((letter) => letter.toUpperCase());
  for (const letter of word) {
    const at = left.indexOf(letter.toUpperCase());
    if (at === -1) return false;
    left.splice(at, 1);
  }
  return true;
}

/**
 * The best word (by `scoreWord`) that can be spelled from `rack`, or null when no
 * word of 3+ letters fits. Longest first, so a 7-letter find beats a short one.
 */
export function findBestWord(rack, scoreWord) {
  const letters = rack.map((letter) => letter.toLowerCase());
  let best = null;
  let bestScore = -1;
  for (const length of [7, 6, 5, 4, 3]) {
    for (const word of byLength(length)) {
      if (!canSpell(word, letters)) continue;
      const score = scoreWord(word);
      if (score > bestScore) { bestScore = score; best = word; }
    }
    if (best !== null) return best;
  }
  return null;
}

function byLength(length) {
  return length === 3 ? WORDS_3 : length === 4 ? WORDS_4 : length === 5 ? WORDS_5 : length === 6 ? WORDS_6 : WORDS_7;
}
