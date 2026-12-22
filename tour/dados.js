const TOUR={
 "inicio": "chegada",
 "pasta": "pano/",
 "render": [
  "chegada",
  "garagem",
  "lago",
  "varanda_frente",
  "varanda_leste",
  "sala",
  "copa",
  "cozinha",
  "corredor",
  "antessala",
  "suite",
  "closet",
  "banho_suite",
  "banho_social",
  "quarto1",
  "quarto2",
  "varanda_oeste_sul",
  "varanda_oeste_meio",
  "varanda_oeste_norte",
  "caminho",
  "fogueira",
  "varanda_fundos",
  "servico",
  "despensa",
  "churrasqueira",
  "bancada",
  "gourmet",
  "ombrelones",
  "deck_piscina",
  "piscina_sul",
  "piscina_leste",
  "deck_ipe"
 ],
 "noite": [
  "sala",
  "gourmet",
  "quarto1",
  "piscina_sul"
 ],
 "planta": {
  "x0": 112,
  "x1": 158,
  "y0": -1,
  "y1": 45
 },
 "grupos": [
  [
   "Chegada e jardim",
   [
    "chegada",
    "garagem",
    "lago",
    "caminho",
    "fogueira",
    "deck_ipe"
   ]
  ],
  [
   "Dentro de casa",
   [
    "sala",
    "copa",
    "cozinha",
    "corredor",
    "antessala",
    "suite",
    "closet",
    "banho_suite",
    "banho_social",
    "quarto1",
    "quarto2",
    "servico",
    "despensa"
   ]
  ],
  [
   "Varandas",
   [
    "varanda_frente",
    "varanda_leste",
    "varanda_oeste_sul",
    "varanda_oeste_meio",
    "varanda_oeste_norte",
    "varanda_fundos"
   ]
  ],
  [
   "Gourmet e piscina",
   [
    "gourmet",
    "churrasqueira",
    "bancada",
    "ombrelones",
    "deck_piscina",
    "piscina_sul",
    "piscina_leste"
   ]
  ]
 ],
 "pontos": {
  "chegada": {
   "n": "Chegada",
   "xy": [
    142.0,
    3.4
   ],
   "olha": 0,
   "ir": [
    {
     "p": "garagem"
    },
    {
     "p": "lago"
    },
    {
     "p": "varanda_frente"
    }
   ]
  },
  "garagem": {
   "n": "Garagem",
   "xy": [
    143.6,
    6.9
   ],
   "olha": 100,
   "ir": [
    {
     "p": "chegada"
    },
    {
     "p": "varanda_frente"
    }
   ]
  },
  "lago": {
   "n": "Lago e jardim da frente",
   "xy": [
    135.6,
    6.9
   ],
   "olha": 200,
   "ir": [
    {
     "p": "chegada"
    },
    {
     "p": "varanda_frente"
    }
   ]
  },
  "varanda_frente": {
   "n": "Varanda da frente",
   "xy": [
    137.8,
    12.3
   ],
   "olha": 0,
   "ir": [
    {
     "p": "sala",
     "via": [
      138.06,
      16.3
     ]
    },
    {
     "p": "varanda_leste",
     "via": [
      141.9,
      14.5
     ]
    },
    {
     "p": "varanda_oeste_sul",
     "via": [
      132.0,
      11.4
     ]
    },
    {
     "p": "lago"
    },
    {
     "p": "garagem"
    }
   ]
  },
  "varanda_leste": {
   "n": "Varanda lateral",
   "xy": [
    141.9,
    20.5
   ],
   "olha": 0,
   "ir": [
    {
     "p": "varanda_frente",
     "via": [
      141.9,
      14.5
     ]
    },
    {
     "p": "varanda_fundos",
     "via": [
      141.6,
      28.0
     ]
    },
    {
     "p": "copa",
     "via": [
      140.2,
      21.85
     ]
    },
    {
     "p": "deck_ipe",
     "via": [
      145.5,
      23.4
     ]
    }
   ]
  },
  "sala": {
   "n": "Sala de TV",
   "xy": [
    138.1,
    17.2
   ],
   "olha": -10,
   "ir": [
    {
     "p": "varanda_frente",
     "via": [
      138.06,
      16.3
     ]
    },
    {
     "p": "copa",
     "via": [
      136.7,
      20.3
     ]
    }
   ]
  },
  "copa": {
   "n": "Copa",
   "xy": [
    137.9,
    22.9
   ],
   "olha": 50,
   "ir": [
    {
     "p": "sala",
     "via": [
      136.7,
      20.6
     ]
    },
    {
     "p": "cozinha",
     "via": [
      139.0,
      23.4
     ]
    },
    {
     "p": "corredor",
     "via": [
      135.75,
      23.2
     ]
    },
    {
     "p": "varanda_leste",
     "via": [
      140.2,
      21.85
     ]
    },
    {
     "p": "varanda_fundos",
     "via": [
      136.35,
      26.8
     ]
    }
   ]
  },
  "cozinha": {
   "n": "Cozinha",
   "xy": [
    138.95,
    25.0
   ],
   "olha": 160,
   "ir": [
    {
     "p": "copa",
     "via": [
      138.95,
      23.0
     ]
    }
   ]
  },
  "corredor": {
   "n": "Corredor",
   "xy": [
    135.15,
    23.4
   ],
   "olha": 0,
   "ir": [
    {
     "p": "copa",
     "via": [
      135.75,
      23.2
     ]
    },
    {
     "p": "quarto1",
     "via": [
      134.5,
      25.7
     ]
    },
    {
     "p": "quarto2",
     "via": [
      135.15,
      26.3
     ]
    },
    {
     "p": "banho_social",
     "via": [
      134.5,
      22.65
     ]
    },
    {
     "p": "antessala",
     "via": [
      135.15,
      20.3
     ]
    }
   ]
  },
  "antessala": {
   "n": "Entrada da suíte",
   "xy": [
    135.15,
    18.9
   ],
   "olha": 225,
   "ir": [
    {
     "p": "corredor",
     "via": [
      135.15,
      20.3
     ]
    },
    {
     "p": "closet",
     "via": [
      134.5,
      18.57
     ]
    },
    {
     "p": "suite",
     "via": [
      134.6,
      17.6
     ]
    }
   ]
  },
  "suite": {
   "n": "Suíte",
   "xy": [
    132.55,
    17.5
   ],
   "olha": 120,
   "ir": [
    {
     "p": "antessala",
     "via": [
      135.0,
      17.7
     ]
    },
    {
     "p": "varanda_oeste_sul",
     "via": [
      131.5,
      17.52
     ]
    }
   ]
  },
  "closet": {
   "n": "Closet",
   "xy": [
    134.0,
    18.9
   ],
   "olha": 290,
   "ir": [
    {
     "p": "antessala",
     "via": [
      134.5,
      18.57
     ]
    },
    {
     "p": "banho_suite",
     "via": [
      134.0,
      20.25
     ]
    }
   ]
  },
  "banho_suite": {
   "n": "Banho da suíte",
   "xy": [
    133.9,
    20.8
   ],
   "olha": 290,
   "ir": [
    {
     "p": "closet",
     "via": [
      134.0,
      20.2
     ]
    }
   ]
  },
  "banho_social": {
   "n": "Banho social",
   "xy": [
    133.9,
    22.5
   ],
   "olha": 250,
   "ir": [
    {
     "p": "corredor",
     "via": [
      134.5,
      22.65
     ]
    }
   ]
  },
  "quarto1": {
   "n": "Quarto 1",
   "xy": [
    133.0,
    24.8
   ],
   "olha": 150,
   "ir": [
    {
     "p": "corredor",
     "via": [
      134.5,
      25.7
     ]
    },
    {
     "p": "varanda_oeste_meio",
     "via": [
      131.5,
      24.63
     ]
    }
   ]
  },
  "quarto2": {
   "n": "Quarto 2",
   "xy": [
    134.5,
    26.85
   ],
   "olha": 320,
   "ir": [
    {
     "p": "corredor",
     "via": [
      135.15,
      26.3
     ]
    },
    {
     "p": "varanda_oeste_norte",
     "via": [
      131.5,
      27.4
     ]
    }
   ]
  },
  "varanda_oeste_sul": {
   "n": "Varanda dos quartos (frente)",
   "xy": [
    129.8,
    14.5
   ],
   "olha": 0,
   "ir": [
    {
     "p": "varanda_frente",
     "via": [
      131.5,
      12.6
     ]
    },
    {
     "p": "suite",
     "via": [
      131.5,
      17.52
     ]
    },
    {
     "p": "varanda_oeste_meio"
    },
    {
     "p": "caminho",
     "via": [
      128.2,
      15.6
     ]
    }
   ]
  },
  "varanda_oeste_meio": {
   "n": "Varanda dos quartos (meio)",
   "xy": [
    129.8,
    22.5
   ],
   "olha": 0,
   "ir": [
    {
     "p": "varanda_oeste_sul"
    },
    {
     "p": "varanda_oeste_norte"
    },
    {
     "p": "quarto1",
     "via": [
      131.5,
      24.63
     ]
    }
   ]
  },
  "varanda_oeste_norte": {
   "n": "Varanda dos quartos (fundos)",
   "xy": [
    129.8,
    30.5
   ],
   "olha": 0,
   "ir": [
    {
     "p": "varanda_oeste_meio"
    },
    {
     "p": "quarto2",
     "via": [
      131.5,
      27.8
     ]
    },
    {
     "p": "churrasqueira"
    }
   ]
  },
  "caminho": {
   "n": "Caminho da fogueira",
   "xy": [
    125.4,
    17.0
   ],
   "olha": 310,
   "ir": [
    {
     "p": "varanda_oeste_sul"
    },
    {
     "p": "fogueira"
    }
   ]
  },
  "fogueira": {
   "n": "Roda de fogueira",
   "xy": [
    120.6,
    21.7
   ],
   "olha": 270,
   "ir": [
    {
     "p": "caminho"
    }
   ]
  },
  "varanda_fundos": {
   "n": "Varanda dos fundos",
   "xy": [
    138.2,
    30.3
   ],
   "olha": 60,
   "ir": [
    {
     "p": "copa",
     "via": [
      136.35,
      27.3
     ]
    },
    {
     "p": "varanda_leste",
     "via": [
      141.6,
      28.0
     ]
    },
    {
     "p": "servico"
    },
    {
     "p": "gourmet",
     "via": [
      136.6,
      33.4
     ]
    },
    {
     "p": "ombrelones",
     "via": [
      138.8,
      33.8
     ]
    }
   ]
  },
  "servico": {
   "n": "Área de serviço",
   "xy": [
    136.0,
    32.2
   ],
   "olha": 240,
   "ir": [
    {
     "p": "varanda_fundos"
    },
    {
     "p": "despensa",
     "via": [
      133.2,
      32.46
     ]
    },
    {
     "p": "gourmet",
     "via": [
      137.4,
      33.8
     ]
    }
   ]
  },
  "despensa": {
   "n": "Despensa",
   "xy": [
    132.8,
    31.5
   ],
   "olha": 200,
   "ir": [
    {
     "p": "servico",
     "via": [
      133.2,
      32.46
     ]
    }
   ]
  },
  "churrasqueira": {
   "n": "Churrasqueira",
   "xy": [
    130.3,
    38.9
   ],
   "olha": 350,
   "ir": [
    {
     "p": "varanda_oeste_norte",
     "via": [
      128.8,
      37.0
     ]
    },
    {
     "p": "bancada"
    },
    {
     "p": "gourmet"
    }
   ]
  },
  "bancada": {
   "n": "Bancada da pia e ilha",
   "xy": [
    133.4,
    40.05
   ],
   "olha": 20,
   "ir": [
    {
     "p": "churrasqueira"
    },
    {
     "p": "gourmet",
     "via": [
      135.8,
      39.6
     ]
    }
   ]
  },
  "gourmet": {
   "n": "Área gourmet",
   "xy": [
    134.1,
    37.7
   ],
   "olha": 320,
   "ir": [
    {
     "p": "churrasqueira"
    },
    {
     "p": "bancada",
     "via": [
      135.9,
      39.0
     ]
    },
    {
     "p": "ombrelones"
    },
    {
     "p": "servico",
     "via": [
      135.4,
      33.6
     ]
    },
    {
     "p": "varanda_fundos",
     "via": [
      136.9,
      33.4
     ]
    }
   ]
  },
  "ombrelones": {
   "n": "Mesas externas",
   "xy": [
    138.9,
    37.7
   ],
   "olha": 90,
   "ir": [
    {
     "p": "gourmet"
    },
    {
     "p": "deck_piscina",
     "via": [
      143.5,
      37.8
     ]
    },
    {
     "p": "varanda_fundos",
     "via": [
      138.8,
      33.8
     ]
    }
   ]
  },
  "deck_piscina": {
   "n": "Deck da piscina",
   "xy": [
    144.7,
    37.6
   ],
   "olha": 90,
   "ir": [
    {
     "p": "ombrelones",
     "via": [
      143.5,
      37.8
     ]
    },
    {
     "p": "piscina_sul",
     "via": [
      145.0,
      33.4
     ]
    }
   ]
  },
  "piscina_sul": {
   "n": "Piscina",
   "xy": [
    150.6,
    32.5
   ],
   "olha": 0,
   "ir": [
    {
     "p": "deck_piscina",
     "via": [
      145.0,
      33.2
     ]
    },
    {
     "p": "piscina_leste",
     "via": [
      153.7,
      33.0
     ]
    },
    {
     "p": "deck_ipe"
    }
   ]
  },
  "piscina_leste": {
   "n": "Piscina, lado do jardim",
   "xy": [
    153.7,
    37.0
   ],
   "olha": 270,
   "ir": [
    {
     "p": "piscina_sul",
     "via": [
      153.7,
      33.0
     ]
    }
   ]
  },
  "deck_ipe": {
   "n": "Deck do ipê",
   "xy": [
    147.7,
    23.6
   ],
   "olha": 70,
   "ir": [
    {
     "p": "varanda_leste",
     "via": [
      145.0,
      23.45
     ]
    },
    {
     "p": "piscina_sul",
     "via": [
      146.9,
      27.8
     ]
    }
   ]
  }
 }
};
