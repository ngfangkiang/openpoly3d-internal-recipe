// Asset: deep_sea_lure | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Bioluminescent abyssal crankbait lure with angler esca, treble hooks, optional willow spinner rig & bucktail skirt on an oak tackle cradle.
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center (auto-bottom)

export const meta = {
  id: 'deep_sea_lure',
  name: 'Deep Sea Lure',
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
  affordances: ['placeable_floor', 'collectible_pickup', 'fishing_tackle', 'customizable_colorway'],
  sceneTags: ['fishing', 'lure', 'deep_sea', 'bioluminescent', 'cozy', 'tackle', 'ocean', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top dorsal clearance anchor above the lure cradle',
    vfx_emitter: 'Bioluminescent angler esca bulb tip for underwater glow or bubble VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'abyssal_teal',
      options: ['abyssal_teal', 'midnight_angler', 'crimson_squid']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyLength: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.62,
      step: 0.02
    },
    hasSpinnerRig: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTailSkirt: {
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
      label: 'Abyssal Glow Lure',
      values: { colorway: 'abyssal_teal', accentColor: '', bodyLength: 0.48, hasSpinnerRig: true, hasTailSkirt: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Deep Jig',
      values: { colorway: 'midnight_angler', accentColor: '', bodyLength: 0.36, hasSpinnerRig: false, hasTailSkirt: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Trophy Leviathan Lure',
      values: { colorway: 'abyssal_teal', accentColor: '#FF9E2C', bodyLength: 0.62, hasSpinnerRig: true, hasTailSkirt: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Bioluminescent',
      values: { colorway: 'midnight_angler', accentColor: '#00E5FF', bodyLength: 0.50, hasSpinnerRig: true, hasTailSkirt: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Crimson Feather Crankbait',
      values: { colorway: 'crimson_squid', accentColor: '#FF3B6B', bodyLength: 0.44, hasSpinnerRig: false, hasTailSkirt: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_fishing_reel',
    'wooden_tackle_box',
    'deep_sea_glass_buoy',
    'cozy_dock_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, buildStylizedEye,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['abyssal_teal', 'midnight_angler', 'crimson_squid'], 'abyssal_teal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyLength = clamp(options.bodyLength, 0.36, 0.62, 0.48);
  const hasSpinnerRig = options.hasSpinnerRig !== undefined ? Boolean(options.hasSpinnerRig) : true;
  const hasTailSkirt = options.hasTailSkirt !== undefined ? Boolean(options.hasTailSkirt) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyLength, hasSpinnerRig, hasTailSkirt, nightMode, scale: S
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
    abyssal_teal:    { hull: '#1E5B70', fin: '#2E8A99', skirt: '#E86A58', oak: '#8E5E36', brass: '#D4A24C', steel: '#B8C4D0', glow: '#00E5FF', iris: '#FF9E2C' },
    midnight_angler: { hull: '#262952', fin: '#424E8F', skirt: '#5CD6C8', oak: '#6E4726', brass: '#CFA052', steel: '#A8B6C8', glow: '#38F2FF', iris: '#FFD166' },
    crimson_squid:   { hull: '#8C283B', fin: '#C94A5A', skirt: '#F2C14E', oak: '#9C6B3F', brass: '#E0AE54', steel: '#C2CCD6', glow: '#FF6B4A', iris: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.abyssal_teal;
  const glowHex = resolveHex(accentColor, pal.glow);

  const bodyL = bodyLength * S;
  const halfL = bodyL * 0.5;
  const plinthW = 0.22 * S;
  const plinthH = 0.044 * S;
  const plinthD = Math.max(0.28 * S, bodyL * 0.68);
  const rBodyX = 0.068 * S;
  const rBodyY = 0.088 * S;
  const bodyCenterY = plinthH + 0.148 * S;

  const L = strictLayout({
    S, bodyL, halfL, plinthW, plinthH, plinthD,
    rBodyX, rBodyY, bodyCenterY,
    rEye: 0.023 * S,
    rEsca: 0.022 * S,
    rWire: 0.0052 * S,
    hasSpinnerRig,
    hasTailSkirt
  });

  const matHull = makeMat('mat_lure_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.36, metalness: 0.08,
    microKind: 'scales', weathering: roleProfile.weatheringPreset
  });
  const matFin = makeMat('mat_lure_fin', 'secondary_trim', {
    color: pal.fin, roughness: 0.42, metalness: 0.06
  });
  const matSkirt = makeMat('mat_lure_skirt', 'cloth_accent', {
    color: pal.skirt, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matOak = makeMat('mat_lure_oak', 'wood_natural', {
    color: pal.oak, roughness: 0.78, metalness: 0.02, microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_lure_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_lure_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_lure_glass', 'glass_clear', {
    color: '#CBEFFF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_lure_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.abyssal_teal;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lure_hull) matByName.mat_lure_hull.color.set(p.hull);
    if (matByName.mat_lure_fin) matByName.mat_lure_fin.color.set(p.fin);
    if (matByName.mat_lure_skirt) matByName.mat_lure_skirt.color.set(p.skirt);
    if (matByName.mat_lure_oak) matByName.mat_lure_oak.color.set(p.oak);
    if (matByName.mat_lure_brass) matByName.mat_lure_brass.color.set(p.brass);
    if (matByName.mat_lure_steel) matByName.mat_lure_steel.color.set(p.steel);
    if (matByName.mat_lure_glow) {
      matByName.mat_lure_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lure_glow, gHex, 0.35);
      setNightEmissive(matByName.mat_lure_glow, gHex, 1.45);
    }
  });

  const HULL_STATIONS = [
    { t: 0.00, sx: 0.18, sy: 0.24 },
    { t: 0.16, sx: 0.42, sy: 0.48 },
    { t: 0.38, sx: 0.84, sy: 0.90 },
    { t: 0.62, sx: 1.00, sy: 1.00 },
    { t: 0.80, sx: 0.88, sy: 0.86 },
    { t: 0.93, sx: 0.54, sy: 0.56 },
    { t: 1.00, sx: 0.14, sy: 0.18 }
  ];

  const evalHull = (uRaw) => {
    const u = Math.max(0, Math.min(1, uRaw));
    let a = HULL_STATIONS[0], b = HULL_STATIONS[HULL_STATIONS.length - 1];
    for (let i = 0; i < HULL_STATIONS.length - 1; i++) {
      if (u >= HULL_STATIONS[i].t && u <= HULL_STATIONS[i + 1].t) {
        a = HULL_STATIONS[i];
        b = HULL_STATIONS[i + 1];
        break;
      }
    }
    const span = Math.max(1e-4, b.t - a.t);
    const f = (u - a.t) / span;
    const z = -L.halfL + u * L.bodyL;
    const y = L.bodyCenterY + Math.sin(u * Math.PI) * 0.014 * S;
    const rx = (a.sx + (b.sx - a.sx) * f) * L.rBodyX;
    const ry = (a.sy + (b.sy - a.sy) * f) * L.rBodyY;
    return { z, y, rx, ry };
  };

  // --- Oak Tackle Display Cradle ---
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.010 * S, 2, 2.35, 0.94);
  const plinthMesh = markNamedPart(makeMesh('lure_cradle_base', plinthGeo, matOak));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.022 * S, 0.012 * S, L.plinthD - 0.022 * S, 0.004 * S, 1, 2.8));
  const plateMesh = makeMesh('lure_cradle_plate', plateGeo, matBrass);
  plateMesh.position.set(0, L.plinthH + 0.004 * S, 0);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_lure_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5DFB0';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ABYSSAL 300M', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.24 });
  mountSurfaceDecal('lure_plinth_plaque', plinthMesh, matPlaqueDecal, [0.135 * S, 0.024 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  for (const [tag, uPost] of [['front', 0.72], ['rear', 0.28]]) {
    const h = evalHull(uPost);
    const yokeBotY = h.y - h.ry - 0.006 * S;
    makeStrutBetween(
      `lure_cradle_stem_${tag}`,
      [0, L.plinthH - 0.006 * S, h.z],
      [0, yokeBotY + 0.004 * S, h.z],
      [0.011 * S, 0.008 * S],
      matBrass,
      { embed: 0.008 * S, radialSeg: 10, parent: animGroup }
    );
    const yokeGeo = makeTaperedTube([
      [-h.rx * 0.80, h.y - h.ry * 0.52, h.z],
      [-h.rx * 0.44, yokeBotY + 0.006 * S, h.z],
      [0, yokeBotY, h.z],
      [h.rx * 0.44, yokeBotY + 0.006 * S, h.z],
      [h.rx * 0.80, h.y - h.ry * 0.52, h.z]
    ], 0.0075 * S, 10, 6, { profile: 'strap' });
    animGroup.add(makeMesh(`lure_cradle_yoke_${tag}`, yokeGeo, matBrass));
    yokeGeo.dispose();
  }

  // --- Primary Sculpted Crankbait Hull ---
  const hullPath = HULL_STATIONS.map((st) => {
    const p = evalHull(st.t);
    return [0, p.y, p.z];
  });
  const hullStations = HULL_STATIONS.map((st) => ({
    t: st.t,
    profile: 'circle',
    scaleX: st.sx * L.rBodyX,
    scaleY: st.sy * L.rBodyY
  }));
  const hullGeo = makeLoftSurface(hullPath, hullStations, {
    tubularSeg: 24,
    radialSeg: 18,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothCapNormals: true
  });
  const hullMesh = markNamedPart(makeMesh('lure_body_hull', hullGeo, matHull));
  animGroup.add(hullMesh);
  hullGeo.dispose();

  // --- Brass Gill Collar & Domed Rivets ---
  const gillH = evalHull(0.68);
  const gillPts = [];
  for (let i = 0; i <= 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    gillPts.push([
      Math.cos(a) * (gillH.rx + 0.0045 * S),
      gillH.y + Math.sin(a) * (gillH.ry + 0.0045 * S),
      gillH.z - Math.abs(Math.cos(a)) * 0.012 * S
    ]);
  }
  const gillGeo = bakeConvexEdgeHighlight(makeTaperedTube(gillPts, 0.0075 * S, 20, 6, { closed: true, profile: 'd_trim' }));
  animGroup.add(markNamedPart(makeMesh('lure_gill_collar', gillGeo, matBrass)));
  gillGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const a = (i * 0.5 + 0.25) * Math.PI;
    const rv = makeMesh(`lure_gill_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(
      Math.cos(a) * (gillH.rx + 0.007 * S),
      gillH.y + Math.sin(a) * (gillH.ry + 0.007 * S),
      gillH.z - Math.abs(Math.cos(a)) * 0.012 * S
    );
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // --- Oversized Glossy Stylized Eyes & Brass Bezels ---
  const eyeH = evalHull(0.81);
  const bezelGeo = new THREE.TorusGeometry(L.rEye * 1.12, 0.0055 * S, 8, 16);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const ex = sx * (eyeH.rx * 0.84);
    const ey = eyeH.y + eyeH.ry * 0.20;
    const ez = eyeH.z;
    const yaw = sx * (Math.PI * 0.38);

    const bezel = makeMesh(`lure_eye_bezel_${sideTag}`, bezelGeo, matBrass);
    bezel.position.set(ex, ey, ez);
    bezel.rotation.y = yaw;
    animGroup.add(bezel);

    const eyeBuilt = buildStylizedEye(`lure_eye_${sideTag}`, {
      radius: L.rEye,
      irisColor: pal.iris,
      scleraColor: '#FFF6E5',
      pupilShape: 'round',
      highlightStyle: 'anime_dual',
      depthScale: 0.62,
      showLash: false,
      showEyelid: false
    });
    eyeBuilt.group.position.set(ex + sx * 0.003 * S, ey, ez + 0.002 * S);
    eyeBuilt.group.rotation.y = yaw;
    animGroup.add(markNamedPart(eyeBuilt.group));
  }
  bezelGeo.dispose();

  // --- Front Brass Tow Eye & Clear Diving Lip ---
  const noseH = evalHull(0.98);
  const noseRing = makeMesh('lure_nose_tow_ring', new THREE.TorusGeometry(0.015 * S, 0.0045 * S, 8, 14), matBrass);
  noseRing.position.set(0, noseH.y, L.halfL + 0.009 * S);
  noseRing.rotation.y = Math.PI * 0.5;
  animGroup.add(markNamedPart(noseRing));

  const lipH = evalHull(0.89);
  const lipGeo = makeBeveledExtrude([
    [-0.036 * S, 0],
    [-0.044 * S, 0.055 * S],
    [-0.022 * S, 0.098 * S],
    [0.022 * S, 0.098 * S],
    [0.044 * S, 0.055 * S],
    [0.036 * S, 0]
  ], 0.009 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 1 });
  const lipMesh = markNamedPart(makeMesh('lure_diving_lip', lipGeo, matGlass, false));
  lipMesh.position.set(0, lipH.y - lipH.ry * 0.35, lipH.z + 0.004 * S);
  lipMesh.rotation.x = 0.58;
  animGroup.add(lipMesh);
  lipGeo.dispose();

  // --- Sculpted Dorsal, Pectoral & Forked Tail Fins ---
  const dorsalH = evalHull(0.52);
  const dorsalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.075 * S, -0.012 * S],
    [-0.048 * S, 0.046 * S],
    [0.018 * S, 0.062 * S],
    [0.064 * S, 0.018 * S],
    [0.052 * S, -0.012 * S]
  ], 0.012 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 }));
  const dorsalMesh = markNamedPart(makeMesh('lure_dorsal_fin', dorsalGeo, matFin));
  dorsalMesh.position.set(0, dorsalH.y + dorsalH.ry * 0.86, dorsalH.z);
  animGroup.add(dorsalMesh);
  dorsalGeo.dispose();

  const pecH = evalHull(0.60);
  const pecGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, -0.012 * S],
    [0.052 * S, -0.024 * S],
    [0.068 * S, 0.006 * S],
    [0.024 * S, 0.022 * S],
    [0, 0.014 * S]
  ], 0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const fin = makeMesh(`lure_pectoral_fin_${sideTag}`, pecGeo, matFin);
    fin.position.set(sx * (pecH.rx * 0.84), pecH.y - pecH.ry * 0.22, pecH.z);
    fin.rotation.set(0.18, sx * -0.58, sx * -0.32);
    if (sx < 0) fin.rotation.y = Math.PI + 0.58;
    animGroup.add(fin);
  }
  pecGeo.dispose();

  const tailH = evalHull(0.03);
  const tailGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0.018 * S, -0.018 * S],
    [-0.072 * S, -0.072 * S],
    [-0.044 * S, 0],
    [-0.078 * S, 0.078 * S],
    [0.018 * S, 0.020 * S]
  ], 0.012 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1 }));
  const tailMesh = markNamedPart(makeMesh('lure_tail_fin', tailGeo, matFin));
  tailMesh.position.set(0, tailH.y, tailH.z);
  animGroup.add(tailMesh);
  tailGeo.dispose();

  // --- Bioluminescent Core Pivot (Belly Lantern + Angler Esca) ---
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bodyCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-15, 15] }
  }));

  const bellyH = evalHull(0.50);
  const bellyCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 1)));
  const bellyCore = markNamedPart(makeMesh('lure_belly_lantern_core', bellyCoreGeo, matGlow, false));
  bellyCore.position.set(0, bellyH.y - bellyH.ry * 0.72 - L.bodyCenterY, bellyH.z);
  bellyCore.scale.set(0.95, 0.68, 1.45);
  corePivot.add(bellyCore);
  bellyCoreGeo.dispose();

  const bellyDomeGeo = new THREE.SphereGeometry(0.030 * S, 14, 10);
  const bellyDome = makeMesh('lure_belly_lantern_dome', bellyDomeGeo, matGlass, false);
  bellyDome.position.set(0, bellyH.y - bellyH.ry * 0.72, bellyH.z);
  bellyDome.scale.set(1.0, 0.72, 1.52);
  animGroup.add(bellyDome);
  bellyDomeGeo.dispose();

  const browH = evalHull(0.78);
  const escaTipY = browH.y + browH.ry * 0.58;
  const escaTipZ = L.halfL + 0.105 * S;
  const escaStalkGeo = makeTaperedTube([
    [0, browH.y + browH.ry * 0.72, browH.z],
    [0, browH.y + browH.ry * 1.38, browH.z + 0.045 * S],
    [0, browH.y + browH.ry * 1.18, L.halfL + 0.068 * S],
    [0, escaTipY + L.rEsca * 0.65, escaTipZ]
  ], [0.0085 * S, 0.0065 * S, 0.0050 * S, 0.0042 * S], 16, 8);
  animGroup.add(markNamedPart(makeMesh('lure_esca_stalk', escaStalkGeo, matBrass)));
  escaStalkGeo.dispose();

  const escaBulbGeo = makeLatheProfile([
    [0, -L.rEsca * 1.15],
    [L.rEsca * 0.85, -L.rEsca * 0.55],
    [L.rEsca, 0.0],
    [L.rEsca * 0.65, L.rEsca * 0.82],
    [0, L.rEsca * 1.05]
  ], 14);
  const escaBulb = markNamedPart(makeMesh('lure_esca_bulb', escaBulbGeo, matGlow, false));
  escaBulb.position.set(0, escaTipY - L.bodyCenterY, escaTipZ);
  corePivot.add(escaBulb);
  escaBulbGeo.dispose();

  const escaGlassGeo = new THREE.SphereGeometry(L.rEsca * 1.28, 14, 10);
  const escaGlass = makeMesh('lure_esca_glass', escaGlassGeo, matGlass, false);
  escaGlass.position.set(0, escaTipY, escaTipZ);
  escaGlass.scale.set(1.0, 1.18, 1.0);
  animGroup.add(escaGlass);
  escaGlassGeo.dispose();

  const escaCageRing = makeMesh('lure_esca_cage_ring', new THREE.TorusGeometry(L.rEsca * 1.26, 0.0038 * S, 8, 14), matBrass);
  escaCageRing.position.set(0, escaTipY + L.rEsca * 0.52, escaTipZ);
  escaCageRing.rotation.x = Math.PI * 0.5;
  animGroup.add(escaCageRing);

  // --- Articulated Treble Hooks (Belly + Tail) ---
  const addTrebleHook = (prefix, anchorPos, hookScale) => {
    const hs = hookScale * S;
    const splitRing = makeMesh(`${prefix}_split_ring`, new THREE.TorusGeometry(0.011 * hs, 0.0035 * hs, 8, 12), matBrass);
    splitRing.position.set(anchorPos[0], anchorPos[1], anchorPos[2]);
    animGroup.add(splitRing);

    const shankTopY = anchorPos[1] - 0.008 * hs;
    const shankBotY = shankTopY - 0.030 * hs;
    makeStrutBetween(
      `${prefix}_shank`,
      [anchorPos[0], shankTopY + 0.004 * hs, anchorPos[2]],
      [anchorPos[0], shankBotY, anchorPos[2]],
      0.0040 * hs,
      matSteel,
      { embed: 0.004 * hs, radialSeg: 8, parent: animGroup }
    );

    for (let i = 0; i < 3; i++) {
      const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
      const c = Math.cos(ang), s = Math.sin(ang);
      const hookGeo = makeTaperedTube([
        [anchorPos[0], shankBotY + 0.004 * hs, anchorPos[2]],
        [anchorPos[0] + c * 0.012 * hs, shankBotY - 0.010 * hs, anchorPos[2] + s * 0.012 * hs],
        [anchorPos[0] + c * 0.022 * hs, shankBotY - 0.003 * hs, anchorPos[2] + s * 0.022 * hs],
        [anchorPos[0] + c * 0.019 * hs, shankBotY + 0.014 * hs, anchorPos[2] + s * 0.019 * hs]
      ], [0.0040 * hs, 0.0038 * hs, 0.0032 * hs, 0.0014 * hs], 10, 6);
      animGroup.add(makeMesh(`${prefix}_prong_${i + 1}`, hookGeo, matSteel));
      hookGeo.dispose();
    }
  };

  addTrebleHook('lure_belly_hook', [0, bellyH.y - bellyH.ry * 0.96, bellyH.z], 0.92);
  addTrebleHook('lure_tail_hook', [0, tailH.y - 0.012 * S, -L.halfL - 0.024 * S], 1.0);

  // --- Optional Willow Spinner Rig (Structure Knob 1) ---
  if (L.hasSpinnerRig) {
    const armGeo = makeTaperedTube([
      [0, noseH.y + 0.006 * S, L.halfL - 0.006 * S],
      [0, dorsalH.y + dorsalH.ry + 0.095 * S, L.halfL * 0.42],
      [0, dorsalH.y + dorsalH.ry + 0.118 * S, -L.halfL * 0.18],
      [0, dorsalH.y + dorsalH.ry + 0.092 * S, -L.halfL * 0.52]
    ], L.rWire, 18, 8);
    animGroup.add(markNamedPart(makeMesh('lure_spinner_arm', armGeo, matBrass)));
    armGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
    for (const [bi, bz, by, bMat] of [
      [1, L.halfL * 0.08, dorsalH.y + dorsalH.ry + 0.112 * S, matGlow],
      [2, -L.halfL * 0.14, dorsalH.y + dorsalH.ry + 0.117 * S, matBrass],
      [3, -L.halfL * 0.36, dorsalH.y + dorsalH.ry + 0.104 * S, matGlow]
    ]) {
      const bead = makeMesh(`lure_spinner_bead_${bi}`, beadGeo, bMat, false);
      bead.position.set(0, by, bz);
      animGroup.add(bead);
    }
    beadGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, 0],
      [-0.020 * S, -0.028 * S],
      [-0.016 * S, -0.068 * S],
      [0, -0.088 * S],
      [0.016 * S, -0.068 * S],
      [0.020 * S, -0.028 * S]
    ], 0.006 * S, 0.0022 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));

    for (const [bi, bz, by, rotY, rotZ] of [
      [1, -L.halfL * 0.18, dorsalH.y + dorsalH.ry + 0.114 * S, 0.35, 0.14],
      [2, -L.halfL * 0.52, dorsalH.y + dorsalH.ry + 0.090 * S, -0.42, -0.18]
    ]) {
      const blade = markNamedPart(makeMesh(`lure_spinner_blade_${bi}`, bladeGeo, matBrass));
      blade.position.set(0, by, bz);
      blade.rotation.set(0.18, rotY, rotZ);
      animGroup.add(blade);
    }
    bladeGeo.dispose();
  }

  // --- Optional Bucktail / Feather Tail Skirt (Structure Knob 2) ---
  if (L.hasTailSkirt) {
    const collarGeo = makeLatheProfile([
      [0.006 * S, -0.010 * S],
      [0.016 * S, -0.010 * S],
      [0.016 * S, 0.010 * S],
      [0.006 * S, 0.010 * S]
    ], 12);
    const skirtCollar = makeMesh('lure_skirt_collar', collarGeo, matBrass);
    skirtCollar.position.set(0, tailH.y - 0.006 * S, -L.halfL - 0.016 * S);
    skirtCollar.rotation.x = Math.PI * 0.5;
    animGroup.add(skirtCollar);
    collarGeo.dispose();

    const tuftConfigs = [
      [0.0, 0.038, -0.125],
      [0.036, 0.018, -0.118],
      [-0.036, 0.018, -0.118],
      [0.026, -0.028, -0.112],
      [-0.026, -0.028, -0.112]
    ];
    for (let i = 0; i < tuftConfigs.length; i++) {
      const [dx, dy, dz] = tuftConfigs[i];
      const jitter = (rand() - 0.5) * 0.008 * S;
      const tuftGeo = makeTaperedTube([
        [0, tailH.y - 0.006 * S, -L.halfL - 0.014 * S],
        [dx * 0.45 * S + jitter, tailH.y + dy * 0.48 * S, -L.halfL + dz * 0.48 * S],
        [dx * S + jitter, tailH.y + dy * S, -L.halfL + dz * S]
      ], [0.011 * S, 0.014 * S, 0.003 * S], 10, 6, { profile: 'ribbon', aspect: 0.45 });
      animGroup.add(makeMesh(`lure_skirt_tuft_${i + 1}`, tuftGeo, matSkirt));
      tuftGeo.dispose();
    }
  }

  // --- Sockets & Analytical Collider ---
  addSocket('top_stack', animGroup, [0, L.bodyCenterY + L.rBodyY + (L.hasSpinnerRig ? 0.125 * S : 0.068 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('vfx_emitter', corePivot, [0, escaTipY - L.bodyCenterY, escaTipZ], [0, 0, 0], {
    accepts: ['vfx_status'],
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_deep_sea_lure',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}