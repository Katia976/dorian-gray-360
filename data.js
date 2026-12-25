window.DORIAN_DATA = {
  "title": "The Picture of Dorian Gray",
  "author": "Oscar Wilde (1890)",
  "level": "CEFR B1 · Ages 16–18",
  "speakers": {
    "narrator": {
      "name": "Narrator",
      "role": "External Narrator",
      "badgeBg": "rgba(201, 164, 92, 0.22)",
      "badgeBorder": "rgba(201, 164, 92, 0.55)",
      "badgeText": "#EBD29B",
      "accent": "#d4ae65",
      "monogram": "N",
      "pitch": 1,
      "rate": 0.94,
      "voicePref": "narrator",
      "bio": "An outside storyteller who guides you through Victorian London and reveals both what characters say aloud and what they hide in their hearts."
    },
    "dorian": {
      "name": "Dorian Gray",
      "role": "The Ageless Protagonist",
      "badgeBg": "rgba(114, 146, 198, 0.24)",
      "badgeBorder": "rgba(146, 178, 228, 0.55)",
      "badgeText": "#BED6FA",
      "accent": "#8db4eb",
      "monogram": "DG",
      "avatarKey": "dorian",
      "pitch": 1.08,
      "rate": 0.96,
      "voicePref": "male_young",
      "bio": "A wealthy, extraordinarily handsome young man whose fateful wish keeps his face forever twenty while his hidden portrait carries his age, cruelty, and sins."
    },
    "basil": {
      "name": "Basil Hallward",
      "role": "The Devoted Painter",
      "badgeBg": "rgba(96, 152, 134, 0.24)",
      "badgeBorder": "rgba(116, 184, 162, 0.55)",
      "badgeText": "#A8DFCC",
      "accent": "#72bda3",
      "monogram": "BH",
      "avatarKey": "basil",
      "pitch": 0.86,
      "rate": 0.91,
      "voicePref": "male_warm",
      "bio": "A sincere, talented Victorian artist who paints Dorian's masterpiece portrait. Basil represents loyalty, conscience, and true artistic devotion."
    },
    "henry": {
      "name": "Lord Henry Wotton",
      "role": "The Cynical Aristocrat",
      "badgeBg": "rgba(186, 118, 84, 0.24)",
      "badgeBorder": "rgba(218, 146, 108, 0.55)",
      "badgeText": "#F2BEA1",
      "accent": "#df9870",
      "monogram": "LH",
      "avatarKey": "henry",
      "pitch": 0.9,
      "rate": 0.89,
      "voicePref": "male_crisp",
      "bio": "Basil's witty, aristocratic friend who believes youth and sensory pleasure matter more than morality. His clever speeches and yellow book deeply corrupt Dorian."
    },
    "sibyl": {
      "name": "Sibyl Vane",
      "role": "The Young Actress",
      "badgeBg": "rgba(196, 108, 128, 0.26)",
      "badgeBorder": "rgba(228, 140, 160, 0.58)",
      "badgeText": "#F7BDCB",
      "accent": "#e88da3",
      "monogram": "SV",
      "pitch": 1.22,
      "rate": 0.95,
      "voicePref": "female",
      "bio": "A poor but gifted seventeen-year-old Shakespearean actress who calls Dorian 'Prince Charming.' Her heartbreaking tragedy triggers the portrait's very first change."
    },
    "james": {
      "name": "James Vane",
      "role": "Sibyl's Protective Brother",
      "badgeBg": "rgba(176, 86, 86, 0.28)",
      "badgeBorder": "rgba(214, 114, 114, 0.6)",
      "badgeText": "#F2A7A7",
      "accent": "#da7474",
      "monogram": "JV",
      "pitch": 0.72,
      "rate": 0.95,
      "voicePref": "male_deep",
      "bio": "A fierce, working-class sailor who loves his sister Sibyl deeply. After her death, he spends eighteen years hunting London for the man she called 'Prince Charming.'"
    }
  },
  "scenes": [
    {
      "id": "scene1",
      "number": 1,
      "title": "Basil's Studio & The Fatal Wish",
      "location": "Basil Hallward's Studio · London, Summer",
      "theme": "Beauty, Influence & Youth",
      "ambience": "garden",
      "initialView": {
        "yaw": 6,
        "pitch": -2,
        "fov": 74
      },
      "summary": "Painter Basil Hallward completes his greatest portrait of young Dorian Gray. Lord Henry Wotton warns Dorian that youth fades quickly, inspiring Dorian's fateful wish.",
      "vocab": {
        "masterpiece": {
          "pos": "noun",
          "def": "An artist's greatest and most impressive work of art.",
          "ex": "Basil believed the portrait of Dorian was his true masterpiece."
        },
        "innocent": {
          "pos": "adjective",
          "def": "Pure, trusting, and not yet harmed by bad experiences.",
          "ex": "When Dorian first entered the studio, he was young and innocent."
        },
        "fade": {
          "pos": "verb",
          "def": "To slowly lose brightness, strength, or youth over time.",
          "ex": "Lord Henry reminded Dorian that beauty will eventually fade."
        },
        "soul": {
          "pos": "noun",
          "def": "The moral and spiritual part of a person, separate from the body.",
          "ex": "Dorian said he would give his soul to stay young forever."
        }
      },
      "characters": [
        {
          "speaker": "basil",
          "yaw": -39,
          "pitch": 19,
          "inScene": true,
          "moment": "Holding his palette beside the finished canvas, Basil fears that Lord Henry's cynical words will harm Dorian's innocent heart.",
          "uvBox": [
            0.39,
            0.56,
            0.055,
            0.2
          ]
        },
        {
          "speaker": "dorian",
          "yaw": 39,
          "pitch": 19,
          "inScene": true,
          "moment": "Gazing up at his radiant portrait for the first time, young Dorian feels sudden panic that his beauty will fade—and makes his fatal wish.",
          "uvBox": [
            0.61,
            0.58,
            0.055,
            0.21
          ]
        },
        {
          "speaker": "henry",
          "yaw": 104,
          "pitch": 7,
          "inScene": true,
          "moment": "Reclining lazily on the velvet chaise lounge, Lord Henry watches Dorian like a fascinating experiment and whispers that youth is everything.",
          "uvBox": [
            0.79,
            0.59,
            0.065,
            0.11
          ]
        }
      ],
      "hotspots": [
        {
          "id": "s1_portrait",
          "yaw": 0,
          "pitch": -4,
          "label": "The Masterpiece Portrait",
          "title": "The Unfinished Beginning",
          "text": "Basil Hallward poured his admiration into this life-size painting. He even refuses to exhibit it in public because he feels he has put too much of his own heart into it."
        },
        {
          "id": "s1_garden",
          "yaw": -86,
          "pitch": 8,
          "label": "The Rose Garden",
          "title": "Sensory Luxury & Temptation",
          "text": "In the sunlit garden outside, Lord Henry first speaks to Dorian about pleasure and fleeting youth. The perfume of roses symbolizes beauty that blooms brightly but soon dies."
        },
        {
          "id": "s1_palette",
          "yaw": -52,
          "pitch": -26,
          "label": "Basil's Oil Paints",
          "title": "Art vs. Real Life",
          "text": "Oil paint can freeze a single moment of youth forever. Unlike a real human face, a painted canvas does not grow wrinkles—unless something supernatural happens."
        }
      ],
      "lines": [
        {
          "speaker": "narrator",
          "yaw": -30,
          "pitch": 2,
          "text": "Welcome to London in the late nineteenth century. Look around this sunlit artist's studio, filled with the rich scent of roses from the garden outside."
        },
        {
          "speaker": "narrator",
          "yaw": 4,
          "pitch": 0,
          "text": "In the center stands a life-size portrait—the greatest masterpiece of a talented painter named Basil Hallward. Beside it stands Dorian Gray, a handsome, wealthy, and innocent young man."
        },
        {
          "speaker": "narrator",
          "yaw": 100,
          "pitch": -6,
          "text": "Reclining on the velvet sofa to the right is Basil's witty friend, Lord Henry Wotton. Basil worries that Lord Henry will have a dangerous influence on Dorian, and he is right."
        },
        {
          "speaker": "henry",
          "yaw": 104,
          "pitch": -8,
          "text": "You have a wonderfully handsome face, Dorian. Enjoy your youth while you have it! Beauty is the greatest gift in the world, and it will fade far sooner than you think."
        },
        {
          "speaker": "narrator",
          "yaw": 22,
          "pitch": 0,
          "text": "Lord Henry's words strike Dorian deeply. For the first time, Dorian looks at his finished painting and feels sudden jealousy toward his own image."
        },
        {
          "speaker": "dorian",
          "yaw": 38,
          "pitch": -2,
          "text": "How sad it is! I shall grow old and ugly, while this picture will remain forever young. If only it were the other way—if the portrait could grow old, and I could stay young forever! I would give my soul for that!"
        },
        {
          "speaker": "basil",
          "yaw": -39,
          "pitch": -2,
          "text": "Please do not speak like that, Dorian! It is only a painting. Lord Henry, look what your cynical ideas are already doing to him."
        },
        {
          "speaker": "narrator",
          "yaw": 0,
          "pitch": 0,
          "text": "Basil tries to destroy the painting to protect his friend, but Dorian stops him and takes the portrait home. Neither of them knows that Dorian's desperate wish has somehow been heard."
        }
      ],
      "quiz": [
        {
          "question": "Why does Dorian feel upset when he sees his finished portrait?",
          "options": [
            "He thinks Basil painted him inaccurately.",
            "He realizes he will grow old while the painted image stays young forever.",
            "He is angry that Basil plans to sell the painting to a museum."
          ],
          "correct": 1,
          "explanation": "Lord Henry's speech makes Dorian afraid of losing his beauty. Seeing the timeless portrait makes him wish the painting could age instead of him."
        },
        {
          "question": "What does the word 'fade' mean in Lord Henry's warning ('Beauty will fade')?",
          "options": [
            "To slowly disappear or lose its strength over time",
            "To become more valuable with age",
            "To stay completely unchanged"
          ],
          "correct": 0,
          "explanation": "'Fade' means to gradually grow weaker, paler, or less bright—just like youth and flowers over time."
        }
      ],
      "lights": [
        [
          0.27,
          0.46,
          0.1
        ],
        [
          0.74,
          0.46,
          0.1
        ]
      ]
    },
    {
      "id": "scene2",
      "number": 2,
      "title": "The Theatre & Sibyl Vane",
      "location": "An East London Theatre · Evening",
      "theme": "Illusion vs. Real Love",
      "ambience": "theatre",
      "initialView": {
        "yaw": -10,
        "pitch": 2,
        "fov": 74
      },
      "summary": "Dorian falls in love with a gifted young actress named Sibyl Vane. When real love ruins her stage performance, Dorian cruelly abandons her.",
      "vocab": {
        "engaged": {
          "pos": "adjective",
          "def": "Formally promised to marry someone.",
          "ex": "Dorian proudly told his friends that he and Sibyl were engaged."
        },
        "pretend": {
          "pos": "verb",
          "def": "To act as if something is true when it is not.",
          "ex": "Once Sibyl felt real love, she could no longer pretend on stage."
        },
        "humiliated": {
          "pos": "adjective",
          "def": "Made to feel deeply embarrassed or ashamed in public.",
          "ex": "Dorian felt humiliated when the audience laughed at Sibyl's acting."
        },
        "cruel": {
          "pos": "adjective",
          "def": "Deliberately causing pain or suffering to someone.",
          "ex": "Dorian's cruel words broke Sibyl's heart."
        }
      },
      "characters": [
        {
          "speaker": "sibyl",
          "yaw": -4,
          "pitch": 10,
          "inScene": true,
          "moment": "Standing in a pale rose Juliet gown under the gaslights, Sibyl looks toward Dorian's box—real love has made stage acting feel hollow to her.",
          "uvBox": [
            0.49,
            0.56,
            0.028,
            0.065
          ]
        },
        {
          "speaker": "dorian",
          "yaw": -68,
          "pitch": 20,
          "inScene": true,
          "moment": "Seated in the gilded balcony box beside Lord Henry and Basil, Dorian leans forward in growing anger and humiliation as Sibyl's acting falters.",
          "uvBox": [
            0.31,
            0.47,
            0.045,
            0.055
          ]
        }
      ],
      "hotspots": [
        {
          "id": "s2_stage",
          "yaw": 14,
          "pitch": -4,
          "label": "The Shakespeare Stage",
          "title": "Romeo and Juliet",
          "text": "Sibyl plays Juliet every night in this shabby theatre. Dorian calls her a genius—not because he knows her real personality, but because he loves watching her play romantic heroines."
        },
        {
          "id": "s2_box",
          "yaw": -94,
          "pitch": 12,
          "label": "The Private Balcony Box",
          "title": "Basil & Lord Henry Watch",
          "text": "Dorian invites Basil and Lord Henry to witness Sibyl's brilliance. When she performs badly, Dorian cares far more about his damaged pride in front of his friends than about Sibyl's feelings."
        },
        {
          "id": "s2_audience",
          "yaw": 98,
          "pitch": -22,
          "label": "The Victorian Crowd",
          "title": "A Different Social World",
          "text": "Sibyl comes from a poor working-class family. Her brother James Vane worries that a wealthy gentleman like Dorian will only break his sister's heart—and he swears to protect her."
        }
      ],
      "lines": [
        {
          "speaker": "narrator",
          "yaw": -4,
          "pitch": 0,
          "text": "A few weeks later, Dorian wanders into this crowded Victorian theatre and falls passionately in love with a seventeen-year-old actress named Sibyl Vane, standing center stage in her rose Juliet gown."
        },
        {
          "speaker": "narrator",
          "yaw": -68,
          "pitch": 10,
          "text": "Sibyl is poor, yet on stage she brings Shakespeare's characters to life with magic. Dorian quickly gets engaged to her and invites Basil and Lord Henry to watch from the left balcony box."
        },
        {
          "speaker": "narrator",
          "yaw": -4,
          "pitch": -2,
          "text": "Dorian expects triumph. Instead, disaster strikes. Sibyl speaks her lines stiffly, with no emotion at all. The audience laughs, and Dorian feels deeply humiliated."
        },
        {
          "speaker": "narrator",
          "yaw": -20,
          "pitch": 0,
          "text": "After the curtain falls, Dorian rushes backstage in anger. Sibyl smiles warmly, thinking he will understand why her acting has changed."
        },
        {
          "speaker": "sibyl",
          "yaw": -4,
          "pitch": -2,
          "text": "Dorian, my Prince Charming! Before I knew you, acting was my only reality. Now that I have felt real love with you, I cannot pretend anymore. The stage feels hollow and fake!"
        },
        {
          "speaker": "dorian",
          "yaw": -68,
          "pitch": 10,
          "text": "You have killed my love! I loved you because you were marvelous on stage—because you gave life to great poetry. Without your art, you are nothing to me. I never want to see you again!"
        },
        {
          "speaker": "sibyl",
          "yaw": -4,
          "pitch": -4,
          "text": "Please, Dorian, do not leave me! You are not being serious, are you? I cannot live without you!"
        },
        {
          "speaker": "narrator",
          "yaw": 0,
          "pitch": 2,
          "text": "Ignoring her tears, Dorian walks out into the London night. For the first time, he has chosen vanity and cruel selfishness over human kindness."
        }
      ],
      "quiz": [
        {
          "question": "Why did Sibyl Vane perform so badly on stage that night?",
          "options": [
            "She was too ill to remember Shakespeare's lines.",
            "Experiencing real love for Dorian made stage acting feel fake to her.",
            "She was nervous because Lord Henry criticized her before the show."
          ],
          "correct": 1,
          "explanation": "Sibyl tells Dorian that before meeting him, theatre was her only world. Real love made pretending on stage feel empty."
        },
        {
          "question": "What does Dorian's rejection of Sibyl reveal about his character?",
          "options": [
            "He truly cared about Sibyl's family and poverty.",
            "He valued art and illusion more than real human feelings.",
            "He wanted to protect Sibyl from the rude audience."
          ],
          "correct": 1,
          "explanation": "Dorian admits he loved Sibyl only for her artistic performances ('Without your art, you are nothing'). He treats people like objects of art."
        }
      ],
      "lights": [
        [
          0.5,
          0.56,
          0.16
        ],
        [
          0.27,
          0.11,
          0.08
        ]
      ]
    },
    {
      "id": "scene3",
      "number": 3,
      "title": "The First Change & The Yellow Book",
      "location": "Dorian's Mayfair Drawing Room · The Next Day",
      "theme": "Guilt, Pleasure & Corruption",
      "ambience": "hearth",
      "initialView": {
        "yaw": 26,
        "pitch": -4,
        "fov": 74
      },
      "summary": "Dorian discovers a cruel expression on his portrait. After learning of Sibyl's tragic death, Lord Henry persuades him to abandon guilt and gives him a corrupting yellow book.",
      "vocab": {
        "expression": {
          "pos": "noun",
          "def": "The look on someone's face that shows their feelings.",
          "ex": "A cold, cruel expression had appeared around the portrait's mouth."
        },
        "guilt": {
          "pos": "noun",
          "def": "The painful feeling of knowing you have done something wrong.",
          "ex": "At first, Dorian felt terrible guilt for hurting Sibyl."
        },
        "pleasure": {
          "pos": "noun",
          "def": "A feeling of enjoyment, comfort, or sensory delight.",
          "ex": "Lord Henry taught Dorian to chase pleasure instead of morality."
        },
        "corrupt": {
          "pos": "verb",
          "def": "To damage someone's moral character and lead them toward bad actions.",
          "ex": "The mysterious yellow book helped corrupt Dorian's mind."
        }
      },
      "characters": [
        {
          "speaker": "dorian",
          "yaw": 10,
          "pitch": 21,
          "inScene": true,
          "moment": "Standing beside the gilded easel in shock, Dorian stares closely at the cruel line that has miraculously appeared around the portrait's mouth.",
          "uvBox": [
            0.52,
            0.61,
            0.065,
            0.24
          ]
        },
        {
          "speaker": "henry",
          "yaw": -132,
          "pitch": 7,
          "inScene": true,
          "moment": "Seated calmly in the armchair beside the fireplace, Lord Henry delivers the news of Sibyl's death and urges Dorian to replace guilt with pleasure.",
          "uvBox": [
            0.14,
            0.63,
            0.075,
            0.15
          ]
        }
      ],
      "hotspots": [
        {
          "id": "s3_portrait",
          "yaw": 52,
          "pitch": -4,
          "label": "The Changed Portrait",
          "title": "A Cruel Line Around the Mouth",
          "text": "For the first time, the oil paint has shifted on its own. Dorian's real face in the mirror stays untouched, while the canvas records his cruelty to Sibyl."
        },
        {
          "id": "s3_book",
          "yaw": 100,
          "pitch": -42,
          "label": "The Yellow French Novel",
          "title": "A Poisonous Influence",
          "text": "Lord Henry sends Dorian this strange yellow-bound book about a young Parisian man who chases every pleasure and sin. Dorian becomes obsessed with it, reading it again and again for years."
        },
        {
          "id": "s3_hearth",
          "yaw": -90,
          "pitch": -12,
          "label": "The Marble Fireplace",
          "title": "Wealth & Comfort",
          "text": "Surrounded by luxury in fashionable Mayfair, Dorian finds it easy to shut out the pain of the poor East End—and to treat tragedy like an entertaining story."
        }
      ],
      "lines": [
        {
          "speaker": "narrator",
          "yaw": 26,
          "pitch": -2,
          "text": "When Dorian returns home to his luxurious drawing room, a shaft of light falls on Basil's portrait. Dorian stops dead in his tracks beside the easel. Something on the canvas has changed."
        },
        {
          "speaker": "dorian",
          "yaw": 16,
          "pitch": 0,
          "text": "Look at the mouth... there is a cold, cruel expression that was never there before! My wish has come true! The painting is carrying the mark of my cruelty!"
        },
        {
          "speaker": "narrator",
          "yaw": -95,
          "pitch": -8,
          "text": "Shaken by guilt, Dorian vows to ask Sibyl for forgiveness and marry her after all. He writes her a passionate letter. But before he can send it, Lord Henry arrives by the fire with terrible news."
        },
        {
          "speaker": "henry",
          "yaw": -130,
          "pitch": -12,
          "text": "My dear boy, I am sorry to tell you this: Sibyl Vane is dead. She took poison in her dressing room last night after you left the theatre."
        },
        {
          "speaker": "dorian",
          "yaw": 12,
          "pitch": 0,
          "text": "Dead? Then I have murdered her! How can I ever live with this guilt? Look how cruel I was!"
        },
        {
          "speaker": "henry",
          "yaw": -130,
          "pitch": -10,
          "text": "Do not waste your life on guilt, Dorian. Think of Sibyl as a tragic heroine in a great play—she died for love! Life is meant for beauty and new pleasure. Read this yellow book I brought you; it will open your eyes."
        },
        {
          "speaker": "narrator",
          "yaw": 96,
          "pitch": -36,
          "text": "Instead of grieving, Dorian allows Lord Henry to harden his heart. That very evening, he goes to the opera—and soon the strange yellow book begins to corrupt his mind completely."
        }
      ],
      "quiz": [
        {
          "question": "How does Dorian realize his wish in Basil's studio has actually come true?",
          "options": [
            "He suddenly looks ten years older in the mirror.",
            "A cruel expression appears around the mouth of the painted portrait.",
            "Basil calls him to say the paint is magically glowing."
          ],
          "correct": 1,
          "explanation": "After Dorian treats Sibyl cruelly, a sneer of cruelty appears on the portrait while Dorian's real face stays spotless."
        },
        {
          "question": "How does Lord Henry convince Dorian to stop feeling guilty about Sibyl's death?",
          "options": [
            "He tells Dorian to view Sibyl's death as a dramatic work of art and focus on pleasure.",
            "He proves that Dorian was not responsible for rejecting her.",
            "He advises Dorian to donate his money to Sibyl's family."
          ],
          "correct": 0,
          "explanation": "Lord Henry coldly turns real human tragedy into an 'artistic experience,' encouraging Dorian to avoid guilt and read the decadent yellow book."
        }
      ],
      "lights": [
        [
          0.25,
          0.6,
          0.26
        ],
        [
          0.9,
          0.64,
          0.2
        ]
      ]
    },
    {
      "id": "scene4",
      "number": 4,
      "title": "The Locked Attic & Eighteen Years",
      "location": "The Childhood Schoolroom Attic · Top Floor",
      "theme": "Secrets, Duality & Decay",
      "ambience": "attic",
      "initialView": {
        "yaw": 34,
        "pitch": -4,
        "fov": 74
      },
      "summary": "Afraid his secret will be discovered, Dorian locks the portrait in his dusty childhood schoolroom. Over eighteen years, he lives a double life while the painting decays.",
      "vocab": {
        "double life": {
          "pos": "noun phrase",
          "def": "A life with two opposite sides: a respectable public image and a hidden, secret side.",
          "ex": "Dorian lived a double life of high-society dinners and secret crimes."
        },
        "rumor": {
          "pos": "noun",
          "def": "An unconfirmed story passed from person to person, often harmful to someone's reputation.",
          "ex": "Dark rumors spread across London about Dorian's ruined friends."
        },
        "conscience": {
          "pos": "noun",
          "def": "The inner voice that tells you whether your actions are right or wrong.",
          "ex": "The hidden painting became the visible mirror of Dorian's conscience."
        },
        "decay": {
          "pos": "verb",
          "def": "To slowly rot, spoil, or fall into a worse condition.",
          "ex": "Year after year, the face on the canvas continued to decay."
        }
      },
      "characters": [
        {
          "speaker": "dorian",
          "yaw": 18,
          "pitch": 20,
          "inScene": true,
          "moment": "Holding a glowing candle and the only brass key to the room, Dorian—still looking barely twenty—peers at the darkening monster behind the purple velvet.",
          "uvBox": [
            0.55,
            0.58,
            0.055,
            0.21
          ]
        }
      ],
      "hotspots": [
        {
          "id": "s4_portrait",
          "yaw": 56,
          "pitch": -8,
          "label": "The Velvet-Draped Canvas",
          "title": "Locked Away from the World",
          "text": "Dorian covers the portrait with a heavy purple-and-gold cloth and keeps the only key to this room. No servant and no friend is ever allowed inside."
        },
        {
          "id": "s4_desk",
          "yaw": -150,
          "pitch": -34,
          "label": "Childhood School Desk",
          "title": "Lost Innocence",
          "text": "This used to be Dorian's quiet boyhood schoolroom. Hiding his monstrous portrait here highlights how far he has fallen from the innocent boy he once was."
        },
        {
          "id": "s4_window",
          "yaw": -61,
          "pitch": 10,
          "label": "Window Over London",
          "title": "High Society & Dark Alleys",
          "text": "Out there in London, eighteen years pass. Gentlemen and ladies whisper dark rumors about Dorian—yet whenever they see his angelic young face, they find it hard to believe the gossip."
        }
      ],
      "lines": [
        {
          "speaker": "narrator",
          "yaw": 34,
          "pitch": -4,
          "text": "Terrified that Basil or a servant might see the changing canvas, Dorian moves the portrait up to his dusty, forgotten childhood schoolroom at the top of the mansion."
        },
        {
          "speaker": "narrator",
          "yaw": 20,
          "pitch": -6,
          "text": "He covers the frame with a heavy purple cloth, locks the heavy door, and keeps the single brass key hidden in his own pocket."
        },
        {
          "speaker": "dorian",
          "yaw": 18,
          "pitch": -2,
          "text": "No one will ever enter this room except me. Out in London, I shall remain young, charming, and admired. Up here in the dark, the painting can carry all the weight of my conscience."
        },
        {
          "speaker": "narrator",
          "yaw": -60,
          "pitch": 8,
          "text": "Eighteen years go by. Dorian studies perfumes, jewels, rare music, and forbidden pleasures. He lives a dark double life, visiting dangerous parts of London in disguise."
        },
        {
          "speaker": "narrator",
          "yaw": -10,
          "pitch": 0,
          "text": "Every friend who grows close to Dorian seems to suffer ruin or scandal. Whispered rumors follow him through London's finest drawing rooms—yet Dorian's face still looks barely twenty years old."
        },
        {
          "speaker": "dorian",
          "yaw": 22,
          "pitch": -2,
          "text": "Sometimes, late at night, I creep up the stairs with a candle. I place my smooth, youthful face beside the horrible, rotting creature on the canvas—and I almost laugh at how safe I am."
        },
        {
          "speaker": "narrator",
          "yaw": 44,
          "pitch": -6,
          "text": "Yet Dorian is not truly free. As the portrait continues to decay into a monster, his fear of being discovered grows stronger every single day."
        }
      ],
      "quiz": [
        {
          "question": "Why do people in London society struggle to believe the dark rumors about Dorian?",
          "options": [
            "Because Dorian pays the newspapers to print good stories.",
            "Because his real face still looks completely young, pure, and innocent.",
            "Because he moves away from England for eighteen years."
          ],
          "correct": 1,
          "explanation": "Victorian society judges strongly by appearances. Because Dorian looks like a radiant twenty-year-old, people assume someone so handsome cannot be truly evil."
        },
        {
          "question": "What does Dorian mean by living a 'double life'?",
          "options": [
            "Having both a respected public identity and a hidden, immoral secret life",
            "Working two different jobs in London",
            "Traveling between Paris and London every month"
          ],
          "correct": 0,
          "explanation": "A 'double life' describes hiding secret, shameful behavior behind a polite, respectable public image—a central theme of Victorian Gothic literature."
        }
      ],
      "lights": [
        [
          0.59,
          0.5,
          0.26
        ],
        [
          0.33,
          0.44,
          0.08
        ]
      ]
    },
    {
      "id": "scene5",
      "number": 5,
      "title": "Basil's Confrontation",
      "location": "The Shadowy Attic · A Foggy November Night",
      "theme": "Truth, Blame & Murder",
      "ambience": "attic",
      "initialView": {
        "yaw": 0,
        "pitch": -2,
        "fov": 74
      },
      "summary": "Before moving to Paris, Basil confronts Dorian about the terrible rumors. Dorian reveals the monstrous portrait—and in a rage, murders his oldest friend.",
      "vocab": {
        "hideous": {
          "pos": "adjective",
          "def": "Extremely ugly, frightening, or disgusting to look at.",
          "ex": "Basil gasped in horror at the hideous face on the canvas."
        },
        "repent": {
          "pos": "verb",
          "def": "To feel deep regret for wrong actions and choose to change your life.",
          "ex": "Basil begged Dorian to pray and repent before it was too late."
        },
        "blame": {
          "pos": "verb",
          "def": "To say that someone else is responsible for a bad event or mistake.",
          "ex": "Instead of accepting responsibility, Dorian chose to blame Basil."
        },
        "betray": {
          "pos": "verb",
          "def": "To hurt or be disloyal to someone who trusts and cares for you.",
          "ex": "By attacking Basil, Dorian committed the ultimate act to betray a friend."
        }
      },
      "characters": [
        {
          "speaker": "basil",
          "yaw": -48,
          "pitch": 20,
          "inScene": true,
          "moment": "Clutching his hat in pale horror before the hideous aged canvas, Basil still cares enough to beg Dorian to pray and repent.",
          "uvBox": [
            0.36,
            0.61,
            0.065,
            0.23
          ]
        },
        {
          "speaker": "dorian",
          "yaw": 126,
          "pitch": 20,
          "inScene": true,
          "moment": "Standing tensely by the table near the steel knife, Dorian's fear and hatred explode—he unfairly blames Basil for painting the picture.",
          "uvBox": [
            0.85,
            0.62,
            0.065,
            0.25
          ]
        }
      ],
      "hotspots": [
        {
          "id": "s5_portrait",
          "yaw": 0,
          "pitch": -4,
          "label": "The Corrupted Portrait",
          "title": "Eighteen Years of Sin",
          "text": "The golden-haired youth is gone. In his place stares a wrinkled, evil, aging man—the true reflection of Dorian's hidden soul, recognized by Basil only by his own signature in the corner."
        },
        {
          "id": "s5_knife",
          "yaw": 79,
          "pitch": -24,
          "label": "The Steel Knife",
          "title": "The Point of No Return",
          "text": "Lying on the dusty wooden table, this sharp carving knife becomes the instrument of Dorian's worst crime. After tonight, Dorian's portrait will show red stains on its painted hands."
        },
        {
          "id": "s5_fog",
          "yaw": 79,
          "pitch": 12,
          "label": "The Yellow London Fog",
          "title": "A Night of Secrecy",
          "text": "Earlier that evening, Basil nearly missed Dorian in the thick November fog. The suffocating mist hides Dorian's mansion from the outside world as tragedy unfolds."
        }
      ],
      "lines": [
        {
          "speaker": "narrator",
          "yaw": 75,
          "pitch": 10,
          "text": "On a freezing, foggy night just before Dorian's thirty-eighth birthday, Basil Hallward arrives at the house. He is leaving for Paris for six months, and he begs to speak honestly with Dorian."
        },
        {
          "speaker": "basil",
          "yaw": -48,
          "pitch": -2,
          "text": "Dorian, people across London tell dreadful stories about you—ruined young men, broken families, secret vices. Tell me these rumors are lies! I want to see your soul, Dorian!"
        },
        {
          "speaker": "narrator",
          "yaw": 0,
          "pitch": -2,
          "text": "A cold, bitter anger rises inside Dorian. Mocking his friend, he leads Basil up to the locked attic, lights an oil lamp, and tears the purple curtain off the portrait."
        },
        {
          "speaker": "dorian",
          "yaw": 122,
          "pitch": -2,
          "text": "You wanted to see my soul, Basil? Look closely! Here is the diary of my life, painted by your own hand!"
        },
        {
          "speaker": "basil",
          "yaw": -44,
          "pitch": -2,
          "text": "Merciful heaven! That hideous, monstrous face—it still has my signature in the corner! Oh Dorian, what have you done? Pray, Dorian, pray! It is never too late to repent!"
        },
        {
          "speaker": "narrator",
          "yaw": 86,
          "pitch": -18,
          "text": "Instead of feeling sorrow, Dorian feels a wild, uncontrollable hatred. His eyes fall on a sharp steel knife resting on the wooden table beside him."
        },
        {
          "speaker": "dorian",
          "yaw": 124,
          "pitch": -4,
          "text": "It is too late, Basil! You painted this cursed picture—I blame you for everything! You are the only person who knows my secret!"
        },
        {
          "speaker": "narrator",
          "yaw": 0,
          "pitch": -4,
          "text": "In a moment of madness, Dorian seizes the knife and murders his oldest, most loyal friend. To hide his crime, Dorian will later blackmail a former scientist friend, Alan Campbell, into destroying the body—crossing a line he can never step back from."
        }
      ],
      "quiz": [
        {
          "question": "How does Basil react when he finally sees the hideous, aged portrait?",
          "options": [
            "He threatens to call the police immediately.",
            "He is horrified, yet urges Dorian to pray and repent.",
            "He laughs and offers to paint a new, younger picture."
          ],
          "correct": 1,
          "explanation": "Even in shock, Basil's loyalty remains strong: he begs Dorian to ask for forgiveness and change his life before it is too late."
        },
        {
          "question": "Why does Dorian attack Basil in the attic?",
          "options": [
            "Basil tries to steal the painting and sell it in Paris.",
            "Dorian is overcome by hatred, blames Basil for the portrait, and fears Basil now knows his secret.",
            "Lord Henry ordered Dorian to silence Basil."
          ],
          "correct": 1,
          "explanation": "Unable to face his own guilt, Dorian unfairly blames Basil for painting the portrait and panics because Basil has seen his true soul."
        }
      ],
      "lights": [
        [
          0.59,
          0.53,
          0.28
        ],
        [
          0.72,
          0.44,
          0.08
        ]
      ]
    },
    {
      "id": "scene6",
      "number": 6,
      "title": "The Opium Den & James Vane",
      "location": "East End Docks & Opium Den · Midnight",
      "theme": "Escape, Revenge & Deception",
      "ambience": "rain",
      "initialView": {
        "yaw": -58,
        "pitch": -4,
        "fov": 74
      },
      "summary": "Haunted by Basil's murder, Dorian visits a dockside opium den to forget. Outside in the fog, Sibyl's brother James Vane confronts him—until Dorian's youthful face tricks him.",
      "vocab": {
        "blackmail": {
          "pos": "verb",
          "def": "To force someone to do something by threatening to reveal a painful secret.",
          "ex": "Dorian used a secret letter to blackmail Alan Campbell into helping him."
        },
        "insomnia": {
          "pos": "noun",
          "def": "The inability to sleep, often caused by stress, fear, or guilt.",
          "ex": "After murdering Basil, Dorian suffered from terrible insomnia."
        },
        "avenge": {
          "pos": "verb",
          "def": "To punish someone in return for harm done to you or someone you love.",
          "ex": "James Vane spent eighteen years searching London to avenge his sister."
        },
        "escape": {
          "pos": "verb",
          "def": "To get away from danger, a trap, or painful memories.",
          "ex": "Dorian went to the opium den hoping to escape his dark thoughts."
        }
      },
      "characters": [
        {
          "speaker": "james",
          "yaw": 102,
          "pitch": -4,
          "inScene": false,
          "moment": "Overhearing the nickname 'Prince Charming,' sailor James Vane corners Dorian on the wet cobblestones with a pistol to avenge his sister Sibyl."
        },
        {
          "speaker": "dorian",
          "yaw": 132,
          "pitch": -4,
          "inScene": false,
          "moment": "Quick-thinking and terrified, Dorian steps into the amber glow of the streetlamp, using his impossibly young face to trick James into letting him go."
        }
      ],
      "hotspots": [
        {
          "id": "s6_den",
          "yaw": -61,
          "pitch": -5,
          "label": "The Opium Den Doorway",
          "title": "Buying Forgetfulness",
          "text": "Wealthy Mayfair feels far away here. Dorian comes to this smoky dockside den hoping drugs will erase the memory of Basil's murder—where 'one can buy oblivion.'"
        },
        {
          "id": "s6_lamp",
          "yaw": 137,
          "pitch": 14,
          "label": "The Gas Streetlamp",
          "title": "Saved by a Lie of Youth",
          "text": "When James Vane traps Dorian in the alley, Dorian steps into the amber glow of this streetlamp. Seeing a face that looks barely twenty, James believes he has attacked the wrong man."
        },
        {
          "id": "s6_docks",
          "yaw": 61,
          "pitch": -4,
          "label": "The Foggy Thames Docks",
          "title": "Return from the Sea",
          "text": "Eighteen years ago, James Vane sailed to Australia as a young sailor. He has returned to these misty London docks with one mission: to find the man his sister called 'Prince Charming.'"
        }
      ],
      "lines": [
        {
          "speaker": "narrator",
          "yaw": -61,
          "pitch": -5,
          "text": "After using blackmail to force Alan Campbell to destroy Basil's body, Dorian is tortured by fear and insomnia. Desperate to escape his own memories, he travels by night to a smoky opium den near the London docks."
        },
        {
          "speaker": "narrator",
          "yaw": -40,
          "pitch": -4,
          "text": "As Dorian leaves the den in disgust, a woman inside mocks him and calls out an old nickname: 'Prince Charming.' Hearing those two words, a rough sailor leaps up and follows Dorian into the foggy street."
        },
        {
          "speaker": "narrator",
          "yaw": 60,
          "pitch": -4,
          "text": "It is James Vane—Sibyl's brother—who has searched London for eighteen long years to avenge his sister's death. Suddenly, James grabs Dorian by the throat and presses a pistol to his head."
        },
        {
          "speaker": "james",
          "yaw": 102,
          "pitch": -4,
          "text": "Make your peace with God! Eighteen years ago you broke my sister Sibyl's heart and drove her to her grave. I swore I would avenge her—and tonight you die!"
        },
        {
          "speaker": "dorian",
          "yaw": 132,
          "pitch": 0,
          "text": "Wait—stop! You have made a terrible mistake! Look at my face under that streetlamp! How old do I look? Could I have ruined your sister eighteen years ago?"
        },
        {
          "speaker": "narrator",
          "yaw": 120,
          "pitch": 2,
          "text": "James drags Dorian under the flickering gaslight and stares in shock. Dorian's face looks barely twenty years old—impossible for a man who knew Sibyl eighteen years earlier."
        },
        {
          "speaker": "james",
          "yaw": 102,
          "pitch": -2,
          "text": "Good heavens... you are just a boy! Forgive me—I nearly murdered an innocent man! Go, run before I lose my mind!"
        },
        {
          "speaker": "narrator",
          "yaw": -60,
          "pitch": -4,
          "text": "Dorian flees into the mist. Moments later, the woman from the tavern steps out and tells James the chilling truth: Dorian Gray has not aged a single day in eighteen years. James Vane knows he was tricked—and begins to hunt Dorian again."
        }
      ],
      "quiz": [
        {
          "question": "How does James Vane identify Dorian outside the opium den?",
          "options": [
            "He recognizes Dorian's portrait hanging on the tavern wall.",
            "He hears a woman call Dorian 'Prince Charming,' the nickname Sibyl used.",
            "Alan Campbell writes James a letter revealing Dorian's address."
          ],
          "correct": 1,
          "explanation": "Sibyl never told her brother Dorian's real name—only 'Prince Charming.' Hearing that nickname triggers James's memory."
        },
        {
          "question": "How does Dorian escape from James Vane's pistol?",
          "options": [
            "He offers James a bag of gold coins.",
            "He steps under a streetlamp so his young-looking face convinces James he is too young to be the guilty man.",
            "Police officers patrolling the docks arrest James."
          ],
          "correct": 1,
          "explanation": "Dorian cleverly uses his ageless face as an alibi—until the woman from the opium den reveals that Dorian hasn't aged in eighteen years."
        }
      ],
      "lights": [
        [
          0.13,
          0.42,
          0.22
        ],
        [
          0.88,
          0.41,
          0.24
        ]
      ]
    },
    {
      "id": "scene7",
      "number": 7,
      "title": "Selby Royal & The Hunting Woods",
      "location": "Selby Royal Conservatory · Autumn Dusk",
      "theme": "Paranoia, Relief & False Reform",
      "ambience": "woods",
      "initialView": {
        "yaw": 12,
        "pitch": 4,
        "fov": 74
      },
      "summary": "At his country estate, Dorian is gripped by terror after seeing James Vane outside the glass conservatory. When James is killed in a hunting accident, Dorian vows to become good.",
      "vocab": {
        "paranoia": {
          "pos": "noun",
          "def": "An intense, constant fear that someone is watching you or trying to harm you.",
          "ex": "Seeing James at the window filled Dorian with unbearable paranoia."
        },
        "relief": {
          "pos": "noun",
          "def": "The comforting feeling when danger, pain, or worry suddenly ends.",
          "ex": "Dorian cried tears of relief when he learned James Vane was dead."
        },
        "vow": {
          "pos": "verb",
          "def": "To make a serious, solemn promise to do something.",
          "ex": "After his narrow escape, Dorian decided to vow to live a better life."
        },
        "skeptical": {
          "pos": "adjective",
          "def": "Doubtful and not easily convinced that something is true.",
          "ex": "Lord Henry remained skeptical that Dorian could really change."
        }
      },
      "characters": [
        {
          "speaker": "dorian",
          "yaw": -42,
          "pitch": -14,
          "inScene": false,
          "moment": "Shaken by paranoia until James Vane's accidental death in the woods, Dorian sits by the conservatory lantern and vows to live a good life at last."
        },
        {
          "speaker": "henry",
          "yaw": 46,
          "pitch": -14,
          "inScene": false,
          "moment": "Listening across the lantern-lit tea table, Lord Henry laughs skeptically—suspecting Dorian's sudden goodness is just another form of vanity."
        },
        {
          "speaker": "james",
          "yaw": 144,
          "pitch": 0,
          "inScene": false,
          "moment": "Hidden out in the misty autumn hunting woods beyond the glass, James Vane tracks Dorian to Selby Royal—only to meet a tragic accidental death."
        }
      ],
      "hotspots": [
        {
          "id": "s7_woods",
          "yaw": 158,
          "pitch": 12,
          "label": "The Misty Hunting Woods",
          "title": "A Fatal Mistake",
          "text": "Out in these foggy autumn woods, Dorian's aristocratic guests go pheasant hunting. A stray bullet fired into the bushes accidentally kills James Vane, who was hiding there waiting for Dorian."
        },
        {
          "id": "s7_conservatory",
          "yaw": 0,
          "pitch": 8,
          "label": "The Glass Conservatory",
          "title": "Nowhere to Hide",
          "text": "Surrounded by transparent glass walls, Dorian feels exposed from every direction. When he spots James Vane's pale face pressed against the glass at dusk, he faints in sheer terror."
        },
        {
          "id": "s7_chairs",
          "yaw": 74,
          "pitch": -18,
          "label": "Lantern-Lit Tea Table",
          "title": "Can Dorian Truly Change?",
          "text": "Talking with Lord Henry over tea, Dorian claims he has spared a poor country girl's heart and started a new, moral life. Lord Henry suspects Dorian is only chasing a new sensation."
        }
      ],
      "lines": [
        {
          "speaker": "narrator",
          "yaw": 0,
          "pitch": 6,
          "text": "A week later, Dorian tries to forget his terror by hosting wealthy friends at his grand country estate, Selby Royal. Look around this glass conservatory, surrounded by misty autumn woods."
        },
        {
          "speaker": "narrator",
          "yaw": 144,
          "pitch": 2,
          "text": "One evening, while laughing with guests, Dorian glances at the dark glass panes—and freezes. Pressed against the window is the watching face of James Vane. Overwhelmed by paranoia, Dorian faints."
        },
        {
          "speaker": "narrator",
          "yaw": 148,
          "pitch": 4,
          "text": "For days, Dorian hides indoors, terrified of every shadow. Then, during a morning hunting party in the woods, a guest shoots at a hare in the bushes—and accidentally kills a stranger hiding there."
        },
        {
          "speaker": "narrator",
          "yaw": 120,
          "pitch": 0,
          "text": "Dorian rides out to look at the dead sailor's face. It is James Vane. A sudden wave of relief washes over Dorian: his hunter is dead, and no one on earth knows about Basil's murder."
        },
        {
          "speaker": "dorian",
          "yaw": -42,
          "pitch": -12,
          "text": "I am safe at last, Harry—truly safe! From today onward, I vow to be a good man. Just yesterday, I met a sweet village girl who fell in love with me, and I chose to leave her unharmed. I am changing!"
        },
        {
          "speaker": "henry",
          "yaw": 46,
          "pitch": -12,
          "text": "Come now, Dorian, I am skeptical. You cannot change your nature overnight. Perhaps sparing that poor girl was only a new form of vanity—a way to watch yourself play the hero!"
        },
        {
          "speaker": "narrator",
          "yaw": 0,
          "pitch": 4,
          "text": "Lord Henry's mocking words unsettle Dorian. Back in London, Dorian wonders: has his one good deed actually softened the monstrous painting upstairs? There is only one way to find out."
        }
      ],
      "quiz": [
        {
          "question": "How does the threat of James Vane come to an end?",
          "options": [
            "Dorian confesses to the police and James is arrested.",
            "James is accidentally shot during a hunting party in the woods at Selby Royal.",
            "James decides to forgive Dorian and returns to Australia."
          ],
          "correct": 1,
          "explanation": "While hiding in the bushes waiting for Dorian, James Vane is accidentally killed by a stray gunshot during a hunt—bringing Dorian temporary relief."
        },
        {
          "question": "Why is Lord Henry 'skeptical' when Dorian promises to become a good man?",
          "options": [
            "He doubts Dorian can truly change and suspects Dorian is just enjoying a new kind of vanity.",
            "He thinks Dorian has already confessed his crimes to Basil.",
            "He believes Dorian should stay in the countryside forever."
          ],
          "correct": 0,
          "explanation": "'Skeptical' means doubtful. Lord Henry suggests that even Dorian's 'good deed' might just be another selfish experiment in vanity."
        }
      ],
      "lights": [
        [
          0.39,
          0.61,
          0.22
        ],
        [
          0.67,
          0.61,
          0.22
        ]
      ]
    },
    {
      "id": "scene8",
      "number": 8,
      "title": "The Final Reckoning",
      "location": "The Locked Attic · Midnight",
      "theme": "Hypocrisy, Conscience & Fate",
      "ambience": "attic",
      "initialView": {
        "yaw": 24,
        "pitch": -4,
        "fov": 74
      },
      "summary": "Hoping his good deed improved the portrait, Dorian finds only new hypocrisy on the canvas. He stabs the painting to destroy his past—triggering the novel's unforgettable twist.",
      "vocab": {
        "hypocrisy": {
          "pos": "noun",
          "def": "Pretending to have good morals or feelings that you do not truly have.",
          "ex": "Instead of kindness, a look of hypocrisy appeared in the portrait's eyes."
        },
        "witness": {
          "pos": "noun",
          "def": "Someone or something that sees an event and provides proof of the truth.",
          "ex": "Dorian hated the portrait because it was the only witness to his crimes."
        },
        "restored": {
          "pos": "adjective",
          "def": "Brought back to an earlier, original, or healthy condition.",
          "ex": "After the scream, the painting was restored to its youthful perfection."
        },
        "withered": {
          "pos": "adjective",
          "def": "Shrunken, dry, and wrinkled from old age or decay.",
          "ex": "On the floor lay a withered old man wearing Dorian's gold rings."
        }
      },
      "characters": [
        {
          "speaker": "dorian",
          "yaw": -8,
          "pitch": -2,
          "inScene": false,
          "moment": "Climbing the stairs at midnight, Dorian tries to destroy the portrait with Basil's knife—unaware that stabbing the canvas will destroy his own soul."
        }
      ],
      "hotspots": [
        {
          "id": "s8_portrait",
          "yaw": 26,
          "pitch": 2,
          "label": "The Restored Masterpiece",
          "title": "Art Outlives Human Life",
          "text": "Hanging untouched on the wall, the portrait shines with the exact golden beauty Basil Hallward painted eighteen years ago—proving Wilde's theme that art endures while human corruption destroys itself."
        },
        {
          "id": "s8_dagger",
          "yaw": 20,
          "pitch": -42,
          "label": "The Dagger & Signet Ring",
          "title": "The Tragic Reversal",
          "text": "By stabbing the portrait, Dorian stabbed his own soul. The servants only recognize the withered, wrinkled body on the floor by examining the gold rings on his fingers."
        },
        {
          "id": "s8_door",
          "yaw": 86,
          "pitch": -5,
          "label": "The Locked Attic Door",
          "title": "The Secret Revealed",
          "text": "When a terrible cry and heavy crash echo through the house, the frightened servants climb to the roof and enter through the balcony—finally uncovering the secret Dorian hid for eighteen years."
        }
      ],
      "lines": [
        {
          "speaker": "narrator",
          "yaw": 24,
          "pitch": 2,
          "text": "At midnight, Dorian returns to London and climbs the stairs to the locked attic one last time. Taking a candle, he pulls back the curtain, hoping his decision to spare the village girl has begun to heal the painting."
        },
        {
          "speaker": "narrator",
          "yaw": 25,
          "pitch": -2,
          "text": "A cry of horror escapes his lips. The portrait is not better—it is even worse! A sly, dishonest smile of hypocrisy now twists its mouth, and the red stains on its painted hands seem brighter than ever."
        },
        {
          "speaker": "dorian",
          "yaw": -4,
          "pitch": -2,
          "text": "Even my good deed was only vanity and hypocrisy! Confess? Never—no one would believe me! This hideous picture is the only witness to my crimes. It has been my conscience for eighteen years. I will destroy it—and be free!"
        },
        {
          "speaker": "narrator",
          "yaw": 18,
          "pitch": -36,
          "text": "Dorian grabs the very knife he used to murder Basil Hallward. Raising the blade high, he drives it straight through the heart of the painted canvas."
        },
        {
          "speaker": "narrator",
          "yaw": 86,
          "pitch": -4,
          "text": "A terrible, agonizing scream rings out through the midnight mansion, followed by a heavy crash. Terrified servants rush upstairs, break into the locked room—and stop in stunned silence."
        },
        {
          "speaker": "narrator",
          "yaw": 26,
          "pitch": 2,
          "text": "Hanging on the wall is Basil Hallward's magnificent portrait of Dorian Gray, magically restored to all its dazzling, innocent youth and beauty."
        },
        {
          "speaker": "narrator",
          "yaw": 20,
          "pitch": -38,
          "text": "And lying on the wooden floor, with a knife plunged into his heart, is a withered, wrinkled, unrecognizable old man. Only when the servants examine the ornate gold rings on his fingers do they realize who he is."
        },
        {
          "speaker": "narrator",
          "yaw": 24,
          "pitch": 0,
          "text": "Dorian tried to separate his beauty from his conscience, and to destroy the truth of his own soul. In the end, the portrait survived—while Dorian Gray destroyed himself."
        }
      ],
      "quiz": [
        {
          "question": "Why does the portrait look even worse when Dorian checks it after sparing the village girl?",
          "options": [
            "Because someone broke into the attic and damaged the canvas.",
            "Because his 'good deed' was really driven by vanity, adding a look of hypocrisy to the painting.",
            "Because he forgot to lock the attic door."
          ],
          "correct": 1,
          "explanation": "The painting reflects Dorian's true inner motives. Because he acted out of curiosity and vanity rather than genuine love, it shows hypocrisy."
        },
        {
          "question": "What happens when Dorian stabs the portrait with the knife?",
          "options": [
            "The painting bursts into flames and Dorian escapes to Paris.",
            "The portrait is restored to youth and beauty, while Dorian dies instantly as a withered old man with the knife in his heart.",
            "The knife breaks and Basil's ghost appears in the attic."
          ],
          "correct": 1,
          "explanation": "Because the portrait held Dorian's soul and true age, destroying the painting destroys Dorian himself—reversing the spell in the novel's iconic climax."
        }
      ],
      "lights": [
        [
          0.18,
          0.54,
          0.26
        ],
        [
          0.57,
          0.49,
          0.12
        ]
      ]
    }
  ]
};
