// Category aggregates from published runs and paper tables. No SQL or trajectories.
window.taskCategoryResults = {
  "counts": {
    "full": {
      "query": 410,
      "management": 190
    },
    "lite": {
      "query": 195,
      "management": 105
    }
  },
  "entries": [
    {
      "model": "Quick-BlendedIntelligence-2.0",
      "systemModel": "Claude-Opus-5.5",
      "dataset": "full",
      "category": "query",
      "testMode": "stress",
      "interactionMode": "a-interact",
      "simulator": "Claude-Opus-5.5",
      "institute": "aws_quickscience",
      "date": "2026-12-16",
      "verified": false,
      "budget": "17.85",
      "taskCount": 410,
      "counts": {
        "p1": 211,
        "p2": 90
      },
      "scores": {
        "Reward*": 42.609756097560975,
        "a-Phase1": 51.46341463414634,
        "a-Phase2": 21.951219512195124
      }
    },
    {
      "model": "Quick-BlendedIntelligence-2.0",
      "systemModel": "Claude-Opus-5.5",
      "dataset": "full",
      "category": "management",
      "testMode": "stress",
      "interactionMode": "a-interact",
      "simulator": "Claude-Opus-5.5",
      "institute": "aws_quickscience",
      "date": "2026-12-16",
      "verified": false,
      "budget": "17.88",
      "taskCount": 190,
      "counts": {
        "p1": 118,
        "p2": 74
      },
      "scores": {
        "Reward*": 55.1578947368421,
        "a-Phase1": 62.10526315789474,
        "a-Phase2": 38.94736842105263
      }
    },
    {
      "model": "sangfor-ontograph",
      "systemModel": "deepseek-v4.1-flash",
      "dataset": "full",
      "category": "query",
      "testMode": "stress",
      "interactionMode": "a-interact",
      "simulator": "gpt-6-sol",
      "institute": "sangfor",
      "date": "2026-12-08",
      "verified": false,
      "budget": "N/A",
      "taskCount": 410,
      "counts": {
        "p1": 176,
        "p2": 102
      },
      "scores": {
        "Reward*": 37.51219512195122,
        "a-Phase1": 42.926829268292686,
        "a-Phase2": 24.878048780487806
      }
    },
    {
      "model": "sangfor-ontograph",
      "systemModel": "deepseek-v4.1-flash",
      "dataset": "full",
      "category": "management",
      "testMode": "stress",
      "interactionMode": "a-interact",
      "simulator": "gpt-6-sol",
      "institute": "sangfor",
      "date": "2026-12-08",
      "verified": false,
      "budget": "N/A",
      "taskCount": 190,
      "counts": {
        "p1": 130,
        "p2": 73
      },
      "scores": {
        "Reward*": 59.42105263157895,
        "a-Phase1": 68.42105263157895,
        "a-Phase2": 38.421052631578945
      }
    },
    {
      "model": "Infosys-MARS-BIRD-Interact",
      "systemModel": "GPT-5.1",
      "dataset": "lite",
      "category": "query",
      "testMode": "stress",
      "interactionMode": "a-interact",
      "simulator": "GPT-5.1",
      "institute": "infosys",
      "date": "2026-12-04",
      "verified": false,
      "budget": "N/A",
      "taskCount": 195,
      "counts": {
        "p1": 66,
        "p2": 32
      },
      "scores": {
        "Reward*": 28.615384615384617,
        "a-Phase1": 33.84615384615385,
        "a-Phase2": 16.41025641025641
      }
    },
    {
      "model": "Infosys-MARS-BIRD-Interact",
      "systemModel": "GPT-5.1",
      "dataset": "lite",
      "category": "management",
      "testMode": "stress",
      "interactionMode": "a-interact",
      "simulator": "GPT-5.1",
      "institute": "infosys",
      "date": "2026-12-04",
      "verified": false,
      "budget": "N/A",
      "taskCount": 105,
      "counts": {
        "p1": 64,
        "p2": 35
      },
      "scores": {
        "Reward*": 52.666666666666664,
        "a-Phase1": 60.95238095238095,
        "a-Phase2": 33.333333333333336
      }
    },
    {
      "model": "openJiuwen DataSwarm",
      "systemModel": "gpt-6.2-sol",
      "dataset": "full",
      "category": "query",
      "testMode": "stress",
      "interactionMode": "a-interact",
      "simulator": "gpt-6.2-sol",
      "institute": "openjiuwen",
      "date": "2026-11-30",
      "verified": false,
      "budget": "N/A",
      "taskCount": 410,
      "counts": {
        "p1": 188,
        "p2": 113
      },
      "scores": {
        "Reward*": 40.36585365853659,
        "a-Phase1": 45.853658536585364,
        "a-Phase2": 27.5609756097561
      }
    },
    {
      "model": "openJiuwen DataSwarm",
      "systemModel": "gpt-6.2-sol",
      "dataset": "full",
      "category": "management",
      "testMode": "stress",
      "interactionMode": "a-interact",
      "simulator": "gpt-6.2-sol",
      "institute": "openjiuwen",
      "date": "2026-11-30",
      "verified": false,
      "budget": "N/A",
      "taskCount": 190,
      "counts": {
        "p1": 147,
        "p2": 94
      },
      "scores": {
        "Reward*": 69.0,
        "a-Phase1": 77.36842105263158,
        "a-Phase2": 49.473684210526315
      }
    },
    {
      "model": "QwenPaw-Data",
      "systemModel": "qwen4-max",
      "dataset": "full",
      "category": "query",
      "testMode": "stress",
      "interactionMode": "a-interact",
      "simulator": "qwen4-max",
      "institute": "qwenpaw-data",
      "date": "2026-12-01",
      "verified": false,
      "budget": "N/A",
      "taskCount": 410,
      "counts": {
        "p1": 159,
        "p2": 87
      },
      "scores": {
        "Reward*": 33.51219512195122,
        "a-Phase1": 38.78048780487805,
        "a-Phase2": 21.21951219512195
      }
    },
    {
      "model": "QwenPaw-Data",
      "systemModel": "qwen4-max",
      "dataset": "full",
      "category": "management",
      "testMode": "stress",
      "interactionMode": "a-interact",
      "simulator": "qwen4-max",
      "institute": "qwenpaw-data",
      "date": "2026-12-01",
      "verified": false,
      "budget": "N/A",
      "taskCount": 190,
      "counts": {
        "p1": 134,
        "p2": 71
      },
      "scores": {
        "Reward*": 60.578947368421055,
        "a-Phase1": 70.52631578947368,
        "a-Phase2": 37.36842105263158
      }
    },
    {
      "model": "QwenPaw-Data",
      "systemModel": "qwen3.8-max",
      "dataset": "lite",
      "category": "query",
      "testMode": "stress",
      "interactionMode": "a-interact",
      "simulator": "qwen3.8-max",
      "institute": "qwenpaw-data",
      "date": "2026-11-30",
      "verified": false,
      "budget": "N/A",
      "taskCount": 195,
      "counts": {
        "p1": 52,
        "p2": 30
      },
      "scores": {
        "Reward*": 23.28205128205128,
        "a-Phase1": 26.666666666666668,
        "a-Phase2": 15.384615384615385
      }
    },
    {
      "model": "QwenPaw-Data",
      "systemModel": "qwen3.8-max",
      "dataset": "lite",
      "category": "management",
      "testMode": "stress",
      "interactionMode": "a-interact",
      "simulator": "qwen3.8-max",
      "institute": "qwenpaw-data",
      "date": "2026-11-30",
      "verified": false,
      "budget": "N/A",
      "taskCount": 105,
      "counts": {
        "p1": 72,
        "p2": 50
      },
      "scores": {
        "Reward*": 62.285714285714285,
        "a-Phase1": 68.57142857142857,
        "a-Phase2": 47.61904761904762
      }
    },
    {
      "model": "NVIDIA Auto-Ontology",
      "systemModel": "Claude-Opus-5.5",
      "dataset": "full",
      "category": "query",
      "testMode": "stress",
      "interactionMode": "a-interact",
      "simulator": "Claude-Opus-5.5",
      "institute": "nvidia",
      "date": "2026-11-11",
      "verified": true,
      "budget": "N/A",
      "taskCount": 410,
      "counts": {"p1": 172, "p2": 102},
      "scores": {
        "a-Phase1": 41.951219512195124,
        "a-Phase2": 24.878048780487806,
        "Reward*": 36.829268292682926
      }
    },
    {
      "model": "Quick-BlendedIntelligence",
      "dataset": "full",
      "category": "query",
      "testMode": "stress",
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "aws_quickscience",
      "date": "2026-09-15",
      "verified": false,
      "budget": "N/A",
      "taskCount": 410,
      "counts": {
        "p1": 130,
        "p2": 71
      },
      "scores": {
        "a-Phase1": 31.70731707317073,
        "a-Phase2": 17.317073170731707,
        "Reward*": 27.39024390243905
      }
    },
    {
      "model": "Quick-BlendedIntelligence",
      "dataset": "full",
      "category": "management",
      "testMode": "stress",
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "aws_quickscience",
      "date": "2026-09-15",
      "verified": false,
      "budget": "N/A",
      "taskCount": 190,
      "counts": {
        "p1": 69,
        "p2": 29
      },
      "scores": {
        "a-Phase1": 36.31578947368421,
        "a-Phase2": 15.263157894736842,
        "Reward*": 30.000000000000014
      }
    },
    {
      "model": "Quick-BlendedIntelligence (Free-4)",
      "dataset": "full",
      "category": "query",
      "testMode": "free",
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "aws_quickscience",
      "date": "2026-09-15",
      "verified": false,
      "budget": "N/A",
      "taskCount": 410,
      "counts": {
        "p1": 134,
        "p2": 85
      },
      "scores": {
        "a-Phase1": 32.68292682926829,
        "a-Phase2": 20.73170731707317,
        "Reward*": 29.09756097560978
      }
    },
    {
      "model": "Quick-BlendedIntelligence (Free-4)",
      "dataset": "full",
      "category": "management",
      "testMode": "free",
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "aws_quickscience",
      "date": "2026-09-15",
      "verified": false,
      "budget": "N/A",
      "taskCount": 190,
      "counts": {
        "p1": 78,
        "p2": 38
      },
      "scores": {
        "a-Phase1": 41.05263157894737,
        "a-Phase2": 20.0,
        "Reward*": 34.73684210526318
      }
    },
    {
      "model": "Quick-BlendedIntelligence (Free-6)",
      "dataset": "full",
      "category": "query",
      "testMode": "free",
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "aws_quickscience",
      "date": "2026-09-15",
      "verified": false,
      "budget": "N/A",
      "taskCount": 410,
      "counts": {
        "p1": 134,
        "p2": 81
      },
      "scores": {
        "a-Phase1": 32.68292682926829,
        "a-Phase2": 19.75609756097561,
        "Reward*": 28.80487804878052
      }
    },
    {
      "model": "Quick-BlendedIntelligence (Free-6)",
      "dataset": "full",
      "category": "management",
      "testMode": "free",
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "aws_quickscience",
      "date": "2026-09-15",
      "verified": false,
      "budget": "N/A",
      "taskCount": 190,
      "counts": {
        "p1": 78,
        "p2": 40
      },
      "scores": {
        "a-Phase1": 41.05263157894737,
        "a-Phase2": 21.05263157894737,
        "Reward*": 35.052631578947384
      }
    },
    {
      "model": "MERIT + GPT-5.4",
      "dataset": "full",
      "category": "query",
      "testMode": "stress",
      "interactionMode": "a-interact",
      "simulator": "GPT-4o",
      "institute": "snowflake_logo",
      "date": "2026-05-22",
      "verified": false,
      "budget": "N/A",
      "taskCount": 410,
      "counts": {
        "p1": 107,
        "p2": 67
      },
      "scores": {
        "a-Phase1": 26.097560975609756,
        "a-Phase2": 16.341463414634145,
        "Reward*": 23.170731707317092
      }
    },
    {
      "model": "MERIT + GPT-5.4",
      "dataset": "full",
      "category": "management",
      "testMode": "stress",
      "interactionMode": "a-interact",
      "simulator": "GPT-4o",
      "institute": "snowflake_logo",
      "date": "2026-05-22",
      "verified": false,
      "budget": "N/A",
      "taskCount": 190,
      "counts": {
        "p1": 121,
        "p2": 69
      },
      "scores": {
        "a-Phase1": 63.68421052631579,
        "a-Phase2": 36.31578947368421,
        "Reward*": 55.473684210526365
      }
    },
    {
      "model": "MERIT + Claude-Opus-4.6",
      "dataset": "full",
      "category": "query",
      "testMode": "stress",
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "snowflake_logo",
      "date": "2026-05-22",
      "verified": false,
      "budget": "N/A",
      "taskCount": 410,
      "counts": {
        "p1": 92,
        "p2": 66
      },
      "scores": {
        "a-Phase1": 22.4390243902439,
        "a-Phase2": 16.097560975609756,
        "Reward*": 20.536585365853668
      }
    },
    {
      "model": "MERIT + Claude-Opus-4.6",
      "dataset": "full",
      "category": "management",
      "testMode": "stress",
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "snowflake_logo",
      "date": "2026-05-22",
      "verified": false,
      "budget": "N/A",
      "taskCount": 190,
      "counts": {
        "p1": 105,
        "p2": 59
      },
      "scores": {
        "a-Phase1": 55.26315789473684,
        "a-Phase2": 31.05263157894737,
        "Reward*": 48.000000000000036
      }
    },
    {
      "model": "Agent2Workflow",
      "dataset": "lite",
      "category": "query",
      "testMode": "stress",
      "interactionMode": "a-interact",
      "simulator": "Gemini-3-Flash-Preview",
      "institute": "ds_nlp",
      "date": "2026-10-03",
      "verified": false,
      "budget": "N/A",
      "taskCount": 195,
      "counts": {
        "p1": 41,
        "p2": 21
      },
      "scores": {
        "a-Phase1": 21.025641025641026,
        "a-Phase2": 10.76923076923077,
        "Reward*": 17.948717948717942
      }
    },
    {
      "model": "Agent2Workflow",
      "dataset": "lite",
      "category": "management",
      "testMode": "stress",
      "interactionMode": "a-interact",
      "simulator": "Gemini-3-Flash-Preview",
      "institute": "ds_nlp",
      "date": "2026-10-03",
      "verified": false,
      "budget": "N/A",
      "taskCount": 105,
      "counts": {
        "p1": 63,
        "p2": 44
      },
      "scores": {
        "a-Phase1": 60.0,
        "a-Phase2": 41.904761904761905,
        "Reward*": 54.5714285714286
      }
    },
    {
      "model": "AIDBS-DataAgent",
      "dataset": "full",
      "category": "query",
      "testMode": "stress",
      "interactionMode": "a-interact",
      "simulator": "GPT-5.6-Luna",
      "institute": "alibabacloud-color",
      "date": "2026-10-27",
      "verified": false,
      "budget": "N/A",
      "taskCount": 410,
      "counts": {
        "p1": 152,
        "p2": 96
      },
      "scores": {
        "a-Phase1": 37.073170731707314,
        "a-Phase2": 23.414634146341463,
        "Reward*": 32.97560975609757
      }
    },
    {
      "model": "AIDBS-DataAgent",
      "dataset": "full",
      "category": "management",
      "testMode": "stress",
      "interactionMode": "a-interact",
      "simulator": "GPT-5.6-Luna",
      "institute": "alibabacloud-color",
      "date": "2026-10-27",
      "verified": false,
      "budget": "N/A",
      "taskCount": 190,
      "counts": {
        "p1": 102,
        "p2": 55
      },
      "scores": {
        "a-Phase1": 53.68421052631579,
        "a-Phase2": 28.94736842105263,
        "Reward*": 46.26315789473689
      }
    },
    {
      "model": "Claude-Opus-4.6",
      "dataset": "full",
      "category": "query",
      "testModes": [
        "free",
        "stress"
      ],
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "anthropic",
      "date": "2026-02-17",
      "verified": false,
      "budget": "N/A",
      "taskCount": 410,
      "counts": {
        "p1": 80,
        "p2": 50
      },
      "scores": {
        "a-Phase1": 19.51219512195122,
        "a-Phase2": 12.195121951219512,
        "Reward*": 17.317073170731707
      }
    },
    {
      "model": "Claude-Opus-4.6",
      "dataset": "full",
      "category": "management",
      "testModes": [
        "free",
        "stress"
      ],
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "anthropic",
      "date": "2026-02-17",
      "verified": false,
      "budget": "N/A",
      "taskCount": 190,
      "counts": {
        "p1": 118,
        "p2": 55
      },
      "scores": {
        "a-Phase1": 62.10526315789474,
        "a-Phase2": 28.94736842105263,
        "Reward*": 52.1578947368421
      }
    },
    {
      "model": "Kimi-2.5",
      "dataset": "full",
      "category": "query",
      "testModes": [
        "free",
        "stress"
      ],
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "kimi",
      "date": "2026-02-17",
      "verified": false,
      "budget": "N/A",
      "taskCount": 410,
      "counts": {
        "p1": 73,
        "p2": 40
      },
      "scores": {
        "a-Phase1": 17.804878048780488,
        "a-Phase2": 9.75609756097561,
        "Reward*": 15.390243902439023
      }
    },
    {
      "model": "Kimi-2.5",
      "dataset": "full",
      "category": "management",
      "testModes": [
        "free",
        "stress"
      ],
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "kimi",
      "date": "2026-02-17",
      "verified": false,
      "budget": "N/A",
      "taskCount": 190,
      "counts": {
        "p1": 96,
        "p2": 24
      },
      "scores": {
        "a-Phase1": 50.526315789473685,
        "a-Phase2": 12.631578947368421,
        "Reward*": 39.1578947368421
      }
    },
    {
      "model": "GLM-4.7",
      "dataset": "full",
      "category": "query",
      "testModes": [
        "free",
        "stress"
      ],
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "zai",
      "date": "2026-02-17",
      "verified": false,
      "budget": "N/A",
      "taskCount": 410,
      "counts": {
        "p1": 64,
        "p2": 34
      },
      "scores": {
        "a-Phase1": 15.609756097560975,
        "a-Phase2": 8.292682926829269,
        "Reward*": 13.414634146341463
      }
    },
    {
      "model": "GLM-4.7",
      "dataset": "full",
      "category": "management",
      "testModes": [
        "free",
        "stress"
      ],
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "zai",
      "date": "2026-02-17",
      "verified": false,
      "budget": "N/A",
      "taskCount": 190,
      "counts": {
        "p1": 91,
        "p2": 16
      },
      "scores": {
        "a-Phase1": 47.89473684210526,
        "a-Phase2": 8.421052631578947,
        "Reward*": 36.05263157894737
      }
    },
    {
      "model": "MiniMax-M2.1",
      "dataset": "full",
      "category": "query",
      "testModes": [
        "free",
        "stress"
      ],
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "minimax",
      "date": "2026-02-17",
      "verified": false,
      "budget": "N/A",
      "taskCount": 410,
      "counts": {
        "p1": 54,
        "p2": 29
      },
      "scores": {
        "a-Phase1": 13.170731707317072,
        "a-Phase2": 7.073170731707317,
        "Reward*": 11.341463414634147
      }
    },
    {
      "model": "MiniMax-M2.1",
      "dataset": "full",
      "category": "management",
      "testModes": [
        "free",
        "stress"
      ],
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "minimax",
      "date": "2026-02-17",
      "verified": false,
      "budget": "N/A",
      "taskCount": 190,
      "counts": {
        "p1": 95,
        "p2": 33
      },
      "scores": {
        "a-Phase1": 50.0,
        "a-Phase2": 17.36842105263158,
        "Reward*": 40.21052631578948
      }
    },
    {
      "model": "Qwen3-Coder-30B",
      "dataset": "full",
      "category": "query",
      "testModes": [
        "free",
        "stress"
      ],
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "qwen",
      "date": "2026-02-02",
      "verified": false,
      "budget": "N/A",
      "taskCount": 410,
      "counts": {
        "p1": 36,
        "p2": 18
      },
      "scores": {
        "a-Phase1": 8.78048780487805,
        "a-Phase2": 4.390243902439025,
        "Reward*": 7.463414634146342
      }
    },
    {
      "model": "Qwen3-Coder-30B",
      "dataset": "full",
      "category": "management",
      "testModes": [
        "free",
        "stress"
      ],
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "qwen",
      "date": "2026-02-02",
      "verified": false,
      "budget": "N/A",
      "taskCount": 190,
      "counts": {
        "p1": 73,
        "p2": 17
      },
      "scores": {
        "a-Phase1": 38.421052631578945,
        "a-Phase2": 8.947368421052632,
        "Reward*": 29.57894736842105
      }
    },
    {
      "model": "Llama-3.1-70B",
      "dataset": "full",
      "category": "query",
      "testModes": [
        "free",
        "stress"
      ],
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "meta",
      "date": "2026-02-02",
      "verified": false,
      "budget": "N/A",
      "taskCount": 410,
      "counts": {
        "p1": 25,
        "p2": 11
      },
      "scores": {
        "a-Phase1": 6.097560975609756,
        "a-Phase2": 2.682926829268293,
        "Reward*": 5.073170731707317
      }
    },
    {
      "model": "Llama-3.1-70B",
      "dataset": "full",
      "category": "management",
      "testModes": [
        "free",
        "stress"
      ],
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "meta",
      "date": "2026-02-02",
      "verified": false,
      "budget": "N/A",
      "taskCount": 190,
      "counts": {
        "p1": 66,
        "p2": 14
      },
      "scores": {
        "a-Phase1": 34.73684210526316,
        "a-Phase2": 7.368421052631579,
        "Reward*": 26.526315789473685
      }
    },
    {
      "model": "Qwen3-14B",
      "dataset": "full",
      "category": "query",
      "testModes": [
        "free",
        "stress"
      ],
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "qwen",
      "date": "2026-02-02",
      "verified": false,
      "budget": "N/A",
      "taskCount": 410,
      "counts": {
        "p1": 23,
        "p2": 13
      },
      "scores": {
        "a-Phase1": 5.609756097560975,
        "a-Phase2": 3.1707317073170733,
        "Reward*": 4.878048780487804
      }
    },
    {
      "model": "Qwen3-14B",
      "dataset": "full",
      "category": "management",
      "testModes": [
        "free",
        "stress"
      ],
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "qwen",
      "date": "2026-02-02",
      "verified": false,
      "budget": "N/A",
      "taskCount": 190,
      "counts": {
        "p1": 60,
        "p2": 30
      },
      "scores": {
        "a-Phase1": 31.57894736842105,
        "a-Phase2": 15.789473684210526,
        "Reward*": 26.842105263157894
      }
    },
    {
      "model": "Qwen3-8B",
      "dataset": "full",
      "category": "query",
      "testModes": [
        "free",
        "stress"
      ],
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "qwen",
      "date": "2026-02-02",
      "verified": false,
      "budget": "N/A",
      "taskCount": 410,
      "counts": {
        "p1": 28,
        "p2": 12
      },
      "scores": {
        "a-Phase1": 6.829268292682927,
        "a-Phase2": 2.926829268292683,
        "Reward*": 5.6585365853658525
      }
    },
    {
      "model": "Qwen3-8B",
      "dataset": "full",
      "category": "management",
      "testModes": [
        "free",
        "stress"
      ],
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "qwen",
      "date": "2026-02-02",
      "verified": false,
      "budget": "N/A",
      "taskCount": 190,
      "counts": {
        "p1": 59,
        "p2": 17
      },
      "scores": {
        "a-Phase1": 31.05263157894737,
        "a-Phase2": 8.947368421052632,
        "Reward*": 24.42105263157895
      }
    },
    {
      "model": "Qwen3-32B",
      "dataset": "full",
      "category": "query",
      "testModes": [
        "free",
        "stress"
      ],
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "qwen",
      "date": "2026-02-02",
      "verified": false,
      "budget": "N/A",
      "taskCount": 410,
      "counts": {
        "p1": 20,
        "p2": 7
      },
      "scores": {
        "a-Phase1": 4.878048780487805,
        "a-Phase2": 1.7073170731707317,
        "Reward*": 3.9268292682926833
      }
    },
    {
      "model": "Qwen3-32B",
      "dataset": "full",
      "category": "management",
      "testModes": [
        "free",
        "stress"
      ],
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "qwen",
      "date": "2026-02-02",
      "verified": false,
      "budget": "N/A",
      "taskCount": 190,
      "counts": {
        "p1": 47,
        "p2": 12
      },
      "scores": {
        "a-Phase1": 24.736842105263158,
        "a-Phase2": 6.315789473684211,
        "Reward*": 19.210526315789473
      }
    },
    {
      "model": "Llama-3.1-8B",
      "dataset": "full",
      "category": "query",
      "testModes": [
        "free",
        "stress"
      ],
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "meta",
      "date": "2026-02-02",
      "verified": false,
      "budget": "N/A",
      "taskCount": 394,
      "counts": {
        "p1": 1,
        "p2": 1
      },
      "scores": {
        "a-Phase1": 0.25380710659898476,
        "a-Phase2": 0.25380710659898476,
        "Reward*": 0.25380710659898476
      }
    },
    {
      "model": "Llama-3.1-8B",
      "dataset": "full",
      "category": "management",
      "testModes": [
        "free",
        "stress"
      ],
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "meta",
      "date": "2026-02-02",
      "verified": false,
      "budget": "N/A",
      "taskCount": 184,
      "counts": {
        "p1": 16,
        "p2": 3
      },
      "scores": {
        "a-Phase1": 8.695652173913043,
        "a-Phase2": 1.6304347826086956,
        "Reward*": 6.576086956521739
      }
    },
    {
      "model": "GPT-4o",
      "dataset": "full",
      "category": "query",
      "testModes": [
        "free",
        "stress"
      ],
      "interactionMode": "a-interact",
      "simulator": "GPT-4o",
      "institute": "openai",
      "date": "2025-08-22",
      "verified": false,
      "budget": "N/A",
      "taskCount": 408,
      "counts": {
        "p1": 39,
        "p2": 21
      },
      "scores": {
        "a-Phase1": 9.558823529411764,
        "a-Phase2": 5.147058823529412,
        "Reward*": 8.235294117647058
      }
    },
    {
      "model": "GPT-4o",
      "dataset": "full",
      "category": "management",
      "testModes": [
        "free",
        "stress"
      ],
      "interactionMode": "a-interact",
      "simulator": "GPT-4o",
      "institute": "openai",
      "date": "2025-08-22",
      "verified": false,
      "budget": "N/A",
      "taskCount": 192,
      "counts": {
        "p1": 87,
        "p2": 26
      },
      "scores": {
        "a-Phase1": 45.3125,
        "a-Phase2": 13.541666666666666,
        "Reward*": 35.78125
      }
    },
    {
      "model": "Qwen-3-235B",
      "dataset": "full",
      "category": "query",
      "testModes": [
        "free",
        "stress"
      ],
      "interactionMode": "a-interact",
      "simulator": "GPT-4o",
      "institute": "qwen",
      "date": "2025-08-22",
      "verified": false,
      "budget": "N/A",
      "taskCount": 408,
      "counts": {
        "p1": 36,
        "p2": 22
      },
      "scores": {
        "a-Phase1": 8.823529411764707,
        "a-Phase2": 5.392156862745098,
        "Reward*": 7.7941176470588225
      }
    },
    {
      "model": "Qwen-3-235B",
      "dataset": "full",
      "category": "management",
      "testModes": [
        "free",
        "stress"
      ],
      "interactionMode": "a-interact",
      "simulator": "GPT-4o",
      "institute": "qwen",
      "date": "2025-08-22",
      "verified": false,
      "budget": "N/A",
      "taskCount": 192,
      "counts": {
        "p1": 77,
        "p2": 38
      },
      "scores": {
        "a-Phase1": 40.104166666666664,
        "a-Phase2": 19.791666666666668,
        "Reward*": 34.010416666666664
      }
    },
    {
      "model": "Gemini-2.0-Flash",
      "dataset": "full",
      "category": "query",
      "testModes": [
        "free",
        "stress"
      ],
      "interactionMode": "a-interact",
      "simulator": "GPT-4o",
      "institute": "google",
      "date": "2025-08-22",
      "verified": false,
      "budget": "N/A",
      "taskCount": 408,
      "counts": {
        "p1": 33,
        "p2": 17
      },
      "scores": {
        "a-Phase1": 8.088235294117647,
        "a-Phase2": 4.166666666666667,
        "Reward*": 6.9117647058823515
      }
    },
    {
      "model": "Gemini-2.0-Flash",
      "dataset": "full",
      "category": "management",
      "testModes": [
        "free",
        "stress"
      ],
      "interactionMode": "a-interact",
      "simulator": "GPT-4o",
      "institute": "google",
      "date": "2025-08-22",
      "verified": false,
      "budget": "N/A",
      "taskCount": 192,
      "counts": {
        "p1": 75,
        "p2": 31
      },
      "scores": {
        "a-Phase1": 39.0625,
        "a-Phase2": 16.145833333333332,
        "Reward*": 32.1875
      }
    },
    {
      "model": "Claude-Opus-4.6",
      "dataset": "lite",
      "category": "query",
      "testModes": [
        "free",
        "stress"
      ],
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "anthropic",
      "date": "2026-02-17",
      "verified": false,
      "budget": "N/A",
      "taskCount": 195,
      "counts": {
        "p1": 47,
        "p2": 29
      },
      "scores": {
        "a-Phase1": 24.102564102564102,
        "a-Phase2": 14.871794871794872,
        "Reward*": 21.33333333333333
      }
    },
    {
      "model": "Claude-Opus-4.6",
      "dataset": "lite",
      "category": "management",
      "testModes": [
        "free",
        "stress"
      ],
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "anthropic",
      "date": "2026-02-17",
      "verified": false,
      "budget": "N/A",
      "taskCount": 105,
      "counts": {
        "p1": 62,
        "p2": 43
      },
      "scores": {
        "a-Phase1": 59.04761904761905,
        "a-Phase2": 40.95238095238095,
        "Reward*": 53.61904761904762
      }
    },
    {
      "model": "Kimi-2.5",
      "dataset": "lite",
      "category": "query",
      "testModes": [
        "free",
        "stress"
      ],
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "kimi",
      "date": "2026-02-17",
      "verified": false,
      "budget": "N/A",
      "taskCount": 195,
      "counts": {
        "p1": 34,
        "p2": 20
      },
      "scores": {
        "a-Phase1": 17.435897435897434,
        "a-Phase2": 10.256410256410257,
        "Reward*": 15.28205128205128
      }
    },
    {
      "model": "Kimi-2.5",
      "dataset": "lite",
      "category": "management",
      "testModes": [
        "free",
        "stress"
      ],
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "kimi",
      "date": "2026-02-17",
      "verified": false,
      "budget": "N/A",
      "taskCount": 105,
      "counts": {
        "p1": 48,
        "p2": 14
      },
      "scores": {
        "a-Phase1": 45.714285714285715,
        "a-Phase2": 13.333333333333334,
        "Reward*": 35.99999999999999
      }
    },
    {
      "model": "GLM-4.7",
      "dataset": "lite",
      "category": "query",
      "testModes": [
        "free",
        "stress"
      ],
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "zai",
      "date": "2026-02-17",
      "verified": false,
      "budget": "N/A",
      "taskCount": 195,
      "counts": {
        "p1": 39,
        "p2": 20
      },
      "scores": {
        "a-Phase1": 20.0,
        "a-Phase2": 10.256410256410257,
        "Reward*": 17.076923076923073
      }
    },
    {
      "model": "GLM-4.7",
      "dataset": "lite",
      "category": "management",
      "testModes": [
        "free",
        "stress"
      ],
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "zai",
      "date": "2026-02-17",
      "verified": false,
      "budget": "N/A",
      "taskCount": 105,
      "counts": {
        "p1": 48,
        "p2": 7
      },
      "scores": {
        "a-Phase1": 45.714285714285715,
        "a-Phase2": 6.666666666666667,
        "Reward*": 33.99999999999999
      }
    },
    {
      "model": "MiniMax-M2.1",
      "dataset": "lite",
      "category": "query",
      "testModes": [
        "free",
        "stress"
      ],
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "minimax",
      "date": "2026-02-17",
      "verified": false,
      "budget": "N/A",
      "taskCount": 195,
      "counts": {
        "p1": 33,
        "p2": 15
      },
      "scores": {
        "a-Phase1": 16.923076923076923,
        "a-Phase2": 7.6923076923076925,
        "Reward*": 14.153846153846153
      }
    },
    {
      "model": "MiniMax-M2.1",
      "dataset": "lite",
      "category": "management",
      "testModes": [
        "free",
        "stress"
      ],
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "minimax",
      "date": "2026-02-17",
      "verified": false,
      "budget": "N/A",
      "taskCount": 105,
      "counts": {
        "p1": 52,
        "p2": 24
      },
      "scores": {
        "a-Phase1": 49.523809523809526,
        "a-Phase2": 22.857142857142858,
        "Reward*": 41.52380952380952
      }
    },
    {
      "model": "NVIDIA Auto-Ontology",
      "systemModel": "Claude-Opus-4.8",
      "dataset": "full",
      "category": "query",
      "testMode": "stress",
      "interactionMode": "c-interact",
      "simulator": "Claude-Opus-4.8",
      "institute": "nvidia",
      "date": "2026-10-21",
      "verified": true,
      "budget": "N/A",
      "taskCount": 410,
      "scores": {
        "Reward*": 29.390243902439046,
        "Phase1-amb": 28.536585365853657,
        "Phase1-debug": 33.90243902439025,
        "Phase2-FU": 20.975609756097562,
        "Phase2-debug": 23.170731707317074
      }
    },
    {
      "model": "AtScale Semantic Layer",
      "systemModel": "Gemini-3.1-Pro",
      "dataset": "full",
      "category": "query",
      "testMode": "stress",
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "atscale",
      "date": "2026-11-12",
      "verified": true,
      "semanticLayer": true,
      "budget": "N/A",
      "taskCount": 410,
      "scores": {
        "a-Phase1": 55.609756097560975,
        "a-Phase2": 32.926829268292686,
        "Reward*": 48.80487804878049
      }
    },
    {
      "model": "AtScale Semantic Layer",
      "systemModel": "Claude-Sonnet-5",
      "dataset": "full",
      "category": "query",
      "testMode": "stress",
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "atscale",
      "date": "2026-11-14",
      "verified": false,
      "semanticLayer": true,
      "budget": "N/A",
      "taskCount": 410,
      "scores": {
        "a-Phase1": 50.24390243902439,
        "a-Phase2": 33.65853658536585,
        "Reward*": 45.26829268292683
      }
    },
    {
      "model": "AtScale Semantic Layer",
      "systemModel": "Claude-Opus-4.6",
      "dataset": "full",
      "category": "query",
      "testMode": "stress",
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "atscale",
      "date": "2026-11-12",
      "verified": false,
      "semanticLayer": true,
      "budget": "N/A",
      "taskCount": 410,
      "scores": {
        "a-Phase1": 49.75609756097561,
        "a-Phase2": 32.4390243902439,
        "Reward*": 44.56097560975609
      }
    },
    {
      "model": "AtScale Semantic Layer",
      "systemModel": "GPT-5",
      "dataset": "full",
      "category": "query",
      "testMode": "stress",
      "interactionMode": "a-interact",
      "simulator": "GPT-4o",
      "institute": "atscale",
      "date": "2026-11-12",
      "verified": false,
      "semanticLayer": true,
      "budget": "N/A",
      "taskCount": 410,
      "scores": {
        "a-Phase1": 45.12195121951219,
        "a-Phase2": 27.073170731707318,
        "Reward*": 39.707317073170735
      }
    },
    {
      "model": "AtScale Semantic Layer",
      "systemModel": "Kimi-2.5",
      "dataset": "full",
      "category": "query",
      "testMode": "stress",
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "atscale",
      "date": "2026-11-12",
      "verified": false,
      "semanticLayer": true,
      "budget": "N/A",
      "taskCount": 410,
      "scores": {
        "a-Phase1": 43.170731707317074,
        "a-Phase2": 23.65853658536585,
        "Reward*": 37.3170731707317
      }
    },
    {
      "model": "AtScale Semantic Layer",
      "systemModel": "Gemini-3.1-Pro",
      "dataset": "full",
      "category": "management",
      "testMode": "stress",
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "atscale",
      "date": "2026-11-12",
      "verified": true,
      "semanticLayer": true,
      "budget": "N/A",
      "taskCount": 190,
      "scores": {
        "a-Phase1": 49.473684210526315,
        "a-Phase2": 20.0,
        "Reward*": 40.63157894736842
      }
    },
    {
      "model": "AtScale Semantic Layer",
      "systemModel": "Claude-Sonnet-5",
      "dataset": "full",
      "category": "management",
      "testMode": "stress",
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "atscale",
      "date": "2026-11-14",
      "verified": false,
      "semanticLayer": true,
      "budget": "N/A",
      "taskCount": 190,
      "scores": {
        "a-Phase1": 45.26315789473684,
        "a-Phase2": 22.63157894736842,
        "Reward*": 38.47368421052631
      }
    },
    {
      "model": "AtScale Semantic Layer",
      "systemModel": "Claude-Opus-4.6",
      "dataset": "full",
      "category": "management",
      "testMode": "stress",
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "atscale",
      "date": "2026-11-12",
      "verified": false,
      "semanticLayer": true,
      "budget": "N/A",
      "taskCount": 190,
      "scores": {
        "a-Phase1": 41.05263157894736,
        "a-Phase2": 21.052631578947366,
        "Reward*": 35.05263157894736
      }
    },
    {
      "model": "AtScale Semantic Layer",
      "systemModel": "GPT-5",
      "dataset": "full",
      "category": "management",
      "testMode": "stress",
      "interactionMode": "a-interact",
      "simulator": "GPT-4o",
      "institute": "atscale",
      "date": "2026-11-12",
      "verified": false,
      "semanticLayer": true,
      "budget": "N/A",
      "taskCount": 190,
      "scores": {
        "a-Phase1": 42.10526315789473,
        "a-Phase2": 22.105263157894736,
        "Reward*": 36.10526315789473
      }
    },
    {
      "model": "AtScale Semantic Layer",
      "systemModel": "Kimi-2.5",
      "dataset": "full",
      "category": "management",
      "testMode": "stress",
      "interactionMode": "a-interact",
      "simulator": "Claude-Haiku-4-5",
      "institute": "atscale",
      "date": "2026-11-12",
      "verified": false,
      "semanticLayer": true,
      "budget": "N/A",
      "taskCount": 190,
      "scores": {
        "a-Phase1": 40.0,
        "a-Phase2": 16.842105263157894,
        "Reward*": 33.05263157894736
      }
    }
  ],
  "paperBaselines": [
    {
      "model": "GPT-5",
      "dataset": "full",
      "category": "query",
      "simulator": "GPT-4o",
      "interactionMode": "c-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "openai",
      "date": "2025-08-22",
      "table": 2,
      "scores": {
        "Phase1-amb": 9.49,
        "Phase1-debug": 9.49,
        "Phase2-FU": 5.6,
        "Phase2-debug": 5.84,
        "Reward*": 8.371
      }
    },
    {
      "model": "GPT-5",
      "dataset": "full",
      "category": "management",
      "simulator": "GPT-4o",
      "interactionMode": "c-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "openai",
      "date": "2025-08-22",
      "table": 2,
      "scores": {
        "Phase1-amb": 23.279999999999998,
        "Phase1-debug": 25.4,
        "Phase2-FU": 14.280000000000001,
        "Phase2-debug": 14.81,
        "Reward*": 21.746
      }
    },
    {
      "model": "Claude-3.7-Sonnet",
      "dataset": "full",
      "category": "query",
      "simulator": "GPT-4o",
      "interactionMode": "c-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "anthropic",
      "date": "2025-08-22",
      "table": 2,
      "scores": {
        "Phase1-amb": 6.090000000000001,
        "Phase1-debug": 10.71,
        "Phase2-FU": 4.13,
        "Phase2-debug": 4.62,
        "Reward*": 7.909999999999998
      }
    },
    {
      "model": "Claude-3.7-Sonnet",
      "dataset": "full",
      "category": "management",
      "simulator": "GPT-4o",
      "interactionMode": "c-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "anthropic",
      "date": "2025-08-22",
      "table": 2,
      "scores": {
        "Phase1-amb": 26.45,
        "Phase1-debug": 33.86,
        "Phase2-FU": 13.229999999999999,
        "Phase2-debug": 16.4,
        "Reward*": 26.822999999999997
      }
    },
    {
      "model": "DeepSeek-Chat-V3.1",
      "dataset": "full",
      "category": "query",
      "simulator": "GPT-4o",
      "interactionMode": "c-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "deepseek",
      "date": "2025-08-22",
      "table": 2,
      "scores": {
        "Phase1-amb": 10.709999999999999,
        "Phase1-debug": 11.44,
        "Phase2-FU": 4.38,
        "Phase2-debug": 4.62,
        "Reward*": 9.223999999999998
      }
    },
    {
      "model": "DeepSeek-Chat-V3.1",
      "dataset": "full",
      "category": "management",
      "simulator": "GPT-4o",
      "interactionMode": "c-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "deepseek",
      "date": "2025-08-22",
      "table": 2,
      "scores": {
        "Phase1-amb": 30.689999999999998,
        "Phase1-debug": 33.86,
        "Phase2-FU": 15.87,
        "Phase2-debug": 16.93,
        "Reward*": 28.040999999999997
      }
    },
    {
      "model": "Qwen-3-Coder-480B",
      "dataset": "full",
      "category": "query",
      "simulator": "GPT-4o",
      "interactionMode": "c-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "qwen",
      "date": "2025-08-22",
      "table": 2,
      "scores": {
        "Phase1-amb": 13.620000000000001,
        "Phase1-debug": 16.3,
        "Phase2-FU": 7.06,
        "Phase2-debug": 8.03,
        "Reward*": 13.186
      }
    },
    {
      "model": "Qwen-3-Coder-480B",
      "dataset": "full",
      "category": "management",
      "simulator": "GPT-4o",
      "interactionMode": "c-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "qwen",
      "date": "2025-08-22",
      "table": 2,
      "scores": {
        "Phase1-amb": 29.1,
        "Phase1-debug": 34.39,
        "Phase2-FU": 12.7,
        "Phase2-debug": 16.93,
        "Reward*": 27.671
      }
    },
    {
      "model": "Claude-Sonnet-4",
      "dataset": "full",
      "category": "query",
      "simulator": "GPT-4o",
      "interactionMode": "c-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "anthropic",
      "date": "2025-08-22",
      "table": 2,
      "scores": {
        "Phase1-amb": 11.189999999999998,
        "Phase1-debug": 16.06,
        "Phase2-FU": 9.24,
        "Phase2-debug": 10.46,
        "Reward*": 13.283999999999999
      }
    },
    {
      "model": "Claude-Sonnet-4",
      "dataset": "full",
      "category": "management",
      "simulator": "GPT-4o",
      "interactionMode": "c-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "anthropic",
      "date": "2025-08-22",
      "table": 2,
      "scores": {
        "Phase1-amb": 25.4,
        "Phase1-debug": 35.98,
        "Phase2-FU": 18.52,
        "Phase2-debug": 22.22,
        "Reward*": 29.365999999999996
      }
    },
    {
      "model": "O3-Mini",
      "dataset": "full",
      "category": "query",
      "simulator": "GPT-4o",
      "interactionMode": "c-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "openai_reasoning",
      "date": "2025-08-22",
      "table": 2,
      "scores": {
        "Phase1-amb": 14.840000000000002,
        "Phase1-debug": 17.76,
        "Phase2-FU": 10.709999999999999,
        "Phase2-debug": 11.44,
        "Reward*": 15.207
      }
    },
    {
      "model": "O3-Mini",
      "dataset": "full",
      "category": "management",
      "simulator": "GPT-4o",
      "interactionMode": "c-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "openai_reasoning",
      "date": "2025-08-22",
      "table": 2,
      "scores": {
        "Phase1-amb": 26.46,
        "Phase1-debug": 37.57,
        "Phase2-FU": 21.169999999999998,
        "Phase2-debug": 25.4,
        "Reward*": 31.273999999999994
      }
    },
    {
      "model": "Gemini-2.5-Pro",
      "dataset": "full",
      "category": "query",
      "simulator": "GPT-4o",
      "interactionMode": "c-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "google",
      "date": "2025-08-22",
      "table": 2,
      "scores": {
        "Phase1-amb": 14.350000000000001,
        "Phase1-debug": 18.73,
        "Phase2-FU": 11.19,
        "Phase2-debug": 12.41,
        "Reward*": 15.836
      }
    },
    {
      "model": "Gemini-2.5-Pro",
      "dataset": "full",
      "category": "management",
      "simulator": "GPT-4o",
      "interactionMode": "c-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "google",
      "date": "2025-08-22",
      "table": 2,
      "scores": {
        "Phase1-amb": 28.569999999999997,
        "Phase1-debug": 38.62,
        "Phase2-FU": 19.580000000000002,
        "Phase2-debug": 24.87,
        "Reward*": 31.956
      }
    },
    {
      "model": "Qwen-3-Coder-480B",
      "dataset": "full",
      "category": "query",
      "simulator": "GPT-4o",
      "interactionMode": "a-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "qwen",
      "date": "2025-08-22",
      "table": 2,
      "scores": {
        "a-Phase1": 8.05,
        "a-Phase2": 3.9,
        "Reward*": 6.805
      }
    },
    {
      "model": "Qwen-3-Coder-480B",
      "dataset": "full",
      "category": "management",
      "simulator": "GPT-4o",
      "interactionMode": "a-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "qwen",
      "date": "2025-08-22",
      "table": 2,
      "scores": {
        "a-Phase1": 24.74,
        "a-Phase2": 4.74,
        "Reward*": 18.74
      }
    },
    {
      "model": "DeepSeek-Chat-V3.1",
      "dataset": "full",
      "category": "query",
      "simulator": "GPT-4o",
      "interactionMode": "a-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "deepseek",
      "date": "2025-08-22",
      "table": 2,
      "scores": {
        "a-Phase1": 10.49,
        "a-Phase2": 4.63,
        "Reward*": 8.732
      }
    },
    {
      "model": "DeepSeek-Chat-V3.1",
      "dataset": "full",
      "category": "management",
      "simulator": "GPT-4o",
      "interactionMode": "a-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "deepseek",
      "date": "2025-08-22",
      "table": 2,
      "scores": {
        "a-Phase1": 31.58,
        "a-Phase2": 5.26,
        "Reward*": 23.683999999999997
      }
    },
    {
      "model": "O3-Mini",
      "dataset": "full",
      "category": "query",
      "simulator": "GPT-4o",
      "interactionMode": "a-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "openai_reasoning",
      "date": "2025-08-22",
      "table": 2,
      "scores": {
        "a-Phase1": 12.2,
        "a-Phase2": 5.85,
        "Reward*": 10.294999999999998
      }
    },
    {
      "model": "O3-Mini",
      "dataset": "full",
      "category": "management",
      "simulator": "GPT-4o",
      "interactionMode": "a-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "openai_reasoning",
      "date": "2025-08-22",
      "table": 2,
      "scores": {
        "a-Phase1": 36.32,
        "a-Phase2": 14.21,
        "Reward*": 29.686999999999998
      }
    },
    {
      "model": "Gemini-2-5-Pro",
      "dataset": "full",
      "category": "query",
      "simulator": "GPT-4o",
      "interactionMode": "a-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "google",
      "date": "2025-08-22",
      "table": 2,
      "scores": {
        "a-Phase1": 10.49,
        "a-Phase2": 5.85,
        "Reward*": 9.097999999999999
      }
    },
    {
      "model": "Gemini-2-5-Pro",
      "dataset": "full",
      "category": "management",
      "simulator": "GPT-4o",
      "interactionMode": "a-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "google",
      "date": "2025-08-22",
      "table": 2,
      "scores": {
        "a-Phase1": 41.58,
        "a-Phase2": 20.0,
        "Reward*": 35.105999999999995
      }
    },
    {
      "model": "Claude-3.7-Sonnet",
      "dataset": "full",
      "category": "query",
      "simulator": "GPT-4o",
      "interactionMode": "a-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "anthropic",
      "date": "2025-08-22",
      "table": 2,
      "scores": {
        "a-Phase1": 11.46,
        "a-Phase2": 5.61,
        "Reward*": 9.705
      }
    },
    {
      "model": "Claude-3.7-Sonnet",
      "dataset": "full",
      "category": "management",
      "simulator": "GPT-4o",
      "interactionMode": "a-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "anthropic",
      "date": "2025-08-22",
      "table": 2,
      "scores": {
        "a-Phase1": 41.58,
        "a-Phase2": 16.84,
        "Reward*": 34.158
      }
    },
    {
      "model": "Claude-Sonnet-4",
      "dataset": "full",
      "category": "query",
      "simulator": "GPT-4o",
      "interactionMode": "a-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "anthropic",
      "date": "2025-08-22",
      "table": 2,
      "scores": {
        "a-Phase1": 15.85,
        "a-Phase2": 8.05,
        "Reward*": 13.509999999999998
      }
    },
    {
      "model": "Claude-Sonnet-4",
      "dataset": "full",
      "category": "management",
      "simulator": "GPT-4o",
      "interactionMode": "a-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "anthropic",
      "date": "2025-08-22",
      "table": 2,
      "scores": {
        "a-Phase1": 53.68,
        "a-Phase2": 22.63,
        "Reward*": 44.365
      }
    },
    {
      "model": "GPT-5",
      "dataset": "full",
      "category": "query",
      "simulator": "GPT-4o",
      "interactionMode": "a-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "openai",
      "date": "2025-08-22",
      "table": 2,
      "scores": {
        "a-Phase1": 15.61,
        "a-Phase2": 10.98,
        "Reward*": 14.221
      }
    },
    {
      "model": "GPT-5",
      "dataset": "full",
      "category": "management",
      "simulator": "GPT-4o",
      "interactionMode": "a-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "openai",
      "date": "2025-08-22",
      "table": 2,
      "scores": {
        "a-Phase1": 58.42,
        "a-Phase2": 30.0,
        "Reward*": 49.894
      }
    },
    {
      "model": "DeepSeek-V3",
      "dataset": "lite",
      "category": "query",
      "simulator": "Gemini-2.0-Flash",
      "interactionMode": "c-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "deepseek",
      "date": "2025-04-20",
      "table": 10,
      "scores": {
        "Phase1-amb": 7.69,
        "Phase1-debug": 9.23,
        "Phase2-FU": 3.59,
        "Phase2-debug": 5.13,
        "Reward*": 7.538
      }
    },
    {
      "model": "DeepSeek-V3",
      "dataset": "lite",
      "category": "management",
      "simulator": "Gemini-2.0-Flash",
      "interactionMode": "c-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "deepseek",
      "date": "2025-04-20",
      "table": 10,
      "scores": {
        "Phase1-amb": 34.28,
        "Phase1-debug": 40.95,
        "Phase2-FU": 22.860000000000003,
        "Phase2-debug": 24.76,
        "Reward*": 34.568999999999996
      }
    },
    {
      "model": "Qwen-3",
      "dataset": "lite",
      "category": "query",
      "simulator": "Gemini-2.0-Flash",
      "interactionMode": "c-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "qwen",
      "date": "2025-04-20",
      "table": 10,
      "scores": {
        "Phase1-amb": 11.799999999999999,
        "Phase1-debug": 14.36,
        "Phase2-FU": 6.67,
        "Phase2-debug": 7.18,
        "Reward*": 11.642999999999999
      }
    },
    {
      "model": "Qwen-3",
      "dataset": "lite",
      "category": "management",
      "simulator": "Gemini-2.0-Flash",
      "interactionMode": "c-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "qwen",
      "date": "2025-04-20",
      "table": 10,
      "scores": {
        "Phase1-amb": 41.9,
        "Phase1-debug": 44.76,
        "Phase2-FU": 23.810000000000002,
        "Phase2-debug": 28.57,
        "Reward*": 38.855
      }
    },
    {
      "model": "DeepSeek-R1",
      "dataset": "lite",
      "category": "query",
      "simulator": "Gemini-2.0-Flash",
      "interactionMode": "c-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "deepseek-reason",
      "date": "2025-04-20",
      "table": 10,
      "scores": {
        "Phase1-amb": 13.840000000000002,
        "Phase1-debug": 16.92,
        "Phase2-FU": 7.69,
        "Phase2-debug": 9.74,
        "Reward*": 13.945000000000002
      }
    },
    {
      "model": "DeepSeek-R1",
      "dataset": "lite",
      "category": "management",
      "simulator": "Gemini-2.0-Flash",
      "interactionMode": "c-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "deepseek-reason",
      "date": "2025-04-20",
      "table": 10,
      "scores": {
        "Phase1-amb": 37.14,
        "Phase1-debug": 43.81,
        "Phase2-FU": 23.810000000000002,
        "Phase2-debug": 27.62,
        "Reward*": 37.23799999999999
      }
    },
    {
      "model": "Claude-3.7-Sonnet",
      "dataset": "lite",
      "category": "query",
      "simulator": "Gemini-2.0-Flash",
      "interactionMode": "c-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "anthropic",
      "date": "2025-04-20",
      "table": 10,
      "scores": {
        "Phase1-amb": 13.850000000000001,
        "Phase1-debug": 17.44,
        "Phase2-FU": 7.180000000000001,
        "Phase2-debug": 9.23,
        "Reward*": 14.054
      }
    },
    {
      "model": "Claude-3.7-Sonnet",
      "dataset": "lite",
      "category": "management",
      "simulator": "Gemini-2.0-Flash",
      "interactionMode": "c-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "anthropic",
      "date": "2025-04-20",
      "table": 10,
      "scores": {
        "Phase1-amb": 57.15,
        "Phase1-debug": 59.05,
        "Phase2-FU": 20.0,
        "Phase2-debug": 27.62,
        "Reward*": 48.47899999999999
      }
    },
    {
      "model": "Gemini-2.0-Flash",
      "dataset": "lite",
      "category": "query",
      "simulator": "Gemini-2.0-Flash",
      "interactionMode": "c-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "google",
      "date": "2025-04-20",
      "table": 10,
      "scores": {
        "Phase1-amb": 13.330000000000002,
        "Phase1-debug": 16.92,
        "Phase2-FU": 8.71,
        "Phase2-debug": 9.74,
        "Reward*": 13.945000000000002
      }
    },
    {
      "model": "Gemini-2.0-Flash",
      "dataset": "lite",
      "category": "management",
      "simulator": "Gemini-2.0-Flash",
      "interactionMode": "c-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "google",
      "date": "2025-04-20",
      "table": 10,
      "scores": {
        "Phase1-amb": 53.330000000000005,
        "Phase1-debug": 60.95,
        "Phase2-FU": 37.14,
        "Phase2-debug": 40.95,
        "Reward*": 53.045
      }
    },
    {
      "model": "GPT-4o",
      "dataset": "lite",
      "category": "query",
      "simulator": "Gemini-2.0-Flash",
      "interactionMode": "c-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "openai",
      "date": "2025-04-20",
      "table": 10,
      "scores": {
        "Phase1-amb": 18.97,
        "Phase1-debug": 26.15,
        "Phase2-FU": 13.33,
        "Phase2-debug": 14.36,
        "Reward*": 21.073999999999995
      }
    },
    {
      "model": "GPT-4o",
      "dataset": "lite",
      "category": "management",
      "simulator": "Gemini-2.0-Flash",
      "interactionMode": "c-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "openai",
      "date": "2025-04-20",
      "table": 10,
      "scores": {
        "Phase1-amb": 47.62,
        "Phase1-debug": 54.29,
        "Phase2-FU": 28.580000000000002,
        "Phase2-debug": 30.48,
        "Reward*": 45.623
      }
    },
    {
      "model": "O3-Mini",
      "dataset": "lite",
      "category": "query",
      "simulator": "Gemini-2.0-Flash",
      "interactionMode": "c-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "openai_reasoning",
      "date": "2025-04-20",
      "table": 10,
      "scores": {
        "Phase1-amb": 21.02,
        "Phase1-debug": 22.56,
        "Phase2-FU": 12.31,
        "Phase2-debug": 12.31,
        "Reward*": 19.177
      }
    },
    {
      "model": "O3-Mini",
      "dataset": "lite",
      "category": "management",
      "simulator": "Gemini-2.0-Flash",
      "interactionMode": "c-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "openai_reasoning",
      "date": "2025-04-20",
      "table": 10,
      "scores": {
        "Phase1-amb": 60.95,
        "Phase1-debug": 64.76,
        "Phase2-FU": 45.72,
        "Phase2-debug": 46.67,
        "Reward*": 58.476
      }
    },
    {
      "model": "Gemini-2.0-Flash",
      "dataset": "lite",
      "category": "query",
      "simulator": "Gemini-2.0-Flash",
      "interactionMode": "a-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "google",
      "date": "2025-04-20",
      "table": 10,
      "scores": {
        "a-Phase1": 8.21,
        "a-Phase2": 4.1,
        "Reward*": 6.976999999999999
      }
    },
    {
      "model": "Gemini-2.0-Flash",
      "dataset": "lite",
      "category": "management",
      "simulator": "Gemini-2.0-Flash",
      "interactionMode": "a-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "google",
      "date": "2025-04-20",
      "table": 10,
      "scores": {
        "a-Phase1": 44.76,
        "a-Phase2": 21.9,
        "Reward*": 37.901999999999994
      }
    },
    {
      "model": "DeepSeek-R1",
      "dataset": "lite",
      "category": "query",
      "simulator": "Gemini-2.0-Flash",
      "interactionMode": "a-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "deepseek-reason",
      "date": "2025-04-20",
      "table": 10,
      "scores": {
        "a-Phase1": 6.67,
        "a-Phase2": 3.59,
        "Reward*": 5.7459999999999996
      }
    },
    {
      "model": "DeepSeek-R1",
      "dataset": "lite",
      "category": "management",
      "simulator": "Gemini-2.0-Flash",
      "interactionMode": "a-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "deepseek-reason",
      "date": "2025-04-20",
      "table": 10,
      "scores": {
        "a-Phase1": 47.62,
        "a-Phase2": 28.57,
        "Reward*": 41.904999999999994
      }
    },
    {
      "model": "GPT-4o",
      "dataset": "lite",
      "category": "query",
      "simulator": "Gemini-2.0-Flash",
      "interactionMode": "a-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "openai",
      "date": "2025-04-20",
      "table": 10,
      "scores": {
        "a-Phase1": 12.31,
        "a-Phase2": 4.62,
        "Reward*": 10.002999999999998
      }
    },
    {
      "model": "GPT-4o",
      "dataset": "lite",
      "category": "management",
      "simulator": "Gemini-2.0-Flash",
      "interactionMode": "a-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "openai",
      "date": "2025-04-20",
      "table": 10,
      "scores": {
        "a-Phase1": 43.81,
        "a-Phase2": 17.14,
        "Reward*": 35.809
      }
    },
    {
      "model": "DeepSeek-V3",
      "dataset": "lite",
      "category": "query",
      "simulator": "Gemini-2.0-Flash",
      "interactionMode": "a-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "deepseek",
      "date": "2025-04-20",
      "table": 10,
      "scores": {
        "a-Phase1": 11.79,
        "a-Phase2": 6.15,
        "Reward*": 10.097999999999999
      }
    },
    {
      "model": "DeepSeek-V3",
      "dataset": "lite",
      "category": "management",
      "simulator": "Gemini-2.0-Flash",
      "interactionMode": "a-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "deepseek",
      "date": "2025-04-20",
      "table": 10,
      "scores": {
        "a-Phase1": 44.76,
        "a-Phase2": 16.19,
        "Reward*": 36.189
      }
    },
    {
      "model": "Qwen-3",
      "dataset": "lite",
      "category": "query",
      "simulator": "Gemini-2.0-Flash",
      "interactionMode": "a-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "qwen",
      "date": "2025-04-20",
      "table": 10,
      "scores": {
        "a-Phase1": 7.18,
        "a-Phase2": 5.64,
        "Reward*": 6.718
      }
    },
    {
      "model": "Qwen-3",
      "dataset": "lite",
      "category": "management",
      "simulator": "Gemini-2.0-Flash",
      "interactionMode": "a-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "qwen",
      "date": "2025-04-20",
      "table": 10,
      "scores": {
        "a-Phase1": 49.52,
        "a-Phase2": 29.52,
        "Reward*": 43.52
      }
    },
    {
      "model": "O3-Mini",
      "dataset": "lite",
      "category": "query",
      "simulator": "Gemini-2.0-Flash",
      "interactionMode": "a-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "openai_reasoning",
      "date": "2025-04-20",
      "table": 10,
      "scores": {
        "a-Phase1": 14.87,
        "a-Phase2": 6.67,
        "Reward*": 12.409999999999998
      }
    },
    {
      "model": "O3-Mini",
      "dataset": "lite",
      "category": "management",
      "simulator": "Gemini-2.0-Flash",
      "interactionMode": "a-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "openai_reasoning",
      "date": "2025-04-20",
      "table": 10,
      "scores": {
        "a-Phase1": 45.71,
        "a-Phase2": 21.9,
        "Reward*": 38.567
      }
    },
    {
      "model": "Claude-3.7-Sonnet",
      "dataset": "lite",
      "category": "query",
      "simulator": "Gemini-2.0-Flash",
      "interactionMode": "a-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "anthropic",
      "date": "2025-04-20",
      "table": 10,
      "scores": {
        "a-Phase1": 22.05,
        "a-Phase2": 10.77,
        "Reward*": 18.665999999999997
      }
    },
    {
      "model": "Claude-3.7-Sonnet",
      "dataset": "lite",
      "category": "management",
      "simulator": "Gemini-2.0-Flash",
      "interactionMode": "a-interact",
      "testModes": [
        "free",
        "stress"
      ],
      "verified": false,
      "institute": "anthropic",
      "date": "2025-04-20",
      "table": 10,
      "scores": {
        "a-Phase1": 56.19,
        "a-Phase2": 30.48,
        "Reward*": 48.477
      }
    }
  ]
};
