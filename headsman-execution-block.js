// Asset: headsman_execution_block | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Stylized vinyl-chibi medieval dungeon execution block with iron-banded oak stump,
// sculpted neck cradle, kneeling bolster, wrought-iron lantern post, and optional embedded great axe.

export const meta = {
  id: 'headsman_execution_block',
  name: 'Headsman Execution Block',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'dungeon_landmark', 'light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'medieval', 'block', 'stump', 'axe', 'lantern', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the oak chopping block for placing helmets, scrolls, or melee props',
    slot_1: 'Front-right stone plinth ledge for stacking small dungeon props or pickups',
    vfx_emitter: 'Center of the wrought-iron lantern cage for flame or arcane glow VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'dungeon_oak',
      options: ['dungeon_oak', 'iron_citadel', 'royal_scaffold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.62,
      max: 0.92,
      step: 0.05
    },
    bandCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasEmbeddedAxe: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Dungeon Oak Block',
      values: { colorway: 'dungeon_oak', accentColor: '', blockHeight: 0.76, bandCount: 3, hasEmbeddedAxe: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Courtyard Stump',
      values: { colorway: 'dungeon_oak', accentColor: '', blockHeight: 0.62, bandCount: 2, hasEmbeddedAxe: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Citadel Grand Scaffold',
      values: { colorway: 'iron_citadel', accentColor: '', blockHeight: 0.92, bandCount: 4, hasEmbeddedAxe: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Block',
      values: { colorway: 'iron_citadel', accentColor: '#FF9E2C', blockHeight: 0.80, bandCount: 3, hasEmbeddedAxe: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Royal Velvet Block',
      values: { colorway: 'royal_scaffold', accentColor: '#00E5FF', blockHeight: 0.72, bandCount: 4, hasEmbeddedAxe: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'headsman_great_axe',
    'dungeon_iron_pillory',
    'wall_mounted_brazier',
    'medieval_wooden_gallows'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['dungeon_oak', 'iron_citadel', 'royal_scaffold'], 'dungeon_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockHeight = clamp(options.blockHeight, 0.62, 0.92, 0.76);
  const bandCount = clampInt(options.bandCount, 2, 4, 3);
  const hasEmbeddedAxe = options.hasEmbeddedAxe !== undefined ? Boolean(options.hasEmbeddedAxe) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, blockHeight, bandCount, hasEmbeddedAxe, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    dungeon_oak: {
      wood: '#8A5B36',
      woodDark: '#5A3A22',
      stone: '#737B86',
      iron: '#3A414A',
      steel: '#B6C2CE',
      brass: '#D4A24C',
      cloth: '#6E3238',
      glow: '#FF9E2C'
    },
    iron_citadel: {
      wood: '#634A38',
      woodDark: '#3E2D22',
      stone: '#58606B',
      iron: '#2E343D',
      steel: '#C4D0DC',
      brass: '#B89B6A',
      cloth: '#3A485E',
      glow: '#00E5FF'
    },
    royal_scaffold: {
      wood: '#7E4D2C',
      woodDark: '#4C2B18',
      stone: '#848B96',
      iron: '#3C3A44',
      steel: '#CCD6E0',
      brass: '#E2B24C',
      cloth: '#8F2636',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.dungeon_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthW = 1.24 * S;
  const plinthD = 1.16 * S;
  const plinthH = 0.14 * S;
  const stepW = 1.04 * S;
  const stepD = 0.96 * S;
  const stepH = 0.06 * S;
  const plinthTopY = plinthH + stepH;
  const stumpH = blockHeight * S;
  const stumpBaseY = plinthTopY - 0.018 * S;
  const stumpTopY = stumpBaseY + stumpH;
  const rStumpBot = 0.31 * S;
  const rStumpMid = 0.255 * S;
  const rStumpTop = 0.275 * S;
  const postX = -plinthW * 0.37;
  const postZ = -plinthD * 0.34;
  const postH = stumpH + 0.56 * S;
  const lanternX = postX + 0.22 * S;
  const lanternZ = postZ + 0.14 * S;
  const lanternY = plinthH + postH - 0.14 * S;

  const L = strictLayout({
    S, plinthW, plinthD, plinthH, stepW, stepD, stepH, plinthTopY,
    stumpH, stumpBaseY, stumpTopY, rStumpBot, rStumpMid, rStumpTop,
    postX, postZ, postH, lanternX, lanternZ, lanternY,
    bandCount, hasEmbeddedAxe
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matStone = makeMat('mat_block_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matWood = makeMat('mat_block_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matWoodDark = makeMat('mat_block_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'bark'
  });
  const matIron = makeMat('mat_block_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88
  });
  const matSteel = makeMat('mat_block_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_block_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCloth = makeMat('mat_block_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.66, metalness: 0.03, microKind: 'leather'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8ECFA', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.dungeon_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_block_wood) matByName.mat_block_wood.color.set(p.wood);
    if (matByName.mat_block_wood_dark) matByName.mat_block_wood_dark.color.set(p.woodDark);
    if (matByName.mat_block_stone) matByName.mat_block_stone.color.set(p.stone);
    if (matByName.mat_block_iron) matByName.mat_block_iron.color.set(p.iron);
    if (matByName.mat_block_steel) matByName.mat_block_steel.color.set(p.steel);
    if (matByName.mat_block_brass) matByName.mat_block_brass.color.set(p.brass);
    if (matByName.mat_block_cloth) matByName.mat_block_cloth.color.set(p.cloth);
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_flame, gHex, 0.28);
      setNightEmissive(matByName.mat_lantern_flame, gHex, 1.65);
    }
  });

  const blockGroup = makeGroup('execution_block_assembly');
  animGroup.add(blockGroup);

  // 1. Stepped stone plinth & timber deck
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.96
  }));
  const plinthMesh = markNamedPart(makeMesh('block_plinth_base', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  blockGroup.add(plinthMesh);
  plinthGeo.dispose();

  const stepGeo = makeRoundedBox(L.stepW, L.stepH + 0.012 * S, L.stepD, 0.016 * S, {
    segments: 2, smoothness: 2.3, taper: 0.98
  });
  const stepMesh = markNamedPart(makeMesh('block_plinth_step', stepGeo, matWoodDark));
  stepMesh.position.set(0, L.plinthH + L.stepH * 0.5 - 0.006 * S, 0);
  blockGroup.add(stepMesh);
  stepGeo.dispose();

  const cornerClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.plinthH + 0.014 * S, 0.088 * S, 0.012 * S, {
    segments: 1, smoothness: 2.5
  }));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const clampMesh = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerClampGeo, matIron);
      clampMesh.position.set(sx * (L.plinthW * 0.5 - 0.036 * S), L.plinthH * 0.5 + 0.004 * S, sz * (L.plinthD * 0.5 - 0.036 * S));
      blockGroup.add(clampMesh);

      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.024 * S), L.plinthH + 0.011 * S, sz * (L.plinthD * 0.5 - 0.024 * S));
      blockGroup.add(bolt);
    }
  }
  cornerClampGeo.dispose();

  // Front plinth heraldic decree plaque
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.105 * S, 0.022 * S, 0.008 * S, {
    segments: 1, smoothness: 2.4
  }));
  const plaqueFrame = markNamedPart(makeMesh('block_front_plaque', plaqueFrameGeo, matIron));
  plaqueFrame.position.set(0, L.plinthH * 0.52, L.plinthD * 0.5 + 0.006 * S);
  blockGroup.add(plaqueFrame);
  plaqueFrameGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_block_plaque_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: '#2B231E',
      primaryColor: '#D4A24C',
      accentColor: '#9E323A',
      transparentBg: false
    });
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2E5C6';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CROWN JUSTICE', w * 0.5, h * 0.5, w - 44);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.28, transparent: false });
  mountSurfaceDecal('block_plaque_decal', plaqueFrame, matPlaqueDecal, [0.275 * S, 0.078 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: blockGroup
  });

  // 2. Heavy hewn oak chopping stump (watertight lathe with root flare & waist taper)
  const stumpPairs = [
    [0, 0],
    [L.rStumpBot, 0],
    [L.rStumpBot * 0.98, L.stumpH * 0.08],
    [L.rStumpMid * 1.05, L.stumpH * 0.24],
    [L.rStumpMid, L.stumpH * 0.52],
    [L.rStumpTop * 0.97, L.stumpH * 0.82],
    [L.rStumpTop, L.stumpH * 0.96],
    [L.rStumpTop * 0.95, L.stumpH],
    [0, L.stumpH]
  ];
  const stumpGeo = makeLatheProfile(stumpPairs, lodSeg(18, 12), [1.06, 1.0, 0.96], 42);
  const stumpMesh = markNamedPart(makeMesh('stump_trunk', stumpGeo, matWood));
  stumpMesh.position.set(0, L.stumpBaseY, 0);
  blockGroup.add(stumpMesh);
  stumpGeo.dispose();

  // Circular end-grain wood rings + axe score decal on top face
  const matGrainDecal = makeCanvasDecal('mat_stump_grain_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#B88450';
    ctx2d.fillRect(0, 0, w, h);
    for (let r = 18; r < w * 0.46; r += 16) {
      ctx2d.strokeStyle = r % 32 === 0 ? '#6E4524' : '#8F5E34';
      ctx2d.lineWidth = r % 32 === 0 ? 4 : 2.5;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#3B2312';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 56, cy - 10);
    ctx2d.lineTo(cx + 42, cy + 8);
    ctx2d.moveTo(cx - 32, cy + 26);
    ctx2d.lineTo(cx + 52, cy + 16);
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.72, metalness: 0.02, clipCircle: true });
  const dGrain = L.rStumpTop * 2 * 0.86;
  mountSurfaceDecal('stump_grain_decal', stumpMesh, matGrainDecal, [dGrain, dGrain], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: blockGroup
  });

  // Sculpted twin wooden cradle bolsters flanking the central neck-rest groove
  const bolsterGeo = makeRoundedBox(0.115 * S, 0.072 * S, 0.34 * S, 0.024 * S, {
    segments: 2, smoothness: 2.35, taper: 0.84
  });
  for (const sx of [-1, 1]) {
    const bolster = markNamedPart(makeMesh(`stump_cradle_${sx > 0 ? 'l' : 'r'}`, bolsterGeo, matWoodDark));
    bolster.position.set(sx * 0.145 * S, L.stumpTopY + 0.018 * S, 0);
    bolster.rotation.z = -sx * 0.12;
    blockGroup.add(bolster);
  }
  bolsterGeo.dispose();

  // 3. Forged iron hoops & rivets (driven by bandCount structure knob)
  const evalStumpRadiusAtFrac = (f) => {
    if (f < 0.35) return L.rStumpBot + (L.rStumpMid - L.rStumpBot) * (f / 0.35);
    return L.rStumpMid + (L.rStumpTop - L.rStumpMid) * ((f - 0.35) / 0.65);
  };
  const hoopH = 0.044 * S;
  const hoopBevel = 0.006 * S;
  for (let i = 0; i < L.bandCount; i++) {
    const frac = L.bandCount === 2
      ? (i === 0 ? 0.24 : 0.78)
      : 0.18 + (i / (L.bandCount - 1)) * 0.66;
    const rAtY = evalStumpRadiusAtFrac(frac);
    const rOut = rAtY + 0.014 * S;
    const bandPairs = [
      [0, -hoopH * 0.5],
      [rOut - hoopBevel, -hoopH * 0.5],
      [rOut, -hoopH * 0.5 + hoopBevel],
      [rOut, hoopH * 0.5 - hoopBevel],
      [rOut - hoopBevel, hoopH * 0.5],
      [0, hoopH * 0.5]
    ];
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile(bandPairs, lodSeg(18, 12), [1.06, 1.0, 0.96], 35));
    const bandMesh = markNamedPart(makeMesh(`stump_iron_band_${i + 1}`, bandGeo, matIron));
    const bandY = L.stumpBaseY + L.stumpH * frac;
    bandMesh.position.set(0, bandY, 0);
    blockGroup.add(bandMesh);
    bandGeo.dispose();

    const rivetCount = 6;
    for (let k = 0; k < rivetCount; k++) {
      const ang = (k / rivetCount) * Math.PI * 2 + i * 0.42;
      const rv = makeMesh(`band_${i + 1}_rivet_${k + 1}`, rivetGeo, matBrass);
      rv.position.set(Math.cos(ang) * rOut * 1.06, bandY, Math.sin(ang) * rOut * 0.96);
      blockGroup.add(rv);
    }
  }

  // 4. Side forged iron shackle staples & hanging iron rings
  const stapleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.082 * S, 0.068 * S, 0.008 * S, {
    segments: 1, smoothness: 2.4
  }));
  const shackleRingGeo = new THREE.TorusGeometry(0.056 * S, 0.012 * S, 8, 16);
  const shackleY = L.stumpBaseY + L.stumpH * 0.54;
  for (const sx of [-1, 1]) {
    const sideX = sx * (L.rStumpMid * 1.06 + 0.008 * S);
    const staple = markNamedPart(makeMesh(`shackle_staple_${sx > 0 ? 'l' : 'r'}`, stapleGeo, matIron));
    staple.position.set(sideX, shackleY, 0);
    blockGroup.add(staple);

    const ring = markNamedPart(makeMesh(`shackle_ring_${sx > 0 ? 'l' : 'r'}`, shackleRingGeo, matSteel));
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.x = sx * 0.14;
    ring.position.set(sideX + sx * 0.022 * S, shackleY - 0.044 * S, 0);
    blockGroup.add(ring);
  }
  stapleGeo.dispose();
  shackleRingGeo.dispose();

  // 5. Front kneeling bolster cushion on timber step (clear of stump radius)
  const cushionZ = L.rStumpBot + 0.105 * S;
  const cushionBaseGeo = makeRoundedBox(0.46 * S, 0.046 * S, 0.19 * S, 0.012 * S, {
    segments: 2, smoothness: 2.35
  });
  const cushionBase = markNamedPart(makeMesh('kneel_pad_base', cushionBaseGeo, matWoodDark));
  cushionBase.position.set(0, L.plinthTopY + 0.015 * S, cushionZ);
  blockGroup.add(cushionBase);
  cushionBaseGeo.dispose();

  const cushionTopGeo = makeRoundedBox(0.42 * S, 0.072 * S, 0.165 * S, 0.028 * S, {
    segments: 2, smoothness: 2.25, taper: 0.92
  });
  const cushionTop = markNamedPart(makeMesh('kneel_pad_cushion', cushionTopGeo, matCloth));
  cushionTop.position.set(0, L.plinthTopY + 0.062 * S, cushionZ);
  blockGroup.add(cushionTop);
  cushionTopGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.088 * S, 0.184 * S, 0.006 * S, {
    segments: 1, smoothness: 2.4
  }));
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`kneel_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matBrass);
    strap.position.set(sx * 0.145 * S, L.plinthTopY + 0.056 * S, cushionZ);
    blockGroup.add(strap);
  }
  strapGeo.dispose();

  // 6. Back-right whetstone sharpening block & rear iron splitting wedge (back_34 detail)
  const whetX = L.plinthW * 0.30;
  const whetZ = -L.plinthD * 0.28;
  const whetTrayGeo = makeRoundedBox(0.24 * S, 0.042 * S, 0.13 * S, 0.010 * S, { segments: 1, smoothness: 2.3 });
  const whetTray = markNamedPart(makeMesh('whetstone_tray', whetTrayGeo, matWoodDark));
  whetTray.position.set(whetX, L.plinthTopY + 0.013 * S, whetZ);
  whetTray.rotation.y = -0.34 + (rand() - 0.5) * 0.06;
  blockGroup.add(whetTray);
  whetTrayGeo.dispose();

  const whetSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.044 * S, 0.095 * S, 0.009 * S, {
    segments: 1, smoothness: 2.45
  }));
  const whetSlab = makeMesh('whetstone_slab', whetSlabGeo, matStone);
  whetSlab.position.set(0, 0.032 * S, 0);
  whetTray.add(whetSlab);
  whetSlabGeo.dispose();

  const wedgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, 0], [0.036 * S, 0], [0.024 * S, 0.095 * S], [-0.024 * S, 0.095 * S]],
    0.026 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const rearWedge = markNamedPart(makeMesh('stump_rear_wedge', wedgeGeo, matIron));
  rearWedge.position.set(-0.08 * S, L.stumpBaseY + L.stumpH * 0.36, -L.rStumpMid * 0.94);
  rearWedge.rotation.set(-0.42, 0.18, 0.08);
  blockGroup.add(rearWedge);
  wedgeGeo.dispose();

  // 7. Wrought-iron lantern post & glowing dungeon lantern (asymmetric hero focal + nightMode)
  const lanternGroup = makeGroup('lantern_post_assembly');
  blockGroup.add(lanternGroup);

  const postFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.068 * S, 0.14 * S, 0.014 * S, {
    segments: 2, smoothness: 2.4, taper: 0.78
  }));
  const postFoot = markNamedPart(makeMesh('lantern_post_base', postFootGeo, matIron));
  postFoot.position.set(L.postX, L.plinthH + 0.024 * S, L.postZ);
  lanternGroup.add(postFoot);
  postFootGeo.dispose();

  const postCurvePts = [
    [L.postX, L.plinthH + 0.02 * S, L.postZ],
    [L.postX, L.plinthH + L.postH * 0.55, L.postZ],
    [L.postX, L.plinthH + L.postH * 0.92, L.postZ],
    [L.postX + 0.09 * S, L.plinthH + L.postH + 0.04 * S, L.postZ + 0.06 * S],
    [L.lanternX, L.plinthH + L.postH + 0.01 * S, L.lanternZ]
  ];
  const postShaftGeo = makeTaperedTube(postCurvePts, [0.026 * S, 0.022 * S, 0.019 * S, 0.016 * S, 0.013 * S], 20, 10);
  const postShaft = markNamedPart(makeMesh('lantern_post_shaft', postShaftGeo, matIron));
  lanternGroup.add(postShaft);
  postShaftGeo.dispose();

  const bracePts = [
    [L.postX + 0.01 * S, L.plinthH + L.postH * 0.76, L.postZ + 0.01 * S],
    [L.postX + 0.08 * S, L.plinthH + L.postH * 0.85, L.postZ + 0.05 * S],
    [L.postX + 0.14 * S, L.plinthH + L.postH * 0.99, L.postZ + 0.09 * S]
  ];
  const braceGeo = makeTaperedTube(bracePts, 0.010 * S, 10, 8);
  const braceMesh = makeMesh('lantern_post_brace', braceGeo, matBrass);
  lanternGroup.add(braceMesh);
  braceGeo.dispose();

  makeStrutBetween(
    'lantern_hang_link',
    [L.lanternX, L.plinthH + L.postH + 0.01 * S, L.lanternZ],
    [L.lanternX, L.lanternY + 0.09 * S, L.lanternZ],
    0.008 * S,
    matIron,
    { embed: 0.012 * S, radialSeg: 8, parent: lanternGroup }
  );

  const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.095 * S, 0],
    [0.072 * S, 0.045 * S],
    [0.024 * S, 0.082 * S],
    [0, 0.092 * S]
  ], 8));
  const lanternCap = markNamedPart(makeMesh('lantern_cap', lanternCapGeo, matIron));
  lanternCap.position.set(L.lanternX, L.lanternY + 0.032 * S, L.lanternZ);
  lanternGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternBotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.028 * S],
    [0.042 * S, -0.024 * S],
    [0.082 * S, 0],
    [0.082 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 8));
  const lanternBot = makeMesh('lantern_base', lanternBotGeo, matIron);
  lanternBot.position.set(L.lanternX, L.lanternY - 0.105 * S, L.lanternZ);
  lanternGroup.add(lanternBot);
  lanternBotGeo.dispose();

  for (let c = 0; c < 4; c++) {
    const a = (c / 4) * Math.PI * 2 + Math.PI * 0.25;
    const rx = Math.cos(a) * 0.074 * S;
    const rz = Math.sin(a) * 0.074 * S;
    makeStrutBetween(
      `lantern_cage_bar_${c + 1}`,
      [L.lanternX + rx, L.lanternY - 0.096 * S, L.lanternZ + rz],
      [L.lanternX + rx, L.lanternY + 0.036 * S, L.lanternZ + rz],
      0.006 * S,
      matBrass,
      { embed: 0.008 * S, radialSeg: 6, parent: lanternGroup }
    );
  }

  const glassGeo = makeLatheProfile([
    [0, -0.062 * S],
    [0.062 * S, -0.062 * S],
    [0.068 * S, 0.062 * S],
    [0, 0.062 * S]
  ], 10);
  const glassMesh = markNamedPart(makeMesh('lantern_glass', glassGeo, matGlass, false));
  glassMesh.position.set(L.lanternX, L.lanternY - 0.030 * S, L.lanternZ);
  lanternGroup.add(glassMesh);
  glassGeo.dispose();

  const flameGeo = makeFaceted(makeLatheProfile([
    [0, -0.024 * S],
    [0.028 * S, -0.008 * S],
    [0.020 * S, 0.026 * S],
    [0, 0.052 * S]
  ], 8));
  const flameMesh = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matFlame, false));
  flameMesh.position.set(L.lanternX, L.lanternY - 0.042 * S, L.lanternZ);
  lanternGroup.add(flameMesh);
  flameGeo.dispose();

  // 8. Optional embedded headsman's great axe (hasEmbeddedAxe structure knob)
  if (L.hasEmbeddedAxe) {
    const axeGroup = markNamedPart(makeGroup('embedded_headsman_axe'));
    axeGroup.position.set(L.rStumpTop * 0.34, L.stumpTopY - 0.036 * S, -L.rStumpTop * 0.16);
    axeGroup.rotation.set(-0.22, -0.48, -0.24);
    blockGroup.add(axeGroup);

    const bladePts = [
      [-0.022 * S, 0.065 * S],
      [0.045 * S, 0.085 * S],
      [0.165 * S, 0.175 * S],
      [0.195 * S, 0.055 * S],
      [0.175 * S, -0.105 * S],
      [0.065 * S, -0.052 * S],
      [-0.022 * S, -0.045 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.022 * S, 0.007 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    const bladeMesh = markNamedPart(makeMesh('axe_blade', bladeGeo, matSteel));
    bladeMesh.position.set(-0.08 * S, 0.09 * S, 0);
    bladeMesh.rotation.z = -Math.PI * 0.48;
    axeGroup.add(bladeMesh);
    bladeGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.086 * S, 0.056 * S, 0.012 * S, {
      segments: 2, smoothness: 2.4
    }));
    const collarMesh = makeMesh('axe_head_collar', collarGeo, matIron);
    collarMesh.position.set(0, 0.145 * S, 0);
    axeGroup.add(collarMesh);
    collarGeo.dispose();

    const haftPts = [
      [0, 0.04 * S, 0],
      [0.01 * S, 0.34 * S, 0],
      [-0.015 * S, 0.64 * S, 0],
      [-0.03 * S, 0.84 * S, 0]
    ];
    const haftGeo = makeTaperedTube(haftPts, [0.020 * S, 0.018 * S, 0.019 * S, 0.022 * S], 14, 10);
    const haftMesh = markNamedPart(makeMesh('axe_haft', haftGeo, matWood));
    axeGroup.add(haftMesh);
    haftGeo.dispose();

    const gripWrapGeo = wrapRibbonOnSurface(0.021 * S, 0.44 * S, 0.74 * S, {
      turns: 5, samples: 40, thickness: 0.005 * S, width: 0.022 * S, profile: 'strap'
    });
    const gripWrap = makeMesh('axe_grip_wrap', gripWrapGeo, matCloth);
    gripWrap.position.set(-0.012 * S, 0, 0);
    axeGroup.add(gripWrap);
    gripWrapGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.024 * S, 0],
      [0.032 * S, 0.024 * S],
      [0.022 * S, 0.052 * S],
      [0, 0.062 * S]
    ], 10));
    const pommelMesh = makeMesh('axe_pommel', pommelGeo, matBrass);
    pommelMesh.position.set(-0.03 * S, 0.835 * S, 0);
    axeGroup.add(pommelMesh);
    pommelGeo.dispose();
  }

  rivetGeo.dispose();

  // Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.stumpTopY + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'weapon_melee']
  });
  addSocket('slot_1', animGroup, [L.plinthW * 0.30, L.plinthTopY, L.plinthD * 0.28], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_emitter', animGroup, [L.lanternX, L.lanternY - 0.035 * S, L.lanternZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinthMesh, stepMesh, stumpMesh], {
    name: 'col_execution_block',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lanternGroup, {
    name: 'col_lantern_post',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}