// Asset: ceramic_toilet_brush | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted hollow glazed ceramic toilet brush caddy with prismatic lift-out brush assembly,
// radial bristle clusters, optional fluted ceramic ribs, drip tray with aroma bottle, and night ring.

export const meta = {
  id: 'ceramic_toilet_brush',
  name: 'Ceramic Toilet Brush',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.16,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'liftable_tool', 'customizable_colorway'],
  sceneTags: ['bathroom', 'ceramic', 'toilet_brush', 'interior', 'fixture', 'hygiene', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow ceramic caddy for brush head seating or deodorizer tablet',
    top_stack: 'Top of ceramic handle or side caddy dish for small bathroom accents'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ivory_brass',
      options: ['ivory_brass', 'sage_terracotta', 'matte_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    holderHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.155,
      min: 0.13,
      max: 0.19,
      step: 0.01
    },
    flutedRibs: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCeramicTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Ivory & Brass Spa Set',
      values: {
        colorway: 'ivory_brass',
        accentColor: '',
        holderHeight: 0.155,
        flutedRibs: true,
        hasCeramicTray: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Minimal Caddy',
      values: {
        colorway: 'sage_terracotta',
        accentColor: '',
        holderHeight: 0.13,
        flutedRibs: false,
        hasCeramicTray: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Tall Lifted Brush Showcase',
      values: {
        colorway: 'ivory_brass',
        accentColor: '',
        holderHeight: 0.19,
        flutedRibs: true,
        hasCeramicTray: true,
        openAmount: 0.8,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Obsidian Night Glow',
      values: {
        colorway: 'matte_obsidian',
        accentColor: '#FF9E2C',
        holderHeight: 0.16,
        flutedRibs: true,
        hasCeramicTray: true,
        openAmount: 0.5,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Smooth Sage Spa Tray',
      values: {
        colorway: 'sage_terracotta',
        accentColor: '#00E5FF',
        holderHeight: 0.17,
        flutedRibs: false,
        hasCeramicTray: true,
        openAmount: 0.3,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'ceramic_soap_dispenser',
    'ceramic_tumbler_cup',
    'wall_mounted_towel_ring',
    'wooden_bath_caddy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeLatheProfile, makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ivory_brass', 'sage_terracotta', 'matte_obsidian'], 'ivory_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const holderHeight = clamp(options.holderHeight, 0.13, 0.19, 0.155);
  const flutedRibs = options.flutedRibs !== undefined ? Boolean(options.flutedRibs) : true;
  const hasCeramicTray = options.hasCeramicTray !== undefined ? Boolean(options.hasCeramicTray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, holderHeight, flutedRibs, hasCeramicTray, openAmount, nightMode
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
    ivory_brass: {
      ceramic: '#F4EFE6',
      ceramicTrim: '#E2D8C8',
      metal: '#D4A24C',
      silicone: '#3E434B',
      bristle: '#EFECE6',
      tray: '#EAE2D6',
      glass: '#8FD3F4',
      glow: '#FF9E2C'
    },
    sage_terracotta: {
      ceramic: '#8FA89B',
      ceramicTrim: '#C97B5A',
      metal: '#C5B49A',
      silicone: '#38423D',
      bristle: '#343A37',
      tray: '#D6C6B2',
      glass: '#9EE0C8',
      glow: '#FF9E2C'
    },
    matte_obsidian: {
      ceramic: '#2D323A',
      ceramicTrim: '#454D59',
      metal: '#B8C4D0',
      silicone: '#1E2228',
      bristle: '#252930',
      tray: '#3A414C',
      glass: '#7CC6FE',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ivory_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const trayH = hasCeramicTray ? 0.018 : 0.0;
  const trayFloorY = hasCeramicTray ? 0.010 : 0.0;
  const basePadH = 0.010;
  const holderBaseY = trayFloorY + basePadH;
  const holderH = holderHeight;
  const holderTopY = holderBaseY + holderH;
  const rHolderBot = 0.056;
  const rHolderBelly = 0.066;
  const rHolderTop = 0.055;
  const rHolderInner = 0.046;
  const wallThick = 0.009;
  const brushRestY = holderBaseY + 0.048;
  const liftStroke = holderH + 0.075;
  const totalBrushLen = holderH + 0.235;
  const rShaft = 0.0065;
  const rHandleMax = 0.0175;
  const rSplash = 0.0565;
  const rHeadCore = 0.019;
  const trayW = 0.255;
  const trayD = 0.150;
  const holderOffsetX = hasCeramicTray ? -0.046 : 0.0;
  const bottleX = holderOffsetX + 0.112;
  const rBottle = 0.025;

  const L = strictLayout({
    trayH, trayFloorY, basePadH, holderBaseY, holderH, holderTopY,
    rHolderBot, rHolderBelly, rHolderTop, rHolderInner, wallThick,
    brushRestY, liftStroke, totalBrushLen, rShaft, rHandleMax,
    rSplash, rHeadCore, trayW, trayD, holderOffsetX, bottleX, rBottle,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matCeramic = makeMat('mat_brush_ceramic', 'primary_surface', {
    color: pal.ceramic,
    roughness: 0.28,
    metalness: 0.04,
    clearcoat: 0.52,
    clearcoatRoughness: 0.16,
    aoMode: 'warm'
  });
  const matCeramicTrim = makeMat('mat_brush_ceramic_trim', 'secondary_trim', {
    color: pal.ceramicTrim,
    roughness: 0.68,
    metalness: 0.02,
    microKind: 'stone'
  });
  const matMetal = makeMat('mat_brush_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSilicone = makeMat('mat_brush_silicone', 'secondary_trim', {
    color: pal.silicone,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matBristle = makeMat('mat_brush_bristle', 'cloth_accent', {
    color: pal.bristle,
    roughness: 0.84,
    metalness: 0.0,
    microKind: 'cloth'
  });
  const matTray = makeMat('mat_brush_tray', 'stone_mineral', {
    color: pal.tray,
    roughness: 0.72,
    metalness: 0.02,
    microKind: 'stone'
  });
  const matGlass = makeMat('mat_brush_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.12,
    metalness: 0.10,
    transparent: true,
    opacity: 0.44,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matNightRing = makeMat('mat_brush_night_ring', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.06,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ivory_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_brush_ceramic) matByName.mat_brush_ceramic.color.set(p.ceramic);
    if (matByName.mat_brush_ceramic_trim) matByName.mat_brush_ceramic_trim.color.set(p.ceramicTrim);
    if (matByName.mat_brush_metal) matByName.mat_brush_metal.color.set(p.metal);
    if (matByName.mat_brush_silicone) matByName.mat_brush_silicone.color.set(p.silicone);
    if (matByName.mat_brush_bristle) matByName.mat_brush_bristle.color.set(p.bristle);
    if (matByName.mat_brush_tray) matByName.mat_brush_tray.color.set(p.tray);
    if (matByName.mat_brush_glass) matByName.mat_brush_glass.color.set(p.glass);
    if (matByName.mat_brush_night_ring) {
      matByName.mat_brush_night_ring.color.set(gHex);
      setDayEmissive(matByName.mat_brush_night_ring, gHex, 0.14);
      setNightEmissive(matByName.mat_brush_night_ring, gHex, 1.45);
    }
  });

  if (hasCeramicTray) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.012, 0.008, 0.005, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('ceramic_drip_tray', trayGeo, matTray));
    trayMesh.position.set(0, L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const footGeo = makeLatheProfile([[0, 0], [0.012, 0], [0.013, 0.003], [0, 0.003]], 10);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSilicone);
        foot.position.set(sx * (L.trayW * 0.38), 0.0005, sz * (L.trayD * 0.34));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const bottleProfile = [
      [0, 0],
      [L.rBottle * 0.88, 0],
      [L.rBottle, 0.008],
      [L.rBottle * 1.02, 0.052],
      [L.rBottle * 0.82, 0.072],
      [L.rBottle * 0.42, 0.082],
      [L.rBottle * 0.42, 0.095],
      [0, 0.095]
    ];
    const bottleGeo = makeLatheProfile(bottleProfile, 16);
    const bottleMesh = markNamedPart(makeMesh('aroma_bottle_glass', bottleGeo, matGlass, false));
    bottleMesh.position.set(L.bottleX, L.trayFloorY, 0.006);
    animGroup.add(bottleMesh);
    bottleGeo.dispose();

    const liquidGeo = makeLatheProfile([
      [0, 0.005],
      [L.rBottle * 0.80, 0.005],
      [L.rBottle * 0.86, 0.048],
      [0, 0.048]
    ], 14);
    const liquidMesh = makeMesh('aroma_bottle_liquid', liquidGeo, matCeramicTrim);
    liquidMesh.position.set(L.bottleX, L.trayFloorY, 0.006);
    animGroup.add(liquidMesh);
    liquidGeo.dispose();

    const bottleCollarGeo = makeLatheProfile([
      [0, 0],
      [L.rBottle * 0.48, 0],
      [L.rBottle * 0.48, 0.018],
      [0, 0.018]
    ], 14);
    const bottleCollar = makeMesh('aroma_bottle_collar', bottleCollarGeo, matMetal);
    bottleCollar.position.set(L.bottleX, L.trayFloorY + 0.086, 0.006);
    animGroup.add(bottleCollar);
    bottleCollarGeo.dispose();

    for (const [ri, rx, rz, tiltX, tiltZ] of [
      [1, -0.004, -0.002, -0.14, 0.18],
      [2, 0.004, 0.003, 0.16, -0.15],
      [3, 0.001, -0.004, -0.18, -0.08]
    ]) {
      const p0 = [L.bottleX + rx, L.trayFloorY + 0.088, 0.006 + rz];
      const p1 = [L.bottleX + rx + tiltZ * 0.095, L.trayFloorY + 0.168, 0.006 + rz + tiltX * 0.095];
      makeStrutBetween(`aroma_reed_${ri}`, p0, p1, 0.0022, matCeramicTrim, { parent: animGroup, embed: 0.006 });
    }
  }

  const padGeo = makeLatheProfile([
    [0, 0],
    [L.rHolderBot - 0.002, 0],
    [L.rHolderBot + 0.001, 0.005],
    [L.rHolderBot - 0.003, L.basePadH],
    [0, L.basePadH]
  ], 20);
  const basePad = markNamedPart(makeMesh('holder_base_pad', padGeo, matSilicone));
  basePad.position.set(L.holderOffsetX, L.trayFloorY, 0);
  animGroup.add(basePad);
  padGeo.dispose();

  const nightRingGeo = new THREE.TorusGeometry(L.rHolderBot + 0.0015, 0.0026, 8, 24);
  const nightRing = markNamedPart(makeMesh('holder_night_ring', nightRingGeo, matNightRing, false));
  nightRing.rotation.x = Math.PI * 0.5;
  nightRing.position.set(L.holderOffsetX, L.holderBaseY + 0.002, 0);
  animGroup.add(nightRing);
  nightRingGeo.dispose();

  const outerPts = [
    [L.rHolderBot, 0.0],
    [L.rHolderBot + 0.005, L.holderH * 0.12],
    [L.rHolderBelly, L.holderH * 0.42],
    [L.rHolderBelly - 0.002, L.holderH * 0.66],
    [L.rHolderTop + 0.002, L.holderH * 0.88],
    [L.rHolderTop, L.holderH * 0.985]
  ];
  const holderProfile = [
    [0, 0.0],
    ...outerPts,
    [L.rHolderTop - 0.003, L.holderH],
    [L.rHolderInner + 0.003, L.holderH],
    [L.rHolderInner, L.holderH * 0.96],
    [L.rHolderInner + 0.002, L.holderH * 0.42],
    [L.rHolderInner - 0.004, 0.016],
    [0, 0.015]
  ];
  const holderGeo = makeLatheProfile(holderProfile, 26);
  const holderMesh = markNamedPart(makeMesh('holder_vessel', holderGeo, matCeramic));
  holderMesh.position.set(L.holderOffsetX, L.holderBaseY - 0.002, 0);
  animGroup.add(holderMesh);
  holderGeo.dispose();

  const dripLinerGeo = makeLatheProfile([
    [0, 0],
    [L.rHolderInner - 0.006, 0],
    [L.rHolderInner - 0.004, 0.014],
    [L.rHolderInner - 0.009, 0.014],
    [L.rHolderInner - 0.010, 0.005],
    [0, 0.005]
  ], 18);
  const dripLiner = makeMesh('holder_drip_liner', dripLinerGeo, matSilicone);
  dripLiner.position.set(L.holderOffsetX, L.holderBaseY + 0.013, 0);
  animGroup.add(dripLiner);
  dripLinerGeo.dispose();

  const rimCollarGeo = new THREE.TorusGeometry(L.rHolderTop - 0.0035, 0.0046, 10, 26);
  const rimCollar = markNamedPart(makeMesh('holder_rim_collar', rimCollarGeo, matMetal));
  rimCollar.rotation.x = Math.PI * 0.5;
  rimCollar.position.set(L.holderOffsetX, L.holderTopY - 0.001, 0);
  animGroup.add(rimCollar);
  rimCollarGeo.dispose();

  const matEmblem = makeCanvasDecal('mat_ceramic_emblem', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#F7F3EB';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#C8A46B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#5E6B64';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.28, h * 0.56);
    ctx2d.quadraticCurveTo(w * 0.5, h * 0.34, w * 0.72, h * 0.56);
    ctx2d.stroke();
    ctx2d.fillStyle = '#4A524E';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SPA', w * 0.5, h * 0.72, w * 0.54);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.30, metalness: 0.12 });

  mountSurfaceDecal('holder_front_medallion', holderMesh, matEmblem, [0.036, 0.036], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.004],
    surfaceOffset: 0.0045,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const rearVentFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.034, 0.048, 0.010, 0.004, 0.006, 0.002));
  const rearVentFrame = markNamedPart(makeMesh('holder_rear_vent_frame', rearVentFrameGeo, matCeramicTrim));
  rearVentFrame.rotation.y = Math.PI;
  rearVentFrame.position.set(L.holderOffsetX, L.holderBaseY + L.holderH * 0.48, -(L.rHolderBelly - 0.003));
  animGroup.add(rearVentFrame);
  rearVentFrameGeo.dispose();

  const slatGeo = makeRoundedBox(0.024, 0.004, 0.005, 0.0012, 1, 2.5);
  for (const [si, sy] of [[1, -0.011], [2, 0.0], [3, 0.011]]) {
    const slat = makeMesh(`holder_rear_vent_slat_${si}`, slatGeo, matSilicone);
    slat.position.set(L.holderOffsetX, L.holderBaseY + L.holderH * 0.48 + sy, -(L.rHolderBelly + 0.001));
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  if (flutedRibs) {
    const ribAngles = [];
    const totalSlots = 14;
    for (let i = 0; i < totalSlots; i++) {
      const ang = (i / totalSlots) * Math.PI * 2;
      const distFront = Math.min(Math.abs(ang), Math.abs(ang - Math.PI * 2));
      const distRear = Math.abs(ang - Math.PI);
      if (distFront > 0.36 && distRear > 0.36) ribAngles.push(ang);
    }
    for (let i = 0; i < ribAngles.length; i++) {
      const ang = ribAngles[i];
      const sinA = Math.sin(ang);
      const cosA = Math.cos(ang);
      const pts = [
        [L.holderOffsetX + sinA * (L.rHolderBot + 0.003), L.holderBaseY + L.holderH * 0.14, cosA * (L.rHolderBot + 0.003)],
        [L.holderOffsetX + sinA * (L.rHolderBelly - 0.001), L.holderBaseY + L.holderH * 0.42, cosA * (L.rHolderBelly - 0.001)],
        [L.holderOffsetX + sinA * (L.rHolderBelly - 0.003), L.holderBaseY + L.holderH * 0.66, cosA * (L.rHolderBelly - 0.003)],
        [L.holderOffsetX + sinA * (L.rHolderTop + 0.0005), L.holderBaseY + L.holderH * 0.86, cosA * (L.rHolderTop + 0.0005)]
      ];
      const ribGeo = makeTaperedTube(pts, [0.0028, 0.0044, 0.0042, 0.0026], 8, 6);
      const ribMesh = makeMesh(`holder_flute_rib_${i + 1}`, ribGeo, matCeramic);
      animGroup.add(ribMesh);
      ribGeo.dispose();
    }
  }

  const brushPivot = markNamedPart(mountPivotAtLocal('drawer_brush_pivot', animGroup, [L.holderOffsetX, L.brushRestY, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.liftStroke] },
    defaultOpenRatio: openAmount
  }));
  const brushOff = makeOffsetGroup(brushPivot, 'brush_lift_offset', { pos: [0, openAmount * L.liftStroke, 0] });

  const splashLocalY = L.holderTopY - L.brushRestY;
  const handleStartY = splashLocalY + 0.078;
  const handleTopY = L.totalBrushLen - 0.048;

  const headCoreGeo = makeLatheProfile([
    [0, -0.032],
    [0.012, -0.030],
    [L.rHeadCore, -0.016],
    [L.rHeadCore, 0.016],
    [0.011, 0.030],
    [0, 0.032]
  ], 14);
  const headCore = markNamedPart(makeMesh('brush_head_core', headCoreGeo, matSilicone));
  brushOff.add(headCore);
  headCoreGeo.dispose();

  const tuftGeo = makeRoundedBox(0.0075, 0.0075, 0.024, 0.0028, 1, 2.3);
  const bristleTiers = [
    { y: -0.018, count: 8, pitch: 0.24, rStart: L.rHeadCore - 0.005 },
    { y: 0.0, count: 8, pitch: 0.02, rStart: L.rHeadCore - 0.004 },
    { y: 0.018, count: 6, pitch: -0.28, rStart: L.rHeadCore - 0.006 }
  ];
  let tuftIdx = 0;
  for (const tier of bristleTiers) {
    for (let i = 0; i < tier.count; i++) {
      tuftIdx += 1;
      const ang = (i / tier.count) * Math.PI * 2 + (tier.y === 0 ? Math.PI / tier.count : 0);
      const jitter = (rand() - 0.5) * 0.06;
      const tuft = makeMesh(`brush_bristle_tuft_${tuftIdx}`, tuftGeo, matBristle);
      const dist = tier.rStart + 0.010;
      tuft.position.set(Math.sin(ang) * dist, tier.y, Math.cos(ang) * dist);
      tuft.rotation.set(tier.pitch + jitter, ang, jitter);
      brushOff.add(tuft);
    }
  }
  tuftGeo.dispose();

  const rimCleanerGeo = makeRoundedBox(0.016, 0.012, 0.022, 0.004, 1, 2.4);
  const rimCleaner = makeMesh('brush_rim_cleaner', rimCleanerGeo, matBristle);
  rimCleaner.position.set(0, 0.022, L.rHeadCore + 0.008);
  rimCleaner.rotation.x = -0.35;
  brushOff.add(rimCleaner);
  rimCleanerGeo.dispose();

  const shaftGeo = makeLatheProfile([
    [0, 0.020],
    [L.rShaft * 1.15, 0.020],
    [L.rShaft, handleStartY + 0.010],
    [0, handleStartY + 0.010]
  ], 12);
  const shaftMesh = markNamedPart(makeMesh('brush_shaft', shaftGeo, matMetal));
  brushOff.add(shaftMesh);
  shaftGeo.dispose();

  const splashGeo = makeLatheProfile([
    [0, splashLocalY - 0.003],
    [L.rHolderInner - 0.003, splashLocalY - 0.003],
    [L.rSplash, splashLocalY + 0.001],
    [L.rSplash - 0.002, splashLocalY + 0.007],
    [L.rShaft * 2.1, splashLocalY + 0.018],
    [L.rShaft * 1.7, splashLocalY + 0.022],
    [0, splashLocalY + 0.022]
  ], 22);
  const splashGuard = markNamedPart(makeMesh('brush_splash_guard', splashGeo, matCeramic));
  brushOff.add(splashGuard);
  splashGeo.dispose();

  const gasketGeo = new THREE.TorusGeometry(L.rHolderInner - 0.001, 0.0028, 8, 22);
  const gasketRing = makeMesh('brush_gasket_ring', gasketGeo, matSilicone);
  gasketRing.rotation.x = Math.PI * 0.5;
  gasketRing.position.set(0, splashLocalY - 0.0025, 0);
  brushOff.add(gasketRing);
  gasketGeo.dispose();

  const handleCollarGeo = makeLatheProfile([
    [0, handleStartY - 0.006],
    [L.rShaft * 1.65, handleStartY - 0.006],
    [L.rHandleMax * 0.86, handleStartY + 0.012],
    [0, handleStartY + 0.012]
  ], 16);
  const handleCollar = makeMesh('brush_handle_collar', handleCollarGeo, matMetal);
  brushOff.add(handleCollar);
  handleCollarGeo.dispose();

  const handleLen = Math.max(0.11, handleTopY - handleStartY);
  const handleGeo = makeLatheProfile([
    [0, handleStartY + 0.008],
    [L.rHandleMax * 0.82, handleStartY + 0.008],
    [L.rHandleMax, handleStartY + handleLen * 0.34],
    [L.rHandleMax * 0.96, handleStartY + handleLen * 0.72],
    [L.rHandleMax * 0.72, handleStartY + handleLen * 0.96],
    [0, handleStartY + handleLen]
  ], 20);
  const handleGrip = markNamedPart(makeMesh('brush_handle_grip', handleGeo, matCeramic));
  brushOff.add(handleGrip);
  handleGeo.dispose();

  const pommelGeo = makeLatheProfile([
    [0, handleStartY + handleLen - 0.004],
    [L.rHandleMax * 0.74, handleStartY + handleLen - 0.004],
    [L.rHandleMax * 0.64, handleStartY + handleLen + 0.008],
    [0, handleStartY + handleLen + 0.011]
  ], 16);
  const pommelCap = markNamedPart(makeMesh('brush_pommel_cap', pommelGeo, matMetal));
  brushOff.add(pommelCap);
  pommelGeo.dispose();

  const hangLoopGeo = new THREE.TorusGeometry(0.010, 0.0025, 8, 16);
  const hangLoop = makeMesh('brush_hang_loop', hangLoopGeo, matMetal);
  hangLoop.position.set(0, handleStartY + handleLen + 0.017, 0);
  brushOff.add(hangLoop);
  hangLoopGeo.dispose();

  addSocket('interior_socket', animGroup, [L.holderOffsetX, L.holderBaseY + L.holderH * 0.45, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', brushOff, [0, handleStartY + handleLen + 0.025, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_ceramic_toilet_brush',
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