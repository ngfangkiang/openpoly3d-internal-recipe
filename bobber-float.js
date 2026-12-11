// Asset: bobber_float | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: static_diorama | Style: vinyl_chibi
// Features: Weighted brass keel, cork-vinyl bobber body, glowing bite-beacon tip, optional bite bells & water ripples

export const meta = {
  id: 'bobber_float',
  name: 'Cozy Fishing Bobber Float',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_indicator', 'floating_prop', 'customizable_colorway'],
  sceneTags: ['fishing', 'bobber', 'float', 'cozy', 'tackle', 'water', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex of the bite-indicator beacon for status icons or glow VFX',
    slot_1: 'Upper brass line-guide eyelet for fishing line or trail VFX attachment',
    slot_2: 'Lower weighted keel swivel ring for submerged hook or sinker rigging'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_red_cream',
      options: ['classic_red_cream', 'cork_emerald', 'midnight_lantern']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    antennaHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.20,
      max: 0.52,
      step: 0.04
    },
    hasRippleBase: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBiteBell: {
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
      label: 'Classic Red & Cream Bobber',
      values: { colorway: 'classic_red_cream', accentColor: '', antennaHeight: 0.34, hasRippleBase: true, hasBiteBell: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cork Float',
      values: { colorway: 'cork_emerald', accentColor: '', antennaHeight: 0.20, hasRippleBase: false, hasBiteBell: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Trophy Bobber',
      values: { colorway: 'classic_red_cream', accentColor: '#FF9E2C', antennaHeight: 0.52, hasRippleBase: true, hasBiteBell: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night-Fishing Glow Float',
      values: { colorway: 'midnight_lantern', accentColor: '#00E5FF', antennaHeight: 0.40, hasRippleBase: true, hasBiteBell: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Bell Waggler',
      values: { colorway: 'cork_emerald', accentColor: '#FF3B6B', antennaHeight: 0.44, hasRippleBase: false, hasBiteBell: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'bamboo_fishing_rod',
    'wooden_tackle_box',
    'wicker_fish_creel',
    'dockside_bait_bucket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_red_cream', 'cork_emerald', 'midnight_lantern'], 'classic_red_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const antennaHeight = clamp(options.antennaHeight, 0.20, 0.52, 0.34);
  const hasRippleBase = options.hasRippleBase !== undefined ? Boolean(options.hasRippleBase) : true;
  const hasBiteBell = options.hasBiteBell !== undefined ? Boolean(options.hasBiteBell) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, antennaHeight, hasRippleBase, hasBiteBell, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    classic_red_cream: {
      upper: '#D93B48',
      belly: '#F6E7CE',
      band: '#D4A24C',
      stem: '#B5844E',
      stripe: '#FFF6E5',
      brass: '#D8A64A',
      iron: '#3E4652',
      glow: '#FF9E2C',
      water: '#6ACAE8',
      foam: '#EAF8FF'
    },
    cork_emerald: {
      upper: '#2F8A5B',
      belly: '#C79B68',
      band: '#E2B659',
      stem: '#8F6238',
      stripe: '#F8D46B',
      brass: '#D4A24C',
      iron: '#3B424D',
      glow: '#FF6B4A',
      water: '#5BBBD4',
      foam: '#E6F7FA'
    },
    midnight_lantern: {
      upper: '#2C4D8C',
      belly: '#D9E4F0',
      band: '#B8C4D0',
      stem: '#4D5C70',
      stripe: '#7CD4FF',
      brass: '#CFA052',
      iron: '#2E3440',
      glow: '#00E5FF',
      water: '#3D88B8',
      foam: '#CFEFFF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_red_cream;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBody = 0.145 * S;
  const keelFootH = 0.022 * S;
  const keelH = 0.135 * S;
  const bodyCenterY = keelH + rBody * 0.86;
  const domeTopY = bodyCenterY + rBody * 1.03;
  const collarTopY = domeTopY + 0.036 * S;
  const antennaH = antennaHeight * S;
  const stemBaseY = domeTopY + 0.014 * S;
  const stemTopY = stemBaseY + antennaH;
  const rStemBase = 0.022 * S;
  const rStemTip = 0.013 * S;
  const rKeel = 0.044 * S;
  const glowCenterY = stemTopY + 0.038 * S;
  const L = strictLayout({
    S, rBody, keelFootH, keelH, bodyCenterY, domeTopY, collarTopY,
    antennaH, stemBaseY, stemTopY, rStemBase, rStemTip, rKeel, glowCenterY
  });

  const matUpper = makeMat('mat_bobber_upper', 'primary_surface', {
    color: pal.upper,
    roughness: 0.36,
    metalness: 0.05,
    clearcoat: 0.45,
    clearcoatRoughness: 0.18,
    weathering: roleProfile.weatheringPreset
  });
  const matBelly = makeMat('mat_bobber_belly', 'wood_natural', {
    color: pal.belly,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork',
    normalScale: 0.55,
    weathering: roleProfile.weatheringPreset
  });
  const matStem = makeMat('mat_bobber_stem', 'wood_natural', {
    color: pal.stem,
    roughness: 0.66,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    normalScale: 0.45
  });
  const matStripe = makeMat('mat_bobber_stripe', 'secondary_trim', {
    color: pal.stripe,
    roughness: 0.42,
    metalness: 0.04
  });
  const matBrass = makeMat('mat_bobber_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_bobber_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.85
  });
  const matGlow = makeMat('mat_bobber_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matWater = makeMat('mat_water_ripple', 'glass_clear', {
    color: pal.water,
    roughness: 0.10,
    metalness: 0.10,
    transparent: true,
    opacity: 0.72,
    depthWrite: false
  });
  const matFoam = makeMat('mat_water_foam', 'secondary_trim', {
    color: pal.foam,
    roughness: 0.50,
    metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_red_cream;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bobber_upper) matByName.mat_bobber_upper.color.set(p.upper);
    if (matByName.mat_bobber_belly) matByName.mat_bobber_belly.color.set(p.belly);
    if (matByName.mat_bobber_stem) matByName.mat_bobber_stem.color.set(p.stem);
    if (matByName.mat_bobber_stripe) matByName.mat_bobber_stripe.color.set(p.stripe);
    if (matByName.mat_bobber_brass) matByName.mat_bobber_brass.color.set(p.brass);
    if (matByName.mat_bobber_iron) matByName.mat_bobber_iron.color.set(p.iron);
    if (matByName.mat_water_ripple) matByName.mat_water_ripple.color.set(p.water);
    if (matByName.mat_water_foam) matByName.mat_water_foam.color.set(p.foam);
    if (matByName.mat_bobber_glow) {
      matByName.mat_bobber_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bobber_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_bobber_glow, gHex, 1.45);
    }
  });

  const segLathe = lodSeg(24, 14);
  const segSmall = lodSeg(16, 10);

  const bobberPivot = markNamedPart(mountPivotAtLocal('bobber_pivot', animGroup, [0, L.keelH, 0], {
    role: 'float_bob',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 18], z: [-18, 18] },
    idleMotion: { bobAmpMeters: 0.025 * S, bobHz: 0.85, swayAmpDeg: 4.5, swayHz: 0.65 }
  }));

  const localY = (worldY) => worldY - L.keelH;

  // Lower weighted keel foot, ballast ring & tapered ferrule
  const footGeo = makeLatheProfile([
    [0, localY(0)],
    [L.rKeel * 0.92, localY(0)],
    [L.rKeel * 1.02, localY(L.keelFootH * 0.45)],
    [L.rKeel * 0.86, localY(L.keelFootH)],
    [0, localY(L.keelFootH)]
  ], segSmall, null, 40);
  const footMesh = markNamedPart(makeMesh('bobber_keel_foot', footGeo, matBrass));
  bobberPivot.add(footMesh);
  footGeo.dispose();

  const keelGeo = makeLatheProfile([
    [0, localY(L.keelFootH * 0.65)],
    [L.rKeel * 0.68, localY(L.keelFootH * 0.65)],
    [L.rKeel * 0.88, localY(L.keelH * 0.48)],
    [L.rKeel * 1.24, localY(L.keelH * 0.96)],
    [L.rKeel * 1.15, localY(L.keelH + 0.025 * S)],
    [0, localY(L.keelH + 0.025 * S)]
  ], segSmall, null, 38);
  const keelMesh = markNamedPart(makeMesh('bobber_keel_ferrule', keelGeo, matIron));
  bobberPivot.add(keelMesh);
  keelGeo.dispose();

  const ballastGeo = makeLatheProfile([
    [0, localY(L.keelH * 0.30)],
    [L.rKeel * 0.96, localY(L.keelH * 0.30)],
    [L.rKeel * 1.08, localY(L.keelH * 0.46)],
    [L.rKeel * 0.96, localY(L.keelH * 0.62)],
    [0, localY(L.keelH * 0.62)]
  ], segSmall, null, 38);
  const ballastMesh = makeMesh('bobber_keel_weight_ring', ballastGeo, matBrass);
  bobberPivot.add(ballastMesh);
  ballastGeo.dispose();

  const swivelRingGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, segSmall);
  const swivelRing = makeMesh('bobber_bottom_swivel_ring', swivelRingGeo, matBrass);
  swivelRing.position.set(0, localY(L.keelH * 0.46), L.rKeel * 1.02 + 0.010 * S);
  swivelRing.rotation.y = Math.PI * 0.5;
  bobberPivot.add(swivelRing);
  swivelRingGeo.dispose();

  const clipWirePts = [
    [0, localY(L.keelH * 0.92), -L.rKeel * 0.82],
    [0, localY(L.keelH * 0.68), -L.rKeel * 1.38],
    [0, localY(L.keelH * 0.34), -L.rKeel * 1.34],
    [0, localY(L.keelH * 0.16), -L.rKeel * 0.72]
  ];
  const clipWireGeo = makeTaperedTube(clipWirePts, 0.006 * S, lodSeg(12, 8), 8, { capEnds: true });
  const clipWireMesh = makeMesh('bobber_line_clip_hook', clipWireGeo, matBrass);
  bobberPivot.add(clipWireMesh);
  clipWireGeo.dispose();

  // Lower belly (cork/cream hemisphere)
  const bellyPts = [[0, localY(L.bodyCenterY - L.rBody * 0.96)]];
  const halfSteps = 8;
  for (let i = 1; i <= halfSteps; i++) {
    const t = i / halfSteps;
    const ang = -Math.PI * 0.5 + t * Math.PI * 0.5;
    const r = Math.cos(ang) * L.rBody * (0.94 + 0.06 * Math.sin(t * Math.PI));
    const y = L.bodyCenterY + Math.sin(ang) * L.rBody * 0.96;
    bellyPts.push([Math.max(0.002 * S, r), localY(y)]);
  }
  bellyPts.push([0, localY(L.bodyCenterY)]);
  const bellyGeo = makeLatheProfile(bellyPts, segLathe, null, 55);
  const bellyMesh = markNamedPart(makeMesh('bobber_lower_belly', bellyGeo, matBelly));
  bobberPivot.add(bellyMesh);
  bellyGeo.dispose();

  // Upper dome (glossy lacquered vinyl hemisphere)
  const domePts = [[0, localY(L.bodyCenterY)]];
  for (let i = 0; i <= halfSteps; i++) {
    const t = i / halfSteps;
    const ang = t * Math.PI * 0.5;
    const r = Math.cos(ang) * L.rBody * (1.0 + 0.03 * Math.sin(t * Math.PI));
    const y = L.bodyCenterY + Math.sin(ang) * L.rBody * 1.03;
    domePts.push([Math.max(i === halfSteps ? 0 : 0.002 * S, r), localY(y)]);
  }
  const domeGeo = makeLatheProfile(domePts, segLathe, null, 55);
  const domeMesh = markNamedPart(makeMesh('bobber_upper_dome', domeGeo, matUpper));
  bobberPivot.add(domeMesh);
  domeGeo.dispose();

  // Equator brass collar & 6 chunky vinyl rivets
  const eqH = 0.017 * S;
  const eqR = L.rBody + 0.010 * S;
  const eqGeo = makeLatheProfile([
    [0, localY(L.bodyCenterY - eqH)],
    [eqR - 0.005 * S, localY(L.bodyCenterY - eqH)],
    [eqR, localY(L.bodyCenterY - eqH * 0.45)],
    [eqR, localY(L.bodyCenterY + eqH * 0.45)],
    [eqR - 0.005 * S, localY(L.bodyCenterY + eqH)],
    [0, localY(L.bodyCenterY + eqH)]
  ], segLathe, null, 36);
  const eqMesh = markNamedPart(makeMesh('bobber_equator_band', eqGeo, matBrass));
  bobberPivot.add(eqMesh);
  eqGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0105 * S, 8, 6);
  for (let ri = 0; ri < 6; ri++) {
    const ang = (ri / 6) * Math.PI * 2 + Math.PI / 6;
    const rivet = makeMesh(`bobber_equator_rivet_${ri + 1}`, rivetGeo, matBrass);
    rivet.position.set(
      Math.cos(ang) * (eqR + 0.0015 * S),
      localY(L.bodyCenterY),
      Math.sin(ang) * (eqR + 0.0015 * S)
    );
    bobberPivot.add(rivet);
  }
  rivetGeo.dispose();

  // Front guild anchor emblem decal & rear buoyancy rating seal decal
  const matFrontDecal = makeCanvasDecal('mat_bobber_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#2A4A72';
    ctx2d.lineWidth = 12;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.26);
    ctx2d.lineTo(w * 0.5, h * 0.72);
    ctx2d.moveTo(w * 0.36, h * 0.38);
    ctx2d.lineTo(w * 0.64, h * 0.38);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.56, w * 0.20, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.24, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.12 });

  mountSurfaceDecal('bobber_crest_decal', domeMesh, matFrontDecal, [L.rBody * 0.68, L.rBody * 0.68], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: bobberPivot
  });

  const matBackDecal = makeCanvasDecal('mat_bobber_back_seal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3542';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('2.5g', w * 0.5, h * 0.48, w * 0.64);
    ctx2d.strokeStyle = '#6ACAE8';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.28, h * 0.70);
    ctx2d.quadraticCurveTo(w * 0.39, h * 0.62, w * 0.50, h * 0.70);
    ctx2d.quadraticCurveTo(w * 0.61, h * 0.78, w * 0.72, h * 0.70);
    ctx2d.stroke();
  }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.18 });

  mountSurfaceDecal('bobber_back_gauge_decal', domeMesh, matBackDecal, [L.rBody * 0.56, L.rBody * 0.56], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, -0.010 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: bobberPivot
  });

  // Top brass ferrule collar, spring plunger cap & upper line eyelet
  const topCollarGeo = makeLatheProfile([
    [0, localY(L.domeTopY - 0.018 * S)],
    [0.056 * S, localY(L.domeTopY - 0.018 * S)],
    [0.058 * S, localY(L.domeTopY + 0.006 * S)],
    [0.044 * S, localY(L.collarTopY)],
    [0, localY(L.collarTopY)]
  ], segSmall, null, 36);
  const topCollarMesh = markNamedPart(makeMesh('bobber_top_collar', topCollarGeo, matBrass));
  bobberPivot.add(topCollarMesh);
  topCollarGeo.dispose();

  const plungerGeo = makeLatheProfile([
    [0, localY(L.collarTopY - 0.006 * S)],
    [0.036 * S, localY(L.collarTopY - 0.006 * S)],
    [0.038 * S, localY(L.collarTopY + 0.016 * S)],
    [0.030 * S, localY(L.collarTopY + 0.024 * S)],
    [0, localY(L.collarTopY + 0.024 * S)]
  ], segSmall, null, 34);
  const plungerMesh = makeMesh('bobber_spring_plunger', plungerGeo, matUpper);
  bobberPivot.add(plungerMesh);
  plungerGeo.dispose();

  const topEyeGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 8, segSmall);
  const topEyeMesh = makeMesh('bobber_top_line_eye', topEyeGeo, matBrass);
  topEyeMesh.position.set(-0.048 * S, localY(L.domeTopY + 0.014 * S), 0);
  bobberPivot.add(topEyeMesh);
  topEyeGeo.dispose();

  // Tapered antenna mast & high-vis stripe bands
  const stemGeo = makeLatheProfile([
    [0, localY(L.stemBaseY)],
    [L.rStemBase, localY(L.stemBaseY)],
    [L.rStemBase * 0.84, localY(L.stemBaseY + L.antennaH * 0.45)],
    [L.rStemTip, localY(L.stemTopY)],
    [0, localY(L.stemTopY)]
  ], segSmall, null, 45);
  const stemMesh = markNamedPart(makeMesh('bobber_antenna_stem', stemGeo, matStem));
  bobberPivot.add(stemMesh);
  stemGeo.dispose();

  const evalStemRadius = (frac) => L.rStemBase + (L.rStemTip - L.rStemBase) * frac;
  for (const [bIdx, bFrac] of [[1, 0.48], [2, 0.74]]) {
    const bandH = 0.034 * S;
    const yMid = L.stemBaseY + L.antennaH * bFrac;
    const rBand = evalStemRadius(bFrac) + 0.006 * S;
    const bandGeo = makeLatheProfile([
      [0, localY(yMid - bandH * 0.5)],
      [rBand - 0.002 * S, localY(yMid - bandH * 0.5)],
      [rBand, localY(yMid)],
      [rBand - 0.002 * S, localY(yMid + bandH * 0.5)],
      [0, localY(yMid + bandH * 0.5)]
    ], segSmall, null, 36);
    const bandMesh = makeMesh(`bobber_stripe_band_${bIdx}`, bandGeo, bIdx === 1 ? matStripe : matUpper);
    bobberPivot.add(bandMesh);
    bandGeo.dispose();
  }

  // Glow beacon housing & core_pivot emissive tip
  const housingGeo = makeLatheProfile([
    [0, localY(L.stemTopY - 0.014 * S)],
    [L.rStemTip + 0.007 * S, localY(L.stemTopY - 0.014 * S)],
    [L.rStemTip + 0.017 * S, localY(L.stemTopY + 0.014 * S)],
    [L.rStemTip + 0.012 * S, localY(L.stemTopY + 0.022 * S)],
    [0, localY(L.stemTopY + 0.022 * S)]
  ], segSmall, null, 36);
  const housingMesh = markNamedPart(makeMesh('bobber_glow_tip_housing', housingGeo, matBrass));
  bobberPivot.add(housingMesh);
  housingGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', bobberPivot, [0, localY(L.glowCenterY), 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y' }
  }));

  const glowGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 1)));
  glowGeo.scale(0.86, 1.24, 0.86);
  const glowMesh = markNamedPart(makeMesh('bobber_glow_tip_core', glowGeo, matGlow, false));
  corePivot.add(glowMesh);
  glowGeo.dispose();

  // Optional Structure 1: Clip-on brass twin bite-alarm bells (asymmetric +X hero accent)
  if (hasBiteBell) {
    const clampFrac = 0.24;
    const clampY = L.stemBaseY + L.antennaH * clampFrac;
    const rClamp = evalStemRadius(clampFrac);
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      rClamp * 2.6 + 0.022 * S,
      0.032 * S,
      rClamp * 2.4 + 0.014 * S,
      0.006 * S, 1, 2.5
    ));
    const clampMesh = markNamedPart(makeMesh('bite_bell_clamp', clampGeo, matIron));
    clampMesh.position.set(0.010 * S, localY(clampY), 0);
    bobberPivot.add(clampMesh);
    clampGeo.dispose();

    const bellGeo = makeLatheProfile([
      [0, -0.018 * S],
      [0.024 * S, -0.018 * S],
      [0.021 * S, -0.002 * S],
      [0.016 * S, 0.014 * S],
      [0.007 * S, 0.022 * S],
      [0, 0.024 * S]
    ], segSmall, null, 38);
    const clapperGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

    for (const [bTag, zSign] of [['l', 1], ['r', -1]]) {
      const armPts = [
        [0.024 * S, localY(clampY), zSign * 0.008 * S],
        [0.052 * S, localY(clampY + 0.014 * S), zSign * 0.024 * S],
        [0.068 * S, localY(clampY + 0.004 * S), zSign * 0.034 * S]
      ];
      const armGeo = makeTaperedTube(armPts, 0.0045 * S, 8, 6, { capEnds: true });
      const armMesh = makeMesh(`bite_bell_arm_${bTag}`, armGeo, matBrass);
      bobberPivot.add(armMesh);
      armGeo.dispose();

      const bellMesh = makeMesh(`bite_bell_dome_${bTag}`, bellGeo, matBrass);
      bellMesh.position.set(0.068 * S, localY(clampY - 0.008 * S), zSign * 0.034 * S);
      bellMesh.rotation.set(zSign * 0.24, 0, -0.22);
      bobberPivot.add(bellMesh);

      const clapper = makeMesh(`bite_bell_clapper_${bTag}`, clapperGeo, matIron);
      clapper.position.set(0.072 * S, localY(clampY - 0.022 * S), zSign * 0.038 * S);
      bobberPivot.add(clapper);
    }
    bellGeo.dispose();
    clapperGeo.dispose();
  }

  // Optional Structure 2: Stylized translucent water-ripple splash base
  let rippleGroup = null;
  if (hasRippleBase) {
    rippleGroup = makeGroup('water_ripple_base');
    animGroup.add(rippleGroup);

    const rInnerOut = L.rBody * 1.12;
    const innerRippleGeo = makeLatheProfile([
      [0, 0.004 * S],
      [rInnerOut, 0.004 * S],
      [rInnerOut * 0.96, 0.026 * S],
      [rInnerOut * 0.78, 0.044 * S],
      [L.rKeel * 0.72, 0.036 * S],
      [0, 0.020 * S]
    ], segLathe, null, 52);
    const innerRippleMesh = markNamedPart(makeMesh('water_ripple_inner', innerRippleGeo, matWater, false));
    rippleGroup.add(innerRippleMesh);
    innerRippleGeo.dispose();

    const rOuterIn = L.rBody * 1.20;
    const rOuterMid = L.rBody * 1.44;
    const rOuterEdge = L.rBody * 1.66;
    const outerRippleGeo = makeLatheProfile([
      [0, 0],
      [rOuterEdge, 0],
      [rOuterEdge * 0.96, 0.018 * S],
      [rOuterMid, 0.028 * S],
      [rOuterIn, 0.012 * S],
      [0, 0.002 * S]
    ], segLathe, null, 52);
    const outerRippleMesh = makeMesh('water_ripple_outer', outerRippleGeo, matWater, false);
    rippleGroup.add(outerRippleMesh);
    outerRippleGeo.dispose();

    const foamPts = [];
    const foamCount = 16;
    const rFoam = L.rBody * 0.90;
    for (let fi = 0; fi < foamCount; fi++) {
      const ang = (fi / foamCount) * Math.PI * 2;
      const wave = 1.0 + 0.06 * Math.sin(ang * 3.0);
      foamPts.push([
        Math.cos(ang) * rFoam * wave,
        0.036 * S + 0.004 * S * Math.cos(ang * 3.0),
        Math.sin(ang) * rFoam * wave
      ]);
    }
    const foamGeo = makeTaperedTube(foamPts, 0.011 * S, lodSeg(24, 14), 8, { closed: true });
    const foamMesh = makeMesh('water_foam_ring', foamGeo, matFoam, false);
    rippleGroup.add(foamMesh);
    foamGeo.dispose();

    const dropGeo = makeSmoothBlob(0.016 * S, {
      wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.4, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.0, seed: 11
    });
    for (let di = 0; di < 3; di++) {
      const ang = di * ((Math.PI * 2) / 3) + 0.45 + (rand() - 0.5) * 0.25;
      const rDrop = rOuterMid + (rand() - 0.5) * 0.014 * S;
      const drop = makeMesh(`water_droplet_${di + 1}`, dropGeo, matFoam, false);
      drop.position.set(Math.cos(ang) * rDrop, 0.025 * S, Math.sin(ang) * rDrop);
      drop.rotation.y = ang;
      rippleGroup.add(drop);
    }
    dropGeo.dispose();
  }

  // Canonical sockets
  addSocket('top_stack', corePivot, [0, 0.042 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', bobberPivot, [-0.064 * S, localY(L.domeTopY + 0.014 * S), 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['vfx_trail', 'prop_small']
  });
  addSocket('slot_2', bobberPivot, [0, localY(L.keelH * 0.46), L.rKeel * 1.02 + 0.028 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  // Analytical colliders
  addAutoCollider(bobberPivot, {
    name: 'col_bobber_body',
    type: 'capsule',
    parentNode: bobberPivot,
    axis: 'y',
    layer: 'prop'
  });
  if (rippleGroup) {
    addAutoCollider(rippleGroup, {
      name: 'col_water_ripple',
      type: 'box',
      parentNode: animGroup,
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}