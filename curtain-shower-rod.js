// Asset: curtain_shower_rod | Pack: interior | OpenPoly3D V1.0 Recipe
// Telescopic bathroom shower rod with wall escutcheons, roller rings, sliding pleated curtain & hanging caddy.
// Rig: hinge_mechanism (prismatic_slide curtain along X) | Align: bottom-only

export const meta = {
  id: 'curtain_shower_rod',
  name: 'Curtain Shower Rod',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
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
  affordances: ['bathroom_fixture', 'sliding_curtain', 'wall_tension_rod', 'customizable_colorway'],
  sceneTags: ['bathroom', 'shower', 'curtain', 'rod', 'interior', 'fixture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Hanging shower caddy tray for placing soap, sponges, or toiletry bottles',
    top_stack: 'Top center of the telescopic rod for hanging towels or bath accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'chrome_linen',
      options: ['chrome_linen', 'brushed_brass', 'matte_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rodWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.50,
      min: 1.10,
      max: 1.90,
      step: 0.10
    },
    hasCurtain: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHangingCaddy: {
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
      step: 0.2
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Chrome & Linen Shower Set',
      values: { colorway: 'chrome_linen', accentColor: '', rodWidth: 1.50, hasCurtain: true, hasHangingCaddy: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Bare Compact Tension Rod',
      values: { colorway: 'matte_slate', accentColor: '', rodWidth: 1.10, hasCurtain: false, hasHangingCaddy: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Wide Brass Hotel Shower',
      values: { colorway: 'brushed_brass', accentColor: '', rodWidth: 1.90, hasCurtain: true, hasHangingCaddy: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Spa Nightlight Mode',
      values: { colorway: 'matte_slate', accentColor: '#00E5FF', rodWidth: 1.50, hasCurtain: true, hasHangingCaddy: false, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Rod with Caddy',
      values: { colorway: 'brushed_brass', accentColor: '#FF9E2C', rodWidth: 1.60, hasCurtain: false, hasHangingCaddy: true, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'ceramic_clawfoot_bathtub',
    'wall_mounted_towel_warmer',
    'modern_bathroom_vanity',
    'rainfall_shower_head_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSubdividedSheet,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['chrome_linen', 'brushed_brass', 'matte_slate'], 'chrome_linen');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rodWidth = clamp(options.rodWidth, 1.10, 1.90, 1.50);
  const hasCurtain = options.hasCurtain !== undefined ? Boolean(options.hasCurtain) : true;
  const hasHangingCaddy = options.hasHangingCaddy !== undefined ? Boolean(options.hasHangingCaddy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, rodWidth, hasCurtain, hasHangingCaddy, openAmount, nightMode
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
    chrome_linen:  { metal: '#C4CFD9', trim: '#92A1B0', rubber: '#333A42', fabric: '#F3EEE4', hem: '#6FA3B8', soap: '#8FD3F4', bottle: '#FFF6E5', glow: '#FF9E2C' },
    brushed_brass: { metal: '#D4A24C', trim: '#A87C32', rubber: '#3D352E', fabric: '#FFF6E5', hem: '#3B8C5A', soap: '#F4C6A8', bottle: '#E2C285', glow: '#FFB84D' },
    matte_slate:   { metal: '#3E4652', trim: '#7A8594', rubber: '#22262C', fabric: '#DCE4EC', hem: '#2F6FD6', soap: '#56A846', bottle: '#C93B4B', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.chrome_linen;
  const glowHex = resolveHex(accentColor, pal.glow);

  const halfW = rodWidth * 0.5;
  const flangeDepth = 0.075;
  const usableSpan = rodWidth - flangeDepth * 2 - 0.04;
  const curtainW = usableSpan * 0.72;
  const slideStroke = Math.max(0.12, usableSpan - curtainW - 0.02);
  const ringCount = clamp(Math.round(rodWidth * 6), 7, 11, 9);
  const rodY = hasCurtain ? 1.88 : 0.36;

  const L = strictLayout({
    rodWidth,
    halfW,
    rodY,
    flangeDepth,
    rFlange: 0.048,
    rRodOuter: 0.018,
    rRodInner: 0.0155,
    junctionX: halfW * 0.14,
    usableSpan,
    curtainW,
    curtainH: 1.76,
    slideStroke,
    slideOriginX: -usableSpan * 0.5 + 0.01,
    ringCount,
    rRing: 0.032,
    rRingTube: 0.0052,
    rGrommet: 0.013,
    caddyX: halfW - flangeDepth * 0.58,
    caddyDropY: 0.34,
    caddyW: 0.22,
    caddyH: 0.088,
    caddyD: 0.115,
    smoothness: roleProfile.smoothness || 2.4
  });

  const matMetal = makeMat('mat_rod_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTrim = makeMat('mat_rod_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
  });
  const matRubber = makeMat('mat_rod_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matFabric = makeMat('mat_curtain_fabric', 'cloth_accent', {
    color: pal.fabric, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matHem = makeMat('mat_curtain_hem', 'cloth_accent', {
    color: pal.hem, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBottle = makeMat('mat_caddy_bottle', 'primary_surface', {
    color: pal.bottle, roughness: 0.36, metalness: 0.04
  });
  const matSoap = makeMat('mat_caddy_soap', 'primary_surface', {
    color: pal.soap, roughness: 0.46, metalness: 0.02
  });
  const matGlow = makeMat('mat_flange_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.chrome_linen;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rod_metal) matByName.mat_rod_metal.color.set(p.metal);
    if (matByName.mat_rod_trim) matByName.mat_rod_trim.color.set(p.trim);
    if (matByName.mat_rod_rubber) matByName.mat_rod_rubber.color.set(p.rubber);
    if (matByName.mat_curtain_fabric) matByName.mat_curtain_fabric.color.set(p.fabric);
    if (matByName.mat_curtain_hem) matByName.mat_curtain_hem.color.set(p.hem);
    if (matByName.mat_caddy_bottle) matByName.mat_caddy_bottle.color.set(p.bottle);
    if (matByName.mat_caddy_soap) matByName.mat_caddy_soap.color.set(p.soap);
    if (matByName.mat_flange_glow) {
      matByName.mat_flange_glow.color.set(gHex);
      setDayEmissive(matByName.mat_flange_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_flange_glow, gHex, 1.45);
    }
  });

  // --- Primary: Telescopic Rod Bar & Locking Tension Collar ---
  const outerLen = L.halfW + L.junctionX - L.flangeDepth * 0.55;
  const outerGeo = makeLatheProfile([
    [0, 0], [L.rRodOuter, 0], [L.rRodOuter, outerLen], [0, outerLen]
  ], 16);
  const rodOuter = markNamedPart(makeMesh('rod_outer_tube', outerGeo, matMetal));
  rodOuter.rotation.z = -Math.PI * 0.5;
  rodOuter.position.set(-L.halfW + L.flangeDepth * 0.55, L.rodY, 0);
  animGroup.add(rodOuter);
  outerGeo.dispose();

  const innerStart = L.junctionX - 0.05;
  const innerLen = (L.halfW - L.flangeDepth * 0.55) - innerStart;
  const innerGeo = makeLatheProfile([
    [0, 0], [L.rRodInner, 0], [L.rRodInner, innerLen], [0, innerLen]
  ], 16);
  const rodInner = markNamedPart(makeMesh('rod_inner_tube', innerGeo, matMetal));
  rodInner.rotation.z = -Math.PI * 0.5;
  rodInner.position.set(innerStart, L.rodY, 0);
  animGroup.add(rodInner);
  innerGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, -0.028], [L.rRodOuter + 0.004, -0.028], [L.rRodOuter + 0.008, -0.018],
    [L.rRodOuter + 0.008, 0.018], [L.rRodInner + 0.005, 0.028], [0, 0.028]
  ], 16);
  const lockCollar = markNamedPart(makeMesh('rod_tension_collar', collarGeo, matTrim));
  lockCollar.rotation.z = -Math.PI * 0.5;
  lockCollar.position.set(L.junctionX, L.rodY, 0);
  animGroup.add(lockCollar);
  collarGeo.dispose();

  const gripGeo = new THREE.TorusGeometry(L.rRodOuter + 0.0075, 0.0032, 8, 16);
  for (const [gTag, gx] of [['l', L.junctionX - 0.014], ['r', L.junctionX + 0.014]]) {
    const grip = makeMesh(`rod_grip_ring_${gTag}`, gripGeo, matRubber);
    grip.rotation.y = Math.PI * 0.5;
    grip.position.set(gx, L.rodY, 0);
    animGroup.add(grip);
  }
  gripGeo.dispose();

  // --- Secondary: Left & Right Wall Escutcheon Flanges, Gaskets, Screws & Nightlight Halos ---
  const padGeo = makeLatheProfile([
    [0, 0], [L.rFlange + 0.004, 0], [L.rFlange + 0.004, 0.012], [L.rFlange - 0.002, 0.014], [0, 0.014]
  ], 18);
  const bellGeo = makeLatheProfile([
    [0, 0.010], [L.rFlange, 0.010], [L.rFlange, 0.024], [L.rFlange * 0.72, 0.046],
    [L.rRodOuter + 0.010, 0.062], [L.rRodOuter + 0.006, L.flangeDepth], [0, L.flangeDepth]
  ], 18);
  const neckRingGeo = makeLatheProfile([
    [0, 0.058], [L.rRodOuter + 0.012, 0.058], [L.rRodOuter + 0.012, 0.072], [0, 0.072]
  ], 16);
  const glowRingGeo = new THREE.TorusGeometry(L.rFlange * 0.82, 0.0042, 8, 18);
  const screwGeo = new THREE.CylinderGeometry(0.0055, 0.0055, 0.014, 8);

  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const wallX = sgn * L.halfW;
    const rotZ = sgn < 0 ? -Math.PI * 0.5 : Math.PI * 0.5;

    const pad = markNamedPart(makeMesh(`flange_pad_${tag}`, padGeo, matRubber));
    pad.rotation.z = rotZ;
    pad.position.set(wallX, L.rodY, 0);

    const bell = markNamedPart(makeMesh(`flange_bell_${tag}`, bellGeo, matMetal));
    bell.rotation.z = rotZ;
    bell.position.set(wallX, L.rodY, 0);

    const neck = makeMesh(`flange_collar_${tag}`, neckRingGeo, matTrim);
    neck.rotation.z = rotZ;
    neck.position.set(wallX, L.rodY, 0);

    const glow = makeMesh(`flange_glow_${tag}`, glowRingGeo, matGlow, false);
    glow.rotation.y = Math.PI * 0.5;
    glow.position.set(wallX - sgn * 0.036, L.rodY, 0);

    const screwTop = makeMesh(`flange_screw_top_${tag}`, screwGeo, matTrim);
    screwTop.position.set(wallX - sgn * 0.054, L.rodY + L.rRodOuter + 0.011, 0);

    const screwBack = makeMesh(`flange_screw_back_${tag}`, screwGeo, matTrim);
    screwBack.rotation.x = Math.PI * 0.5;
    screwBack.position.set(wallX - sgn * 0.054, L.rodY, -(L.rRodOuter + 0.011));

    animGroup.add(pad, bell, neck, glow, screwTop, screwBack);
  }
  padGeo.dispose();
  bellGeo.dispose();
  neckRingGeo.dispose();
  glowRingGeo.dispose();
  screwGeo.dispose();

  // --- Articulated Sliding Curtain & Roller Rings (prismatic_slide along X) ---
  const curtainSlidePivot = markNamedPart(mountPivotAtLocal('curtain_slide_pivot', animGroup, [L.slideOriginX, L.rodY, 0], {
    role: 'curtain_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [0, L.slideStroke] },
    defaultOpenRatio: openAmount
  }));
  const curtainSlideOffset = makeOffsetGroup(curtainSlidePivot, 'curtain_slide_offset', {
    pos: [openAmount * L.slideStroke, 0, 0]
  });

  const ringStep = L.curtainW / (L.ringCount - 1);
  const ringCenterY = L.rRodOuter - (L.rRing - L.rRingTube);
  const ringGeo = new THREE.TorusGeometry(L.rRing, L.rRingTube, 8, 16);
  const rollerGeo = new THREE.SphereGeometry(0.0068, 8, 6);
  const claspGeo = new THREE.CylinderGeometry(0.0045, 0.0045, 0.026, 6);
  const grommetGeo = new THREE.TorusGeometry(L.rGrommet, 0.0038, 6, 12);

  for (let i = 0; i < L.ringCount; i++) {
    const rx = i * ringStep;
    const ring = makeMesh(`curtain_ring_${i + 1}`, ringGeo, matTrim);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(rx, ringCenterY, 0);

    const roller = makeMesh(`curtain_roller_${i + 1}`, rollerGeo, matMetal);
    roller.position.set(rx, L.rRodOuter + 0.005, 0);

    const clasp = makeMesh(`curtain_clasp_${i + 1}`, claspGeo, matTrim);
    clasp.position.set(rx, ringCenterY - L.rRing - 0.010, 0);

    curtainSlideOffset.add(ring, roller, clasp);

    if (hasCurtain) {
      const grommet = makeMesh(`curtain_grommet_${i + 1}`, grommetGeo, matMetal);
      grommet.position.set(rx, -0.068, 0);
      curtainSlideOffset.add(grommet);
    }
  }
  ringGeo.dispose();
  rollerGeo.dispose();
  claspGeo.dispose();
  grommetGeo.dispose();

  if (hasCurtain) {
    const pleatCount = L.ringCount - 1;
    const pleatAmp = 0.026;
    const sheetTopY = -0.050;

    const curtainGeo = makeSubdividedSheet(L.curtainW + 0.04, L.curtainH, 0.008, {
      segX: 28, segY: 14, pleatAmp, pleatCount, curveZ: 0.008, centered: true
    });
    const curtainMesh = markNamedPart(makeMesh('curtain_fabric_main', curtainGeo, matFabric));
    curtainMesh.position.set(L.curtainW * 0.5, sheetTopY - L.curtainH * 0.5, 0);
    curtainSlideOffset.add(curtainMesh);
    curtainGeo.dispose();

    const headerH = 0.082;
    const headerGeo = makeSubdividedSheet(L.curtainW + 0.042, headerH, 0.016, {
      segX: 28, segY: 4, pleatAmp, pleatCount, curveZ: 0.008, centered: true
    });
    const headerMesh = markNamedPart(makeMesh('curtain_header_band', headerGeo, matHem));
    headerMesh.position.set(L.curtainW * 0.5, sheetTopY - headerH * 0.5 + 0.002, 0);
    curtainSlideOffset.add(headerMesh);
    headerGeo.dispose();

    const hemH = 0.14;
    const hemGeo = makeSubdividedSheet(L.curtainW + 0.042, hemH, 0.016, {
      segX: 28, segY: 4, pleatAmp, pleatCount, curveZ: 0.008, centered: true
    });
    const hemMesh = markNamedPart(makeMesh('curtain_hem_band', hemGeo, matHem));
    hemMesh.position.set(L.curtainW * 0.5, sheetTopY - L.curtainH + hemH * 0.5 - 0.002, 0);
    curtainSlideOffset.add(hemMesh);
    hemGeo.dispose();
  }

  // --- Tertiary: Optional Over-Collar Hanging Shower Caddy with Shampoo Bottle & Soap ---
  if (hasHangingCaddy) {
    const cx = L.caddyX;
    const basketY = L.rodY - L.caddyDropY;

    const hookLoop = markNamedPart(makeMesh('caddy_hook_loop', new THREE.TorusGeometry(L.rRodOuter + 0.014, 0.0055, 8, 16), matTrim));
    hookLoop.rotation.y = Math.PI * 0.5;
    hookLoop.position.set(cx, L.rodY, 0);
    animGroup.add(hookLoop);

    makeStrutBetween('caddy_drop_stem', [cx, L.rodY - L.rRodOuter - 0.012, 0], [cx, basketY + 0.02, -L.caddyD * 0.32], 0.0055, matTrim, {
      parent: animGroup, embed: 0.012
    });
    makeStrutBetween('caddy_brace_l', [cx, basketY + 0.09, -L.caddyD * 0.25], [cx - L.caddyW * 0.42, basketY + L.caddyH * 0.42, 0], 0.0045, matTrim, {
      parent: animGroup, embed: 0.010
    });
    makeStrutBetween('caddy_brace_r', [cx, basketY + 0.09, -L.caddyD * 0.25], [cx + L.caddyW * 0.42, basketY + L.caddyH * 0.42, 0], 0.0045, matTrim, {
      parent: animGroup, embed: 0.010
    });

    const basketGeo = makeRecessedPanel(L.caddyW, L.caddyH, L.caddyD, 0.014, L.caddyH * 0.78, 0.006, { upAxis: '+y' });
    const basketMesh = markNamedPart(makeMesh('caddy_basket', basketGeo, matMetal));
    basketMesh.position.set(cx, basketY, 0);
    animGroup.add(basketMesh);
    basketGeo.dispose();

    const floorY = basketY - L.caddyH * 0.5 + L.caddyH * 0.22;
    const bottleGeo = makeLatheProfile([
      [0, 0], [0.028, 0], [0.032, 0.012], [0.032, 0.11], [0.018, 0.132], [0.013, 0.135], [0.013, 0.155], [0, 0.155]
    ], 14);
    const bottleMesh = markNamedPart(makeMesh('caddy_shampoo_bottle', bottleGeo, matBottle));
    bottleMesh.position.set(cx - 0.044, floorY - 0.004, 0.004);
    animGroup.add(bottleMesh);
    bottleGeo.dispose();

    const pumpSpout = makeMesh('caddy_bottle_pump', bakeConvexEdgeHighlight(makeRoundedBox(0.014, 0.012, 0.042, 0.004, 1, L.smoothness)), matTrim);
    pumpSpout.position.set(cx - 0.044, floorY + 0.158, 0.016);
    animGroup.add(pumpSpout);

    const soapMesh = markNamedPart(makeMesh('caddy_soap_bar', makeRoundedBox(0.072, 0.028, 0.048, 0.010, 2, 2.2), matSoap));
    soapMesh.position.set(cx + 0.045, floorY + 0.010, 0.004);
    soapMesh.rotation.y = -0.14;
    animGroup.add(soapMesh);

    const matCaddyDecal = makeCanvasDecal('mat_caddy_badge_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B3440';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SPA BATH', w * 0.5, h * 0.5, w - 28);
    }, { width: 256, height: 96, roughness: 0.34, metalness: 0.12 });
    mountSurfaceDecal('caddy_front_badge', basketMesh, matCaddyDecal, [0.13, 0.044], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });

    addSocket('slot_1', animGroup, [cx, floorY + 0.01, 0], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  } else {
    addSocket('slot_1', animGroup, [L.caddyX, L.rodY - 0.04, 0], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }

  addSocket('top_stack', animGroup, [0, L.rodY + L.rRodOuter, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_shower_rod_assembly',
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