# Gerenciador de podcasts

A aplicação Rest foi elaborada com o objetivo de gerenciar podcasts, sem o uso de frameworks, ou seja, elaborada completamente com Node!

## Funcionalidades 

As funcionalidades da aplicação incluem:

- Listagem de podcast & episódios: pode ser acessado pelo endpoint `/api/list`, usando o verbo get apresenta todos os podcasts e seus respectivos episódios. A api retornará um JSON semelhante à esse: 

```JSON
[
    {
        "podcastName":"flow",
        "episode":"CBUM - Flow #339",
        "videoID":"pQSuUfs300",
        "categories":["saúde","esportes","bodybuilder"]
    },
    {
        "podcastName":"flow",
        "episode":"RUBENS BARRICHELLO - Flow #335",
        "videoID":"4KDGTdi0V4I",
        "categories":["esportes","corrida"]
    },
    {
        "podcastName":"Venus",
        "episode":"AleatÃ³rio",
        "videoID":"000000000",
        "categories":["programing"]
    }
]
```

- Filtro de podcasts: essa funcionalidade também usa do verbo get  e está acessível através do endpoint `/api/filter,` que deve receber um parâmetro na URL `?p=[podcast]`, onde podcast é o nome do podcast a se buscar na base de dados. A api retornará um objeto JSON semelhante a esse:

```Json
[
  {
    "podcastName": "Venus",
    "episode": "Aleatório",
    "videoID": "000000000",
    "categories": [
      "programing"
    ]
  }
]
```


## Contato do desenvolvedor

E-mail: lorran.nazareth@gmail.com 

LinkedIn: www.linkedin.com/in/lorrannazareth/