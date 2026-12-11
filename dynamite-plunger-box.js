// Asset: dynamite_plunger_box | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'dynamite_plunger_box',
  name: 'Dynamite Plunger Box',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'kinetic_plunger', 'customizable_colorway'],
  sceneTags: ['dynamite', 'plunger', 'detonator', 'tnt', 'trigger', 'explosive', 'mining', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the T-handle crossbar for status markers or trigger cues',
    slot_1: 'Positive (+) brass binding post terminal for detonator wire hookup',
    slot_2: 'Negative (-) brass binding post terminal for return wire hookup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_oak',
      options: ['classic_oak', 'hazard_steel', 'military_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.56,
      step: 0.02
    },
    hasWireSpool: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    plungerPressed: {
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
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Oak Blasting Box',
      values: { colorway: 'classic_oak', accentColor: '', boxWidth: 0.44, hasWireSpool: true, plungerPressed: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Detonator',
      values: { colorway: 'military_olive', accentColor: '', boxWidth: 0.34, hasWireSpool: false, plungerPressed: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Industrial Blaster',
      values: { colorway: 'hazard_steel', accentColor: '', boxWidth: 0.56, hasWireSpool: true, plungerPressed: 0.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Triggered Night Detonator',
      values: { colorway: 'hazard_steel', accentColor: '#FF3B6B', boxWidth: 0.46, hasWireSpool: true, plungerPressed: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Standalone Box',
      values: { colorway: 'classic_oak', accentColor: '#FF9E2C', boxWidth: 0.50, hasWireSpool: false, plungerPressed: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dynamite_stick_bundle',
    'wooden_tnt_crate',
    'blasting_cable_spool',
    'mine_cart_explosive_load'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_oak', 'hazard_steel', 'military_olive'], 'classic_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.34, 0.56, 0.44);
  const hasWireSpool = options.hasWireSpool !== undefined ? Boolean(options.hasWireSpool) : true;
  const plungerPressed = clamp(options.plungerPressed, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasWireSpool, plungerPressed, nightMode, scale: scaleVal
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
    classic_oak: {
      body: '#8F5B34',
      handleWood: '#6E4223',
      iron: '#3A414A',
      brass: '#D4A24C',
      steel: '#B8C4D0',
      rubber: '#2B3038',
      wire: '#B83A32',
      accent: '#C93B4B',
      lamp: '#FF9E2C',
      ceramic: '#EFE7D8'
    },
    hazard_steel: {
      body: '#D49A2A',
      handleWood: '#5E3820',
      iron: '#2E343D',
      brass: '#C99B44',
      steel: '#C4CFD9',
      rubber: '#242830',
      wire: '#2F6FD6',
      accent: '#C93B4B',
      lamp: '#FF3B6B',
      ceramic: '#E8E3D5'
    },
    military_olive: {
      body: '#4F5E42',
      handleWood: '#5A3A22',
      iron: '#32383F',
      brass: '#C49A4A',
      steel: '#AAB6C2',
      rubber: '#262A2E',
      wire: '#C97B2B',
      accent: '#D95338',
      lamp: '#00E5FF',
      ceramic: '#E6E2D8'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_oak;
  const lampHex = resolveHex(accentColor, pal.lamp);
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const footH = 0.042 * S;
  const basePlateH = 0.032 * S;
  const boxW = boxWidth * S;
  const boxH = 0.46 * S;
  const boxD = 0.36 * S;
  const boxTaper = 0.94;
  const topW = boxW * boxTaper;
  const topD = boxD * boxTaper;
  const bodyBotY = footH + basePlateH * 0.7;
  const bodyCenterY = bodyBotY + boxH * 0.5;
  const bodyTopY = bodyBotY + boxH;
  const topPlateH = 0.036 * S;
  const topDeckY = bodyTopY + topPlateH * 0.85;
  const rCollar = 0.056 * S;
  const collarH = 0.052 * S;
  const rShaft = 0.022 * S;
  const plungerStroke = 0.24 * S;
  const plungerRestY = topDeckY + collarH + plungerStroke;
  const shaftLen = plungerStroke + collarH + 0.14 * S;
  const handleW = Math.min(boxW * 0.82, 0.34 * S);
  const rHandle = 0.028 * S;
  const handleCenterY = 0.044 * S;
  const terminalX = topW * 0.30;
  const terminalZ = topD * 0.24;
  const terminalH = 0.068 * S;
  const rTerminal = 0.020 * S;
  const rGauge = 0.052 * S;
  const rLamp = 0.026 * S;
  const rRivet = 0.010 * S;
  const leverX = -boxW * 0.495;
  const leverY = bodyBotY + boxH * 0.66;
  const leverZ = boxD * 0.10;
  const rKnob = 0.028 * S;
  const rSpool = 0.105 * S;
  const spoolW = 0.095 * S;
  const spoolCenterX = boxW * 0.5 + spoolW * 0.5 + 0.042 * S;
  const spoolCenterY = bodyBotY + boxH * 0.48;
  const spoolCenterZ = -0.01 * S;
  const rWire = 0.0085 * S;

  const L = strictLayout({
    S, footH, basePlateH, boxW, boxH, boxD, boxTaper, topW, topD,
    bodyBotY, bodyCenterY, bodyTopY, topPlateH, topDeckY,
    rCollar, collarH, rShaft, plungerStroke, plungerRestY, shaftLen,
    handleW, rHandle, handleCenterY, terminalX, terminalZ, terminalH, rTerminal,
    rGauge, rLamp, rRivet, leverX, leverY, leverZ, rKnob,
    rSpool, spoolW, spoolCenterX, spoolCenterY, spoolCenterZ, rWire,
    hasWireSpool
  });

  const matBody = makeMat('mat_box_body', 'wood_natural', {
    color: pal.body,
    roughness: colorway === 'classic_oak' ? 0.74 : 0.62,
    metalness: colorway === 'classic_oak' ? 0.03 : 0.18,
    microTexture: true,
    microKind: colorway === 'classic_oak' ? 'wood' : 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matHandleWood = makeMat('mat_handle_wood', 'wood_natural', {
    color: pal.handleWood,
    roughness: 0.68,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matIron = makeMat('mat_iron_frame', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_steel_shaft', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_rubber_trim', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matWire = makeMat('mat_blasting_wire', 'cloth_accent', {
    color: pal.wire,
    roughness: 0.72,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matCeramic = makeMat('mat_ceramic_insulator', 'stone_mineral', {
    color: pal.ceramic,
    roughness: 0.38,
    metalness: 0.02
  });
  const matAccent = makeMat('mat_safety_accent', 'primary_surface', {
    color: accentHex,
    roughness: 0.42,
    metalness: 0.04
  });
  const matGlass = makeMat('mat_gauge_glass', 'glass_clear', {
    color: '#A8DCFA',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLamp = makeMat('mat_status_lamp', 'emissive_core', {
    color: lampHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: lampHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: lampHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: lampHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_oak;
    const lHex = rHex(applied.accentColor, p.lamp);
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_box_body) matByName.mat_box_body.color.set(p.body);
    if (matByName.mat_handle_wood) matByName.mat_handle_wood.color.set(p.handleWood);
    if (matByName.mat_iron_frame) matByName.mat_iron_frame.color.set(p.iron);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_steel_shaft) matByName.mat_steel_shaft.color.set(p.steel);
    if (matByName.mat_rubber_trim) matByName.mat_rubber_trim.color.set(p.rubber);
    if (matByName.mat_blasting_wire) matByName.mat_blasting_wire.color.set(p.wire);
    if (matByName.mat_ceramic_insulator) matByName.mat_ceramic_insulator.color.set(p.ceramic);
    if (matByName.mat_safety_accent) matByName.mat_safety_accent.color.set(aHex);
    if (matByName.mat_status_lamp) {
      matByName.mat_status_lamp.color.set(lHex);
      setDayEmissive(matByName.mat_status_lamp, lHex, 0.22);
      setNightEmissive(matByName.mat_status_lamp, lHex, 1.45);
    }
  });

  // 1. Grounded Feet & Base Plinth
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH, 0.088 * S, 0.012 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`box_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.boxW * 0.5 - 0.048 * S), L.footH * 0.5, sz * (L.boxD * 0.5 - 0.048 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.026 * S, L.basePlateH, L.boxD + 0.026 * S, 0.010 * S, 2, 2.6));
  const basePlate = markNamedPart(makeMesh('plunger_base_plate', basePlateGeo, matIron));
  basePlate.position.set(0, L.footH + L.basePlateH * 0.5 - 0.006 * S, 0);
  animGroup.add(basePlate);
  basePlateGeo.dispose();

  // 2. Main Tapered Blasting Box Body
  const bodyGeo = makeRoundedBox(L.boxW, L.boxH, L.boxD, 0.020 * S, {
    segments: 2,
    smoothness: roleProfile.smoothness,
    taper: L.boxTaper
  });
  const bodyMesh = markNamedPart(makeMesh('plunger_box_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Corner Iron Reinforcement Straps + Domed Brass Rivets
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.boxH - 0.016 * S, 0.044 * S, 0.009 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const cornerTiltZ = Math.atan2((L.boxW - L.topW) * 0.5, L.boxH);
  const cornerTiltX = Math.atan2((L.boxD - L.topD) * 0.5, L.boxH);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const midX = sx * ((L.boxW + L.topW) * 0.25 - 0.012 * S);
      const midZ = sz * ((L.boxD + L.topD) * 0.25 - 0.012 * S);
      const guard = makeMesh(`box_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGuardGeo, matIron);
      guard.position.set(midX, L.bodyCenterY, midZ);
      guard.rotation.set(-sz * cornerTiltX, 0, sx * cornerTiltZ);
      animGroup.add(guard);

      for (const [ri, yFrac] of [[1, 0.16], [2, 0.84]]) {
        const t = yFrac;
        const wAtY = L.boxW * (1 - t) + L.topW * t;
        const dAtY = L.boxD * (1 - t) + L.topD * t;
        const riv = makeMesh(`box_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${ri}`, rivetGeo, matBrass);
        riv.position.set(sx * (wAtY * 0.5 - 0.014 * S), L.bodyBotY + L.boxH * yFrac, sz * (dAtY * 0.5 + 0.010 * S));
        animGroup.add(riv);
      }
    }
  }
  cornerGuardGeo.dispose();
  rivetGeo.dispose();

  // Top Deck Cast-Iron Crown Plate
  const topPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.topW + 0.022 * S, L.topPlateH, L.topD + 0.022 * S, 0.010 * S, 2, 2.5));
  const topPlate = markNamedPart(makeMesh('plunger_top_deck', topPlateGeo, matIron));
  topPlate.position.set(0, L.bodyTopY + L.topPlateH * 0.40, 0);
  animGroup.add(topPlate);
  topPlateGeo.dispose();

  // 3. Front Hero Details: Stencil Plate, Circular Charge Gauge & Armed Status Lamp
  const frontTiltX = -cornerTiltX;
  const frontCenterZ = (L.boxD + L.topD) * 0.25;

  const plaqueW = L.topW * 0.72;
  const plaqueH = L.boxH * 0.34;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.018 * S, 0.006 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('front_warning_plaque', plaqueGeo, matBrass));
  const plaqueY = L.bodyBotY + L.boxH * 0.33;
  const plaqueT = 0.33;
  const plaqueDAtY = L.boxD * (1 - plaqueT) + L.topD * plaqueT;
  plaqueMesh.position.set(0, plaqueY, plaqueDAtY * 0.5 + 0.004 * S);
  plaqueMesh.rotation.x = frontTiltX;
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matStencilDecal = makeCanvasDecal('mat_tnt_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A231D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E8B02E';
    for (let x = -h; x < w + h; x += 40) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 20, 0);
      ctx2d.lineTo(x + 20 - 24, 24);
      ctx2d.lineTo(x - 24, 24);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 24);
      ctx2d.lineTo(x + 20, h - 24);
      ctx2d.lineTo(x + 20 - 24, h);
      ctx2d.lineTo(x - 24, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E63B3B';
    ctx2d.font = 'bold 110px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TNT', w * 0.5, h * 0.45, w - 60);
    ctx2d.fillStyle = '#F6E7C8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('BLASTING MACHINE', w * 0.5, h * 0.77, w - 56);
  }, { width: 512, height: 256, roughness: 0.44, metalness: 0.14 });

  mountSurfaceDecal('front_tnt_stencil', plaqueMesh, matStencilDecal, [plaqueW * 0.90, plaqueH * 0.86], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Circular Charge Gauge (Upper Front Left)
  const upperT = 0.73;
  const upperY = L.bodyBotY + L.boxH * upperT;
  const upperD = L.boxD * (1 - upperT) + L.topD * upperT;
  const gaugeBezelGeo = makeLatheProfile([
    [0, 0],
    [L.rGauge * 1.14, 0],
    [L.rGauge * 1.14, 0.018 * S],
    [L.rGauge * 0.96, 0.024 * S],
    [0, 0.022 * S]
  ], lodSeg(18, 12));
  const gaugeBezel = markNamedPart(makeMesh('charge_gauge_bezel', gaugeBezelGeo, matBrass));
  gaugeBezel.position.set(-L.topW * 0.18, upperY, upperD * 0.5 - 0.004 * S);
  gaugeBezel.rotation.set(Math.PI * 0.5 + frontTiltX, 0, 0);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_charge_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#F5ECD7';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#333840';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D93B3B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, -Math.PI * 0.25, Math.PI * 0.15);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#2A2E35';
    ctx2d.lineWidth = 5;
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.65, cy + Math.sin(a) * r * 0.65);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.86, cy + Math.sin(a) * r * 0.86);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2A2E35';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('VOLTS', cx, cy + r * 0.52, r * 1.2);
    const needleAng = -Math.PI * 0.65 + plungerPressed * Math.PI * 0.85;
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 9;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(needleAng) * r * 0.68, cy + Math.sin(needleAng) * r * 0.68);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2A2E35';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.05 });

  mountSurfaceDecal('charge_gauge_face', gaugeBezel, matGaugeDecal, [L.rGauge * 1.78, L.rGauge * 1.78], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const gaugeGlassGeo = new THREE.SphereGeometry(L.rGauge * 0.86, lodSeg(14, 10), 8, 0, Math.PI * 2, 0, Math.PI * 0.36);
  const gaugeGlass = makeMesh('charge_gauge_glass', gaugeGlassGeo, matGlass, false);
  gaugeGlass.position.set(-L.topW * 0.18, upperY, upperD * 0.5 + 0.008 * S);
  gaugeGlass.rotation.set(Math.PI * 0.5 + frontTiltX, 0, 0);
  animGroup.add(gaugeGlass);
  gaugeGlassGeo.dispose();

  // Armed Status Indicator Lamp (Upper Front Right)
  const lampCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rLamp * 1.38, 0],
    [L.rLamp * 1.28, 0.018 * S],
    [L.rLamp * 0.98, 0.024 * S],
    [0, 0.020 * S]
  ], lodSeg(14, 10));
  const lampCollar = markNamedPart(makeMesh('status_lamp_bezel', lampCollarGeo, matIron));
  lampCollar.position.set(L.topW * 0.21, upperY, upperD * 0.5 - 0.004 * S);
  lampCollar.rotation.set(Math.PI * 0.5 + frontTiltX, 0, 0);
  animGroup.add(lampCollar);
  lampCollarGeo.dispose();

  const lampDomeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.SphereGeometry(L.rLamp * 0.96, 10, 8)));
  const lampDome = markNamedPart(makeMesh('status_lamp_dome', lampDomeGeo, matLamp, false));
  lampDome.position.set(L.topW * 0.21, upperY, upperD * 0.5 + 0.020 * S);
  animGroup.add(lampDome);
  lampDomeGeo.dispose();

  // 4. Back Face (-Z) Detail: Recessed Inspection Access Hatch & Ventilation Louvers
  const backHatchW = L.topW * 0.66;
  const backHatchH = L.boxH * 0.54;
  const backHatchGeo = makeRecessedPanel(backHatchW, backHatchH, 0.026 * S, 0.028 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' });
  const backHatch = markNamedPart(makeMesh('rear_inspection_hatch', backHatchGeo, matIron));
  backHatch.position.set(0, L.bodyCenterY - 0.01 * S, -(frontCenterZ + 0.006 * S));
  backHatch.rotation.x = -frontTiltX;
  animGroup.add(backHatch);
  backHatchGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, 0.028 * S], [0.018 * S, 0.028 * S], [0.014 * S, -0.028 * S], [-0.014 * S, -0.028 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const rearLatch = makeMesh('rear_hatch_latch', latchGeo, matBrass);
  rearLatch.position.set(backHatchW * 0.36, L.bodyCenterY - 0.01 * S, -(frontCenterZ + 0.022 * S));
  animGroup.add(rearLatch);
  latchGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(backHatchW * 0.58, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.4));
  for (const [li, ly] of [[1, -0.06], [2, 0.0], [3, 0.06]]) {
    const louver = makeMesh(`rear_vent_louver_${li}`, louverGeo, matIron);
    louver.position.set(-0.01 * S, L.bodyCenterY + ly * S, -(frontCenterZ + 0.015 * S));
    louver.rotation.x = 0.28;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // 5. Top Deck Hardware: Plunger Guide Bushing + Twin Brass Binding Posts (+ / -)
  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rCollar * 1.42, 0],
    [L.rCollar * 1.42, 0.014 * S],
    [L.rCollar * 1.06, 0.020 * S],
    [L.rCollar * 0.94, L.collarH],
    [L.rShaft * 1.08, L.collarH],
    [0, L.collarH * 0.86]
  ], lodSeg(20, 14));
  const collarMesh = markNamedPart(makeMesh('plunger_guide_bushing', collarGeo, matBrass));
  collarMesh.position.set(0, L.topDeckY - 0.006 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const boltGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.012 * S, 0.010 * S],
    [0.008 * S, 0.014 * S],
    [0, 0.014 * S]
  ], 6);
  for (let bi = 0; bi < 4; bi++) {
    const ba = (bi + 0.5) * Math.PI * 0.5;
    const bolt = makeMesh(`bushing_bolt_${bi + 1}`, boltGeo, matIron);
    bolt.position.set(Math.cos(ba) * L.rCollar * 1.18, L.topDeckY + 0.004 * S, Math.sin(ba) * L.rCollar * 1.18);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const ceramicGeo = makeLatheProfile([
    [0, 0],
    [L.rTerminal * 1.45, 0],
    [L.rTerminal * 1.35, 0.018 * S],
    [L.rTerminal * 1.15, 0.026 * S],
    [0, 0.026 * S]
  ], lodSeg(14, 10));
  const postGeo = makeLatheProfile([
    [0, 0],
    [L.rTerminal * 0.55, 0],
    [L.rTerminal * 0.55, L.terminalH * 0.55],
    [L.rTerminal * 1.12, L.terminalH * 0.58],
    [L.rTerminal * 1.12, L.terminalH * 0.88],
    [L.rTerminal * 0.85, L.terminalH],
    [0, L.terminalH]
  ], lodSeg(14, 10));

  for (const [tag, sx] of [['pos', 1], ['neg', -1]]) {
    const ins = makeMesh(`terminal_insulator_${tag}`, ceramicGeo, matCeramic);
    ins.position.set(sx * L.terminalX, L.topDeckY - 0.004 * S, L.terminalZ);
    animGroup.add(ins);

    const post = markNamedPart(makeMesh(`binding_post_${tag}`, postGeo, matBrass));
    post.position.set(sx * L.terminalX, L.topDeckY + 0.016 * S, L.terminalZ);
    animGroup.add(post);
  }
  ceramicGeo.dispose();
  postGeo.dispose();

  // Left (-X) Carry Handle for Balanced Silhouette & Detail
  const carryX = -((L.boxW + L.topW) * 0.25);
  const carryY = L.bodyBotY + L.boxH * 0.34;
  const carryBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.036 * S, 0.032 * S, 0.005 * S, 1, 2.5));
  for (const [ci, cz] of [[1, -0.068 * S], [2, 0.068 * S]]) {
    const cb = makeMesh(`side_carry_bracket_${ci}`, carryBracketGeo, matIron);
    cb.position.set(carryX - 0.004 * S, carryY, cz);
    animGroup.add(cb);
  }
  carryBracketGeo.dispose();

  const carryLoopGeo = makeTaperedTube([
    [carryX - 0.006 * S, carryY, -0.068 * S],
    [carryX - 0.036 * S, carryY - 0.038 * S, -0.058 * S],
    [carryX - 0.042 * S, carryY - 0.052 * S, 0],
    [carryX - 0.036 * S, carryY - 0.038 * S, 0.058 * S],
    [carryX - 0.006 * S, carryY, 0.068 * S]
  ], 0.010 * S, 14, 8);
  const carryLoop = markNamedPart(makeMesh('side_carry_handle', carryLoopGeo, matIron));
  animGroup.add(carryLoop);
  carryLoopGeo.dispose();

  // 6. Articulated Safety Arming Lever (`lever_pivot` - mandatory hinge_mechanism baseline)
  const leverPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.11 * S, 0.068 * S, 0.006 * S, 1, 2.5));
  const leverPlate = makeMesh('safety_lever_plate', leverPlateGeo, matBrass);
  leverPlate.position.set(L.leverX + 0.008 * S, L.leverY, L.leverZ);
  animGroup.add(leverPlate);
  leverPlateGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX, L.leverY, L.leverZ], {
    role: 'safety_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-42, 42] },
    defaultOpenRatio: plungerPressed
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', {
    rot: [(plungerPressed * 2 - 1) * 0.56, 0, 0]
  });

  const leverArm = makeStrutBetween('safety_lever_arm', [0.006 * S, 0, 0], [-0.048 * S, 0.092 * S, 0], 0.009 * S, matSteel, {
    embed: 0.010 * S,
    radialSeg: 8,
    parent: leverOffset
  });
  markNamedPart(leverArm);

  const knobGeo = makeLatheProfile([
    [0, -L.rKnob],
    [L.rKnob * 0.72, -L.rKnob * 0.72],
    [L.rKnob, 0],
    [L.rKnob * 0.72, L.rKnob * 0.72],
    [0, L.rKnob]
  ], lodSeg(14, 10));
  const leverKnob = markNamedPart(makeMesh('safety_lever_knob', knobGeo, matAccent));
  leverKnob.position.set(-0.048 * S, 0.094 * S, 0);
  leverOffset.add(leverKnob);
  knobGeo.dispose();

  // 7. Articulated T-Handle Plunger (`plunger_pivot` - prismatic_slide)
  const plungerPivot = markNamedPart(mountPivotAtLocal('plunger_pivot', animGroup, [0, L.plungerRestY, 0], {
    role: 'plunger_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    slideAxis: [0, -1, 0],
    limitsMeters: { y: [-L.plungerStroke, 0] },
    defaultOpenRatio: plungerPressed
  }));
  const plungerOffset = makeOffsetGroup(plungerPivot, 'plunger_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, -plungerPressed * L.plungerStroke, 0]
  });

  // Heavy Rack Plunger Shaft (always deeply embedded inside bushing & box)
  const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rShaft * 1.85, L.shaftLen, L.rShaft * 1.55, 0.005 * S, 1, 2.8));
  const shaftMesh = markNamedPart(makeMesh('plunger_shaft', shaftGeo, matSteel));
  shaftMesh.position.set(0, -L.shaftLen * 0.5 + 0.036 * S, 0);
  plungerOffset.add(shaftMesh);
  shaftGeo.dispose();

  // Rack Teeth along Front of Shaft
  const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rShaft * 1.35, 0.012 * S, 0.012 * S, 0.002 * S, 1, 2.4));
  for (let ti = 0; ti < 6; ti++) {
    const ty = -0.04 * S - ti * 0.034 * S;
    const tooth = makeMesh(`plunger_rack_tooth_${ti + 1}`, toothGeo, matIron);
    tooth.position.set(0, ty, L.rShaft * 0.85);
    plungerOffset.add(tooth);
  }
  toothGeo.dispose();

  // T-Junction Flanged Cast-Iron Collar
  const tCollarGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rShaft * 1.55, -0.022 * S],
    [L.rShaft * 1.65, 0.008 * S],
    [L.rHandle * 1.16, 0.022 * S],
    [L.rHandle * 1.16, L.handleCenterY + L.rHandle * 1.15],
    [L.rHandle * 0.82, L.handleCenterY + L.rHandle * 1.28],
    [0, L.handleCenterY + L.rHandle * 1.28]
  ], lodSeg(16, 12));
  const tCollar = markNamedPart(makeMesh('plunger_t_collar', tCollarGeo, matIron));
  plungerOffset.add(tCollar);
  tCollarGeo.dispose();

  // Turned Hardwood T-Handle Crossbar + Brass End Caps
  const halfH = L.handleW * 0.5;
  const handleGeo = makeLatheProfile([
    [0, -halfH],
    [L.rHandle * 0.86, -halfH],
    [L.rHandle * 1.06, -halfH * 0.72],
    [L.rHandle * 0.94, -halfH * 0.18],
    [L.rHandle * 0.94, halfH * 0.18],
    [L.rHandle * 1.06, halfH * 0.72],
    [L.rHandle * 0.86, halfH],
    [0, halfH]
  ], lodSeg(18, 12));
  const handleMesh = markNamedPart(makeMesh('plunger_t_handle', handleGeo, matHandleWood));
  handleMesh.rotation.z = -Math.PI * 0.5;
  handleMesh.position.set(0, L.handleCenterY, 0);
  plungerOffset.add(handleMesh);
  handleGeo.dispose();

  const endCapGeo = makeLatheProfile([
    [0, 0],
    [L.rHandle * 0.94, 0],
    [L.rHandle * 0.96, 0.018 * S],
    [L.rHandle * 0.65, 0.028 * S],
    [0, 0.030 * S]
  ], lodSeg(14, 10));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const cap = makeMesh(`handle_end_cap_${tag}`, endCapGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (halfH - 0.004 * S), L.handleCenterY, 0);
    plungerOffset.add(cap);
  }
  endCapGeo.dispose();

  // 8. Structural Toggle: Side Blasting Wire Spool & Twin Detonator Lead Cables
  if (L.hasWireSpool) {
    const sideWallX = (L.boxW + L.topW) * 0.25;
    makeStrutBetween('spool_bracket_top', [sideWallX - 0.016 * S, L.spoolCenterY + 0.068 * S, L.spoolCenterZ], [L.spoolCenterX, L.spoolCenterY, L.spoolCenterZ], 0.012 * S, matIron, {
      embed: 0.012 * S,
      radialSeg: 8,
      parent: animGroup
    });
    makeStrutBetween('spool_bracket_bot', [sideWallX - 0.016 * S, L.spoolCenterY - 0.068 * S, L.spoolCenterZ], [L.spoolCenterX, L.spoolCenterY, L.spoolCenterZ], 0.012 * S, matIron, {
      embed: 0.012 * S,
      radialSeg: 8,
      parent: animGroup
    });

    const flangeGeo = makeLatheProfile([
      [0, -0.008 * S],
      [L.rSpool, -0.008 * S],
      [L.rSpool, 0.008 * S],
      [L.rSpool * 0.88, 0.012 * S],
      [0, 0.012 * S]
    ], lodSeg(20, 14));
    for (const [fi, dx] of [['inner', -L.spoolW * 0.44], ['outer', L.spoolW * 0.44]]) {
      const fl = makeMesh(`wire_spool_flange_${fi}`, flangeGeo, matIron);
      fl.rotation.z = -Math.PI * 0.5;
      fl.position.set(L.spoolCenterX + dx, L.spoolCenterY, L.spoolCenterZ);
      animGroup.add(fl);
    }
    flangeGeo.dispose();

    const drumGeo = makeLatheProfile([
      [0, -L.spoolW * 0.42],
      [L.rSpool * 0.76, -L.spoolW * 0.42],
      [L.rSpool * 0.82, -L.spoolW * 0.18],
      [L.rSpool * 0.80, 0],
      [L.rSpool * 0.82, L.spoolW * 0.18],
      [L.rSpool * 0.76, L.spoolW * 0.42],
      [0, L.spoolW * 0.42]
    ], lodSeg(18, 12));
    const drumMesh = markNamedPart(makeMesh('wire_spool_coil', drumGeo, matWire));
    drumMesh.rotation.z = -Math.PI * 0.5;
    drumMesh.position.set(L.spoolCenterX, L.spoolCenterY, L.spoolCenterZ);
    animGroup.add(drumMesh);
    drumGeo.dispose();

    // Brass Hand Crank on Outer Spool Face
    const crankOuterX = L.spoolCenterX + L.spoolW * 0.50;
    makeStrutBetween('spool_crank_arm', [crankOuterX - 0.008 * S, L.spoolCenterY, L.spoolCenterZ], [crankOuterX + 0.010 * S, L.spoolCenterY + 0.056 * S, L.spoolCenterZ + 0.024 * S], 0.008 * S, matBrass, {
      embed: 0.008 * S,
      radialSeg: 8,
      parent: animGroup
    });
    const crankGripGeo = makeLatheProfile([
      [0, 0],
      [0.012 * S, 0],
      [0.014 * S, 0.036 * S],
      [0.010 * S, 0.044 * S],
      [0, 0.044 * S]
    ], 10);
    const crankGrip = makeMesh('spool_crank_grip', crankGripGeo, matHandleWood);
    crankGrip.rotation.z = -Math.PI * 0.5;
    crankGrip.position.set(crankOuterX + 0.006 * S, L.spoolCenterY + 0.056 * S, L.spoolCenterZ + 0.024 * S);
    animGroup.add(crankGrip);
    crankGripGeo.dispose();

    // Twin Lead Cables Routed from Spool to Top Brass Binding Posts
    const leadPosGeo = makeTaperedTube([
      [L.spoolCenterX - L.spoolW * 0.12, L.spoolCenterY + L.rSpool * 0.68, L.spoolCenterZ + 0.02 * S],
      [L.spoolCenterX - 0.02 * S, L.topDeckY + 0.01 * S, L.terminalZ * 0.7],
      [L.terminalX + 0.04 * S, L.topDeckY + 0.046 * S, L.terminalZ],
      [L.terminalX, L.topDeckY + 0.038 * S, L.terminalZ]
    ], L.rWire, 16, 8);
    const leadPos = markNamedPart(makeMesh('detonator_lead_wire_pos', leadPosGeo, matWire));
    animGroup.add(leadPos);
    leadPosGeo.dispose();

    const leadNegGeo = makeTaperedTube([
      [L.spoolCenterX - L.spoolW * 0.20, L.spoolCenterY + L.rSpool * 0.62, L.spoolCenterZ - 0.02 * S],
      [L.spoolCenterX - 0.03 * S, L.topDeckY + 0.02 * S, -0.02 * S],
      [L.topW * 0.16, L.topDeckY + 0.032 * S, L.topD * 0.36],
      [-L.terminalX + 0.03 * S, L.topDeckY + 0.048 * S, L.terminalZ + 0.02 * S],
      [-L.terminalX, L.topDeckY + 0.038 * S, L.terminalZ]
    ], L.rWire, 20, 8);
    const leadNeg = markNamedPart(makeMesh('detonator_lead_wire_neg', leadNegGeo, matRubber));
    animGroup.add(leadNeg);
    leadNegGeo.dispose();
  }

  // 9. Standard Sockets & Analytical Colliders
  addSocket('top_stack', plungerOffset, [0, L.handleCenterY + L.rHandle + 0.004 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.terminalX, L.topDeckY + L.terminalH + 0.014 * S, L.terminalZ], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-L.terminalX, L.topDeckY + L.terminalH + 0.014 * S, L.terminalZ], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider([basePlate, bodyMesh, topPlate], {
    name: 'col_plunger_box_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([shaftMesh, handleMesh], {
    name: 'col_plunger_handle',
    type: 'box',
    parentNode: plungerOffset,
    layer: 'mechanism'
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