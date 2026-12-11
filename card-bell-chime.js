// Asset: card_bell_chime | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Tabletop speed-card game bell chime on felt plinth with articulated plunger, fanned cards, and score tokens.

export const meta = {
  id: 'card_bell_chime',
  name: 'Card Bell Chime',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'tabletop_prop', 'interactive_trigger', 'customizable_colorway'],
  sceneTags: ['boardgame', 'card', 'bell', 'chime', 'tabletop', 'party', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Primary center-of-mass pickup and handheld showcase grip anchor'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_brass',
      options: ['classic_brass', 'arcade_chrome', 'royal_velvet']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.14,
      min: 0.11,
      max: 0.18,
      step: 0.01
    },
    hasCardFan: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasScoreTokens: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Brass Bell Set',
      values: { colorway: 'classic_brass', accentColor: '', bellHeight: 0.14, hasCardFan: true, hasScoreTokens: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Arcade Bell',
      values: { colorway: 'arcade_chrome', accentColor: '', bellHeight: 0.11, hasCardFan: false, hasScoreTokens: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Royal Chime Kit',
      values: { colorway: 'royal_velvet', accentColor: '', bellHeight: 0.18, hasCardFan: true, hasScoreTokens: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Game Night Chime',
      values: { colorway: 'royal_velvet', accentColor: '#00E5FF', bellHeight: 0.15, hasCardFan: true, hasScoreTokens: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Chrome Token Bell',
      values: { colorway: 'arcade_chrome', accentColor: '#FF3B6B', bellHeight: 0.12, hasCardFan: false, hasScoreTokens: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'polyhedral_dice_tray',
    'wooden_card_deck_box',
    'brass_hourglass_timer',
    'stacked_poker_chips'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
    makeTaperedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_brass', 'arcade_chrome', 'royal_velvet'], 'classic_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellHeight = clamp(options.bellHeight, 0.11, 0.18, 0.14);
  const hasCardFan = options.hasCardFan !== undefined ? Boolean(options.hasCardFan) : true;
  const hasScoreTokens = options.hasScoreTokens !== undefined ? Boolean(options.hasScoreTokens) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({ colorway, accentColor, bellHeight, hasCardFan, hasScoreTokens, nightMode, scale: S });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, rarity: 'rare'
  });

  const PALETTES = {
    classic_brass: {
      wood: '#8C5832', felt: '#2E6F40', bell: '#D8A648', hardware: '#B58434',
      plunger: '#C93B4B', rubber: '#2E333B', tokenA: '#2F6FD6', tokenB: '#E6B84C', glow: '#FF9E2C'
    },
    arcade_chrome: {
      wood: '#3E4652', felt: '#245299', bell: '#C4D0DC', hardware: '#7E8A98',
      plunger: '#E54555', rubber: '#22272E', tokenA: '#FF9E2C', tokenB: '#3FB950', glow: '#00E5FF'
    },
    royal_velvet: {
      wood: '#5A3226', felt: '#7A2438', bell: '#E6B84C', hardware: '#C49238',
      plunger: '#2F6FD6', rubber: '#26232B', tokenA: '#F2C94C', tokenB: '#A371F7', glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rPlinth = 0.235 * S;
  const footH = 0.010 * S;
  const plinthH = 0.044 * S;
  const feltH = 0.008 * S;
  const rFelt = rPlinth * 0.885;
  const feltTopY = footH + plinthH + feltH * 0.65;
  const rBell = 0.116 * S;
  const bellH = bellHeight * S;
  const bellZ = -0.028 * S;
  const bellBaseY = feltTopY - 0.002 * S;
  const bellTopY = bellBaseY + bellH;
  const rPlungerTop = 0.026 * S;
  const plungerH = 0.044 * S;
  const cardW = 0.072 * S;
  const cardH = 0.106 * S;
  const cardThick = 0.005 * S;
  const rToken = 0.023 * S;
  const tokenH = 0.0085 * S;

  const L = strictLayout({
    S, rPlinth, footH, plinthH, feltH, rFelt, feltTopY,
    rBell, bellH, bellZ, bellBaseY, bellTopY, rPlungerTop, plungerH,
    cardW, cardH, cardThick, rToken, tokenH
  });

  const matRubber = makeMat('mat_chime_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matWood = makeMat('mat_chime_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matFelt = makeMat('mat_chime_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBell = makeMat('mat_chime_bell', 'metal_hardware', {
    color: pal.bell, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matHardware = makeMat('mat_chime_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matPlunger = makeMat('mat_chime_plunger', 'primary_surface', {
    color: pal.plunger, roughness: 0.14, metalness: 0.12, surfaceFinish: 'glossy'
  });
  const matCardStock = makeMat('mat_chime_card_stock', 'primary_surface', {
    color: '#FFF6E5', roughness: 0.46, metalness: 0.02
  });
  const matTokenA = makeMat('mat_chime_token_a', 'secondary_trim', {
    color: pal.tokenA, roughness: 0.32, metalness: 0.18
  });
  const matTokenB = makeMat('mat_chime_token_b', 'metal_hardware', {
    color: pal.tokenB, roughness: 0.26, metalness: 0.52, hdrMetalness: 0.86
  });
  const matGlow = makeMat('mat_chime_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.38 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.38,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_chime_rubber) matByName.mat_chime_rubber.color.set(p.rubber);
    if (matByName.mat_chime_wood) matByName.mat_chime_wood.color.set(p.wood);
    if (matByName.mat_chime_felt) matByName.mat_chime_felt.color.set(p.felt);
    if (matByName.mat_chime_bell) matByName.mat_chime_bell.color.set(p.bell);
    if (matByName.mat_chime_hardware) matByName.mat_chime_hardware.color.set(p.hardware);
    if (matByName.mat_chime_plunger) matByName.mat_chime_plunger.color.set(p.plunger);
    if (matByName.mat_chime_token_a) matByName.mat_chime_token_a.color.set(p.tokenA);
    if (matByName.mat_chime_token_b) matByName.mat_chime_token_b.color.set(p.tokenB);
    if (matByName.mat_chime_glow) {
      matByName.mat_chime_glow.color.set(gHex);
      setDayEmissive(matByName.mat_chime_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_chime_glow, gHex, 1.38);
    }
  });

  // 1. Stepped rubber non-slip foot + wooden game plinth + felt pad
  const footGeo = makeLatheProfile([
    [0, 0], [L.rPlinth * 0.94, 0], [L.rPlinth * 0.97, L.footH * 0.65],
    [L.rPlinth * 0.92, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], 24);
  animGroup.add(markNamedPart(makeMesh('chime_rubber_foot_ring', footGeo, matRubber)));
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.footH], [L.rPlinth * 0.95, L.footH], [L.rPlinth, L.footH + L.plinthH * 0.35],
    [L.rPlinth * 0.99, L.footH + L.plinthH * 0.85], [L.rPlinth * 0.94, L.footH + L.plinthH],
    [0, L.footH + L.plinthH]
  ], 28));
  const plinthMesh = markNamedPart(makeMesh('chime_plinth_base', plinthGeo, matWood));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rPlinth * 0.97, L.footH + L.plinthH * 0.42], [L.rPlinth * 1.012, L.footH + L.plinthH * 0.48],
    [L.rPlinth * 1.012, L.footH + L.plinthH * 0.68], [L.rPlinth * 0.97, L.footH + L.plinthH * 0.74]
  ], 28));
  animGroup.add(makeMesh('chime_plinth_rim_band', rimBandGeo, matHardware));
  rimBandGeo.dispose();

  const feltGeo = makeLatheProfile([
    [0, L.footH + L.plinthH - 0.002 * S], [L.rFelt, L.footH + L.plinthH - 0.002 * S],
    [L.rFelt * 0.985, L.feltTopY], [0, L.feltTopY]
  ], 24);
  animGroup.add(markNamedPart(makeMesh('chime_felt_pad', feltGeo, matFelt)));
  feltGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const stud = makeMesh(`chime_plinth_stud_${i + 1}`, studGeo, matHardware);
    stud.position.set(Math.cos(a) * L.rPlinth * 1.005, L.footH + L.plinthH * 0.58, Math.sin(a) * L.rPlinth * 1.005);
    animGroup.add(stud);
  }
  studGeo.dispose();

  // Front brass nameplate + rear maker's plate (4-view polish)
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.028 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const frontPlaque = markNamedPart(makeMesh('chime_front_plaque', plaqueGeo, matHardware));
  frontPlaque.position.set(0, L.footH + L.plinthH * 0.54, L.rPlinth - 0.001 * S);
  animGroup.add(frontPlaque);

  const matPlaqueDecal = makeCanvasDecal('mat_chime_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2016';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RING BELL', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('chime_front_plaque_decal', frontPlaque, matPlaqueDecal, [0.102 * S, 0.022 * S], {
    face: '+z', surfaceOffset: 0.003 * S, parent: animGroup
  });

  const rearPlate = makeMesh('chime_rear_maker_plate', plaqueGeo, matHardware);
  rearPlate.position.set(0, L.footH + L.plinthH * 0.54, -L.rPlinth + 0.001 * S);
  animGroup.add(rearPlate);
  plaqueGeo.dispose();

  // 2. Hero Chime Bell Dome & Acoustic Collar
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.bellBaseY], [L.rBell * 1.07, L.bellBaseY], [L.rBell * 1.08, L.bellBaseY + 0.014 * S],
    [L.rBell * 0.99, L.bellBaseY + 0.022 * S], [0, L.bellBaseY + 0.022 * S]
  ], 26));
  const collarMesh = markNamedPart(makeMesh('chime_bell_collar', collarGeo, matRubber));
  collarMesh.position.set(0, 0, L.bellZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const bellPts = [
    [0, L.bellBaseY + 0.014 * S],
    [L.rBell * 1.02, L.bellBaseY + 0.016 * S],
    [L.rBell * 1.04, L.bellBaseY + 0.028 * S],
    [L.rBell * 0.97, L.bellBaseY + L.bellH * 0.32],
    [L.rBell * 0.84, L.bellBaseY + L.bellH * 0.62],
    [L.rBell * 0.58, L.bellBaseY + L.bellH * 0.86],
    [L.rBell * 0.26, L.bellTopY],
    [0, L.bellTopY]
  ];
  const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile(bellPts, 28));
  const bellMesh = markNamedPart(makeMesh('chime_bell_dome', bellGeo, matBell));
  bellMesh.position.set(0, 0, L.bellZ);
  animGroup.add(bellMesh);
  bellGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.bellTopY - 0.006 * S], [L.rPlungerTop * 1.24, L.bellTopY - 0.004 * S],
    [L.rPlungerTop * 1.18, L.bellTopY + 0.014 * S], [L.rPlungerTop * 0.62, L.bellTopY + 0.016 * S],
    [0, L.bellTopY + 0.016 * S]
  ], 18));
  const ferruleMesh = makeMesh('chime_bell_crown_ferrule', ferruleGeo, matHardware);
  ferruleMesh.position.set(0, 0, L.bellZ);
  animGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  // 3. Energy Core Pivot (localized chime resonance ring)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bellBaseY + 0.022 * S, L.bellZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y' }
  }));
  const ringGeo = new THREE.TorusGeometry(L.rBell * 1.035, 0.0055 * S, 8, 28);
  ringGeo.rotateX(Math.PI / 2);
  corePivot.add(markNamedPart(makeMesh('chime_resonance_ring', ringGeo, matGlow, false)));
  ringGeo.dispose();

  // 4. Articulated Prismatic Push-Button Plunger
  const plungerPivot = markNamedPart(mountPivotAtLocal('plunger_pivot', animGroup, [0, L.bellTopY + 0.010 * S, L.bellZ], {
    role: 'chime_plunger',
    kind: 'prismatic_slide',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [-0.016 * S, 0] }
  }));
  const plungerOffset = makeOffsetGroup(plungerPivot, 'plunger_offset', { pos: [0, 0, 0] });

  const stemGeo = makeLatheProfile([
    [0, -0.010 * S], [L.rPlungerTop * 0.42, -0.010 * S],
    [L.rPlungerTop * 0.42, L.plungerH * 0.62], [0, L.plungerH * 0.62]
  ], 14);
  plungerOffset.add(makeMesh('chime_plunger_stem', stemGeo, matHardware));
  stemGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plungerH * 0.54], [L.rPlungerTop * 0.88, L.plungerH * 0.54],
    [L.rPlungerTop * 1.10, L.plungerH * 0.72], [L.rPlungerTop * 1.04, L.plungerH * 0.94],
    [L.rPlungerTop * 0.86, L.plungerH], [0, L.plungerH]
  ], 20));
  const capMesh = markNamedPart(makeMesh('chime_plunger_cap', capGeo, matPlunger));
  plungerOffset.add(capMesh);
  capGeo.dispose();

  const matCapDecal = makeCanvasDecal('mat_chime_cap_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? w * 0.34 : w * 0.15;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      const px = cx + Math.cos(a) * r;
      const py = cy + Math.sin(a) * r;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.18, metalness: 0.08 });
  mountSurfaceDecal('chime_plunger_emblem', capMesh, matCapDecal, [L.rPlungerTop * 1.48, L.rPlungerTop * 1.48], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0025 * S, parent: plungerOffset
  });

  // 5. Optional Fanned Playing Cards & Brass Card Rail (Structure Knob 1)
  if (hasCardFan) {
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.018 * S, 0.044 * S, 0.005 * S, 1, 2.8));
    const railMesh = markNamedPart(makeMesh('chime_card_rail', railGeo, matHardware));
    railMesh.position.set(0, L.feltTopY + 0.006 * S, 0.144 * S);
    animGroup.add(railMesh);
    railGeo.dispose();

    const cardDefs = [
      { idx: 1, x: -0.042 * S, z: 0.132 * S, rotZ: 0.22, sym: '★', col: '#E69A28', label: '5' },
      { idx: 2, x: 0.000 * S, z: 0.144 * S, rotZ: 0.00, sym: '♥', col: '#C93B4B', label: '5' },
      { idx: 3, x: 0.042 * S, z: 0.156 * S, rotZ: -0.22, sym: '♦', col: '#2F6FD6', label: '5' }
    ];
    const cardGeo = makeRoundedBox(L.cardW, L.cardH, L.cardThick, 0.0022 * S, 1, 2.3);
    const matCardBack = makeCanvasDecal('mat_chime_card_back', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#244A8A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#F2C94C';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.strokeStyle = '#FFF6E5';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, 42);
      ctx2d.lineTo(w - 42, h * 0.5);
      ctx2d.lineTo(w * 0.5, h - 42);
      ctx2d.lineTo(42, h * 0.5);
      ctx2d.closePath();
      ctx2d.stroke();
    }, { width: 192, height: 256, roughness: 0.42, metalness: 0.04 });

    for (const cd of cardDefs) {
      const cardMesh = markNamedPart(makeMesh(`chime_card_${cd.idx}`, cardGeo, matCardStock));
      cardMesh.position.set(cd.x, L.feltTopY + L.cardH * 0.5 + 0.006 * S, cd.z);
      cardMesh.rotation.set(-0.14, 0, cd.rotZ);
      animGroup.add(cardMesh);

      const matFace = makeCanvasDecal(`mat_chime_card_face_${cd.idx}`, (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFF8EC';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = cd.col;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = cd.col;
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'top';
        ctx2d.fillText(cd.label, 24, 22, 56);
        ctx2d.font = 'bold 96px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(cd.sym, w * 0.5, h * 0.54, w - 40);
      }, { width: 192, height: 256, roughness: 0.40, metalness: 0.02 });

      mountSurfaceDecal(`chime_card_face_${cd.idx}`, cardMesh, matFace, [L.cardW * 0.88, L.cardH * 0.88], {
        face: '+z', surfaceOffset: 0.0022 * S, parent: cardMesh
      });
      mountSurfaceDecal(`chime_card_back_${cd.idx}`, cardMesh, matCardBack, [L.cardW * 0.88, L.cardH * 0.88], {
        face: '-z', surfaceOffset: 0.0022 * S, parent: cardMesh
      });
    }
    cardGeo.dispose();
  }

  // 6. Optional Stacked Game Score Tokens (Structure Knob 2)
  if (hasScoreTokens) {
    const tokenGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rToken, 0], [L.rToken * 1.02, L.tokenH * 0.3],
      [L.rToken * 1.02, L.tokenH * 0.7], [L.rToken * 0.94, L.tokenH], [0, L.tokenH]
    ], 16));
    const stacks = [
      { tag: 'r', x: 0.148 * S, z: -0.072 * S, count: 4, mat: matTokenA },
      { tag: 'l', x: -0.146 * S, z: -0.078 * S, count: 3, mat: matTokenB }
    ];
    for (const st of stacks) {
      for (let k = 0; k < st.count; k++) {
        const jitterX = (rand() - 0.5) * 0.004 * S;
        const jitterZ = (rand() - 0.5) * 0.004 * S;
        const tok = makeMesh(`chime_token_${st.tag}_${k + 1}`, tokenGeo, k % 2 === 0 ? st.mat : matTokenB);
        tok.position.set(st.x + jitterX, L.feltTopY - 0.001 * S + k * L.tokenH, st.z + jitterZ);
        tok.rotation.y = rand() * Math.PI * 2;
        animGroup.add(tok);
      }
    }
    tokenGeo.dispose();
  }

  // Decorative brass acoustic chime loop on rear side of collar
  const archPts = [
    [-0.048 * S, L.bellBaseY + 0.016 * S, L.bellZ - L.rBell * 0.96],
    [-0.032 * S, L.bellBaseY + 0.040 * S, L.bellZ - L.rBell * 1.08],
    [0, L.bellBaseY + 0.048 * S, L.bellZ - L.rBell * 1.12],
    [0.032 * S, L.bellBaseY + 0.040 * S, L.bellZ - L.rBell * 1.08],
    [0.048 * S, L.bellBaseY + 0.016 * S, L.bellZ - L.rBell * 0.96]
  ];
  const archGeo = makeTaperedTube(archPts, 0.0055 * S, 12, 8);
  animGroup.add(makeMesh('chime_rear_carry_loop', archGeo, matHardware));
  archGeo.dispose();

  // Sockets & Analytical Collider
  addSocket('pickup_center', animGroup, [0, (L.bellTopY + L.plungerH) * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_card_bell_chime',
    type: 'capsule',
    axis: 'y',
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