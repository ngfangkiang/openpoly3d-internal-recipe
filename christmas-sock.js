// Asset: christmas_sock | Pack: holiday | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: static_diorama | Cozy Vinyl Holiday Stocking

export const meta = {
  id: 'christmas_sock',
  name: 'Festive Christmas Sock',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'holiday_decor', 'customizable_colorway', 'night_glow'],
  sceneTags: ['holiday', 'christmas', 'sock', 'stocking', 'winter', 'gift', 'festive', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Top cuff opening for tucking candy canes, small gifts, or holiday trinkets',
    wall_mount: 'Upper rear hanging loop anchor for fireplace mantel hooks or wall pegs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_crimson',
      options: ['classic_crimson', 'nordic_pine', 'frost_velvet']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sockHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.50,
      max: 0.85,
      step: 0.05
    },
    hasGiftStuffing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHollyBells: {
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
      label: 'Classic Crimson Stocking',
      values: { colorway: 'classic_crimson', accentColor: '', sockHeight: 0.68, hasGiftStuffing: true, hasHollyBells: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Nordic Sock',
      values: { colorway: 'nordic_pine', accentColor: '', sockHeight: 0.50, hasGiftStuffing: false, hasHollyBells: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Overflowing Stocking',
      values: { colorway: 'classic_crimson', accentColor: '#FFD166', sockHeight: 0.85, hasGiftStuffing: true, hasHollyBells: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Starlit Frost Velvet',
      values: { colorway: 'frost_velvet', accentColor: '#FF9E2C', sockHeight: 0.72, hasGiftStuffing: true, hasHollyBells: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Empty Pine Mantel Sock',
      values: { colorway: 'nordic_pine', accentColor: '#FF3B6B', sockHeight: 0.60, hasGiftStuffing: false, hasHollyBells: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'fireplace_mantel_garland',
    'peppermint_candy_cane',
    'wrapped_holiday_gift_box',
    'brass_sleigh_bell_cluster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_crimson', 'nordic_pine', 'frost_velvet'], 'classic_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sockHeight = clamp(options.sockHeight, 0.50, 0.85, 0.68);
  const hasGiftStuffing = options.hasGiftStuffing !== undefined ? Boolean(options.hasGiftStuffing) : true;
  const hasHollyBells = options.hasHollyBells !== undefined ? Boolean(options.hasHollyBells) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, sockHeight, hasGiftStuffing, hasHollyBells, nightMode, scale: scaleVal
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
    classic_crimson: {
      knit: '#C42E3B',
      patch: '#2D6E48',
      cuff: '#FFF5E4',
      gift: '#2F6FD6',
      ribbon: '#F2B83B',
      berry: '#E0243C',
      glow: '#FF9E2C'
    },
    nordic_pine: {
      knit: '#2A6B47',
      patch: '#B8333E',
      cuff: '#F7EFE2',
      gift: '#C93B4B',
      ribbon: '#E6C260',
      berry: '#D92B3A',
      glow: '#FFAE42'
    },
    frost_velvet: {
      knit: '#2F5FA8',
      patch: '#7FB3D5',
      cuff: '#EEF5FB',
      gift: '#C43E6B',
      ribbon: '#E0E8F2',
      berry: '#FF3B6B',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const H = sockHeight * S;
  const cuffH = 0.165 * S;
  const cuffTopY = H;
  const cuffBotY = H - cuffH;
  const ankleY = 0.165 * S;
  const shaftX = -0.025 * S;
  const rShaft = 0.112 * S;
  const cuffRx = 0.148 * S;
  const cuffRz = 0.148 * S * 0.80;
  const rBell = 0.028 * S;
  const rBerry = 0.014 * S;
  const rBulb = 0.013 * S;
  const rMedallion = 0.056 * S;

  const L = strictLayout({
    S, H, cuffH, cuffTopY, cuffBotY, ankleY, shaftX,
    rShaft, cuffRx, cuffRz, rBell, rBerry, rBulb, rMedallion,
    hasGiftStuffing, hasHollyBells, nightMode
  });

  const matKnit = makeMat('mat_sock_knit', 'primary_surface', {
    color: pal.knit,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold',
    aoMode: 'warm',
    weathering: roleProfile.weatheringPreset
  });
  const matPatch = makeMat('mat_sock_patch', 'secondary_trim', {
    color: pal.patch,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    aoMode: 'warm'
  });
  const matCuff = makeMat('mat_sock_cuff', 'cloth_accent', {
    color: pal.cuff,
    roughness: 0.91,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth',
    aoMode: 'warm'
  });
  const matBrass = makeMat('mat_brass_hw', 'metal_hardware', {
    color: '#D4A24C',
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matHolly = makeMat('mat_holly_leaf', 'cloth_accent', {
    color: '#2B7A44',
    roughness: 0.44,
    metalness: 0.04
  });
  const matBerry = makeMat('mat_berry_gloss', 'secondary_trim', {
    color: pal.berry,
    roughness: 0.14,
    metalness: 0.06,
    clearcoat: 0.55
  });
  const matGift = makeMat('mat_gift_wrap', 'primary_surface', {
    color: pal.gift,
    roughness: 0.42,
    metalness: 0.08
  });
  const matRibbon = makeMat('mat_gift_ribbon', 'secondary_trim', {
    color: pal.ribbon,
    roughness: 0.32,
    metalness: 0.16
  });
  const matWoodTag = makeMat('mat_wood_tag', 'wood_natural', {
    color: '#C79662',
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matWire = makeMat('mat_fairy_wire', 'metal_hardware', {
    color: '#254734',
    roughness: 0.55,
    metalness: 0.20
  });
  const matFairyGlow = makeMat('mat_fairy_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.50 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sock_knit) matByName.mat_sock_knit.color.set(p.knit);
    if (matByName.mat_sock_patch) matByName.mat_sock_patch.color.set(p.patch);
    if (matByName.mat_sock_cuff) matByName.mat_sock_cuff.color.set(p.cuff);
    if (matByName.mat_gift_wrap) matByName.mat_gift_wrap.color.set(p.gift);
    if (matByName.mat_gift_ribbon) matByName.mat_gift_ribbon.color.set(p.ribbon);
    if (matByName.mat_berry_gloss) matByName.mat_berry_gloss.color.set(p.berry);
    if (matByName.mat_fairy_glow) {
      matByName.mat_fairy_glow.color.set(gHex);
      setDayEmissive(matByName.mat_fairy_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_fairy_glow, gHex, 1.50);
    }
  });

  // Primary: Plump knitted stocking body (shaft -> ankle curve -> upturned toe)
  const midShaftY = (L.cuffBotY + L.ankleY) * 0.52;
  const sockPath = [
    [L.shaftX, L.cuffBotY + 0.055 * S, 0],
    [L.shaftX - 0.008 * S, L.cuffBotY - 0.04 * S, 0],
    [L.shaftX - 0.018 * S, midShaftY, 0],
    [L.shaftX - 0.024 * S, L.ankleY + 0.015 * S, 0],
    [0.015 * S, 0.114 * S, 0],
    [0.105 * S, 0.110 * S, 0],
    [0.192 * S, 0.126 * S, 0]
  ];
  const sockRadii = [
    0.106 * S,
    0.114 * S,
    0.112 * S,
    0.118 * S,
    0.116 * S,
    0.118 * S,
    0.092 * S
  ];
  const bodyGeo = makeTaperedTube(sockPath, sockRadii, lodSeg(26, 16), lodSeg(18, 12), {
    profile: 'round',
    aspect: 0.78,
    normalHint: [0, 0, 1],
    capEnds: true
  });
  const bodyMesh = markNamedPart(makeMesh('sock_body', bodyGeo, matKnit));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Primary: Contrasting rounded heel & toe knit patches
  const heelGeo = makeSmoothBlob(0.110 * S, {
    wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.025, freq: 2.4,
    scaleX: 1.02, scaleY: 1.02, scaleZ: 0.80, seed: 11
  });
  const heelMesh = markNamedPart(makeMesh('sock_heel_patch', heelGeo, matPatch));
  heelMesh.position.set(L.shaftX - 0.046 * S, 0.112 * S, 0);
  animGroup.add(heelMesh);
  heelGeo.dispose();

  const toeGeo = makeSmoothBlob(0.106 * S, {
    wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.025, freq: 2.4,
    scaleX: 1.10, scaleY: 1.02, scaleZ: 0.82, seed: 19
  });
  const toeMesh = markNamedPart(makeMesh('sock_toe_patch', toeGeo, matPatch));
  toeMesh.position.set(0.205 * S, 0.128 * S, 0);
  animGroup.add(toeMesh);
  toeGeo.dispose();

  // Primary: Watertight folded sherpa fleece cuff with hollow top cavity
  const cuffGeo = makeLatheProfile([
    [0, 0.022 * S],
    [0.088 * S, 0.022 * S],
    [0.095 * S, L.cuffH - 0.014 * S],
    [0.118 * S, L.cuffH + 0.008 * S],
    [0.145 * S, L.cuffH - 0.016 * S],
    [L.cuffRx, L.cuffH * 0.50],
    [0.144 * S, 0.016 * S],
    [0.124 * S, -0.006 * S],
    [0.096 * S, 0.004 * S],
    [0, 0.004 * S]
  ], lodSeg(24, 14), [1.0, 1.0, 0.80]);
  const cuffMesh = markNamedPart(makeMesh('sock_cuff', cuffGeo, matCuff));
  cuffMesh.position.set(L.shaftX, L.cuffBotY, 0);
  animGroup.add(cuffMesh);
  cuffGeo.dispose();

  // Secondary: Lower cuff trim band & mid-shaft knit stripe band (proud of shaft to prevent Z-fighting)
  const seamGeo = makeLatheProfile([
    [0, -0.014 * S],
    [0.126 * S, -0.014 * S],
    [0.130 * S, 0.0],
    [0.126 * S, 0.014 * S],
    [0, 0.014 * S]
  ], lodSeg(22, 12), [1.0, 1.0, 0.80]);
  const seamMesh = makeMesh('sock_cuff_seam', seamGeo, matRibbon);
  seamMesh.position.set(L.shaftX - 0.004 * S, L.cuffBotY - 0.014 * S, 0);
  animGroup.add(seamMesh);
  seamGeo.dispose();

  const bandGeo = makeLatheProfile([
    [0, -0.024 * S],
    [0.121 * S, -0.024 * S],
    [0.124 * S, 0.0],
    [0.121 * S, 0.024 * S],
    [0, 0.024 * S]
  ], lodSeg(22, 12), [1.0, 1.0, 0.80]);
  const bandMesh = markNamedPart(makeMesh('sock_knit_band', bandGeo, matPatch));
  bandMesh.position.set(L.shaftX - 0.016 * S, midShaftY + 0.02 * S, 0);
  animGroup.add(bandMesh);
  bandGeo.dispose();

  // Secondary: Back-3/4 handcrafted knit buttons & rear stitched seam detail
  const backBtnGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (let bi = 0; bi < 3; bi++) {
    const by = L.cuffBotY - (0.065 + bi * 0.058) * S;
    const btn = makeMesh(`sock_back_stitch_${bi + 1}`, backBtnGeo, matCuff);
    btn.position.set(L.shaftX - 0.015 * S, by, -(L.rShaft * 0.78 + 0.004 * S));
    btn.scale.set(1.0, 1.0, 0.55);
    animGroup.add(btn);
  }
  backBtnGeo.dispose();

  // Secondary: Rear-top hanging strap loop + brass mantel ring + button rivet
  const loopPts = [
    [L.shaftX - 0.115 * S, L.cuffTopY - 0.028 * S, -0.018 * S],
    [L.shaftX - 0.168 * S, L.cuffTopY + 0.028 * S, -0.022 * S],
    [L.shaftX - 0.145 * S, L.cuffTopY + 0.068 * S, -0.022 * S],
    [L.shaftX - 0.095 * S, L.cuffTopY + 0.015 * S, -0.018 * S]
  ];
  const loopGeo = makeTaperedTube(loopPts, 0.014 * S, 14, 8, {
    profile: 'strap',
    aspect: 0.48,
    normalHint: [0, 0, 1],
    capEnds: true
  });
  const loopMesh = markNamedPart(makeMesh('sock_hang_loop', loopGeo, matPatch));
  animGroup.add(loopMesh);
  loopGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(0.024 * S, 0.006 * S, 8, 16);
  const ringMesh = markNamedPart(makeMesh('sock_hang_ring', ringGeo, matBrass));
  ringMesh.position.set(L.shaftX - 0.160 * S, L.cuffTopY + 0.058 * S, -0.022 * S);
  ringMesh.rotation.y = 0.25;
  animGroup.add(ringMesh);
  ringGeo.dispose();

  const loopBtnGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const loopBtn = makeMesh('sock_loop_button', loopBtnGeo, matBrass);
  loopBtn.position.set(L.shaftX - 0.125 * S, L.cuffTopY - 0.026 * S, 0.008 * S);
  loopBtn.scale.set(1.0, 1.0, 0.55);
  animGroup.add(loopBtn);
  loopBtnGeo.dispose();

  // Secondary: Front cuff wooden nameplate plaque + NOEL decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.064 * S, 0.018 * S, 0.010 * S, 2, 2.4));
  const plaqueMesh = markNamedPart(makeMesh('sock_cuff_plaque', plaqueGeo, matWoodTag));
  plaqueMesh.position.set(L.shaftX - 0.008 * S, L.cuffBotY + L.cuffH * 0.54, L.cuffRz + 0.002 * S);
  plaqueMesh.rotation.z = 0.04;
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matNameplateDecal = makeCanvasDecal('mat_sock_nameplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#B88450';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF5E4';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#5C1B24';
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NOEL', w * 0.5, h * 0.53, w - 44);
  }, { width: 256, height: 128, roughness: 0.62, metalness: 0.04 });
  mountSurfaceDecal('sock_nameplate_text', plaqueMesh, matNameplateDecal, [0.125 * S, 0.050 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Secondary: Circular felt snowflake medallion on front mid-shaft
  const medGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rMedallion, -0.008 * S],
    [L.rMedallion, 0.006 * S],
    [L.rMedallion * 0.90, 0.010 * S],
    [0, 0.010 * S]
  ], lodSeg(18, 12));
  const medMesh = markNamedPart(makeMesh('sock_front_medallion', medGeo, matCuff));
  medMesh.rotation.x = Math.PI * 0.5;
  medMesh.position.set(L.shaftX - 0.014 * S, midShaftY + 0.02 * S, L.rShaft * 0.80 + 0.010 * S);
  animGroup.add(medMesh);
  medGeo.dispose();

  const matSnowflakeDecal = makeCanvasDecal('mat_sock_snowflake_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#FFF5E4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C42E3B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#2A6B47';
    ctx2d.lineWidth = 10;
    ctx2d.lineCap = 'round';
    for (let i = 0; i < 6; i++) {
      const ang = (i * Math.PI) / 3;
      const x2 = cx + Math.cos(ang) * w * 0.30;
      const y2 = cy + Math.sin(ang) * h * 0.30;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(x2, y2);
      ctx2d.stroke();
      const bx = cx + Math.cos(ang) * w * 0.18;
      const by = cy + Math.sin(ang) * h * 0.18;
      for (const sgn of [-1, 1]) {
        ctx2d.beginPath();
        ctx2d.moveTo(bx, by);
        ctx2d.lineTo(bx + Math.cos(ang + sgn * 0.7) * w * 0.09, by + Math.sin(ang + sgn * 0.7) * h * 0.09);
        ctx2d.stroke();
      }
    }
  }, { width: 256, height: 256, roughness: 0.78, metalness: 0.02, clipCircle: true });
  mountSurfaceDecal('sock_snowflake_emblem', medMesh, matSnowflakeDecal, [L.rMedallion * 1.68, L.rMedallion * 1.68], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Tertiary: Draped cuff fairy-light garland (localized nightMode emissive accent <= 10%)
  const wirePts = [
    [L.shaftX - L.cuffRx * 0.92, L.cuffBotY + L.cuffH * 0.34, 0.015 * S],
    [L.shaftX - L.cuffRx * 0.55, L.cuffBotY + L.cuffH * 0.18, L.cuffRz * 0.96],
    [L.shaftX, L.cuffBotY + L.cuffH * 0.14, L.cuffRz * 1.06],
    [L.shaftX + L.cuffRx * 0.55, L.cuffBotY + L.cuffH * 0.20, L.cuffRz * 0.94],
    [L.shaftX + L.cuffRx * 0.92, L.cuffBotY + L.cuffH * 0.38, 0.012 * S]
  ];
  const wireGeo = makeTaperedTube(wirePts, 0.0045 * S, 18, 6, { profile: 'round', capEnds: true });
  const wireMesh = makeMesh('fairy_wire', wireGeo, matWire);
  animGroup.add(wireMesh);
  wireGeo.dispose();

  const bulbGeo = makeLatheProfile([
    [0, 0],
    [L.rBulb * 0.65, 0.003 * S],
    [L.rBulb, 0.012 * S],
    [L.rBulb * 0.75, 0.024 * S],
    [0, 0.030 * S]
  ], 10);
  const bulbCoords = [
    [L.shaftX - L.cuffRx * 0.76, L.cuffBotY + L.cuffH * 0.23, L.cuffRz * 0.72, 0.25],
    [L.shaftX - L.cuffRx * 0.36, L.cuffBotY + L.cuffH * 0.14, L.cuffRz * 1.04, 0.10],
    [L.shaftX, L.cuffBotY + L.cuffH * 0.11, L.cuffRz * 1.09, 0.0],
    [L.shaftX + L.cuffRx * 0.36, L.cuffBotY + L.cuffH * 0.15, L.cuffRz * 1.02, -0.12],
    [L.shaftX + L.cuffRx * 0.76, L.cuffBotY + L.cuffH * 0.25, L.cuffRz * 0.68, -0.25]
  ];
  for (let fi = 0; fi < bulbCoords.length; fi++) {
    const [bx, by, bz, rz] = bulbCoords[fi];
    const bulb = makeMesh(`fairy_bulb_${fi + 1}`, bulbGeo, matFairyGlow, false);
    bulb.position.set(bx, by, bz);
    bulb.rotation.set(Math.PI, 0, rz);
    animGroup.add(bulb);
  }
  bulbGeo.dispose();

  // Structure Knob 1: Holly sprig, berries & twin brass sleigh bells
  if (hasHollyBells) {
    const pinX = L.shaftX + L.cuffRx * 0.72;
    const pinY = L.cuffBotY + L.cuffH * 0.44;
    const pinZ = L.cuffRz * 0.78;

    const leafPts = [
      [0, 0],
      [0.024 * S, 0.014 * S],
      [0.018 * S, 0.034 * S],
      [0.032 * S, 0.052 * S],
      [0.018 * S, 0.072 * S],
      [0, 0.095 * S],
      [-0.018 * S, 0.072 * S],
      [-0.032 * S, 0.052 * S],
      [-0.018 * S, 0.034 * S],
      [-0.024 * S, 0.014 * S]
    ];
    const leafGeo = makeBeveledExtrude(leafPts, 0.008 * S, 0.003 * S, {
      axis: 'z',
      bevelSegments: 1,
      cornerRadius: 0.004 * S
    });
    const leafAngles = [
      [0.18, 0.35, -0.45],
      [0.24, 0.28, -1.25],
      [0.14, 0.42, 0.38]
    ];
    for (let li = 0; li < leafAngles.length; li++) {
      const [rx, ry, rz] = leafAngles[li];
      const leaf = makeMesh(`holly_leaf_${li + 1}`, leafGeo, matHolly);
      leaf.position.set(pinX, pinY, pinZ);
      leaf.rotation.set(rx + (rand() - 0.5) * 0.08, ry, rz + (rand() - 0.5) * 0.08);
      animGroup.add(leaf);
    }
    leafGeo.dispose();

    const berryGeo = new THREE.SphereGeometry(L.rBerry, 10, 8);
    const berryOffsets = [
      [0, 0.006 * S, 0.016 * S],
      [0.016 * S, -0.008 * S, 0.012 * S],
      [-0.012 * S, -0.012 * S, 0.014 * S]
    ];
    for (let bi = 0; bi < berryOffsets.length; bi++) {
      const [dx, dy, dz] = berryOffsets[bi];
      const berry = makeMesh(`holly_berry_${bi + 1}`, berryGeo, matBerry);
      berry.position.set(pinX + dx, pinY + dy, pinZ + dz);
      animGroup.add(berry);
    }
    berryGeo.dispose();

    const bellGeo = makeLatheProfile([
      [0, -L.rBell],
      [L.rBell * 0.72, -L.rBell * 0.85],
      [L.rBell * 0.98, -L.rBell * 0.16],
      [L.rBell * 1.12, 0.0],
      [L.rBell * 0.98, L.rBell * 0.16],
      [L.rBell * 0.76, L.rBell * 0.82],
      [L.rBell * 0.25, L.rBell * 1.05],
      [0, L.rBell * 1.08]
    ], lodSeg(16, 10));
    const bellTargets = [
      [pinX + 0.022 * S, pinY - 0.068 * S, pinZ + 0.012 * S],
      [pinX - 0.020 * S, pinY - 0.095 * S, pinZ + 0.020 * S]
    ];
    for (let bi = 0; bi < bellTargets.length; bi++) {
      const [tx, ty, tz] = bellTargets[bi];
      makeStrutBetween(
        `sleigh_bell_cord_${bi + 1}`,
        [pinX, pinY - 0.005 * S, pinZ + 0.006 * S],
        [tx, ty + L.rBell * 0.85, tz],
        0.004 * S,
        matRibbon,
        { embed: 0.006 * S, parent: animGroup }
      );
      const bell = markNamedPart(makeMesh(`sleigh_bell_${bi + 1}`, bellGeo, matBrass));
      bell.position.set(tx, ty, tz);
      bell.rotation.z = bi === 0 ? 0.16 : -0.12;
      animGroup.add(bell);
    }
    bellGeo.dispose();
  }

  // Structure Knob 2: Overflowing gifts peeking out of the hollow cuff cavity
  if (hasGiftStuffing) {
    // 1) Peppermint Candy Cane leaning out the left side
    const canePts = [
      [L.shaftX - 0.022 * S, L.cuffTopY - 0.085 * S, 0.010 * S],
      [L.shaftX - 0.048 * S, L.cuffTopY + 0.045 * S, 0.015 * S],
      [L.shaftX - 0.068 * S, L.cuffTopY + 0.118 * S, 0.018 * S],
      [L.shaftX - 0.105 * S, L.cuffTopY + 0.132 * S, 0.018 * S],
      [L.shaftX - 0.134 * S, L.cuffTopY + 0.100 * S, 0.016 * S],
      [L.shaftX - 0.138 * S, L.cuffTopY + 0.068 * S, 0.014 * S]
    ];
    const caneGeo = makeTaperedTube(canePts, 0.017 * S, lodSeg(22, 14), lodSeg(12, 8), {
      profile: 'round',
      capEnds: true
    });
    const caneMesh = markNamedPart(makeMesh('gift_candy_cane', caneGeo, matCuff));
    animGroup.add(caneMesh);
    caneGeo.dispose();

    // Red peppermint stripe collars along the candy cane shaft
    const stripeGeo = makeLatheProfile([
      [0, -0.008 * S],
      [0.0195 * S, -0.008 * S],
      [0.0195 * S, 0.008 * S],
      [0, 0.008 * S]
    ], 12);
    const stripeCoords = [
      [L.shaftX - 0.036 * S, L.cuffTopY - 0.015 * S, 0.013 * S, 0.22],
      [L.shaftX - 0.049 * S, L.cuffTopY + 0.048 * S, 0.016 * S, 0.26],
      [L.shaftX - 0.064 * S, L.cuffTopY + 0.104 * S, 0.018 * S, 0.42]
    ];
    for (let si = 0; si < stripeCoords.length; si++) {
      const [sx, sy, sz, rz] = stripeCoords[si];
      const stripe = makeMesh(`candy_cane_stripe_${si + 1}`, stripeGeo, matBerry);
      stripe.position.set(sx, sy, sz);
      stripe.rotation.z = rz;
      animGroup.add(stripe);
    }
    stripeGeo.dispose();

    // 2) Miniature wrapped gift box tucked into the right side of the cuff
    const gW = 0.092 * S;
    const gH = 0.088 * S;
    const gD = 0.082 * S;
    const giftGroup = new THREE.Group();
    giftGroup.name = 'gift_box_cluster';
    giftGroup.position.set(L.shaftX + 0.044 * S, L.cuffTopY + 0.022 * S, 0.008 * S);
    giftGroup.rotation.set(0.10, -0.28, -0.22);
    animGroup.add(giftGroup);

    const giftBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(gW, gH, gD, 0.010 * S, 2, 2.5));
    const giftBox = markNamedPart(makeMesh('gift_mini_box', giftBoxGeo, matGift));
    giftGroup.add(giftBox);
    giftBoxGeo.dispose();

    const ribXGeo = makeRoundedBox(gW + 0.010 * S, gH + 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.5);
    const ribX = makeMesh('gift_ribbon_x', ribXGeo, matRibbon);
    giftGroup.add(ribX);
    ribXGeo.dispose();

    const ribZGeo = makeRoundedBox(0.018 * S, gH + 0.012 * S, gD + 0.012 * S, 0.003 * S, 1, 2.5);
    const ribZ = makeMesh('gift_ribbon_z', ribZGeo, matRibbon);
    giftGroup.add(ribZ);
    ribZGeo.dispose();

    const bowLoopGeo = new THREE.TorusGeometry(0.019 * S, 0.006 * S, 8, 12);
    for (const [bIdx, sgn] of [[1, -1], [2, 1]]) {
      const loop = makeMesh(`gift_bow_${bIdx}`, bowLoopGeo, matRibbon);
      loop.position.set(sgn * 0.016 * S, gH * 0.5 + 0.014 * S, 0);
      loop.rotation.set(0.25, sgn * 0.35, sgn * 0.55);
      giftGroup.add(loop);
    }
    bowLoopGeo.dispose();

    // 3) Glowing festive star ornament peeking from center-rear of cuff
    const starPts = [];
    for (let i = 0; i < 10; i++) {
      const ang = (i * Math.PI) / 5 + Math.PI * 0.5;
      const rad = i % 2 === 0 ? 0.044 * S : 0.019 * S;
      starPts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
    }
    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.016 * S, 0.005 * S, {
      axis: 'z',
      bevelSegments: 1
    }));
    const starPos = [L.shaftX + 0.004 * S, L.cuffTopY + 0.125 * S, -0.032 * S];
    makeStrutBetween(
      'gift_star_stem',
      [L.shaftX, L.cuffTopY - 0.055 * S, -0.024 * S],
      [starPos[0], starPos[1] - 0.025 * S, starPos[2]],
      0.005 * S,
      matBrass,
      { embed: 0.008 * S, parent: animGroup }
    );
    const starMesh = markNamedPart(makeMesh('gift_star_head', starGeo, matFairyGlow, false));
    starMesh.position.set(starPos[0], starPos[1], starPos[2]);
    starMesh.rotation.set(-0.08, 0.18, 0.08);
    animGroup.add(starMesh);
    starGeo.dispose();
  }

  // Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [L.shaftX, L.cuffTopY - 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [L.shaftX - 0.160 * S, L.cuffTopY + 0.058 * S, -0.022 * S], [0, Math.PI, 0], {
    accepts: ['prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_christmas_sock',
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