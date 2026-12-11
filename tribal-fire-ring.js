// Asset: tribal_fire_ring | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Role: crafting_outdoor_station

export const meta = {
  id: 'tribal_fire_ring',
  name: 'Tribal Fire Ring',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['tribal', 'campfire', 'fire_ring', 'camping', 'outdoor', 'hearth', 'totem', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    fire_core: 'Center ember bed for cooking pots, spit roasts, or ritual flame VFX',
    top_stack: 'Suspended tripod hook anchor for hanging a cauldron or kettle',
    slot_1: 'Front-left hearthside seating or tribal offering placement spot',
    slot_2: 'Front-right hearthside placement spot for firewood or gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ember_basalt',
      options: ['ember_basalt', 'desert_sandstone', 'jade_shaman']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ringRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.05,
      step: 0.05
    },
    stoneCount: {
      type: 'number',
      group: 'structure',
      default: 10,
      min: 8,
      max: 14,
      step: 2
    },
    hearthAccessory: {
      type: 'select',
      group: 'structure',
      default: 'tripod_and_totems',
      options: ['tripod_and_totems', 'tripod_only', 'totems_only', 'open_hearth']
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tribal Hearth Campfire',
      values: {
        colorway: 'ember_basalt',
        accentColor: '',
        ringRadius: 0.78,
        stoneCount: 10,
        hearthAccessory: 'tripod_and_totems',
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Nomad Fire Pit',
      values: {
        colorway: 'desert_sandstone',
        accentColor: '',
        ringRadius: 0.58,
        stoneCount: 8,
        hearthAccessory: 'open_hearth',
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Chieftain Ritual Ring',
      values: {
        colorway: 'jade_shaman',
        accentColor: '',
        ringRadius: 1.05,
        stoneCount: 14,
        hearthAccessory: 'tripod_and_totems',
        nightMode: false,
        scale: 1.2
      }
    },
    night_or_state: {
      label: 'Midnight Ember Shrine',
      values: {
        colorway: 'ember_basalt',
        accentColor: '#FF9E2C',
        ringRadius: 0.84,
        stoneCount: 12,
        hearthAccessory: 'totems_only',
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Desert Cookfire Tripod',
      values: {
        colorway: 'desert_sandstone',
        accentColor: '#00E5FF',
        ringRadius: 0.72,
        stoneCount: 10,
        hearthAccessory: 'tripod_only',
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'tribal_cooking_cauldron',
    'carved_log_bench',
    'tribal_totem_torch',
    'woven_camping_tent'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ember_basalt', 'desert_sandstone', 'jade_shaman'], 'ember_basalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ringRadius = clamp(options.ringRadius, 0.58, 1.05, 0.78);
  const stoneCount = clampInt(options.stoneCount, 8, 14, 10);
  const hearthAccessory = pick(
    options.hearthAccessory,
    ['tripod_and_totems', 'tripod_only', 'totems_only', 'open_hearth'],
    'tripod_and_totems'
  );
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, ringRadius, stoneCount, hearthAccessory, nightMode, scale: scaleVal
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
    ember_basalt: {
      earth: '#3A322C',
      stone: '#6B727E',
      stoneAlt: '#535A66',
      charWood: '#4B3323',
      timber: '#946239',
      rope: '#C9A875',
      bone: '#EFE4CE',
      iron: '#383F48',
      brass: '#D4A24C',
      ember: '#FF8C1A',
      flame: '#FF4E1A',
      paint: '#C93B4B'
    },
    desert_sandstone: {
      earth: '#5B4634',
      stone: '#C69D6B',
      stoneAlt: '#A87D4E',
      charWood: '#523826',
      timber: '#8A5630',
      rope: '#DEC293',
      bone: '#F5EAD6',
      iron: '#423A36',
      brass: '#DFAA46',
      ember: '#FF9E2C',
      flame: '#FF5A1F',
      paint: '#2F6FD6'
    },
    jade_shaman: {
      earth: '#323834',
      stone: '#5E726B',
      stoneAlt: '#465852',
      charWood: '#3F2E24',
      timber: '#7A5233',
      rope: '#BFA47A',
      bone: '#E9E2CF',
      iron: '#313940',
      brass: '#D8B052',
      ember: '#00E5B8',
      flame: '#28C76F',
      paint: '#E09F3E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ember_basalt;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const hasTripod = hearthAccessory === 'tripod_and_totems' || hearthAccessory === 'tripod_only';
  const hasTotems = hearthAccessory === 'tripod_and_totems' || hearthAccessory === 'totems_only';
  const rRing = ringRadius * S;
  const rPit = rRing * 0.68;
  const earthH = 0.085 * S;
  const stoneBaseH = 0.24 * S;
  const rStone = Math.min(0.165 * S, (Math.PI * rRing) / stoneCount * 0.86);
  const rLog = 0.052 * S;
  const logLen = rPit * 1.18;
  const rPole = 0.032 * S;
  const tripodTopY = Math.max(1.22 * S, rRing * 1.62);
  const hookY = tripodTopY * 0.56;
  const stakeH = Math.max(0.88 * S, rRing * 1.12);
  const rStake = 0.048 * S;

  const L = strictLayout({
    S, hasTripod, hasTotems, stoneCount,
    rRing, rPit, earthH, stoneBaseH, rStone,
    rLog, logLen, rPole, tripodTopY, hookY, stakeH, rStake
  });

  const matEarth = makeMat('mat_hearth_earth', 'stone_mineral', {
    color: pal.earth, roughness: 0.92, metalness: 0.0, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matStone = makeMat('mat_ring_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matStoneAlt = makeMat('mat_stone_accent', 'stone_mineral', {
    color: pal.stoneAlt, roughness: 0.84, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matCharWood = makeMat('mat_charred_wood', 'wood_natural', {
    color: pal.charWood, roughness: 0.78, metalness: 0.02, microKind: 'bark'
  });
  const matTimber = makeMat('mat_timber_pole', 'wood_natural', {
    color: pal.timber, roughness: 0.70, metalness: 0.03, microKind: 'wood'
  });
  const matRope = makeMat('mat_rope_lashing', 'cloth_accent', {
    color: pal.rope, roughness: 0.82, metalness: 0.0, microKind: 'woven_basket'
  });
  const matBone = makeMat('mat_bone_charm', 'organic_skin', {
    color: pal.bone, roughness: 0.46, metalness: 0.04, microKind: 'horn_bone'
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_brass_ring', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matEmber = makeMat('mat_ember_core', 'emissive_core', {
    color: emberHex, roughness: 0.14, metalness: 0.08,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.55,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.55,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_flame_outer', 'emissive_core', {
    color: pal.flame, roughness: 0.16, metalness: 0.05,
    emissive: pal.flame, emissiveIntensity: nightMode ? 1.35 : 0.38,
    dayEmissive: pal.flame, dayEmissiveIntensity: 0.38,
    nightEmissive: pal.flame, nightEmissiveIntensity: 1.35,
    nightUseAccent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ember_basalt;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_hearth_earth) matByName.mat_hearth_earth.color.set(p.earth);
    if (matByName.mat_ring_stone) matByName.mat_ring_stone.color.set(p.stone);
    if (matByName.mat_stone_accent) matByName.mat_stone_accent.color.set(p.stoneAlt);
    if (matByName.mat_charred_wood) matByName.mat_charred_wood.color.set(p.charWood);
    if (matByName.mat_timber_pole) matByName.mat_timber_pole.color.set(p.timber);
    if (matByName.mat_rope_lashing) matByName.mat_rope_lashing.color.set(p.rope);
    if (matByName.mat_bone_charm) matByName.mat_bone_charm.color.set(p.bone);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_brass_ring) matByName.mat_brass_ring.color.set(p.brass);
    if (matByName.mat_ember_core) {
      matByName.mat_ember_core.color.set(eHex);
      setDayEmissive(matByName.mat_ember_core, eHex, 0.55);
      setNightEmissive(matByName.mat_ember_core, eHex, 1.65);
    }
    if (matByName.mat_flame_outer) {
      matByName.mat_flame_outer.color.set(p.flame);
      setDayEmissive(matByName.mat_flame_outer, p.flame, 0.38);
      setNightEmissive(matByName.mat_flame_outer, p.flame, 1.35);
    }
  });

  // 1. Grounded Ash & Packed Earth Hearth Basin
  const earthProfile = [
    [0, 0],
    [L.rRing + 0.24 * S, 0],
    [L.rRing + 0.19 * S, L.earthH * 0.42],
    [L.rRing + 0.05 * S, L.earthH],
    [L.rPit + 0.06 * S, L.earthH * 0.92],
    [L.rPit * 0.88, L.earthH * 0.56],
    [0, L.earthH * 0.62]
  ];
  const earthGeo = makeLatheProfile(earthProfile, lodSeg(24, 16));
  const earthMesh = markNamedPart(makeMesh('hearth_earth_bed', earthGeo, matEarth));
  animGroup.add(earthMesh);
  earthGeo.dispose();

  // 2. Glowing Coal Mound & Faceted Embers
  const coalMoundGeo = makeSmoothBlob(L.rPit * 0.72, {
    wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.12, freq: 3.4,
    scaleX: 1.0, scaleY: 0.24, scaleZ: 1.0, seed: 11
  });
  const coalMound = markNamedPart(makeMesh('ember_coal_bed', coalMoundGeo, matEmber, false));
  coalMound.position.set(0, L.earthH * 0.72, 0);
  animGroup.add(coalMound);
  coalMoundGeo.dispose();

  const coalNuggetGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.052 * S, 0)));
  for (let c = 0; c < 8; c++) {
    const ang = (c / 8) * Math.PI * 2 + 0.35;
    const rad = L.rPit * (0.26 + (c % 3) * 0.14);
    const nugget = makeMesh(`ember_nugget_${c + 1}`, coalNuggetGeo, c % 2 === 0 ? matEmber : matFlame, false);
    nugget.position.set(Math.cos(ang) * rad, L.earthH * 0.82 + (c % 2) * 0.018 * S, Math.sin(ang) * rad);
    nugget.scale.set(1.15, 0.65, 0.95);
    nugget.rotation.set(0.3 * c, ang, 0.2 * c);
    animGroup.add(nugget);
  }
  coalNuggetGeo.dispose();

  // 3. Tribal Stone Ring (Alternating River Boulders & Chiseled Monolith Stones + Chinking Pebbles)
  let frontHeroStone = null;
  const pebbleGeo = makeSmoothBlob(L.rStone * 0.38, {
    wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.8, scaleX: 1.1, scaleY: 0.65, scaleZ: 0.9, seed: 31
  });

  for (let i = 0; i < L.stoneCount; i++) {
    const ang = (i / L.stoneCount) * Math.PI * 2 + Math.PI * 0.5;
    const isHeroFront = i === 0;
    const isMonolith = isHeroFront || i % 3 === 0;
    const wVar = isHeroFront ? 1.24 : 0.88 + rand() * 0.26;
    const hVar = isHeroFront ? 1.18 : 0.82 + rand() * 0.36;
    const dVar = isHeroFront ? 1.08 : 0.85 + rand() * 0.24;
    const sH = L.stoneBaseH * hVar;

    let sGeo;
    if (isMonolith) {
      sGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.rStone * 1.72 * wVar, sH, L.rStone * 1.32 * dVar,
        0.028 * S, { segments: 2, smoothness: 2.35, taper: 0.86 }
      ));
    } else {
      sGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rStone * 0.96, {
        wSeg: 10, hSeg: 8, amp: 0.13, freq: 2.6,
        scaleX: 1.08 * wVar, scaleY: 0.78 * hVar, scaleZ: 0.92 * dVar, seed: 40 + i * 7
      })));
    }

    const stoneMat = isMonolith ? matStoneAlt : matStone;
    const stone = makeMesh(`ring_stone_${i + 1}`, sGeo, stoneMat);
    const radialJitter = isHeroFront ? 0 : (rand() - 0.5) * 0.028 * S;
    const rPos = L.rRing + radialJitter;
    stone.position.set(Math.cos(ang) * rPos, L.earthH * 0.42 + sH * 0.42, Math.sin(ang) * rPos);
    stone.rotation.set(
      isHeroFront ? 0 : (rand() - 0.5) * 0.08,
      Math.atan2(Math.cos(ang), Math.sin(ang)),
      isHeroFront ? 0 : (rand() - 0.5) * 0.08
    );
    animGroup.add(stone);
    if (isHeroFront) {
      frontHeroStone = markNamedPart(stone);
    }
    sGeo.dispose();

    // Chinking stone tucked between ring boulders
    const pAng = ang + (Math.PI / L.stoneCount);
    const pebble = makeMesh(`ring_chink_pebble_${i + 1}`, pebbleGeo, i % 2 === 0 ? matStone : matStoneAlt);
    pebble.position.set(
      Math.cos(pAng) * (L.rRing + 0.06 * S),
      L.earthH * 0.62,
      Math.sin(pAng) * (L.rRing + 0.06 * S)
    );
    pebble.rotation.y = pAng + 0.4;
    animGroup.add(pebble);
  }
  pebbleGeo.dispose();

  // Circular Tribal Sun Medallion Decal on Front Hero Stone (+Z)
  const matSunDecal = makeCanvasDecal('mat_tribal_sun_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#3B2B20';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.paint;
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.78, cy + Math.sin(a) * r * 0.78);
      ctx2d.lineTo(cx + Math.cos(a - 0.16) * r * 0.48, cy + Math.sin(a - 0.16) * r * 0.48);
      ctx2d.lineTo(cx + Math.cos(a + 0.16) * r * 0.48, cy + Math.sin(a + 0.16) * r * 0.48);
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.fillStyle = pal.bone;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.34, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = pal.ember;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.45, metalness: 0.12 });

  if (frontHeroStone) {
    const dSize = Math.min(L.rStone * 1.15, L.stoneBaseH * 0.82);
    mountSurfaceDecal('tribal_hearth_medallion', frontHeroStone, matSunDecal, [dSize, dSize], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  // 4. Crossed Charred Firewood Logs inside Pit + Spare Bundled Firewood (Asymmetry)
  const logCount = 5;
  for (let j = 0; j < logCount; j++) {
    const ang = (j / logCount) * Math.PI * 2 + 0.25;
    const outerX = Math.cos(ang) * (L.rPit * 0.88);
    const outerZ = Math.sin(ang) * (L.rPit * 0.88);
    const innerX = -Math.cos(ang) * (L.rPit * 0.18);
    const innerZ = -Math.sin(ang) * (L.rPit * 0.18);
    const midX = (outerX + innerX) * 0.5 + Math.sin(ang) * 0.025 * S;
    const midZ = (outerZ + innerZ) * 0.5 - Math.cos(ang) * 0.025 * S;
    const tipY = L.earthH + 0.18 * S + (j % 3) * 0.042 * S;
    const logPts = [
      [outerX, L.earthH * 0.82, outerZ],
      [midX, L.earthH + 0.10 * S + (j % 2) * 0.02 * S, midZ],
      [innerX, tipY, innerZ]
    ];
    const logGeo = makeTaperedTube(logPts, [L.rLog * 1.12, L.rLog * 0.96, L.rLog * 0.68], lodSeg(10, 8), lodSeg(8, 6));
    const logMesh = makeMesh(`hearth_log_${j + 1}`, logGeo, matCharWood);
    animGroup.add(logMesh);
    logGeo.dispose();
  }

  // Asymmetric Spare Firewood Stack on Front-Right Apron
  const bundleX = L.rRing * 0.92;
  const bundleZ = L.rRing * 0.64;
  const spareLogLen = 0.42 * S;
  const spareR = 0.044 * S;
  const spareOffsets = [
    [-spareR * 0.95, spareR + 0.008 * S],
    [spareR * 0.95, spareR + 0.008 * S],
    [0, spareR + 0.008 * S + spareR * 1.68]
  ];
  for (let b = 0; b < spareOffsets.length; b++) {
    const [ox, oy] = spareOffsets[b];
    const sLogGeo = makeTaperedTube(
      [[-spareLogLen * 0.5, 0, 0], [0, 0.006 * S, 0], [spareLogLen * 0.5, 0, 0]],
      [spareR, spareR * 0.96, spareR * 0.88],
      8, 8
    );
    const sLog = makeMesh(`spare_firewood_${b + 1}`, sLogGeo, matTimber);
    sLog.position.set(bundleX + ox * 0.72, oy, bundleZ + ox * 0.68);
    sLog.rotation.y = -0.76;
    animGroup.add(sLog);
    sLogGeo.dispose();
  }
  const strapPts = [];
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2;
    strapPts.push([0, Math.sin(a) * spareR * 1.95, Math.cos(a) * spareR * 2.05]);
  }
  const strapGeo = makeTaperedTube(strapPts, 0.011 * S, 16, 6, { closed: true, profile: 'strap', aspect: 1.8 });
  const strapMesh = makeMesh('spare_firewood_strap', strapGeo, matRope);
  strapMesh.position.set(bundleX, spareR * 1.65, bundleZ);
  strapMesh.rotation.y = -0.76;
  animGroup.add(strapMesh);
  strapGeo.dispose();

  // 5. Stylized Sculptural Flame Core & Curling Outer Tongues
  const coreFlameGeo = makeLatheProfile([
    [0, 0],
    [0.095 * S, 0.03 * S],
    [0.115 * S, 0.11 * S],
    [0.078 * S, 0.23 * S],
    [0.032 * S, 0.34 * S],
    [0, 0.42 * S]
  ], lodSeg(12, 8));
  const coreFlame = markNamedPart(makeMesh('hearth_flame_core', coreFlameGeo, matEmber, false));
  coreFlame.position.set(0, L.earthH * 0.78, 0);
  animGroup.add(coreFlame);
  coreFlameGeo.dispose();

  for (let f = 0; f < 4; f++) {
    const fAng = (f / 4) * Math.PI * 2 + 0.4;
    const fRad = 0.085 * S;
    const fH = (0.24 + (f % 2) * 0.07) * S;
    const tonguePts = [
      [Math.cos(fAng) * fRad, L.earthH * 0.78, Math.sin(fAng) * fRad],
      [Math.cos(fAng + 0.25) * fRad * 1.25, L.earthH * 0.78 + fH * 0.48, Math.sin(fAng + 0.25) * fRad * 1.25],
      [Math.cos(fAng - 0.12) * fRad * 0.42, L.earthH * 0.78 + fH, Math.sin(fAng - 0.12) * fRad * 0.42]
    ];
    const tongueGeo = makeTaperedTube(tonguePts, [0.058 * S, 0.042 * S, 0.008 * S], lodSeg(10, 6), lodSeg(8, 6));
    const tongue = makeMesh(`hearth_flame_tongue_${f + 1}`, tongueGeo, f % 2 === 0 ? matFlame : matEmber, false);
    animGroup.add(tongue);
    tongueGeo.dispose();
  }

  // 6. Optional Lashed Tribal Cooking Tripod & Forged Iron Hook
  if (L.hasTripod) {
    const legAngles = [Math.PI * 0.16, Math.PI * 0.84, Math.PI * 1.50];
    const footRad = L.rRing + 0.15 * S;
    const apexOffsetRad = L.rPole * 0.78;
    const poleOverhang = 0.22 * S;

    for (let t = 0; t < 3; t++) {
      const a = legAngles[t];
      const pFoot = [Math.cos(a) * footRad, 0.012 * S, Math.sin(a) * footRad];
      const pApex = [Math.cos(a) * apexOffsetRad, L.tripodTopY, Math.sin(a) * apexOffsetRad];
      const dx = pApex[0] - pFoot[0];
      const dy = pApex[1] - pFoot[1];
      const dz = pApex[2] - pFoot[2];
      const len = Math.hypot(dx, dy, dz) || 1;
      const pTip = [
        pApex[0] + (dx / len) * poleOverhang,
        pApex[1] + (dy / len) * poleOverhang,
        pApex[2] + (dz / len) * poleOverhang
      ];
      const pole = makeStrutBetween(`tripod_pole_${t + 1}`, pFoot, pTip, [L.rPole * 1.12, L.rPole * 0.78], matTimber, {
        embed: 0.012 * S,
        radialSeg: lodSeg(10, 8),
        parent: animGroup
      });
      if (t === 0) markNamedPart(pole);

      // Decorative brass cuff near pole midpoint
      const cuffU = 0.34;
      const cuffMesh = makeMesh(`tripod_cuff_${t + 1}`, new THREE.TorusGeometry(L.rPole * 1.06, 0.008 * S, 6, 12), matBrass);
      cuffMesh.position.set(
        pFoot[0] + dx * cuffU,
        pFoot[1] + dy * cuffU,
        pFoot[2] + dz * cuffU
      );
      cuffMesh.lookAt(pApex[0], pApex[1], pApex[2]);
      animGroup.add(cuffMesh);
    }

    // Coiled Hemp Lashing at Tripod Apex
    const lashGeo = wrapRibbonOnSurface(L.rPole * 2.15, L.tripodTopY - 0.085 * S, L.tripodTopY + 0.065 * S, {
      turns: 4.5, samples: 40, thickness: 0.014 * S, width: 0.024 * S, profile: 'strap'
    });
    const lashMesh = markNamedPart(makeMesh('tripod_rope_lashing', lashGeo, matRope));
    animGroup.add(lashMesh);
    lashGeo.dispose();

    // Forged Iron Suspension Chain & S-Hook
    const ringGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 14);
    const topRing = makeMesh('tripod_iron_ring', ringGeo, matIron);
    topRing.position.set(0, L.tripodTopY - 0.09 * S, 0);
    animGroup.add(topRing);

    const chainTopY = L.tripodTopY - 0.115 * S;
    const chainBotY = L.hookY + 0.11 * S;
    const linkCount = Math.max(3, Math.round((chainTopY - chainBotY) / (0.065 * S)));
    const linkStep = (chainTopY - chainBotY) / linkCount;
    const linkGeo = new THREE.TorusGeometry(0.022 * S, 0.0065 * S, 6, 12);
    for (let l = 0; l < linkCount; l++) {
      const link = makeMesh(`tripod_chain_link_${l + 1}`, linkGeo, matIron);
      link.position.set(0, chainTopY - (l + 0.5) * linkStep, 0);
      link.rotation.y = (l % 2) * (Math.PI * 0.5);
      animGroup.add(link);
    }
    ringGeo.dispose();
    linkGeo.dispose();

    const hookPts = [
      [0, chainBotY + 0.015 * S, 0],
      [0, L.hookY + 0.045 * S, 0],
      [0.028 * S, L.hookY, 0],
      [0.052 * S, L.hookY + 0.025 * S, 0],
      [0.042 * S, L.hookY + 0.062 * S, 0]
    ];
    const hookGeo = makeTaperedTube(hookPts, [0.009 * S, 0.010 * S, 0.011 * S, 0.009 * S, 0.006 * S], 12, 8);
    const hookMesh = markNamedPart(makeMesh('tripod_pot_hook', hookGeo, matIron));
    animGroup.add(hookMesh);
    hookGeo.dispose();
  }

  // 7. Optional Asymmetric Carved Tribal Totem Stakes & Painted Mask Plaques
  if (L.hasTotems) {
    const matTotemDecal = makeCanvasDecal('mat_totem_mask_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3C2719';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.brass;
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);

      // Stylized Tribal Chevron & Eyes
      ctx2d.fillStyle = pal.paint;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.16, h * 0.18);
      ctx2d.lineTo(w * 0.5, h * 0.36);
      ctx2d.lineTo(w * 0.84, h * 0.18);
      ctx2d.lineTo(w * 0.84, h * 0.30);
      ctx2d.lineTo(w * 0.5, h * 0.48);
      ctx2d.lineTo(w * 0.16, h * 0.30);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.fillStyle = pal.bone;
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.34, h * 0.56, w * 0.11, h * 0.06, 0, 0, Math.PI * 2);
      ctx2d.ellipse(w * 0.66, h * 0.56, w * 0.11, h * 0.06, 0, 0, Math.PI * 2);
      ctx2d.fill();

      ctx2d.fillStyle = pal.ember;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.34, h * 0.56, w * 0.045, 0, Math.PI * 2);
      ctx2d.arc(w * 0.66, h * 0.56, w * 0.045, 0, Math.PI * 2);
      ctx2d.fill();

      ctx2d.strokeStyle = pal.bone;
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.24, h * 0.78);
      ctx2d.lineTo(w * 0.37, h * 0.70);
      ctx2d.lineTo(w * 0.50, h * 0.78);
      ctx2d.lineTo(w * 0.63, h * 0.70);
      ctx2d.lineTo(w * 0.76, h * 0.78);
      ctx2d.stroke();
    }, { width: 128, height: 192, roughness: 0.52, metalness: 0.08 });

    const stakeSpecs = [
      { tag: 'l', ang: Math.PI * 1.24, hScale: 1.10, tiltZ: 0.045 },
      { tag: 'r', ang: Math.PI * 1.76, hScale: 0.88, tiltZ: -0.055 }
    ];
    const plaqueShape = [
      [-0.085 * S, 0.13 * S],
      [0.085 * S, 0.13 * S],
      [0.105 * S, 0.0],
      [0.068 * S, -0.13 * S],
      [0, -0.155 * S],
      [-0.068 * S, -0.13 * S],
      [-0.105 * S, 0.0]
    ];
    const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaqueShape, 0.036 * S, 0.008 * S, {
      axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
    }));
    const crownBeadGeo = makeLatheProfile([
      [0, 0], [0.056 * S, 0.02 * S], [0.068 * S, 0.065 * S], [0.042 * S, 0.115 * S], [0, 0.135 * S]
    ], lodSeg(12, 8));

    for (const st of stakeSpecs) {
      const sh = L.stakeH * st.hScale;
      const dist = L.rRing + 0.18 * S;
      const sx = Math.cos(st.ang) * dist;
      const sz = Math.sin(st.ang) * dist;
      const faceYaw = Math.atan2(-sx, -sz);

      const postGeo = makeRoundedBox(L.rStake * 1.9, sh, L.rStake * 1.9, 0.014 * S, {
        segments: 2, smoothness: 2.3, taper: 0.84
      });
      const post = markNamedPart(makeMesh(`totem_stake_${st.tag}`, postGeo, matTimber));
      post.position.set(sx, sh * 0.5 + 0.01 * S, sz);
      post.rotation.set(0, faceYaw, st.tiltZ);
      animGroup.add(post);
      postGeo.dispose();

      // Carved Mask Plaque facing inward/front (+Z of stake)
      const plaqueY = sh * 0.66;
      const plaque = makeMesh(`totem_plaque_${st.tag}`, plaqueGeo, matStoneAlt);
      plaque.position.set(0, plaqueY - sh * 0.5, L.rStake * 0.92);
      post.add(plaque);

      mountSurfaceDecal(`totem_mask_art_${st.tag}`, plaque, matTotemDecal, [0.135 * S, 0.21 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: post
      });

      // Back-side wooden cross-brace & braided rope wrap for back_34 polish
      const backBraceGeo = makeRoundedBox(0.18 * S, 0.038 * S, 0.032 * S, 0.008 * S, 1, 2.4);
      const backBrace = makeMesh(`totem_back_brace_${st.tag}`, backBraceGeo, matCharWood);
      backBrace.position.set(0, plaqueY - sh * 0.5, -L.rStake * 0.88);
      post.add(backBrace);
      backBraceGeo.dispose();

      const ropeBand = makeMesh(`totem_rope_band_${st.tag}`, new THREE.TorusGeometry(L.rStake * 1.08, 0.014 * S, 8, 14), matRope);
      ropeBand.rotation.x = Math.PI * 0.5;
      ropeBand.position.set(0, sh * 0.30 - sh * 0.5, 0);
      post.add(ropeBand);

      // Crown Bone Finial & Brass Collar
      const brassCollar = makeMesh(`totem_brass_collar_${st.tag}`, new THREE.TorusGeometry(L.rStake * 0.92, 0.012 * S, 8, 14), matBrass);
      brassCollar.rotation.x = Math.PI * 0.5;
      brassCollar.position.set(0, sh * 0.5 - 0.015 * S, 0);
      post.add(brassCollar);

      const crown = makeMesh(`totem_bone_crown_${st.tag}`, crownBeadGeo, matBone);
      crown.position.set(0, sh * 0.5 - 0.01 * S, 0);
      post.add(crown);
    }

    plaqueGeo.dispose();
    crownBeadGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('fire_core', animGroup, [0, L.earthH + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.hasTripod ? L.hookY : L.earthH + 0.36 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.rRing * 1.18, 0, L.rRing * 0.68], [0, 0.52, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.rRing * 1.18, 0, L.rRing * 0.68], [0, -0.52, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_fire_ring_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.earthH + L.stoneBaseH) * 0.5, 0],
    halfExtents: [L.rRing + 0.20 * S, (L.earthH + L.stoneBaseH) * 0.5, L.rRing + 0.20 * S],
    layer: 'prop'
  });

  if (L.hasTripod) {
    addCollider({
      name: 'col_tripod_frame',
      type: 'box',
      parentNode: animGroup,
      center: [0, L.tripodTopY * 0.55, 0],
      halfExtents: [L.rRing * 0.62, L.tripodTopY * 0.45, L.rRing * 0.62],
      layer: 'prop'
    });
  }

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