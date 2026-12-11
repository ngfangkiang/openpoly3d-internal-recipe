// Asset: magnetic_knife_bar | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted wall-mounted magnetic kitchen knife bar with 5 chef knife profiles, optional backboard, and under-bar LED strip.
export const meta = {
  id: 'magnetic_knife_bar',
  name: 'Magnetic Kitchen Knife Bar',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mountable', 'knife_storage', 'kitchen_fixture', 'customizable_colorway'],
  sceneTags: ['kitchen', 'interior', 'knife_bar', 'magnetic', 'culinary', 'wall_mount', 'wood', 'steel'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 34, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Far-left magnetic knife mounting zone',
    slot_2: 'Mid-left magnetic knife mounting zone',
    slot_3: 'Center magnetic knife mounting zone',
    slot_4: 'Mid-right magnetic knife mounting zone',
    slot_5: 'Far-right magnetic knife mounting zone'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'nordic_oak', 'obsidian_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.38,
      max: 0.68,
      step: 0.06
    },
    knifeCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 0,
      max: 5,
      step: 1
    },
    hasWallBackboard: {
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
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut Chef Bar',
      values: { colorway: 'walnut_brass', accentColor: '', barWidth: 0.54, knifeCount: 4, hasWallBackboard: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Nordic Strip',
      values: { colorway: 'nordic_oak', accentColor: '', barWidth: 0.38, knifeCount: 2, hasWallBackboard: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Master Obsidian Rack',
      values: { colorway: 'obsidian_steel', accentColor: '', barWidth: 0.68, knifeCount: 5, hasWallBackboard: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Under-Lit Evening Bar',
      values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', barWidth: 0.58, knifeCount: 4, hasWallBackboard: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Empty Minimalist Bar',
      values: { colorway: 'obsidian_steel', accentColor: '#00E5FF', barWidth: 0.50, knifeCount: 0, hasWallBackboard: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'kitchen_cutting_board',
    'chef_knife_set',
    'wall_spice_rack',
    'cast_iron_skillet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'nordic_oak', 'obsidian_steel'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barWidth = clamp(options.barWidth, 0.38, 0.68, 0.54);
  const knifeCount = clampInt(options.knifeCount, 0, 5, 4);
  const hasWallBackboard = options.hasWallBackboard !== undefined ? Boolean(options.hasWallBackboard) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, barWidth, knifeCount, hasWallBackboard, nightMode, scale: scaleVal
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
    walnut_brass:   { wood: '#7C4F2B', back: '#5D3A1F', trim: '#D4A24C', steel: '#C2CDD8', dark: '#363C46', handle: '#2F2520', glow: '#FF9E2C' },
    nordic_oak:     { wood: '#C8A476', back: '#A68358', trim: '#B8C4D0', steel: '#CCD6E0', dark: '#4A525E', handle: '#5A3A22', glow: '#FFE29A' },
    obsidian_steel: { wood: '#3A404A', back: '#2A2F38', trim: '#B8C4D0', steel: '#CFD9E3', dark: '#23272E', handle: '#1F2329', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const barW = barWidth * S;
  const barH = 0.068 * S;
  const barD = 0.032 * S;
  const backD = hasWallBackboard ? 0.016 * S : 0.0;
  const barCenterZ = backD + barD * 0.5;
  const barFrontZ = backD + barD;
  const railProtrude = 0.005 * S;
  const railFrontZ = barFrontZ + railProtrude;
  const endCapW = 0.020 * S;
  const backW = barW + 0.056 * S;
  const backH = barH + 0.092 * S;
  const usableSpan = barW - endCapW * 2.0 - 0.052 * S;

  const L = strictLayout({
    S, barW, barH, barD, backD, barCenterZ, barFrontZ,
    railProtrude, railFrontZ, endCapW, backW, backH, usableSpan,
    rRivet: 0.0042 * S,
    rPin: 0.0036 * S,
    rScrew: 0.0065 * S,
    rStandoff: 0.0095 * S,
    smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
  });

  const matWood = makeMat('mat_bar_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
  });
  const matBack = makeMat('mat_bar_backboard', 'wood_natural', {
    color: pal.back, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_bar_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_knife_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matDark = makeMat('mat_bar_dark_metal', 'metal_hardware', {
    color: pal.dark, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
  });
  const matHandle = makeMat('mat_knife_handle', 'secondary_trim', {
    color: pal.handle, roughness: 0.64, metalness: 0.04, microKind: 'leather'
  });
  const matLed = makeMat('mat_bar_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bar_wood) matByName.mat_bar_wood.color.set(p.wood);
    if (matByName.mat_bar_backboard) matByName.mat_bar_backboard.color.set(p.back);
    if (matByName.mat_bar_trim) matByName.mat_bar_trim.color.set(p.trim);
    if (matByName.mat_knife_steel) matByName.mat_knife_steel.color.set(p.steel);
    if (matByName.mat_bar_dark_metal) matByName.mat_bar_dark_metal.color.set(p.dark);
    if (matByName.mat_knife_handle) matByName.mat_knife_handle.color.set(p.handle);
    if (matByName.mat_bar_led) {
      matByName.mat_bar_led.color.set(gHex);
      setDayEmissive(matByName.mat_bar_led, gHex, 0.16);
      setNightEmissive(matByName.mat_bar_led, gHex, 1.45);
    }
  });

  // ---- Primary Wall Backboard (Optional Structure) ----
  if (hasWallBackboard) {
    const backGeo = makeRecessedPanel(L.backW, L.backH, L.backD, 0.018 * S, 0.005 * S, 0.005 * S, { upAxis: '+z' });
    const backMesh = markNamedPart(makeMesh('knife_bar_backboard', backGeo, matBack));
    backMesh.position.set(0, 0.014 * S, L.backD * 0.5);
    animGroup.add(backMesh);
    backGeo.dispose();

    const standoffGeo = makeLatheProfile([
      [0, 0], [L.rStandoff, 0], [L.rStandoff, 0.008 * S],
      [L.rStandoff * 0.72, 0.012 * S], [0, 0.012 * S]
    ], 10);
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
        const bolt = makeMesh(`knife_bar_standoff_${tag}`, standoffGeo, matTrim);
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(
          sx * (L.backW * 0.5 - 0.022 * S),
          0.014 * S + sy * (L.backH * 0.5 - 0.022 * S),
          L.backD - 0.002 * S
        );
        animGroup.add(bolt);
      }
    }
    standoffGeo.dispose();
  }

  // ---- Main Magnetic Bar Body ----
  const bodyGeo = makeRoundedBox(L.barW, L.barH, L.barD, 0.008 * S, 2, L.smooth);
  const bodyMesh = markNamedPart(makeMesh('knife_bar_body', bodyGeo, matWood));
  bodyMesh.position.set(0, 0, L.barCenterZ);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // ---- Rear French Cleat & Keyhole Hardware (-Z Back 3/4 Polish) ----
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barW * 0.78, L.barH * 0.54, 0.009 * S, 0.003 * S, 1, 2.8));
  const cleatMesh = markNamedPart(makeMesh('knife_bar_back_cleat', cleatGeo, matDark));
  cleatMesh.position.set(0, 0, 0.001 * S);
  animGroup.add(cleatMesh);
  cleatGeo.dispose();

  const keyholeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.007 * S, 0.003 * S, 1, 2.8));
  const screwGeo = new THREE.CylinderGeometry(L.rScrew, L.rScrew, 0.006 * S, 8);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const kx = sgn * (L.barW * 0.30);
    const kh = makeMesh(`knife_bar_keyhole_${tag}`, keyholeGeo, matTrim);
    kh.position.set(kx, 0, -0.0015 * S);
    animGroup.add(kh);

    const scr = makeMesh(`knife_bar_rear_screw_${tag}`, screwGeo, matDark);
    scr.rotation.x = Math.PI * 0.5;
    scr.position.set(kx, 0, -0.004 * S);
    animGroup.add(scr);
  }
  keyholeGeo.dispose();
  screwGeo.dispose();

  // ---- Chamfered Brass/Steel End Caps & 1.5x Domed Rivets ----
  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.endCapW, L.barH + 0.007 * S, L.barD + 0.007 * S, 0.006 * S, 2, 2.7));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const capX = sgn * (L.barW * 0.5 - L.endCapW * 0.35);
    const cap = markNamedPart(makeMesh(`knife_bar_endcap_${tag}`, endCapGeo, matTrim));
    cap.position.set(capX, 0, L.barCenterZ);
    animGroup.add(cap);

    for (const sy of [-1, 1]) {
      const rv = makeMesh(`knife_bar_end_rivet_${tag}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matDark);
      rv.position.set(capX, sy * (L.barH * 0.28), L.barFrontZ + 0.0045 * S);
      animGroup.add(rv);
    }
  }
  endCapGeo.dispose();
  rivetGeo.dispose();

  // ---- Twin Brushed-Steel Magnetic Contact Rails (+Z Face) ----
  const railW = L.barW - L.endCapW * 2.1;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railW, 0.011 * S, 0.008 * S, 0.0028 * S, 1, 2.8));
  for (const [rTag, ry] of [['top', L.barH * 0.23], ['bot', -L.barH * 0.23]]) {
    const rail = markNamedPart(makeMesh(`knife_bar_mag_rail_${rTag}`, railGeo, matSteel));
    rail.position.set(0, ry, L.barFrontZ + L.railProtrude - 0.003 * S);
    animGroup.add(rail);
  }
  railGeo.dispose();

  // ---- Top Decorative Inlay & 5 Slot Alignment Pins (Top-Down Polish) ----
  const topInlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(railW * 0.94, 0.005 * S, 0.008 * S, 0.002 * S, 1, 2.8));
  const topInlay = makeMesh('knife_bar_top_inlay', topInlayGeo, matTrim);
  topInlay.position.set(0, L.barH * 0.5 + 0.0015 * S, L.barCenterZ);
  animGroup.add(topInlay);
  topInlayGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.006 * S, 8);
  const slotXs = [];
  for (let i = 0; i < 5; i++) {
    const u = (i / 4) - 0.5;
    const sx = u * L.usableSpan;
    slotXs.push(sx);
    const pin = makeMesh(`knife_bar_slot_pin_${i + 1}`, pinGeo, matSteel);
    pin.position.set(sx, L.barH * 0.5 + 0.0035 * S, L.barCenterZ);
    animGroup.add(pin);
  }
  pinGeo.dispose();

  // ---- Center Maker's Plaque + Canvas Decal ----
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.016 * S, 0.006 * S, 0.002 * S, 1, 2.8));
  const badgeMesh = makeMesh('knife_bar_brand_badge', badgeGeo, matDark);
  badgeMesh.position.set(0, 0, L.barFrontZ + 0.002 * S);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_bar_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#F2E5C9';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER', w * 0.5, h * 0.52, w - 24);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('knife_bar_brand_decal', badgeMesh, matBadgeDecal, [0.060 * S, 0.013 * S], {
    face: '+z',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  // ---- Under-Bar LED Task Light Channel & Diffuser (-Y Edge) ----
  const ledHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(railW * 0.88, 0.008 * S, 0.012 * S, 0.0025 * S, 1, 2.8));
  const ledHousing = markNamedPart(makeMesh('knife_bar_led_housing', ledHousingGeo, matDark));
  ledHousing.position.set(0, -L.barH * 0.5 - 0.002 * S, L.barCenterZ - 0.002 * S);
  animGroup.add(ledHousing);
  ledHousingGeo.dispose();

  const ledStripGeo = makeRoundedBox(railW * 0.82, 0.005 * S, 0.007 * S, 0.0018 * S, 1, 2.6);
  const ledStrip = markNamedPart(makeMesh('knife_bar_led_strip', ledStripGeo, matLed, false));
  ledStrip.position.set(0, -L.barH * 0.5 - 0.0045 * S, L.barCenterZ - 0.002 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  // ---- Sculpted Culinary Knife Assemblies (0..5) ----
  const KNIFE_DEFS = {
    cleaver: {
      bladePts: [[-0.036, 0.0], [0.034, 0.0], [0.036, 0.168], [-0.034, 0.172]],
      bladeThick: 0.0042, handleLen: 0.116, handleW: 0.028, handleD: 0.020, rivets: 3, hasHole: true
    },
    chef: {
      bladePts: [[-0.023, 0.0], [0.021, 0.0], [0.018, 0.075], [0.010, 0.148], [-0.006, 0.198], [-0.020, 0.135]],
      bladeThick: 0.0036, handleLen: 0.118, handleW: 0.025, handleD: 0.019, rivets: 2, hasHole: false
    },
    santoku: {
      bladePts: [[-0.022, 0.0], [0.021, 0.0], [0.020, 0.112], [0.008, 0.156], [-0.014, 0.168], [-0.021, 0.120]],
      bladeThick: 0.0035, handleLen: 0.112, handleW: 0.024, handleD: 0.018, rivets: 2, hasHole: false
    },
    bread: {
      bladePts: [[-0.015, 0.0], [0.015, 0.0], [0.014, 0.185], [0.005, 0.210], [-0.012, 0.202], [-0.015, 0.120]],
      bladeThick: 0.0032, handleLen: 0.114, handleW: 0.023, handleD: 0.018, rivets: 2, hasHole: false
    },
    paring: {
      bladePts: [[-0.013, 0.0], [0.012, 0.0], [0.009, 0.068], [-0.004, 0.108], [-0.013, 0.065]],
      bladeThick: 0.0030, handleLen: 0.094, handleW: 0.020, handleD: 0.016, rivets: 2, hasHole: false
    }
  };

  const KNIFE_SETS = {
    0: [],
    1: [{ type: 'chef', slot: 2 }],
    2: [{ type: 'chef', slot: 1 }, { type: 'santoku', slot: 3 }],
    3: [{ type: 'cleaver', slot: 0 }, { type: 'chef', slot: 2 }, { type: 'paring', slot: 4 }],
    4: [{ type: 'cleaver', slot: 0 }, { type: 'chef', slot: 1 }, { type: 'santoku', slot: 3 }, { type: 'paring', slot: 4 }],
    5: [{ type: 'cleaver', slot: 0 }, { type: 'chef', slot: 1 }, { type: 'santoku', slot: 2 }, { type: 'bread', slot: 3 }, { type: 'paring', slot: 4 }]
  };
  const activeKnives = KNIFE_SETS[knifeCount] || KNIFE_SETS[4];

  const handleRivetGeo = new THREE.CylinderGeometry(0.0028 * S, 0.0028 * S, 0.003 * S, 8);
  for (let ki = 0; ki < activeKnives.length; ki++) {
    const item = activeKnives[ki];
    const def = KNIFE_DEFS[item.type];
    const kx = slotXs[item.slot];
    const bladeThick = def.bladeThick * S;
    const heelY = -L.barH * 0.44;
    const bladeZ = L.railFrontZ + bladeThick * 0.5 + 0.0006 * S;
    const microTiltZ = (rand() - 0.5) * 0.028;

    const knifeGrp = new THREE.Group();
    knifeGrp.name = `knife_${item.type}_${ki + 1}`;
    knifeGrp.position.set(kx, heelY, bladeZ);
    knifeGrp.rotation.z = microTiltZ;
    animGroup.add(knifeGrp);

    const ptsScaled = def.bladePts.map(([px, py]) => [px * S, py * S]);
    const bladeOpts = { axis: 'z', cornerRadius: 0.0025 * S, bevelSegments: 1 };
    if (def.hasHole) {
      const holePts = [];
      for (let hi = 0; hi < 10; hi++) {
        const ang = (hi / 10) * Math.PI * 2;
        holePts.push([0.018 * S + Math.cos(ang) * 0.0065 * S, 0.148 * S + Math.sin(ang) * 0.0065 * S]);
      }
      bladeOpts.holes = [holePts];
    }
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ptsScaled, bladeThick, 0.0012 * S, bladeOpts));
    const bladeMesh = markNamedPart(makeMesh(`knife_${item.type}_blade`, bladeGeo, matSteel));
    knifeGrp.add(bladeMesh);
    bladeGeo.dispose();

    const bolsterH = 0.015 * S;
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(def.handleW * S * 1.06, bolsterH, def.handleD * S * 1.04, 0.004 * S, 2, 2.6));
    const bolsterMesh = makeMesh(`knife_${item.type}_bolster`, bolsterGeo, matTrim);
    bolsterMesh.position.set(0, -bolsterH * 0.42, 0.002 * S);
    knifeGrp.add(bolsterMesh);
    bolsterGeo.dispose();

    const hLen = def.handleLen * S;
    const handleGeo = makeRoundedBox(def.handleW * S, hLen, def.handleD * S, 0.006 * S, 2, 2.35, 0.92);
    const handleMesh = markNamedPart(makeMesh(`knife_${item.type}_handle`, handleGeo, matHandle));
    handleMesh.position.set(0, -bolsterH * 0.80 - hLen * 0.5, 0.002 * S);
    knifeGrp.add(handleMesh);
    handleGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(def.handleW * S * 0.96, 0.010 * S, def.handleD * S * 0.96, 0.0035 * S, 1, 2.6));
    const pommelMesh = makeMesh(`knife_${item.type}_pommel`, pommelGeo, matTrim);
    pommelMesh.position.set(0, -bolsterH * 0.80 - hLen - 0.002 * S, 0.002 * S);
    knifeGrp.add(pommelMesh);
    pommelGeo.dispose();

    for (let ri = 0; ri < def.rivets; ri++) {
      const frac = (ri + 1) / (def.rivets + 1);
      const ry = -bolsterH * 0.80 - hLen * frac;
      const hr = makeMesh(`knife_${item.type}_rivet_${ri + 1}`, handleRivetGeo, matTrim);
      hr.rotation.x = Math.PI * 0.5;
      hr.position.set(0, ry, 0.002 * S + def.handleD * S * 0.5 + 0.0005 * S);
      knifeGrp.add(hr);
    }
  }
  handleRivetGeo.dispose();

  // ---- Magnetic Slot Sockets & Analytical Collider ----
  for (let i = 0; i < 5; i++) {
    addSocket(`slot_${i + 1}`, animGroup, [slotXs[i], 0, L.railFrontZ + 0.002 * S], [0, 0, 0], {
      accepts: ['weapon_melee', 'tool', 'prop_small']
    });
  }

  addAutoCollider(animGroup, {
    name: 'col_knife_bar_main',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}