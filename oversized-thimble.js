// Asset: oversized_thimble | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Oversized vintage tailor's thimble with rolled lip, knurled dimple rings, hallmark band, optional tufted velvet pincushion & leaning needle + wooden button.

export const meta = {
  id: 'oversized_thimble',
  name: 'Oversized Thimble',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_prop', 'stackable_top', 'customizable_colorway'],
  sceneTags: ['crafting', 'tailor', 'sewing', 'thimble', 'oversized', 'prop', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown or pincushion apex for stacking spools, charms, or small crafting props',
    side_prop_slot: 'Floor-level side anchor beside the rolled rim for extra buttons, pins, or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_brass',
      options: ['antique_brass', 'sterling_silver', 'copper_artisan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    thimbleHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.85,
      max: 1.45,
      step: 0.05
    },
    hasPincushionTop: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasThreadAndNeedle: {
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
      label: 'Antique Brass Tailor Thimble',
      values: { colorway: 'antique_brass', accentColor: '', thimbleHeight: 1.12, hasPincushionTop: true, hasThreadAndNeedle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sterling Thimble',
      values: { colorway: 'sterling_silver', accentColor: '', thimbleHeight: 0.88, hasPincushionTop: false, hasThreadAndNeedle: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Artisan Copper Thimble',
      values: { colorway: 'copper_artisan', accentColor: '', thimbleHeight: 1.40, hasPincushionTop: true, hasThreadAndNeedle: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Moonlit Enchanted Thimble',
      values: { colorway: 'sterling_silver', accentColor: '#00E5FF', thimbleHeight: 1.18, hasPincushionTop: true, hasThreadAndNeedle: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Needle & Spool Bare Crown',
      values: { colorway: 'copper_artisan', accentColor: '#FF9E2C', thimbleHeight: 1.05, hasPincushionTop: false, hasThreadAndNeedle: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'oversized_thread_spool',
    'tailor_brass_shears',
    'giant_wooden_button',
    'velvet_tomato_pincushion'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
    makeSmoothBlob, makeTaperedTube, wrapRibbonOnSurface,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_brass', 'sterling_silver', 'copper_artisan'], 'antique_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const thimbleHeight = clamp(options.thimbleHeight, 0.85, 1.45, 1.12);
  const hasPincushionTop = options.hasPincushionTop !== undefined ? Boolean(options.hasPincushionTop) : true;
  const hasThreadAndNeedle = options.hasThreadAndNeedle !== undefined ? Boolean(options.hasThreadAndNeedle) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, thimbleHeight, hasPincushionTop, hasThreadAndNeedle, nightMode, scale: scaleVal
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
    antique_brass:   { metal: '#D4A24C', trim: '#E8BE6B', dark: '#6E5128', inlay: '#5A3A22', velvet: '#C93B4B', thread: '#E04F5F', wood: '#9C6B3F', steel: '#C2CDD8', accent: '#FF9E2C' },
    sterling_silver: { metal: '#BCC7D4', trim: '#DCE4EE', dark: '#525B68', inlay: '#3B4252', velvet: '#2F6FD6', thread: '#4895EF', wood: '#8B5E3C', steel: '#D8E2EC', accent: '#00E5FF' },
    copper_artisan:  { metal: '#C8764B', trim: '#E39A6E', dark: '#633822', inlay: '#4A2B1B', velvet: '#3B8C5A', thread: '#D4A24C', wood: '#7E502B', steel: '#B8C4D0', accent: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_brass;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const H = thimbleHeight * S;
  const rBase = 0.41 * S;
  const rLip = rBase * 1.11;
  const rBand = rBase * 0.91;
  const rShoulder = rBase * 0.67;
  const yBandBot = 0.115 * H;
  const yBandTop = 0.245 * H;
  const yBandMid = 0.180 * H;
  const yDimpleBot = 0.31 * H;
  const yDimpleTop = 0.76 * H;
  const yShoulder = 0.81 * H;
  const rButton = 0.155 * S;
  const btnH = 0.044 * S;
  const rNeedle = 0.021 * S;
  const cushionH = hasPincushionTop ? 0.19 * S : 0;

  const L = strictLayout({
    S, H, rBase, rLip, rBand, rShoulder,
    yBandBot, yBandTop, yBandMid, yDimpleBot, yDimpleTop, yShoulder,
    rButton, btnH, rNeedle, cushionH,
    hasPincushionTop, hasThreadAndNeedle
  });

  const matMetal = makeMat('mat_thimble_metal', 'primary_surface', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'knurled_grip', normalScale: 0.55,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_thimble_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.23, metalness: 0.58, hdrMetalness: 0.92
  });
  const matDark = makeMat('mat_thimble_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.78
  });
  const matInlay = makeMat('mat_collar_inlay', 'secondary_trim', {
    color: pal.inlay, roughness: 0.76, metalness: 0.04,
    microTexture: true, microKind: 'leather'
  });
  const matVelvet = makeMat('mat_velvet_cushion', 'cloth_accent', {
    color: pal.velvet, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matThread = makeMat('mat_thread_cord', 'cloth_accent', {
    color: pal.thread, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth'
  });
  const matWood = makeMat('mat_button_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03
  });
  const matSteel = makeMat('mat_steel_needle', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matAccent = makeMat('mat_thimble_accent', 'emissive_core', {
    color: accentHex, roughness: 0.12, metalness: 0.16,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.16,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_thimble_metal) matByName.mat_thimble_metal.color.set(p.metal);
    if (matByName.mat_thimble_trim) matByName.mat_thimble_trim.color.set(p.trim);
    if (matByName.mat_thimble_dark) matByName.mat_thimble_dark.color.set(p.dark);
    if (matByName.mat_collar_inlay) matByName.mat_collar_inlay.color.set(p.inlay);
    if (matByName.mat_velvet_cushion) matByName.mat_velvet_cushion.color.set(p.velvet);
    if (matByName.mat_thread_cord) matByName.mat_thread_cord.color.set(p.thread);
    if (matByName.mat_button_wood) matByName.mat_button_wood.color.set(p.wood);
    if (matByName.mat_steel_needle) matByName.mat_steel_needle.color.set(p.steel);
    if (matByName.mat_thimble_accent) {
      matByName.mat_thimble_accent.color.set(aHex);
      setDayEmissive(matByName.mat_thimble_accent, aHex, 0.16);
      setNightEmissive(matByName.mat_thimble_accent, aHex, 1.35);
    }
  });

  const evalWallR = (y) => {
    const u = clamp((y - L.yBandTop) / Math.max(0.001, L.yShoulder - L.yBandTop), 0, 1, 0);
    const bulge = Math.sin(u * Math.PI) * 0.016 * S;
    return L.rBand + (L.rShoulder - L.rBand) * u + bulge;
  };
  const wallSlopeTilt = Math.atan2(-(L.rShoulder - L.rBand), L.yShoulder - L.yBandTop);
  const upVec = new THREE.Vector3(0, 1, 0);
  const tmpNorm = new THREE.Vector3();

  // Primary: Watertight lathe thimble body with chunky rolled base lip, lower collar recess & domed crown
  const profile = [
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rLip * 0.99, 0.018 * L.H],
    [L.rLip, 0.048 * L.H],
    [L.rLip * 0.98, 0.078 * L.H],
    [L.rBase * 0.96, 0.102 * L.H],
    [L.rBand * 0.985, L.yBandBot],
    [L.rBand * 0.985, L.yBandTop - 0.012 * L.H],
    [L.rBand * 1.015, L.yBandTop]
  ];
  for (let i = 1; i <= 5; i++) {
    const ySample = L.yBandTop + (L.yShoulder - L.yBandTop) * (i / 5);
    profile.push([evalWallR(ySample), ySample]);
  }
  const crownH = L.H - L.yShoulder;
  for (let i = 1; i <= 5; i++) {
    const a = (i / 5) * (Math.PI * 0.5);
    profile.push([Math.max(0, L.rShoulder * Math.cos(a)), L.yShoulder + crownH * Math.sin(a)]);
  }
  profile[profile.length - 1] = [0, L.H];

  const bodyGeo = makeLatheProfile(profile, lodSeg(28, 16), null, 42);
  const bodyMesh = markNamedPart(makeMesh('thimble_body', bodyGeo, matMetal));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Secondary: Lower leather/enamel inlay band + twin rolled trim beads
  const inlayGeo = makeLatheProfile([
    [L.rBand * 0.96, L.yBandBot + 0.008 * L.H],
    [L.rBand * 1.005, L.yBandBot + 0.012 * L.H],
    [L.rBand * 1.005, L.yBandTop - 0.018 * L.H],
    [L.rBand * 0.96, L.yBandTop - 0.014 * L.H]
  ], lodSeg(24, 14), null, 35);
  const inlayMesh = markNamedPart(makeMesh('thimble_collar_inlay', inlayGeo, matInlay));
  animGroup.add(inlayMesh);
  inlayGeo.dispose();

  const beadLowerGeo = new THREE.TorusGeometry(L.rBand * 1.015, 0.017 * S, 8, lodSeg(28, 16));
  const beadLower = markNamedPart(makeMesh('thimble_bead_lower', beadLowerGeo, matTrim));
  beadLower.rotation.x = Math.PI * 0.5;
  beadLower.position.y = L.yBandBot + 0.004 * L.H;
  animGroup.add(beadLower);
  beadLowerGeo.dispose();

  const beadUpperGeo = new THREE.TorusGeometry(L.rBand * 1.012, 0.016 * S, 8, lodSeg(28, 16));
  const beadUpper = markNamedPart(makeMesh('thimble_bead_upper', beadUpperGeo, matTrim));
  beadUpper.rotation.x = Math.PI * 0.5;
  beadUpper.position.y = L.yBandTop - 0.002 * L.H;
  animGroup.add(beadUpper);
  beadUpperGeo.dispose();

  // Lower band rivets & glowing accent studs (6-way radial symmetry)
  const rivetGeo = new THREE.SphereGeometry(0.017 * S, 8, 6);
  const studGeo = new THREE.OctahedronGeometry(0.015 * S, 0);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rPlace = L.rBand * 1.012;
    const riv = makeMesh(`thimble_band_rivet_${i + 1}`, rivetGeo, matTrim);
    riv.position.set(Math.cos(ang) * rPlace, L.yBandMid, Math.sin(ang) * rPlace);
    animGroup.add(riv);

    const studAng = ang + Math.PI / 6;
    if (Math.abs(Math.sin(studAng) - 1) > 0.15) {
      const stud = makeMesh(`thimble_band_gem_${i + 1}`, studGeo, matAccent, false);
      stud.position.set(Math.cos(studAng) * (rPlace + 0.004 * S), L.yBandMid, Math.sin(studAng) * (rPlace + 0.004 * S));
      stud.rotation.set(0.3 * i, studAng, 0.4);
      animGroup.add(stud);
    }
  }
  rivetGeo.dispose();
  studGeo.dispose();

  // Front hallmark crest plate (+Z) & rear artisan maker's tag (-Z)
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.085 * S, 0.048 * S], [0.085 * S, 0.048 * S], [0.072 * S, -0.048 * S], [0, -0.068 * S], [-0.072 * S, -0.048 * S]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const frontCrest = markNamedPart(makeMesh('thimble_front_crest', crestGeo, matTrim));
  frontCrest.position.set(0, L.yBandMid, L.rBand * 1.012);
  animGroup.add(frontCrest);
  crestGeo.dispose();

  const matHallmarkDecal = makeCanvasDecal('mat_thimble_hallmark', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8BE6B';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 8', w * 0.5, h * 0.38, w - 32);
    ctx2d.fillStyle = '#E8BE6B';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('TAILOR GUILD', w * 0.5, h * 0.72, w - 28);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('thimble_hallmark_decal', frontCrest, matHallmarkDecal, [0.125 * S, 0.068 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearTagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.065 * S, 0.024 * S, 0.009 * S, 1, 2.8));
  const rearTag = markNamedPart(makeMesh('thimble_rear_tag', rearTagGeo, matDark));
  rearTag.position.set(0, L.yBandMid, -L.rBand * 1.01);
  animGroup.add(rearTag);
  rearTagGeo.dispose();

  // Tertiary: Sculpted 3D honeycomb dimple bosses (3 staggered rings x 10 = 30 tactile dimples)
  const rDimple = 0.032 * S;
  const dimpleGeo = new THREE.CylinderGeometry(rDimple * 0.78, rDimple * 1.08, 0.017 * S, 8);
  const ringCount = 3;
  const perRing = 10;
  for (let row = 0; row < ringCount; row++) {
    const tRow = row / (ringCount - 1);
    const yRow = L.yDimpleBot + (L.yDimpleTop - L.yDimpleBot) * tRow;
    const rRow = evalWallR(yRow);
    const phase = (row % 2) * (Math.PI / perRing);
    for (let col = 0; col < perRing; col++) {
      const ang = (col / perRing) * Math.PI * 2 + phase;
      const dMesh = makeMesh(`thimble_dimple_r${row + 1}_c${col + 1}`, dimpleGeo, matDark);
      const nx = Math.cos(ang) * Math.cos(wallSlopeTilt);
      const ny = Math.sin(wallSlopeTilt);
      const nz = Math.sin(ang) * Math.cos(wallSlopeTilt);
      tmpNorm.set(nx, ny, nz).normalize();
      const rEmbed = rRow - 0.001 * S;
      dMesh.position.set(Math.cos(ang) * rEmbed, yRow, Math.sin(ang) * rEmbed);
      dMesh.quaternion.setFromUnitVectors(upVec, tmpNorm);
      animGroup.add(dMesh);
    }
  }
  dimpleGeo.dispose();

  // Structure Knob 1: Tufted Velvet Pincushion Cap vs Exposed Crown Rosette
  let topSocketY = L.H;
  if (L.hasPincushionTop) {
    const rCrownBezel = L.rShoulder * 0.84;
    const yBezel = L.yShoulder + (L.H - L.yShoulder) * 0.48;
    const bezelGeo = new THREE.TorusGeometry(rCrownBezel, 0.028 * S, 10, lodSeg(24, 14));
    const bezelMesh = markNamedPart(makeMesh('pincushion_bezel', bezelGeo, matTrim));
    bezelMesh.rotation.x = Math.PI * 0.5;
    bezelMesh.position.y = yBezel;
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const cushionGeo = makeSmoothBlob(rCrownBezel * 0.96, {
      wSeg: lodSeg(16, 10), hSeg: lodSeg(10, 8), amp: 0.04, freq: 4.0,
      scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0, seed: 19
    });
    const cushionMesh = markNamedPart(makeMesh('pincushion_velvet', cushionGeo, matVelvet));
    cushionMesh.position.y = yBezel + L.cushionH * 0.42;
    animGroup.add(cushionMesh);
    cushionGeo.dispose();

    const tuftY = yBezel + L.cushionH * 0.42 + rCrownBezel * 0.96 * 0.72 * 0.96;
    const tuftGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0.004 * S], [0.042 * S, 0.016 * S], [0.028 * S, 0.026 * S], [0, 0.028 * S]
    ], 12);
    const tuftBtn = markNamedPart(makeMesh('pincushion_tuft_button', tuftGeo, matTrim));
    tuftBtn.position.y = tuftY - 0.012 * S;
    animGroup.add(tuftBtn);
    tuftGeo.dispose();
    topSocketY = tuftY + 0.016 * S;

    // 4 criss-crossing cloth seam ribs hugging the velvet dome
    for (let sIdx = 0; sIdx < 4; sIdx++) {
      const a = (sIdx / 4) * Math.PI * 2 + Math.PI * 0.25;
      const pts = [];
      for (let k = 0; k <= 6; k++) {
        const phi = (k / 6) * Math.PI * 0.48;
        const rr = rCrownBezel * 0.96 * Math.sin(phi);
        const yy = yBezel + L.cushionH * 0.42 + rCrownBezel * 0.96 * 0.72 * Math.cos(phi);
        pts.push([Math.cos(a) * rr, yy, Math.sin(a) * rr]);
      }
      const seamGeo = makeTaperedTube(pts, 0.009 * S, 8, 6);
      const seamMesh = makeMesh(`pincushion_seam_${sIdx + 1}`, seamGeo, matDark);
      animGroup.add(seamMesh);
      seamGeo.dispose();
    }

    // 3 pearl-headed sewing pins embedded into the pincushion
    const pinSpecs = [
      { ang: 0.45, rFrac: 0.46, leanX: 0.14, leanZ: 0.11, len: 0.24 * S },
      { ang: 2.35, rFrac: 0.52, leanX: -0.15, leanZ: 0.12, len: 0.21 * S },
      { ang: 4.30, rFrac: 0.42, leanX: 0.08, leanZ: -0.16, len: 0.23 * S }
    ];
    const rPinHead = 0.032 * S;
    const pinHeadGeo = new THREE.SphereGeometry(rPinHead, 10, 8);
    for (let pIdx = 0; pIdx < pinSpecs.length; pIdx++) {
      const ps = pinSpecs[pIdx];
      const jitter = (rand() - 0.5) * 0.03 * S;
      const bx = Math.cos(ps.ang) * rCrownBezel * ps.rFrac;
      const bz = Math.sin(ps.ang) * rCrownBezel * ps.rFrac;
      const by = yBezel + L.cushionH * 0.35;
      const tx = bx + ps.leanX * S + jitter;
      const ty = by + ps.len;
      const tz = bz + ps.leanZ * S - jitter;
      makeStrutBetween(`sewing_pin_shaft_${pIdx + 1}`, [bx, by, bz], [tx, ty, tz], 0.0065 * S, matSteel, {
        embedA: 0.025 * S, embedB: 0.012 * S, radialSeg: 6, parent: animGroup
      });
      const head = makeMesh(`sewing_pin_head_${pIdx + 1}`, pinHeadGeo, matAccent, false);
      head.position.set(tx, ty, tz);
      animGroup.add(head);
    }
    pinHeadGeo.dispose();
  } else {
    // Exposed hammered metal crown rosette
    const crownBossGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0.005 * S], [0.056 * S, 0.020 * S], [0.026 * S, 0.028 * S], [0, 0.030 * S]
    ], 14);
    const crownBoss = markNamedPart(makeMesh('thimble_crown_boss', crownBossGeo, matTrim));
    crownBoss.position.y = L.H - 0.008 * S;
    animGroup.add(crownBoss);
    crownBossGeo.dispose();
    topSocketY = L.H + 0.022 * S;

    const cDimpleGeo = new THREE.CylinderGeometry(0.024 * S, 0.031 * S, 0.014 * S, 8);
    const rCrownRing = L.rShoulder * 0.48;
    const yCrownRing = L.yShoulder + (L.H - L.yShoulder) * 0.87;
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      const cd = makeMesh(`thimble_crown_dimple_${i + 1}`, cDimpleGeo, matDark);
      tmpNorm.set(Math.cos(ang) * 0.42, 0.91, Math.sin(ang) * 0.42).normalize();
      cd.position.set(Math.cos(ang) * rCrownRing, yCrownRing, Math.sin(ang) * rCrownRing);
      cd.quaternion.setFromUnitVectors(upVec, tmpNorm);
      animGroup.add(cd);
    }
    cDimpleGeo.dispose();
  }

  // Structure Knob 2: Leaning Oversized Sewing Needle, Waist Thread Wrap & Stitched Wooden Button
  if (L.hasThreadAndNeedle) {
    // Wrapped decorative thread around the waist above the upper collar bead
    const wrapGeo = wrapRibbonOnSurface(
      (y) => evalWallR(y) + 0.004 * S,
      L.yBandTop + 0.012 * L.H,
      L.yBandTop + 0.072 * L.H,
      { turns: 1.5, samples: 36, thickness: 0.015 * S, width: 0.022 * S, embed: 0.002 * S, startDeg: 25, profile: 'round' }
    );
    const wrapMesh = markNamedPart(makeMesh('thimble_thread_wrap', wrapGeo, matThread));
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    // Leaning oversized steel sewing needle on +X side
    const needleAng = 0.22;
    const yContact = L.yShoulder - 0.05 * L.H;
    const rContact = evalWallR(yContact) + L.rNeedle * 0.92;
    const pBot = [L.rLip + 0.24 * S, 0.014 * S, 0.10 * S];
    const pContact = [Math.cos(needleAng) * rContact, yContact, Math.sin(needleAng) * rContact];
    const dx = pContact[0] - pBot[0];
    const dy = pContact[1] - pBot[1];
    const dz = pContact[2] - pBot[2];
    const dLen = Math.hypot(dx, dy, dz);
    const ux = dx / dLen;
    const uy = dy / dLen;
    const uz = dz / dLen;
    const extLen = 0.34 * S;
    const pEyeBase = [pContact[0] + ux * (extLen * 0.55), pContact[1] + uy * (extLen * 0.55), pContact[2] + uz * (extLen * 0.55)];
    const pEyeTip = [pContact[0] + ux * extLen, pContact[1] + uy * extLen, pContact[2] + uz * extLen];
    const pMid = [(pBot[0] + pContact[0]) * 0.5, (pBot[1] + pContact[1]) * 0.5, (pBot[2] + pContact[2]) * 0.5];

    const shaftGeo = makeTaperedTube([pBot, pMid, pContact, pEyeBase], [0.004 * S, L.rNeedle * 0.85, L.rNeedle, L.rNeedle * 1.08], 14, 10);
    const shaftMesh = markNamedPart(makeMesh('sewing_needle_shaft', shaftGeo, matSteel));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // Twin sculpted eye cheeks forming a real open needle eye
    const eyeSpread = 0.022 * S;
    for (const sgn of [-1, 1]) {
      const pMidCheek = [
        (pEyeBase[0] + pEyeTip[0]) * 0.5,
        (pEyeBase[1] + pEyeTip[1]) * 0.5,
        (pEyeBase[2] + pEyeTip[2]) * 0.5 + sgn * eyeSpread
      ];
      const cheekGeo = makeTaperedTube([pEyeBase, pMidCheek, pEyeTip], [L.rNeedle * 0.72, L.rNeedle * 0.56, L.rNeedle * 0.62], 8, 8);
      const cheekMesh = makeMesh(`sewing_needle_eye_${sgn > 0 ? 'f' : 'b'}`, cheekGeo, matSteel);
      animGroup.add(cheekMesh);
      cheekGeo.dispose();
    }

    // Thread loop passing through the needle eye and draping down to a floor coil
    const pEyeCenter = [
      (pEyeBase[0] + pEyeTip[0]) * 0.5,
      (pEyeBase[1] + pEyeTip[1]) * 0.5,
      (pEyeBase[2] + pEyeTip[2]) * 0.5
    ];
    const threadTailPts = [
      [pEyeCenter[0] + 0.02 * S, pEyeCenter[1] + 0.01 * S, pEyeCenter[2] - 0.06 * S],
      pEyeCenter,
      [pEyeCenter[0] + 0.14 * S, pEyeCenter[1] - 0.18 * S, pEyeCenter[2] + 0.12 * S],
      [L.rLip + 0.28 * S, 0.34 * L.H, 0.20 * S],
      [L.rLip + 0.24 * S, 0.022 * S, 0.14 * S],
      [L.rLip + 0.12 * S, 0.016 * S, 0.25 * S]
    ];
    const tailGeo = makeTaperedTube(threadTailPts, 0.012 * S, 20, 8);
    const tailMesh = markNamedPart(makeMesh('needle_thread_tail', tailGeo, matThread));
    animGroup.add(tailMesh);
    tailGeo.dispose();

    // Small floor thread cushion under needle point so tip grounds cleanly
    const coilGeo = new THREE.TorusGeometry(0.055 * S, 0.016 * S, 8, 16);
    const coilMesh = makeMesh('needle_base_thread_coil', coilGeo, matThread);
    coilMesh.rotation.x = Math.PI * 0.5;
    coilMesh.position.set(pBot[0], 0.016 * S, pBot[2]);
    animGroup.add(coilMesh);
    coilGeo.dispose();

    // Giant stitched wooden button on -X / +Z side (sum-of-radii spaced cleanly from rolled lip)
    const btnX = -(L.rLip + L.rButton + 0.045 * S);
    const btnZ = 0.16 * S;
    const btnGeo = makeLatheProfile([
      [0, 0],
      [L.rButton * 0.94, 0],
      [L.rButton, L.btnH * 0.35],
      [L.rButton, L.btnH * 0.72],
      [L.rButton * 0.92, L.btnH],
      [L.rButton * 0.72, L.btnH],
      [L.rButton * 0.66, L.btnH * 0.72],
      [0, L.btnH * 0.72]
    ], lodSeg(22, 14), null, 38);
    const btnMesh = markNamedPart(makeMesh('giant_wooden_button', btnGeo, matWood));
    btnMesh.position.set(btnX, 0, btnZ);
    animGroup.add(btnMesh);
    btnGeo.dispose();

    const holeGeo = new THREE.CylinderGeometry(0.017 * S, 0.017 * S, 0.012 * S, 8);
    const hOff = 0.044 * S;
    for (const [hi, hx, hz] of [[1, -hOff, -hOff], [2, hOff, -hOff], [3, hOff, hOff], [4, -hOff, hOff]]) {
      const hole = makeMesh(`button_hole_${hi}`, holeGeo, matDark);
      hole.position.set(btnX + hx, L.btnH * 0.72, btnZ + hz);
      animGroup.add(hole);
    }
    holeGeo.dispose();

    // X-cross thread stitches atop the wooden button
    makeStrutBetween('button_stitch_1',
      [btnX - hOff, L.btnH * 0.76, btnZ - hOff],
      [btnX + hOff, L.btnH * 0.76, btnZ + hOff],
      0.011 * S, matThread, { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
    );
    makeStrutBetween('button_stitch_2',
      [btnX + hOff, L.btnH * 0.76, btnZ - hOff],
      [btnX - hOff, L.btnH * 0.76, btnZ + hOff],
      0.011 * S, matThread, { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
    );
  }

  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('side_prop_slot', animGroup, [0, 0, L.rLip + 0.18 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_oversized_thimble',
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