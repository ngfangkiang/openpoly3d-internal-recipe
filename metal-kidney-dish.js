// Asset: metal_kidney_dish | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted stainless-steel surgical kidney dish (emesis basin) with rolled rim, stamped foot, and optional surgical instruments.
// Blueprint: Flared closed-loft kidney basin + stamped base + sterile drape + packed scalpel, forceps, gauze & glass vial.

export const meta = {
  id: 'metal_kidney_dish',
  name: 'Metal Kidney Dish',
  pack: 'loot_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'medical_tray', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['medical', 'hospital', 'surgical', 'kidney_dish', 'metal', 'tray', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip/pickup anchor for carrying or equipping the metal kidney dish',
    interior_socket: 'Concave inner basin floor for placing medical pickups, vials, or small surgical props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'surgical_steel',
      options: ['surgical_steel', 'titanium_slate', 'vintage_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dishDepth: {
      type: 'number',
      group: 'proportion',
      default: 0.068,
      min: 0.050,
      max: 0.095,
      step: 0.005
    },
    hasInstruments: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSterileDrape: {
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
      label: 'Surgical Steel Kidney Dish',
      values: { colorway: 'surgical_steel', accentColor: '', dishDepth: 0.068, hasInstruments: true, hasSterileDrape: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Empty Basin',
      values: { colorway: 'surgical_steel', accentColor: '', dishDepth: 0.052, hasInstruments: false, hasSterileDrape: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Deep Field Trauma Tray',
      values: { colorway: 'titanium_slate', accentColor: '', dishDepth: 0.092, hasInstruments: true, hasSterileDrape: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night ER Bio-Tray',
      values: { colorway: 'titanium_slate', accentColor: '#00E5FF', dishDepth: 0.072, hasInstruments: true, hasSterileDrape: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Vintage Brass Apothecary Dish',
      values: { colorway: 'vintage_brass', accentColor: '#FF9E2C', dishDepth: 0.080, hasInstruments: false, hasSterileDrape: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'surgical_scalpel_set',
    'medical_first_aid_kit',
    'clinical_antiseptic_bottle',
    'rolling_hospital_tray_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLoftSurface, makeTaperedTube,
    makeLatheProfile, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['surgical_steel', 'titanium_slate', 'vintage_brass'], 'surgical_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dishDepth = clamp(options.dishDepth, 0.050, 0.095, 0.068);
  const hasInstruments = options.hasInstruments !== undefined ? Boolean(options.hasInstruments) : true;
  const hasSterileDrape = options.hasSterileDrape !== undefined ? Boolean(options.hasSterileDrape) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, dishDepth, hasInstruments, hasSterileDrape, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: colorway === 'vintage_brass' ? 'rare' : 'uncommon'
  });

  const PALETTES = {
    surgical_steel: { steel: '#C2CDD8', rim: '#DCE5EE', inner: '#AEB9C6', rubber: '#323A44', drape: '#2E7D8A', accent: '#00E5FF', decalInk: '#24303C' },
    titanium_slate: { steel: '#6E7A88', rim: '#9AA8B8', inner: '#5A6572', rubber: '#252B33', drape: '#2B547E', accent: '#3FB950', decalInk: '#1A222B' },
    vintage_brass:  { steel: '#C89B4B', rim: '#E2BC6B', inner: '#AE8238', rubber: '#4A3628', drape: '#7A353B', accent: '#FF9E2C', decalInk: '#3A2814' }
  };
  const pal = PALETTES[colorway] || PALETTES.surgical_steel;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const drapeH = hasSterileDrape ? 0.010 * S : 0.0;
  const footH = 0.008 * S;
  const floorThick = 0.011 * S;
  const wallH = dishDepth * S;
  const halfW = 0.215 * S;
  const halfD = 0.118 * S;
  const indentDepth = 0.068 * S;
  const wallThick = 0.0075 * S;
  const wallFlare = 0.018 * S;
  const rRim = 0.0068 * S;
  const rSeam = 0.0045 * S;
  const rBand = 0.0036 * S;
  const rRivet = 0.0045 * S;
  const rVial = 0.019 * S;
  const vialLen = 0.076 * S;
  const dishBaseY = drapeH;
  const innerFloorY = dishBaseY + footH + floorThick;
  const rimTopY = dishBaseY + footH + floorThick * 0.5 + wallH;

  const L = strictLayout({
    S, drapeH, footH, floorThick, wallH, halfW, halfD, indentDepth,
    wallThick, wallFlare, rRim, rSeam, rBand, rRivet, rVial, vialLen,
    dishBaseY, innerFloorY, rimTopY
  });

  const matSteel = makeMat('mat_kidney_steel', 'primary_surface', {
    color: pal.steel,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92,
    clearcoat: 0.28,
    clearcoatRoughness: 0.22,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matRim = makeMat('mat_kidney_rim', 'metal_hardware', {
    color: pal.rim,
    roughness: 0.16,
    metalness: 0.58,
    hdrMetalness: 0.94,
    clearcoat: 0.35,
    clearcoatRoughness: 0.16
  });
  const matInner = makeMat('mat_kidney_inner', 'secondary_trim', {
    color: pal.inner,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microKind: 'metal'
  });
  const matRubber = makeMat('mat_kidney_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matDrape = makeMat('mat_sterile_drape', 'cloth_accent', {
    color: pal.drape,
    roughness: 0.84,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matGauze = makeMat('mat_sterile_gauze', 'cloth_accent', {
    color: '#F3F6F9',
    roughness: 0.90,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_vial_glass', 'glass_clear', {
    color: '#D8F3FF',
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.44,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matAccentGlow = makeMat('mat_clinical_accent', 'emissive_core', {
    color: accentHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.surgical_steel;
    const acc = rHex(applied.accentColor, p.accent);
    if (matByName.mat_kidney_steel) matByName.mat_kidney_steel.color.set(p.steel);
    if (matByName.mat_kidney_rim) matByName.mat_kidney_rim.color.set(p.rim);
    if (matByName.mat_kidney_inner) matByName.mat_kidney_inner.color.set(p.inner);
    if (matByName.mat_kidney_rubber) matByName.mat_kidney_rubber.color.set(p.rubber);
    if (matByName.mat_sterile_drape) matByName.mat_sterile_drape.color.set(p.drape);
    if (matByName.mat_clinical_accent) {
      matByName.mat_clinical_accent.color.set(acc);
      setDayEmissive(matByName.mat_clinical_accent, acc, 0.20);
      setNightEmissive(matByName.mat_clinical_accent, acc, 1.45);
    }
  });

  const evalKidneyXZ = (t, radialScale = 1.0, extraOut = 0.0) => {
    const c = Math.cos(t);
    const s = -Math.sin(t);
    const sPos = 0.5 * (1.0 + s);
    const sNeg = 0.5 * (1.0 - s);
    const notch = L.indentDepth * Math.exp(-c * c * 4.2) * sPos * sPos;
    const backBow = L.halfD * 0.14 * Math.exp(-c * c * 2.2) * sNeg * sNeg;
    const bx = L.halfW * c * radialScale;
    const bz = (L.halfD * s - notch - backBow) * radialScale;
    if (extraOut === 0.0) return [bx, bz];
    const dt = 0.01;
    const c2 = Math.cos(t + dt);
    const s2 = -Math.sin(t + dt);
    const sPos2 = 0.5 * (1.0 + s2);
    const sNeg2 = 0.5 * (1.0 - s2);
    const n2 = L.indentDepth * Math.exp(-c2 * c2 * 4.2) * sPos2 * sPos2;
    const b2 = L.halfD * 0.14 * Math.exp(-c2 * c2 * 2.2) * sNeg2 * sNeg2;
    const tx = L.halfW * c2 * radialScale - bx;
    const tz = (L.halfD * s2 - n2 - b2) * radialScale - bz;
    const len = Math.hypot(tx, tz) || 1.0;
    const nx = -tz / len;
    const nz = tx / len;
    return [bx + nx * extraOut, bz + nz * extraOut];
  };

  const buildKidneyProfile2D = (nPts, radialScale = 1.0, extraOut = 0.0) => {
    const pts = [];
    for (let i = 0; i < nPts; i++) {
      const t = (i / nPts) * Math.PI * 2;
      pts.push(evalKidneyXZ(t, radialScale, extraOut));
    }
    return pts;
  };

  const buildKidneyRing3D = (nPts, yVal, radialScale = 1.0, extraOut = 0.0) => {
    const pts = [];
    for (let i = 0; i < nPts; i++) {
      const t = (i / nPts) * Math.PI * 2;
      const [x, z] = evalKidneyXZ(t, radialScale, extraOut);
      pts.push([x, yVal, z]);
    }
    return pts;
  };

  if (hasSterileDrape) {
    const drapeGeo = makeRoundedBox(L.halfW * 2.48, L.drapeH, L.halfD * 2.65, 0.005 * S, 2, 2.35);
    const drapeMesh = markNamedPart(makeMesh('sterile_drape_mat', drapeGeo, matDrape));
    drapeMesh.position.set(0, L.drapeH * 0.5, -0.008 * S);
    animGroup.add(drapeMesh);
    drapeGeo.dispose();

    const foldGeo = makeRoundedBox(L.halfW * 2.34, 0.004 * S, 0.022 * S, 0.002 * S, 1, 2.4);
    for (const [fi, fz] of [[1, -L.halfD * 1.18], [2, L.halfD * 1.04]]) {
      const fold = makeMesh(`sterile_drape_hem_${fi}`, foldGeo, matDrape);
      fold.position.set(0, L.drapeH + 0.001 * S, fz);
      animGroup.add(fold);
    }
    foldGeo.dispose();
  }

  const footProfile = buildKidneyProfile2D(32, 0.87, 0);
  const footGeo = makeLoftSurface(
    [[0, L.dishBaseY, 0], [0, L.dishBaseY + L.footH + 0.003 * S, 0]],
    [
      { t: 0, profile: footProfile, scale: 0.96 },
      { t: 1, profile: footProfile, scale: 1.02 }
    ],
    { tubularSeg: 2, radialSeg: 32, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: false }
  );
  animGroup.add(markNamedPart(makeMesh('kidney_base_foot', footGeo, matInner)));
  footGeo.dispose();

  const padGeo = makeRoundedBox(0.056 * S, 0.005 * S, 0.036 * S, 0.003 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const pad = makeMesh(`kidney_foot_pad_${sgn > 0 ? 'l' : 'r'}`, padGeo, matRubber);
    pad.position.set(sgn * L.halfW * 0.56, L.dishBaseY + 0.0025 * S, -0.012 * S);
    animGroup.add(pad);
  }
  padGeo.dispose();

  const floorProfile = buildKidneyProfile2D(36, 0.985, 0);
  const floorGeo = makeLoftSurface(
    [[0, L.dishBaseY + L.footH - 0.002 * S, 0], [0, L.innerFloorY, 0]],
    [
      { t: 0, profile: floorProfile, scale: 0.97 },
      { t: 1, profile: floorProfile, scale: 1.01 }
    ],
    { tubularSeg: 2, radialSeg: 36, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: false }
  );
  const floorMesh = markNamedPart(makeMesh('kidney_basin_floor', floorGeo, matInner));
  animGroup.add(floorMesh);
  floorGeo.dispose();

  const wallRingPath = buildKidneyRing3D(40, L.dishBaseY + L.footH + L.floorThick * 0.45, 0.985, 0);
  const wallSection = [
    [0, -L.wallThick * 0.95],
    [0, L.wallThick * 0.25],
    [L.wallH * 0.35, L.wallFlare * 0.32 + L.wallThick * 0.25],
    [L.wallH * 0.72, L.wallFlare * 0.72 + L.wallThick * 0.25],
    [L.wallH, L.wallFlare + L.wallThick * 0.25],
    [L.wallH, L.wallFlare - L.wallThick * 0.75],
    [L.wallH * 0.70, L.wallFlare * 0.70 - L.wallThick * 0.75],
    [L.wallH * 0.32, L.wallFlare * 0.30 - L.wallThick * 0.75]
  ];
  const wallGeo = makeLoftSurface(
    wallRingPath,
    [{ t: 0, profile: wallSection }, { t: 1, profile: wallSection }],
    { tubularSeg: 44, radialSeg: 8, closed: true, normalHint: [0, 1, 0], smoothCapNormals: false }
  );
  const wallMesh = markNamedPart(makeMesh('kidney_basin_wall', wallGeo, matSteel));
  animGroup.add(wallMesh);
  wallGeo.dispose();

  const rimPts = buildKidneyRing3D(44, L.rimTopY + L.rRim * 0.25, 0.985, L.wallFlare + L.rRim * 0.15);
  const rimGeo = bakeConvexEdgeHighlight(makeTaperedTube(rimPts, L.rRim, 44, 8, { closed: true }));
  animGroup.add(markNamedPart(makeMesh('kidney_rolled_rim', rimGeo, matRim)));
  rimGeo.dispose();

  const seamPts = buildKidneyRing3D(36, L.innerFloorY + L.rSeam * 0.35, 0.985, -L.wallThick * 0.82);
  const seamGeo = makeTaperedTube(seamPts, L.rSeam, 36, 6, { closed: true });
  animGroup.add(makeMesh('kidney_inner_seam', seamGeo, matInner));
  seamGeo.dispose();

  const bandPts = buildKidneyRing3D(40, L.dishBaseY + L.footH + L.wallH * 0.56, 0.985, L.wallFlare * 0.56 + L.wallThick * 0.38);
  const bandGeo = bakeConvexEdgeHighlight(makeTaperedTube(bandPts, L.rBand, 40, 6, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] }));
  animGroup.add(makeMesh('kidney_outer_band', bandGeo, matRim));
  bandGeo.dispose();

  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.011 * S, 0.056 * S, 0.004 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const [ex, ez] = evalKidneyXZ(sgn > 0 ? 0 : Math.PI, 0.985, L.wallFlare + 0.008 * S);
    const tab = markNamedPart(makeMesh(`kidney_lobe_tab_${tag}`, tabGeo, matRim));
    tab.position.set(ex, L.rimTopY - 0.004 * S, ez);
    animGroup.add(tab);

    for (const [ri, rzOff] of [[1, -0.016 * S], [2, 0.016 * S]]) {
      const riv = makeMesh(`kidney_tab_rivet_${tag}_${ri}`, rivetGeo, matSteel);
      riv.position.set(ex + sgn * 0.003 * S, L.rimTopY + 0.002 * S, ez + rzOff);
      animGroup.add(riv);
    }
  }
  tabGeo.dispose();
  rivetGeo.dispose();

  const [bx, bz] = evalKidneyXZ(Math.PI * 0.5, 0.985, L.wallFlare + 0.006 * S);
  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const clipMesh = markNamedPart(makeMesh('kidney_sterile_clip', clipGeo, matRubber));
  clipMesh.position.set(bx, L.rimTopY - 0.008 * S, bz);
  animGroup.add(clipMesh);
  clipGeo.dispose();

  const dotGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  const dotMesh = makeMesh('kidney_sterile_indicator', dotGeo, matAccentGlow, false);
  dotMesh.position.set(bx, L.rimTopY - 0.005 * S, bz - 0.006 * S);
  animGroup.add(dotMesh);
  dotGeo.dispose();

  const matFloorStamp = makeCanvasDecal('mat_kidney_stamp_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(42, 54, 68, 0.55)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = 'rgba(42, 54, 68, 0.72)';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('316L SURGICAL', w * 0.5, h * 0.38, w - 32);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('700 mL · AUTOCLAVE', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.35 });
  mountSurfaceDecal('kidney_spec_decal', floorMesh, matFloorStamp, [0.125 * S, 0.052 * S], {
    face: '+y',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  if (hasInstruments) {
    const gauzeGeo = makeRoundedBox(0.072 * S, 0.011 * S, 0.068 * S, 0.0045 * S, 2, 2.2);
    for (let gi = 0; gi < 2; gi++) {
      const gMesh = markNamedPart(makeMesh(`sterile_gauze_pad_${gi + 1}`, gauzeGeo, matGauze));
      const jitter = (rand() - 0.5) * 0.06;
      gMesh.position.set(-0.105 * S + gi * 0.005 * S, L.innerFloorY + 0.005 * S + gi * 0.010 * S, -0.012 * S - gi * 0.004 * S);
      gMesh.rotation.y = 0.14 - gi * 0.22 + jitter;
      animGroup.add(gMesh);
    }
    gauzeGeo.dispose();

    const scalpelGroup = new THREE.Group();
    scalpelGroup.position.set(0.010 * S, L.innerFloorY + 0.005 * S, -0.054 * S);
    scalpelGroup.rotation.y = -0.07;

    const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112 * S, 0.007 * S, 0.013 * S, 0.0028 * S, 1, 2.6));
    const handleMesh = markNamedPart(makeMesh('scalpel_handle', handleGeo, matRim));
    handleMesh.position.set(-0.022 * S, 0, 0);
    scalpelGroup.add(handleMesh);
    handleGeo.dispose();

    const collarGeo = makeRoundedBox(0.024 * S, 0.0085 * S, 0.0145 * S, 0.0025 * S, 1, 2.6);
    const collarMesh = makeMesh('scalpel_grip_collar', collarGeo, matRubber);
    collarMesh.position.set(0.016 * S, 0, 0);
    scalpelGroup.add(collarMesh);
    collarGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, -0.005 * S], [0.044 * S, -0.004 * S], [0.056 * S, 0.003 * S], [0.028 * S, 0.006 * S], [0, 0.005 * S]],
      0.0032 * S, 0.001 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const bladeMesh = markNamedPart(makeMesh('scalpel_blade', bladeGeo, matRim));
    bladeMesh.position.set(0.032 * S, 0, 0);
    scalpelGroup.add(bladeMesh);
    bladeGeo.dispose();
    animGroup.add(scalpelGroup);

    const forcepsA = makeTaperedTube(
      [[-0.078 * S, L.innerFloorY + 0.0045 * S, -0.082 * S], [-0.010 * S, L.innerFloorY + 0.0055 * S, -0.088 * S], [0.068 * S, L.innerFloorY + 0.0045 * S, -0.079 * S]],
      [0.0036 * S, 0.0042 * S, 0.0020 * S],
      14, 6, { profile: 'strap', normalHint: [0, 1, 0] }
    );
    const forcepsB = makeTaperedTube(
      [[-0.078 * S, L.innerFloorY + 0.0045 * S, -0.082 * S], [-0.010 * S, L.innerFloorY + 0.0055 * S, -0.076 * S], [0.068 * S, L.innerFloorY + 0.0045 * S, -0.073 * S]],
      [0.0036 * S, 0.0042 * S, 0.0020 * S],
      14, 6, { profile: 'strap', normalHint: [0, 1, 0] }
    );
    animGroup.add(markNamedPart(makeMesh('surgical_forceps_arm_a', forcepsA, matRim)));
    animGroup.add(makeMesh('surgical_forceps_arm_b', forcepsB, matRim));
    forcepsA.dispose();
    forcepsB.dispose();

    const vialGroup = new THREE.Group();
    vialGroup.position.set(0.112 * S, L.innerFloorY + L.rVial - 0.001 * S, 0.004 * S);
    vialGroup.rotation.set(0, 0.28, -Math.PI * 0.5);

    const vGlassGeo = makeLatheProfile([
      [0, -L.vialLen * 0.5], [L.rVial * 0.85, -L.vialLen * 0.5], [L.rVial, -L.vialLen * 0.42],
      [L.rVial, L.vialLen * 0.24], [L.rVial * 0.62, L.vialLen * 0.36], [L.rVial * 0.62, L.vialLen * 0.5], [0, L.vialLen * 0.5]
    ], 14);
    vialGroup.add(markNamedPart(makeMesh('antiseptic_vial_glass', vGlassGeo, matGlass, false)));
    vGlassGeo.dispose();

    const vLiqGeo = makeLatheProfile([
      [0, -L.vialLen * 0.44], [L.rVial * 0.82, -L.vialLen * 0.44],
      [L.rVial * 0.82, L.vialLen * 0.14], [0, L.vialLen * 0.14]
    ], 12);
    vialGroup.add(markNamedPart(makeMesh('antiseptic_vial_liquid', vLiqGeo, matAccentGlow, false)));
    vLiqGeo.dispose();

    const vCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.vialLen * 0.35], [L.rVial * 0.72, L.vialLen * 0.35],
      [L.rVial * 0.72, L.vialLen * 0.54], [0, L.vialLen * 0.54]
    ], 12));
    vialGroup.add(makeMesh('antiseptic_vial_cap', vCapGeo, matRubber));
    vCapGeo.dispose();

    const vCollarGeo = makeLatheProfile([
      [L.rVial * 0.64, L.vialLen * 0.31], [L.rVial * 0.78, L.vialLen * 0.31],
      [L.rVial * 0.78, L.vialLen * 0.37], [L.rVial * 0.64, L.vialLen * 0.37]
    ], 12);
    vialGroup.add(makeMesh('antiseptic_vial_collar', vCollarGeo, matRim));
    vCollarGeo.dispose();

    animGroup.add(vialGroup);
  }

  addSocket('pickup_center', animGroup, [0, L.innerFloorY + L.wallH * 0.35, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('interior_socket', animGroup, [0, L.innerFloorY + 0.004 * S, -0.015 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_kidney_dish_main',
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