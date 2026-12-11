// Asset: camp_fire_pit | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Cozy river-stone campfire pit with glowing ember bed, stylized flames, optional wrought-iron cooking tripod/cauldron, and side firewood stack.

export const meta = {
  id: 'camp_fire_pit',
  name: 'Campfire Stone Fire Pit',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.98,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'cooking_station', 'customizable_colorway'],
  sceneTags: ['camping', 'fire_pit', 'campfire', 'outdoor', 'cooking', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center ember bed above the ash mound for spawning custom fire VFX or smoke',
    top_stack: 'Above the cauldron lid or flame center for placing kettles, pots, or cooking props',
    slot_1: 'Fireside resting spot near the front-right stone rim for a mug, lantern, or camping tool'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'river_stone',
      options: ['river_stone', 'forest_granite', 'obsidian_hearth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pitRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.55,
      max: 0.85,
      step: 0.05
    },
    hasCookingRig: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideLogStack: {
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
      label: 'River Stone Camp Hearth',
      values: { colorway: 'river_stone', accentColor: '', pitRadius: 0.68, hasCookingRig: true, hasSideLogStack: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Trail Fire Ring',
      values: { colorway: 'forest_granite', accentColor: '', pitRadius: 0.55, hasCookingRig: false, hasSideLogStack: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Obsidian Cookout Pit',
      values: { colorway: 'obsidian_hearth', accentColor: '', pitRadius: 0.85, hasCookingRig: true, hasSideLogStack: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Glowing Campfire',
      values: { colorway: 'river_stone', accentColor: '#FF9E2C', pitRadius: 0.70, hasCookingRig: true, hasSideLogStack: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Granite Fire & Woodpile',
      values: { colorway: 'forest_granite', accentColor: '#FF5E1A', pitRadius: 0.75, hasCookingRig: false, hasSideLogStack: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camping_canvas_tent',
    'wooden_camp_log_bench',
    'brass_camping_lantern',
    'cast_iron_camp_kettle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['river_stone', 'forest_granite', 'obsidian_hearth'], 'river_stone');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pitRadius = clamp(options.pitRadius, 0.55, 0.85, 0.68);
  const hasCookingRig = options.hasCookingRig !== undefined ? Boolean(options.hasCookingRig) : true;
  const hasSideLogStack = options.hasSideLogStack !== undefined ? Boolean(options.hasSideLogStack) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pitRadius, hasCookingRig, hasSideLogStack, nightMode, scale: scaleVal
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
    river_stone: {
      stoneA: '#7F868F',
      stoneB: '#958C80',
      earth: '#5B4B3C',
      ash: '#33363B',
      wood: '#8D5B34',
      woodCut: '#C69968',
      leather: '#5A3A22',
      iron: '#363C45',
      brass: '#D4A24C',
      ember: '#FF8C24',
      flame: '#FFB833'
    },
    forest_granite: {
      stoneA: '#6E797A',
      stoneB: '#5B6862',
      earth: '#4E463A',
      ash: '#2E3237',
      wood: '#7A4D2B',
      woodCut: '#B88D5E',
      leather: '#613E24',
      iron: '#3B424A',
      brass: '#CCA04E',
      ember: '#FF7A1F',
      flame: '#FFA726'
    },
    obsidian_hearth: {
      stoneA: '#4A4F5A',
      stoneB: '#3B3F4A',
      earth: '#3F3A37',
      ash: '#25282D',
      wood: '#6B4226',
      woodCut: '#AD8258',
      leather: '#4E311D',
      iron: '#2E333B',
      brass: '#E2B04A',
      ember: '#FF5E1A',
      flame: '#FF9829'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.river_stone;
  const emberHex = resolveHex(accentColor, pal.ember);
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const rPit = pitRadius * S;
  const rInner = rPit * 0.84;
  const rPad = rPit + 0.20 * S;
  const padH = 0.042 * S;
  const ashH = 0.095 * S;
  const stoneBotR = 0.145 * S;
  const stoneBotH = 0.175 * S;
  const stoneTopR = 0.118 * S;
  const stoneTopH = 0.132 * S;
  const flameTopY = 0.41 * S;
  const rTripodFoot = rPit + 0.16 * S;
  const tripodApexY = 1.18 * S;
  const rCauldron = 0.185 * S;
  const cauldronBotY = 0.49 * S;
  const cauldronH = 0.24 * S;
  const rLog = 0.056 * S;
  const rStack = rPit + 0.34 * S;

  const L = strictLayout({
    S, rPit, rInner, rPad, padH, ashH,
    stoneBotR, stoneBotH, stoneTopR, stoneTopH,
    flameTopY, rTripodFoot, tripodApexY,
    rCauldron, cauldronBotY, cauldronH, rLog, rStack,
    hasCookingRig, hasSideLogStack
  });

  const matStoneA = makeMat('mat_pit_stone_a', 'stone_mineral', {
    color: pal.stoneA, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matStoneB = makeMat('mat_pit_stone_b', 'stone_mineral', {
    color: pal.stoneB, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matEarth = makeMat('mat_pit_earth', 'stone_mineral', {
    color: pal.earth, roughness: 0.92, metalness: 0.0, microTexture: true, microKind: 'stone'
  });
  const matAsh = makeMat('mat_pit_ash', 'stone_mineral', {
    color: pal.ash, roughness: 0.92, metalness: 0.0
  });
  const matWood = makeMat('mat_pit_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'bark'
  });
  const matWoodCut = makeMat('mat_pit_wood_cut', 'wood_natural', {
    color: pal.woodCut, roughness: 0.70, metalness: 0.02
  });
  const matLeather = makeMat('mat_pit_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.66, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matIron = makeMat('mat_pit_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_pit_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matEmber = makeMat('mat_pit_ember', 'emissive_core', {
    color: emberHex, roughness: 0.22, metalness: 0.05,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.45,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_pit_flame', 'emissive_core', {
    color: flameHex, roughness: 0.16, metalness: 0.02,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.28 : 0.35,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.28,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.river_stone;
    const eHex = rHex(applied.accentColor, p.ember);
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_pit_stone_a) matByName.mat_pit_stone_a.color.set(p.stoneA);
    if (matByName.mat_pit_stone_b) matByName.mat_pit_stone_b.color.set(p.stoneB);
    if (matByName.mat_pit_earth) matByName.mat_pit_earth.color.set(p.earth);
    if (matByName.mat_pit_ash) matByName.mat_pit_ash.color.set(p.ash);
    if (matByName.mat_pit_wood) matByName.mat_pit_wood.color.set(p.wood);
    if (matByName.mat_pit_wood_cut) matByName.mat_pit_wood_cut.color.set(p.woodCut);
    if (matByName.mat_pit_leather) matByName.mat_pit_leather.color.set(p.leather);
    if (matByName.mat_pit_iron) matByName.mat_pit_iron.color.set(p.iron);
    if (matByName.mat_pit_brass) matByName.mat_pit_brass.color.set(p.brass);
    if (matByName.mat_pit_ember) {
      matByName.mat_pit_ember.color.set(eHex);
      setDayEmissive(matByName.mat_pit_ember, eHex, 0.45);
      setNightEmissive(matByName.mat_pit_ember, eHex, 1.55);
    }
    if (matByName.mat_pit_flame) {
      matByName.mat_pit_flame.color.set(fHex);
      setDayEmissive(matByName.mat_pit_flame, fHex, 0.35);
      setNightEmissive(matByName.mat_pit_flame, fHex, 1.28);
    }
  });

  const pitRingGroup = makeGroup('pit_ring_group');
  animGroup.add(pitRingGroup);

  const earthPadGeo = makeLatheProfile([
    [0, 0],
    [L.rPad, 0],
    [L.rPad * 0.97, L.padH * 0.55],
    [L.rPit * 1.06, L.padH],
    [0, L.padH]
  ], 20);
  const earthPad = markNamedPart(makeMesh('pit_earth_pad', earthPadGeo, matEarth));
  pitRingGroup.add(earthPad);
  earthPadGeo.dispose();

  const ashBedGeo = makeLatheProfile([
    [0, L.padH * 0.5],
    [L.rInner, L.padH * 0.5],
    [L.rInner * 0.88, L.padH + 0.018 * S],
    [L.rInner * 0.52, L.ashH * 0.86],
    [L.rInner * 0.18, L.ashH],
    [0, L.ashH]
  ], 18);
  const ashBed = markNamedPart(makeMesh('pit_ash_bed', ashBedGeo, matAsh));
  pitRingGroup.add(ashBed);
  ashBedGeo.dispose();

  const botStoneCount = 12;
  for (let i = 0; i < botStoneCount; i++) {
    const ang = (i / botStoneCount) * Math.PI * 2;
    const sizeJitter = 0.92 + rand() * 0.16;
    const rawStone = makeSmoothBlob(L.stoneBotR * sizeJitter, {
      wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.6,
      scaleX: 1.18, scaleY: 0.72, scaleZ: 0.94, seed: 101 + i * 7
    });
    const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(rawStone), 0.16);
    const stone = makeMesh(`pit_stone_bot_${i}`, stoneGeo, i % 2 === 0 ? matStoneA : matStoneB);
    const radialJitter = (rand() - 0.5) * 0.025 * S;
    const rad = L.rPit + radialJitter;
    stone.position.set(
      Math.sin(ang) * rad,
      L.padH * 0.55 + L.stoneBotH * 0.44 * sizeJitter,
      Math.cos(ang) * rad
    );
    stone.rotation.set(
      (rand() - 0.5) * 0.10,
      ang + (rand() - 0.5) * 0.18,
      (rand() - 0.5) * 0.10
    );
    pitRingGroup.add(stone);
    stoneGeo.dispose();
  }

  const topStoneAngles = [0.26, 0.78, 1.32, 2.38, 2.92, 3.46, 4.52, 5.06];
  for (let i = 0; i < topStoneAngles.length; i++) {
    const ang = topStoneAngles[i];
    const sizeJitter = 0.90 + rand() * 0.15;
    const rawCap = makeSmoothBlob(L.stoneTopR * sizeJitter, {
      wSeg: 8, hSeg: 6, amp: 0.11, freq: 2.8,
      scaleX: 1.20, scaleY: 0.64, scaleZ: 0.90, seed: 240 + i * 11
    });
    const capGeo = bakeConvexEdgeHighlight(makeFaceted(rawCap), 0.16);
    const cap = makeMesh(`pit_stone_top_${i}`, capGeo, i % 2 === 0 ? matStoneB : matStoneA);
    const rad = L.rPit - 0.012 * S;
    cap.position.set(
      Math.sin(ang) * rad,
      L.padH * 0.55 + L.stoneBotH * 0.78 + L.stoneTopH * 0.36 * sizeJitter,
      Math.cos(ang) * rad
    );
    cap.rotation.set(
      (rand() - 0.5) * 0.09,
      ang + (rand() - 0.5) * 0.22,
      (rand() - 0.5) * 0.09
    );
    pitRingGroup.add(cap);
    capGeo.dispose();
  }

  const badgeBackingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.115 * S, 0.032 * S, 0.008 * S, 1, 2.6));
  const badgeBacking = markNamedPart(makeMesh('pit_hearth_badge', badgeBackingGeo, matIron));
  badgeBacking.position.set(0, L.padH * 0.55 + L.stoneBotH * 0.52, L.rPit + L.stoneBotR * 0.86);
  pitRingGroup.add(badgeBacking);
  badgeBackingGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const rivet = makeMesh(`pit_badge_rivet_${sideTag}`, rivetGeo, matBrass);
    rivet.position.set(sx * 0.082 * S, L.padH * 0.55 + L.stoneBotH * 0.52, L.rPit + L.stoneBotR * 0.86 + 0.016 * S);
    pitRingGroup.add(rivet);
  }
  rivetGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_camp_emblem', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(46, h * 0.74);
    ctx2d.quadraticCurveTo(32, h * 0.44, 46, h * 0.22);
    ctx2d.quadraticCurveTo(60, h * 0.44, 46, h * 0.74);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP 01', 74, h * 0.52, w - 92);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.24 });

  mountSurfaceDecal('pit_camp_emblem_decal', badgeBacking, matBadgeDecal, [0.165 * S, 0.084 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: pitRingGroup
  });

  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + 0.35;
    const dist = (i === 0 ? 0.03 : 0.14 + (i % 2) * 0.08) * S;
    const rCoal = (0.044 + (i % 3) * 0.011) * S;
    const rawCoal = makeSmoothBlob(rCoal, {
      wSeg: 6, hSeg: 5, amp: 0.14, freq: 3.1, scaleX: 1.2, scaleY: 0.68, scaleZ: 1.0, seed: 310 + i * 9
    });
    const coalGeo = bakeConvexEdgeHighlight(makeFaceted(rawCoal), 0.14);
    const coal = makeMesh(`pit_ember_coal_${i}`, coalGeo, matEmber, false);
    coal.position.set(Math.sin(ang) * dist, L.ashH * 0.88 + rCoal * 0.28, Math.cos(ang) * dist);
    coal.rotation.set(0.2 * i, 0.9 * i, 0.15 * i);
    pitRingGroup.add(coal);
    coalGeo.dispose();
  }

  const fireLogCount = 5;
  for (let i = 0; i < fireLogCount; i++) {
    const ang = (i / fireLogCount) * Math.PI * 2 + 0.22;
    const outerDist = L.rInner * 0.72;
    const innerDist = 0.055 * S;
    const logPts = [
      [Math.sin(ang) * outerDist, L.padH + 0.025 * S, Math.cos(ang) * outerDist],
      [Math.sin(ang + 0.08) * (outerDist * 0.48), L.ashH + 0.075 * S, Math.cos(ang + 0.08) * (outerDist * 0.48)],
      [Math.sin(ang + 0.18) * innerDist, L.ashH + 0.145 * S + (i % 2) * 0.025 * S, Math.cos(ang + 0.18) * innerDist]
    ];
    const logGeo = makeTaperedTube(logPts, [0.046 * S, 0.042 * S, 0.034 * S], 8, 7, { capEnds: true });
    const logMesh = makeMesh(`pit_fire_log_${i}`, logGeo, matWood);
    pitRingGroup.add(logMesh);
    logGeo.dispose();

    const endCapGeo = new THREE.CylinderGeometry(0.038 * S, 0.040 * S, 0.012 * S, 7);
    const endCap = makeMesh(`pit_fire_log_cut_${i}`, endCapGeo, matWoodCut, false);
    endCap.position.set(logPts[0][0], logPts[0][1], logPts[0][2]);
    endCap.lookAt(logPts[1][0], logPts[1][1], logPts[1][2]);
    endCap.rotateX(Math.PI / 2);
    pitRingGroup.add(endCap);
    endCapGeo.dispose();
  }

  const coreFlameGeo = makeTaperedTube([
    [0, L.ashH * 0.85, 0],
    [0.018 * S, L.ashH + 0.11 * S, 0.012 * S],
    [-0.014 * S, L.ashH + 0.22 * S, -0.010 * S],
    [0.008 * S, L.flameTopY, 0.006 * S]
  ], [0.068 * S, 0.082 * S, 0.042 * S, 0.006 * S], 10, 8, { capEnds: true });
  const coreFlame = markNamedPart(makeMesh('pit_flame_core', coreFlameGeo, matEmber, false));
  pitRingGroup.add(coreFlame);
  coreFlameGeo.dispose();

  const flameSpecs = [
    { ang: 0.4, dist: 0.085, h: 0.34, lean: 0.045, rMid: 0.056 },
    { ang: 2.0, dist: 0.090, h: 0.36, lean: 0.052, rMid: 0.058 },
    { ang: 3.6, dist: 0.082, h: 0.32, lean: 0.042, rMid: 0.052 },
    { ang: 5.1, dist: 0.088, h: 0.35, lean: 0.048, rMid: 0.055 }
  ];
  for (let i = 0; i < flameSpecs.length; i++) {
    const f = flameSpecs[i];
    const sx = Math.sin(f.ang);
    const cz = Math.cos(f.ang);
    const tongueGeo = makeTaperedTube([
      [sx * f.dist * S, L.ashH * 0.88, cz * f.dist * S],
      [sx * (f.dist + 0.03) * S, L.ashH + 0.095 * S, cz * (f.dist + 0.03) * S],
      [sx * (f.dist - 0.025) * S, L.ashH + 0.185 * S, cz * (f.dist - 0.025) * S],
      [sx * f.lean * S, f.h * S, cz * f.lean * S]
    ], [0.044 * S, f.rMid * S, 0.028 * S, 0.005 * S], 9, 7, { capEnds: true });
    const tongue = makeMesh(`pit_flame_tongue_${i}`, tongueGeo, matFlame, false);
    pitRingGroup.add(tongue);
    tongueGeo.dispose();
  }

  addAutoCollider(pitRingGroup, {
    name: 'col_fire_pit_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  if (L.hasCookingRig) {
    const rigGroup = makeGroup('cooking_rig_group');
    animGroup.add(rigGroup);

    const tripodAngles = [Math.PI * 0.22, Math.PI * 0.88, Math.PI * 1.54];
    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.032 * S, 0.082 * S, 0.008 * S, 1, 2.8));
    for (let i = 0; i < tripodAngles.length; i++) {
      const ang = tripodAngles[i];
      const fx = Math.sin(ang) * L.rTripodFoot;
      const fz = Math.cos(ang) * L.rTripodFoot;
      const foot = makeMesh(`tripod_foot_${i}`, footPadGeo, matIron);
      foot.position.set(fx, 0.016 * S, fz);
      foot.rotation.y = ang;
      rigGroup.add(foot);

      makeStrutBetween(
        `tripod_leg_${i}`,
        [fx, 0.024 * S, fz],
        [Math.sin(ang) * 0.022 * S, L.tripodApexY, Math.cos(ang) * 0.022 * S],
        [0.022 * S, 0.017 * S],
        matIron,
        { embed: 0.022 * S, radialSeg: 8, parent: rigGroup }
      );
    }
    footPadGeo.dispose();

    const apexCollarGeo = makeLatheProfile([
      [0, L.tripodApexY - 0.06 * S],
      [0.056 * S, L.tripodApexY - 0.055 * S],
      [0.062 * S, L.tripodApexY - 0.015 * S],
      [0.052 * S, L.tripodApexY + 0.035 * S],
      [0.036 * S, L.tripodApexY + 0.055 * S],
      [0, L.tripodApexY + 0.058 * S]
    ], 14);
    const apexCollar = markNamedPart(makeMesh('tripod_apex_collar', apexCollarGeo, matIron));
    rigGroup.add(apexCollar);
    apexCollarGeo.dispose();

    const apexRingGeo = new THREE.TorusGeometry(0.048 * S, 0.012 * S, 8, 14);
    const apexRing = makeMesh('tripod_apex_ring', apexRingGeo, matBrass);
    apexRing.position.set(0, L.tripodApexY + 0.088 * S, 0);
    rigGroup.add(apexRing);
    apexRingGeo.dispose();

    const chainStartY = L.tripodApexY - 0.06 * S;
    const bailTopY = L.cauldronBotY + L.cauldronH + 0.145 * S;
    const linkCount = 5;
    const linkSpan = (chainStartY - bailTopY) / linkCount;
    const linkGeo = new THREE.TorusGeometry(linkSpan * 0.56, 0.009 * S, 6, 12);
    for (let i = 0; i < linkCount; i++) {
      const link = makeMesh(`tripod_chain_link_${i}`, linkGeo, matIron);
      link.position.set(0, chainStartY - (i + 0.5) * linkSpan, 0);
      link.rotation.y = (i % 2) * (Math.PI / 2);
      rigGroup.add(link);
    }
    linkGeo.dispose();

    const potGeo = makeLatheProfile([
      [0, L.cauldronBotY],
      [L.rCauldron * 0.52, L.cauldronBotY + 0.012 * S],
      [L.rCauldron * 0.92, L.cauldronBotY + L.cauldronH * 0.34],
      [L.rCauldron, L.cauldronBotY + L.cauldronH * 0.62],
      [L.rCauldron * 0.88, L.cauldronBotY + L.cauldronH * 0.88],
      [L.rCauldron * 0.98, L.cauldronBotY + L.cauldronH * 0.96],
      [L.rCauldron * 0.96, L.cauldronBotY + L.cauldronH],
      [0, L.cauldronBotY + L.cauldronH]
    ], 18);
    const cauldron = markNamedPart(makeMesh('cooking_cauldron', potGeo, matIron));
    rigGroup.add(cauldron);
    potGeo.dispose();

    const lidY = L.cauldronBotY + L.cauldronH - 0.008 * S;
    const lidGeo = makeLatheProfile([
      [0, lidY],
      [L.rCauldron * 0.92, lidY],
      [L.rCauldron * 0.94, lidY + 0.024 * S],
      [L.rCauldron * 0.66, lidY + 0.056 * S],
      [L.rCauldron * 0.24, lidY + 0.072 * S],
      [0, lidY + 0.076 * S]
    ], 18);
    const cauldronLid = markNamedPart(makeMesh('cauldron_lid', lidGeo, matIron));
    rigGroup.add(cauldronLid);
    lidGeo.dispose();

    const knobGeo = makeLatheProfile([
      [0, lidY + 0.068 * S],
      [0.018 * S, lidY + 0.072 * S],
      [0.014 * S, lidY + 0.092 * S],
      [0.032 * S, lidY + 0.106 * S],
      [0.024 * S, lidY + 0.122 * S],
      [0, lidY + 0.125 * S]
    ], 12);
    const lidKnob = makeMesh('cauldron_lid_knob', knobGeo, matBrass);
    rigGroup.add(lidKnob);
    knobGeo.dispose();

    const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.044 * S, 0.036 * S, 0.008 * S, 1, 2.6));
    for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
      const ear = makeMesh(`cauldron_ear_${sideTag}`, earGeo, matBrass);
      ear.position.set(sx * (L.rCauldron * 0.94), L.cauldronBotY + L.cauldronH * 0.88, 0);
      rigGroup.add(ear);
    }
    earGeo.dispose();

    const bailPts = [
      [-L.rCauldron * 0.96, L.cauldronBotY + L.cauldronH * 0.90, 0],
      [-L.rCauldron * 0.82, L.cauldronBotY + L.cauldronH + 0.105 * S, 0],
      [0, bailTopY, 0],
      [L.rCauldron * 0.82, L.cauldronBotY + L.cauldronH + 0.105 * S, 0],
      [L.rCauldron * 0.96, L.cauldronBotY + L.cauldronH * 0.90, 0]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.011 * S, 14, 7, { capEnds: true });
    const bail = makeMesh('cauldron_bail_handle', bailGeo, matIron);
    rigGroup.add(bail);
    bailGeo.dispose();

    const gratePostAng = Math.PI * 1.22;
    const gx = Math.sin(gratePostAng) * (L.rPit + 0.10 * S);
    const gz = Math.cos(gratePostAng) * (L.rPit + 0.10 * S);
    const grateY = 0.34 * S;
    const grateCenterX = Math.sin(gratePostAng) * (L.rPit * 0.56);
    const grateCenterZ = Math.cos(gratePostAng) * (L.rPit * 0.56);
    makeStrutBetween('grate_post', [gx, 0.012 * S, gz], [gx, grateY + 0.08 * S, gz], 0.016 * S, matIron, {
      embed: 0.018 * S, radialSeg: 8, parent: rigGroup
    });
    makeStrutBetween('grate_swing_arm', [gx, grateY, gz], [grateCenterX, grateY, grateCenterZ], 0.013 * S, matIron, {
      embed: 0.016 * S, radialSeg: 8, parent: rigGroup
    });
    const rGrate = 0.155 * S;
    const grateRingGeo = new THREE.TorusGeometry(rGrate, 0.010 * S, 7, 16);
    const grateRing = markNamedPart(makeMesh('grate_ring', grateRingGeo, matIron));
    grateRing.rotation.x = Math.PI / 2;
    grateRing.position.set(grateCenterX, grateY, grateCenterZ);
    rigGroup.add(grateRing);
    grateRingGeo.dispose();

    for (let bi = -1; bi <= 1; bi++) {
      const zOff = bi * 0.068 * S;
      const chordHalf = Math.sqrt(Math.max(0.001, rGrate * rGrate - zOff * zOff));
      makeStrutBetween(
        `grate_bar_${bi + 1}`,
        [grateCenterX - chordHalf, grateY, grateCenterZ + zOff],
        [grateCenterX + chordHalf, grateY, grateCenterZ + zOff],
        0.007 * S,
        matIron,
        { embed: 0.008 * S, radialSeg: 6, parent: rigGroup }
      );
    }

    addAutoCollider(rigGroup, {
      name: 'col_cooking_rig',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  if (L.hasSideLogStack) {
    const stackGroup = makeGroup('side_woodpile_group');
    animGroup.add(stackGroup);

    const stackCenterX = L.rStack * 0.90;
    const stackCenterZ = L.rStack * 0.42;
    const stackYaw = -0.45;
    const logLen = 0.42 * S;
    const yRow1 = L.rLog + 0.004 * S;
    const yRow2 = yRow1 + L.rLog * Math.sqrt(3);

    const pileHost = makeGroup('side_log_bundle_host');
    pileHost.position.set(stackCenterX, 0, stackCenterZ);
    pileHost.rotation.y = stackYaw;
    stackGroup.add(pileHost);

    const pileOffsets = [
      [-L.rLog * 2.04, yRow1],
      [0, yRow1],
      [L.rLog * 2.04, yRow1],
      [-L.rLog * 1.02, yRow2],
      [L.rLog * 1.02, yRow2]
    ];
    for (let i = 0; i < pileOffsets.length; i++) {
      const [px, py] = pileOffsets[i];
      const tilt = (rand() - 0.5) * 0.03;
      const logGeo = makeTaperedTube([
        [px, py, -logLen * 0.5],
        [px + tilt * S, py + 0.004 * S, 0],
        [px, py, logLen * 0.5]
      ], [L.rLog * 0.96, L.rLog, L.rLog * 0.95], 8, 8, { capEnds: true });
      const logMesh = makeMesh(`side_log_${i}`, logGeo, matWood);
      pileHost.add(logMesh);
      logGeo.dispose();

      const cutGeo = new THREE.CylinderGeometry(L.rLog * 0.82, L.rLog * 0.82, 0.010 * S, 8);
      const cutF = makeMesh(`side_log_end_${i}`, cutGeo, matWoodCut, false);
      cutF.rotation.x = Math.PI / 2;
      cutF.position.set(px, py, logLen * 0.5 + 0.002 * S);
      pileHost.add(cutF);
      cutGeo.dispose();
    }

    const strapPts = [
      [-L.rLog * 3.12, yRow1 - L.rLog * 0.65, 0],
      [L.rLog * 3.12, yRow1 - L.rLog * 0.65, 0],
      [L.rLog * 2.24, yRow2 + L.rLog * 0.95, 0],
      [0, yRow2 + L.rLog * 1.12, 0],
      [-L.rLog * 2.24, yRow2 + L.rLog * 0.95, 0]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.016 * S, 24, 6, { closed: true, profile: 'strap', aspect: 2.2 });
    const strapMesh = markNamedPart(makeMesh('side_log_strap', strapGeo, matLeather));
    pileHost.add(strapMesh);
    strapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.048 * S, 0.006 * S, 1, 2.8));
    const buckle = makeMesh('side_log_buckle', buckleGeo, matBrass);
    buckle.position.set(0, yRow2 + L.rLog * 1.15, 0);
    pileHost.add(buckle);
    buckleGeo.dispose();

    const pokerBase = [-L.rPit * 0.78, 0.018 * S, L.rPit * 0.86];
    const pokerTop = [-L.rPit * 0.52, 0.56 * S, L.rPit * 0.62];
    makeStrutBetween('fire_poker_shaft', pokerBase, pokerTop, 0.011 * S, matIron, {
      embed: 0.014 * S, radialSeg: 7, parent: stackGroup
    });
    const pokerHandleGeo = makeTaperedTube([
      [pokerTop[0], pokerTop[1], pokerTop[2]],
      [pokerTop[0] + 0.045 * S, pokerTop[1] + 0.11 * S, pokerTop[2] - 0.042 * S]
    ], [0.018 * S, 0.022 * S], 6, 8, { capEnds: true });
    const pokerHandle = markNamedPart(makeMesh('fire_poker_handle', pokerHandleGeo, matWood));
    stackGroup.add(pokerHandle);
    pokerHandleGeo.dispose();

    const pokerPommelGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);
    const pokerPommel = makeMesh('fire_poker_pommel', pokerPommelGeo, matBrass);
    pokerPommel.position.set(pokerTop[0] + 0.048 * S, pokerTop[1] + 0.116 * S, pokerTop[2] - 0.045 * S);
    stackGroup.add(pokerPommel);
    pokerPommelGeo.dispose();

    addAutoCollider(stackGroup, {
      name: 'col_side_woodpile',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  addSocket('interior_socket', animGroup, [0, L.ashH + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket(
    'top_stack',
    animGroup,
    [0, L.hasCookingRig ? (L.cauldronBotY + L.cauldronH + 0.125 * S) : (L.flameTopY + 0.04 * S), 0],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );
  addSocket('slot_1', animGroup, [L.rPit * 0.55, L.padH, L.rPit * 0.88], [0, 0.45, 0], {
    accepts: ['prop_small', 'tool', 'pickup']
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