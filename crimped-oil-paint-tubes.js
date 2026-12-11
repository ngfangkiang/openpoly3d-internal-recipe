// Asset: crimped_oil_paint_tubes | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted set of crimped aluminum oil paint tubes with faceted caps, printed pigment labels, extruded glossy paint ribbon, brass squeeze key, and optional walnut studio tray.
// Rig: static_diorama | Align: bottom-only | PBR: vinyl_chibi studio roughness ladder

export const meta = {
  id: 'crimped_oil_paint_tubes',
  name: 'Crimped Oil Paint Tubes',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.32,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'crafting_material', 'studio_prop', 'customizable_colorway'],
  sceneTags: ['art', 'paint', 'oil_paint', 'tubes', 'studio', 'crafting', 'pigment', 'atelier'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center clearance above the paint tubes for stacking small palettes or studio props',
    slot_1: 'Front-right studio rest slot beside the extruded paint dollop for a palette knife or brush'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_atelier',
      options: ['classic_atelier', 'vivid_pop', 'earth_ochre']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tubeCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasStudioTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    squeezeLevel: {
      type: 'number',
      group: 'proportion',
      default: 0.45,
      min: 0.15,
      max: 0.85,
      step: 0.05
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
      label: 'Classic Atelier Quartet',
      values: { colorway: 'classic_atelier', accentColor: '', tubeCount: 4, hasStudioTray: true, squeezeLevel: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Loose Earth Trio',
      values: { colorway: 'earth_ochre', accentColor: '', tubeCount: 3, hasStudioTray: false, squeezeLevel: 0.20, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Vivid Studio Set',
      values: { colorway: 'vivid_pop', accentColor: '', tubeCount: 5, hasStudioTray: true, squeezeLevel: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Luminous Pigment Night Set',
      values: { colorway: 'vivid_pop', accentColor: '#00E5FF', tubeCount: 4, hasStudioTray: true, squeezeLevel: 0.60, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Heavily Squeezed Loose Five',
      values: { colorway: 'classic_atelier', accentColor: '#FF9E2C', tubeCount: 5, hasStudioTray: false, squeezeLevel: 0.85, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_artist_palette',
    'atelier_paint_brush_jar',
    'steel_palette_knife_set',
    'linseed_oil_glass_bottle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_atelier', 'vivid_pop', 'earth_ochre'], 'classic_atelier');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tubeCount = clampInt(options.tubeCount, 3, 5, 4);
  const hasStudioTray = options.hasStudioTray !== undefined ? Boolean(options.hasStudioTray) : true;
  const squeezeLevel = clamp(options.squeezeLevel, 0.15, 0.85, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, tubeCount, hasStudioTray, squeezeLevel, nightMode, scale: scaleVal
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
    classic_atelier: {
      wood: '#7C4F2B',
      aluminum: '#C8D1DA',
      brass: '#D4A24C',
      cap: '#2B3038',
      paper: '#F7F1E3',
      ink: '#262320',
      pigments: ['#C93B4B', '#2F6FD6', '#E5A93B', '#2E7D5A', '#F4EFE6'],
      names: ['CADMIUM RED', 'ULTRAMARINE', 'YELLOW OCHRE', 'VIRIDIAN', 'TITANIUM'],
      codes: ['PR108', 'PB29', 'PY43', 'PG18', 'PW6'],
      glow: '#FF9E2C'
    },
    vivid_pop: {
      wood: '#9C6B3F',
      aluminum: '#D5DEE6',
      brass: '#E2B454',
      cap: '#1F242D',
      paper: '#FFF9EE',
      ink: '#1E222B',
      pigments: ['#FF3B6B', '#00A8E8', '#FFD13B', '#7B4DFF', '#39C172'],
      names: ['MAGENTA ROSE', 'CYAN CERULEAN', 'LEMON CADMIUM', 'COBALT VIOLET', 'EMERALD'],
      codes: ['PR122', 'PB35', 'PY35', 'PV14', 'PG7'],
      glow: '#00E5FF'
    },
    earth_ochre: {
      wood: '#5E3D22',
      aluminum: '#BCC4CC',
      brass: '#C49244',
      cap: '#362D26',
      paper: '#EFE5D1',
      ink: '#2C241E',
      pigments: ['#B84A2E', '#C98A32', '#4D6B4A', '#3B5873', '#6E472B'],
      names: ['BURNT SIENNA', 'RAW OCHRE', 'SAP GREEN', 'PRUSSIAN BLUE', 'RAW UMBER'],
      codes: ['PBr7', 'PY42', 'PG36', 'PB27', 'PBr7'],
      glow: '#FF9E2C'
    }
  };

  const pal = PALETTES[colorway] || PALETTES.classic_atelier;
  const heroHex = resolveHex(accentColor, pal.pigments[0]);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rTube = 0.025 * S;
  const rNozzle = 0.0085 * S;
  const rCap = 0.0135 * S;
  const tubeLen = 0.215 * S;
  const nozzleLen = 0.022 * S;
  const capLen = 0.024 * S;
  const tubeSpacing = 0.092 * S;
  const trayBorder = 0.022 * S;
  const trayH = 0.026 * S;
  const trayRecess = 0.012 * S;
  const trayW = Math.max(0.36 * S, tubeCount * tubeSpacing + 0.095 * S);
  const trayD = 0.345 * S;
  const surfaceY = hasStudioTray ? (trayH - trayRecess) : 0;

  const L = strictLayout({
    S, rTube, rNozzle, rCap, tubeLen, nozzleLen, capLen, tubeSpacing,
    trayBorder, trayH, trayRecess, trayW, trayD, surfaceY
  });

  const smoothVal = roleProfile ? roleProfile.smoothness : 2.35;

  const matWood = makeMat('mat_tray_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
  });
  const matAluminum = makeMat('mat_tube_aluminum', 'metal_hardware', {
    color: pal.aluminum, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCap = makeMat('mat_tube_cap', 'secondary_trim', {
    color: pal.cap, roughness: 0.52, metalness: 0.04, microKind: 'knurled_grip'
  });
  const matPaper = makeMat('mat_label_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.86, metalness: 0.0
  });
  const matPaintGlow = makeMat('mat_paint_glow', 'emissive_core', {
    color: heroHex, roughness: 0.14, metalness: 0.05, clearcoat: 0.85, clearcoatRoughness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.0,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const pigmentMats = [];
  for (let i = 0; i < 5; i++) {
    const pHex = i === 0 ? heroHex : pal.pigments[i];
    pigmentMats.push(makeMat(`mat_pigment_${i}`, 'primary_surface', {
      color: pHex, roughness: 0.16, metalness: 0.04, clearcoat: 0.82, clearcoatRoughness: 0.14
    }));
  }

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_atelier;
    const hHex = rHex(applied.accentColor, p.pigments[0]);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
    if (matByName.mat_tube_aluminum) matByName.mat_tube_aluminum.color.set(p.aluminum);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_tube_cap) matByName.mat_tube_cap.color.set(p.cap);
    if (matByName.mat_label_paper) matByName.mat_label_paper.color.set(p.paper);
    for (let i = 0; i < 5; i++) {
      const m = matByName[`mat_pigment_${i}`];
      if (m) m.color.set(i === 0 ? hHex : p.pigments[i]);
    }
    if (matByName.mat_paint_glow) {
      matByName.mat_paint_glow.color.set(hHex);
      setDayEmissive(matByName.mat_paint_glow, gHex, 0.0);
      setNightEmissive(matByName.mat_paint_glow, gHex, 1.15);
    }
  });

  const makeTubeRingProfile = (rx, ry, flatFactor, segs) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const exp = 2.0 / (1.0 + flatFactor * 1.4);
      const sx = Math.sign(ca) * Math.pow(Math.abs(ca), exp) * rx;
      const sy = Math.sign(sa) * Math.pow(Math.abs(sa), exp) * ry;
      pts.push([sx, sy]);
    }
    return pts;
  };

  if (hasStudioTray) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayBorder, L.trayRecess, 0.006 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('studio_tray_base', trayGeo, matWood));
    trayMesh.position.set(0, L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.trayH + 0.004 * S, 0.032 * S, 0.005 * S, 1, smoothVal));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const clip = makeMesh(`tray_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clipGeo, matBrass);
        clip.position.set(sx * (L.trayW * 0.5 - 0.009 * S), L.trayH * 0.5 + 0.001 * S, sz * (L.trayD * 0.5 - 0.009 * S));
        animGroup.add(clip);
      }
    }
    clipGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.015 * S, 0.008 * S, 0.0025 * S, 1, 2.8));
    const plaque = markNamedPart(makeMesh('tray_front_plaque', plaqueGeo, matBrass));
    plaque.position.set(0, L.trayH * 0.5, L.trayD * 0.5 + 0.003 * S);
    animGroup.add(plaque);
    plaqueGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0065 * S, 0)));
    const plaqueGem = makeMesh('tray_plaque_indicator', gemGeo, matPaintGlow, false);
    plaqueGem.position.set(0, L.trayH * 0.5, L.trayD * 0.5 + 0.009 * S);
    animGroup.add(plaqueGem);
    gemGeo.dispose();
  }

  const nozzlePairs = [
    [0, 0],
    [L.rTube * 0.42, 0],
    [L.rTube * 0.42, 0.0035 * S],
    [L.rNozzle * 1.05, 0.005 * S],
    [L.rNozzle * 0.90, 0.0075 * S],
    [L.rNozzle * 1.05, 0.010 * S],
    [L.rNozzle * 0.90, 0.0125 * S],
    [L.rNozzle * 1.05, 0.015 * S],
    [L.rNozzle * 0.86, 0.0175 * S],
    [L.rNozzle * 0.84, L.nozzleLen],
    [0, L.nozzleLen]
  ];
  const nozzleGeo = makeLatheProfile(nozzlePairs, 12);

  const capPairs = [
    [0, 0],
    [L.rCap * 1.12, 0],
    [L.rCap * 1.12, 0.004 * S],
    [L.rCap * 1.02, 0.006 * S],
    [L.rCap * 0.94, L.capLen - 0.003 * S],
    [L.rCap * 0.78, L.capLen],
    [0, L.capLen]
  ];
  const capGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(capPairs, 8)));

  const halfL = L.tubeLen * 0.5;
  const heroIdx = Math.floor(tubeCount * 0.5);

  for (let i = 0; i < tubeCount; i++) {
    const isHero = i === heroIdx;
    const xPos = (i - (tubeCount - 1) * 0.5) * L.tubeSpacing;
    const zShift = isHero ? 0.016 * S : ((i % 2 === 0 ? -1 : 1) * 0.012 * S);
    const yawTilt = isHero ? 0.04 : ((rand() - 0.5) * 0.14);
    const localSqueeze = clamp(squeezeLevel + (isHero ? 0.12 : (i - 1) * 0.06 - 0.05), 0.12, 0.90, squeezeLevel);

    const tubeGrp = makeGroup(`paint_tube_${i + 1}`);
    tubeGrp.position.set(xPos, L.surfaceY + L.rTube * 0.96, zShift);
    tubeGrp.rotation.y = yawTilt;
    animGroup.add(tubeGrp);

    const crimpW = L.rTube * (1.42 + localSqueeze * 0.16);
    const midPinchY = L.rTube * (0.86 - localSqueeze * 0.42);
    const midWideX = L.rTube * (1.06 + localSqueeze * 0.28);
    const rollCutZ = -halfL + localSqueeze * 0.028 * S;

    const pathPts = [
      [0, -L.rTube * 0.22, rollCutZ],
      [0, -L.rTube * 0.14, rollCutZ + L.tubeLen * 0.18],
      [0, -L.rTube * 0.05, 0],
      [0, 0, halfL * 0.72],
      [0, 0, halfL]
    ];

    const ringSeg = 14;
    const stations = [
      { t: 0.00, profile: makeTubeRingProfile(crimpW, L.rTube * 0.13, 0.9, ringSeg) },
      { t: 0.08, profile: makeTubeRingProfile(crimpW * 0.98, L.rTube * 0.19, 0.8, ringSeg) },
      { t: 0.25, profile: makeTubeRingProfile(midWideX * 1.08, midPinchY * 0.68, 0.45, ringSeg) },
      { t: 0.50, profile: makeTubeRingProfile(midWideX, midPinchY, 0.22, ringSeg) },
      { t: 0.76, profile: makeTubeRingProfile(L.rTube, L.rTube, 0.0, ringSeg) },
      { t: 0.91, profile: makeTubeRingProfile(L.rTube * 0.94, L.rTube * 0.94, 0.0, ringSeg) },
      { t: 0.97, profile: makeTubeRingProfile(L.rTube * 0.56, L.rTube * 0.56, 0.0, ringSeg) },
      { t: 1.00, profile: makeTubeRingProfile(L.rNozzle * 1.02, L.rNozzle * 1.02, 0.0, ringSeg) }
    ];

    const bodyGeo = makeLoftSurface(pathPts, stations, {
      tubularSeg: 14, radialSeg: ringSeg, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const bodyMesh = markNamedPart(makeMesh(`tube_body_${i + 1}`, bodyGeo, matAluminum));
    tubeGrp.add(bodyMesh);
    bodyGeo.dispose();

    const crimpBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(crimpW * 2.04, L.rTube * 0.34, 0.014 * S, 0.0025 * S, 1, 2.8));
    const crimpBar = makeMesh(`tube_crimp_fold_${i + 1}`, crimpBarGeo, matAluminum);
    crimpBar.position.set(0, -L.rTube * 0.22, rollCutZ - 0.003 * S);
    tubeGrp.add(crimpBar);
    crimpBarGeo.dispose();

    const labelStations = [
      { t: 0.00, profile: makeTubeRingProfile(midWideX * 1.05 + 0.0018 * S, midPinchY * 0.80 + 0.0018 * S, 0.32, ringSeg) },
      { t: 0.50, profile: makeTubeRingProfile(midWideX + 0.0018 * S, midPinchY + 0.0018 * S, 0.16, ringSeg) },
      { t: 1.00, profile: makeTubeRingProfile(L.rTube + 0.0018 * S, L.rTube + 0.0018 * S, 0.0, ringSeg) }
    ];
    const labelPath = [
      [0, -L.rTube * 0.10, rollCutZ + L.tubeLen * 0.30],
      [0, -L.rTube * 0.04, 0.010 * S],
      [0, 0, halfL * 0.68]
    ];
    const labelGeo = makeLoftSurface(labelPath, labelStations, {
      tubularSeg: 8, radialSeg: ringSeg, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const labelMesh = makeMesh(`tube_label_sleeve_${i + 1}`, labelGeo, matPaper);
    tubeGrp.add(labelMesh);
    labelGeo.dispose();

    const bandStations = [
      { t: 0.00, profile: makeTubeRingProfile(L.rTube + 0.0028 * S, L.rTube + 0.0028 * S, 0.02, ringSeg) },
      { t: 1.00, profile: makeTubeRingProfile(L.rTube + 0.0028 * S, L.rTube + 0.0028 * S, 0.0, ringSeg) }
    ];
    const bandPath = [
      [0, -L.rTube * 0.01, halfL * 0.44],
      [0, 0, halfL * 0.66]
    ];
    const bandGeo = makeLoftSurface(bandPath, bandStations, {
      tubularSeg: 4, radialSeg: ringSeg, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const bandMesh = makeMesh(`tube_pigment_band_${i + 1}`, bandGeo, pigmentMats[i % pigmentMats.length]);
    tubeGrp.add(bandMesh);
    bandGeo.dispose();

    const pIdx = i % 5;
    const pColor = pIdx === 0 ? heroHex : pal.pigments[pIdx];
    const pName = pal.names[pIdx];
    const pCode = pal.codes[pIdx];
    const matLabelDecal = makeCanvasDecal(`mat_tube_decal_${i + 1}`, (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.paper;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = pColor;
      ctx2d.fillRect(0, 0, w, Math.floor(h * 0.28));
      ctx2d.strokeStyle = pal.ink;
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = pal.ink;
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('ATELIER OIL', w * 0.5, Math.floor(h * 0.48), w - 28);
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText(pName, w * 0.5, Math.floor(h * 0.69), w - 28);
      ctx2d.font = '16px monospace';
      ctx2d.fillText(`${pCode}  ***`, w * 0.5, Math.floor(h * 0.87), w - 28);
    }, { width: 256, height: 192, roughness: 0.78, metalness: 0.02 });

    mountSurfaceDecal(`tube_label_decal_${i + 1}`, labelMesh, matLabelDecal, [L.rTube * 1.48, L.tubeLen * 0.34], {
      face: '+y',
      surfaceOffset: 0.0038 * S,
      conformToSurface: 'auto',
      parent: tubeGrp
    });

    const nozzleMesh = makeMesh(`tube_nozzle_${i + 1}`, nozzleGeo, matAluminum);
    nozzleMesh.rotation.x = Math.PI / 2;
    nozzleMesh.position.set(0, 0, halfL - 0.002 * S);
    tubeGrp.add(nozzleMesh);

    if (isHero) {
      const capMesh = markNamedPart(makeMesh('hero_unscrewed_cap', capGeo, matCap));
      capMesh.position.set(xPos + 0.044 * S, L.surfaceY, zShift + halfL + 0.036 * S);
      capMesh.rotation.y = 0.45;
      animGroup.add(capMesh);

      const paintDropY = -L.rTube * 0.90;
      const ribbonPts = [
        [0, 0, halfL + L.nozzleLen - 0.004 * S],
        [0.002 * S, -0.004 * S, halfL + L.nozzleLen + 0.012 * S],
        [-0.004 * S, paintDropY * 0.65, halfL + L.nozzleLen + 0.026 * S],
        [-0.012 * S, paintDropY + 0.006 * S, halfL + L.nozzleLen + 0.038 * S],
        [-0.003 * S, paintDropY + 0.007 * S, halfL + L.nozzleLen + 0.052 * S],
        [0.008 * S, paintDropY + 0.006 * S, halfL + L.nozzleLen + 0.046 * S]
      ];
      const rPaint = (0.0062 + squeezeLevel * 0.0032) * S;
      const ribbonGeo = makeTaperedTube(ribbonPts, [
        L.rNozzle * 0.72, rPaint * 0.95, rPaint * 1.15, rPaint * 1.25, rPaint * 1.05, rPaint * 0.62
      ], 16, 10, { capEnds: true });
      const ribbonMesh = markNamedPart(makeMesh('hero_extruded_paint_ribbon', ribbonGeo, matPaintGlow));
      tubeGrp.add(ribbonMesh);
      ribbonGeo.dispose();

      const dollopGeo = makeSmoothBlob(rPaint * 1.55, {
        wSeg: 12, hSeg: 8, amp: 0.12, freq: 2.8, scaleX: 1.35, scaleY: 0.52, scaleZ: 1.20, seed: 11
      });
      const dollopMesh = makeMesh('hero_paint_dollop', dollopGeo, matPaintGlow);
      dollopMesh.position.set(-0.004 * S, paintDropY + rPaint * 0.45, halfL + L.nozzleLen + 0.046 * S);
      tubeGrp.add(dollopMesh);
      dollopGeo.dispose();

      if (hasStudioTray) {
        const keyShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(crimpW * 2.45, 0.009 * S, 0.010 * S, 0.0025 * S, 1, 2.5));
        const keyShaft = markNamedPart(makeMesh('brass_squeeze_key_shaft', keyShaftGeo, matBrass));
        keyShaft.position.set(0.008 * S, -L.rTube * 0.22, rollCutZ - 0.004 * S);
        tubeGrp.add(keyShaft);
        keyShaftGeo.dispose();

        const keyBowGeo = new THREE.TorusGeometry(0.014 * S, 0.0032 * S, 8, 16);
        const keyBow = makeMesh('brass_squeeze_key_handle', keyBowGeo, matBrass);
        keyBow.rotation.x = Math.PI / 2;
        keyBow.position.set(crimpW * 1.22 + 0.016 * S, -L.rTube * 0.22, rollCutZ - 0.004 * S);
        tubeGrp.add(keyBow);
        keyBowGeo.dispose();
      }
    } else {
      const capMesh = makeMesh(`tube_cap_${i + 1}`, capGeo, matCap);
      capMesh.rotation.x = Math.PI / 2;
      capMesh.position.set(0, 0, halfL + L.nozzleLen * 0.42);
      tubeGrp.add(capMesh);
    }
  }

  nozzleGeo.dispose();
  capGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.surfaceY + L.rTube * 2.15, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.trayW * 0.32, L.surfaceY + 0.004 * S, L.trayD * 0.34], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_paint_tubes_set',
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