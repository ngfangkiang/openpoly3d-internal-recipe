// Asset: incense_tripod_burner | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Traditional sculpted bronze tripod censer (ding) with hollow ash cauldron, cabriole legs,
// upright cloud-loop ears, wadang medallions, glowing embers, and hinged openwork dome lid.

export const meta = {
  id: 'incense_tripod_burner',
  name: 'Incense Tripod Burner',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'emissive_light_source', 'customizable_colorway'],
  sceneTags: ['incense', 'burner', 'censer', 'tripod', 'ding', 'bronze', 'temple', 'ritual', 'lamp', 'prop'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow ash bowl for incense cones, embers, or aromatic offerings',
    top_stack: 'Finial crown of the hinged lid for smoke wisps or ambient status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_bronze',
      options: ['aged_bronze', 'imperial_gilt', 'celadon_jade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowlRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.32,
      step: 0.02
    },
    hasIncenseSticks: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Aged Bronze Censer',
      values: { colorway: 'aged_bronze', accentColor: '', bowlRadius: 0.24, hasIncenseSticks: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Celadon Burner',
      values: { colorway: 'celadon_jade', accentColor: '', bowlRadius: 0.18, hasIncenseSticks: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Imperial Tripod',
      values: { colorway: 'imperial_gilt', accentColor: '', bowlRadius: 0.32, hasIncenseSticks: true, openAmount: 0.5, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Temple Embers',
      values: { colorway: 'aged_bronze', accentColor: '#FF9E2C', bowlRadius: 0.26, hasIncenseSticks: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Ceremonial Open Vessel',
      values: { colorway: 'imperial_gilt', accentColor: '#00E5FF', bowlRadius: 0.28, hasIncenseSticks: false, openAmount: 0.2, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'temple_stone_lantern',
    'carved_wooden_altar',
    'ceramic_tea_caddy',
    'hanging_bronze_bell'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_bronze', 'imperial_gilt', 'celadon_jade'], 'aged_bronze');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowlRadius = clamp(options.bowlRadius, 0.18, 0.32, 0.24);
  const hasIncenseSticks = options.hasIncenseSticks !== undefined ? Boolean(options.hasIncenseSticks) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bowlRadius, hasIncenseSticks, openAmount, nightMode, scale: scaleVal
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
    aged_bronze:   { body: '#58695D', trim: '#D4A24C', dark: '#363E3A', ash: '#8C8982', wood: '#6E4726', ember: '#FF9E2C', motifBg: '#3D4B41' },
    imperial_gilt: { body: '#B58435', trim: '#E6BE5A', dark: '#4A3624', ash: '#948E84', wood: '#5A321C', ember: '#FF7A29', motifBg: '#6B481B' },
    celadon_jade:  { body: '#6EA396', trim: '#C9A45C', dark: '#334643', ash: '#9A9890', wood: '#7A5230', ember: '#FF9E2C', motifBg: '#466D64' }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_bronze;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rBowl = bowlRadius * S;
  const legH = 0.22 * S;
  const bowlH = 0.24 * S;
  const bowlBaseY = legH;
  const rimY = bowlBaseY + bowlH;
  const rRim = rBowl * 0.86;
  const rInner = rBowl * 0.74;
  const ashY = bowlBaseY + bowlH * 0.62;
  const lidH = 0.17 * S;
  const finialH = 0.088 * S;
  const lidHingeY = rimY + 0.008 * S;
  const lidHingeZ = -(rRim + 0.012 * S);
  const rMedallion = rBowl * 0.24;
  const L = strictLayout({
    S, rBowl, legH, bowlH, bowlBaseY, rimY, rRim, rInner,
    ashY, lidH, finialH, lidHingeY, lidHingeZ, rMedallion
  });

  const isJade = colorway === 'celadon_jade';
  const matBody = makeMat('mat_burner_body', 'primary_surface', {
    color: pal.body,
    roughness: isJade ? 0.34 : 0.30,
    metalness: isJade ? 0.18 : 0.56,
    hdrMetalness: isJade ? 0.24 : 0.88,
    microTexture: true,
    microKind: isJade ? 'stone' : 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_burner_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal'
  });
  const matDark = makeMat('mat_burner_dark', 'metal_hardware', {
    color: pal.dark,
    roughness: 0.38,
    metalness: 0.52,
    hdrMetalness: 0.82
  });
  const matAsh = makeMat('mat_burner_ash', 'stone_mineral', {
    color: pal.ash,
    roughness: 0.90,
    metalness: 0.0,
    microTexture: true,
    microKind: 'stone'
  });
  const matWood = makeMat('mat_burner_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matEmber = makeMat('mat_burner_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_bronze;
    const eHex = rHex(applied.accentColor, p.ember);
    const jadeMode = applied.colorway === 'celadon_jade';
    if (matByName.mat_burner_body) {
      matByName.mat_burner_body.color.set(p.body);
      setBasePbr(matByName.mat_burner_body, {
        roughness: jadeMode ? 0.34 : 0.30,
        metalness: jadeMode ? 0.18 : 0.56,
        hdrMetalness: jadeMode ? 0.24 : 0.88
      });
    }
    if (matByName.mat_burner_trim) matByName.mat_burner_trim.color.set(p.trim);
    if (matByName.mat_burner_dark) matByName.mat_burner_dark.color.set(p.dark);
    if (matByName.mat_burner_ash) matByName.mat_burner_ash.color.set(p.ash);
    if (matByName.mat_burner_wood) matByName.mat_burner_wood.color.set(p.wood);
    if (matByName.mat_burner_ember) {
      matByName.mat_burner_ember.color.set(eHex);
      setDayEmissive(matByName.mat_burner_ember, eHex, 0.22);
      setNightEmissive(matByName.mat_burner_ember, eHex, 1.45);
    }
  });

  const radialSeg = lodSeg(24, 14);

  // 1. Hollow Watertight Tripod Cauldron Bowl
  const bowlPts = [
    [0, 0],
    [L.rBowl * 0.42, L.bowlH * 0.03],
    [L.rBowl * 0.78, L.bowlH * 0.16],
    [L.rBowl * 0.98, L.bowlH * 0.38],
    [L.rBowl, L.bowlH * 0.56],
    [L.rBowl * 0.90, L.bowlH * 0.76],
    [L.rBowl * 0.82, L.bowlH * 0.88],
    [L.rRim + 0.020 * S, L.bowlH * 0.97],
    [L.rRim + 0.016 * S, L.bowlH + 0.010 * S],
    [L.rInner + 0.008 * S, L.bowlH + 0.010 * S],
    [L.rInner, L.bowlH * 0.88],
    [L.rInner * 0.96, L.bowlH * 0.56],
    [L.rInner * 0.78, L.bowlH * 0.38],
    [0, L.bowlH * 0.34]
  ];
  const bowlGeo = makeLatheProfile(bowlPts, radialSeg, null, 38);
  const bowlMesh = markNamedPart(makeMesh('burner_bowl', bowlGeo, matBody));
  bowlMesh.position.set(0, L.bowlBaseY, 0);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  // Raised Decorative Waist Band & 6 Chunky Brass Studs
  const bandPts = [
    [L.rBowl * 0.95, -0.018 * S],
    [L.rBowl + 0.010 * S, -0.014 * S],
    [L.rBowl + 0.012 * S, 0],
    [L.rBowl + 0.010 * S, 0.014 * S],
    [L.rBowl * 0.95, 0.018 * S],
    [L.rBowl * 0.95, -0.018 * S]
  ];
  const waistBandGeo = bakeConvexEdgeHighlight(makeLatheProfile(bandPts, radialSeg, null, 35));
  const waistBand = markNamedPart(makeMesh('burner_waist_band', waistBandGeo, matTrim));
  waistBand.position.set(0, L.bowlBaseY + L.bowlH * 0.54, 0);
  animGroup.add(waistBand);
  waistBandGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI) / 3 + Math.PI / 6;
    const stud = makeMesh(`burner_waist_stud_${i + 1}`, studGeo, matTrim);
    stud.position.set(
      Math.sin(ang) * (L.rBowl + 0.012 * S),
      L.bowlBaseY + L.bowlH * 0.54,
      Math.cos(ang) * (L.rBowl + 0.012 * S)
    );
    animGroup.add(stud);
  }
  studGeo.dispose();

  // Front (+Z) & Back (-Z) Wadang Medallion Boss Plaques + Circular Decals
  const matMedallionDecal = makeCanvasDecal('mat_burner_wadang_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: pal.motifBg,
      primaryColor: pal.trim,
      accentColor: pal.ember
    });
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.30 });

  const plaquePts = [
    [0, 0],
    [L.rMedallion * 1.06, 0],
    [L.rMedallion * 1.06, 0.014 * S],
    [L.rMedallion * 0.94, 0.022 * S],
    [0, 0.022 * S]
  ];
  const plaqueGeo = bakeConvexEdgeHighlight(makeLatheProfile(plaquePts, lodSeg(18, 12), null, 35));
  for (const [sideTag, sz, faceDir] of [['front', 1, '+z'], ['back', -1, '-z']]) {
    const plaque = markNamedPart(makeMesh(`burner_medallion_${sideTag}`, plaqueGeo, matTrim));
    plaque.rotation.x = sz > 0 ? Math.PI / 2 : -Math.PI / 2;
    plaque.position.set(0, L.bowlBaseY + L.bowlH * 0.54, sz * (L.rBowl - 0.004 * S));
    animGroup.add(plaque);

    mountSurfaceDecal(`burner_wadang_${sideTag}`, plaque, matMedallionDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
      face: faceDir,
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  plaqueGeo.dispose();

  // 2. Three Sculpted Cabriole Tripod Legs (Two Front ±60°, One Rear -Z)
  const legAngles = [Math.PI / 3, -Math.PI / 3, Math.PI];
  const rPad = 0.036 * S;
  const padGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rPad, 0],
    [rPad * 1.04, 0.014 * S],
    [rPad * 0.82, 0.028 * S],
    [0, 0.028 * S]
  ], lodSeg(14, 10), null, 32));
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0.022 * S, -0.012 * S],
    [0.032 * S, -0.008 * S],
    [0.034 * S, 0],
    [0.032 * S, 0.008 * S],
    [0.022 * S, 0.012 * S],
    [0.022 * S, -0.012 * S]
  ], lodSeg(14, 10), null, 35));
  const bossGeo = makeSmoothBlob(0.038 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.5, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.0, seed: 11 });

  for (let i = 0; i < legAngles.length; i++) {
    const ang = legAngles[i];
    const dirX = Math.sin(ang);
    const dirZ = Math.cos(ang);

    const legPts = [
      [dirX * (L.rBowl * 0.62), L.bowlBaseY + 0.052 * S, dirZ * (L.rBowl * 0.62)],
      [dirX * (L.rBowl * 0.84), L.bowlBaseY - 0.018 * S, dirZ * (L.rBowl * 0.84)],
      [dirX * (L.rBowl * 0.90), L.legH * 0.62, dirZ * (L.rBowl * 0.90)],
      [dirX * (L.rBowl * 0.78), L.legH * 0.28, dirZ * (L.rBowl * 0.78)],
      [dirX * (L.rBowl * 0.84), 0.016 * S, dirZ * (L.rBowl * 0.84)]
    ];
    const legRadii = [0.034 * S, 0.032 * S, 0.028 * S, 0.021 * S, 0.024 * S];
    const legGeo = makeTaperedTube(legPts, legRadii, lodSeg(14, 8), lodSeg(12, 8), { capEnds: true });
    const legMesh = markNamedPart(makeMesh(`burner_leg_${i + 1}`, legGeo, matBody));
    animGroup.add(legMesh);
    legGeo.dispose();

    const pad = makeMesh(`burner_paw_pad_${i + 1}`, padGeo, matDark);
    pad.position.set(dirX * (L.rBowl * 0.84), 0, dirZ * (L.rBowl * 0.84));
    animGroup.add(pad);

    const kneeCollar = makeMesh(`burner_leg_collar_${i + 1}`, collarGeo, matTrim);
    kneeCollar.position.set(dirX * (L.rBowl * 0.89), L.legH * 0.62, dirZ * (L.rBowl * 0.89));
    animGroup.add(kneeCollar);

    const boss = makeMesh(`burner_leg_boss_${i + 1}`, bossGeo, matTrim);
    boss.position.set(dirX * (L.rBowl * 0.78), L.bowlBaseY + 0.008 * S, dirZ * (L.rBowl * 0.78));
    animGroup.add(boss);
  }
  padGeo.dispose(); collarGeo.dispose(); bossGeo.dispose();

  // 3. Twin Upright Loop Handles / Ears (+X / -X) + Optional Hanging Rings
  const earCuffGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.026 * S, 0.044 * S, 0.008 * S, 1, 2.5));
  const ringLugGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  const looseRingGeo = new THREE.TorusGeometry(0.036 * S, 0.008 * S, 8, 16);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const earPts = [
      [sx * (L.rBowl * 0.84), L.bowlBaseY + L.bowlH * 0.66, 0],
      [sx * (L.rBowl * 1.12), L.bowlBaseY + L.bowlH * 0.80, 0],
      [sx * (L.rBowl * 1.15), L.rimY + 0.026 * S, 0],
      [sx * (L.rBowl * 1.08), L.rimY + 0.068 * S, 0],
      [sx * (L.rRim + 0.026 * S), L.rimY + 0.044 * S, 0],
      [sx * (L.rRim + 0.014 * S), L.rimY - 0.012 * S, 0]
    ];
    const earGeo = makeTaperedTube(earPts, [0.020 * S, 0.018 * S, 0.017 * S, 0.018 * S, 0.016 * S, 0.018 * S], lodSeg(16, 10), lodSeg(10, 8), {
      profile: 'd_trim',
      capEnds: true
    });
    const earMesh = markNamedPart(makeMesh(`burner_ear_${tag}`, earGeo, matTrim));
    animGroup.add(earMesh);
    earGeo.dispose();

    const lowerCuff = makeMesh(`burner_ear_cuff_bot_${tag}`, earCuffGeo, matDark);
    lowerCuff.position.set(sx * (L.rBowl * 0.94), L.bowlBaseY + L.bowlH * 0.70, 0);
    animGroup.add(lowerCuff);

    const upperCuff = makeMesh(`burner_ear_cuff_top_${tag}`, earCuffGeo, matDark);
    upperCuff.position.set(sx * (L.rRim + 0.018 * S), L.rimY - 0.004 * S, 0);
    animGroup.add(upperCuff);

    if (hasIncenseSticks) {
      const lug = makeMesh(`burner_ring_lug_${tag}`, ringLugGeo, matTrim);
      lug.position.set(sx * (L.rBowl + 0.010 * S), L.bowlBaseY + L.bowlH * 0.54, 0);
      animGroup.add(lug);

      const ring = makeMesh(`burner_hanging_ring_${tag}`, looseRingGeo, matTrim);
      ring.rotation.y = Math.PI / 2;
      ring.position.set(sx * (L.rBowl + 0.020 * S), L.bowlBaseY + L.bowlH * 0.54 - 0.032 * S, 0);
      animGroup.add(ring);
    }
  }
  earCuffGeo.dispose(); ringLugGeo.dispose(); looseRingGeo.dispose();

  // 4. Interior Matte Ash Bed, Glowing Charcoal Embers & Optional Incense Sticks
  const ashGeo = makeSmoothBlob(L.rInner * 0.92, {
    wSeg: 14, hSeg: 8, amp: 0.06, freq: 2.8, scaleX: 1.0, scaleY: 0.24, scaleZ: 1.0, seed: 5
  });
  const ashMesh = markNamedPart(makeMesh('burner_ash_bed', ashGeo, matAsh));
  ashMesh.position.set(0, L.ashY, 0);
  animGroup.add(ashMesh);
  ashGeo.dispose();

  const emberCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rInner * 0.22, 1)));
  const emberCore = markNamedPart(makeMesh('burner_ember_core', emberCoreGeo, matEmber, false));
  emberCore.scale.set(1.2, 0.55, 1.1);
  emberCore.position.set(0, L.ashY + 0.026 * S, 0);
  animGroup.add(emberCore);
  emberCoreGeo.dispose();

  const emberNuggetGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const nuggetOffsets = [
    [-0.048, 0.018, 0.028],
    [0.052, 0.020, 0.022],
    [0.012, 0.018, -0.050],
    [-0.036, 0.016, -0.038]
  ];
  for (let i = 0; i < nuggetOffsets.length; i++) {
    const [nx, ny, nz] = nuggetOffsets[i];
    const nug = makeMesh(`burner_ember_nugget_${i + 1}`, emberNuggetGeo, matEmber, false);
    nug.position.set(nx * S, L.ashY + ny * S, nz * S);
    nug.rotation.set(0.4 * i, 0.9 * i, 0.3 * i);
    animGroup.add(nug);
  }
  emberNuggetGeo.dispose();

  if (hasIncenseSticks) {
    const stickTipGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    const stickConfigs = [
      { bx: 0.0, bz: 0.0, tx: 0.008, tz: 0.012, len: 0.135 },
      { bx: -0.026, bz: 0.014, tx: -0.044, tz: 0.026, len: 0.125 },
      { bx: 0.024, bz: -0.012, tx: 0.042, tz: -0.022, len: 0.120 }
    ];
    for (let i = 0; i < stickConfigs.length; i++) {
      const sc = stickConfigs[i];
      const topY = L.ashY + sc.len * S;
      const stickGeo = makeTaperedTube(
        [
          [sc.bx * S, L.ashY - 0.012 * S, sc.bz * S],
          [sc.tx * S, topY, sc.tz * S]
        ],
        [0.0055 * S, 0.0042 * S],
        6,
        6,
        { capEnds: true }
      );
      const stick = makeMesh(`burner_incense_stick_${i + 1}`, stickGeo, matWood);
      animGroup.add(stick);
      stickGeo.dispose();

      const tip = makeMesh(`burner_incense_tip_${i + 1}`, stickTipGeo, matEmber, false);
      tip.position.set(sc.tx * S, topY + 0.003 * S, sc.tz * S);
      animGroup.add(tip);
    }
    stickTipGeo.dispose();
  }

  // 5. Hinged Pierced Openwork Dome Lid (Zeroed Rest Pose + Offset Sink)
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.024 * S, 0.028 * S, 0.008 * S, 1, 2.5));
  const hingeKnuckle = markNamedPart(makeMesh('burner_hinge_knuckle', hingeKnuckleGeo, matDark));
  hingeKnuckle.position.set(0, L.lidHingeY - 0.004 * S, L.lidHingeZ);
  animGroup.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  // Lid Base Collar & Lower Gallery Ring (Thick Closed-Wall Lathe)
  const rLidOuter = L.rRim + 0.008 * S;
  const rLidInner = L.rInner + 0.006 * S;
  const lidRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [rLidInner, -0.006 * S],
    [rLidOuter, -0.006 * S],
    [rLidOuter + 0.006 * S, 0.012 * S],
    [rLidOuter * 0.94, L.lidH * 0.30],
    [rLidInner * 0.96, L.lidH * 0.30],
    [rLidInner, -0.006 * S]
  ], radialSeg, null, 34));
  const lidRimMesh = markNamedPart(makeMesh('burner_lid_rim', lidRimGeo, matBody));
  lidRimMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidRimMesh);
  lidRimGeo.dispose();

  // 6 Sculpted Openwork Dome Ribs (Letting Ember Glow Shine Through)
  const rCrown = L.rRim * 0.34;
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI) / 3;
    const dx = Math.sin(ang);
    const dz = Math.cos(ang);
    const ribPts = [
      [dx * (rLidOuter * 0.90), L.lidH * 0.24, lidCenterZ + dz * (rLidOuter * 0.90)],
      [dx * (rLidOuter * 0.78), L.lidH * 0.54, lidCenterZ + dz * (rLidOuter * 0.78)],
      [dx * (rLidOuter * 0.56), L.lidH * 0.78, lidCenterZ + dz * (rLidOuter * 0.56)],
      [dx * (rCrown * 0.88), L.lidH * 0.92, lidCenterZ + dz * (rCrown * 0.88)]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.016 * S, 0.014 * S, 0.012 * S, 0.011 * S], lodSeg(10, 6), lodSeg(8, 6), {
      profile: 'd_trim',
      capEnds: true
    });
    const rib = makeMesh(`burner_lid_rib_${i + 1}`, ribGeo, matTrim);
    lidOffset.add(rib);
    ribGeo.dispose();
  }

  // Lid Upper Lotus Crown Cap
  const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.lidH * 0.84],
    [rCrown * 1.12, L.lidH * 0.84],
    [rCrown * 1.18, L.lidH * 0.92],
    [rCrown * 0.82, L.lidH],
    [0, L.lidH]
  ], lodSeg(18, 12), null, 34));
  const crownMesh = markNamedPart(makeMesh('burner_lid_crown', crownGeo, matBody));
  crownMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(crownMesh);
  crownGeo.dispose();

  // Sculpted Lotus-Bud Finial + Ember Bead
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rCrown * 0.48, 0],
    [rCrown * 0.34, L.finialH * 0.28],
    [rCrown * 0.62, L.finialH * 0.56],
    [rCrown * 0.46, L.finialH * 0.80],
    [0, L.finialH]
  ], lodSeg(16, 10), null, 32));
  const finialMesh = markNamedPart(makeMesh('burner_lid_finial', finialGeo, matTrim));
  finialMesh.position.set(0, L.lidH - 0.004 * S, lidCenterZ);
  lidOffset.add(finialMesh);
  finialGeo.dispose();

  const finialBead = makeMesh('burner_finial_bead', new THREE.SphereGeometry(0.012 * S, 10, 8), matEmber, false);
  finialBead.position.set(0, L.lidH + L.finialH + 0.004 * S, lidCenterZ);
  lidOffset.add(finialBead);

  // Front Lid Lift Tab Affordance (+Z)
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.018 * S, 0.032 * S, 0.006 * S, 1, 2.5));
  const clasp = markNamedPart(makeMesh('burner_lid_clasp', claspGeo, matTrim));
  clasp.position.set(0, 0.010 * S, lidCenterZ + rLidOuter + 0.010 * S);
  lidOffset.add(clasp);
  claspGeo.dispose();

  // 6. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.ashY + 0.030 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.finialH + 0.016 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_burner_body',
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