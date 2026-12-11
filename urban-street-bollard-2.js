// Asset: urban_street_bollard | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'urban_street_bollard',
  name: 'Urban Street Bollard',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'boundary_marker', 'customizable_colorway'],
  sceneTags: ['urban', 'street', 'bollard', 'city', 'lamp', 'sidewalk', 'traffic', 'safety', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the bollard cap for resting small urban props or markers',
    slot_1: 'Left chain-lug attachment anchor on +X side for linking barrier chains or safety ropes',
    slot_2: 'Right chain-lug attachment anchor on -X side for linking barrier chains or safety ropes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'civic_charcoal',
      options: ['civic_charcoal', 'safety_amber', 'heritage_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bollardHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.02,
      min: 0.78,
      max: 1.30,
      step: 0.04
    },
    hasChainLugs: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    bandCount: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Civic Charcoal Bollard',
      values: { colorway: 'civic_charcoal', accentColor: '', bollardHeight: 1.02, hasChainLugs: true, bandCount: 2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Safety Post',
      values: { colorway: 'safety_amber', accentColor: '', bollardHeight: 0.78, hasChainLugs: false, bandCount: 1, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Heritage Bollard',
      values: { colorway: 'heritage_bronze', accentColor: '', bollardHeight: 1.30, hasChainLugs: true, bandCount: 3, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Beacon Bollard',
      values: { colorway: 'civic_charcoal', accentColor: '#00E5FF', bollardHeight: 1.08, hasChainLugs: true, bandCount: 2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Triple-Band Traffic Bollard',
      values: { colorway: 'safety_amber', accentColor: '#FF9E2C', bollardHeight: 0.94, hasChainLugs: false, bandCount: 3, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'urban_street_lamp',
    'sidewalk_trash_bin',
    'crosswalk_signal_post',
    'city_park_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['civic_charcoal', 'safety_amber', 'heritage_bronze'], 'civic_charcoal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bollardHeight = clamp(options.bollardHeight, 0.78, 1.30, 1.02);
  const hasChainLugs = options.hasChainLugs !== undefined ? Boolean(options.hasChainLugs) : true;
  const bandCount = clampInt(options.bandCount, 1, 3, 2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bollardHeight, hasChainLugs, bandCount, nightMode, scale: scaleVal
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
    civic_charcoal:  { body: '#3A414A', metal: '#B8C4D0', band: '#F2C94C', concrete: '#8A919C', led: '#FF9E2C', trim: '#D4A24C' },
    safety_amber:    { body: '#D9822B', metal: '#3A414A', band: '#EEF5FB', concrete: '#7A828E', led: '#00E5FF', trim: '#B8C4D0' },
    heritage_bronze: { body: '#524438', metal: '#D4A24C', band: '#E2C285', concrete: '#86837C', led: '#FF9E2C', trim: '#D4A24C' }
  };
  const pal = PALETTES[colorway] || PALETTES.civic_charcoal;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const totalH = bollardHeight * S;
  const padW = 0.36 * S;
  const padH = 0.048 * S;
  const flangeH = 0.042 * S;
  const flangeBaseY = padH - 0.006 * S;
  const flangeTopY = flangeBaseY + flangeH;
  const capH = 0.072 * S;
  const lensH = 0.115 * S;
  const collarH = 0.036 * S;
  const capBotY = totalH - capH;
  const lensBotY = capBotY - lensH;
  const collarBotY = lensBotY - collarH;
  const shaftSpan = Math.max(0.24 * S, collarBotY - flangeTopY);

  const rFlange = 0.145 * S;
  const rShaftBot = 0.104 * S;
  const rShaftTop = 0.094 * S;
  const rLens = 0.088 * S;
  const rCore = 0.046 * S;
  const rCage = rLens + 0.011 * S;
  const rCap = 0.116 * S;
  const lugY = flangeTopY + shaftSpan * 0.50;
  const lugSocketX = rShaftTop + 0.048 * S;

  const L = strictLayout({
    S, totalH, padW, padH, flangeH, flangeBaseY, flangeTopY,
    capH, lensH, collarH, capBotY, lensBotY, collarBotY, shaftSpan,
    rFlange, rShaftBot, rShaftTop, rLens, rCore, rCage, rCap, lugY, lugSocketX,
    hasChainLugs, bandCount
  });

  const evalShaftR = (y) => {
    const t = Math.max(0, Math.min(1, (y - L.flangeTopY) / L.shaftSpan));
    return L.rShaftBot + (L.rShaftTop - L.rShaftBot) * t;
  };

  const matConcrete = makeMat('mat_bollard_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matBody = makeMat('mat_bollard_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.56,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_bollard_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matTrim = makeMat('mat_bollard_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBand = makeMat('mat_bollard_band', 'secondary_trim', {
    color: pal.band, roughness: 0.24, metalness: 0.16,
    emissive: pal.band, emissiveIntensity: nightMode ? 0.35 : 0.02,
    dayEmissive: pal.band, dayEmissiveIntensity: 0.02,
    nightEmissive: pal.band, nightEmissiveIntensity: 0.35
  });
  const matGlass = makeMat('mat_bollard_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_bollard_led', 'emissive_core', {
    color: ledHex, roughness: 0.16, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.20,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.civic_charcoal;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_bollard_concrete) matByName.mat_bollard_concrete.color.set(p.concrete);
    if (matByName.mat_bollard_body) matByName.mat_bollard_body.color.set(p.body);
    if (matByName.mat_bollard_metal) matByName.mat_bollard_metal.color.set(p.metal);
    if (matByName.mat_bollard_trim) matByName.mat_bollard_trim.color.set(p.trim);
    if (matByName.mat_bollard_band) {
      matByName.mat_bollard_band.color.set(p.band);
      setDayEmissive(matByName.mat_bollard_band, p.band, 0.02);
      setNightEmissive(matByName.mat_bollard_band, p.band, 0.35);
    }
    if (matByName.mat_bollard_led) {
      matByName.mat_bollard_led.color.set(gHex);
      setDayEmissive(matByName.mat_bollard_led, gHex, 0.20);
      setNightEmissive(matByName.mat_bollard_led, gHex, 1.65);
    }
  });

  // 1. Concrete Curb Pad & Cast-Iron Mounting Flange
  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.padW, L.padH, L.padW, 0.016 * S, {
    segments: 2, smoothness: 2.35, taper: 0.94, taperAnchor: 'bottom'
  }));
  const padMesh = markNamedPart(makeMesh('bollard_concrete_pad', padGeo, matConcrete));
  padMesh.position.set(0, L.padH * 0.5, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.flangeBaseY],
    [L.rFlange, L.flangeBaseY],
    [L.rFlange, L.flangeBaseY + L.flangeH * 0.48],
    [L.rFlange * 0.90, L.flangeBaseY + L.flangeH * 0.68],
    [L.rShaftBot + 0.016 * S, L.flangeTopY],
    [0, L.flangeTopY]
  ], 20));
  const flangeMesh = markNamedPart(makeMesh('bollard_base_flange', flangeGeo, matMetal));
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const washerGeo = new THREE.CylinderGeometry(0.017 * S, 0.019 * S, 0.008 * S, 8);
  const boltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.016 * S, 6));
  const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.036 * S, 0], [0.028 * S, 0.018 * S], [0.008 * S, 0.072 * S], [0, 0.078 * S]],
    0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));

  for (let i = 0; i < 4; i++) {
    const bAng = (i + 0.5) * (Math.PI * 0.5);
    const bx = Math.cos(bAng) * (L.rFlange * 0.80);
    const bz = Math.sin(bAng) * (L.rFlange * 0.80);
    const washer = makeMesh(`bollard_anchor_washer_${i + 1}`, washerGeo, matBody);
    washer.position.set(bx, L.flangeBaseY + L.flangeH * 0.54, bz);
    animGroup.add(washer);

    const bolt = makeMesh(`bollard_anchor_bolt_${i + 1}`, boltGeo, matTrim);
    bolt.position.set(bx, L.flangeBaseY + L.flangeH * 0.54 + 0.009 * S, bz);
    animGroup.add(bolt);

    const rAng = i * (Math.PI * 0.5);
    const rib = makeMesh(`bollard_base_rib_${i + 1}`, ribGeo, matBody);
    rib.position.set(Math.cos(rAng) * (L.rShaftBot - 0.006 * S), L.flangeBaseY + L.flangeH * 0.42, Math.sin(rAng) * (L.rShaftBot - 0.006 * S));
    rib.rotation.y = -rAng;
    animGroup.add(rib);
  }
  washerGeo.dispose();
  boltGeo.dispose();
  ribGeo.dispose();

  // 2. Sculpted Main Column & Lower Armor Flutes
  const colBotY = L.flangeTopY - 0.012 * S;
  const colTopY = L.collarBotY + 0.012 * S;
  const colGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, colBotY],
    [L.rShaftBot + 0.014 * S, colBotY],
    [L.rShaftBot + 0.014 * S, L.flangeTopY + 0.022 * S],
    [L.rShaftBot + 0.006 * S, L.flangeTopY + 0.036 * S],
    [L.rShaftBot, L.flangeTopY + 0.048 * S],
    [evalShaftR(L.flangeTopY + L.shaftSpan * 0.50), L.flangeTopY + L.shaftSpan * 0.50],
    [L.rShaftTop, L.collarBotY - 0.024 * S],
    [L.rShaftTop + 0.008 * S, L.collarBotY - 0.008 * S],
    [L.rShaftTop + 0.008 * S, colTopY],
    [0, colTopY]
  ], 20));
  const colMesh = markNamedPart(makeMesh('bollard_column', colGeo, matBody));
  animGroup.add(colMesh);
  colGeo.dispose();

  const fluteH = L.shaftSpan * 0.34;
  const fluteY = L.flangeTopY + L.shaftSpan * 0.24;
  const rFlute = evalShaftR(fluteY);
  const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, fluteH, 0.018 * S, 0.006 * S, {
    segments: 1, smoothness: 2.4
  }));
  for (let i = 0; i < 6; i++) {
    const ang = (i + 0.5) * (Math.PI / 3);
    const flute = makeMesh(`bollard_flute_${i + 1}`, fluteGeo, matMetal);
    flute.position.set(Math.sin(ang) * (rFlute - 0.002 * S), fluteY, Math.cos(ang) * (rFlute - 0.002 * S));
    flute.rotation.y = ang;
    animGroup.add(flute);
  }
  fluteGeo.dispose();

  // 3. Reflective Safety Bands (bandCount: 1..3)
  const bandH = 0.034 * S;
  const bandSpanBot = L.flangeTopY + L.shaftSpan * 0.58;
  const bandSpanTop = L.collarBotY - 0.032 * S;
  for (let b = 0; b < L.bandCount; b++) {
    const frac = L.bandCount === 1 ? 0.5 : b / (L.bandCount - 1);
    const by = bandSpanBot + (bandSpanTop - bandSpanBot) * frac;
    const rOuter = evalShaftR(by) + 0.008 * S;
    const bGeo = makeLatheProfile([
      [0, by - bandH * 0.5],
      [rOuter - 0.003 * S, by - bandH * 0.5],
      [rOuter, by - bandH * 0.36],
      [rOuter, by + bandH * 0.36],
      [rOuter - 0.003 * S, by + bandH * 0.5],
      [0, by + bandH * 0.5]
    ], 20);
    const bandMesh = markNamedPart(makeMesh(`bollard_safety_band_${b + 1}`, bGeo, matBand));
    animGroup.add(bandMesh);
    bGeo.dispose();
  }

  // 4. Illuminated Luminaire Head, LED Core, Glass Diffuser, Protective Cage & Crown Cap
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.collarBotY - 0.006 * S],
    [L.rShaftTop + 0.012 * S, L.collarBotY - 0.006 * S],
    [L.rCap * 0.96, L.collarBotY + L.collarH * 0.45],
    [L.rCap * 0.96, L.lensBotY + 0.006 * S],
    [L.rLens + 0.004 * S, L.lensBotY + 0.010 * S],
    [0, L.lensBotY + 0.010 * S]
  ], 20));
  const collarMesh = markNamedPart(makeMesh('bollard_head_collar', collarGeo, matMetal));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const coreGeo = makeLatheProfile([
    [0, L.lensBotY - 0.006 * S],
    [L.rCore, L.lensBotY - 0.006 * S],
    [L.rCore * 1.12, L.lensBotY + L.lensH * 0.5],
    [L.rCore, L.capBotY + 0.008 * S],
    [0, L.capBotY + 0.008 * S]
  ], 16);
  const coreMesh = markNamedPart(makeMesh('bollard_led_core', coreGeo, matLed, false));
  animGroup.add(coreMesh);
  coreGeo.dispose();

  const lensGeo = makeLatheProfile([
    [0, L.lensBotY - 0.004 * S],
    [L.rLens, L.lensBotY - 0.004 * S],
    [L.rLens, L.capBotY + 0.006 * S],
    [0, L.capBotY + 0.006 * S]
  ], 20);
  const lensMesh = markNamedPart(makeMesh('bollard_glass_lens', lensGeo, matGlass, false));
  animGroup.add(lensMesh);
  lensGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const cAng = (i + 0.5) * (Math.PI * 0.5);
    const cx = Math.cos(cAng) * L.rCage;
    const cz = Math.sin(cAng) * L.rCage;
    const strut = makeStrutBetween(
      `bollard_cage_strut_${i + 1}`,
      [cx, L.lensBotY - 0.012 * S, cz],
      [cx, L.capBotY + 0.012 * S, cz],
      0.008 * S,
      matBody,
      { radialSeg: 8 }
    );
    animGroup.add(strut);
  }

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.capBotY - 0.006 * S],
    [L.rCap, L.capBotY - 0.006 * S],
    [L.rCap * 1.04, L.capBotY + L.capH * 0.18],
    [L.rCap * 0.96, L.capBotY + L.capH * 0.45],
    [L.rCap * 0.72, L.capBotY + L.capH * 0.80],
    [L.rCap * 0.36, L.totalH - 0.004 * S],
    [0, L.totalH]
  ], 20));
  const capMesh = markNamedPart(makeMesh('bollard_top_cap', capGeo, matBody));
  animGroup.add(capMesh);
  capGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.totalH - 0.008 * S],
    [0.028 * S, L.totalH - 0.008 * S],
    [0.024 * S, L.totalH + 0.006 * S],
    [0.012 * S, L.totalH + 0.014 * S],
    [0, L.totalH + 0.016 * S]
  ], 12));
  const finialMesh = markNamedPart(makeMesh('bollard_cap_finial', finialGeo, matTrim));
  animGroup.add(finialMesh);
  finialGeo.dispose();

  // 5. Optional Side Chain Lugs & D-Rings
  if (L.hasChainLugs) {
    const rAtLug = evalShaftR(L.lugY);
    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.016 * S, -0.024 * S], [0.036 * S, -0.016 * S], [0.036 * S, 0.016 * S], [-0.016 * S, 0.024 * S]],
      0.020 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const pinGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.028 * S, 8);
    const ringGeo = new THREE.TorusGeometry(0.026 * S, 0.0065 * S, 8, 16);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const lug = markNamedPart(makeMesh(`bollard_chain_lug_${sideTag}`, lugGeo, matMetal));
      lug.position.set(sx * (rAtLug - 0.004 * S), L.lugY, 0);
      if (sx < 0) lug.rotation.y = Math.PI;
      animGroup.add(lug);

      const pin = makeMesh(`bollard_chain_pin_${sideTag}`, pinGeo, matTrim);
      pin.rotation.x = Math.PI * 0.5;
      pin.position.set(sx * (rAtLug + 0.020 * S), L.lugY, 0);
      animGroup.add(pin);

      const ring = markNamedPart(makeMesh(`bollard_chain_ring_${sideTag}`, ringGeo, matMetal));
      ring.rotation.y = Math.PI * 0.5;
      ring.rotation.z = sx * 0.22;
      ring.position.set(sx * (rAtLug + 0.026 * S), L.lugY - 0.022 * S, 0);
      animGroup.add(ring);
    }
    lugGeo.dispose();
    pinGeo.dispose();
    ringGeo.dispose();
  }

  // 6. Front Civic Badge Plate (+Z) & Rear Utility Access Hatch (-Z)
  const badgeY = L.flangeTopY + L.shaftSpan * 0.38;
  const rAtBadge = evalShaftR(badgeY);
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.054 * S, 0.018 * S, 0.005 * S, {
    segments: 1, smoothness: 2.6
  }));
  const badgeMesh = markNamedPart(makeMesh('bollard_badge_plate', badgeGeo, matMetal));
  badgeMesh.position.set(0, badgeY, rAtBadge + 0.004 * S);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_bollard_civic_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2C94C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C94C';
    ctx2d.fillRect(16, h - 30, w - 32, 12);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ZONE 04', w * 0.5, h * 0.42, w - 36);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.18 });
  mountSurfaceDecal('bollard_civic_decal', badgeMesh, matBadgeDecal, [0.074 * S, 0.042 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const hatchY = L.flangeTopY + L.shaftSpan * 0.24;
  const rAtHatch = evalShaftR(hatchY);
  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.130 * S, 0.016 * S, 0.005 * S, {
    segments: 1, smoothness: 2.6
  }));
  const hatchMesh = markNamedPart(makeMesh('bollard_rear_hatch', hatchGeo, matMetal));
  hatchMesh.position.set(0, hatchY, -(rAtHatch + 0.004 * S));
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  const keyLockGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.010 * S, 6);
  const keyLock = makeMesh('bollard_rear_keylock', keyLockGeo, matTrim);
  keyLock.rotation.x = Math.PI * 0.5;
  keyLock.position.set(0, hatchY + 0.032 * S, -(rAtHatch + 0.012 * S));
  animGroup.add(keyLock);
  keyLockGeo.dispose();

  const screwGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.008 * S, 6);
  for (const [si, sy] of [[1, 0.048 * S], [2, -0.048 * S]]) {
    const screw = makeMesh(`bollard_rear_screw_${si}`, screwGeo, matBody);
    screw.rotation.x = Math.PI * 0.5;
    screw.position.set(0, hatchY + sy, -(rAtHatch + 0.011 * S));
    animGroup.add(screw);
  }
  screwGeo.dispose();

  // 7. Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.totalH + 0.016 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.lugSocketX, L.lugY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-L.lugSocketX, L.lugY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_bollard_body',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}