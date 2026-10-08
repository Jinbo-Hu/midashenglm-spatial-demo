const MANIFEST = {
  "paper": {
    "title": "MiDashengLM-Spatial: Unifying General Audio Understanding and Spatial Awareness",
    "authors": "Jinbo Hu, Hang Su, Lichun Fan, Heinrich Dinkel, Gang Li, Zhanchen Dai, Yiru Zhang, Chang Liu, Peng Wang, Junnan Wu, Jian Luan, Cong Zou, Heng Qu",
    "affiliation": "Xiaoai Plus, Dasheng Team, Xiaomi Inc.",
    "links": {
      "arxiv": "https://arxiv.org/abs/2608.11804",
      "demo": "#",
      "huggingface": "https://huggingface.co/mispeech/midashenglm-spatial-7b",
      "github": "https://github.com/xiaomi-research/midashenglm-spatial"
    }
  },
  "sections": [
    {
      "id": "sfx",
      "title": "1. Sound Effects",
      "description": "Diverse acoustic scenes from AudioCaps and MeCAT, spanning cooking, nature, vehicles, human sounds, and more.",
      "samples": [
        {
          "wav": "audio/sfx/sfx_01.wav",
          "fields": {
            "caption": "Loud bus roaring and voices",
            "speech": "Multiple voices speaking indistinctly",
            "sfx": "A bus engine roaring with loud diesel motor and exhaust rumble",
            "env": "Urban street environment with heavy vehicle traffic"
          }
        },
        {
          "wav": "audio/sfx/sfx_02.wav",
          "fields": {
            "caption": "Pigeons cooing and bird wings flapping during light scrapping on a metal surface while a construction machine operates in the background",
            "sfx": "Pigeons cooing with wing flapping, light scraping on a metal surface, and a construction machine operating.",
            "env": "An outdoor urban construction site with birds and heavy equipment."
          }
        },
        {
          "wav": "audio/sfx/sfx_03.wav",
          "fields": {
            "caption": "An engine is idling with vibrating noises",
            "sfx": "An engine idling at low RPM with mechanical rattling and vibration noises",
            "env": "A vehicle or machinery interior with the engine running at idle"
          }
        },
        {
          "wav": "audio/sfx/sfx_04.wav",
          "fields": {
            "caption": "Several pops and bursts of fireworks exploding",
            "sfx": "Sharp percussive pops and crackling bursts from fireworks explosions with reverberant decay.",
            "env": "Outdoor open-air environment with firework display acoustics."
          }
        },
        {
          "wav": "audio/sfx/sfx_05.wav",
          "fields": {
            "caption": "Heavy footsteps walking on a hard surface followed by a man grunting then two explosions",
            "speech": "Male voice grunting with exertion between impact sounds.",
            "sfx": "Heavy boot steps on hard flooring followed by two loud explosive blasts with debris.",
            "env": "Indoor or urban environment with hard reflective surfaces and reverberant acoustics."
          }
        },
        {
          "wav": "audio/sfx/sfx_06.wav",
          "fields": {
            "caption": "A man talking as plastic is crinkling",
            "speech": "A male voice speaks with conversational tone.",
            "sfx": "Plastic crinkles with rapid, high-pitched crumpling and friction sounds.",
            "env": "An indoor domestic setting with close-proximity object handling."
          }
        },
        {
          "wav": "audio/sfx/sfx_07.wav",
          "fields": {
            "caption": "Car horn honking with intermittent vehicle sounds.",
            "sfx": "Intermittent vehicle engines with prominent horn activation.",
            "env": "Urban soundscape with electrical interference artifacts."
          }
        },
        {
          "wav": "audio/sfx/sfx_08.wav",
          "fields": {
            "caption": "Crowd cheering and clapping with significant background interference.",
            "sfx": "Crowd ambiance with cheering and clapping, accompanied by persistent background noise.",
            "env": "Indoor environment with crowd noise and significant audio interference."
          }
        },
        {
          "wav": "audio/sfx/sfx_09.wav",
          "fields": {
            "caption": "Machine gun fire in outdoor environment with distorted audio quality.",
            "sfx": "Sharp mechanical bursts with regular temporal spacing",
            "env": "Open acoustic space with short reverberation time and persistent interference"
          }
        },
        {
          "wav": "audio/sfx/sfx_10.wav",
          "fields": {
            "caption": "Chainsaw operation with persistent background distortion.",
            "sfx": "Chainsaw operation with mechanical noise",
            "env": "Uncontrolled outdoor recording environment"
          }
        }
      ]
    },
    {
      "id": "music",
      "title": "2. Music",
      "description": "Nine musical genres from classical and jazz to heavy metal and electronic.",
      "samples": [
        {
          "wav": "audio/music/music_01.wav",
          "fields": {
            "caption": "Here we get to hear a hardcore metal piece. This is characterised, in part, by the rapid action on the kick drum - with notes being played at a rate of sixteenth notes on the kick. The drummer also frequents the ride cymbal. The guitar is grungy, gritty, fuzzy, heavy, deep, hardcore.",
            "music": "A hardcore metal piece with rapid sixteenth-note kick drum patterns, frequent ride cymbal hits, and grungy, gritty, fuzzy electric guitar. The arrangement is heavy and aggressive with a fast tempo and intense rhythmic drive."
          }
        },
        {
          "wav": "audio/music/music_02.wav",
          "fields": {
            "caption": "Heavy, dark music featuring a gruff male vocalist rapping in a growl with group vocals. There are distorted guitars and bass while drums play a beat on the low toms, backbeat on the snare and four on the floor kick pattern. The genre is rap metal.",
            "speech": "A gruff male vocalist rapping in a growl with group vocal support in a rap metal style.",
            "music": "A heavy rap metal track with gruff male growling vocals, group vocals, distorted guitars and bass, and drums with low toms, snare backbeat and four-on-the-floor kick pattern, creating a dark and aggressive atmosphere."
          }
        },
        {
          "wav": "audio/music/music_03.wav",
          "fields": {
            "caption": "This is an instrumental trumpet music piece. The trumpet is playing a calming main melody while the keyboard and the bass guitar are playing in the background. There is a slow tempo acoustic sounding drum beat playing the rhythm. The atmosphere is soothing.This piece could be used in the soundtrack of an art movie. It could also be playing in the background at a sauna.",
            "music": "A soothing instrumental with trumpet playing a calming melody over keyboard and bass guitar, accompanied by a slow acoustic drum beat. Relaxing and mellow atmosphere suitable for ambient listening."
          }
        },
        {
          "wav": "audio/music/music_04.wav",
          "fields": {
            "caption": "This music is a lively harmonica instrumental. The tempo is medium with a spirited melody. The music is lively, clear, energetic, vibrant and breezy with a male voice at the end of the audio clip. This is probably a Harmonica tutorial.",
            "speech": "A male voice speaks at the end of the audio clip.",
            "music": "A lively harmonica instrumental at medium tempo with a spirited, clear, and vibrant melody. The arrangement is energetic and breezy, likely serving as a harmonica tutorial with a brief spoken conclusion."
          }
        },
        {
          "wav": "audio/music/music_05.wav",
          "fields": {
            "caption": "This is a classical style of music played by a brass quintet. The instruments featured include the trombone, tuba, french horn and trumpets. The motif they play is repeated, and it has a celebratory feel - as if for a big occasion.",
            "music": "A classical brass quintet featuring trombone, tuba, French horn, and trumpets plays a repeated motif with a celebratory feel."
          }
        },
        {
          "wav": "audio/music/music_06.wav",
          "fields": {
            "caption": "This African beat song features a male voice singing the main melody. Other voices sing one word after each line. This is accompanied by percussion playing an African dance beat. The bass plays a groovy bassline. A flute plays the same melody as the main voice. This song has a happy mood. This song can be played in a dance party.",
            "speech": "A male voice singing the main melody with call-and-response vocals.",
            "music": "An African dance song at moderate-fast tempo featuring male lead vocals with call-and-response chorus, African percussion, groovy bassline, and flute doubling the vocal melody. The mood is happy and celebratory, suitable for dance parties."
          }
        },
        {
          "wav": "audio/music/music_07.wav",
          "fields": {
            "caption": "The low quality recording features a tutorial that consists of a french horn melody played in-between flat male vocal talking. The recording is noisy, mono and quiet.",
            "speech": "A flat male voice talks between french horn demonstrations.",
            "music": "A tutorial-style recording featuring french horn melody demonstrations interspersed with spoken narration. The arrangement is educational with a minimal, instructional format.",
            "env": "Low quality recording, noisy, mono, and quiet."
          }
        },
        {
          "wav": "audio/music/music_08.wav",
          "fields": {
            "caption": "This music is instrumental. The tempo is slow with a melodic acoustic guitar solo. The music is soft, euphonious, dreamy, romantic , warm  ,ambient and soothing. This is a Classical acoustic instrumental.",
            "music": "A slow classical acoustic instrumental featuring a melodic acoustic guitar solo with a soft, dreamy, and romantic atmosphere."
          }
        },
        {
          "wav": "audio/music/music_09.wav",
          "fields": {
            "caption": "Energetic instrumental rock piece with driving electric guitar and steady drums.",
            "music": "Instrumental rock arrangement with distorted guitar textures and syncopated rhythms",
            "env": "Studio-like recording with flat acoustic response and low background noise"
          }
        },
        {
          "wav": "audio/music/music_10.wav",
          "fields": {
            "caption": "Upbeat ukulele instrumental with cheerful mood and muffled audio quality.",
            "music": "Ukulele-driven composition with brisk tempo and major tonality, employing extended techniques for textural variation.",
            "env": "Studio-like isolation with digital compression artifacts affecting high frequencies."
          }
        }
      ]
    },
    {
      "id": "mixed",
      "title": "3. Mixed Audio",
      "description": "Understanding of combined speech, music, and sound effects in single audio scenes from MeCAT.",
      "samples": [
        {
          "wav": "audio/mixed/mixed_01.wav",
          "fields": {
            "caption": "Upbeat instrumental music with occasional whistling and low audio quality.",
            "sfx": "Intermittent whistling emerges in later segment alongside persistent instrumental playback.",
            "music": "Bright melodic composition with guitar, piano, and rhythmic percussion elements, maintaining a consistently upbeat character.",
            "env": "Low-fidelity recording with compressed dynamics and limited frequency response."
          }
        },
        {
          "wav": "audio/mixed/mixed_02.wav",
          "fields": {
            "caption": "Live piano and guitar performance with audience applause and background interference.",
            "sfx": "Distinct applause segments with persistent low-frequency interference.",
            "music": "Live ensemble performance with alternating piano and guitar elements, moderate tempo, sustained musical introduction.",
            "env": "Live venue recording with echoic acoustics and competing background noise."
          }
        },
        {
          "wav": "audio/mixed/mixed_03.wav",
          "fields": {
            "caption": "Male voice describing a vehicle's condition with engine idling in background.",
            "asr": "The top is in excellent shape. It does have a gray interior.",
            "speech": "Technical automotive assessment with enthusiastic tone.",
            "sfx": "Persistent engine idling with speech foreground.",
            "env": "Indoor/outdoor hybrid space with significant engine interference."
          }
        },
        {
          "wav": "audio/mixed/mixed_04.wav",
          "fields": {
            "caption": "A woman delivers an intense speech about school violence, concluding with brief applause.",
            "asr": "be a mass shooter roaming the hallways of your school. And in our America, that should never have to happen. Conversations take place.",
            "speech": "Serious monologue about school violence prevention measures.",
            "sfx": "Speech punctuated by conclusive audience reaction sounds.",
            "env": "Indoor acoustics with moderate reverberation changes."
          }
        },
        {
          "wav": "audio/mixed/mixed_05.wav",
          "fields": {
            "caption": "Female speaker discussing legal practice with instrumental background music.",
            "asr": "Get it right? If you don't have any clients, you don't have a law practice. And that's why business development really is the most important skill that a private practice lawyer can teach you.",
            "speech": "Professional female voice explaining client acquisition strategies for lawyers.",
            "music": "Sustained electronic instrumentation with guitar-like qualities accompanies speech.",
            "env": "Studio-quality recording with faint electrical interference."
          }
        },
        {
          "wav": "audio/mixed/mixed_06.wav",
          "fields": {
            "caption": "Live racing announcement with energetic electronic music and distant engine noise.",
            "asr": "Friday, September 4th, it's Fast 14 Super Modified Time Trials, with the return of the Race of Champions Modified 100. Saturday, September 5th, it's the Bud Light.",
            "speech": "Male speaker rapidly announces racing event details with enthusiastic delivery.",
            "sfx": "Brief vehicle engine noise occurs mid-segment amidst continuous speech and music.",
            "music": "Fast electronic music with driving bassline and synthetic percussion elements.",
            "env": "Indoor PA system recording with compressed audio quality and background interference."
          }
        },
        {
          "wav": "audio/mixed/mixed_07.wav",
          "fields": {
            "caption": "Male narration with piano music and brief typing sounds in low-quality recording",
            "asr": "To the dream characters, this is a frightening proposition because the dream characters don't really know this.",
            "speech": "Calm English monologue about dream consciousness with US accent",
            "sfx": "Brief early-stage typing sounds, sustained vocal presence",
            "music": "Slow-tempo piano in minor key with melancholic undertones",
            "env": "Poor-quality recording with background interference and limited frequency clarity"
          }
        },
        {
          "wav": "audio/mixed/mixed_08.wav",
          "fields": {
            "caption": "Urgent male commands over intense electronic music with gunfire effects.",
            "asr": "Cover me, everybody! Let's go!",
            "speech": "Two urgent command phrases delivered with emotional shift from excitement to anger.",
            "sfx": "Rapid automatic weapon sound effects interspersed with music.",
            "music": "Dark electronic composition with synth/guitar layers and epic cinematic qualities.",
            "env": "Studio-mixed audio with compressed dynamic range and artificial reverb."
          }
        },
        {
          "wav": "audio/mixed/mixed_09.wav",
          "fields": {
            "caption": "A deep voice narrates over a tense orchestral buildup and heavy cinematic bass drops.",
            "asr": "In a world where nothing is as it seems, one man must find the truth.",
            "speech": "deep cinematic male voice",
            "sfx": "heavy bass drops and impacts",
            "music": "tense orchestral buildup"
          }
        },
        {
          "wav": "audio/mixed/mixed_10.wav",
          "fields": {
            "caption": "A wizard chanting an ancient spell accompanied by magical sparkling sounds and an epic choral music buildup.",
            "asr": "Let the light banish the darkness from this realm!",
            "speech": "deep echoing male voice",
            "sfx": "magical ethereal sparkles",
            "music": "epic cinematic choir buildup",
            "env": "deep cave reverberation"
          }
        },
        {
          "wav": "audio/mixed/mixed_11.wav",
          "fields": {
            "caption": "A comedian delivering a punchline followed by uproarious crowd laughter and an upbeat jazz band hit.",
            "asr": "And that is why I never buy cheap luggage anymore!",
            "speech": "expressive comedic male voice",
            "sfx": "uproarious crowd laughter",
            "music": "sudden upbeat jazz band sting",
            "env": "intimate comedy club"
          }
        },
        {
          "wav": "audio/mixed/mixed_12.wav",
          "fields": {
            "caption": "A calm narrator speaking over sweeping orchestral strings, with tropical birds chirping in the background.",
            "asr": "At dawn, the canopy comes alive with a symphony of sound.",
            "speech": "calm distinguished male British voice",
            "sfx": "tropical birds chirping",
            "music": "sweeping grand orchestral strings",
            "env": "lush jungle ambience"
          }
        }
      ]
    },
    {
      "id": "multilingual",
      "title": "4. Multilingual Speech",
      "description": "Speech recognition across nine languages: English, Chinese, Spanish, Portuguese, Russian, French, Japanese, Korean, and German.",
      "samples": [
        {
          "wav": "audio/multilingual/english/english_01.wav",
          "fields": {
            "caption": "Natural human speech",
            "asr": "Whoever saves one life, saves the world entire.",
            "_lang": "English"
          }
        },
        {
          "wav": "audio/multilingual/english/english_02.wav",
          "fields": {
            "caption": "Natural human speech",
            "asr": "There is no development physically or intellectually without effort, and effort means work",
            "_lang": "English"
          }
        },
        {
          "wav": "audio/multilingual/english/english_03.wav",
          "fields": {
            "caption": "Natural human speech",
            "asr": "You can overcome anything, if and only if you love something enough",
            "_lang": "English"
          }
        },
        {
          "wav": "audio/multilingual/english/english_04.wav",
          "fields": {
            "caption": "Natural human speech",
            "asr": "However, no transgender surgeries took place in the federal prison system while Trump was president.",
            "_lang": "English"
          }
        },
        {
          "wav": "audio/multilingual/english/english_05.wav",
          "fields": {
            "caption": "Natural human speech",
            "asr": "The Harris campaign has said this “is not what she is proposing or running on” in the 2024 election.",
            "_lang": "English"
          }
        },
        {
          "wav": "audio/multilingual/english/english_06.wav",
          "fields": {
            "caption": "Natural human speech",
            "asr": "She went further than she has gone before in trying to place some distance between herself and her boss.",
            "_lang": "English"
          }
        },
        {
          "wav": "audio/multilingual/english/english_07.wav",
          "fields": {
            "caption": "Natural human speech",
            "asr": "Everyone's heart is a piece of sea, shining bottomless blue.",
            "_lang": "English"
          }
        },
        {
          "wav": "audio/multilingual/english/english_08.wav",
          "fields": {
            "caption": "Natural human speech",
            "asr": "Today, at the edge of our hope, at the end of our time, we have chosen not only to believe in ourselves, but in each other.",
            "_lang": "English"
          }
        },
        {
          "wav": "audio/multilingual/english/english_09.wav",
          "fields": {
            "caption": "Natural human speech",
            "asr": "Everything that needs to be said has already been said. But since no one was listening, everything must be said again.",
            "_lang": "English"
          }
        },
        {
          "wav": "audio/multilingual/english/english_10.wav",
          "fields": {
            "caption": "Natural human speech",
            "asr": "I always like walking in the rain, So no one can see me crying.",
            "_lang": "English"
          }
        },
        {
          "wav": "audio/multilingual/chinese/chinese_01.wav",
          "fields": {
            "caption": "Natural human speech",
            "asr": "我只想和你一起，看遍这世界的美好。",
            "_lang": "Chinese"
          }
        },
        {
          "wav": "audio/multilingual/chinese/chinese_02.wav",
          "fields": {
            "caption": "Natural human speech",
            "asr": "我只唱给你听，因为只有你，我才会唱出最动听的旋律。",
            "_lang": "Chinese"
          }
        },
        {
          "wav": "audio/multilingual/chinese/chinese_03.wav",
          "fields": {
            "caption": "Natural human speech",
            "asr": "我不会责备鼓起勇气正面向我发起挑战的人，但拥有将拔出的剑，重新还鞘勇气的人，也是非常稀少的。",
            "_lang": "Chinese"
          }
        },
        {
          "wav": "audio/multilingual/chinese/chinese_04.wav",
          "fields": {
            "caption": "Natural human speech",
            "asr": "漫画和现实的世界是不可能相通的。",
            "_lang": "Chinese"
          }
        },
        {
          "wav": "audio/multilingual/chinese/chinese_05.wav",
          "fields": {
            "caption": "Natural human speech",
            "asr": "我希望你不要放弃希望，这个世界上还是有温暖的。你不能为别人而活着，要为自己而活着啊！",
            "_lang": "Chinese"
          }
        },
        {
          "wav": "audio/multilingual/chinese/chinese_06.wav",
          "fields": {
            "caption": "Natural human speech",
            "asr": "真正的爱情是无法用物质来衡量的，它是一种纯粹的心灵契合。",
            "_lang": "Chinese"
          }
        },
        {
          "wav": "audio/multilingual/chinese/chinese_07.wav",
          "fields": {
            "caption": "Natural human speech",
            "asr": "我不怕跌倒，只怕不敢站起来。不管面对多大的困难，都要坚忍不拔、勇往直前。",
            "_lang": "Chinese"
          }
        },
        {
          "wav": "audio/multilingual/chinese/chinese_08.wav",
          "fields": {
            "caption": "Natural human speech",
            "asr": "最开心的人生是，每一刻都像魔镜一样向世界呈现最坦然真实的一面。",
            "_lang": "Chinese"
          }
        },
        {
          "wav": "audio/multilingual/chinese/chinese_09.wav",
          "fields": {
            "caption": "Natural human speech",
            "asr": "敢于空想，勇于空想，这个世界永远属于追梦的人。",
            "_lang": "Chinese"
          }
        },
        {
          "wav": "audio/multilingual/chinese/chinese_10.wav",
          "fields": {
            "caption": "Natural human speech",
            "asr": "生命不能只看到外在有用的东西，也要学会汲取很多无用的东西，无用为大用。",
            "_lang": "Chinese"
          }
        },
        {
          "wav": "audio/multilingual/spanish/spanish_01.wav",
          "fields": {
            "caption": "Natural human speech in Spanish",
            "asr": "Nada de móviles. Mente abierta. Sin desconfianza. Sin miedo. O los espíritus pueden molestarse.",
            "_lang": "Spanish"
          }
        },
        {
          "wav": "audio/multilingual/spanish/spanish_02.wav",
          "fields": {
            "caption": "Natural human speech in Spanish",
            "asr": "¿Tú crees que es buena idea, presentarse así después de seis meses?",
            "_lang": "Spanish"
          }
        },
        {
          "wav": "audio/multilingual/spanish/spanish_03.wav",
          "fields": {
            "caption": "Natural human speech in Spanish",
            "asr": "Cariño, si tú estuvieses vivo, jamás me habría fijado en ti.",
            "_lang": "Spanish"
          }
        },
        {
          "wav": "audio/multilingual/spanish/spanish_04.wav",
          "fields": {
            "caption": "Natural human speech in Spanish",
            "asr": "El Gran Hotel es ya el primer hotel de lujo con luz eléctrica de nuestra patria.",
            "_lang": "Spanish"
          }
        },
        {
          "wav": "audio/multilingual/spanish/spanish_05.wav",
          "fields": {
            "caption": "Natural human speech in Spanish",
            "asr": "Las labores de búsqueda de las víctimas se centran ahora en las zonas subterráneas.",
            "_lang": "Spanish"
          }
        },
        {
          "wav": "audio/multilingual/spanish/spanish_06.wav",
          "fields": {
            "caption": "Natural human speech in Spanish",
            "asr": "Hasta el 28 de octubre se habían notificado 4.544 casos y 12 muertes relacionadas con ese padecimiento.",
            "_lang": "Spanish"
          }
        },
        {
          "wav": "audio/multilingual/spanish/spanish_07.wav",
          "fields": {
            "caption": "Natural human speech in Spanish",
            "asr": "¿Y quiénes son estos electores? Son ciudadanos elegidos por los partidos políticos.",
            "_lang": "Spanish"
          }
        },
        {
          "wav": "audio/multilingual/spanish/spanish_08.wav",
          "fields": {
            "caption": "Natural human speech in Spanish",
            "asr": "Una hora más tarde, en el centro del municipio de Jerecuaro, ocurrió otro ataque similar.",
            "_lang": "Spanish"
          }
        },
        {
          "wav": "audio/multilingual/spanish/spanish_09.wav",
          "fields": {
            "caption": "Natural human speech in Spanish",
            "asr": "Tienes todo el tiempo del mundo, tú no te preocupes, puedes pensar.",
            "_lang": "Spanish"
          }
        },
        {
          "wav": "audio/multilingual/spanish/spanish_10.wav",
          "fields": {
            "caption": "Natural human speech in Spanish",
            "asr": "Pues porque tengo una amiga maravillosa que visitar con su hijo. Ven, acompáñame.",
            "_lang": "Spanish"
          }
        },
        {
          "wav": "audio/multilingual/portuguese/portuguese_01.wav",
          "fields": {
            "caption": "Natural human speech in Portuguese",
            "asr": "Quase 9% dos portugueses até aos 29 anos não estuda nem trabalha.",
            "_lang": "Portuguese"
          }
        },
        {
          "wav": "audio/multilingual/portuguese/portuguese_02.wav",
          "fields": {
            "caption": "Natural human speech in Portuguese",
            "asr": "Na Europa, ficou claro que o crescimento marca passo - mesmo nas sociedades mais fortes.",
            "_lang": "Portuguese"
          }
        },
        {
          "wav": "audio/multilingual/portuguese/portuguese_03.wav",
          "fields": {
            "caption": "Natural human speech in Portuguese",
            "asr": "Minha mãe sempre dizia: a vida é como uma caixa de chocolate. Você nunca sabe o que vai encontrar.",
            "_lang": "Portuguese"
          }
        },
        {
          "wav": "audio/multilingual/portuguese/portuguese_04.wav",
          "fields": {
            "caption": "Natural human speech in Portuguese",
            "asr": "Primeira regra sobre o Clube da Luta — você não fala sobre o Clube da Luta.",
            "_lang": "Portuguese"
          }
        },
        {
          "wav": "audio/multilingual/portuguese/portuguese_05.wav",
          "fields": {
            "caption": "Natural human speech in Portuguese",
            "asr": "Esse é o dia que vocês sempre lembrarão como o dia em que vocês quase pegaram o Capitão Jack Sparrow.",
            "_lang": "Portuguese"
          }
        },
        {
          "wav": "audio/multilingual/portuguese/portuguese_06.wav",
          "fields": {
            "caption": "Natural human speech in Portuguese",
            "asr": "Certo dia, incitou-me a fazer um desenho bem elucidativo, de modo a meter isto na cabeça das crianças do lugar onde vivo.",
            "_lang": "Portuguese"
          }
        },
        {
          "wav": "audio/multilingual/portuguese/portuguese_07.wav",
          "fields": {
            "caption": "Natural human speech in Portuguese",
            "asr": "Hoje roubei todas as rosas dos jardins e cheguei ao pé de ti de mãos vazias.",
            "_lang": "Portuguese"
          }
        },
        {
          "wav": "audio/multilingual/portuguese/portuguese_08.wav",
          "fields": {
            "caption": "Natural human speech in Portuguese",
            "asr": "Eu poderia facilmente perdoar seu orgulho, se ele não tivesse mortificado o meu.",
            "_lang": "Portuguese"
          }
        },
        {
          "wav": "audio/multilingual/portuguese/portuguese_09.wav",
          "fields": {
            "caption": "Natural human speech in Portuguese",
            "asr": "Não posso adiar este abraço que é uma arma de dois gumes, amor e ódio.",
            "_lang": "Portuguese"
          }
        },
        {
          "wav": "audio/multilingual/portuguese/portuguese_10.wav",
          "fields": {
            "caption": "Natural human speech in Portuguese",
            "asr": "Antes de começarmos, gostaria de discutir as condições comerciais. Temos algumas propostas em mente e gostaríamos de ouvir o que a sua empresa tem a oferecer.",
            "_lang": "Portuguese"
          }
        },
        {
          "wav": "audio/multilingual/russian/russian_01.wav",
          "fields": {
            "caption": "Natural human speech in Russian",
            "asr": "Добрый день! Я хотел бы купить билет на концерт.",
            "_lang": "Russian"
          }
        },
        {
          "wav": "audio/multilingual/russian/russian_02.wav",
          "fields": {
            "caption": "Natural human speech in Russian",
            "asr": "Привет! Я новый здесь. Можете ли вы сказать, как мне добраться до метро?",
            "_lang": "Russian"
          }
        },
        {
          "wav": "audio/multilingual/russian/russian_03.wav",
          "fields": {
            "caption": "Natural human speech in Russian",
            "asr": "Пока! Увидимся позже.",
            "_lang": "Russian"
          }
        },
        {
          "wav": "audio/multilingual/russian/russian_04.wav",
          "fields": {
            "caption": "Natural human speech in Russian",
            "asr": "Извините, можете ли вы сказать, сколько сейчас времени?",
            "_lang": "Russian"
          }
        },
        {
          "wav": "audio/multilingual/russian/russian_05.wav",
          "fields": {
            "caption": "Natural human speech in Russian",
            "asr": "Большое спасибо за подарок! Я его очень люблю.",
            "_lang": "Russian"
          }
        },
        {
          "wav": "audio/multilingual/russian/russian_06.wav",
          "fields": {
            "caption": "Natural human speech in Russian",
            "asr": "Пожалуйста, садитесь.",
            "_lang": "Russian"
          }
        },
        {
          "wav": "audio/multilingual/russian/russian_07.wav",
          "fields": {
            "caption": "Natural human speech in Russian",
            "asr": "Я хочу поблагодарить вас за то, что вы мне помогли.",
            "_lang": "Russian"
          }
        },
        {
          "wav": "audio/multilingual/russian/russian_08.wav",
          "fields": {
            "caption": "Natural human speech in Russian",
            "asr": "Сколько стоит эта книга?",
            "_lang": "Russian"
          }
        },
        {
          "wav": "audio/multilingual/russian/russian_09.wav",
          "fields": {
            "caption": "Natural human speech in Russian",
            "asr": "Я беру это. Можете ли вы его упаковать для меня?",
            "_lang": "Russian"
          }
        },
        {
          "wav": "audio/multilingual/russian/russian_10.wav",
          "fields": {
            "caption": "Natural human speech in Russian",
            "asr": "Я хочу купить билет в Санкт-Петербург.",
            "_lang": "Russian"
          }
        },
        {
          "wav": "audio/multilingual/french/french_01.wav",
          "fields": {
            "caption": "Natural human speech in French",
            "asr": "Les américains ont bien insisté là-dessus, il faut être nickel à cheval.",
            "_lang": "French"
          }
        },
        {
          "wav": "audio/multilingual/french/french_02.wav",
          "fields": {
            "caption": "Natural human speech in French",
            "asr": "Osez revendiquer votre talent et sortir de l'ombre d'un boss qui se réserve toute la lumière ou d'un époux qui prend toute la place.",
            "_lang": "French"
          }
        },
        {
          "wav": "audio/multilingual/french/french_03.wav",
          "fields": {
            "caption": "Natural human speech in French",
            "asr": "Alors, dans votre livre, vous expliquez qu'en ces temps de pandémie, il est absolument nécessaire de revisiter le temps : le passé, le présent et le futur.",
            "_lang": "French"
          }
        },
        {
          "wav": "audio/multilingual/french/french_04.wav",
          "fields": {
            "caption": "Natural human speech in French",
            "asr": "Alors vous proposez une forme de kit de survie, en fait, en réinventant le temps. Alors donnez-nous quelques éléments pour comprendre comment on peut réinventer ce temps aujourd'hui.",
            "_lang": "French"
          }
        },
        {
          "wav": "audio/multilingual/french/french_05.wav",
          "fields": {
            "caption": "Natural human speech in French",
            "asr": "Mais à mon avis, ça veut dire être amoureux ou amoureuse.",
            "_lang": "French"
          }
        },
        {
          "wav": "audio/multilingual/french/french_06.wav",
          "fields": {
            "caption": "Natural human speech in French",
            "asr": "Nous sommes je crois jeudi matin et si vous ne vous en souvenez pas c'est peut-être parce que vous devriez travailler moins.",
            "_lang": "French"
          }
        },
        {
          "wav": "audio/multilingual/french/french_07.wav",
          "fields": {
            "caption": "Natural human speech in French",
            "asr": "Eh bien alors, j'ai regardé votre CV et c'est vrai que vous êtes un candidat intéressant.",
            "_lang": "French"
          }
        },
        {
          "wav": "audio/multilingual/french/french_08.wav",
          "fields": {
            "caption": "Natural human speech in French",
            "asr": "Je suis allée à Bordeaux pour voir mes parents et ma soeur.",
            "_lang": "French"
          }
        },
        {
          "wav": "audio/multilingual/french/french_09.wav",
          "fields": {
            "caption": "Natural human speech in French",
            "asr": "\"Bonjour c'est Cyprien, aujourd'hui je vais faire une vidéo sur la SNCF sans évoquer le retard des trains.\"",
            "_lang": "French"
          }
        },
        {
          "wav": "audio/multilingual/french/french_10.wav",
          "fields": {
            "caption": "Natural human speech in French",
            "asr": "On peut donner bien des choses à ceux que l'on aime. Des paroles, un repos, du plaisir.",
            "_lang": "French"
          }
        },
        {
          "wav": "audio/multilingual/japanese/japanese_01.wav",
          "fields": {
            "caption": "Natural human speech in Japanese",
            "asr": "そうやっておくと、また自分の中での揺るぎないものがより強くなったり、そういうふうに対応しているのかなと思います。",
            "_lang": "Japanese"
          }
        },
        {
          "wav": "audio/multilingual/japanese/japanese_02.wav",
          "fields": {
            "caption": "Natural human speech in Japanese",
            "asr": "大丈夫。その結果は間もなく過去になって僕たちはその過去を書き換えることが可能である。失敗ではその瞬間に止まってしまうから失敗なのだけで。",
            "_lang": "Japanese"
          }
        },
        {
          "wav": "audio/multilingual/japanese/japanese_03.wav",
          "fields": {
            "caption": "Natural human speech in Japanese",
            "asr": "でも、やっぱりこういうコンテンツ制作は続けることが一番大切ですよね。",
            "_lang": "Japanese"
          }
        },
        {
          "wav": "audio/multilingual/japanese/japanese_04.wav",
          "fields": {
            "caption": "Natural human speech in Japanese",
            "asr": "この料理の作り方を教えていただけませんか。",
            "_lang": "Japanese"
          }
        },
        {
          "wav": "audio/multilingual/japanese/japanese_05.wav",
          "fields": {
            "caption": "Natural human speech in Japanese",
            "asr": "週末は実家に帰省する予定なんです。",
            "_lang": "Japanese"
          }
        },
        {
          "wav": "audio/multilingual/japanese/japanese_06.wav",
          "fields": {
            "caption": "Natural human speech in Japanese",
            "asr": "この映画、とても面白かったです。",
            "_lang": "Japanese"
          }
        },
        {
          "wav": "audio/multilingual/japanese/japanese_07.wav",
          "fields": {
            "caption": "Natural human speech in Japanese",
            "asr": "昨日の夜は友達と居酒屋で楽しく飲みながら、将来の夢について語り合いました。",
            "_lang": "Japanese"
          }
        },
        {
          "wav": "audio/multilingual/japanese/japanese_08.wav",
          "fields": {
            "caption": "Natural human speech in Japanese",
            "asr": "傘を持ってきましたか。",
            "_lang": "Japanese"
          }
        },
        {
          "wav": "audio/multilingual/japanese/japanese_09.wav",
          "fields": {
            "caption": "Natural human speech in Japanese",
            "asr": "国内最大規模の太陽光発電所が本日より本格的な運転を開始し、年間発電量は一般家庭約5万世帯分の消費電力に相当します。",
            "_lang": "Japanese"
          }
        },
        {
          "wav": "audio/multilingual/japanese/japanese_10.wav",
          "fields": {
            "caption": "Natural human speech in Japanese",
            "asr": "新型ウイルスのワクチン開発に成功。",
            "_lang": "Japanese"
          }
        },
        {
          "wav": "audio/multilingual/korean/korean_01.wav",
          "fields": {
            "caption": "Natural human speech in Korean",
            "asr": "17세기 네덜란드 황금시대의 대표적인 화가 레브란트 반 레인의 빛과 어둠을 극적으로 배합한 야경이라는 제목으로 더 알려졌다.",
            "_lang": "Korean"
          }
        },
        {
          "wav": "audio/multilingual/korean/korean_02.wav",
          "fields": {
            "caption": "Natural human speech in Korean",
            "asr": "그 기준은 도대체 어디에서 왔을까요?오늘은 제가 어린 학생이었을 때로 돌아가서 이야기를 들려 드리려고 해요.",
            "_lang": "Korean"
          }
        },
        {
          "wav": "audio/multilingual/korean/korean_03.wav",
          "fields": {
            "caption": "Natural human speech in Korean",
            "asr": "저출산고령위원회의 조사 결과를 보면, 미혼 남녀 중 결혼 의향이 있다고 밝힌 이들은 지난 3월 61%에서 9월 65.4%로 늘었습니다.",
            "_lang": "Korean"
          }
        },
        {
          "wav": "audio/multilingual/korean/korean_04.wav",
          "fields": {
            "caption": "Natural human speech in Korean",
            "asr": "개그맨 이진호 씨가 오늘 자신의 불법 도박 시설을 고백하며 갑자기 사과한 가운데 이 씨에게 돈을 빌려준 것으로 알려졌다,",
            "_lang": "Korean"
          }
        },
        {
          "wav": "audio/multilingual/korean/korean_05.wav",
          "fields": {
            "caption": "Natural human speech in Korean",
            "asr": "BTS 멤버 지민의 소속사 빅히트 뮤직은 언론에 보도된 것처럼 지민에게 금전 피해가 발생한 것은 사실이다.",
            "_lang": "Korean"
          }
        },
        {
          "wav": "audio/multilingual/korean/korean_06.wav",
          "fields": {
            "caption": "Natural human speech in Korean",
            "asr": "비행기를 타고 제주도에 도착했을 때, 첫 눈에 반했습니다. 푸른 바다와 하얀 모래가 어우러진 해변은 정말 환상적이었습니다.",
            "_lang": "Korean"
          }
        },
        {
          "wav": "audio/multilingual/korean/korean_07.wav",
          "fields": {
            "caption": "Natural human speech in Korean",
            "asr": "요즘 너무 바빠. 회사에서 이번 프로젝트 때문에 야근도 자주 해.",
            "_lang": "Korean"
          }
        },
        {
          "wav": "audio/multilingual/korean/korean_08.wav",
          "fields": {
            "caption": "Natural human speech in Korean",
            "asr": "그래? 너무 힘들겠다. 프로젝트가 언제까지?",
            "_lang": "Korean"
          }
        },
        {
          "wav": "audio/multilingual/korean/korean_09.wav",
          "fields": {
            "caption": "Natural human speech in Korean",
            "asr": "이번 달 말까지. 그래도 다 끝나면 휴가를 갈 계획이야.",
            "_lang": "Korean"
          }
        },
        {
          "wav": "audio/multilingual/korean/korean_10.wav",
          "fields": {
            "caption": "Natural human speech in Korean",
            "asr": "도시의 번잡함에서 벗어나서 차분히 쉬고 싶은 마음도 있어서.",
            "_lang": "Korean"
          }
        },
        {
          "wav": "audio/multilingual/german/german_01.wav",
          "fields": {
            "caption": "Natural human speech in German",
            "asr": "Guten Morgen! Wie geht es Ihnen heute?",
            "_lang": "German"
          }
        },
        {
          "wav": "audio/multilingual/german/german_02.wav",
          "fields": {
            "caption": "Natural human speech in German",
            "asr": "Guten Tag! Ich hätte gerne eine Tasse Kaffee, bitte.",
            "_lang": "German"
          }
        },
        {
          "wav": "audio/multilingual/german/german_03.wav",
          "fields": {
            "caption": "Natural human speech in German",
            "asr": "Guten Abend! Möchten Sie mit uns ins Kino gehen?",
            "_lang": "German"
          }
        },
        {
          "wav": "audio/multilingual/german/german_04.wav",
          "fields": {
            "caption": "Natural human speech in German",
            "asr": "Hallo! Ich bin neu hier. Können Sie mir sagen, wie ich zum Bahnhof komme?",
            "_lang": "German"
          }
        },
        {
          "wav": "audio/multilingual/german/german_05.wav",
          "fields": {
            "caption": "Natural human speech in German",
            "asr": "Tschüss! Ich sehe dich später.",
            "_lang": "German"
          }
        },
        {
          "wav": "audio/multilingual/german/german_06.wav",
          "fields": {
            "caption": "Natural human speech in German",
            "asr": "Entschuldigen Sie, können Sie mir bitte sagen, wie spät es ist?",
            "_lang": "German"
          }
        },
        {
          "wav": "audio/multilingual/german/german_07.wav",
          "fields": {
            "caption": "Natural human speech in German",
            "asr": "Bitte schön, nehmen Sie Platz.",
            "_lang": "German"
          }
        },
        {
          "wav": "audio/multilingual/german/german_08.wav",
          "fields": {
            "caption": "Natural human speech in German",
            "asr": "Ich möchte mich bei Ihnen bedanken, dass Sie mir geholfen haben.",
            "_lang": "German"
          }
        },
        {
          "wav": "audio/multilingual/german/german_09.wav",
          "fields": {
            "caption": "Natural human speech in German",
            "asr": "Wie viel kostet dieses Buch?",
            "_lang": "German"
          }
        },
        {
          "wav": "audio/multilingual/german/german_10.wav",
          "fields": {
            "caption": "Natural human speech in German",
            "asr": "Können Sie mir einen Rabatt geben?",
            "_lang": "German"
          }
        }
      ]
    },
    {
      "id": "emotion",
      "title": "5. Emotional Speech",
      "description": "Emotion recognition and transcription of angry, happy, and sad speech in English and Chinese.",
      "samples": [
        {
          "wav": "audio/emotion/angry/angry_en_01.wav",
          "fields": {
            "caption": "An angry person expressing intense frustration and rage in their speech",
            "asr": "Do you remember the price we paid? Do you remember the dreams and promises we once had?",
            "speech": "Aggressive harsh voice with raised volume, sharp tone, and fast intense pace",
            "_emotion": "Angry",
            "_lang": "(EN)"
          }
        },
        {
          "wav": "audio/emotion/angry/angry_en_02.wav",
          "fields": {
            "caption": "An angry person expressing intense frustration and rage in their speech",
            "asr": "Can't you ever think about anyone but yourself? Everything you do, you only care about your own interests!",
            "speech": "Aggressive harsh voice with raised volume, sharp tone, and fast intense pace",
            "_emotion": "Angry",
            "_lang": "(EN)"
          }
        },
        {
          "wav": "audio/emotion/angry/angry_en_03.wav",
          "fields": {
            "caption": "An angry person expressing intense frustration and rage in their speech",
            "asr": "Always resorting to underhanded tactics and cheap tricks, it's just so unethical!",
            "speech": "Aggressive harsh voice with raised volume, sharp tone, and fast intense pace",
            "_emotion": "Angry",
            "_lang": "(EN)"
          }
        },
        {
          "wav": "audio/emotion/angry/angry_zh_01.wav",
          "fields": {
            "caption": "An angry person expressing intense frustration and rage in their speech",
            "asr": "你还记得我们付出了代价吗？你还记得我们曾经的梦想跟誓言了吗？",
            "speech": "Aggressive harsh voice with raised volume, sharp tone, and fast intense pace",
            "_emotion": "Angry",
            "_lang": "(ZH)"
          }
        },
        {
          "wav": "audio/emotion/angry/angry_zh_02.wav",
          "fields": {
            "caption": "An angry person expressing intense frustration and rage in their speech",
            "asr": "你就不能为别人考虑一下吗？你做的每一件事，除了自己，谁也不管！",
            "speech": "Aggressive harsh voice with raised volume, sharp tone, and fast intense pace",
            "_emotion": "Angry",
            "_lang": "(ZH)"
          }
        },
        {
          "wav": "audio/emotion/angry/angry_zh_03.wav",
          "fields": {
            "caption": "An angry person expressing intense frustration and rage in their speech",
            "asr": "你就这么认为自己对吗？每次都是你说了算，别人都不算！",
            "speech": "Aggressive harsh voice with raised volume, sharp tone, and fast intense pace",
            "_emotion": "Angry",
            "_lang": "(ZH)"
          }
        },
        {
          "wav": "audio/emotion/happy/happy_en_01.wav",
          "fields": {
            "caption": "A cheerful person speaking with joy, excitement, and warm energy",
            "asr": "Finally, I get to meet up with an old friend! Just thinking about chatting together makes me so happy.",
            "speech": "Bright energetic voice with warm smile, light laughter, and upbeat rhythm",
            "_emotion": "Happy",
            "_lang": "(EN)"
          }
        },
        {
          "wav": "audio/emotion/happy/happy_en_02.wav",
          "fields": {
            "caption": "A cheerful person speaking with joy, excitement, and warm energy",
            "asr": "I was chatting with an old classmate just now, reminiscing about the silly things we did as kids. We laughed so hard, tears almost came out. I really miss those days!",
            "speech": "Bright energetic voice with warm smile, light laughter, and upbeat rhythm",
            "_emotion": "Happy",
            "_lang": "(EN)"
          }
        },
        {
          "wav": "audio/emotion/happy/happy_en_03.wav",
          "fields": {
            "caption": "A cheerful person speaking with joy, excitement, and warm energy",
            "asr": "Happy 14th birthday! I hope your life is always filled with sunshine and laughter!",
            "speech": "Bright energetic voice with warm smile, light laughter, and upbeat rhythm",
            "_emotion": "Happy",
            "_lang": "(EN)"
          }
        },
        {
          "wav": "audio/emotion/happy/happy_zh_01.wav",
          "fields": {
            "caption": "A cheerful person speaking with joy, excitement, and warm energy",
            "asr": "我一直期待的演唱会终于开始了，看着偶像在舞台上跳跃，我的心都要跳出来了！",
            "speech": "Bright energetic voice with warm smile, light laughter, and upbeat rhythm",
            "_emotion": "Happy",
            "_lang": "(ZH)"
          }
        },
        {
          "wav": "audio/emotion/happy/happy_zh_02.wav",
          "fields": {
            "caption": "A cheerful person speaking with joy, excitement, and warm energy",
            "asr": "终于可以和好久不见的朋友聚会了，一想到能一起聊天就觉得特别开心。",
            "speech": "Bright energetic voice with warm smile, light laughter, and upbeat rhythm",
            "_emotion": "Happy",
            "_lang": "(ZH)"
          }
        },
        {
          "wav": "audio/emotion/happy/happy_zh_03.wav",
          "fields": {
            "caption": "A cheerful person speaking with joy, excitement, and warm energy",
            "asr": "刚才和老同学聊天，聊到我们小时候一起做的那些傻事，笑得眼泪都快出来了，真是好怀念啊。",
            "speech": "Bright energetic voice with warm smile, light laughter, and upbeat rhythm",
            "_emotion": "Happy",
            "_lang": "(ZH)"
          }
        },
        {
          "wav": "audio/emotion/sad/sad_en_01.wav",
          "fields": {
            "caption": "A sorrowful person speaking with deep sadness and heavy melancholy",
            "asr": "Math is so hard. No matter how hard I try to think, it feels like I still can’t solve these problems. What should I do?",
            "speech": "Soft low trembling voice with slow heavy pace and sighing melancholic tone",
            "_emotion": "Sad",
            "_lang": "(EN)"
          }
        },
        {
          "wav": "audio/emotion/sad/sad_en_02.wav",
          "fields": {
            "caption": "A sorrowful person speaking with deep sadness and heavy melancholy",
            "asr": "The things are still there, but the people are gone. I want to speak, but tears come first.",
            "speech": "Soft low trembling voice with slow heavy pace and sighing melancholic tone",
            "_emotion": "Sad",
            "_lang": "(EN)"
          }
        },
        {
          "wav": "audio/emotion/sad/sad_en_03.wav",
          "fields": {
            "caption": "A sorrowful person speaking with deep sadness and heavy melancholy",
            "asr": "The ones who once promised to never be apart have already scattered to the ends of the earth.",
            "speech": "Soft low trembling voice with slow heavy pace and sighing melancholic tone",
            "_emotion": "Sad",
            "_lang": "(EN)"
          }
        },
        {
          "wav": "audio/emotion/sad/sad_zh_01.wav",
          "fields": {
            "caption": "A sorrowful person speaking with deep sadness and heavy melancholy",
            "asr": "我觉得自己好像在黑暗中迷失了，再也找不到出口了。",
            "speech": "Soft low trembling voice with slow heavy pace and sighing melancholic tone",
            "_emotion": "Sad",
            "_lang": "(ZH)"
          }
        },
        {
          "wav": "audio/emotion/sad/sad_zh_02.wav",
          "fields": {
            "caption": "A sorrowful person speaking with deep sadness and heavy melancholy",
            "asr": "每次闭上眼睛，脑海里全是那些让人痛心的回忆，我忍不住流泪。",
            "speech": "Soft low trembling voice with slow heavy pace and sighing melancholic tone",
            "_emotion": "Sad",
            "_lang": "(ZH)"
          }
        },
        {
          "wav": "audio/emotion/sad/sad_zh_03.wav",
          "fields": {
            "caption": "A sorrowful person speaking with deep sadness and heavy melancholy",
            "asr": "那些以前说着永不分离的人，早已经散落在天涯了。",
            "speech": "Soft low trembling voice with slow heavy pace and sighing melancholic tone",
            "_emotion": "Sad",
            "_lang": "(ZH)"
          }
        }
      ]
    },
    {
      "id": "hard",
      "title": "6. Hard Pronunciation Speech",
      "description": "Speech recognition on tongue twisters and challenging long-form texts in English and Chinese.",
      "samples": [
        {
          "wav": "audio/hard/en/hard_en_01.wav",
          "fields": {
            "caption": "Natural human speech",
            "_lang": "(EN)",
            "asr": "While she was initially hesitant about the idea of moving to a new city, largely due to the fact that she had never lived anywhere outside of her hometown and was concerned about the uncertainty that came with such a big change, she eventually decided that the opportunity to advance her career and experience new things outweighed her fears and doubts."
          }
        },
        {
          "wav": "audio/hard/en/hard_en_02.wav",
          "fields": {
            "caption": "Natural human speech",
            "_lang": "(EN)",
            "asr": "Despite having had little sleep the night before, which left him feeling groggy and distracted, John, who is usually very meticulous about his work, managed to complete the project on time, even though he had to stay late at the office and tackle a series of unexpected problems that arose just hours before the deadline."
          }
        },
        {
          "wav": "audio/hard/en/hard_en_03.wav",
          "fields": {
            "caption": "Natural human speech",
            "_lang": "(EN)",
            "asr": "Although the weather had been forecasted to be clear and sunny for the entire week, which was a relief after several days of heavy rain, the sudden thunderstorm that hit in the late afternoon, catching everyone off guard, caused a delay in the outdoor event, leaving the organizers scrambling to find a suitable indoor venue, where the guests could stay comfortable while the storm raged outside."
          }
        },
        {
          "wav": "audio/hard/en/hard_en_04.wav",
          "fields": {
            "caption": "Natural human speech",
            "_lang": "(EN)",
            "asr": "The novel, which was praised by critics for its compelling narrative and rich character development, follows the journey of a young woman, whose life takes an unexpected turn when she discovers a family secret that not only challenges her beliefs but also forces her to reconsider her relationship with her closest friends, who, unbeknownst to her, had been hiding pieces of the truth for years."
          }
        },
        {
          "wav": "audio/hard/en/hard_en_05.wav",
          "fields": {
            "caption": "Natural human speech",
            "_lang": "(EN)",
            "asr": "The quantum entanglement observed in the Bell test experiments, wherein non-local correlations are established between entangled particles, presents a significant challenge to classical notions of locality and causality, prompting further investigations into the fundamental nature of spacetime and the implications for quantum gravity theories."
          }
        },
        {
          "wav": "audio/hard/en/hard_en_06.wav",
          "fields": {
            "caption": "Natural human speech",
            "_lang": "(EN)",
            "asr": "In the context of endogenous growth theory, the interaction between human capital accumulation and technological innovation underscores the importance of non-linear dynamics in macroeconomic models, suggesting that small fluctuations in R&D investment can trigger disproportionately large shifts in long-term productivity growth trajectories."
          }
        },
        {
          "wav": "audio/hard/en/hard_en_07.wav",
          "fields": {
            "caption": "Natural human speech",
            "_lang": "(EN)",
            "asr": "How much wood would a woodchuck chuck, if a woodchuck could chuck wood? He would chuck as much wood as a woodchuck would if a woodchuck could chuck wood."
          }
        },
        {
          "wav": "audio/hard/en/hard_en_08.wav",
          "fields": {
            "caption": "Natural human speech",
            "_lang": "(EN)",
            "asr": "The discovery of gravitational waves from binary black hole mergers, as predicted by general relativity, has opened a new observational window into the universe, enabling astrophysicists to probe the dynamics of compact objects and explore previously inaccessible regions of spacetime, thus providing empirical validation for the existence of black holes and their associated singularities."
          }
        },
        {
          "wav": "audio/hard/en/hard_en_09.wav",
          "fields": {
            "caption": "Natural human speech",
            "_lang": "(EN)",
            "asr": "Betty bought a bit of butter, but the butter was a bit bitter. So Betty bought a better bit of butter, and it was better than the bitter butter."
          }
        },
        {
          "wav": "audio/hard/en/hard_en_10.wav",
          "fields": {
            "caption": "Natural human speech",
            "_lang": "(EN)",
            "asr": "How much pot, could a pot roast roast, if a pot roast could roast pot? A pot roast could roast as much pot as a pot roast could roast if a pot roast could roast pot."
          }
        },
        {
          "wav": "audio/hard/zh/hard_zh_01.wav",
          "fields": {
            "caption": "Natural human speech",
            "_lang": "(ZH)",
            "asr": "板凳宽，扁担长，板凳比扁担宽，扁担比板凳长，扁担要绑在板凳上，板凳不让扁担绑在板凳上，扁担偏要板凳让扁担绑在板凳上。"
          }
        },
        {
          "wav": "audio/hard/zh/hard_zh_02.wav",
          "fields": {
            "caption": "Natural human speech",
            "_lang": "(ZH)",
            "asr": "吃葡萄不吐葡萄皮儿，不吃葡萄倒吐葡萄皮儿。"
          }
        },
        {
          "wav": "audio/hard/zh/hard_zh_03.wav",
          "fields": {
            "caption": "Natural human speech",
            "_lang": "(ZH)",
            "asr": "假如朋友有空的话，他打算这个假期和朋友去旅行，而不是假装忙碌。"
          }
        },
        {
          "wav": "audio/hard/zh/hard_zh_04.wav",
          "fields": {
            "caption": "Natural human speech",
            "_lang": "(ZH)",
            "asr": "明天我们要参加一个关于重力的重要会议，希望能重申一些观点。"
          }
        },
        {
          "wav": "audio/hard/zh/hard_zh_05.wav",
          "fields": {
            "caption": "Natural human speech",
            "_lang": "(ZH)",
            "asr": "老师在明亮的教室里给我们上课，教我们做题，我在揪掉了几根头发之后，突然发现了这道题的解法。"
          }
        },
        {
          "wav": "audio/hard/zh/hard_zh_06.wav",
          "fields": {
            "caption": "Natural human speech",
            "_lang": "(ZH)",
            "asr": "他在院子里种了一些花，这些花的种子是他精心挑选的。"
          }
        },
        {
          "wav": "audio/hard/zh/hard_zh_07.wav",
          "fields": {
            "caption": "Natural human speech",
            "_lang": "(ZH)",
            "asr": "那条江边的风景非常漂亮，他们决定在江上进行漂流。"
          }
        },
        {
          "wav": "audio/hard/zh/hard_zh_08.wav",
          "fields": {
            "caption": "Natural human speech",
            "_lang": "(ZH)",
            "asr": "他把方向盘一转，车子开始转弯。"
          }
        },
        {
          "wav": "audio/hard/zh/hard_zh_09.wav",
          "fields": {
            "caption": "Natural human speech",
            "_lang": "(ZH)",
            "asr": "如果天气好——当然，这是在不下雨的情况下——我们就去野餐吧！"
          }
        },
        {
          "wav": "audio/hard/zh/hard_zh_10.wav",
          "fields": {
            "caption": "Natural human speech",
            "_lang": "(ZH)",
            "asr": "昨天聚会上，他突然提到小时候的那些趣事……我们都忍不住笑了起来……有些细节早已模糊，可那种快乐的感觉……却始终记得……真希望还能有机会一起回到过去……重新经历那些美好时光……"
          }
        }
      ]
    }
  ]
};
