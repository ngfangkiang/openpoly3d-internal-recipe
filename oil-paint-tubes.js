// Asset: oil_paint_tubes | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted stylized oil paint tube set with crimped tails, octagonal caps, uncapped paint swirl, ceramic dish, and optional beechwood artist tray.
export const meta = {
  id: 'oil_paint_tubes',
  name: 'Oil Paint Tubes',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'tabletop_prop', 'crafting_material', 'customizable_colorway'],
  sceneTags: ['art', 'oil_paint', 'paint_tubes', 'artist', 'studio', 'crafting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the paint tray or tube cluster for small studio props',
    slot_1: 'Ceramic mixing dish center for resting a brush tip or pigment sample',
    slot_2: 'Rear corner caddy slot for a small solvent cup or turpentine jar'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_studio',
      options: ['classic_studio', 'pastel_atelier', 'vivid_pop']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tubeCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasWoodenTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tubeLength: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.02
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
      label: 'Classic Studio Set',
      values: { colorway: 'classic_studio', accentColor: '', tubeCount: 5, hasWoodenTray: true, tubeLength: 0.34, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Loose Trio',
      values: { colorway: 'pastel_atelier', accentColor: '', tubeCount: 3, hasWoodenTray: false, tubeLength: 0.26, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Master 7-Tube Caddy',
      values: { colorway: 'vivid_pop', accentColor: '', tubeCount: 7, hasWoodenTray: true, tubeLength: 0.44, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Luminous UV Pigments',
      values: { colorway: 'vivid_pop', accentColor: '#00E5FF', tubeCount: 6, hasWoodenTray: true, tubeLength: 0.36, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Loose Painter Cluster',
      values: { colorway: 'classic_studio', accentColor: '#FF9E2C', tubeCount: 4, hasWoodenTray: false, tubeLength: 0.40, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'wooden_paint_palette',
    'artist_brush_jar',
    'tabletop_wooden_easel',
    'linseed_oil_bottle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_studio', 'pastel_atelier', 'vivid_pop'], 'classic_studio');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tubeCount = clampInt(options.tubeCount, 3, 7, 5);
  const hasWoodenTray = options.hasWoodenTray !== undefined ? Boolean(options.hasWoodenTray) : true;
  const tubeLength = clamp(options.tubeLength, 0.26, 0.44, 0.34);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, tubeCount, hasWoodenTray, tubeLength, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    classic_studio: {
      wood: '#A67546', darkWood: '#5E3C22', metal: '#CFD8E2', brass: '#D4A24C',
      cap: '#2D323A', paper: '#F6F0E2', ceramic: '#F4F6F8', hero: '#D93B43',
      pigments: ['#2F6FD6', '#F0B429', '#2E8B57', '#C2592B', '#7A49A5', '#36A3B8']
    },
    pastel_atelier: {
      wood: '#C8A57E', darkWood: '#846042', metal: '#DCE2E8', brass: '#DFB668',
      cap: '#48505C', paper: '#FFF9F0', ceramic: '#F8FAFC', hero: '#FF758F',
      pigments: ['#72A8E8', '#F7D070', '#6EC49C', '#F2A374', '#B58DE0', '#70D0D6']
    },
    vivid_pop: {
      wood: '#8D5B34', darkWood: '#4A2E1B', metal: '#C4D0DC', brass: '#E3B04B',
      cap: '#232830', paper: '#F9F4E8', ceramic: '#FFFFFF', hero: '#FF3B6B',
      pigments: ['#1E7BFF', '#FFD026', '#2AC769', '#FF7A26', '#9B4DFF', '#00C8E8']
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_studio;
  const heroHex = resolveHex(accentColor, pal.hero);

  const S = scaleVal;
  const rTube = 0.026 * S;
  const rNeck = 0.0095 * S;
  const rCap = 0.0145 * S;
  const rDish = 0.064 * S;
  const rSwirl = 0.0085 * S;
  const rRivet = 0.0055 * S;

  const bodyLen = tubeLength * S;
  const crimpLen = 0.026 * S;
  const neckLen = 0.018 * S;
  const capLen = 0.032 * S;
  const rowCount = tubeCount - 1;
  const tubePitchX = 2.0 * rTube + 0.018 * S;
  const rowSpanW = Math.max(0.22 * S, (rowCount - 1) * tubePitchX + 2.0 * rTube);

  const footH = hasWoodenTray ? 0.018 * S : 0;
  const trayH = hasWoodenTray ? 0.056 * S : 0;
  const trayWall = 0.022 * S;
  const trayFloorThick = hasWoodenTray ? trayH * 0.36 : 0;
  const baseY = footH + trayFloorThick;
  const trayW = Math.max(rowSpanW + 0.14 * S, bodyLen + 0.16 * S);
  const trayD = bodyLen + 0.22 * S;
  const rowZ = -0.055 * S;
  const heroZ = bodyLen * 0.42 + 0.045 * S;
  const dishX = trayW * 0.26;
  const dishZ = heroZ + 0.018 * S;

  const L = strictLayout({
    S, rTube, rNeck, rCap, rDish, rSwirl, rRivet,
    bodyLen, crimpLen, neckLen, capLen, rowCount, tubePitchX, rowSpanW,
    footH, trayH, trayWall, trayFloorThick, baseY, trayW, trayD,
    rowZ, heroZ, dishX, dishZ, hasWoodenTray: hasWoodenTray ? 1 : 0, tubeCount
  });

  const matWood = makeMat('mat_tray_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
  });
  const matMetal = makeMat('mat_tube_aluminum', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCap = makeMat('mat_cap_plastic', 'secondary_trim', {
    color: pal.cap, roughness: 0.44, metalness: 0.04, microKind: 'knurled_grip'
  });
  const matPaper = makeMat('mat_label_paper', 'primary_surface', {
    color: pal.paper, roughness: 0.86, metalness: 0.0, microKind: 'cloth'
  });
  const matCeramic = makeMat('mat_ceramic_dish', 'primary_surface', {
    color: pal.ceramic, roughness: 0.16, metalness: 0.04
  });
  const matHeroPigment = makeMat('mat_hero_pigment', 'emissive_core', {
    color: heroHex, roughness: 0.12, metalness: 0.08,
    emissive: heroHex, emissiveIntensity: nightMode ? 1.25 : 0.06,
    dayEmissive: heroHex, dayEmissiveIntensity: 0.06,
    nightEmissive: heroHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  const matPigments = pal.pigments.map((hex, i) =>
    makeMat(`mat_pigment_${i}`, 'cloth_accent', { color: hex, roughness: 0.18, metalness: 0.04 })
  );

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_studio;
    const hHex = rHex(applied.accentColor, p.hero);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
    if (matByName.mat_dark_wood) matByName.mat_dark_wood.color.set(p.darkWood);
    if (matByName.mat_tube_aluminum) matByName.mat_tube_aluminum.color.set(p.metal);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_cap_plastic) matByName.mat_cap_plastic.color.set(p.cap);
    if (matByName.mat_label_paper) matByName.mat_label_paper.color.set(p.paper);
    if (matByName.mat_ceramic_dish) matByName.mat_ceramic_dish.color.set(p.ceramic);
    for (let i = 0; i < p.pigments.length; i++) {
      if (matByName[`mat_pigment_${i}`]) matByName[`mat_pigment_${i}`].color.set(p.pigments[i]);
    }
    if (matByName.mat_hero_pigment) {
      matByName.mat_hero_pigment.color.set(hHex);
      setDayEmissive(matByName.mat_hero_pigment, hHex, 0.06);
      setNightEmissive(matByName.mat_hero_pigment, hHex, 1.25);
    }
  });

  const sharedTubeBodyGeo = makeLoftSurface(
    [
      [0, 0, -L.bodyLen * 0.5],
      [0, 0, -L.bodyLen * 0.30],
      [0, 0, -L.bodyLen * 0.04],
      [0, 0, L.bodyLen * 0.30],
      [0, 0, L.bodyLen * 0.44],
      [0, 0, L.bodyLen * 0.50]
    ],
    [
      { t: 0.00, profile: 'circle', scaleX: L.rTube * 1.46, scaleY: L.rTube * 0.22 },
      { t: 0.20, profile: 'circle', scaleX: L.rTube * 1.24, scaleY: L.rTube * 0.70 },
      { t: 0.48, profile: 'circle', scaleX: L.rTube * 1.02, scaleY: L.rTube * 0.98 },
      { t: 0.80, profile: 'circle', scaleX: L.rTube * 0.98, scaleY: L.rTube * 0.98 },
      { t: 0.94, profile: 'circle', scaleX: L.rTube * 0.58, scaleY: L.rTube * 0.58 },
      { t: 1.00, profile: 'circle', scaleX: L.rTube * 0.38, scaleY: L.rTube * 0.38 }
    ],
    { tubularSeg: 10, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
  );

  const sharedLabelGeo = makeLoftSurface(
    [[0, 0, -L.bodyLen * 0.14], [0, 0, L.bodyLen * 0.16]],
    [
      { t: 0.0, profile: 'circle', scaleX: L.rTube * 1.07, scaleY: L.rTube * 1.04 },
      { t: 1.0, profile: 'circle', scaleX: L.rTube * 1.04, scaleY: L.rTube * 1.04 }
    ],
    { tubularSeg: 4, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
  );

  const sharedBandGeo = makeLoftSurface(
    [[0, 0, L.bodyLen * 0.18], [0, 0, L.bodyLen * 0.30]],
    [
      { t: 0.0, profile: 'circle', scaleX: L.rTube * 1.05, scaleY: L.rTube * 1.05 },
      { t: 1.0, profile: 'circle', scaleX: L.rTube * 1.02, scaleY: L.rTube * 1.02 }
    ],
    { tubularSeg: 3, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
  );

  const sharedCrimpGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.rTube * 2.98, L.rTube * 0.44, L.crimpLen, 0.0035 * S, 1, 2.4)
  );
  const sharedCrimpFoldGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.rTube * 2.90, L.rTube * 0.56, L.crimpLen * 0.34, 0.0025 * S, 1, 2.6)
  );

  const sharedNeckGeo = makeLatheProfile([
    [0, 0],
    [L.rNeck * 1.25, 0],
    [L.rNeck * 1.15, L.neckLen * 0.25],
    [L.rNeck, L.neckLen * 0.35],
    [L.rNeck * 1.08, L.neckLen * 0.55],
    [L.rNeck * 0.96, L.neckLen * 0.72],
    [L.rNeck * 1.06, L.neckLen * 0.88],
    [L.rNeck * 0.88, L.neckLen],
    [0, L.neckLen]
  ], 12);

  const sharedCapGeo = makeLatheProfile([
    [0, 0],
    [L.rCap * 1.06, 0],
    [L.rCap * 1.06, L.capLen * 0.18],
    [L.rCap * 0.98, L.capLen * 0.24],
    [L.rCap * 0.92, L.capLen * 0.88],
    [L.rCap * 0.72, L.capLen],
    [0, L.capLen]
  ], 8);

  let trayMesh = null;
  if (hasWoodenTray) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayWall, L.trayH * 0.64, 0.008 * S, { upAxis: '+y' });
    trayMesh = markNamedPart(makeMesh('artist_wood_tray', trayGeo, matWood));
    trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0.03 * S);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.footH, 0.052 * S, 0.006 * S, 1, 2.8));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.trayH + 0.006 * S, 0.032 * S, 0.005 * S, 1, 3.0));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDarkWood);
        foot.position.set(sx * (L.trayW * 0.5 - 0.038 * S), L.footH * 0.5, 0.03 * S + sz * (L.trayD * 0.5 - 0.038 * S));
        animGroup.add(foot);

        const bracket = makeMesh(`tray_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matBrass);
        bracket.position.set(sx * (L.trayW * 0.5 - 0.008 * S), L.footH + L.trayH * 0.5, 0.03 * S + sz * (L.trayD * 0.5 - 0.008 * S));
        animGroup.add(bracket);

        const rivet = makeMesh(`tray_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.trayW * 0.5 - 0.006 * S), L.footH + L.trayH * 0.72, 0.03 * S + sz * (L.trayD * 0.5 + 0.007 * S));
        animGroup.add(rivet);
      }

      const handleGeo = makeTaperedTube(
        [
          [0, 0, -0.048 * S],
          [sx * 0.022 * S, 0, -0.042 * S],
          [sx * 0.026 * S, 0, 0],
          [sx * 0.022 * S, 0, 0.042 * S],
          [0, 0, 0.048 * S]
        ],
        0.0055 * S, 8, 8
      );
      const handle = makeMesh(`tray_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matBrass);
      handle.position.set(sx * (L.trayW * 0.5 - 0.004 * S), L.footH + L.trayH * 0.55, 0.03 * S);
      animGroup.add(handle);
      handleGeo.dispose();
    }
    footGeo.dispose(); bracketGeo.dispose(); rivetGeo.dispose();

    const knifeGroup = makeGroup('palette_knife_group');
    knifeGroup.position.set(-L.trayW * 0.36, L.footH + L.trayH + 0.006 * S, -L.trayD * 0.24);
    knifeGroup.rotation.set(0, 0.35, 0);
    const kHandleGeo = makeLatheProfile([
      [0, -0.055 * S], [0.008 * S, -0.050 * S], [0.011 * S, -0.015 * S],
      [0.0085 * S, 0.035 * S], [0.006 * S, 0.045 * S], [0, 0.045 * S]
    ], 10);
    const kHandle = makeMesh('palette_knife_handle', kHandleGeo, matDarkWood);
    kHandle.rotation.x = Math.PI * 0.5;
    knifeGroup.add(kHandle);
    kHandleGeo.dispose();

    const kFerruleGeo = makeLatheProfile([
      [0, 0], [0.0075 * S, 0], [0.0075 * S, 0.016 * S], [0, 0.016 * S]
    ], 10);
    const kFerrule = makeMesh('palette_knife_ferrule', kFerruleGeo, matBrass);
    kFerrule.rotation.x = Math.PI * 0.5;
    kFerrule.position.set(0, 0, 0.042 * S);
    knifeGroup.add(kFerrule);
    kFerruleGeo.dispose();

    const kBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.004 * S, 0], [0.004 * S, 0], [0.012 * S, 0.045 * S], [0.008 * S, 0.085 * S], [0, 0.105 * S], [-0.008 * S, 0.085 * S], [-0.012 * S, 0.045 * S]],
      0.003 * S, 0.001 * S, { axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 1 }
    ));
    const kBlade = makeMesh('palette_knife_blade', kBladeGeo, matMetal);
    kBlade.position.set(0, -0.002 * S, 0.056 * S);
    knifeGroup.add(kBlade);
    kBladeGeo.dispose();
    animGroup.add(knifeGroup);

    const matTrayPlaque = makeCanvasDecal('mat_tray_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3B2818';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#F6E6C2';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ATELIER FINE OIL', w * 0.5, h * 0.5, w - 32);
    }, { width: 256, height: 64, roughness: 0.34, metalness: 0.22 });
    mountSurfaceDecal('tray_front_plaque', trayMesh, matTrayPlaque, [0.16 * S, 0.036 * S], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  for (let i = 0; i < L.rowCount; i++) {
    const tGroup = makeGroup(`oil_tube_${i + 1}`);
    const xPos = (i - (L.rowCount - 1) * 0.5) * L.tubePitchX;
    const zJitter = (rand() - 0.5) * 0.018 * S;
    const yawJitter = (rand() - 0.5) * 0.055;
    tGroup.position.set(xPos, L.baseY + L.rTube - 0.002 * S, L.rowZ + zJitter);
    tGroup.rotation.set(0, yawJitter, 0);

    const pMat = matPigments[i % matPigments.length];
    const body = markNamedPart(makeMesh(`tube_${i + 1}_body`, sharedTubeBodyGeo, matMetal));
    tGroup.add(body);

    const label = makeMesh(`tube_${i + 1}_label`, sharedLabelGeo, matPaper);
    tGroup.add(label);

    const band = makeMesh(`tube_${i + 1}_band`, sharedBandGeo, pMat);
    tGroup.add(band);

    const crimp = makeMesh(`tube_${i + 1}_crimp`, sharedCrimpGeo, matMetal);
    crimp.position.set(0, 0, -L.bodyLen * 0.5 - L.crimpLen * 0.38);
    tGroup.add(crimp);

    const crimpFold = makeMesh(`tube_${i + 1}_crimp_fold`, sharedCrimpFoldGeo, matMetal);
    crimpFold.position.set(0, 0, -L.bodyLen * 0.5 - L.crimpLen * 0.72);
    tGroup.add(crimpFold);

    const neck = makeMesh(`tube_${i + 1}_neck`, sharedNeckGeo, matMetal);
    neck.rotation.x = Math.PI * 0.5;
    neck.position.set(0, 0, L.bodyLen * 0.5 - 0.004 * S);
    tGroup.add(neck);

    const cap = makeMesh(`tube_${i + 1}_cap`, sharedCapGeo, matCap);
    cap.rotation.x = Math.PI * 0.5;
    cap.position.set(0, 0, L.bodyLen * 0.5 + L.neckLen * 0.35);
    tGroup.add(cap);

    animGroup.add(tGroup);
  }

  const heroGroup = makeGroup('hero_uncapped_tube');
  heroGroup.position.set(-L.trayW * 0.14, L.baseY + L.rTube - 0.002 * S, L.heroZ);
  heroGroup.rotation.set(0, Math.PI * 0.5 - 0.18, 0);

  const heroBody = markNamedPart(makeMesh('hero_tube_body', sharedTubeBodyGeo, matMetal));
  heroGroup.add(heroBody);
  const heroLabel = markNamedPart(makeMesh('hero_tube_label', sharedLabelGeo, matPaper));
  heroGroup.add(heroLabel);
  const heroBand = makeMesh('hero_tube_band', sharedBandGeo, matHeroPigment);
  heroGroup.add(heroBand);

  const heroCrimp = makeMesh('hero_tube_crimp', sharedCrimpGeo, matMetal);
  heroCrimp.position.set(0, 0, -L.bodyLen * 0.5 - L.crimpLen * 0.38);
  heroGroup.add(heroCrimp);
  const heroCrimpFold = makeMesh('hero_tube_crimp_fold', sharedCrimpFoldGeo, matMetal);
  heroCrimpFold.position.set(0, 0, -L.bodyLen * 0.5 - L.crimpLen * 0.72);
  heroGroup.add(heroCrimpFold);

  const heroNeck = makeMesh('hero_tube_neck', sharedNeckGeo, matMetal);
  heroNeck.rotation.x = Math.PI * 0.5;
  heroNeck.position.set(0, 0, L.bodyLen * 0.5 - 0.004 * S);
  heroGroup.add(heroNeck);
  animGroup.add(heroGroup);

  const matTubeLabelDecal = makeCanvasDecal('mat_hero_tube_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F1E3';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B2E34';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2B2E34';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HUILE NO.1', w * 0.5, h * 0.38, w - 28);
    ctx2d.font = '18px sans-serif';
    ctx2d.fillText('EXTRA FINE 40ML', w * 0.5, h * 0.68, w - 28);
  }, { width: 256, height: 128, roughness: 0.78, metalness: 0.0 });
  mountSurfaceDecal('hero_tube_top_label', heroLabel, matTubeLabelDecal, [L.rTube * 1.45, L.bodyLen * 0.24], {
    face: '+y',
    surfaceOffset: 0.0035 * S,
    conformToSurface: 'auto',
    parent: heroGroup
  });

  const looseCap = markNamedPart(makeMesh('hero_loose_cap', sharedCapGeo, matCap));
  looseCap.position.set(-L.trayW * 0.34, L.baseY, L.heroZ + 0.055 * S);
  looseCap.rotation.set(0, 0.45, 0);
  animGroup.add(looseCap);

  const dishGeo = makeLatheProfile([
    [0, 0],
    [L.rDish * 0.78, 0],
    [L.rDish * 0.98, 0.010 * S],
    [L.rDish, 0.016 * S],
    [L.rDish * 0.88, 0.018 * S],
    [L.rDish * 0.72, 0.008 * S],
    [0, 0.006 * S]
  ], 20);
  const dishMesh = markNamedPart(makeMesh('ceramic_mixing_dish', dishGeo, matCeramic));
  dishMesh.position.set(L.dishX, L.baseY, L.dishZ);
  animGroup.add(dishMesh);
  dishGeo.dispose();

  const nozzleTipX = -L.trayW * 0.14 + Math.cos(0.18) * (L.bodyLen * 0.5 + L.neckLen * 0.85);
  const nozzleTipZ = L.heroZ + Math.sin(0.18) * (L.bodyLen * 0.5 + L.neckLen * 0.85);
  const swirlY = L.baseY + 0.012 * S;
  const swirlGeo = makeTaperedTube(
    [
      [nozzleTipX - 0.004 * S, L.baseY + L.rTube - 0.002 * S, nozzleTipZ],
      [(nozzleTipX + L.dishX) * 0.5, L.baseY + L.rTube * 0.65, (nozzleTipZ + L.dishZ) * 0.5],
      [L.dishX - 0.014 * S, swirlY + 0.004 * S, L.dishZ - 0.008 * S],
      [L.dishX + 0.018 * S, swirlY + 0.002 * S, L.dishZ - 0.014 * S],
      [L.dishX + 0.022 * S, swirlY + 0.002 * S, L.dishZ + 0.016 * S],
      [L.dishX - 0.012 * S, swirlY + 0.005 * S, L.dishZ + 0.018 * S],
      [L.dishX - 0.002 * S, swirlY + 0.011 * S, L.dishZ + 0.002 * S]
    ],
    [L.rSwirl * 0.72, L.rSwirl * 0.95, L.rSwirl * 1.15, L.rSwirl * 1.18, L.rSwirl * 1.05, L.rSwirl * 0.82, L.rSwirl * 0.42],
    18, 10, { capEnds: true }
  );
  const swirlMesh = markNamedPart(makeMesh('squeezed_oil_paint_swirl', swirlGeo, matHeroPigment));
  animGroup.add(swirlMesh);
  swirlGeo.dispose();

  const secondaryDabGeo = makeTaperedTube(
    [
      [L.dishX - 0.032 * S, swirlY, L.dishZ + 0.018 * S],
      [L.dishX - 0.024 * S, swirlY + 0.004 * S, L.dishZ + 0.028 * S],
      [L.dishX - 0.018 * S, swirlY + 0.002 * S, L.dishZ + 0.024 * S]
    ],
    [0.007 * S, 0.009 * S, 0.004 * S], 8, 8, { capEnds: true }
  );
  const secondaryDab = makeMesh('dish_secondary_pigment_dab', secondaryDabGeo, matPigments[1]);
  animGroup.add(secondaryDab);
  secondaryDabGeo.dispose();

  sharedTubeBodyGeo.dispose();
  sharedLabelGeo.dispose();
  sharedBandGeo.dispose();
  sharedCrimpGeo.dispose();
  sharedCrimpFoldGeo.dispose();
  sharedNeckGeo.dispose();
  sharedCapGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.baseY + L.rTube * 2.05, L.rowZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.dishX, L.baseY + 0.018 * S, L.dishZ], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.trayW * 0.34, L.baseY, -L.trayD * 0.28], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_oil_paint_tubes',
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