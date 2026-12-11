// Asset: dwarven_statue | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Monumental stylized dwarven forge-guardian statue on a stepped runic plinth with grounded war hammer.
// Supports granite/basalt/bronze colorways, toggleable runic braziers, horned king crown, and night rune glow.

export const meta = {
  id: 'dwarven_statue',
  name: 'Dwarven Statue',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_prop', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['dungeon', 'dwarf', 'statue', 'monument', 'rune', 'fantasy', 'stone'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front plinth offering spot for candles, relics, or quest interaction markers',
    top_stack: 'Apex above the dwarven helm for halo, quest, or arcane status VFX',
    slot_1: 'Left plinth corner pad for brazier flame or small prop placement',
    slot_2: 'Right plinth corner pad for brazier flame or small prop placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'granite_gold',
      options: ['granite_gold', 'basalt_ember', 'weathered_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.45,
      max: 1.05,
      step: 0.05
    },
    hasRunicBraziers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHornedCrown: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Granite Forge King',
      values: { colorway: 'granite_gold', accentColor: '', plinthHeight: 0.72, hasRunicBraziers: true, hasHornedCrown: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bronze Sentinel',
      values: { colorway: 'weathered_bronze', accentColor: '', plinthHeight: 0.45, hasRunicBraziers: false, hasHornedCrown: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Hall Colossus',
      values: { colorway: 'granite_gold', accentColor: '#FF9E2C', plinthHeight: 1.05, hasRunicBraziers: true, hasHornedCrown: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Basalt Runic Sanctum',
      values: { colorway: 'basalt_ember', accentColor: '#00E5FF', plinthHeight: 0.80, hasRunicBraziers: true, hasHornedCrown: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bronze Crowned Guardian',
      values: { colorway: 'weathered_bronze', accentColor: '#FF9E2C', plinthHeight: 0.60, hasRunicBraziers: false, hasHornedCrown: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'dwarven_forge_anvil',
    'runic_stone_brazier',
    'dwarven_war_hammer',
    'dungeon_stone_pillar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeCurvedPatch, makeSubdividedSheet, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, makeHelmetShell,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['granite_gold', 'basalt_ember', 'weathered_bronze'], 'granite_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthHeight = clamp(options.plinthHeight, 0.45, 1.05, 0.72);
  const hasRunicBraziers = options.hasRunicBraziers !== undefined ? Boolean(options.hasRunicBraziers) : true;
  const hasHornedCrown = options.hasHornedCrown !== undefined ? Boolean(options.hasHornedCrown) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, plinthHeight, hasRunicBraziers, hasHornedCrown, nightMode, scale: scaleVal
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
    granite_gold:     { stone: '#7C838E', stoneDark: '#555C66', bronze: '#D4A24C', iron: '#3A414A', rune: '#FF9E2C', ember: '#FF6B2B' },
    basalt_ember:     { stone: '#494E57', stoneDark: '#30343B', bronze: '#C48A3B', iron: '#282C33', rune: '#00E5FF', ember: '#FF5A1F' },
    weathered_bronze: { stone: '#68736C', stoneDark: '#47524C', bronze: '#9E7B48', iron: '#38403E', rune: '#3FB950', ember: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.granite_gold;
  const runeHex = resolveHex(accentColor, pal.rune);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const plinthH = plinthHeight * S;
  const stepH = plinthH * 0.28;
  const pedH = plinthH * 0.56;
  const capH = plinthH * 0.16;
  const stepW = 1.38 * S;
  const stepD = 1.26 * S;
  const pedW = 1.04 * S;
  const pedD = 0.94 * S;
  const capW = 1.14 * S;
  const capD = 1.04 * S;
  const standPlateH = 0.024 * S;
  const standTopY = plinthH + standPlateH;

  const bootH = 0.24 * S;
  const legH = 0.34 * S;
  const kiltY = standTopY + 0.44 * S;
  const beltY = standTopY + 0.70 * S;
  const torsoBaseY = standTopY + 0.72 * S;
  const torsoH = 0.56 * S;
  const torsoW = 0.68 * S;
  const torsoD = 0.46 * S;
  const shoulderY = torsoBaseY + torsoH * 0.84;
  const headBaseY = torsoBaseY + torsoH - 0.02 * S;
  const headH = 0.44 * S;
  const headCenterY = headBaseY + headH * 0.46;
  const statueTopY = headBaseY + headH * (hasHornedCrown ? 1.24 : 1.08);

  const hammerZ = 0.35 * S;
  const hammerHeadH = 0.26 * S;
  const hammerHeadW = 0.42 * S;
  const hammerHeadD = 0.24 * S;
  const hammerTopY = beltY + 0.36 * S;

  const brazierX = stepW * 0.40;
  const brazierZ = stepD * 0.34;
  const rBrazier = 0.125 * S;
  const rShaft = 0.032 * S;
  const rClasp = 0.034 * S;
  const rEye = 0.024 * S;

  const L = strictLayout({
    S, plinthH, stepH, pedH, capH, stepW, stepD, pedW, pedD, capW, capD,
    standPlateH, standTopY, bootH, legH, kiltY, beltY, torsoBaseY, torsoH,
    torsoW, torsoD, shoulderY, headBaseY, headH, headCenterY, statueTopY,
    hammerZ, hammerHeadH, hammerHeadW, hammerHeadD, hammerTopY,
    brazierX, brazierZ, rBrazier, rShaft, rClasp, rEye
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matStone = makeMat('mat_statue_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_statue_stone_dark', 'secondary_trim', {
    color: pal.stoneDark, roughness: 0.84, metalness: 0.04,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matBronze = makeMat('mat_statue_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_statue_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matRuneGlow = makeMat('mat_statue_rune_glow', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.12,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.18,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_statue_ember', 'emissive_core', {
    color: emberHex, roughness: 0.18, metalness: 0.05,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.32,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.granite_gold;
    const rColor = rHex(applied.accentColor, p.rune);
    const eColor = rHex(applied.accentColor, p.ember);
    if (matByName.mat_statue_stone) matByName.mat_statue_stone.color.set(p.stone);
    if (matByName.mat_statue_stone_dark) matByName.mat_statue_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_statue_bronze) matByName.mat_statue_bronze.color.set(p.bronze);
    if (matByName.mat_statue_iron) matByName.mat_statue_iron.color.set(p.iron);
    if (matByName.mat_statue_rune_glow) {
      matByName.mat_statue_rune_glow.color.set(rColor);
      setDayEmissive(matByName.mat_statue_rune_glow, rColor, 0.18);
      setNightEmissive(matByName.mat_statue_rune_glow, rColor, 1.45);
    }
    if (matByName.mat_statue_ember) {
      matByName.mat_statue_ember.color.set(eColor);
      setDayEmissive(matByName.mat_statue_ember, eColor, 0.32);
      setNightEmissive(matByName.mat_statue_ember, eColor, 1.65);
    }
  });

  // ---- 1. Stepped Dwarven Runic Plinth ----
  const octStepPts = [
    [-L.stepW * 0.5, -L.stepD * 0.36], [-L.stepW * 0.38, -L.stepD * 0.5],
    [L.stepW * 0.38, -L.stepD * 0.5], [L.stepW * 0.5, -L.stepD * 0.36],
    [L.stepW * 0.5, L.stepD * 0.36], [L.stepW * 0.38, L.stepD * 0.5],
    [-L.stepW * 0.38, L.stepD * 0.5], [-L.stepW * 0.5, L.stepD * 0.36]
  ];
  const stepGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octStepPts, L.stepH, 0.018 * S, {
    axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const stepMesh = markNamedPart(makeMesh('plinth_lower_step', stepGeo, matStoneDark));
  stepMesh.position.set(0, L.stepH * 0.5, 0);
  animGroup.add(stepMesh);
  stepGeo.dispose();

  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH + 0.02 * S, L.pedD, 0.022 * S, 2, smooth, 0.94));
  const pedMesh = markNamedPart(makeMesh('plinth_pedestal', pedGeo, matStone));
  pedMesh.position.set(0, L.stepH + L.pedH * 0.5, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.022 * S, 2, smooth, 1.04));
  const capMesh = markNamedPart(makeMesh('plinth_cornice_cap', capGeo, matStoneDark));
  capMesh.position.set(0, L.stepH + L.pedH + L.capH * 0.5, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const standPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW - 0.14 * S, L.standPlateH, L.capD - 0.14 * S, 0.008 * S, 1, 2.8));
  const standPlate = markNamedPart(makeMesh('plinth_standing_plate', standPlateGeo, matBronze));
  standPlate.position.set(0, L.plinthH + L.standPlateH * 0.5, 0);
  animGroup.add(standPlate);
  standPlateGeo.dispose();

  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.pedH + 0.02 * S, 0.11 * S, 0.014 * S, 1, 2.6, 0.94));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pil = makeMesh(`plinth_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matStoneDark);
      pil.position.set(sx * (L.pedW * 0.5 - 0.012 * S), L.stepH + L.pedH * 0.5, sz * (L.pedD * 0.5 - 0.012 * S));
      animGroup.add(pil);

      const stud = makeMesh(`plinth_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBronze);
      stud.position.set(sx * (L.capW * 0.5 - 0.035 * S), L.stepH + L.pedH + L.capH * 0.52, sz * (L.capD * 0.5 + 0.004 * S));
      animGroup.add(stud);
    }
  }
  pilasterGeo.dispose();

  // Front recessed rune plaque + 512x256 dwarven frieze decal
  const plaqueW = L.pedW * 0.62;
  const plaqueH = L.pedH * 0.66;
  const plaqueD = 0.036 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRecessedPanel(plaqueW, plaqueH, plaqueD, 0.042 * S, 0.014 * S, 0.010 * S, { upAxis: '+z' }));
  const plaqueMesh = markNamedPart(makeMesh('plinth_front_plaque', plaqueGeo, matBronze));
  plaqueMesh.position.set(0, L.stepH + L.pedH * 0.50, L.pedD * 0.5 + 0.014 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_dwarven_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#9E7B48';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);
    // Angular dwarven chevron runes
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 8;
    for (let i = 0; i < 5; i++) {
      const cx = w * (0.20 + i * 0.15);
      const cy = h * 0.44;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy - 34);
      ctx2d.lineTo(cx, cy + 34);
      ctx2d.moveTo(cx - 18, cy - 12);
      ctx2d.lineTo(cx, cy - 30);
      ctx2d.lineTo(cx + 18, cy - 12);
      ctx2d.moveTo(cx - 14, cy + 16);
      ctx2d.lineTo(cx + 14, cy - 4);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#E6C27A';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('KHAZAD HALLS', w * 0.5, h * 0.84, w - 80);
  }, {
    width: 512, height: 256, roughness: 0.36, metalness: 0.25, transparent: false,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.08,
    nightEmissive: runeHex, nightEmissiveIntensity: 0.45,
    nightUseAccent: true
  });
  mountSurfaceDecal('plinth_rune_frieze', plaqueMesh, matPlaqueDecal, [plaqueW - 0.095 * S, plaqueH - 0.095 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.014 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back plinth carved clan relief (back_34 polish)
  const backPlaqueGeo = bakeConvexEdgeHighlight(makeRecessedPanel(plaqueW * 0.92, plaqueH * 0.88, plaqueD, 0.040 * S, 0.014 * S, 0.010 * S, { upAxis: '-z' }));
  const backPlaque = markNamedPart(makeMesh('plinth_back_relief', backPlaqueGeo, matStoneDark));
  backPlaque.position.set(0, L.stepH + L.pedH * 0.50, -L.pedD * 0.5 - 0.012 * S);
  animGroup.add(backPlaque);
  backPlaqueGeo.dispose();

  const backMedallionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.085 * S], [0.074 * S, 0.042 * S], [0.074 * S, -0.042 * S], [0, -0.085 * S], [-0.074 * S, -0.042 * S], [-0.074 * S, 0.042 * S]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const backMedallion = makeMesh('plinth_back_medallion', backMedallionGeo, matBronze);
  backMedallion.position.set(0, L.stepH + L.pedH * 0.50, -L.pedD * 0.5 - 0.020 * S);
  animGroup.add(backMedallion);
  backMedallionGeo.dispose();

  // Side glowing rune inlay strips
  const runeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.pedH * 0.52, 0.048 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const runeBar = makeMesh(`plinth_side_rune_${sx > 0 ? 'l' : 'r'}`, runeBarGeo, matRuneGlow, false);
    runeBar.position.set(sx * (L.pedW * 0.5 + 0.004 * S), L.stepH + L.pedH * 0.50, 0);
    animGroup.add(runeBar);
  }
  runeBarGeo.dispose();

  // Optional flanking runic braziers on lower plinth step
  if (hasRunicBraziers) {
    const bowlGeo = makeLatheProfile([
      [0, 0],
      [L.rBrazier * 0.44, 0],
      [L.rBrazier * 0.56, 0.045 * S],
      [L.rBrazier * 0.96, 0.115 * S],
      [L.rBrazier * 1.04, 0.145 * S],
      [L.rBrazier * 0.84, 0.145 * S],
      [L.rBrazier * 0.72, 0.092 * S],
      [0, 0.085 * S]
    ], 14, null, 28);
    const rimGeo = new THREE.TorusGeometry(L.rBrazier * 0.98, 0.014 * S, 8, 16);
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rBrazier * 0.64, {
      wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.4, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.0, seed: 19
    })));
    for (const [bSide, bx] of [['l', L.brazierX], ['r', -L.brazierX]]) {
      const bowlBaseY = L.stepH + 0.11 * S;
      const bowl = markNamedPart(makeMesh(`brazier_bowl_${bSide}`, bowlGeo, matIron));
      bowl.position.set(bx, bowlBaseY, L.brazierZ);
      animGroup.add(bowl);

      const rim = makeMesh(`brazier_rim_${bSide}`, rimGeo, matBronze);
      rim.rotation.x = Math.PI / 2;
      rim.position.set(bx, bowlBaseY + 0.140 * S, L.brazierZ);
      animGroup.add(rim);

      const ember = makeMesh(`brazier_ember_${bSide}`, emberGeo, matEmber, false);
      ember.position.set(bx, bowlBaseY + 0.125 * S, L.brazierZ);
      animGroup.add(ember);

      for (let ti = 0; ti < 3; ti++) {
        const ang = (ti / 3) * Math.PI * 2 + 0.35;
        const pFoot = [bx + Math.cos(ang) * L.rBrazier * 0.82, L.stepH - 0.015 * S, L.brazierZ + Math.sin(ang) * L.rBrazier * 0.82];
        const pBowl = [bx + Math.cos(ang) * L.rBrazier * 0.48, bowlBaseY + 0.055 * S, L.brazierZ + Math.sin(ang) * L.rBrazier * 0.48];
        makeStrutBetween(`brazier_leg_${bSide}_${ti + 1}`, pFoot, pBowl, [0.015 * S, 0.012 * S], matIron, {
          embed: 0.012 * S, radialSeg: 8, parent: animGroup
        });
      }
    }
    bowlGeo.dispose(); rimGeo.dispose(); emberGeo.dispose();
  }

  // ---- 2. Grounded Dwarven Statue Lower Body & Boots ----
  const bootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.bootH, 0.30 * S, 0.028 * S, 2, 2.3, 0.90));
  const toeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.10 * S, 0.12 * S, 0.022 * S, 2, 2.2));
  const greaveGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, L.legH, 0.21 * S, 0.026 * S, 2, 2.4, 1.06));
  const kneeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.075 * S, 0.065 * S], [0.075 * S, 0.065 * S], [0.062 * S, -0.055 * S], [0, -0.082 * S], [-0.062 * S, -0.055 * S]],
    0.036 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const footX = sx * 0.175 * S;
    const boot = markNamedPart(makeMesh(`statue_boot_${side}`, bootGeo, matStoneDark));
    boot.position.set(footX, L.standTopY + L.bootH * 0.5 - 0.015 * S, 0.015 * S);
    boot.rotation.y = sx * 0.14;
    animGroup.add(boot);

    const toeCap = makeMesh(`statue_toecap_${side}`, toeCapGeo, matBronze);
    toeCap.position.set(footX + sx * 0.014 * S, L.standTopY + 0.052 * S, 0.115 * S);
    toeCap.rotation.y = sx * 0.14;
    animGroup.add(toeCap);

    const greave = makeMesh(`statue_greave_${side}`, greaveGeo, matStone);
    greave.position.set(footX, L.standTopY + L.bootH + L.legH * 0.40, -0.01 * S);
    animGroup.add(greave);

    const knee = makeMesh(`statue_knee_${side}`, kneeGeo, matBronze);
    knee.position.set(footX, L.standTopY + L.bootH + L.legH * 0.58, 0.098 * S);
    animGroup.add(knee);
  }
  bootGeo.dispose(); toeCapGeo.dispose(); greaveGeo.dispose(); kneeGeo.dispose();

  // Armored dwarven skirt / kilt + front & rear tabards + runic belt
  const kiltGeo = makeLatheProfile([
    [0, 0],
    [0.34 * S, 0],
    [0.36 * S, 0.06 * S],
    [0.32 * S, 0.28 * S],
    [0, 0.28 * S]
  ], 14, [1.08, 1.0, 0.84], 24);
  const kilt = markNamedPart(makeMesh('statue_armored_kilt', kiltGeo, matStoneDark));
  kilt.position.set(0, L.kiltY, -0.01 * S);
  animGroup.add(kilt);
  kiltGeo.dispose();

  const tabardPts = [
    [-0.125 * S, 0.24 * S], [0.125 * S, 0.24 * S],
    [0.105 * S, -0.14 * S], [0, -0.22 * S], [-0.105 * S, -0.14 * S]
  ];
  const tabardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tabardPts, 0.032 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const frontTabard = makeMesh('statue_front_tabard', tabardGeo, matStone);
  frontTabard.position.set(0, L.kiltY + 0.08 * S, 0.26 * S);
  animGroup.add(frontTabard);
  const backTabard = makeMesh('statue_back_tabard', tabardGeo, matStone);
  backTabard.position.set(0, L.kiltY + 0.08 * S, -0.275 * S);
  animGroup.add(backTabard);
  tabardGeo.dispose();

  const beltGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.96, 0.115 * S, L.torsoD * 1.08, 0.024 * S, 2, 2.4));
  const belt = markNamedPart(makeMesh('statue_runic_belt', beltGeo, matBronze));
  belt.position.set(0, L.beltY, 0);
  animGroup.add(belt);
  beltGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.095 * S, 0.068 * S], [0.095 * S, 0.068 * S], [0.115 * S, 0], [0.095 * S, -0.068 * S], [-0.095 * S, -0.068 * S], [-0.115 * S, 0]],
    0.036 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const buckle = makeMesh('statue_belt_buckle', buckleGeo, matIron);
  buckle.position.set(0, L.beltY, L.torsoD * 0.54 + 0.010 * S);
  animGroup.add(buckle);
  buckleGeo.dispose();

  const beltGem = makeMesh('statue_belt_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0))), matRuneGlow, false);
  beltGem.position.set(0, L.beltY, L.torsoD * 0.54 + 0.030 * S);
  animGroup.add(beltGem);

  // ---- 3. Broad Dwarven Torso, Carved Back Cape & Layered Pauldrons ----
  const torsoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW, L.torsoH, L.torsoD, 0.055 * S, 2, 2.25, 1.12));
  const torsoMesh = markNamedPart(makeMesh('statue_torso_cuirass', torsoGeo, matStone));
  torsoMesh.position.set(0, L.torsoBaseY + L.torsoH * 0.5, 0);
  animGroup.add(torsoMesh);
  torsoGeo.dispose();

  const chestRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.88, 0.075 * S, L.torsoD * 1.06, 0.018 * S, 2, 2.5));
  const chestRim = makeMesh('statue_chest_collar_trim', chestRimGeo, matBronze);
  chestRim.position.set(0, L.torsoBaseY + L.torsoH * 0.88, 0.01 * S);
  animGroup.add(chestRim);
  chestRimGeo.dispose();

  // Hero asymmetry: sculpted clan forge brooch on left upper chest
  const broochGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.062 * S], [0.056 * S, 0], [0, -0.062 * S], [-0.056 * S, 0]],
    0.026 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const brooch = markNamedPart(makeMesh('statue_chest_brooch_l', broochGeo, matBronze));
  brooch.position.set(0.20 * S, L.torsoBaseY + L.torsoH * 0.78, L.torsoD * 0.52 + 0.012 * S);
  brooch.rotation.z = 0.12;
  animGroup.add(brooch);
  broochGeo.dispose();

  // Carved geometric dwarven stone cape (back_34 centerpiece)
  const capeH = (L.shoulderY - L.standTopY) * 0.88;
  const capeGeo = makeSubdividedSheet(L.torsoW * 0.94, capeH, 0.048 * S, {
    segX: 12, segY: 10, topWidthRatio: 0.84, bottomWidthRatio: 1.16,
    curveZ: -0.08 * S, slopeZ: -0.14 * S, wrapCurvX: 0.65, pleatAmp: 0.018 * S, pleatCount: 4, centered: false
  });
  const capeMesh = markNamedPart(makeMesh('statue_stone_cape', capeGeo, matStoneDark));
  capeMesh.position.set(0, L.shoulderY - 0.01 * S, -L.torsoD * 0.50 - 0.015 * S);
  animGroup.add(capeMesh);
  capeGeo.dispose();

  const capeTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.86, 0.052 * S, 0.044 * S, 0.010 * S, 1, 2.8));
  const capeTrim = makeMesh('statue_cape_yoke_trim', capeTrimGeo, matBronze);
  capeTrim.position.set(0, L.shoulderY - 0.02 * S, -L.torsoD * 0.50 - 0.022 * S);
  animGroup.add(capeTrim);
  capeTrimGeo.dispose();

  // Layered shoulder pauldrons + arms gripping grounded war hammer
  const pauldronGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.28 * S, 0.26 * S, 0.045 * S, 1.35, 0.95, { segX: 10, segY: 8, oval: 0.45 }));
  const pauldronRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.25 * S, 0.042 * S, 0.24 * S, 0.012 * S, 1, 2.6));
  const gauntletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.135 * S, 0.155 * S, 0.028 * S, 2, 2.2));
  const bracerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.115 * S, 0.165 * S, 0.022 * S, 2, 2.4));

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const shPos = [sx * (L.torsoW * 0.52), L.shoulderY - 0.04 * S, 0.02 * S];
    const elPos = [sx * (L.torsoW * 0.54), L.beltY + 0.24 * S, 0.16 * S];
    const handPos = [sx * 0.095 * S, L.hammerTopY - 0.05 * S, L.hammerZ - 0.015 * S];

    const pauldron = markNamedPart(makeMesh(`statue_pauldron_${side}`, pauldronGeo, matStone));
    pauldron.position.set(sx * (L.torsoW * 0.52), L.shoulderY + 0.02 * S, 0.01 * S);
    pauldron.rotation.set(0, sx * Math.PI * 0.5, -sx * 0.48);
    animGroup.add(pauldron);

    const pRim = makeMesh(`statue_pauldron_rim_${side}`, pauldronRimGeo, matBronze);
    pRim.position.set(sx * (L.torsoW * 0.56), L.shoulderY - 0.075 * S, 0.01 * S);
    pRim.rotation.z = -sx * 0.26;
    animGroup.add(pRim);

    const pRivet = makeMesh(`statue_pauldron_rivet_${side}`, rivetGeo, matBronze);
    pRivet.position.set(sx * (L.torsoW * 0.62), L.shoulderY + 0.025 * S, 0.07 * S);
    animGroup.add(pRivet);

    const armGeo = makeTaperedTube([shPos, elPos, handPos], [0.105 * S, 0.088 * S, 0.078 * S], 14, 10, {
      capEnds: true
    });
    const armMesh = markNamedPart(makeMesh(`statue_arm_${side}`, armGeo, matStoneDark));
    animGroup.add(armMesh);
    armGeo.dispose();

    const bracer = makeMesh(`statue_bracer_${side}`, bracerGeo, matBronze);
    bracer.position.set(
      elPos[0] * 0.35 + handPos[0] * 0.65,
      elPos[1] * 0.35 + handPos[1] * 0.65,
      elPos[2] * 0.35 + handPos[2] * 0.65
    );
    bracer.rotation.set(0.35, -sx * 0.62, sx * 0.25);
    animGroup.add(bracer);

    const gauntlet = markNamedPart(makeMesh(`statue_gauntlet_${side}`, gauntletGeo, matIron));
    gauntlet.position.set(handPos[0], handPos[1] + (sx > 0 ? 0.032 * S : -0.028 * S), handPos[2]);
    gauntlet.rotation.y = -sx * 0.22;
    animGroup.add(gauntlet);
  }
  pauldronGeo.dispose(); pauldronRimGeo.dispose(); gauntletGeo.dispose(); bracerGeo.dispose(); rivetGeo.dispose();

  // ---- 4. Sculpted Dwarven Head, Multi-Tiered Braided Beard & Greathelm ----
  const headGeo = makeVinylHead(L.headH, 16);
  const headMesh = markNamedPart(makeMesh('statue_head', headGeo, matStone));
  headMesh.position.set(0, L.headBaseY, 0.02 * S);
  animGroup.add(headMesh);
  headGeo.dispose();

  const noseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.095 * S, 0.088 * S, 0.024 * S, 2, 2.2, 0.86));
  const noseMesh = makeMesh('statue_nose', noseGeo, matStone);
  noseMesh.position.set(0, L.headCenterY - 0.015 * S, 0.205 * S);
  animGroup.add(noseMesh);
  noseGeo.dispose();

  const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.056 * S, 0.082 * S, 0.016 * S, 2, 2.4));
  const browMesh = makeMesh('statue_brow_ridge', browGeo, matStoneDark);
  browMesh.position.set(0, L.headCenterY + 0.058 * S, 0.185 * S);
  animGroup.add(browMesh);
  browGeo.dispose();

  const eyeGeo = new THREE.SphereGeometry(L.rEye, 10, 8);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const eye = makeMesh(`statue_eye_${side}`, eyeGeo, matRuneGlow, false);
    eye.scale.set(1.25, 0.58, 0.72);
    eye.position.set(sx * 0.078 * S, L.headCenterY + 0.022 * S, 0.192 * S);
    animGroup.add(eye);
  }
  eyeGeo.dispose();

  // Monumental angular stepped dwarven beard + mustache sweeps + braided side locks
  const beardPts = [
    [-0.19 * S, 0.14 * S], [0.19 * S, 0.14 * S],
    [0.21 * S, -0.02 * S], [0.15 * S, -0.06 * S],
    [0.16 * S, -0.22 * S], [0.095 * S, -0.26 * S],
    [0.095 * S, -0.40 * S], [0, -0.49 * S],
    [-0.095 * S, -0.40 * S], [-0.095 * S, -0.26 * S],
    [-0.16 * S, -0.22 * S], [-0.15 * S, -0.06 * S],
    [-0.21 * S, -0.02 * S]
  ];
  const beardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(beardPts, 0.125 * S, 0.018 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const beardMesh = markNamedPart(makeMesh('statue_center_beard', beardGeo, matStoneDark));
  beardMesh.position.set(0, L.headBaseY - 0.04 * S, 0.215 * S);
  beardMesh.rotation.x = -0.14;
  animGroup.add(beardMesh);
  beardGeo.dispose();

  const claspGeo = new THREE.TorusGeometry(L.rClasp, 0.012 * S, 8, 14);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const stachePts = [
      [sx * 0.02 * S, L.headCenterY - 0.048 * S, 0.235 * S],
      [sx * 0.11 * S, L.headCenterY - 0.062 * S, 0.242 * S],
      [sx * 0.195 * S, L.headCenterY - 0.125 * S, 0.212 * S],
      [sx * 0.215 * S, L.headCenterY - 0.205 * S, 0.185 * S]
    ];
    const stacheGeo = makeTaperedTube(stachePts, [0.044 * S, 0.048 * S, 0.036 * S, 0.018 * S], 12, 8, { capEnds: true });
    animGroup.add(makeMesh(`statue_mustache_${side}`, stacheGeo, matStone));
    stacheGeo.dispose();

    const braidPts = [
      [sx * 0.145 * S, L.headBaseY + 0.02 * S, 0.195 * S],
      [sx * 0.165 * S, L.headBaseY - 0.14 * S, 0.225 * S],
      [sx * 0.135 * S, L.headBaseY - 0.34 * S, 0.242 * S],
      [sx * 0.105 * S, L.headBaseY - 0.44 * S, 0.236 * S]
    ];
    const braidGeo = makeTaperedTube(braidPts, [0.042 * S, 0.040 * S, 0.032 * S, 0.014 * S], 12, 8, { capEnds: true });
    animGroup.add(makeMesh(`statue_beard_braid_${side}`, braidGeo, matStone));
    braidGeo.dispose();

    const clasp = makeMesh(`statue_beard_clasp_${side}`, claspGeo, matBronze);
    clasp.rotation.x = Math.PI / 2 - 0.12;
    clasp.position.set(sx * 0.142 * S, L.headBaseY - 0.28 * S, 0.238 * S);
    animGroup.add(clasp);
  }
  // Subtle asymmetric second beard clasp on right braid
  const extraClasp = makeMesh('statue_beard_clasp_r_lower', claspGeo, matBronze);
  extraClasp.rotation.x = Math.PI / 2 - 0.12;
  extraClasp.position.set(-0.120 * S, L.headBaseY - 0.37 * S, 0.240 * S);
  animGroup.add(extraClasp);
  claspGeo.dispose();

  // Conformed dwarven greathelm + T-nasal guard + brow gem + rear neck plate
  const helmGeo = makeHelmetShell(L.headH, {
    style: 'open_face',
    expand: 1.10,
    crownExpand: 1.14,
    wallThick: 0.028 * S,
    faceOpenHalfWDeg: 56,
    faceTopElevDeg: 18,
    faceBotElevDeg: -34,
    browPeak: 0.025 * S,
    browOverhang: 0.024 * S,
    napeFlare: 0.032 * S
  });
  const helmMesh = markNamedPart(makeMesh('statue_dwarven_helm', helmGeo, matIron));
  helmMesh.position.set(0, L.headCenterY, 0.02 * S);
  animGroup.add(helmMesh);
  helmGeo.dispose();

  const helmBandGeo = new THREE.TorusGeometry(L.headH * 0.545, 0.019 * S, 8, 20);
  const helmBand = makeMesh('statue_helm_brow_band', helmBandGeo, matBronze);
  helmBand.rotation.x = Math.PI / 2 + 0.06;
  helmBand.position.set(0, L.headCenterY + 0.072 * S, 0.025 * S);
  animGroup.add(helmBand);
  helmBandGeo.dispose();

  const nasalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.026 * S, 0.065 * S], [0.026 * S, 0.065 * S], [0.020 * S, -0.075 * S], [0, -0.095 * S], [-0.020 * S, -0.075 * S]],
    0.026 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const nasalMesh = makeMesh('statue_helm_nasal_guard', nasalGeo, matBronze);
  nasalMesh.position.set(0, L.headCenterY + 0.038 * S, 0.242 * S);
  animGroup.add(nasalMesh);
  nasalGeo.dispose();

  const helmGem = makeMesh('statue_helm_rune_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0))), matRuneGlow, false);
  helmGem.position.set(0, L.headCenterY + 0.115 * S, 0.252 * S);
  animGroup.add(helmGem);

  // Optional horned dwarven king crown
  if (hasHornedCrown) {
    const crestPts = [
      [-0.028 * S, 0], [0.028 * S, 0], [0.024 * S, 0.085 * S],
      [0.014 * S, 0.125 * S], [-0.014 * S, 0.125 * S], [-0.024 * S, 0.085 * S]
    ];
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.34 * S, 0.008 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    const crest = markNamedPart(makeMesh('statue_helm_crown_crest', crestGeo, matBronze));
    crest.position.set(0, L.headCenterY + L.headH * 0.46, 0.01 * S);
    animGroup.add(crest);
    crestGeo.dispose();

    const hornSocketGeo = new THREE.TorusGeometry(0.048 * S, 0.016 * S, 8, 12);
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const hornPts = [
        [sx * 0.21 * S, L.headCenterY + 0.09 * S, 0.03 * S],
        [sx * 0.34 * S, L.headCenterY + 0.14 * S, 0.05 * S],
        [sx * 0.41 * S, L.headCenterY + 0.27 * S, 0.08 * S],
        [sx * 0.36 * S, L.headCenterY + 0.39 * S, 0.10 * S]
      ];
      const hornGeo = makeTaperedTube(hornPts, [0.046 * S, 0.038 * S, 0.024 * S, 0.008 * S], 14, 10, { capEnds: true });
      const horn = markNamedPart(makeMesh(`statue_crown_horn_${side}`, hornGeo, matBronze));
      animGroup.add(horn);
      hornGeo.dispose();

      const sock = makeMesh(`statue_horn_socket_${side}`, hornSocketGeo, matIron);
      sock.rotation.y = Math.PI / 2;
      sock.position.set(sx * 0.23 * S, L.headCenterY + 0.095 * S, 0.032 * S);
      animGroup.add(sock);
    }
    hornSocketGeo.dispose();
  }

  // ---- 5. Grounded Monumental Dwarven War Hammer ----
  const shaftBotY = L.standTopY + L.hammerHeadH * 0.5;
  const shaftLen = L.hammerTopY - shaftBotY + 0.06 * S;
  const shaftGeo = makeLatheProfile([
    [0, 0],
    [L.rShaft * 1.15, 0],
    [L.rShaft, shaftLen * 0.12],
    [L.rShaft * 0.94, shaftLen * 0.85],
    [L.rShaft * 1.48, shaftLen * 0.92],
    [L.rShaft * 1.32, shaftLen],
    [0, shaftLen]
  ], 10, null, 25);
  const shaftMesh = markNamedPart(makeMesh('statue_hammer_shaft', shaftGeo, matIron));
  shaftMesh.position.set(0, shaftBotY, L.hammerZ);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const hammerHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hammerHeadW, L.hammerHeadH, L.hammerHeadD, 0.026 * S, 2, 2.5));
  const hammerHead = markNamedPart(makeMesh('statue_hammer_head', hammerHeadGeo, matStoneDark));
  hammerHead.position.set(0, L.standTopY + L.hammerHeadH * 0.5 - 0.012 * S, L.hammerZ);
  animGroup.add(hammerHead);
  hammerHeadGeo.dispose();

  const faceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.hammerHeadH * 0.86, L.hammerHeadD * 0.86, 0.014 * S, 1, 2.8));
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.hammerHeadH + 0.018 * S, L.hammerHeadD + 0.018 * S, 0.008 * S, 1, 3.0));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const face = makeMesh(`statue_hammer_face_${side}`, faceGeo, matIron);
    face.position.set(sx * (L.hammerHeadW * 0.5 + 0.016 * S), L.standTopY + L.hammerHeadH * 0.5 - 0.012 * S, L.hammerZ);
    animGroup.add(face);

    const strap = makeMesh(`statue_hammer_strap_${side}`, strapGeo, matBronze);
    strap.position.set(sx * (L.hammerHeadW * 0.28), L.standTopY + L.hammerHeadH * 0.5 - 0.012 * S, L.hammerZ);
    animGroup.add(strap);
  }
  faceGeo.dispose(); strapGeo.dispose();

  const hammerRune = markNamedPart(makeMesh(
    'statue_hammer_rune_core',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0))),
    matRuneGlow,
    false
  ));
  hammerRune.position.set(0, L.standTopY + L.hammerHeadH * 0.5 - 0.012 * S, L.hammerZ + L.hammerHeadD * 0.5 + 0.016 * S);
  hammerRune.rotation.z = (rand() - 0.5) * 0.04;
  animGroup.add(hammerRune);

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('front_entry', animGroup, [0, 0, L.stepD * 0.5 + 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.statueTopY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.brazierX, L.stepH + (hasRunicBraziers ? 0.26 * S : 0.01 * S), L.brazierZ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-L.brazierX, L.stepH + (hasRunicBraziers ? 0.26 * S : 0.01 * S), L.brazierZ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addCollider({
    name: 'col_statue_plinth',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.standTopY * 0.5, 0],
    halfExtents: [L.stepW * 0.5, L.standTopY * 0.5, L.stepD * 0.5],
    layer: 'architecture'
  });
  const figH = L.statueTopY - L.standTopY;
  addCollider({
    name: 'col_statue_figure',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.standTopY + figH * 0.5, 0.06 * S],
    halfExtents: [L.torsoW * 0.62, figH * 0.5, 0.44 * S],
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