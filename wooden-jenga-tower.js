// Asset: wooden_jenga_tower | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Tabletop Jenga-style stacking block tower with recessed felt game tray, articulated pull block, and spare pieces.
export const meta = {
  id: 'wooden_jenga_tower',
  name: 'Wooden Jenga Tower',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'tabletop_game', 'interactive_prop', 'customizable_colorway'],
  sceneTags: ['boardgame', 'jenga', 'tower', 'wood', 'blocks', 'tabletop', 'puzzle', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip point for picking up or moving the tower set',
    top_stack: 'Top center of the highest block layer for stacking a pulled block or miniature'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_maple',
      options: ['classic_maple', 'pastel_party', 'obsidian_luxe']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    layerCount: {
      type: 'number',
      group: 'proportion',
      default: 12,
      min: 8,
      max: 16,
      step: 2
    },
    hasGameTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pullProgress: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Maple Tower',
      values: { colorway: 'classic_maple', accentColor: '', layerCount: 12, hasGameTray: true, pullProgress: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Starter Stack',
      values: { colorway: 'classic_maple', accentColor: '', layerCount: 8, hasGameTray: false, pullProgress: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Obsidian Championship',
      values: { colorway: 'obsidian_luxe', accentColor: '', layerCount: 16, hasGameTray: true, pullProgress: 0.7, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Game-Night Luminous Stack',
      values: { colorway: 'obsidian_luxe', accentColor: '#00E5FF', layerCount: 14, hasGameTray: true, pullProgress: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Pastel Party Bare Tower',
      values: { colorway: 'pastel_party', accentColor: '#FF3B6B', layerCount: 10, hasGameTray: false, pullProgress: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_chess_board_set',
    'ivory_dice_cup_set',
    'tabletop_hourglass_timer',
    'domino_tile_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_maple', 'pastel_party', 'obsidian_luxe'], 'classic_maple');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const layerCount = clampInt(options.layerCount, 8, 16, 12);
  const hasGameTray = options.hasGameTray !== undefined ? Boolean(options.hasGameTray) : true;
  const pullProgress = clamp(options.pullProgress, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, layerCount, hasGameTray, pullProgress, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: colorway === 'obsidian_luxe' ? 'epic' : 'rare'
  });

  const PALETTES = {
    classic_maple: {
      woodA: '#C9965E', woodB: '#B07B46', woodC: '#9C6B3F',
      tray: '#5C3920', felt: '#2E6F40', brass: '#D4A24C',
      die: '#F5EAD6', diePip: '#3A281A', glow: '#FF9E2C'
    },
    pastel_party: {
      woodA: '#E5CCA6', woodB: '#E06D68', woodC: '#5893D4',
      tray: '#523626', felt: '#4B3A63', brass: '#DFB054',
      die: '#FFF6E5', diePip: '#C93B4B', glow: '#FF3B6B'
    },
    obsidian_luxe: {
      woodA: '#4E3B30', woodB: '#363C46', woodC: '#634A3B',
      tray: '#252930', felt: '#1D324A', brass: '#DFB452',
      die: '#2B303A', diePip: '#E6B84C', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_maple;
  const glowHex = resolveHex(accentColor, pal.glow);

  const blockW = 0.052 * S;
  const blockH = 0.031 * S;
  const blockGap = 0.0024 * S;
  const blockL = blockW * 3 + blockGap * 2;
  const tierStepY = blockH + 0.0008 * S;
  const footH = hasGameTray ? 0.010 * S : 0;
  const trayH = hasGameTray ? 0.034 * S : 0;
  const trayWall = 0.020 * S;
  const trayRecess = trayH * 0.56;
  const trayFloorY = footH + (trayH - trayRecess);
  const feltThick = 0.0035 * S;
  const towerBaseY = hasGameTray ? (trayFloorY + feltThick + 0.0005 * S) : 0;
  const towerH = layerCount * tierStepY;
  const trayW = blockL + 0.145 * S;
  const trayD = blockL + 0.095 * S;
  const towerCenterX = hasGameTray ? -0.028 * S : 0;
  const towerCenterZ = 0;
  const heroLayer = Math.max(2, Math.min(layerCount - 3, Math.floor(layerCount * 0.58) & ~1));
  const L = strictLayout({
    S, blockW, blockH, blockGap, blockL, tierStepY,
    footH, trayH, trayWall, trayRecess, trayFloorY, feltThick,
    towerBaseY, towerH, trayW, trayD, towerCenterX, towerCenterZ, heroLayer
  });

  const isParty = colorway === 'pastel_party';
  const matWoodA = makeMat('mat_jenga_wood_a', 'wood_natural', {
    color: pal.woodA, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWoodB = makeMat('mat_jenga_wood_b', isParty ? 'primary_surface' : 'wood_natural', {
    color: pal.woodB, roughness: isParty ? 0.46 : 0.76, metalness: 0.03,
    microTexture: !isParty, microKind: isParty ? undefined : 'wood'
  });
  const matWoodC = makeMat('mat_jenga_wood_c', isParty ? 'secondary_trim' : 'wood_natural', {
    color: pal.woodC, roughness: isParty ? 0.44 : 0.74, metalness: 0.03,
    microTexture: !isParty, microKind: isParty ? undefined : 'wood'
  });
  const matTray = makeMat('mat_jenga_tray', 'wood_natural', {
    color: pal.tray, roughness: 0.68, metalness: 0.04, weathering: 'subtle'
  });
  const matFelt = makeMat('mat_jenga_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_jenga_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDie = makeMat('mat_jenga_die', 'primary_surface', {
    color: pal.die, roughness: 0.36, metalness: 0.04
  });
  const matDiePip = makeMat('mat_jenga_die_pip', 'secondary_trim', {
    color: pal.diePip, roughness: 0.32, metalness: 0.35
  });
  const matGlow = makeMat('mat_jenga_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_maple;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_jenga_wood_a) matByName.mat_jenga_wood_a.color.set(p.woodA);
    if (matByName.mat_jenga_wood_b) matByName.mat_jenga_wood_b.color.set(p.woodB);
    if (matByName.mat_jenga_wood_c) matByName.mat_jenga_wood_c.color.set(p.woodC);
    if (matByName.mat_jenga_tray) matByName.mat_jenga_tray.color.set(p.tray);
    if (matByName.mat_jenga_felt) matByName.mat_jenga_felt.color.set(p.felt);
    if (matByName.mat_jenga_brass) matByName.mat_jenga_brass.color.set(p.brass);
    if (matByName.mat_jenga_die) matByName.mat_jenga_die.color.set(p.die);
    if (matByName.mat_jenga_die_pip) matByName.mat_jenga_die_pip.color.set(p.diePip);
    if (matByName.mat_jenga_glow) {
      matByName.mat_jenga_glow.color.set(gHex);
      setDayEmissive(matByName.mat_jenga_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_jenga_glow, gHex, 1.35);
    }
  });

  const blockMats = [matWoodA, matWoodB, matWoodC];
  const blockGeoZ = makeRoundedBox(L.blockW, L.blockH, L.blockL, 0.0042 * S, 1, 2.35);
  const blockGeoX = makeRoundedBox(L.blockL, L.blockH, L.blockW, 0.0042 * S, 1, 2.35);

  const gapSlots = new Map();
  if (layerCount >= 10) {
    gapSlots.set(2, 1);
    gapSlots.set(Math.floor(layerCount * 0.42), 0);
    gapSlots.set(Math.min(layerCount - 2, L.heroLayer + 1), 2);
  }
  if (layerCount >= 14) {
    gapSlots.set(layerCount - 3, 1);
  }

  for (let tier = 0; tier < layerCount; tier++) {
    const alongZ = (tier % 2) === 0;
    const yCenter = L.towerBaseY + tier * L.tierStepY + L.blockH * 0.5;
    const omittedSlot = gapSlots.has(tier) ? gapSlots.get(tier) : -1;

    for (let slot = 0; slot < 3; slot++) {
      if (slot === omittedSlot && !(tier === L.heroLayer && slot === 1)) continue;

      const laneOffset = (slot - 1) * (L.blockW + L.blockGap);
      const matPick = blockMats[(tier * 3 + slot + (rand() > 0.65 ? 1 : 0)) % blockMats.length];

      if (tier === L.heroLayer && slot === 1) {
        const pullPivot = markNamedPart(mountPivotAtLocal('pull_block_pivot', animGroup, [L.towerCenterX + laneOffset, yCenter, L.towerCenterZ], {
          role: 'block_slide',
          kind: 'prismatic_slide',
          axes: ['z'],
          limitsMeters: { z: [0, L.blockL * 0.62] },
          defaultOpenRatio: pullProgress
        }));
        const pullOffset = makeOffsetGroup(pullPivot, 'pull_block_offset', { pos: [0, 0, pullProgress * L.blockL * 0.55] });
        const heroBlock = markNamedPart(makeMesh('jenga_hero_pull_block', blockGeoZ, matWoodA));
        pullOffset.add(heroBlock);

        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW * 0.64, L.blockH * 0.52, 0.004 * S, 0.0012 * S, 1, 2.6));
        const capFront = makeMesh('jenga_hero_cap_front', capGeo, matBrass);
        capFront.position.set(0, 0, L.blockL * 0.5 + 0.0015 * S);
        pullOffset.add(capFront);
        const capBack = makeMesh('jenga_hero_cap_back', capGeo, matBrass);
        capBack.position.set(0, 0, -L.blockL * 0.5 - 0.0015 * S);
        pullOffset.add(capBack);
        capGeo.dispose();

        const pipGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);
        const pipF = makeMesh('jenga_hero_pip_front', pipGeo, matGlow, false);
        pipF.position.set(0, 0, L.blockL * 0.5 + 0.0045 * S);
        pullOffset.add(pipF);
        const pipB = makeMesh('jenga_hero_pip_back', pipGeo, matGlow, false);
        pipB.position.set(0, 0, -L.blockL * 0.5 - 0.0045 * S);
        pullOffset.add(pipB);
        pipGeo.dispose();
        continue;
      }

      const jitterAxis = (rand() - 0.5) * 0.0036 * S;
      const jitterYaw = (rand() - 0.5) * 0.016;
      const mesh = makeMesh(`jenga_block_l${tier + 1}_s${slot + 1}`, alongZ ? blockGeoZ : blockGeoX, matPick);
      if (alongZ) {
        mesh.position.set(L.towerCenterX + laneOffset, yCenter, L.towerCenterZ + jitterAxis);
      } else {
        mesh.position.set(L.towerCenterX + jitterAxis, yCenter, L.towerCenterZ + laneOffset);
      }
      mesh.rotation.y = jitterYaw;
      animGroup.add(mesh);
    }
  }

  if (hasGameTray) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayWall, L.trayRecess, 0.007 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('jenga_game_tray', trayGeo, matTray));
    trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const innerW = L.trayW - L.trayWall * 2 - 0.006 * S;
    const innerD = L.trayD - L.trayWall * 2 - 0.006 * S;
    const feltGeo = makeRoundedBox(innerW, L.feltThick, innerD, 0.0012 * S, 1, 2.2);
    const feltMesh = markNamedPart(makeMesh('jenga_tray_felt', feltGeo, matFelt));
    feltMesh.position.set(0, L.trayFloorY + L.feltThick * 0.5, 0);
    animGroup.add(feltMesh);
    feltGeo.dispose();

    const footGeo = makeLatheProfile([
      [0, 0], [0.014 * S, 0], [0.017 * S, L.footH * 0.55], [0.015 * S, L.footH + 0.003 * S], [0, L.footH + 0.003 * S]
    ], 10);
    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.trayH + 0.005 * S, 0.026 * S, 0.004 * S, 1, 2.8));
    const studGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const foot = makeMesh(`jenga_tray_foot_${tag}`, footGeo, matBrass);
        foot.position.set(sx * (L.trayW * 0.5 - 0.032 * S), 0, sz * (L.trayD * 0.5 - 0.032 * S));
        animGroup.add(foot);

        const corner = makeMesh(`jenga_tray_corner_${tag}`, cornerGeo, matBrass);
        corner.position.set(sx * (L.trayW * 0.5 - 0.008 * S), L.footH + L.trayH * 0.5, sz * (L.trayD * 0.5 - 0.008 * S));
        animGroup.add(corner);

        const stud = makeMesh(`jenga_tray_pip_${tag}`, studGeo, matGlow, false);
        stud.position.set(sx * (L.trayW * 0.5 - 0.008 * S), L.footH + L.trayH + 0.003 * S, sz * (L.trayD * 0.5 - 0.008 * S));
        animGroup.add(stud);
      }
    }
    footGeo.dispose();
    cornerGeo.dispose();
    studGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_jenga_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B1C10';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#F5DDA2';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('TOWER STACK', w * 0.5, h * 0.52, w - 36);
    }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });
    mountSurfaceDecal('jenga_tray_nameplate', trayMesh, matPlaque, [0.115 * S, 0.024 * S], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0042 * S,
      parent: animGroup
    });

    const sideZoneX = L.towerCenterX + L.blockL * 0.5 + 0.044 * S;
    const spare1 = markNamedPart(makeMesh('jenga_spare_block_1', blockGeoZ, matWoodB));
    spare1.position.set(sideZoneX, L.towerBaseY + L.blockH * 0.5, -0.008 * S);
    spare1.rotation.y = 0.04;
    animGroup.add(spare1);

    const spare2 = makeMesh('jenga_spare_block_2', blockGeoZ, matWoodC);
    spare2.position.set(sideZoneX + 0.002 * S, L.towerBaseY + L.tierStepY + L.blockH * 0.5, -0.012 * S);
    spare2.rotation.y = -0.06;
    animGroup.add(spare2);

    const dieSize = 0.026 * S;
    const dieGeo = bakeConvexEdgeHighlight(makeRoundedBox(dieSize, dieSize, dieSize, 0.0045 * S, 1, 2.5));
    const dieMesh = markNamedPart(makeMesh('jenga_game_die', dieGeo, matDie));
    const dieX = L.towerCenterX - L.blockL * 0.5 - 0.018 * S;
    const dieZ = L.blockL * 0.5 + 0.010 * S;
    dieMesh.position.set(dieX, L.towerBaseY + dieSize * 0.5, dieZ);
    dieMesh.rotation.y = 0.32;
    animGroup.add(dieMesh);
    dieGeo.dispose();

    const diePipGeo = new THREE.SphereGeometry(0.0026 * S, 6, 5);
    const diePipOffsets = [[-0.0055, 0.0055], [0.0055, -0.0055], [-0.0055, -0.0055], [0.0055, 0.0055], [0, 0]];
    for (let pi = 0; pi < diePipOffsets.length; pi++) {
      const [px, pz] = diePipOffsets[pi];
      const pip = makeMesh(`jenga_die_pip_${pi + 1}`, diePipGeo, matDiePip, false);
      pip.position.set(px * S, dieSize * 0.5 + 0.0008 * S, pz * S);
      dieMesh.add(pip);
    }
    diePipGeo.dispose();

    const tokenGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.014 * S, 0], [0.015 * S, 0.005 * S], [0.012 * S, 0.011 * S], [0, 0.012 * S]
    ], 12));
    const tokenMesh = markNamedPart(makeMesh('jenga_turn_token', tokenGeo, matBrass));
    tokenMesh.position.set(sideZoneX - 0.006 * S, L.towerBaseY, L.blockL * 0.5 + 0.008 * S);
    animGroup.add(tokenMesh);
    tokenGeo.dispose();

    const tokenGemGeo = new THREE.SphereGeometry(0.0062 * S, 8, 6);
    const tokenGem = makeMesh('jenga_turn_token_gem', tokenGemGeo, matGlow, false);
    tokenGem.position.set(sideZoneX - 0.006 * S, L.towerBaseY + 0.013 * S, L.blockL * 0.5 + 0.008 * S);
    animGroup.add(tokenGem);
    tokenGemGeo.dispose();
  }

  blockGeoZ.dispose();
  blockGeoX.dispose();

  addSocket('pickup_center', animGroup, [L.towerCenterX, L.towerBaseY + L.towerH * 0.5, L.towerCenterZ], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [L.towerCenterX, L.towerBaseY + L.towerH, L.towerCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_jenga_tower',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}