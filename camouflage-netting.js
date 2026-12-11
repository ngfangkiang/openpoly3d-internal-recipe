// Asset: camouflage_netting | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Tactical draped camouflage netting shelter with telescoping poles, guy-lines, stakes, and optional field gear.

export const meta = {
  id: 'camouflage_netting',
  name: 'Camouflage Netting',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'cover_shelter', 'customizable_colorway', 'night_beacon'],
  sceneTags: ['camping', 'outdoor', 'camouflage', 'netting', 'tactical', 'shelter', 'canopy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Open ground space beneath the camouflage canopy for gear or field equipment',
    slot_1: 'Top of the tucked supply crate (or inner floor spot) for placing radios or lanterns',
    front_entry: 'Front approach marker at the open +Z shelter entrance',
    top_stack: 'Apex of the center canopy spreader for status markers or signal beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'woodland_olive',
      options: ['woodland_olive', 'desert_tan', 'arctic_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canopySpan: {
      type: 'number',
      group: 'proportion',
      default: 2.4,
      min: 1.8,
      max: 3.2,
      step: 0.1
    },
    canopyHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.4,
      max: 2.4,
      step: 0.05
    },
    hasFieldGear: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideDrape: {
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
      label: 'Woodland Recon Canopy',
      values: {
        colorway: 'woodland_olive',
        accentColor: '',
        canopySpan: 2.4,
        canopyHeight: 1.85,
        hasFieldGear: true,
        hasSideDrape: true,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Minimal Scout Tarp',
      values: {
        colorway: 'woodland_olive',
        accentColor: '',
        canopySpan: 1.8,
        canopyHeight: 1.45,
        hasFieldGear: false,
        hasSideDrape: false,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Desert Command Shelter',
      values: {
        colorway: 'desert_tan',
        accentColor: '',
        canopySpan: 3.2,
        canopyHeight: 2.35,
        hasFieldGear: true,
        hasSideDrape: true,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Ops Signal Post',
      values: {
        colorway: 'arctic_slate',
        accentColor: '#FF9E2C',
        canopySpan: 2.5,
        canopyHeight: 1.95,
        hasFieldGear: true,
        hasSideDrape: true,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Open-Side Desert Shade',
      values: {
        colorway: 'desert_tan',
        accentColor: '#00E5FF',
        canopySpan: 2.8,
        canopyHeight: 2.05,
        hasFieldGear: true,
        hasSideDrape: false,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'tactical_supply_crate',
    'sandbag_barricade_wall',
    'portable_field_radio',
    'folding_camp_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
    makeFlaredRoof, evalFlaredRoofY, makeCurvedPatch, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['woodland_olive', 'desert_tan', 'arctic_slate'], 'woodland_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canopySpan = clamp(options.canopySpan, 1.8, 3.2, 2.4);
  const canopyHeight = clamp(options.canopyHeight, 1.4, 2.4, 1.85);
  const hasFieldGear = options.hasFieldGear !== undefined ? Boolean(options.hasFieldGear) : true;
  const hasSideDrape = options.hasSideDrape !== undefined ? Boolean(options.hasSideDrape) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, canopySpan, canopyHeight, hasFieldGear, hasSideDrape, nightMode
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
      netBase: '#4B5D38',
      scrimA: '#334628',
      scrimB: '#7A6844',
      crate: '#465239',
      burlap: '#9E8762',
      rope: '#634A32',
      pole: '#4A525A',
      steel: '#323840',
      brass: '#D4A24C',
      beacon: '#FF9E2C'
    },
    desert_tan: {
      netBase: '#B69A6B',
      scrimA: '#8E734B',
      scrimB: '#D2BC92',
      crate: '#8C7858',
      burlap: '#BBA37C',
      rope: '#6E5538',
      pole: '#635B50',
      steel: '#3C3935',
      brass: '#D8AA52',
      beacon: '#FF9E2C'
    },
    arctic_slate: {
      netBase: '#C8D3DC',
      scrimA: '#7F8E9B',
      scrimB: '#E6EEF4',
      crate: '#55616E',
      burlap: '#9DA5AC',
      rope: '#49525C',
      pole: '#5E6874',
      steel: '#2E343D',
      brass: '#C6A358',
      beacon: '#00E5FF'
    }
  };

  const pal = PALETTES[colorway] || PALETTES.woodland_olive;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const canopyW = canopySpan;
  const canopyD = canopySpan * 0.84;
  const halfW = canopyW * 0.455;
  const halfD = canopyD * 0.455;
  const pitchH = Math.min(0.42, canopyHeight * 0.21);
  const eaveY = canopyHeight - pitchH;
  const roofSag = 0.24;
  const netThick = 0.026;
  const rPole = 0.022;
  const rCenterPole = 0.028;
  const rFoot = 0.072;
  const rCenterFoot = 0.092;
  const stakeOut = 0.42;
  const drapeH = eaveY * 0.86;
  const crateW = 0.56;
  const crateH = 0.30;
  const crateD = 0.36;
  const crateX = -Math.max(halfW * 0.48, 0.44);
  const crateZ = -halfD * 0.30;

  const L = strictLayout({
    canopyW, canopyD, halfW, halfD, pitchH, eaveY, canopyHeight,
    roofSag, netThick, rPole, rCenterPole, rFoot, rCenterFoot,
    stakeOut, drapeH, crateW, crateH, crateD, crateX, crateZ
  });

  const matNet = makeMat('mat_camo_net', 'cloth_accent', {
    color: pal.netBase,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold',
    weathering: roleProfile.weatheringPreset
  });
  const matScrimA = makeMat('mat_camo_scrim_a', 'cloth_accent', {
    color: pal.scrimA,
    roughness: 0.85,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth'
  });
  const matScrimB = makeMat('mat_camo_scrim_b', 'cloth_accent', {
    color: pal.scrimB,
    roughness: 0.90,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth'
  });
  const matCrate = makeMat('mat_crate_body', 'primary_surface', {
    color: pal.crate,
    roughness: 0.72,
    metalness: 0.04,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matBurlap = makeMat('mat_burlap', 'cloth_accent', {
    color: pal.burlap,
    roughness: 0.90,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matRope = makeMat('mat_rope_leather', 'secondary_trim', {
    color: pal.rope,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'leather'
  });
  const matPole = makeMat('mat_pole_alum', 'metal_hardware', {
    color: pal.pole,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matSteel = makeMat('mat_steel_dark', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_brass_ring', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8EEF8',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.38,
    depthWrite: false
  });
  const matBeacon = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.woodland_olive;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_camo_net) matByName.mat_camo_net.color.set(p.netBase);
    if (matByName.mat_camo_scrim_a) matByName.mat_camo_scrim_a.color.set(p.scrimA);
    if (matByName.mat_camo_scrim_b) matByName.mat_camo_scrim_b.color.set(p.scrimB);
    if (matByName.mat_crate_body) matByName.mat_crate_body.color.set(p.crate);
    if (matByName.mat_burlap) matByName.mat_burlap.color.set(p.burlap);
    if (matByName.mat_rope_leather) matByName.mat_rope_leather.color.set(p.rope);
    if (matByName.mat_pole_alum) matByName.mat_pole_alum.color.set(p.pole);
    if (matByName.mat_steel_dark) matByName.mat_steel_dark.color.set(p.steel);
    if (matByName.mat_brass_ring) matByName.mat_brass_ring.color.set(p.brass);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.20);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.45);
    }
  });

  const evalCanopyY = (x, z) => L.eaveY + evalFlaredRoofY(x, z, L.canopyW, L.pitchH, L.canopyD, L.roofSag, { ridgeAxis: 'x' });

  // 1. Primary Draped Camouflage Canopy
  const roofGeo = makeFlaredRoof(L.canopyW, L.pitchH, L.canopyD, L.netThick, L.roofSag, { ridgeAxis: 'x' });
  const roofMesh = markNamedPart(makeMesh('camo_canopy_net', roofGeo, matNet));
  roofMesh.position.set(0, L.eaveY, 0);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  // Procedural 512px camouflage netting mesh-weave + leaf-blotch decal on top face
  const matWeaveDecal = makeCanvasDecal('mat_camo_weave_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(20, 26, 18, 0.42)';
    ctx2d.lineWidth = 3;
    const step = 28;
    for (let i = -h; i < w + h; i += step) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + h, h);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(i + h, 0);
      ctx2d.lineTo(i, h);
      ctx2d.stroke();
    }
    const blotches = [
      [0.18, 0.24, 52, 26, 0.4, pal.scrimA],
      [0.44, 0.18, 64, 30, -0.3, pal.scrimB],
      [0.74, 0.28, 56, 28, 0.6, pal.scrimA],
      [0.28, 0.56, 68, 32, -0.5, pal.scrimB],
      [0.60, 0.52, 60, 26, 0.25, pal.scrimA],
      [0.82, 0.66, 52, 28, -0.4, pal.scrimB],
      [0.22, 0.80, 58, 24, 0.35, pal.scrimA],
      [0.52, 0.82, 62, 28, -0.2, pal.scrimB]
    ];
    for (const [bx, by, rx, ry, rot, col] of blotches) {
      ctx2d.save();
      ctx2d.translate(bx * w, by * h);
      ctx2d.rotate(rot);
      ctx2d.fillStyle = col;
      ctx2d.globalAlpha = 0.72;
      ctx2d.beginPath();
      ctx2d.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.restore();
    }
  }, { width: 512, height: 512, roughness: 0.88, metalness: 0.0 });

  mountSurfaceDecal('camo_top_weave_decal', roofMesh, matWeaveDecal, [L.canopyW * 0.90, L.canopyD * 0.90], {
    face: '+y',
    surfaceOffset: 0.006,
    conformToSurface: 'auto',
    conformSegX: 10,
    conformSegY: 10,
    parent: animGroup
  });

  // Layered 3D camouflage scrim patches across canopy slopes (staggered heights, zero Z-fighting)
  const scrimSpecs = [
    [-0.28, -0.24, 0.46, 0.30, 0.14, 0],
    [0.26, -0.22, 0.48, 0.32, -0.18, 1],
    [-0.30, 0.22, 0.44, 0.30, -0.22, 1],
    [0.28, 0.24, 0.46, 0.28, 0.16, 0],
    [0.0, -0.32, 0.52, 0.26, 0.08, 0],
    [0.02, 0.30, 0.50, 0.26, -0.10, 1],
    [-0.14, 0.02, 0.42, 0.24, 0.32, 1],
    [0.18, -0.04, 0.40, 0.24, -0.28, 0]
  ];
  for (let i = 0; i < scrimSpecs.length; i++) {
    const [fx, fz, pw, pd, yaw, matIdx] = scrimSpecs[i];
    const px = fx * L.canopyW;
    const pz = fz * L.canopyD;
    const py = evalCanopyY(px, pz) + 0.012 + (i % 2) * 0.008;
    const yL = evalCanopyY(px - 0.08, pz);
    const yR = evalCanopyY(px + 0.08, pz);
    const yB = evalCanopyY(px, pz - 0.08);
    const yF = evalCanopyY(px, pz + 0.08);
    const slopeX = Math.atan2(yF - yB, 0.16);
    const slopeZ = Math.atan2(yL - yR, 0.16);
    const patchGeo = makeCurvedPatch(pw, pd, 0.014, 0.28, 0.22, { segX: 5, segY: 4, oval: 0.72 });
    const patch = makeMesh(`camo_scrim_patch_${i + 1}`, patchGeo, matIdx === 0 ? matScrimA : matScrimB);
    patch.rotation.set(-Math.PI / 2 - slopeX, yaw, slopeZ);
    patch.position.set(px, py, pz);
    animGroup.add(patch);
    patchGeo.dispose();
  }

  // 2. Center Spreader Pole & Umbrella Peak Dish
  const centerTopY = evalCanopyY(0, 0) - 0.008;
  const centerPoleGeo = makeLatheProfile([
    [0, 0],
    [L.rCenterFoot, 0],
    [L.rCenterFoot, 0.018],
    [L.rCenterPole * 1.45, 0.042],
    [L.rCenterPole * 1.15, centerTopY * 0.48],
    [L.rCenterPole * 1.42, centerTopY * 0.50],
    [L.rCenterPole * 1.42, centerTopY * 0.54],
    [L.rCenterPole, centerTopY * 0.55],
    [L.rCenterPole, centerTopY - 0.06],
    [0, centerTopY - 0.06]
  ], 12);
  const centerPole = markNamedPart(makeMesh('center_spreader_pole', centerPoleGeo, matPole));
  animGroup.add(centerPole);
  centerPoleGeo.dispose();

  const peakDishGeo = makeLatheProfile([
    [0, 0],
    [L.rCenterPole * 1.2, 0],
    [0.14, 0.048],
    [0.16, 0.068],
    [0.08, 0.088],
    [0, 0.094]
  ], 14);
  const peakDish = markNamedPart(makeMesh('center_spreader_dish', peakDishGeo, matSteel));
  peakDish.position.set(0, centerTopY - 0.082, 0);
  animGroup.add(peakDish);
  peakDishGeo.dispose();

  // 3. Four Corner Telescoping Poles, Grommets, Guy-Lines & Angled Steel Stakes
  const cornerPoleTopY = evalCanopyY(L.halfW, L.halfD) - 0.006;
  const cornerPoleGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot, 0.016],
    [L.rPole * 1.35, 0.036],
    [L.rPole * 1.18, cornerPoleTopY * 0.52],
    [L.rPole * 1.46, cornerPoleTopY * 0.54],
    [L.rPole * 1.46, cornerPoleTopY * 0.58],
    [L.rPole, cornerPoleTopY * 0.59],
    [L.rPole, cornerPoleTopY - 0.025],
    [L.rPole * 1.75, cornerPoleTopY - 0.012],
    [L.rPole * 1.40, cornerPoleTopY + 0.012],
    [0, cornerPoleTopY + 0.018]
  ], 10);

  const grommetTabGeo = makeRoundedBox(0.11, 0.018, 0.11, 0.006, 1, 2.4);
  const grommetRingGeo = new THREE.TorusGeometry(0.024, 0.0065, 8, 12);
  const tensionerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, 0.022, 0.018, 0.005, 1, 2.6));
  const stakeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.014, 0.16], [0.022, 0.16], [0.022, 0.125], [0.008, 0.125], [0.008, -0.02], [0, -0.05], [-0.014, -0.02]],
    0.016, 0.003, { axis: 'z', cornerRadius: 0.003, bevelSegments: 1 }
  ));

  const corners = [
    ['fl', 1, 1],
    ['fr', -1, 1],
    ['bl', 1, -1],
    ['br', -1, -1]
  ];

  for (const [tag, sx, sz] of corners) {
    const px = sx * L.halfW;
    const pz = sz * L.halfD;

    const pole = markNamedPart(makeMesh(`corner_pole_${tag}`, cornerPoleGeo, matPole));
    pole.position.set(px, 0, pz);
    animGroup.add(pole);

    const tab = makeMesh(`corner_grommet_tab_${tag}`, grommetTabGeo, matRope);
    tab.position.set(px + sx * 0.03, cornerPoleTopY + 0.008, pz + sz * 0.03);
    tab.rotation.y = Math.atan2(sx, sz);
    animGroup.add(tab);

    const ring = makeMesh(`corner_grommet_ring_${tag}`, grommetRingGeo, matBrass);
    ring.position.set(px + sx * 0.055, cornerPoleTopY + 0.004, pz + sz * 0.055);
    ring.rotation.x = Math.PI / 2;
    animGroup.add(ring);

    // Ridge tension line from corner pole cap to center peak dish
    makeStrutBetween(
      `ridge_line_${tag}`,
      [px, cornerPoleTopY - 0.015, pz],
      [0, centerTopY - 0.045, 0],
      0.006,
      matRope,
      { embed: 0.015, radialSeg: 6, parent: animGroup }
    );

    // Ground stake anchored diagonally outward
    const stX = px + sx * L.stakeOut;
    const stZ = pz + sz * L.stakeOut;
    const stake = markNamedPart(makeMesh(`ground_stake_${tag}`, stakeGeo, matSteel));
    stake.position.set(stX, 0.045, stZ);
    stake.rotation.y = Math.atan2(-sx, -sz);
    stake.rotation.z = 0.24;
    animGroup.add(stake);

    // Guy-line rope from grommet ring down to ground stake hook
    const ropeStart = [px + sx * 0.05, cornerPoleTopY, pz + sz * 0.05];
    const ropeEnd = [stX - sx * 0.015, 0.14, stZ - sz * 0.015];
    makeStrutBetween(
      `guy_line_${tag}`,
      ropeStart,
      ropeEnd,
      0.0065,
      matRope,
      { embed: 0.012, radialSeg: 6, parent: animGroup }
    );

    const tSlider = makeMesh(`guy_tensioner_${tag}`, tensionerGeo, matBrass);
    tSlider.position.set(
      ropeStart[0] * 0.35 + ropeEnd[0] * 0.65,
      ropeStart[1] * 0.35 + ropeEnd[1] * 0.65,
      ropeStart[2] * 0.35 + ropeEnd[2] * 0.65
    );
    tSlider.rotation.y = Math.atan2(sx, sz);
    animGroup.add(tSlider);
  }

  cornerPoleGeo.dispose();
  grommetTabGeo.dispose();
  grommetRingGeo.dispose();
  tensionerGeo.dispose();
  stakeGeo.dispose();

  // 4. Optional Draped Rear & Side Camouflage Curtains (Asymmetric Entry Roll-Up)
  if (hasSideDrape) {
    const backDrapeGeo = makeSubdividedSheet(L.canopyW * 0.92, L.drapeH, 0.016, {
      segX: 12,
      segY: 8,
      topWidthRatio: 1.0,
      bottomWidthRatio: 1.06,
      curveZ: -0.05,
      pleatAmp: 0.032,
      pleatCount: 6,
      centered: false
    });
    const backDrape = markNamedPart(makeMesh('camo_back_drape', backDrapeGeo, matNet));
    backDrape.position.set(0, L.eaveY + 0.012, -L.halfD - 0.012);
    animGroup.add(backDrape);
    backDrapeGeo.dispose();

    const leftDrapeGeo = makeSubdividedSheet(L.canopyD * 0.90, L.drapeH * 0.92, 0.016, {
      segX: 10,
      segY: 8,
      topWidthRatio: 1.0,
      bottomWidthRatio: 1.05,
      curveZ: 0.045,
      pleatAmp: 0.028,
      pleatCount: 5,
      centered: false
    });
    const leftDrape = markNamedPart(makeMesh('camo_left_drape', leftDrapeGeo, matNet));
    leftDrape.rotation.y = -Math.PI / 2;
    leftDrape.position.set(-L.halfW - 0.012, L.eaveY + 0.012, 0);
    animGroup.add(leftDrape);
    leftDrapeGeo.dispose();

    // Rolled-up tie-back camo curtain along the +X entry eave for hero asymmetry
    const rollLen = L.canopyD * 0.88;
    const rollGeo = makeLatheProfile([
      [0, -rollLen * 0.5],
      [0.068, -rollLen * 0.46],
      [0.078, -rollLen * 0.2],
      [0.072, 0],
      [0.078, rollLen * 0.2],
      [0.068, rollLen * 0.46],
      [0, rollLen * 0.5]
    ], 12);
    const entryRoll = markNamedPart(makeMesh('camo_entry_rolled_curtain', rollGeo, matScrimA));
    entryRoll.rotation.x = Math.PI / 2;
    entryRoll.position.set(L.halfW + 0.025, L.eaveY - 0.045, 0);
    animGroup.add(entryRoll);
    rollGeo.dispose();

    const strapGeo = new THREE.TorusGeometry(0.082, 0.012, 8, 14);
    for (const [si, sz] of [[1, -rollLen * 0.26], [2, rollLen * 0.26]]) {
      const strap = makeMesh(`camo_roll_strap_${si}`, strapGeo, matRope);
      strap.position.set(L.halfW + 0.025, L.eaveY - 0.045, sz);
      animGroup.add(strap);
    }
    strapGeo.dispose();

    // Back-3/4 exterior scrim strips on rear & left drapes
    const stripGeo = makeCurvedPatch(0.36, 0.20, 0.012, 0.18, 0.14, { segX: 4, segY: 3, oval: 0.75 });
    const backStrips = [
      [-L.canopyW * 0.26, L.eaveY * 0.68, -L.halfD - 0.048, 0.12, 0],
      [L.canopyW * 0.04, L.eaveY * 0.46, -L.halfD - 0.056, -0.14, 1],
      [L.canopyW * 0.28, L.eaveY * 0.62, -L.halfD - 0.048, 0.18, 0]
    ];
    for (let i = 0; i < backStrips.length; i++) {
      const [sx, sy, sz, rz, mIdx] = backStrips[i];
      const st = makeMesh(`camo_back_scrim_${i + 1}`, stripGeo, mIdx === 0 ? matScrimA : matScrimB);
      st.rotation.set(0, Math.PI, rz);
      st.position.set(sx, sy, sz);
      animGroup.add(st);
    }
    for (let i = 0; i < 2; i++) {
      const st = makeMesh(`camo_left_scrim_${i + 1}`, stripGeo, i === 0 ? matScrimB : matScrimA);
      st.rotation.set(0, -Math.PI / 2, i === 0 ? 0.15 : -0.12);
      st.position.set(-L.halfW - 0.052, L.eaveY * (0.64 - i * 0.22), (i === 0 ? -0.22 : 0.24) * L.canopyD);
      animGroup.add(st);
    }
    stripGeo.dispose();
  }

  // 5. Optional Under-Canopy Tactical Supply Crate, Sandbag Anchor Cluster & Field Beacon
  if (hasFieldGear) {
    // Tactical Supply Crate
    const crateGeo = makeRoundedBox(L.crateW, L.crateH * 0.82, L.crateD, 0.018, 2, 2.6);
    const crateBase = markNamedPart(makeMesh('tactical_supply_crate', crateGeo, matCrate));
    crateBase.position.set(L.crateX, L.crateH * 0.41, L.crateZ);
    animGroup.add(crateBase);
    crateGeo.dispose();

    const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crateW + 0.024, L.crateH * 0.22, L.crateD + 0.024, 0.014, 2, 2.5));
    const crateLid = markNamedPart(makeMesh('tactical_crate_lid', lidGeo, matCrate));
    crateLid.position.set(L.crateX, L.crateH * 0.89, L.crateZ);
    animGroup.add(crateLid);
    lidGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054, L.crateH * 0.84, 0.054, 0.008, 1, 2.8));
    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const b = makeMesh(`crate_bumper_${bx > 0 ? 'l' : 'r'}_${bz > 0 ? 'f' : 'b'}`, bumperGeo, matSteel);
        b.position.set(
          L.crateX + bx * (L.crateW * 0.5 - 0.014),
          L.crateH * 0.42,
          L.crateZ + bz * (L.crateD * 0.5 - 0.014)
        );
        animGroup.add(b);
      }
    }
    bumperGeo.dispose();

    const handleGeo = new THREE.TorusGeometry(0.036, 0.008, 8, 12);
    for (const sx of [-1, 1]) {
      const h = makeMesh(`crate_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matSteel);
      h.rotation.y = Math.PI / 2;
      h.position.set(L.crateX + sx * (L.crateW * 0.5 + 0.012), L.crateH * 0.54, L.crateZ);
      animGroup.add(h);
    }
    handleGeo.dispose();

    const matStencil = makeCanvasDecal('mat_crate_stencil', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E8DFC8';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#E8DFC8';
      ctx2d.font = 'bold 46px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SUP-04', w * 0.5, h * 0.52, w - 40);
    }, { width: 256, height: 128, roughness: 0.76, metalness: 0.0 });

    mountSurfaceDecal('crate_front_stencil', crateBase, matStencil, [L.crateW * 0.56, L.crateH * 0.44], {
      face: '+z',
      surfaceOffset: 0.005,
      parent: animGroup
    });

    // Sandbag Anchor Cluster near front-left corner pole
    const sbBaseX = -L.halfW + 0.24;
    const sbBaseZ = L.halfD - 0.22;
    const bagGeo = makeSmoothBlob(0.145, {
      wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.6, scaleX: 1.45, scaleY: 0.48, scaleZ: 0.82, seed: 11
    });
    const bagPositions = [
      [sbBaseX - 0.08, 0.066, sbBaseZ + 0.05, 0.18],
      [sbBaseX + 0.12, 0.066, sbBaseZ - 0.09, -0.35],
      [sbBaseX + 0.02, 0.175, sbBaseZ - 0.02, 0.08]
    ];
    for (let i = 0; i < bagPositions.length; i++) {
      const [bx, by, bz, ry] = bagPositions[i];
      const bag = markNamedPart(makeMesh(`anchor_sandbag_${i + 1}`, bagGeo, matBurlap));
      bag.position.set(bx, by, bz);
      bag.rotation.set((rand() - 0.5) * 0.04, ry, (rand() - 0.5) * 0.04);
      animGroup.add(bag);
    }
    bagGeo.dispose();

    // Pole-mounted Tactical Field Lantern / Night Beacon on front-left (+X, +Z) entry pole
    const lanX = L.halfW;
    const lanY = L.eaveY * 0.78;
    const lanZ = L.halfD;

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.052, 0.064, 0.008, 1, 2.6));
    const lanClamp = makeMesh('beacon_pole_clamp', clampGeo, matSteel);
    lanClamp.position.set(lanX, lanY, lanZ);
    animGroup.add(lanClamp);
    clampGeo.dispose();

    makeStrutBetween(
      'beacon_arm_bracket',
      [lanX, lanY, lanZ],
      [lanX - 0.10, lanY, lanZ - 0.04],
      0.011,
      matSteel,
      { embed: 0.012, radialSeg: 8, parent: animGroup }
    );

    const lanBodyX = lanX - 0.105;
    const lanBodyZ = lanZ - 0.042;
    const capGeo = makeLatheProfile([
      [0, -0.075],
      [0.052, -0.075],
      [0.056, -0.055],
      [0.042, -0.048],
      [0, -0.048]
    ], 12);
    const lanBot = markNamedPart(makeMesh('field_beacon_base', capGeo, matSteel));
    lanBot.position.set(lanBodyX, lanY, lanBodyZ);
    animGroup.add(lanBot);

    const lanTop = makeMesh('field_beacon_cap', capGeo, matSteel);
    lanTop.rotation.x = Math.PI;
    lanTop.position.set(lanBodyX, lanY, lanBodyZ);
    animGroup.add(lanTop);
    capGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, -0.050],
      [0.045, -0.050],
      [0.048, 0.0],
      [0.045, 0.050],
      [0, 0.050]
    ], 12);
    const lanGlass = markNamedPart(makeMesh('field_beacon_glass', glassGeo, matGlass, false));
    lanGlass.position.set(lanBodyX, lanY, lanBodyZ);
    animGroup.add(lanGlass);
    glassGeo.dispose();

    const coreGeo = makeLatheProfile([
      [0, -0.036],
      [0.022, -0.032],
      [0.026, 0.0],
      [0.022, 0.032],
      [0, 0.036]
    ], 10);
    const lanCore = markNamedPart(makeMesh('field_beacon_core', coreGeo, matBeacon, false));
    lanCore.position.set(lanBodyX, lanY, lanBodyZ);
    animGroup.add(lanCore);
    coreGeo.dispose();
  }

  // Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0.22, 0, 0.12], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket(
    'slot_1',
    animGroup,
    hasFieldGear ? [L.crateX, L.crateH, L.crateZ] : [-0.28, 0, -0.18],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );
  addSocket('front_entry', animGroup, [0, 0, L.halfD + 0.35], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, centerTopY + 0.02, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(roofMesh, {
    name: 'col_canopy_roof',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_center_pole',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, centerTopY * 0.5, 0],
    radius: 0.06,
    height: centerTopY,
    axis: 'y',
    layer: 'prop'
  });
  if (hasFieldGear) {
    addCollider({
      name: 'col_supply_crate',
      type: 'box',
      parentNode: animGroup,
      center: [L.crateX, L.crateH * 0.5, L.crateZ],
      halfExtents: [L.crateW * 0.52, L.crateH * 0.52, L.crateD * 0.52],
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