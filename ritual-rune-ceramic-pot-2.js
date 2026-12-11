// Asset: ritual_rune_ceramic_pot | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sculpted hollow ceramic ritual vessel with bronze collar, hinged domed lid, glowing runes & optional wax seals.
export const meta = {
  id: 'ritual_rune_ceramic_pot',
  name: 'Ritual Rune Ceramic Pot',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.46,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'arcane_rune_glow', 'customizable_colorway'],
  sceneTags: ['dungeon', 'ritual', 'rune', 'ceramic', 'pot', 'urn', 'arcane', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow ceramic vessel for arcane embers, relics, or loot pickups',
    top_stack: 'Apex of closed lid finial for stacking small charms or candles',
    slot_1: 'Front neck collar hook for attaching ritual tags or arcane sigils'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terracotta_arcane',
      options: ['terracotta_arcane', 'obsidian_celadon', 'gilded_sandstone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.78,
      step: 0.05
    },
    hasRitualSeals: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Terracotta Arcane Urn',
      values: { colorway: 'terracotta_arcane', accentColor: '', bellyWidth: 0.62, hasRitualSeals: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Unsealed Vessel',
      values: { colorway: 'gilded_sandstone', accentColor: '', bellyWidth: 0.48, hasRitualSeals: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Celadon Reliquary',
      values: { colorway: 'obsidian_celadon', accentColor: '', bellyWidth: 0.78, hasRitualSeals: true, openAmount: 0.65, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Awakened Night Rune Pot',
      values: { colorway: 'obsidian_celadon', accentColor: '#00E5FF', bellyWidth: 0.66, hasRitualSeals: true, openAmount: 0.45, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Amber Offering Jar',
      values: { colorway: 'terracotta_arcane', accentColor: '#FF9E2C', bellyWidth: 0.72, hasRitualSeals: false, openAmount: 0.25, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'arcane_ritual_brazier',
    'stone_rune_altar_table',
    'wax_sealed_scroll_bundle',
    'cracked_dungeon_amphora'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, makeSubdividedSheet, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terracotta_arcane', 'obsidian_celadon', 'gilded_sandstone'], 'terracotta_arcane');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellyWidth = clamp(options.bellyWidth, 0.48, 0.78, 0.62);
  const hasRitualSeals = options.hasRitualSeals !== undefined ? Boolean(options.hasRitualSeals) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bellyWidth, hasRitualSeals, openAmount, nightMode, scale: scaleVal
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
    terracotta_arcane: {
      ceramic: '#B2583B', clay: '#6E4B3A', bronze: '#D4A24C', iron: '#3A414A',
      cloth: '#EBD9B7', wax: '#B8293D', rune: '#00E5FF', decalBg: '#4A261B'
    },
    obsidian_celadon: {
      ceramic: '#3E6963', clay: '#353C42', bronze: '#C7A96B', iron: '#2A3038',
      cloth: '#D9CFC1', wax: '#9C2748', rune: '#FF3B6B', decalBg: '#203633'
    },
    gilded_sandstone: {
      ceramic: '#C99B62', clay: '#7D6347', bronze: '#E0B24F', iron: '#4B443C',
      cloth: '#F2E5C8', wax: '#C93B4B', rune: '#FF9E2C', decalBg: '#5C4429'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.terracotta_arcane;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const rBelly = bellyWidth * 0.5 * S;
  const potH = 0.72 * S;
  const plinthH = 0.056 * S;
  const rFoot = rBelly * 0.58;
  const rNeck = rBelly * 0.50;
  const rRim = rBelly * 0.61;
  const wallT = 0.036 * S;
  const lidDomeH = 0.145 * S;
  const lidHingeY = plinthH + potH;
  const lidHingeZ = -(rRim + 0.016 * S);
  const L = strictLayout({
    S, rBelly, potH, plinthH, rFoot, rNeck, rRim, wallT, lidDomeH, lidHingeY, lidHingeZ
  });

  const segLathe = lodSeg(22, 14);
  const smoothK = roleProfile.smoothness || 2.4;

  const matCeramic = makeMat('mat_pot_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.44, metalness: 0.04,
    microTexture: true, microKind: 'stone', normalScale: 0.28, aoMode: 'warm'
  });
  const matClay = makeMat('mat_pot_clay', 'stone_mineral', {
    color: pal.clay, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', normalScale: 0.55, aoMode: 'warm'
  });
  const matBronze = makeMat('mat_pot_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_pot_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
  });
  const matCloth = makeMat('mat_seal_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.42,
    side: THREE.DoubleSide
  });
  const matWax = makeMat('mat_seal_wax', 'secondary_trim', {
    color: pal.wax, roughness: 0.26, metalness: 0.04
  });
  const matRune = makeMat('mat_rune_glow', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matRuneDecal = makeCanvasDecal('mat_pot_rune_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOut = w * 0.44;
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOut, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOut * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rOut * 0.62);
    ctx2d.lineTo(cx + rOut * 0.48, cy + rOut * 0.34);
    ctx2d.lineTo(cx - rOut * 0.48, cy + rOut * 0.34);
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rOut * 0.72);
    ctx2d.lineTo(cx, cy + rOut * 0.64);
    ctx2d.moveTo(cx - rOut * 0.32, cy - rOut * 0.16);
    ctx2d.lineTo(cx + rOut * 0.32, cy - rOut * 0.16);
    ctx2d.stroke();

    ctx2d.fillStyle = runeHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + rOut * 0.06, rOut * 0.13, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true,
    roughness: 0.24, metalness: 0.10,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.25 : 0.20,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.20,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terracotta_arcane;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_pot_ceramic) matByName.mat_pot_ceramic.color.set(p.ceramic);
    if (matByName.mat_pot_clay) matByName.mat_pot_clay.color.set(p.clay);
    if (matByName.mat_pot_bronze) matByName.mat_pot_bronze.color.set(p.bronze);
    if (matByName.mat_pot_iron) matByName.mat_pot_iron.color.set(p.iron);
    if (matByName.mat_seal_cloth) matByName.mat_seal_cloth.color.set(p.cloth);
    if (matByName.mat_seal_wax) matByName.mat_seal_wax.color.set(p.wax);
    if (matByName.mat_rune_glow) {
      matByName.mat_rune_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rune_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_rune_glow, gHex, 1.45);
    }
    if (matByName.mat_pot_rune_decal) {
      setDayEmissive(matByName.mat_pot_rune_decal, gHex, 0.20);
      setNightEmissive(matByName.mat_pot_rune_decal, gHex, 1.25);
    }
  });

  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 1.18, 0],
    [L.rFoot * 1.20, L.plinthH * 0.42],
    [L.rFoot * 1.08, L.plinthH * 0.78],
    [L.rFoot * 1.02, L.plinthH],
    [0, L.plinthH]
  ], segLathe, null, 38);
  const plinthMesh = markNamedPart(makeMesh('pot_stone_plinth', plinthGeo, matClay));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.plinthH * 0.86, 0.048 * S, 0.009 * S, 2, smoothK));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const cleat = makeMesh(`pot_foot_cleat_${i + 1}`, cleatGeo, matIron);
    cleat.position.set(Math.sin(ang) * (L.rFoot * 1.12), L.plinthH * 0.44, Math.cos(ang) * (L.rFoot * 1.12));
    cleat.rotation.y = ang;
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  const potGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.96, 0],
    [L.rFoot * 1.02, L.potH * 0.06],
    [L.rBelly * 0.82, L.potH * 0.22],
    [L.rBelly, L.potH * 0.46],
    [L.rBelly * 0.95, L.potH * 0.64],
    [L.rBelly * 0.72, L.potH * 0.78],
    [L.rNeck, L.potH * 0.86],
    [L.rRim * 0.94, L.potH * 0.94],
    [L.rRim, L.potH * 0.98],
    [L.rRim - L.wallT * 0.45, L.potH],
    [L.rRim - L.wallT, L.potH * 0.96],
    [L.rNeck - L.wallT * 0.90, L.potH * 0.85],
    [L.rBelly * 0.84 - L.wallT, L.potH * 0.62],
    [L.rBelly * 0.86 - L.wallT, L.potH * 0.40],
    [L.rFoot * 0.70, L.potH * 0.22],
    [0, L.potH * 0.20]
  ], segLathe, null, 45);
  const potMesh = markNamedPart(makeMesh('pot_ceramic_body', potGeo, matCeramic));
  potMesh.position.set(0, L.plinthH - 0.008 * S, 0);
  animGroup.add(potMesh);
  potGeo.dispose();

  const bandY = L.plinthH + L.potH * 0.46;
  const bellyBandGeo = makeLatheProfile([
    [L.rBelly - 0.006 * S, -0.024 * S],
    [L.rBelly + 0.011 * S, -0.022 * S],
    [L.rBelly + 0.015 * S, 0],
    [L.rBelly + 0.011 * S, 0.022 * S],
    [L.rBelly - 0.006 * S, 0.024 * S],
    [L.rBelly - 0.006 * S, -0.024 * S]
  ], segLathe, null, 34);
  const bellyBand = markNamedPart(makeMesh('pot_belly_band', bellyBandGeo, matBronze));
  bellyBand.position.set(0, bandY, 0);
  animGroup.add(bellyBand);
  bellyBandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rivet = makeMesh(`pot_belly_rivet_${i + 1}`, rivetGeo, matBronze);
    rivet.position.set(Math.sin(ang) * (L.rBelly + 0.014 * S), bandY, Math.cos(ang) * (L.rBelly + 0.014 * S));
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const neckY = L.plinthH + L.potH * 0.855;
  const collarGeo = makeLatheProfile([
    [L.rNeck - 0.006 * S, -0.022 * S],
    [L.rNeck + 0.014 * S, -0.020 * S],
    [L.rNeck + 0.018 * S, 0],
    [L.rNeck + 0.014 * S, 0.020 * S],
    [L.rNeck - 0.006 * S, 0.022 * S],
    [L.rNeck - 0.006 * S, -0.022 * S]
  ], segLathe, null, 34);
  const neckCollar = markNamedPart(makeMesh('pot_neck_collar', collarGeo, matBronze));
  neckCollar.position.set(0, neckY, 0);
  animGroup.add(neckCollar);
  collarGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.044 * S, 0.044 * S, 0.009 * S, 2, smoothK));
  const hingeKnuckle = markNamedPart(makeMesh('pot_hinge_knuckle', knuckleGeo, matIron));
  hingeKnuckle.position.set(0, L.lidHingeY - 0.018 * S, L.lidHingeZ + 0.008 * S);
  animGroup.add(hingeKnuckle);
  knuckleGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.048 * S, 0.052 * S, 0.008 * S, 2, smoothK));
  const ringGeo = new THREE.TorusGeometry(0.042 * S, 0.009 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const handlePts = [
      [sx * (L.rBelly * 0.72 - 0.016 * S), L.plinthH + L.potH * 0.77, 0],
      [sx * (L.rBelly + 0.055 * S), L.plinthH + L.potH * 0.74, 0],
      [sx * (L.rBelly + 0.068 * S), L.plinthH + L.potH * 0.62, 0],
      [sx * (L.rBelly * 0.94 - 0.016 * S), L.plinthH + L.potH * 0.56, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, [0.016 * S, 0.018 * S, 0.017 * S, 0.015 * S], 14, 8, {
      profile: 'd_trim', normalHint: [0, 0, 1]
    });
    const handleMesh = markNamedPart(makeMesh(`pot_handle_${tag}`, handleGeo, matBronze));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const bossTop = makeMesh(`pot_handle_boss_top_${tag}`, bossGeo, matIron);
    bossTop.position.set(sx * (L.rBelly * 0.74), L.plinthH + L.potH * 0.77, 0);
    bossTop.rotation.z = sx * -0.45;
    animGroup.add(bossTop);

    const bossBot = makeMesh(`pot_handle_boss_bot_${tag}`, bossGeo, matIron);
    bossBot.position.set(sx * (L.rBelly * 0.95), L.plinthH + L.potH * 0.56, 0);
    bossBot.rotation.z = sx * 0.25;
    animGroup.add(bossBot);

    const dropRing = makeMesh(`pot_handle_ring_${tag}`, ringGeo, matBronze);
    dropRing.rotation.y = Math.PI * 0.5;
    dropRing.position.set(sx * (L.rBelly + 0.062 * S), L.plinthH + L.potH * 0.57, 0);
    animGroup.add(dropRing);
  }
  bossGeo.dispose();
  ringGeo.dispose();

  const medPts = [];
  const rMed = 0.088 * S;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    medPts.push([Math.cos(a) * rMed, Math.sin(a) * rMed]);
  }
  const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(medPts, 0.026 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  for (const [mTag, sz, faceName] of [['front', 1, '+z'], ['back', -1, '-z']]) {
    const med = markNamedPart(makeMesh(`pot_rune_medallion_${mTag}`, medGeo, matBronze));
    med.position.set(0, bandY, sz * (L.rBelly + 0.014 * S));
    animGroup.add(med);

    mountSurfaceDecal(`pot_rune_sigil_${mTag}`, med, matRuneDecal, [rMed * 1.48, rMed * 1.48], {
      face: faceName,
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  medGeo.dispose();

  const runeStudGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const rSh = L.rBelly * 0.87;
    const stud = makeMesh(`pot_shoulder_rune_${i + 1}`, runeStudGeo, matRune, false);
    stud.position.set(Math.sin(ang) * rSh, L.plinthH + L.potH * 0.69, Math.cos(ang) * rSh);
    stud.rotation.set(0.35, ang, 0.25);
    animGroup.add(stud);
  }
  runeStudGeo.dispose();

  const ashGeo = makeSmoothBlob(L.rBelly * 0.42, {
    wSeg: 12, hSeg: 8, amp: 0.07, freq: 3.2, scaleX: 1.0, scaleY: 0.26, scaleZ: 1.0, seed: 11
  });
  const ashBed = makeMesh('pot_interior_ash_bed', ashGeo, matClay);
  ashBed.position.set(0, L.plinthH + L.potH * 0.24, 0);
  animGroup.add(ashBed);
  ashGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.plinthH + L.potH * 0.56, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.8 }
  }));
  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.064 * S, 0)));
  const coreCrystal = markNamedPart(makeMesh('pot_arcane_core', coreCrystalGeo, matRune, false));
  coreCrystal.scale.set(0.86, 1.32, 0.86);
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const coreRingGeo = new THREE.TorusGeometry(0.095 * S, 0.008 * S, 8, 18);
  const coreRing = makeMesh('pot_arcane_core_ring', coreRingGeo, matBronze, false);
  coreRing.rotation.set(0.55, 0.30, 0.25);
  corePivot.add(coreRing);
  coreRingGeo.dispose();

  if (hasRitualSeals) {
    const cordPts = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      cordPts.push([Math.sin(a) * (L.rNeck + 0.020 * S), neckY - 0.018 * S, Math.cos(a) * (L.rNeck + 0.020 * S)]);
    }
    const cordGeo = makeTaperedTube(cordPts, 0.010 * S, 20, 8, { closed: true });
    const cordMesh = markNamedPart(makeMesh('pot_ritual_cord', cordGeo, matCloth));
    animGroup.add(cordMesh);
    cordGeo.dispose();

    const sealDiscGeo = makeLatheProfile([
      [0, -0.006 * S],
      [0.032 * S, -0.005 * S],
      [0.035 * S, 0.002 * S],
      [0.024 * S, 0.009 * S],
      [0, 0.010 * S]
    ], 14, null, 35);

    const stripSpecs = [
      { tag: 'front_l', ang: 0.56, len: 0.28 * S, tiltZ: 0.08 + (rand() - 0.5) * 0.04 },
      { tag: 'back_r', ang: -2.42, len: 0.25 * S, tiltZ: -0.07 + (rand() - 0.5) * 0.04 }
    ];
    for (const sp of stripSpecs) {
      const ribbonGeo = makeSubdividedSheet(0.068 * S, sp.len, 0.006 * S, {
        segX: 4, segY: 8, topWidthRatio: 0.86, bottomWidthRatio: 1.08,
        curveZ: 0.028 * S, slopeZ: 0.065 * S, pleatAmp: 0.005 * S, pleatCount: 2, centered: false
      });
      const ribbon = markNamedPart(makeMesh(`pot_talisman_ribbon_${sp.tag}`, ribbonGeo, matCloth));
      ribbon.position.set(
        Math.sin(sp.ang) * (L.rNeck + 0.024 * S),
        neckY - 0.012 * S,
        Math.cos(sp.ang) * (L.rNeck + 0.024 * S)
      );
      ribbon.rotation.set(0, sp.ang, sp.tiltZ);
      animGroup.add(ribbon);
      ribbonGeo.dispose();

      const wax = makeMesh(`pot_wax_seal_${sp.tag}`, sealDiscGeo, matWax);
      wax.position.set(
        Math.sin(sp.ang) * (L.rNeck + 0.032 * S),
        neckY - 0.022 * S,
        Math.cos(sp.ang) * (L.rNeck + 0.032 * S)
      );
      wax.rotation.set(Math.PI * 0.5, 0, -sp.ang);
      animGroup.add(wax);
    }
    sealDiscGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    for (const [si, sx, sz] of [[1, -0.085, 0.055], [2, 0.090, -0.040], [3, -0.015, -0.090]]) {
      const shard = makeMesh(`pot_ember_shard_${si}`, shardGeo, matRune, false);
      shard.position.set(sx * S, L.plinthH + L.potH * 0.27, sz * S);
      shard.rotation.set(0.4 * si, 0.8 * si, 0.25 * si);
      animGroup.add(shard);
    }
    shardGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  const lidGeo = makeLatheProfile([
    [0, L.lidDomeH * 0.42],
    [L.rRim * 0.52, L.lidDomeH * 0.24],
    [L.rRim - L.wallT * 1.18, -0.024 * S],
    [L.rRim - L.wallT * 1.02, -0.024 * S],
    [L.rRim - L.wallT * 1.02, 0],
    [L.rRim * 1.03, 0],
    [L.rRim * 1.03, 0.026 * S],
    [L.rRim * 0.86, L.lidDomeH * 0.56],
    [L.rRim * 0.46, L.lidDomeH * 0.88],
    [0, L.lidDomeH]
  ], segLathe, null, 42);
  const lidMesh = markNamedPart(makeMesh('pot_lid_dome', lidGeo, matCeramic));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRimGeo = makeLatheProfile([
    [L.rRim * 0.97, -0.004 * S],
    [L.rRim * 1.06, -0.004 * S],
    [L.rRim * 1.08, 0.014 * S],
    [L.rRim * 1.05, 0.030 * S],
    [L.rRim * 0.97, 0.030 * S],
    [L.rRim * 0.97, -0.004 * S]
  ], segLathe, null, 34);
  const lidRimBand = markNamedPart(makeMesh('pot_lid_rim_band', lidRimGeo, matBronze));
  lidRimBand.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidRimBand);
  lidRimGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.022 * S, 0.056 * S, 0.006 * S, 2, smoothK));
  const hingeStrap = makeMesh('pot_lid_hinge_strap', strapGeo, matIron);
  hingeStrap.position.set(0, 0.012 * S, 0.018 * S);
  lidOffset.add(hingeStrap);
  strapGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.068 * S, 0.022 * S, 0.007 * S, 2, smoothK));
  const lidClasp = markNamedPart(makeMesh('pot_lid_clasp', claspGeo, matBronze));
  lidClasp.position.set(0, -0.010 * S, lidCenterZ + L.rRim * 1.06);
  lidOffset.add(lidClasp);
  claspGeo.dispose();

  const finialBaseGeo = makeLatheProfile([
    [0, 0],
    [0.058 * S, 0],
    [0.044 * S, 0.022 * S],
    [0.028 * S, 0.042 * S],
    [0.042 * S, 0.058 * S],
    [0, 0.062 * S]
  ], 16, null, 36);
  const finialBase = markNamedPart(makeMesh('pot_lid_finial_base', finialBaseGeo, matBronze));
  finialBase.position.set(0, L.lidDomeH - 0.012 * S, lidCenterZ);
  lidOffset.add(finialBase);
  finialBaseGeo.dispose();

  const finialOrbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const finialOrb = markNamedPart(makeMesh('pot_lid_finial_orb', finialOrbGeo, matRune, false));
  finialOrb.position.set(0, L.lidDomeH + 0.064 * S, lidCenterZ);
  lidOffset.add(finialOrb);
  finialOrbGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.plinthH + L.potH * 0.56, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + 0.096 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, neckY, L.rNeck + 0.024 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_ritual_pot_body',
    type: 'capsule',
    axis: 'y',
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