// Asset: giant_sewing_button | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Oversized stylized tailor's sewing button on a quilted felt swatch with braided yarn stitches & optional brass needle.

export const meta = {
  id: 'giant_sewing_button',
  name: 'Giant Sewing Button',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_prop', 'stepping_platform', 'customizable_colorway'],
  sceneTags: ['sewing', 'button', 'tailor', 'crafting', 'cozy', 'miniature', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the giant button dish for stacking spools, pin cushions, or small props',
    front_entry: 'Front rim anchor facing +Z for attaching ribbons, tags, or small crafting pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cherry_bakelite',
      options: ['cherry_bakelite', 'mint_porcelain', 'walnut_wood']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    buttonDiameter: {
      type: 'number',
      group: 'proportion',
      default: 1.10,
      min: 0.80,
      max: 1.45,
      step: 0.05
    },
    stitchPattern: {
      type: 'select',
      group: 'structure',
      default: 'cross_x',
      options: ['cross_x', 'parallel_bars', 'square_frame']
    },
    hasTailorNeedle: {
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
      label: 'Cherry Bakelite Button',
      values: {
        colorway: 'cherry_bakelite',
        accentColor: '',
        buttonDiameter: 1.10,
        stitchPattern: 'cross_x',
        hasTailorNeedle: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Small Mint Porcelain Button',
      values: {
        colorway: 'mint_porcelain',
        accentColor: '',
        buttonDiameter: 0.80,
        stitchPattern: 'parallel_bars',
        hasTailorNeedle: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Walnut Tailor Button',
      values: {
        colorway: 'walnut_wood',
        accentColor: '',
        buttonDiameter: 1.45,
        stitchPattern: 'square_frame',
        hasTailorNeedle: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Enchanted Seamstress Button',
      values: {
        colorway: 'cherry_bakelite',
        accentColor: '#00E5FF',
        buttonDiameter: 1.15,
        stitchPattern: 'cross_x',
        hasTailorNeedle: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Bare Porcelain Button',
      values: {
        colorway: 'mint_porcelain',
        accentColor: '#FF9E2C',
        buttonDiameter: 1.25,
        stitchPattern: 'parallel_bars',
        hasTailorNeedle: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'wooden_thread_spool',
    'tomato_pin_cushion',
    'tailor_brass_shears',
    'rolled_patchwork_bolt'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cherry_bakelite', 'mint_porcelain', 'walnut_wood'], 'cherry_bakelite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const buttonDiameter = clamp(options.buttonDiameter, 0.80, 1.45, 1.10);
  const stitchPattern = pick(options.stitchPattern, ['cross_x', 'parallel_bars', 'square_frame'], 'cross_x');
  const hasTailorNeedle = options.hasTailorNeedle !== undefined ? Boolean(options.hasTailorNeedle) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    buttonDiameter,
    stitchPattern,
    hasTailorNeedle,
    nightMode,
    scale: scaleVal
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
    cherry_bakelite: {
      body: '#C93B4B',
      rim: '#F6E2C8',
      felt: '#465A6E',
      feltStitch: '#F2D8A7',
      yarn: '#FFF6E5',
      brass: '#D4A24C',
      steel: '#C4CFD9',
      gem: '#FF9E2C'
    },
    mint_porcelain: {
      body: '#5BB6A5',
      rim: '#FFF7EA',
      felt: '#6D4C5E',
      feltStitch: '#F4C6A8',
      yarn: '#FF7B7B',
      brass: '#D9A84E',
      steel: '#CFD9E2',
      gem: '#FF3B6B'
    },
    walnut_wood: {
      body: '#8B5A32',
      rim: '#D9B68B',
      felt: '#3B6E52',
      feltStitch: '#E8D5B5',
      yarn: '#E85D4A',
      brass: '#D4A24C',
      steel: '#B8C4D0',
      gem: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cherry_bakelite;
  const accentHex = resolveHex(accentColor, pal.gem);
  const yarnHex = accentColor ? accentHex : pal.yarn;

  const S = scaleVal;
  const rOuter = buttonDiameter * 0.5 * S;
  const feltH = 0.038 * S;
  const feltHalf = rOuter * 1.18;
  const buttonBaseY = feltH - 0.008 * S;
  const buttonH = 0.21 * S;
  const topRimY = buttonBaseY + buttonH;
  const dishY = buttonBaseY + buttonH * 0.68;
  const holeOff = rOuter * 0.27;
  const rHole = Math.max(0.055 * S, rOuter * 0.125);
  const rThread = Math.max(0.024 * S, rOuter * 0.048);
  const rMedallion = Math.max(0.068 * S, rOuter * 0.14);
  const rThimble = Math.max(0.052 * S, rOuter * 0.105);
  const thimbleH = rThimble * 1.45;
  const rNeedle = 0.017 * S;

  const L = strictLayout({
    S,
    rOuter,
    feltH,
    feltHalf,
    buttonBaseY,
    buttonH,
    topRimY,
    dishY,
    holeOff,
    rHole,
    rThread,
    rMedallion,
    rThimble,
    thimbleH,
    rNeedle
  });

  const bodyRough = colorway === 'walnut_wood' ? 0.64 : 0.42;
  const matBody = makeMat('mat_button_body', 'primary_surface', {
    color: pal.body,
    roughness: bodyRough,
    metalness: 0.04,
    clearcoat: colorway === 'walnut_wood' ? 0.08 : 0.24,
    clearcoatRoughness: 0.34,
    aoAxis: 'radial_y',
    weathering: roleProfile.weatheringPreset,
    microTexture: colorway === 'walnut_wood',
    microKind: colorway === 'walnut_wood' ? 'wood' : 'panel_lines'
  });
  const matRim = makeMat('mat_button_rim', 'secondary_trim', {
    color: pal.rim,
    roughness: 0.36,
    metalness: 0.06,
    aoAxis: 'radial_y'
  });
  const matHoleWell = makeMat('mat_hole_well', 'stone_mineral', {
    color: '#23191B',
    roughness: 0.90,
    metalness: 0.02
  });
  const matFelt = makeMat('mat_felt_swatch', 'cloth_accent', {
    color: pal.felt,
    roughness: 0.86,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matFeltStitch = makeMat('mat_felt_stitch', 'cloth_accent', {
    color: pal.feltStitch,
    roughness: 0.80,
    metalness: 0.02
  });
  const matYarn = makeMat('mat_yarn_thread', 'cloth_accent', {
    color: yarnHex,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_steel_needle', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.20,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matMagicGem = makeMat('mat_magic_gem', 'emissive_core', {
    color: accentHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cherry_bakelite;
    const gHex = rHex(applied.accentColor, p.gem);
    const yHex = applied.accentColor ? gHex : p.yarn;
    if (matByName.mat_button_body) {
      matByName.mat_button_body.color.set(p.body);
      setBasePbr(matByName.mat_button_body, { roughness: applied.colorway === 'walnut_wood' ? 0.64 : 0.42 });
    }
    if (matByName.mat_button_rim) matByName.mat_button_rim.color.set(p.rim);
    if (matByName.mat_felt_swatch) matByName.mat_felt_swatch.color.set(p.felt);
    if (matByName.mat_felt_stitch) matByName.mat_felt_stitch.color.set(p.feltStitch);
    if (matByName.mat_yarn_thread) matByName.mat_yarn_thread.color.set(yHex);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_steel_needle) matByName.mat_steel_needle.color.set(p.steel);
    if (matByName.mat_magic_gem) {
      matByName.mat_magic_gem.color.set(gHex);
      setDayEmissive(matByName.mat_magic_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_magic_gem, gHex, 1.35);
    }
  });

  // 1. Quilted felt swatch base & perimeter blanket stitches
  const feltPts = [
    [-L.feltHalf, -L.feltHalf],
    [L.feltHalf, -L.feltHalf],
    [L.feltHalf, L.feltHalf],
    [-L.feltHalf, L.feltHalf]
  ];
  const feltGeo = makeBeveledExtrude(feltPts, L.feltH, 0.010 * S, {
    axis: 'y',
    cornerRadius: L.feltHalf * 0.24,
    cornerSegments: 5,
    bevelSegments: 2
  });
  const feltMesh = markNamedPart(makeMesh('button_felt_base', feltGeo, matFelt));
  feltMesh.position.set(0, L.feltH * 0.5, 0);
  animGroup.add(feltMesh);
  feltGeo.dispose();

  const stitchBarGeo = makeRoundedBox(0.085 * S, 0.018 * S, 0.022 * S, 0.007 * S, 1, 2.5);
  const edgeOffset = L.feltHalf - 0.055 * S;
  const stitchSides = [
    [0, -edgeOffset, 0],
    [0, edgeOffset, 0],
    [-edgeOffset, 0, Math.PI * 0.5],
    [edgeOffset, 0, Math.PI * 0.5]
  ];
  for (let si = 0; si < stitchSides.length; si++) {
    const [sx, sz, rotY] = stitchSides[si];
    for (const dir of [-1, 1]) {
      const along = dir * L.feltHalf * 0.36;
      const px = rotY === 0 ? along : sx;
      const pz = rotY === 0 ? sz : along;
      const stMesh = makeMesh(`felt_stitch_${si}_${dir > 0 ? 'a' : 'b'}`, stitchBarGeo, matFeltStitch);
      stMesh.position.set(px, L.feltH + 0.002 * S, pz);
      stMesh.rotation.set(0, rotY + (rand() - 0.5) * 0.04, 0);
      animGroup.add(stMesh);
    }
  }
  stitchBarGeo.dispose();

  // 2. Primary giant button disc (watertight lathe profile with raised bevel rim and dished basin)
  const bodyProfile = [
    [0, L.buttonBaseY],
    [L.rOuter * 0.86, L.buttonBaseY],
    [L.rOuter * 0.96, L.buttonBaseY + L.buttonH * 0.16],
    [L.rOuter, L.buttonBaseY + L.buttonH * 0.48],
    [L.rOuter * 0.985, L.buttonBaseY + L.buttonH * 0.82],
    [L.rOuter * 0.92, L.topRimY],
    [L.rOuter * 0.80, L.topRimY],
    [L.rOuter * 0.72, L.buttonBaseY + L.buttonH * 0.82],
    [L.rOuter * 0.62, L.dishY],
    [L.rOuter * 0.30, L.dishY + 0.008 * S],
    [0, L.dishY + 0.014 * S]
  ];
  const bodyGeo = makeLatheProfile(bodyProfile, lodSeg(40, 24));
  const bodyMesh = markNamedPart(makeMesh('button_disc_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 3. Secondary contrasting rim inlay ring & outer equatorial trim groove
  const rimInlayGeo = new THREE.TorusGeometry(L.rOuter * 0.855, 0.022 * S, 10, lodSeg(40, 24));
  const rimInlay = markNamedPart(makeMesh('button_rim_inlay', rimInlayGeo, matRim));
  rimInlay.rotation.x = Math.PI * 0.5;
  rimInlay.position.set(0, L.topRimY - 0.004 * S, 0);
  animGroup.add(rimInlay);
  rimInlayGeo.dispose();

  const equatorRingGeo = new THREE.TorusGeometry(L.rOuter * 0.996, 0.011 * S, 8, lodSeg(40, 24));
  const equatorRing = makeMesh('button_equator_trim', equatorRingGeo, matRim);
  equatorRing.rotation.x = Math.PI * 0.5;
  equatorRing.position.set(0, L.buttonBaseY + L.buttonH * 0.48, 0);
  animGroup.add(equatorRing);
  equatorRingGeo.dispose();

  // 4. Four recessed sewing holes with chamfered brass grommets & dark wells
  const grommetGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rHole, 0.016 * S, 10, lodSeg(20, 14)));
  const wellProfile = [
    [0, -0.010 * S],
    [L.rHole * 0.88, -0.010 * S],
    [L.rHole * 0.88, 0.006 * S],
    [0, 0.006 * S]
  ];
  const wellGeo = makeLatheProfile(wellProfile, lodSeg(18, 12));

  const holeCoords = [
    [-L.holeOff, -L.holeOff],
    [L.holeOff, -L.holeOff],
    [L.holeOff, L.holeOff],
    [-L.holeOff, L.holeOff]
  ];
  for (let hi = 0; hi < holeCoords.length; hi++) {
    const [hx, hz] = holeCoords[hi];
    const grom = markNamedPart(makeMesh(`button_grommet_${hi + 1}`, grommetGeo, matBrass));
    grom.rotation.x = Math.PI * 0.5;
    grom.position.set(hx, L.dishY + 0.010 * S, hz);
    animGroup.add(grom);

    const well = makeMesh(`button_hole_${hi + 1}`, wellGeo, matHoleWell, false);
    well.position.set(hx, L.dishY + 0.008 * S, hz);
    animGroup.add(well);
  }
  grommetGeo.dispose();
  wellGeo.dispose();

  // 5. Braided yarn stitch topology driven by stitchPattern structure knob
  const addYarnArch = (name, pA, pB, archLift, rBase, sideOffset = 0) => {
    const dx = pB[0] - pA[0];
    const dz = pB[1] - pA[1];
    const len = Math.hypot(dx, dz) || 1;
    const nx = (-dz / len) * sideOffset;
    const nz = (dx / len) * sideOffset;
    const midX = (pA[0] + pB[0]) * 0.5 + nx;
    const midZ = (pA[1] + pB[1]) * 0.5 + nz;
    const pts = [
      [pA[0] + nx * 0.35, L.dishY - 0.016 * S, pA[1] + nz * 0.35],
      [pA[0] * 0.72 + pB[0] * 0.28 + nx * 0.85, L.dishY + archLift * 0.82, pA[1] * 0.72 + pB[1] * 0.28 + nz * 0.85],
      [midX, L.dishY + archLift, midZ],
      [pA[0] * 0.28 + pB[0] * 0.72 + nx * 0.85, L.dishY + archLift * 0.82, pA[1] * 0.28 + pB[1] * 0.72 + nz * 0.85],
      [pB[0] + nx * 0.35, L.dishY - 0.016 * S, pB[1] + nz * 0.35]
    ];
    const geo = makeTaperedTube(pts, [rBase * 0.82, rBase, rBase * 1.08, rBase, rBase * 0.82], lodSeg(18, 12), lodSeg(10, 8), {
      profile: 'round',
      capEnds: true
    });
    const m = markNamedPart(makeMesh(name, geo, matYarn));
    animGroup.add(m);
    geo.dispose();
  };

  if (stitchPattern === 'cross_x') {
    addYarnArch('button_stitch_x1a', holeCoords[0], holeCoords[2], 0.068 * S, L.rThread, -L.rThread * 0.55);
    addYarnArch('button_stitch_x1b', holeCoords[0], holeCoords[2], 0.072 * S, L.rThread * 0.88, L.rThread * 0.55);
    addYarnArch('button_stitch_x2a', holeCoords[3], holeCoords[1], 0.068 * S + L.rThread * 2.1, L.rThread, -L.rThread * 0.55);
    addYarnArch('button_stitch_x2b', holeCoords[3], holeCoords[1], 0.072 * S + L.rThread * 2.1, L.rThread * 0.88, L.rThread * 0.55);
  } else if (stitchPattern === 'parallel_bars') {
    addYarnArch('button_stitch_p1a', holeCoords[0], holeCoords[1], 0.076 * S, L.rThread, -L.rThread * 0.58);
    addYarnArch('button_stitch_p1b', holeCoords[0], holeCoords[1], 0.080 * S, L.rThread * 0.90, L.rThread * 0.58);
    addYarnArch('button_stitch_p2a', holeCoords[3], holeCoords[2], 0.076 * S, L.rThread, -L.rThread * 0.58);
    addYarnArch('button_stitch_p2b', holeCoords[3], holeCoords[2], 0.080 * S, L.rThread * 0.90, L.rThread * 0.58);
  } else {
    addYarnArch('button_stitch_sq_1', holeCoords[0], holeCoords[1], 0.074 * S, L.rThread * 0.96, 0);
    addYarnArch('button_stitch_sq_2', holeCoords[1], holeCoords[2], 0.084 * S, L.rThread * 0.96, 0);
    addYarnArch('button_stitch_sq_3', holeCoords[2], holeCoords[3], 0.074 * S, L.rThread * 0.96, 0);
    addYarnArch('button_stitch_sq_4', holeCoords[3], holeCoords[0], 0.084 * S, L.rThread * 0.96, 0);
  }

  // 6. Tertiary rim studs & localized emissive magic pips (8 total, 4 glowing <= 10% accent)
  const studGeo = new THREE.SphereGeometry(0.017 * S, 10, 8);
  const gemPipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  for (let pi = 0; pi < 8; pi++) {
    const ang = (pi / 8) * Math.PI * 2 + Math.PI / 8;
    const px = Math.cos(ang) * L.rOuter * 0.855;
    const pz = Math.sin(ang) * L.rOuter * 0.855;
    const isGem = pi % 2 === 0;
    const pip = makeMesh(`button_rim_pip_${pi + 1}`, isGem ? gemPipGeo : studGeo, isGem ? matMagicGem : matBrass, !isGem);
    pip.position.set(px, L.topRimY + 0.010 * S, pz);
    pip.rotation.y = ang;
    animGroup.add(pip);
  }
  studGeo.dispose();
  gemPipGeo.dispose();

  // 7. Brass atelier maker's medallion on front-left felt corner with circular stamp decal
  const medProfile = [
    [0, -0.008 * S],
    [L.rMedallion, -0.008 * S],
    [L.rMedallion, 0.018 * S],
    [L.rMedallion * 0.88, 0.026 * S],
    [0, 0.026 * S]
  ];
  const medGeo = bakeConvexEdgeHighlight(makeLatheProfile(medProfile, lodSeg(24, 16)));
  const medMesh = markNamedPart(makeMesh('button_maker_medallion', medGeo, matBrass));
  medMesh.position.set(L.feltHalf - L.rMedallion * 1.18, L.feltH, L.feltHalf - L.rMedallion * 1.18);
  animGroup.add(medMesh);
  medGeo.dispose();

  const matStampDecal = makeCanvasDecal('mat_atelier_stamp_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#3B2814';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F2C97D';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF3D6';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER', cx, cy - 26, w * 0.68);
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.fillText('NO. 4', cx, cy + 28, w * 0.62);
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.34,
    metalness: 0.30
  });
  const decalDiam = L.rMedallion * 1.62;
  mountSurfaceDecal('button_atelier_stamp', medMesh, matStampDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Optional hero asymmetric tailor's needle, curling yarn tail & miniature brass thimble
  if (hasTailorNeedle) {
    const pTip = [-L.rOuter * 0.96, L.feltH * 0.48, L.rOuter * 0.62];
    const pMidRest = [L.rOuter * 0.16, L.topRimY + L.rNeedle * 0.55, -L.rOuter * 0.24];
    const dirX = pMidRest[0] - pTip[0];
    const dirY = pMidRest[1] - pTip[1];
    const dirZ = pMidRest[2] - pTip[2];
    const pEye = [
      pTip[0] + dirX * 1.48,
      pTip[1] + dirY * 1.48,
      pTip[2] + dirZ * 1.48
    ];

    const needleShaft = markNamedPart(makeStrutBetween('tailor_needle_shaft', pTip, pEye, [L.rNeedle * 0.16, L.rNeedle * 0.96], matSteel, {
      embedA: 0.012 * S,
      embedB: 0.010 * S,
      radialSeg: 12,
      parent: animGroup
    }));
    void needleShaft;

    const collarPts = [
      [pTip[0] + dirX * 1.38, pTip[1] + dirY * 1.38, pTip[2] + dirZ * 1.38],
      [pTip[0] + dirX * 1.46, pTip[1] + dirY * 1.46, pTip[2] + dirZ * 1.46]
    ];
    const collarGeo = makeTaperedTube(collarPts, L.rNeedle * 1.35, 6, 12, { capEnds: true });
    const collarMesh = makeMesh('tailor_needle_collar', collarGeo, matBrass);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const eyeRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rNeedle * 2.1, L.rNeedle * 0.58, 10, 18));
    const eyeRing = markNamedPart(makeMesh('tailor_needle_eye', eyeRingGeo, matBrass));
    eyeRing.position.set(pEye[0], pEye[1], pEye[2]);
    eyeRing.rotation.set(0.28, -0.68, 0.35);
    animGroup.add(eyeRing);
    eyeRingGeo.dispose();

    const eyeGem = makeMesh('tailor_needle_eye_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rNeedle * 1.25, 0))), matMagicGem, false);
    eyeGem.position.set(pEye[0], pEye[1], pEye[2]);
    animGroup.add(eyeGem);

    const yarnTailPts = [
      [pEye[0], pEye[1], pEye[2]],
      [pEye[0] + 0.14 * S, pEye[1] - 0.06 * S, pEye[2] + 0.08 * S],
      [L.rOuter * 0.96, L.topRimY * 0.62, -L.rOuter * 0.18],
      [L.feltHalf * 0.88, L.feltH + L.rThread * 0.65, L.rOuter * 0.16],
      [L.feltHalf * 0.68, L.feltH + L.rThread * 0.65, L.rOuter * 0.56],
      [L.feltHalf * 0.42, L.feltH + L.rThread * 0.65, L.rOuter * 0.78]
    ];
    const yarnTailGeo = makeTaperedTube(yarnTailPts, L.rThread * 0.68, lodSeg(26, 16), 8, {
      profile: 'round',
      capEnds: true
    });
    const yarnTail = markNamedPart(makeMesh('needle_yarn_tail', yarnTailGeo, matYarn));
    animGroup.add(yarnTail);
    yarnTailGeo.dispose();

    const knotGeo = new THREE.SphereGeometry(L.rThread * 1.05, 10, 8);
    const knotMesh = makeMesh('needle_yarn_knot', knotGeo, matYarn);
    knotMesh.position.set(L.feltHalf * 0.42, L.feltH + L.rThread * 0.72, L.rOuter * 0.78);
    animGroup.add(knotMesh);
    knotGeo.dispose();

    const thimbleProfile = [
      [0, -0.008 * S],
      [L.rThimble * 1.08, -0.008 * S],
      [L.rThimble * 1.08, 0.018 * S],
      [L.rThimble * 0.96, 0.024 * S],
      [L.rThimble * 0.86, L.thimbleH * 0.72],
      [L.rThimble * 0.64, L.thimbleH * 0.96],
      [0, L.thimbleH]
    ];
    const thimbleGeo = bakeConvexEdgeHighlight(makeLatheProfile(thimbleProfile, lodSeg(20, 14)));
    const thimbleMesh = markNamedPart(makeMesh('button_brass_thimble', thimbleGeo, matBrass));
    thimbleMesh.position.set(-L.feltHalf + L.rThimble * 1.38, L.feltH, -L.feltHalf + L.rThimble * 1.38);
    thimbleMesh.rotation.set(0.03, 0.4, -0.02);
    animGroup.add(thimbleMesh);
    thimbleGeo.dispose();
  }

  // 9. Sockets & analytical collider
  addSocket('top_stack', animGroup, [0, L.topRimY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, L.buttonBaseY + L.buttonH * 0.5, L.rOuter + 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_giant_sewing_button',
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