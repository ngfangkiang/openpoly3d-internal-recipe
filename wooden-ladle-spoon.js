// Asset: wooden_ladle_spoon | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Cozy artisan wooden ladle spoon with hollow turned bowl, curved ergonomic handle,
// brass ferrule hardware, optional simmering broth garnish, and skinned hanging cord.

export const meta = {
  id: 'wooden_ladle_spoon',
  name: 'Wooden Ladle Spoon',
  pack: 'food_pack',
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
  affordances: ['collectible_pickup', 'culinary_utensil', 'customizable_colorway'],
  sceneTags: ['ladle', 'spoon', 'wooden', 'kitchen', 'cooking', 'food', 'utensil', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Primary pickup anchor at the ladle balance point',
    interior_socket: 'Inside the carved ladle bowl for soup, herbs, or steam VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_oak',
      options: ['warm_oak', 'dark_walnut', 'cherry_hearth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    handleLength: {
      type: 'number',
      group: 'proportion',
      default: 0.32,
      min: 0.24,
      max: 0.42,
      step: 0.02
    },
    hasSoupBroth: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHangingCord: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Warm Oak Hearth Ladle',
      values: { colorway: 'warm_oak', accentColor: '', handleLength: 0.32, hasSoupBroth: true, hasHangingCord: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Tasting Spoon',
      values: { colorway: 'cherry_hearth', accentColor: '', handleLength: 0.24, hasSoupBroth: false, hasHangingCord: false, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Grand Walnut Cauldron Ladle',
      values: { colorway: 'dark_walnut', accentColor: '', handleLength: 0.42, hasSoupBroth: true, hasHangingCord: true, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Simmering Hearthlight Ladle',
      values: { colorway: 'dark_walnut', accentColor: '#FF9E2C', handleLength: 0.34, hasSoupBroth: true, hasHangingCord: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long-Handled Cherry Ladle',
      values: { colorway: 'cherry_hearth', accentColor: '#56A846', handleLength: 0.36, hasSoupBroth: false, hasHangingCord: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cast_iron_stew_pot',
    'rustic_cutting_board',
    'ceramic_soup_bowl',
    'hearth_bread_loaf'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeGroup, makeBonePivot,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeBeveledExtrude, makeSmoothBlob, makeCurvedPatch, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
    inferPropVfxRoleProfile, registerJoint, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_oak', 'dark_walnut', 'cherry_hearth'], 'warm_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const handleLength = clamp(options.handleLength, 0.24, 0.42, 0.32);
  const hasSoupBroth = options.hasSoupBroth !== undefined ? Boolean(options.hasSoupBroth) : true;
  const hasHangingCord = options.hasHangingCord !== undefined ? Boolean(options.hasHangingCord) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, handleLength, hasSoupBroth, hasHangingCord, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    warm_oak:      { wood: '#A47143', woodDark: '#6E4726', brass: '#D4A24C', wrap: '#7D5A3B', broth: '#E59A32', glow: '#FF9E2C' },
    dark_walnut:   { wood: '#6B442A', woodDark: '#472B19', brass: '#C99A44', wrap: '#5A3A22', broth: '#D97B29', glow: '#FFAE42' },
    cherry_hearth: { wood: '#9E4F34', woodDark: '#662F1E', brass: '#DFB15B', wrap: '#8C6A4A', broth: '#E8A838', glow: '#FFB74D' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_oak;
  const brothHex = resolveHex(accentColor, pal.broth);
  const glowHex = resolveHex(accentColor, pal.glow);

  const handleLen = handleLength * S;
  const rBowl = 0.084 * S;
  const bowlH = 0.082 * S;
  const bowlZ = handleLen * 0.36;
  const neckZ = bowlZ - rBowl * 0.84;
  const neckY = bowlH * 0.72;
  const rRing = 0.018 * S;
  const rBead = 0.012 * S;

  const L = strictLayout({
    S, handleLen, rBowl, bowlH, bowlZ, neckZ, neckY, rRing, rBead,
    hasSoupBroth, hasHangingCord
  });

  const matWood = makeMat('mat_ladle_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, aoMode: 'warm'
  });
  const matWoodDark = makeMat('mat_ladle_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, aoMode: 'warm'
  });
  const matBrass = makeMat('mat_ladle_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWrap = makeMat('mat_ladle_wrap', 'cloth_accent', {
    color: pal.wrap, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
  });
  const matBroth = makeMat('mat_ladle_broth', 'emissive_core', {
    color: brothHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  const matGem = makeMat('mat_ladle_gem', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matCarrot = makeMat('mat_ladle_carrot', 'organic_skin', {
    color: '#E86A24', roughness: 0.38, metalness: 0.02, aoMode: 'warm'
  });
  const matMushroom = makeMat('mat_ladle_mushroom', 'organic_skin', {
    color: '#7A4E32', roughness: 0.56, metalness: 0.02, aoMode: 'warm'
  });
  const matHerb = makeMat('mat_ladle_herb', 'organic_skin', {
    color: '#4CA64C', roughness: 0.28, metalness: 0.02, aoMode: 'warm'
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
    const bHex = rHex(applied.accentColor, p.broth);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ladle_wood) matByName.mat_ladle_wood.color.set(p.wood);
    if (matByName.mat_ladle_wood_dark) matByName.mat_ladle_wood_dark.color.set(p.woodDark);
    if (matByName.mat_ladle_brass) matByName.mat_ladle_brass.color.set(p.brass);
    if (matByName.mat_ladle_wrap) matByName.mat_ladle_wrap.color.set(p.wrap);
    if (matByName.mat_ladle_broth) {
      matByName.mat_ladle_broth.color.set(bHex);
      setDayEmissive(matByName.mat_ladle_broth, gHex, 0.12);
      setNightEmissive(matByName.mat_ladle_broth, gHex, 1.15);
    }
    if (matByName.mat_ladle_gem) {
      matByName.mat_ladle_gem.color.set(gHex);
      setDayEmissive(matByName.mat_ladle_gem, gHex, 0.20);
      setNightEmissive(matByName.mat_ladle_gem, gHex, 1.35);
    }
  });

  // 1. Hollow double-walled carved wooden bowl
  const bowlGeo = makeLatheProfile([
    [0, 0],
    [L.rBowl * 0.44, 0],
    [L.rBowl * 0.72, L.bowlH * 0.12],
    [L.rBowl * 0.94, L.bowlH * 0.36],
    [L.rBowl * 1.00, L.bowlH * 0.68],
    [L.rBowl * 0.98, L.bowlH * 0.94],
    [L.rBowl * 0.92, L.bowlH],
    [L.rBowl * 0.84, L.bowlH],
    [L.rBowl * 0.81, L.bowlH * 0.68],
    [L.rBowl * 0.68, L.bowlH * 0.36],
    [L.rBowl * 0.38, L.bowlH * 0.19],
    [0, L.bowlH * 0.16]
  ], 22);
  const bowlMesh = markNamedPart(makeMesh('ladle_bowl', bowlGeo, matWood));
  bowlMesh.position.set(0, 0, L.bowlZ);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const footRingGeo = makeLatheProfile([
    [L.rBowl * 0.36, 0],
    [L.rBowl * 0.50, 0],
    [L.rBowl * 0.54, 0.010 * S],
    [L.rBowl * 0.40, 0.012 * S],
    [L.rBowl * 0.36, 0.004 * S]
  ], 18);
  const footRing = makeMesh('ladle_bowl_foot_ring', footRingGeo, matWoodDark);
  footRing.position.set(0, 0, L.bowlZ);
  animGroup.add(footRing);
  footRingGeo.dispose();

  const rimBandGeo = makeLatheProfile([
    [L.rBowl * 0.94, L.bowlH * 0.88],
    [L.rBowl * 1.02, L.bowlH * 0.91],
    [L.rBowl * 1.01, L.bowlH * 0.98],
    [L.rBowl * 0.93, L.bowlH * 0.99]
  ], 22);
  const rimBand = makeMesh('ladle_bowl_rim_band', rimBandGeo, matWoodDark);
  rimBand.position.set(0, 0, L.bowlZ);
  animGroup.add(rimBand);
  rimBandGeo.dispose();

  // Asymmetric artisan pouring spout lip on +X rim
  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.018 * S, -0.022 * S],
    [0.018 * S, -0.022 * S],
    [0.024 * S, 0.006 * S],
    [0.010 * S, 0.024 * S],
    [-0.010 * S, 0.024 * S],
    [-0.024 * S, 0.006 * S]
  ], 0.012 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 2 }));
  const spoutMesh = markNamedPart(makeMesh('ladle_pour_spout', spoutGeo, matWood));
  spoutMesh.position.set(L.rBowl * 0.95, L.bowlH * 0.92, L.bowlZ);
  spoutMesh.rotation.set(0, -Math.PI * 0.5, -0.22);
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  // 2. Curved ergonomic wooden handle & sculpted neck bolster
  const handlePts = [
    [0, L.neckY - 0.010 * S, L.neckZ + 0.016 * S],
    [0, L.neckY + 0.020 * S, L.neckZ - L.handleLen * 0.16],
    [0, L.neckY + 0.070 * S, L.neckZ - L.handleLen * 0.46],
    [0, L.neckY + 0.126 * S, L.neckZ - L.handleLen * 0.78],
    [0, L.neckY + 0.154 * S, L.neckZ - L.handleLen * 0.94],
    [0, L.neckY + 0.142 * S, L.neckZ - L.handleLen]
  ];
  const handleRadii = [0.018 * S, 0.015 * S, 0.0145 * S, 0.0185 * S, 0.020 * S, 0.0155 * S];
  const handleGeo = makeTaperedTube(handlePts, handleRadii, 22, 12, { profile: 'round', capEnds: true });
  const handleMesh = markNamedPart(makeMesh('ladle_handle_shaft', handleGeo, matWood));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const evalSegPose = (i0, i1, t) => {
    const a = handlePts[i0], b = handlePts[i1];
    const px = a[0] + (b[0] - a[0]) * t;
    const py = a[1] + (b[1] - a[1]) * t;
    const pz = a[2] + (b[2] - a[2]) * t;
    const dy = b[1] - a[1];
    const dz = b[2] - a[2];
    const pitchX = Math.atan2(dy, -dz);
    return { pos: [px, py, pz], pitchX };
  };

  // Sculpted neck bolster + brass ferrule + 4 chunky rivets
  const neckPose = evalSegPose(0, 1, 0.42);
  const bolsterGroup = makeGroup('ladle_bolster_group');
  bolsterGroup.position.set(...neckPose.pos);
  bolsterGroup.rotation.set(neckPose.pitchX, 0, 0);
  animGroup.add(bolsterGroup);

  const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.042 * S, 0.011 * S, 2, 2.4));
  bolsterGroup.add(markNamedPart(makeMesh('ladle_neck_bolster', bolsterGeo, matWoodDark)));
  bolsterGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0.015 * S, -0.014 * S],
    [0.021 * S, -0.012 * S],
    [0.022 * S, 0.012 * S],
    [0.015 * S, 0.014 * S]
  ], 16));
  const ferruleMesh = markNamedPart(makeMesh('ladle_brass_ferrule', ferruleGeo, matBrass));
  ferruleMesh.rotation.x = Math.PI * 0.5;
  ferruleMesh.position.set(0, 0, -0.020 * S);
  bolsterGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * 0.5 + 0.25) * Math.PI;
    const riv = makeMesh(`ladle_ferrule_rivet_${i + 1}`, rivetGeo, matBrass);
    riv.position.set(Math.cos(ang) * 0.021 * S, Math.sin(ang) * 0.021 * S, -0.020 * S);
    bolsterGroup.add(riv);
  }
  rivetGeo.dispose();

  // Mid-handle woven grip wrap + twin brass collars
  const gripWrapPts = [];
  const gripTurns = 5;
  const wrapSteps = 28;
  for (let k = 0; k <= wrapSteps; k++) {
    const u = k / wrapSteps;
    const pose = evalSegPose(2, 3, 0.14 + u * 0.58);
    const rWrap = (0.0155 + u * 0.0022) * S;
    const ang = u * gripTurns * Math.PI * 2;
    const wx = Math.cos(ang) * rWrap;
    const wy = Math.sin(ang) * rWrap * Math.cos(pose.pitchX);
    const wz = Math.sin(ang) * rWrap * Math.sin(pose.pitchX);
    gripWrapPts.push([pose.pos[0] + wx, pose.pos[1] + wy, pose.pos[2] + wz]);
  }
  const wrapGeo = makeTaperedTube(gripWrapPts, 0.0046 * S, 28, 6, { profile: 'strap', capEnds: true });
  animGroup.add(markNamedPart(makeMesh('ladle_grip_wrap', wrapGeo, matWrap)));
  wrapGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0.014 * S, -0.006 * S],
    [0.020 * S, -0.005 * S],
    [0.020 * S, 0.005 * S],
    [0.014 * S, 0.006 * S]
  ], 14));
  for (const [cIdx, tVal] of [[1, 0.10], [2, 0.76]]) {
    const cPose = evalSegPose(2, 3, tVal);
    const cGrp = makeGroup(`ladle_grip_collar_grp_${cIdx}`);
    cGrp.position.set(...cPose.pos);
    cGrp.rotation.set(cPose.pitchX, 0, 0);
    const cMesh = makeMesh(`ladle_grip_collar_${cIdx}`, collarGeo, matBrass);
    cMesh.rotation.x = Math.PI * 0.5;
    cGrp.add(cMesh);
    animGroup.add(cGrp);
  }
  collarGeo.dispose();

  // Carved handle medallion + circular wood-burned maker's crest decal
  const medPose = evalSegPose(1, 2, 0.55);
  const medGroup = makeGroup('ladle_medallion_group');
  medGroup.position.set(medPose.pos[0], medPose.pos[1] + 0.012 * S, medPose.pos[2]);
  medGroup.rotation.set(medPose.pitchX, 0, 0);
  animGroup.add(medGroup);

  const medGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.010 * S, 0.036 * S, 0.004 * S, 2, 2.4));
  const medMesh = markNamedPart(makeMesh('ladle_handle_medallion', medGeo, matWoodDark));
  medGroup.add(medMesh);
  medGeo.dispose();

  const matStampDecal = makeCanvasDecal('mat_ladle_maker_stamp', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A2B16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C166';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.58, w * 0.16, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F2C166';
    ctx2d.lineWidth = 12;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.44);
    ctx2d.lineTo(w * 0.5, h * 0.22);
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.48, metalness: 0.18 });
  mountSurfaceDecal('ladle_maker_stamp', medMesh, matStampDecal, [0.024 * S, 0.024 * S], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0035 * S, parent: medGroup
  });

  // Brass inlay spine studs along upper handle
  const studGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
  for (const [sIdx, tVal] of [[1, 0.24], [2, 0.88]]) {
    const sPose = evalSegPose(1, 2, tVal);
    const stud = makeMesh(`ladle_spine_stud_${sIdx}`, studGeo, matBrass);
    stud.position.set(sPose.pos[0], sPose.pos[1] + 0.015 * S, sPose.pos[2]);
    animGroup.add(stud);
  }
  studGeo.dispose();

  // 3. Turned brass pommel cap, ember gem, eyelet & hanging ring
  const pommelTip = handlePts[5];
  const pommelGroup = makeGroup('ladle_pommel_group');
  pommelGroup.position.set(...pommelTip);
  animGroup.add(pommelGroup);

  const pommelCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S],
    [0.017 * S, -0.010 * S],
    [0.021 * S, 0.002 * S],
    [0.016 * S, 0.014 * S],
    [0, 0.018 * S]
  ], 14));
  const pommelCap = markNamedPart(makeMesh('ladle_pommel_cap', pommelCapGeo, matBrass));
  pommelCap.rotation.x = -Math.PI * 0.62;
  pommelGroup.add(pommelCap);
  pommelCapGeo.dispose();

  const pommelGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0)));
  const pommelGem = makeMesh('ladle_pommel_gem', pommelGemGeo, matGem, false);
  pommelGem.position.set(0, 0.012 * S, 0.008 * S);
  pommelGroup.add(pommelGem);
  pommelGemGeo.dispose();

  const eyeletGeo = new THREE.TorusGeometry(0.009 * S, 0.0038 * S, 6, 12);
  const eyelet = makeMesh('ladle_pommel_eyelet', eyeletGeo, matBrass);
  eyelet.position.set(0, -0.008 * S, -0.012 * S);
  eyelet.rotation.y = Math.PI * 0.5;
  pommelGroup.add(eyelet);
  eyeletGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0042 * S, 8, 16);
  const hangRing = markNamedPart(makeMesh('ladle_hang_ring', ringGeo, matBrass));
  hangRing.position.set(0, -0.024 * S, -0.016 * S);
  pommelGroup.add(hangRing);
  ringGeo.dispose();

  // 4. Optional simmering soup broth & chunky culinary garnishes (structure knob 1)
  if (L.hasSoupBroth) {
    const brothY = L.bowlH * 0.74;
    const brothGeo = makeLatheProfile([
      [0, L.bowlH * 0.22],
      [L.rBowl * 0.60, L.bowlH * 0.34],
      [L.rBowl * 0.80, brothY - 0.004 * S],
      [L.rBowl * 0.79, brothY],
      [L.rBowl * 0.42, brothY + 0.003 * S],
      [0, brothY + 0.004 * S]
    ], 20);
    const brothMesh = markNamedPart(makeMesh('ladle_broth_surface', brothGeo, matBroth, false));
    brothMesh.position.set(0, 0, L.bowlZ);
    animGroup.add(brothMesh);
    brothGeo.dispose();

    const carrotGeo = makeLatheProfile([
      [0, 0],
      [0.016 * S, 0],
      [0.017 * S, 0.004 * S],
      [0.015 * S, 0.008 * S],
      [0, 0.008 * S]
    ], 12);
    for (const [ci, cx, cz, rotZ] of [
      [1, -0.024 * S, 0.016 * S, 0.14],
      [2, 0.022 * S, -0.014 * S, -0.18]
    ]) {
      const car = makeMesh(`ladle_garnish_carrot_${ci}`, carrotGeo, matCarrot);
      car.position.set(cx, brothY + 0.001 * S, L.bowlZ + cz);
      car.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, rotZ);
      animGroup.add(car);
    }
    carrotGeo.dispose();

    const mushGeo = makeSmoothBlob(0.018 * S, {
      wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.8, scaleX: 1.15, scaleY: 0.65, scaleZ: 1.05, seed: 11
    });
    const mush = markNamedPart(makeMesh('ladle_garnish_mushroom', mushGeo, matMushroom));
    mush.position.set(0.018 * S, brothY + 0.005 * S, L.bowlZ + 0.020 * S);
    mush.rotation.set(0.12, 0.5, -0.15);
    animGroup.add(mush);
    mushGeo.dispose();

    const leafGeo = makeCurvedPatch(0.024 * S, 0.015 * S, 0.003 * S, 0.25, 0.15, { segX: 6, segY: 4, oval: 0.85 });
    for (const [li, lx, lz, ry] of [
      [1, -0.012 * S, -0.020 * S, 0.65],
      [2, 0.004 * S, 0.002 * S, -0.95]
    ]) {
      const leaf = makeMesh(`ladle_garnish_herb_${li}`, leafGeo, matHerb);
      leaf.position.set(lx, brothY + 0.006 * S, L.bowlZ + lz);
      leaf.rotation.set(-Math.PI * 0.5 + (rand() - 0.5) * 0.16, ry, (rand() - 0.5) * 0.14);
      animGroup.add(leaf);
    }
    leafGeo.dispose();

    const dropGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (const [di, dx, dz, ds] of [
      [1, -0.036 * S, -0.006 * S, 1.0],
      [2, 0.036 * S, 0.004 * S, 0.85],
      [3, -0.004 * S, 0.034 * S, 0.90]
    ]) {
      const drop = makeMesh(`ladle_broth_droplet_${di}`, dropGeo, matGem, false);
      drop.position.set(dx, brothY + 0.002 * S, L.bowlZ + dz);
      drop.scale.set(ds, 0.45 * ds, ds);
      animGroup.add(drop);
    }
    dropGeo.dispose();
  }

  // 5. Optional skinned woven hanging cord & wooden toggle bead (structure knob 2)
  if (L.hasHangingCord) {
    const cordOrigin = [pommelTip[0], pommelTip[1] - 0.040 * S, pommelTip[2] - 0.016 * S];
    const cordPivot = markNamedPart(makeBonePivot('cord_pivot', animGroup, cordOrigin, {
      role: 'cloth_chain',
      kind: 'skinned_bone',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const cordRig = makeSkinnedTube('ladle_hanging_cord', [
      [0, 0.004 * S, 0],
      [0.004 * S, -0.036 * S, -0.004 * S],
      [0.006 * S, -0.072 * S, -0.006 * S],
      [0.004 * S, -0.104 * S, -0.005 * S]
    ], [0.0042 * S, 0.0046 * S, 0.0044 * S, 0.0038 * S], matWrap, {
      boneCount: 3, bonePrefix: 'cord', parent: cordPivot, profile: 'round'
    });
    for (const b of cordRig.bones) {
      registerJoint(b, {
        role: 'cloth_chain',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-35, 35], z: [-35, 35] }
      });
    }

    const beadGeo = makeLatheProfile([
      [0, -L.rBead],
      [L.rBead * 0.72, -L.rBead * 0.78],
      [L.rBead, 0],
      [L.rBead * 0.72, L.rBead * 0.78],
      [0, L.rBead]
    ], 12);
    const beadMesh = markNamedPart(makeMesh('ladle_cord_bead', beadGeo, matWoodDark));
    beadMesh.position.set(...cordRig.tipLocalPos);
    cordRig.tipBone.add(beadMesh);
    beadGeo.dispose();
  }

  // 6. Standard sockets & analytical physics collider
  addSocket('pickup_center', animGroup, [0, L.bowlH * 0.90, L.bowlZ - L.rBowl * 0.65], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('interior_socket', animGroup, [0, L.bowlH * 0.76, L.bowlZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_ladle_main',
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