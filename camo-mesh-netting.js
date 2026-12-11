// Asset: camo_mesh_netting | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Tactical field camouflage mesh netting canopy with telescoping poles, guy-lines, scrim foliage, lantern, and optional supply cache.

export const meta = {
  id: 'camo_mesh_netting',
  name: 'Camo Mesh Netting',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'cover_shelter', 'field_camp', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'camo', 'netting', 'shelter', 'tactical', 'canopy', 'field'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front ground approach into the open camo shelter bay',
    interior_socket: 'Shaded central floor area beneath the camo canopy for crates or gear',
    top_stack: 'Ridge crest anchor above the center spreader for beacons or foliage',
    slot_1: 'Secondary interior floor slot on the front-right side of the shelter'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'woodland_olive',
      options: ['woodland_olive', 'desert_sand', 'arctic_frost']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canopySpan: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.0,
      max: 3.6,
      step: 0.2
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.1,
      min: 1.7,
      max: 2.5,
      step: 0.1
    },
    hasSideCurtains: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSupplyCache: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Woodland Field Canopy',
      values: { colorway: 'woodland_olive', accentColor: '', canopySpan: 2.8, poleHeight: 2.1, hasSideCurtains: true, hasSupplyCache: true, nightMode: false }
    },
    compact_min: {
      label: 'Compact Recon Blind',
      values: { colorway: 'woodland_olive', accentColor: '', canopySpan: 2.0, poleHeight: 1.7, hasSideCurtains: false, hasSupplyCache: false, nightMode: false }
    },
    grand_max: {
      label: 'Command Outpost Shelter',
      values: { colorway: 'desert_sand', accentColor: '', canopySpan: 3.6, poleHeight: 2.5, hasSideCurtains: true, hasSupplyCache: true, nightMode: false }
    },
    night_or_state: {
      label: 'Night Recon Camp',
      values: { colorway: 'arctic_frost', accentColor: '#FF9E2C', canopySpan: 2.6, poleHeight: 2.0, hasSideCurtains: true, hasSupplyCache: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open-Air Desert Shade',
      values: { colorway: 'desert_sand', accentColor: '#00E5FF', canopySpan: 3.2, poleHeight: 2.3, hasSideCurtains: false, hasSupplyCache: true, nightMode: false }
    }
  },
  relatedAssets: [
    'field_supply_crate',
    'tactical_sandbag_wall',
    'folding_camp_cot',
    'portable_radio_station'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    makeSmoothBlob, makeCurvedPatch, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['woodland_olive', 'desert_sand', 'arctic_frost'], 'woodland_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canopySpan = clamp(options.canopySpan, 2.0, 3.6, 2.8);
  const poleHeight = clamp(options.poleHeight, 1.7, 2.5, 2.1);
  const hasSideCurtains = options.hasSideCurtains !== undefined ? Boolean(options.hasSideCurtains) : true;
  const hasSupplyCache = options.hasSupplyCache !== undefined ? Boolean(options.hasSupplyCache) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, canopySpan, poleHeight, hasSideCurtains, hasSupplyCache, nightMode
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
    woodland_olive: {
      netTint: '#6B7F4E',
      scrimA: '#4E6338',
      scrimB: '#7D6A49',
      scrimC: '#3D4F2E',
      pole: '#4A5248',
      hardware: '#C99846',
      cord: '#3A3E36',
      crate: '#5B6844',
      sandbag: '#B9A57C',
      glow: '#FF9E2C'
    },
    desert_sand: {
      netTint: '#C8B084',
      scrimA: '#B09262',
      scrimB: '#8E734B',
      scrimC: '#D6C39A',
      pole: '#6D6558',
      hardware: '#D4A24C',
      cord: '#5A4D3C',
      crate: '#9B845B',
      sandbag: '#D1BC93',
      glow: '#FF9E2C'
    },
    arctic_frost: {
      netTint: '#D8E3EA',
      scrimA: '#BCCAD4',
      scrimB: '#8D9CA8',
      scrimC: '#E8F0F5',
      pole: '#55606B',
      hardware: '#B8C4D0',
      cord: '#46505A',
      crate: '#7B8A96',
      sandbag: '#CBD4DC',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.woodland_olive;
  const glowHex = resolveHex(accentColor, pal.glow);

  const halfW = canopySpan * 0.5;
  const halfD = canopySpan * 0.42;
  const ridgeRise = 0.34 + (canopySpan - 2.0) * 0.08;
  const ridgeY = poleHeight + ridgeRise;
  const rPole = 0.028;
  const rPoleInner = 0.021;
  const rCap = 0.072;
  const footH = 0.036;
  const stakeOut = 0.42;
  const slopeLen = Math.hypot(halfW + 0.06, ridgeRise);
  const slopeAngle = Math.atan2(ridgeRise, halfW + 0.06);
  const L = strictLayout({
    canopySpan, poleHeight, halfW, halfD, ridgeRise, ridgeY,
    rPole, rPoleInner, rCap, footH, stakeOut, slopeLen, slopeAngle,
    hasSideCurtains: hasSideCurtains ? 1 : 0,
    hasSupplyCache: hasSupplyCache ? 1 : 0
  });

  const matNetting = makeCanvasDecal('mat_camo_netting', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#D9DEC8';
    ctx2d.fillRect(0, 0, w, h);

    const patches = [
      { color: '#B4BC9C', count: 38, rx: 52, ry: 30 },
      { color: '#8A9276', count: 32, rx: 44, ry: 26 },
      { color: '#F0EFE2', count: 24, rx: 38, ry: 22 }
    ];
    let s = 1337;
    const nextR = () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
    for (const grp of patches) {
      ctx2d.fillStyle = grp.color;
      for (let i = 0; i < grp.count; i++) {
        const cx = nextR() * w;
        const cy = nextR() * h;
        const a = nextR() * Math.PI;
        const rx = grp.rx * (0.65 + nextR() * 0.7);
        const ry = grp.ry * (0.6 + nextR() * 0.7);
        ctx2d.save();
        ctx2d.translate(cx, cy);
        ctx2d.rotate(a);
        ctx2d.beginPath();
        ctx2d.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.restore();
      }
    }

    ctx2d.globalCompositeOperation = 'destination-out';
    for (let row = 0; row < 11; row++) {
      for (let col = 0; col < 11; col++) {
        const cx = ((col + (row % 2) * 0.5) / 11) * w + (nextR() - 0.5) * 14;
        const cy = ((row + 0.5) / 11) * h + (nextR() - 0.5) * 12;
        if (cx < 22 || cx > w - 22 || cy < 22 || cy > h - 22) continue;
        const ang = (nextR() - 0.5) * 0.9;
        const rw = 10 + nextR() * 9;
        const rh = 4.5 + nextR() * 4.5;
        ctx2d.save();
        ctx2d.translate(cx, cy);
        ctx2d.rotate(ang);
        ctx2d.beginPath();
        ctx2d.moveTo(-rw, 0);
        ctx2d.quadraticCurveTo(0, -rh * 1.45, rw, 0);
        ctx2d.quadraticCurveTo(0, rh * 1.1, -rw, 0);
        ctx2d.fill();
        ctx2d.restore();
      }
    }
    ctx2d.globalCompositeOperation = 'source-over';

    ctx2d.strokeStyle = 'rgba(54, 58, 48, 0.72)';
    ctx2d.lineWidth = 2.2;
    const step = 32;
    for (let x = -h; x < w + h; x += step) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + h, h);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(x + h, 0);
      ctx2d.lineTo(x, h);
      ctx2d.stroke();
    }
  }, {
    width: 512, height: 512, tint: pal.netTint,
    roughness: 0.88, metalness: 0.02,
    alphaTest: 0.35, transparent: false, doubleSide: true
  });

  const matScrimA = makeMat('mat_camo_scrim_a', 'primary_surface', {
    color: pal.scrimA, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matScrimB = makeMat('mat_camo_scrim_b', 'cloth_accent', {
    color: pal.scrimB, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matScrimC = makeMat('mat_camo_scrim_c', 'cloth_accent', {
    color: pal.scrimC, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matPole = makeMat('mat_pole_metal', 'metal_hardware', {
    color: pal.pole, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matHardware = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCord = makeMat('mat_guy_cord', 'secondary_trim', {
    color: pal.cord, roughness: 0.78, metalness: 0.04, microKind: 'woven_basket'
  });
  const matCrate = makeMat('mat_supply_crate', 'wood_natural', {
    color: pal.crate, roughness: 0.70, metalness: 0.05, microKind: 'panel_lines'
  });
  const matSandbag = makeMat('mat_sandbag', 'cloth_accent', {
    color: pal.sandbag, roughness: 0.90, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D9F2FF', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, renderOrder: 6
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.woodland_olive;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_camo_netting) matByName.mat_camo_netting.color.set(p.netTint);
    if (matByName.mat_camo_scrim_a) matByName.mat_camo_scrim_a.color.set(p.scrimA);
    if (matByName.mat_camo_scrim_b) matByName.mat_camo_scrim_b.color.set(p.scrimB);
    if (matByName.mat_camo_scrim_c) matByName.mat_camo_scrim_c.color.set(p.scrimC);
    if (matByName.mat_pole_metal) matByName.mat_pole_metal.color.set(p.pole);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.hardware);
    if (matByName.mat_guy_cord) matByName.mat_guy_cord.color.set(p.cord);
    if (matByName.mat_supply_crate) matByName.mat_supply_crate.color.set(p.crate);
    if (matByName.mat_sandbag) matByName.mat_sandbag.color.set(p.sandbag);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.18);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.55);
    }
  });

  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.088, 0], [0.092, 0.012], [0.068, L.footH], [0.036, L.footH + 0.018], [0, L.footH + 0.018]
  ], 12));
  const lowerPoleH = L.poleHeight * 0.56;
  const upperPoleH = L.poleHeight - lowerPoleH;
  const lowerPoleGeo = makeLatheProfile([
    [0, 0], [L.rPole, 0], [L.rPole, lowerPoleH], [0, lowerPoleH]
  ], 10);
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPole * 1.48, 0], [L.rPole * 1.55, 0.02], [L.rPole * 1.55, 0.075], [L.rPole * 1.38, 0.095], [0, 0.095]
  ], 12));
  const upperPoleGeo = makeLatheProfile([
    [0, 0], [L.rPoleInner, 0], [L.rPoleInner, upperPoleH], [0, upperPoleH]
  ], 10);
  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPoleInner * 1.35, 0], [L.rCap, 0.022], [L.rCap * 0.82, 0.048], [0.025, 0.062], [0, 0.065]
  ], 12));
  const tensionerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034, 0.058, 0.022, 0.006, 1, 2.8));
  const grommetGeo = new THREE.TorusGeometry(0.032, 0.008, 6, 12);

  const cornerCoords = [
    { tag: 'fl', sx: -1, sz: 1 },
    { tag: 'fr', sx: 1, sz: 1 },
    { tag: 'bl', sx: -1, sz: -1 },
    { tag: 'br', sx: 1, sz: -1 }
  ];

  for (const c of cornerCoords) {
    const px = c.sx * L.halfW;
    const pz = c.sz * L.halfD;

    const foot = makeMesh(`pole_foot_${c.tag}`, footGeo, matCord);
    foot.position.set(px, 0, pz);
    animGroup.add(foot);

    const lowPole = markNamedPart(makeMesh(`support_pole_${c.tag}`, lowerPoleGeo, matPole));
    lowPole.position.set(px, L.footH * 0.65, pz);
    animGroup.add(lowPole);

    const collar = makeMesh(`pole_collar_${c.tag}`, collarGeo, matHardware);
    collar.position.set(px, L.footH * 0.65 + lowerPoleH - 0.03, pz);
    animGroup.add(collar);

    const upPole = makeMesh(`pole_upper_${c.tag}`, upperPoleGeo, matPole);
    upPole.position.set(px, L.footH * 0.65 + lowerPoleH, pz);
    animGroup.add(upPole);

    const cap = makeMesh(`pole_cap_${c.tag}`, capGeo, matHardware);
    cap.position.set(px, L.poleHeight - 0.01, pz);
    animGroup.add(cap);

    const grommet = makeMesh(`corner_grommet_${c.tag}`, grommetGeo, matHardware);
    grommet.rotation.x = Math.PI * 0.5;
    grommet.position.set(px, L.poleHeight - 0.025, pz);
    animGroup.add(grommet);

    const stBaseX = px + c.sx * L.stakeOut;
    const stBaseZ = pz + c.sz * L.stakeOut;
    const stTopX = stBaseX + c.sx * 0.06;
    const stTopZ = stBaseZ + c.sz * 0.06;
    makeStrutBetween(`ground_stake_${c.tag}`, [stBaseX, 0.004, stBaseZ], [stTopX, 0.21, stTopZ], [0.011, 0.015], matHardware, {
      embed: 0.0, radialSeg: 8, parent: animGroup
    });

    const anchorTop = [px, L.poleHeight - 0.045, pz];
    const anchorBot = [stTopX - c.sx * 0.01, 0.165, stTopZ - c.sz * 0.01];
    makeStrutBetween(`guy_line_${c.tag}`, anchorTop, anchorBot, [0.007, 0.007], matCord, {
      embed: 0.01, radialSeg: 6, parent: animGroup
    });

    const tSlider = makeMesh(`guy_tensioner_${c.tag}`, tensionerGeo, matHardware);
    tSlider.position.set(
      anchorTop[0] * 0.35 + anchorBot[0] * 0.65,
      anchorTop[1] * 0.35 + anchorBot[1] * 0.65,
      anchorTop[2] * 0.35 + anchorBot[2] * 0.65
    );
    tSlider.lookAt(anchorTop[0], anchorTop[1], anchorTop[2]);
    animGroup.add(tSlider);
  }
  footGeo.dispose(); lowerPoleGeo.dispose(); collarGeo.dispose(); upperPoleGeo.dispose();
  capGeo.dispose(); tensionerGeo.dispose(); grommetGeo.dispose();

  makeStrutBetween('ridge_center_beam', [0, L.ridgeY - 0.025, -L.halfD], [0, L.ridgeY - 0.025, L.halfD], [0.022, 0.022], matPole, {
    embed: 0.02, radialSeg: 8, parent: animGroup
  });
  for (const [zTag, sz] of [['front', 1], ['rear', -1]]) {
    const zPos = sz * L.halfD;
    makeStrutBetween(`rafter_l_${zTag}`, [-L.halfW, L.poleHeight - 0.02, zPos], [0, L.ridgeY - 0.025, zPos], [0.016, 0.016], matPole, {
      embed: 0.018, radialSeg: 8, parent: animGroup
    });
    makeStrutBetween(`rafter_r_${zTag}`, [L.halfW, L.poleHeight - 0.02, zPos], [0, L.ridgeY - 0.025, zPos], [0.016, 0.016], matPole, {
      embed: 0.018, radialSeg: 8, parent: animGroup
    });
    const peakCap = makeMesh(`ridge_cap_${zTag}`, capGeo, matHardware);
    peakCap.position.set(0, L.ridgeY - 0.02, zPos);
    animGroup.add(peakCap);
  }

  const roofSlopeGeo = makeSubdividedSheet(L.slopeLen, L.halfD * 2 + 0.14, 0.016, {
    segX: 10, segY: 8,
    topWidthRatio: 1.0, bottomWidthRatio: 1.02,
    curveZ: -0.055, pleatAmp: 0.018, pleatCount: 4, centered: true
  });
  for (const [sTag, sx] of [['l', -1], ['r', 1]]) {
    const slopeMesh = markNamedPart(makeMesh(`camo_roof_${sTag}`, roofSlopeGeo, matNetting));
    slopeMesh.receiveShadow = false;
    slopeMesh.position.set(sx * (L.halfW * 0.5 + 0.015), L.poleHeight + L.ridgeRise * 0.5 + 0.018, 0);
    slopeMesh.rotation.set(Math.PI * 0.5, 0, 0);
    slopeMesh.rotation.order = 'YXZ';
    slopeMesh.rotation.z = -sx * L.slopeAngle;
    animGroup.add(slopeMesh);
  }
  roofSlopeGeo.dispose();

  const ridgeCoverGeo = makeTaperedTube(
    [[0, L.ridgeY + 0.026, -L.halfD - 0.06], [0, L.ridgeY + 0.032, 0], [0, L.ridgeY + 0.026, L.halfD + 0.06]],
    [0.065, 0.072, 0.065], 10, 8, { profile: 'd_trim', aspect: 0.45, normalHint: [0, 1, 0] }
  );
  const ridgeCover = markNamedPart(makeMesh('camo_ridge_crest', ridgeCoverGeo, matScrimA));
  animGroup.add(ridgeCover);
  ridgeCoverGeo.dispose();

  const perimPts = [
    [-L.halfW, L.poleHeight - 0.015, L.halfD],
    [0, L.ridgeY - 0.015, L.halfD],
    [L.halfW, L.poleHeight - 0.015, L.halfD],
    [L.halfW, L.poleHeight - 0.015, -L.halfD],
    [0, L.ridgeY - 0.015, -L.halfD],
    [-L.halfW, L.poleHeight - 0.015, -L.halfD]
  ];
  const perimRopeGeo = makeTaperedTube(perimPts, 0.013, 24, 6, { closed: true, profile: 'round' });
  const perimRope = makeMesh('canopy_perimeter_cord', perimRopeGeo, matCord);
  animGroup.add(perimRope);
  perimRopeGeo.dispose();

  const frontValanceGeo = makeSubdividedSheet(L.slopeLen * 0.96, 0.24, 0.014, {
    segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.94,
    curveZ: 0.03, pleatAmp: 0.022, pleatCount: 4, centered: false
  });
  for (const [sTag, sx] of [['l', -1], ['r', 1]]) {
    const valMesh = makeMesh(`front_valance_${sTag}`, frontValanceGeo, matNetting);
    valMesh.receiveShadow = false;
    valMesh.position.set(sx * (L.halfW * 0.5), L.poleHeight + L.ridgeRise * 0.5 + 0.01, L.halfD + 0.035);
    valMesh.rotation.z = -sx * L.slopeAngle;
    animGroup.add(valMesh);
  }
  frontValanceGeo.dispose();

  const scrimMats = [matScrimA, matScrimB, matScrimC];
  const scrimTuftGeo = makeCurvedPatch(0.24, 0.16, 0.022, 0.28, 0.18, { segX: 5, segY: 4, oval: 0.72 });
  for (let i = 0; i < 12; i++) {
    const t = (i + 0.5) / 12;
    const zPos = -L.halfD * 0.92 + t * (L.halfD * 1.84);
    const side = i % 2 === 0 ? -1 : 1;
    const fracX = 0.22 + (i % 3) * 0.28;
    const xPos = side * L.halfW * fracX;
    const yPos = L.ridgeY - fracX * L.ridgeRise + 0.034;
    const tuft = makeMesh(`camo_scrim_tuft_${i + 1}`, scrimTuftGeo, scrimMats[i % 3]);
    tuft.position.set(xPos, yPos, zPos);
    tuft.rotation.set(Math.PI * 0.5 + (rand() - 0.5) * 0.18, (rand() - 0.5) * 0.9, -side * L.slopeAngle);
    animGroup.add(tuft);
  }
  scrimTuftGeo.dispose();

  if (hasSideCurtains) {
    const curtainDrop = L.poleHeight * 0.76;
    const sideCurtainGeo = makeSubdividedSheet(L.halfD * 1.96, curtainDrop, 0.015, {
      segX: 10, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 1.06,
      curveZ: 0.08, pleatAmp: 0.032, pleatCount: 5, centered: false
    });
    for (const [sTag, sx] of [['l', -1], ['r', 1]]) {
      const sideCurtain = markNamedPart(makeMesh(`camo_side_curtain_${sTag}`, sideCurtainGeo, matNetting));
      sideCurtain.receiveShadow = false;
      sideCurtain.position.set(sx * (L.halfW + 0.022), L.poleHeight - 0.01, 0);
      sideCurtain.rotation.y = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      animGroup.add(sideCurtain);
    }
    sideCurtainGeo.dispose();

    const rearCurtainGeo = makeSubdividedSheet(L.halfW * 1.96, curtainDrop * 0.94, 0.015, {
      segX: 10, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 1.04,
      curveZ: -0.07, pleatAmp: 0.028, pleatCount: 5, centered: false
    });
    const rearCurtain = markNamedPart(makeMesh('camo_rear_curtain', rearCurtainGeo, matNetting));
    rearCurtain.receiveShadow = false;
    rearCurtain.position.set(0, L.poleHeight - 0.01, -L.halfD - 0.022);
    animGroup.add(rearCurtain);
    rearCurtainGeo.dispose();

    const tieGeo = makeTaperedTube(
      [[-0.04, 0, -0.04], [0.04, 0, -0.04], [0.04, 0, 0.04], [-0.04, 0, 0.04]],
      0.014, 12, 6, { closed: true, profile: 'strap' }
    );
    for (const [sTag, sx] of [['l', -1], ['r', 1]]) {
      const tie = makeMesh(`curtain_tie_${sTag}`, tieGeo, matScrimB);
      tie.position.set(sx * L.halfW, L.poleHeight * 0.46, L.halfD * 0.88);
      animGroup.add(tie);
    }
    tieGeo.dispose();
  }

  const lanternGroup = makeGroup('field_lantern_group');
  const lanternTopY = L.ridgeY - 0.24;
  makeStrutBetween('lantern_cord', [0, L.ridgeY - 0.02, 0], [0, lanternTopY + 0.04, 0], [0.008, 0.008], matCord, {
    embed: 0.012, radialSeg: 6, parent: animGroup
  });

  const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.088, 0], [0.092, 0.018], [0.056, 0.048], [0.026, 0.056], [0, 0.056]
  ], 12));
  const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.072, 0], [0.086, 0.022], [0.082, 0.052], [0, 0.052]
  ], 12));
  const lanternGlassGeo = makeLatheProfile([
    [0, 0], [0.068, 0], [0.072, 0.075], [0.064, 0.145], [0, 0.145]
  ], 12);
  const lanternCoreGeo = makeLatheProfile([
    [0, 0], [0.032, 0.015], [0.038, 0.065], [0.024, 0.11], [0, 0.12]
  ], 10);

  const lCap = makeMesh('lantern_cap', lanternCapGeo, matHardware);
  lCap.position.set(0, lanternTopY - 0.01, 0);
  lanternGroup.add(lCap);

  const lGlass = makeMesh('lantern_glass', lanternGlassGeo, matGlass, false);
  lGlass.position.set(0, lanternTopY - 0.15, 0);
  lanternGroup.add(lGlass);

  const lCore = markNamedPart(makeMesh('lantern_emissive_core', lanternCoreGeo, matLanternCore, false));
  lCore.position.set(0, lanternTopY - 0.135, 0);
  lanternGroup.add(lCore);

  const lBase = makeMesh('lantern_base', lanternBaseGeo, matPole);
  lBase.position.set(0, lanternTopY - 0.195, 0);
  lanternGroup.add(lBase);

  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    const gx = Math.cos(a) * 0.076;
    const gz = Math.sin(a) * 0.076;
    makeStrutBetween(`lantern_guard_${i + 1}`, [gx, lanternTopY - 0.005, gz], [gx, lanternTopY - 0.16, gz], [0.006, 0.006], matHardware, {
      embed: 0.008, radialSeg: 6, parent: lanternGroup
    });
  }
  animGroup.add(lanternGroup);
  lanternCapGeo.dispose(); lanternBaseGeo.dispose(); lanternGlassGeo.dispose(); lanternCoreGeo.dispose();

  let supplyGroup = null;
  if (hasSupplyCache) {
    supplyGroup = makeGroup('field_supply_cache');
    const crateW = 0.68;
    const crateH = 0.36;
    const crateD = 0.44;
    const crateX = -L.halfW * 0.46;
    const crateZ = -L.halfD * 0.42;

    const crateGeo = bakeConvexEdgeHighlight(makeRoundedBox(crateW, crateH, crateD, 0.022, 1, 2.8, 0.96));
    const crateBody = markNamedPart(makeMesh('supply_crate_body', crateGeo, matCrate));
    crateBody.position.set(crateX, crateH * 0.5, crateZ);
    supplyGroup.add(crateBody);
    crateGeo.dispose();

    const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(crateW + 0.024, 0.062, crateD + 0.024, 0.016, 1, 2.8));
    const crateLid = makeMesh('supply_crate_lid', lidGeo, matPole);
    crateLid.position.set(crateX, crateH + 0.022, crateZ);
    supplyGroup.add(crateLid);
    lidGeo.dispose();

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.095, 0.024, 0.006, 1, 3.0));
    for (const [lIdx, sx] of [[1, -1], [2, 1]]) {
      const latch = makeMesh(`crate_latch_${lIdx}`, latchGeo, matHardware);
      latch.position.set(crateX + sx * crateW * 0.28, crateH - 0.01, crateZ + crateD * 0.5 + 0.008);
      supplyGroup.add(latch);
    }
    latchGeo.dispose();

    const matCrateStencil = makeCanvasDecal('mat_crate_stencil', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6D6A8';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#E6D6A8';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('FIELD UNIT 04', w * 0.5, h * 0.5, w - 36);
    }, { width: 256, height: 96, roughness: 0.72, metalness: 0.04, alphaTest: 0.25 });

    mountSurfaceDecal('crate_front_stencil', crateBody, matCrateStencil, [crateW * 0.62, crateH * 0.34], {
      face: '+z',
      offsetUV: [0, -0.02],
      surfaceOffset: 0.0045,
      parent: supplyGroup
    });

    const bagGeo = makeSmoothBlob(0.18, {
      wSeg: 10, hSeg: 7, amp: 0.08, freq: 2.6, scaleX: 1.55, scaleY: 0.52, scaleZ: 0.88, seed: 19
    });
    const bagPositions = [
      { id: 'sandbag_1', x: -L.halfW + 0.14, y: 0.085, z: -L.halfD + 0.16, ry: 0.35 },
      { id: 'sandbag_2', x: -L.halfW + 0.24, y: 0.085, z: -L.halfD + 0.34, ry: -0.25 },
      { id: 'sandbag_3', x: -L.halfW + 0.18, y: 0.21, z: -L.halfD + 0.24, ry: 0.08 },
      { id: 'sandbag_4', x: L.halfW - 0.16, y: 0.085, z: L.halfD - 0.18, ry: -0.45 }
    ];
    for (const bp of bagPositions) {
      const bag = makeMesh(bp.id, bagGeo, matSandbag);
      bag.position.set(bp.x, bp.y, bp.z);
      bag.rotation.y = bp.ry;
      supplyGroup.add(bag);
    }
    bagGeo.dispose();

    const rRoll = 0.115;
    const rollLen = 0.56;
    const rollGeo = makeLatheProfile([
      [0, -rollLen * 0.5], [rRoll * 0.92, -rollLen * 0.5], [rRoll, -rollLen * 0.42],
      [rRoll, rollLen * 0.42], [rRoll * 0.92, rollLen * 0.5], [0, rollLen * 0.5]
    ], 12);
    const spareRoll = markNamedPart(makeMesh('spare_netting_roll', rollGeo, matScrimA));
    spareRoll.rotation.z = Math.PI * 0.5;
    spareRoll.rotation.y = 0.22;
    spareRoll.position.set(L.halfW * 0.36, rRoll, -L.halfD * 0.46);
    supplyGroup.add(spareRoll);
    rollGeo.dispose();

    const strapGeo = new THREE.TorusGeometry(rRoll + 0.008, 0.011, 6, 14);
    for (const [stIdx, sx] of [[1, -0.15], [2, 0.15]]) {
      const strap = makeMesh(`roll_strap_${stIdx}`, strapGeo, matCord);
      strap.rotation.y = Math.PI * 0.5 + 0.22;
      strap.position.set(
        L.halfW * 0.36 + Math.cos(0.22) * sx,
        rRoll,
        -L.halfD * 0.46 - Math.sin(0.22) * sx
      );
      supplyGroup.add(strap);
    }
    strapGeo.dispose();

    animGroup.add(supplyGroup);
  }

  addSocket('front_entry', animGroup, [0, 0, L.halfD], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, 0, 0.12], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'character_rider']
  });
  addSocket('top_stack', animGroup, [0, L.ridgeY + 0.04, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.halfW * 0.34, 0, L.halfD * 0.24], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_canopy_roof',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.poleHeight + L.ridgeRise * 0.5, 0],
    halfExtents: [L.halfW + 0.08, L.ridgeRise * 0.55 + 0.06, L.halfD + 0.08],
    layer: 'prop'
  });
  addCollider({
    name: 'col_side_left',
    type: 'box',
    parentNode: animGroup,
    center: [-L.halfW, L.poleHeight * 0.5, 0],
    halfExtents: [0.12, L.poleHeight * 0.5, L.halfD + 0.08],
    layer: 'prop'
  });
  addCollider({
    name: 'col_side_right',
    type: 'box',
    parentNode: animGroup,
    center: [L.halfW, L.poleHeight * 0.5, 0],
    halfExtents: [0.12, L.poleHeight * 0.5, L.halfD + 0.08],
    layer: 'prop'
  });
  if (supplyGroup) {
    addAutoCollider(supplyGroup, {
      name: 'col_supply_cache',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}