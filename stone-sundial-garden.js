// Asset: stone_sundial_garden | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Classical carved stone garden sundial with brass gnomon, celestial armillary ring, moss border, and night lantern.
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'stone_sundial_garden',
  name: 'Stone Sundial Garden',
  pack: 'greco_roman',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'garden_landmark', 'night_glow', 'customizable_colorway'],
  sceneTags: ['sundial', 'garden', 'stone', 'greco_roman', 'pedestal', 'courtyard', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front approach ground point facing the carved sundial pedestal',
    top_stack: 'Center of the brass sundial plate for small perched birds, relics, or solar VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'marble_moss',
      options: ['marble_moss', 'sandstone_sun', 'slate_twilight']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.75,
      max: 1.25,
      step: 0.05
    },
    hasGardenBorder: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasArmillaryRing: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Marble Sundial',
      values: { colorway: 'marble_moss', accentColor: '', pedestalHeight: 0.96, hasGardenBorder: true, hasArmillaryRing: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Courtyard Pedestal',
      values: { colorway: 'sandstone_sun', accentColor: '', pedestalHeight: 0.75, hasGardenBorder: false, hasArmillaryRing: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Observatory Sundial',
      values: { colorway: 'sandstone_sun', accentColor: '', pedestalHeight: 1.25, hasGardenBorder: true, hasArmillaryRing: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Astral Sundial',
      values: { colorway: 'slate_twilight', accentColor: '#00E5FF', pedestalHeight: 1.05, hasGardenBorder: true, hasArmillaryRing: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Monolith Sundial',
      values: { colorway: 'slate_twilight', accentColor: '#FF9E2C', pedestalHeight: 1.10, hasGardenBorder: false, hasArmillaryRing: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'classical_garden_bench',
    'marble_courtyard_fountain',
    'ivy_stone_planter',
    'roman_garden_archway'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeSmoothBlob, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, wrapRibbonOnSurface,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['marble_moss', 'sandstone_sun', 'slate_twilight'], 'marble_moss');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalHeight = clamp(options.pedestalHeight, 0.75, 1.25, 0.96);
  const hasGardenBorder = options.hasGardenBorder !== undefined ? Boolean(options.hasGardenBorder) : true;
  const hasArmillaryRing = options.hasArmillaryRing !== undefined ? Boolean(options.hasArmillaryRing) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, pedestalHeight, hasGardenBorder, hasArmillaryRing, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'nature_structure',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    marble_moss:    { stone: '#DCD7CC', trim: '#BDB7AA', brass: '#D4A24C', bronze: '#7A6340', moss: '#4E9442', blossom: '#F4A6B8', soil: '#6D543C', glow: '#FF9E2C' },
    sandstone_sun:  { stone: '#D8BD92', trim: '#BA9B6E', brass: '#E2AC44', bronze: '#8C6234', moss: '#659B47', blossom: '#FFD166', soil: '#7E5E3E', glow: '#FF9E2C' },
    slate_twilight: { stone: '#737D8C', trim: '#596270', brass: '#C4A564', bronze: '#4F5764', moss: '#3B7D54', blossom: '#A78BFA', soil: '#4B4844', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.marble_moss;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthLowerH = 0.11 * S;
  const plinthUpperH = 0.095 * S;
  const rPlinthLower = (hasGardenBorder ? 0.86 : 0.62) * S;
  const rPlinthUpper = 0.50 * S;
  const pedBaseY = plinthLowerH + plinthUpperH - 0.012 * S;
  const pedH = pedestalHeight * S;
  const abacusH = 0.085 * S;
  const abacusW = 0.58 * S;
  const abacusBaseY = pedBaseY + pedH - 0.015 * S;
  const dialBaseY = abacusBaseY + abacusH - 0.008 * S;
  const dialH = 0.052 * S;
  const dialTopY = dialBaseY + dialH;
  const rDial = 0.31 * S;
  const rPedBase = 0.25 * S;
  const rPedWaist = 0.135 * S;
  const rPedBelly = 0.195 * S;
  const rPedNeck = 0.125 * S;
  const rPedCap = 0.23 * S;
  const gnomonH = 0.28 * S;
  const gnomonLen = 0.25 * S;
  const rArmillary = 0.245 * S;

  const L = strictLayout({
    S,
    plinthLowerH,
    plinthUpperH,
    rPlinthLower,
    rPlinthUpper,
    pedBaseY,
    pedH,
    abacusH,
    abacusW,
    abacusBaseY,
    dialBaseY,
    dialH,
    dialTopY,
    rDial,
    rPedBase,
    rPedWaist,
    rPedBelly,
    rPedNeck,
    rPedCap,
    gnomonH,
    gnomonLen,
    rArmillary,
    hasGardenBorder,
    hasArmillaryRing
  });

  const matStone = makeMat('mat_sundial_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matStoneTrim = makeMat('mat_sundial_trim', 'stone_mineral', {
    color: pal.trim,
    roughness: 0.84,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matSoil = makeMat('mat_sundial_soil', 'stone_mineral', {
    color: pal.soil,
    roughness: 0.92,
    metalness: 0.0
  });
  const matMoss = makeMat('mat_sundial_moss', 'primary_surface', {
    color: pal.moss,
    roughness: 0.80,
    metalness: 0.02
  });
  const matBlossom = makeMat('mat_sundial_blossom', 'cloth_accent', {
    color: pal.blossom,
    roughness: 0.56,
    metalness: 0.02
  });
  const matBrass = makeMat('mat_sundial_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBronze = makeMat('mat_sundial_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matGlow = makeMat('mat_sundial_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.marble_moss;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sundial_stone) matByName.mat_sundial_stone.color.set(p.stone);
    if (matByName.mat_sundial_trim) matByName.mat_sundial_trim.color.set(p.trim);
    if (matByName.mat_sundial_soil) matByName.mat_sundial_soil.color.set(p.soil);
    if (matByName.mat_sundial_moss) matByName.mat_sundial_moss.color.set(p.moss);
    if (matByName.mat_sundial_blossom) matByName.mat_sundial_blossom.color.set(p.blossom);
    if (matByName.mat_sundial_brass) matByName.mat_sundial_brass.color.set(p.brass);
    if (matByName.mat_sundial_bronze) matByName.mat_sundial_bronze.color.set(p.bronze);
    if (matByName.mat_sundial_glow) {
      matByName.mat_sundial_glow.color.set(g);
      setDayEmissive(matByName.mat_sundial_glow, g, 0.20);
      setNightEmissive(matByName.mat_sundial_glow, g, 1.45);
    }
  });

  const segMain = lodSeg(24, 14);

  const plinthLowerGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinthLower, 0],
    [L.rPlinthLower, L.plinthLowerH * 0.72],
    [L.rPlinthLower * 0.96, L.plinthLowerH],
    [0, L.plinthLowerH]
  ], segMain, null, 38);
  const plinthLower = markNamedPart(makeMesh('sundial_plinth_lower', plinthLowerGeo, matStoneTrim));
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinthUpper, 0],
    [L.rPlinthUpper, L.plinthUpperH * 0.55],
    [L.rPlinthUpper * 0.93, L.plinthUpperH * 0.85],
    [L.rPlinthUpper * 0.88, L.plinthUpperH],
    [0, L.plinthUpperH]
  ], segMain, null, 38);
  const plinthUpper = markNamedPart(makeMesh('sundial_plinth_upper', plinthUpperGeo, matStone));
  plinthUpper.position.set(0, L.plinthLowerH - 0.008 * S, 0);
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  const pedProfile = [
    [0, 0],
    [L.rPedBase, 0],
    [L.rPedBase * 1.02, L.pedH * 0.06],
    [L.rPedBase * 0.86, L.pedH * 0.13],
    [L.rPedWaist * 1.08, L.pedH * 0.22],
    [L.rPedBelly, L.pedH * 0.36],
    [L.rPedBelly * 0.94, L.pedH * 0.50],
    [L.rPedWaist, L.pedH * 0.68],
    [L.rPedNeck, L.pedH * 0.80],
    [L.rPedNeck * 1.18, L.pedH * 0.85],
    [L.rPedCap * 0.88, L.pedH * 0.93],
    [L.rPedCap, L.pedH],
    [0, L.pedH]
  ];
  const pedGeo = makeLatheProfile(pedProfile, segMain, null, 42);
  const pedMesh = markNamedPart(makeMesh('sundial_pedestal', pedGeo, matStone));
  pedMesh.position.set(0, L.pedBaseY, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const evalPedestalRadius = (y) => {
    const u = Math.max(0, Math.min(1, (y - L.pedBaseY) / L.pedH));
    for (let i = 1; i < pedProfile.length - 1; i++) {
      const y0 = pedProfile[i][1] / L.pedH;
      const y1 = pedProfile[i + 1][1] / L.pedH;
      if (u >= y0 && u <= y1 && y1 > y0) {
        const f = (u - y0) / (y1 - y0);
        return pedProfile[i][0] * (1 - f) + pedProfile[i + 1][0] * f;
      }
    }
    return L.rPedWaist;
  };

  const abacusGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW, L.abacusH, L.abacusW, 0.022 * S, 2, 2.45, 1.06));
  const abacusMesh = markNamedPart(makeMesh('sundial_abacus', abacusGeo, matStone));
  abacusMesh.position.set(0, L.abacusBaseY + L.abacusH * 0.5, 0);
  animGroup.add(abacusMesh);
  abacusGeo.dispose();

  const volutePts = [
    [-0.03 * S, 0.02 * S],
    [0.095 * S, 0.02 * S],
    [0.085 * S, -0.025 * S],
    [0.045 * S, -0.055 * S],
    [0.015 * S, -0.105 * S],
    [-0.03 * S, -0.105 * S]
  ];
  const voluteGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(volutePts, 0.052 * S, 0.009 * S, {
    axis: 'x',
    cornerRadius: 0.010 * S,
    bevelSegments: 2
  }));
  for (let vi = 0; vi < 4; vi++) {
    const ang = (vi * Math.PI) * 0.5 + Math.PI * 0.25;
    const vol = makeMesh(`pedestal_volute_${vi + 1}`, voluteGeo, matStoneTrim);
    const rAnchor = L.rPedCap * 0.84;
    vol.position.set(Math.sin(ang) * rAnchor, L.abacusBaseY - 0.008 * S, Math.cos(ang) * rAnchor);
    vol.rotation.y = ang;
    animGroup.add(vol);
  }
  voluteGeo.dispose();

  const dialGeo = makeLatheProfile([
    [0, 0],
    [L.rDial * 1.03, 0],
    [L.rDial * 1.05, L.dialH * 0.42],
    [L.rDial * 0.98, L.dialH * 0.84],
    [L.rDial * 0.92, L.dialH],
    [0, L.dialH]
  ], lodSeg(28, 16), null, 36);
  const dialPlate = markNamedPart(makeMesh('sundial_dial_plate', dialGeo, matBrass));
  dialPlate.position.set(0, L.dialBaseY, 0);
  animGroup.add(dialPlate);
  dialGeo.dispose();

  const studGeo = bakeConvexEdgeHighlight(new THREE.SphereGeometry(0.014 * S, 8, 6));
  for (let ci = 0; ci < 8; ci++) {
    const a = (ci / 8) * Math.PI * 2;
    const stud = makeMesh(`dial_bezel_stud_${ci + 1}`, studGeo, matBronze);
    stud.position.set(Math.sin(a) * (L.rDial * 0.95), L.dialTopY - 0.002 * S, Math.cos(a) * (L.rDial * 0.95));
    stud.scale.set(1, 0.65, 1);
    animGroup.add(stud);
  }
  studGeo.dispose();

  const matDialFace = makeCanvasDecal('mat_sundial_face_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.48;
    const grad = ctx2d.createRadialGradient(cx, cy, rad * 0.08, cx, cy, rad);
    grad.addColorStop(0, '#E8C46A');
    grad.addColorStop(0.65, '#C4943E');
    grad.addColorStop(1, '#7D5C28');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#3E2B12';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.93, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.68, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.28, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
      ctx2d.strokeStyle = i % 3 === 0 ? '#2E1E0B' : '#523B1A';
      ctx2d.lineWidth = i % 3 === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.28, cy + Math.sin(a) * rad * 0.28);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.66, cy + Math.sin(a) * rad * 0.66);
      ctx2d.stroke();
    }

    const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    ctx2d.fillStyle = '#2A1B0A';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
      const nx = cx + Math.cos(a) * rad * 0.80;
      const ny = cy + Math.sin(a) * rad * 0.80;
      ctx2d.save();
      ctx2d.translate(nx, ny);
      ctx2d.rotate(a + Math.PI * 0.5);
      ctx2d.fillText(numerals[i], 0, 0, 56);
      ctx2d.restore();
    }

    ctx2d.fillStyle = '#FFE49E';
    ctx2d.beginPath();
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const rr = i % 2 === 0 ? rad * 0.24 : rad * 0.11;
      const px = cx + Math.cos(a) * rr;
      const py = cy + Math.sin(a) * rr;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, {
    width: 512,
    height: 512,
    clipCircle: true,
    roughness: 0.30,
    metalness: 0.42
  });
  mountSurfaceDecal('sundial_face_decal', dialPlate, matDialFace, [L.rDial * 1.62, L.rDial * 1.62], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const gnomonPts = [
    [-L.gnomonLen * 0.52, -0.014 * S],
    [L.gnomonLen * 0.52, -0.014 * S],
    [L.gnomonLen * 0.42, L.gnomonH],
    [L.gnomonLen * 0.24, L.gnomonH * 0.82],
    [L.gnomonLen * 0.05, L.gnomonH * 0.56],
    [-L.gnomonLen * 0.22, L.gnomonH * 0.28]
  ];
  const gnomonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gnomonPts, 0.024 * S, 0.006 * S, {
    axis: 'x',
    cornerRadius: 0.008 * S,
    bevelSegments: 2
  }));
  const gnomonMesh = markNamedPart(makeMesh('sundial_gnomon', gnomonGeo, matBrass));
  gnomonMesh.position.set(0, L.dialTopY, 0);
  animGroup.add(gnomonMesh);
  gnomonGeo.dispose();

  const gnomonFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.024 * S, L.gnomonLen * 1.08, 0.008 * S, 1, 2.5));
  const gnomonFoot = makeMesh('sundial_gnomon_foot', gnomonFootGeo, matBronze);
  gnomonFoot.position.set(0, L.dialTopY + 0.006 * S, 0);
  animGroup.add(gnomonFoot);
  gnomonFootGeo.dispose();

  const solarOrb = markNamedPart(makeMesh(
    'sundial_solar_orb',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 1))),
    matGlow,
    false
  ));
  solarOrb.position.set(0, L.dialTopY + L.gnomonH * 0.58, L.gnomonLen * 0.22);
  animGroup.add(solarOrb);

  if (L.hasArmillaryRing) {
    const ringThick = 0.015 * S;
    const eqRingGeo = new THREE.TorusGeometry(L.rArmillary, ringThick, 10, lodSeg(28, 18));
    const eqRing = markNamedPart(makeMesh('armillary_equatorial_ring', eqRingGeo, matBrass));
    eqRing.position.set(0, L.dialTopY + L.rArmillary * 0.68, 0);
    eqRing.rotation.set(0.62, 0.25, 0);
    animGroup.add(eqRing);

    const merRingGeo = new THREE.TorusGeometry(L.rArmillary * 0.86, ringThick * 0.82, 8, lodSeg(24, 16));
    const merRing = makeMesh('armillary_meridian_ring', merRingGeo, matBronze);
    merRing.position.set(0, L.dialTopY + L.rArmillary * 0.68, 0);
    merRing.rotation.set(0, Math.PI * 0.5, 0);
    animGroup.add(merRing);
    eqRingGeo.dispose();
    merRingGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.065 * S, 0.036 * S, 0.008 * S, 1, 2.5));
    for (const sz of [-1, 1]) {
      const cradle = makeMesh(`armillary_cradle_${sz > 0 ? 'f' : 'b'}`, cradleGeo, matBronze);
      cradle.position.set(0, L.dialTopY + 0.022 * S, sz * (L.rArmillary * 0.84));
      animGroup.add(cradle);
    }
    cradleGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, 0],
      [0.018 * S, 0],
      [0.022 * S, 0.022 * S],
      [0.008 * S, 0.048 * S],
      [0, 0.068 * S]
    ], 10);
    const finialTop = makeMesh('armillary_north_finial', finialGeo, matBrass);
    finialTop.position.set(0, L.dialTopY + L.rArmillary * 1.50, 0);
    animGroup.add(finialTop);
    finialGeo.dispose();
  }

  if (L.hasGardenBorder) {
    const soilBedGeo = makeLatheProfile([
      [0, 0],
      [L.rPlinthLower * 0.90, 0],
      [L.rPlinthLower * 0.88, 0.035 * S],
      [L.rPlinthUpper * 0.96, 0.042 * S],
      [0, 0.042 * S]
    ], segMain, null, 40);
    const soilBed = makeMesh('garden_soil_bed', soilBedGeo, matSoil);
    soilBed.position.set(0, L.plinthLowerH - 0.006 * S, 0);
    animGroup.add(soilBed);
    soilBedGeo.dispose();

    const curbCount = 10;
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.095 * S, 0.13 * S, 0.024 * S, 2, 2.4));
    const rCurbRing = L.rPlinthLower - 0.095 * S;
    for (let i = 0; i < curbCount; i++) {
      const ang = (i / curbCount) * Math.PI * 2 + 0.18;
      if (Math.abs(Math.sin(ang)) < 0.25 && Math.cos(ang) > 0.7) continue;
      const curb = makeMesh(`garden_curb_stone_${i + 1}`, curbGeo, matStone);
      const tilt = (rand() - 0.5) * 0.07;
      curb.position.set(Math.sin(ang) * rCurbRing, L.plinthLowerH + 0.032 * S, Math.cos(ang) * rCurbRing);
      curb.rotation.set(tilt, ang, (rand() - 0.5) * 0.06);
      animGroup.add(curb);
    }
    curbGeo.dispose();

    const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.055 * S, 0.20 * S, 0.018 * S, 2, 2.4));
    const stepA = makeMesh('garden_step_stone_1', stepGeo, matStone);
    stepA.position.set(0.04 * S, L.plinthLowerH + 0.018 * S, L.rPlinthLower - 0.15 * S);
    stepA.rotation.y = -0.14;
    animGroup.add(stepA);
    stepGeo.dispose();

    const vineGeo = wrapRibbonOnSurface(evalPedestalRadius, L.pedBaseY + 0.05 * S, L.abacusBaseY - 0.04 * S, {
      turns: 1.15,
      samples: 28,
      thickness: 0.018 * S,
      width: 0.024 * S,
      embed: 0.004 * S,
      startDeg: 35,
      profile: 'round'
    });
    const vineMesh = markNamedPart(makeMesh('pedestal_ivy_vine', vineGeo, matMoss));
    animGroup.add(vineMesh);
    vineGeo.dispose();

    const leafGeo = makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.0, seed: 11 });
    for (let li = 0; li < 6; li++) {
      const t = (li + 0.5) / 6;
      const ly = L.pedBaseY + (0.10 + t * 0.78) * L.pedH;
      const ang = (35 + t * 1.15 * 360) * (Math.PI / 180);
      const rLeaf = evalPedestalRadius(ly) + 0.022 * S;
      const leaf = makeMesh(`ivy_leaf_cluster_${li + 1}`, leafGeo, matMoss);
      leaf.position.set(Math.sin(ang) * rLeaf, ly, Math.cos(ang) * rLeaf);
      leaf.rotation.set((rand() - 0.5) * 0.4, ang, (rand() - 0.5) * 0.4);
      animGroup.add(leaf);
    }
    leafGeo.dispose();

    const shrubSpecs = [
      [1, 0.58 * S, 0.34 * S, 0.15 * S],
      [2, -0.56 * S, 0.36 * S, 0.14 * S],
      [3, 0.48 * S, -0.46 * S, 0.16 * S],
      [4, -0.34 * S, -0.56 * S, 0.13 * S]
    ];
    const blossomGeo = makeSmoothBlob(0.032 * S, { wSeg: 7, hSeg: 6, amp: 0.12, scaleX: 1.1, scaleY: 0.85, scaleZ: 1.1, seed: 23 });
    for (const [si, sx, sz, sr] of shrubSpecs) {
      const shGeo = makeSmoothBlob(sr, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.22, scaleY: 0.74, scaleZ: 1.12, seed: 30 + si });
      const shrub = makeMesh(`garden_moss_shrub_${si}`, shGeo, matMoss);
      shrub.position.set(sx, L.plinthLowerH + sr * 0.52, sz);
      shrub.rotation.y = rand() * Math.PI * 2;
      animGroup.add(shrub);
      shGeo.dispose();

      const flower = makeMesh(`garden_blossom_${si}`, blossomGeo, matBlossom);
      flower.position.set(sx + (si % 2 === 0 ? 0.04 : -0.04) * S, L.plinthLowerH + sr * 0.96, sz + 0.02 * S);
      animGroup.add(flower);
    }
    blossomGeo.dispose();

    const lx = -0.54 * S;
    const lz = -0.42 * S;
    const lanBaseGeo = makeLatheProfile([
      [0, 0],
      [0.095 * S, 0],
      [0.082 * S, 0.065 * S],
      [0.065 * S, 0.14 * S],
      [0, 0.14 * S]
    ], 12);
    const lanBase = markNamedPart(makeMesh('garden_lantern_base', lanBaseGeo, matStoneTrim));
    lanBase.position.set(lx, L.plinthLowerH + 0.012 * S, lz);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanCoreGeo = makeRoundedBox(0.072 * S, 0.095 * S, 0.072 * S, 0.012 * S, 1, 2.4);
    const lanCore = markNamedPart(makeMesh('garden_lantern_core', lanCoreGeo, matGlow, false));
    lanCore.position.set(lx, L.plinthLowerH + 0.19 * S, lz);
    animGroup.add(lanCore);
    lanCoreGeo.dispose();

    const lanCapGeo = makeLatheProfile([
      [0, 0],
      [0.125 * S, 0],
      [0.105 * S, 0.042 * S],
      [0.032 * S, 0.088 * S],
      [0, 0.108 * S]
    ], 12);
    const lanCap = markNamedPart(makeMesh('garden_lantern_cap', lanCapGeo, matStone));
    lanCap.position.set(lx, L.plinthLowerH + 0.232 * S, lz);
    animGroup.add(lanCap);
    lanCapGeo.dispose();
  }

  addSocket('front_entry', animGroup, [0, 0, L.rPlinthLower + 0.18 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.dialTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_sundial_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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