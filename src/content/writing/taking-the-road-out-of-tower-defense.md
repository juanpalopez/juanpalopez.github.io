---
title: Taking the road out of tower defense
date: 2026-12-27
tags:
  - gamedev
  - godot
  - ai
  - kingdom-of-the-fold
draft: false
---

I love tower defense games. Waves of foes keep coming, and you survive by building towers, upgrading them, and working out which tower goes in which spot. So in October I started making my own.

It's called [Kingdom of the Fold](https://github.com/juanpalopez/psychic-bassoon), and it's about a folded-paper kingdom under attack from corrupted ink. The first prototype had rogue robots on a conveyor belt. Since then it has changed its name, its look and its engine, moving from Three.js to Godot six days in. It's now in alpha, with builds for Linux, Windows and macOS.

![Kingdom of the Fold title art: a paper knight, guards and towers fight goblins, orcs and moths on a stone road by a river](/writing/fold-title-art.jpg)

## The problem with a good defense

I've played enough tower defense to know where it can go wrong. At some point, especially in the later stages, it starts to feel passive. Your towers are in place, the wave walks down the road, and you watch.

My game had the same problem. It has a fixed road and fixed spots for towers, and it felt static. I also like real-time strategy and survival games, where you always have something to do, so I started looking at what I could borrow from them. Thronefall and They Are Billions were my two main references.

## Trying it in grey boxes

The experiment is an open valley with a castle in the middle. There is no road. Foes come at night, and you put up walls, houses and towers to hold them off while you steer a knight around the map.

The land and the buildings are plain blocks, because I don't want to make art for mechanics I might throw away. It sits next to the current game in the same project, so if it doesn't work out I can delete it.

![The grey box: a plain block castle ringed by towers while goblins and orcs close in from both sides](/writing/fold-grey-box.jpg)

The first version still had fixed building sites, and time stopped while you chose what to build. After playing it I dropped both. Now you can build anywhere on open ground, and the clock keeps running while you do it.

It's still an experiment, and these are the things I'm working on:

- **The world.** How to make it bigger while keeping the player active and engaged.
- **The buildings.** Which kinds should be available, and what each one is for.
- **The heroes.** How their roles fit in with everything you build.
- **The foes.** How to make a night feel like a swarm.

## What I learned about making models with AI

AI has been a key tool through the whole process, from design and implementation to testing and iteration. The part I've had to refine the most is making assets, and character models above all.

At the beginning I tried to get a character model in one shot. The results were terrible. So I researched how other people were doing it, and split the work into steps:

1. **Describe it.** Write a description sheet for the character.
2. **Sketch it.** Generate sketches or an artboard with Codex.
3. **Test the idea.** Try it in Blender to see if it's practical, and iterate with images.
4. **Draw the full sheet.** Once I'm happy, generate every view and every part.
5. **Model it.** Turn the sheet into a 3D model with Tripo, through MCP. If Blender can handle the parts, I sometimes only ask Tripo for the textures.
6. **Animate it.** This happens in Blender.
7. **Play it.** Put it in the game and see how it holds up.

Step 3 earns its place. When I tried the knight as plain boxes, his sword stuck out of his forearm like a spike. In boxes, fixing that means changing a script. In a finished model, it means new pictures and a new model.

I've since turned the process into skills that agents can run and test. They generate images and videos along the way, so I can check the progress before moving on to the next step.

## What's next

The part I'm proudest of is that there's a full game you can play. I shared it with a friend, and he liked it.

Next is more time in the grey boxes. The open valley only gets its paper art if I like how it plays, and I'm looking forward to sharing the new version with more friends. Until then, you can try the current alpha from the [releases page](https://github.com/juanpalopez/psychic-bassoon/releases).
