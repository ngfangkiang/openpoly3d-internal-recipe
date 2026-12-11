// Asset: countertop_air_cooker | Pack: interior | OpenPoly3D V1.0 Recipe
// Modern G2-rounded countertop air cooker with hollow chamber, prismatic slide-out crisper basket,
// optional tempered viewing window, 512px digital LED control fascia, and detailed rear exhaust/cord assembly.

export const meta = {
  id: 'countertop_air_cooker',
  name: 'Countertop Air Cooker',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_countertop', 'openable_drawer', 'cooking_appliance', 'customizable_colorway'],
  sceneTags: ['kitchen', 'appliance', 'air_cooker', 'air_fryer', 'interior', 'modern', 'cooking'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the slide-out crisper basket for food pickups or cooking props',
    top_stack: 'Top crown surface for stacking small kitchen tools or recipe cards'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_steel',
      options: ['obsidian_steel', 'cream_brass', 'sage_ceramic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.28,
      max: 0.44,
      step: 0.02
    },
    hasViewingWindow: {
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
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.8,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Pro Air Cooker',
      values: { colorway: 'obsidian_steel', accentColor: '', bodyWidth: 0.34, hasViewingWindow: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sage Solo',
      values: { colorway: 'sage_ceramic', accentColor: '', bodyWidth: 0.28, hasViewingWindow: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Family Cream Open Basket',
      values: { colorway: 'cream_brass', accentColor: '', bodyWidth: 0.44, hasViewingWindow: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Night Roast',
      values: { colorway: 'obsidian_steel', accentColor: '#FF9E2C', bodyWidth: 0.36, hasViewingWindow: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Solid Fascia Edition',
      values: { colorway: 'cream_brass', accentColor: '#00E5FF', bodyWidth: 0.40, hasViewingWindow: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'espresso_coffee_machine',
    'kitchen_counter_island',
    'ceramic_mixing_bowl_set',
    'digital_kitchen_scale'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_steel', 'cream_brass', 'sage_ceramic'], 'obsidian_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.28, 0.44, 0.34);
  const hasViewingWindow = options.hasViewingWindow !== undefined ? Boolean(options.hasViewingWindow) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasViewingWindow, openAmount, nightMode, scale: S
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
    obsidian_steel: { body: '#2C313A', trim: '#C2CDD8', dark: '#1E2229', rubber: '#191C21', glow: '#00E5FF', oven: '#FF9E2C' },
    cream_brass:    { body: '#EFE6D5', trim: '#D4A24C', dark: '#3A3530', rubber: '#2D2926', glow: '#FF9E2C', oven: '#FF8A3D' },
    sage_ceramic:   { body: '#7E9A8B', trim: '#D8DEE6', dark: '#2E3633', rubber: '#222826', glow: '#4CE0B3', oven: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_steel;
  const glowHex = resolveHex(accentColor, pal.glow);
  const ovenHex = resolveHex(accentColor, pal.oven);

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);
  const bodyW = bodyWidth * S;
  const bodyD = 0.35 * S;
  const footH = 0.018 * S;
  const plinthH = 0.022 * S;
  const chamberH = 0.175 * S;
  const hoodH = 0.155 * S;
  const crownH = 0.016 * S;
  const wallBorder = 0.024 * S;
  const cavityDepth = bodyD * 0.78;
  const chamberBotY = footH + plinthH;
  const chamberCenterY = chamberBotY + chamberH * 0.5;
  const hoodBotY = chamberBotY + chamberH;
  const hoodCenterY = hoodBotY + hoodH * 0.5;
  const totalH = hoodBotY + hoodH + crownH;

  const basketW = bodyW - wallBorder * 2 - 0.012 * S;
  const basketH = chamberH - wallBorder * 1.65;
  const basketD = cavityDepth - 0.018 * S;
  const drawerStroke = basketD * 0.76;
  const basketPivotY = chamberCenterY - 0.004 * S;
  const fasciaW = bodyW - 0.012 * S;
  const fasciaH = chamberH - 0.014 * S;
  const fasciaD = 0.026 * S;

  const L = strictLayout({
    S, smoothVal, bodyW, bodyD, footH, plinthH, chamberH, hoodH, crownH,
    wallBorder, cavityDepth, chamberBotY, chamberCenterY, hoodBotY, hoodCenterY,
    totalH, basketW, basketH, basketD, drawerStroke, basketPivotY,
    fasciaW, fasciaH, fasciaD
  });

  const matBody = makeMat('mat_cooker_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.06,
    hdrClearcoat: 0.35, hdrClearcoatRoughness: 0.25
  });
  const matTrim = makeMat('mat_cooker_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_cooker_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.74, metalness: 0.08
  });
  const matRubber = makeMat('mat_cooker_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_cooker_glass', 'glass_clear', {
    color: '#A8D8EE', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_cooker_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matOvenLamp = makeMat('mat_cooker_oven_lamp', 'emissive_core', {
    color: ovenHex, roughness: 0.16, metalness: 0.05,
    emissive: ovenHex, emissiveIntensity: nightMode ? 1.55 : 0.15,
    dayEmissive: ovenHex, dayEmissiveIntensity: 0.15,
    nightEmissive: ovenHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matDisplay = makeCanvasDecal('mat_cooker_display', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0E1218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3545';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('200°C  15:00', w * 0.5, h * 0.40, w - 48);

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('AIR FRY   •   ROAST   •   CRISP', w * 0.5, h * 0.74, w - 56);

    const dots = [0.22, 0.36, 0.50, 0.64, 0.78];
    for (let i = 0; i < dots.length; i++) {
      ctx2d.fillStyle = i === 0 ? '#FF9E2C' : '#4C5B70';
      ctx2d.beginPath();
      ctx2d.arc(w * dots[i], h * 0.88, 6, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, {
    width: 512, height: 256, roughness: 0.16, metalness: 0.08,
    transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.05 : 0.25,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.25,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.05
  });

  const matSpecPlate = makeCanvasDecal('mat_cooker_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#C8D0D8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#38404A';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1E242C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('AIR COOKER AC-550', 22, 42, w - 44);
    ctx2d.font = '18px monospace';
    ctx2d.fillText('220-240V ~ 50/60Hz 1700W', 22, 74, w - 44);
    ctx2d.fillText('HOT SURFACE - DO NOT BLOCK', 22, 102, w - 44);
  }, { width: 320, height: 128, roughness: 0.36, metalness: 0.42, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    const oHex = rHex(applied.accentColor, p.oven);
    if (matByName.mat_cooker_body) matByName.mat_cooker_body.color.set(p.body);
    if (matByName.mat_cooker_trim) matByName.mat_cooker_trim.color.set(p.trim);
    if (matByName.mat_cooker_dark) matByName.mat_cooker_dark.color.set(p.dark);
    if (matByName.mat_cooker_rubber) matByName.mat_cooker_rubber.color.set(p.rubber);
    if (matByName.mat_cooker_glow) {
      matByName.mat_cooker_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cooker_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_cooker_glow, gHex, 1.45);
    }
    if (matByName.mat_cooker_oven_lamp) {
      matByName.mat_cooker_oven_lamp.color.set(oHex);
      setDayEmissive(matByName.mat_cooker_oven_lamp, oHex, 0.15);
      setNightEmissive(matByName.mat_cooker_oven_lamp, oHex, 1.55);
    }
    if (matByName.mat_cooker_display) {
      setDayEmissive(matByName.mat_cooker_display, '#FFFFFF', 0.25);
      setNightEmissive(matByName.mat_cooker_display, '#FFFFFF', 1.05);
    }
  });

  // 1. Feet & Base Plinth
  const rFoot = 0.022 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot * 0.92, 0], [rFoot, L.footH * 0.45], [rFoot * 0.86, L.footH], [0, L.footH]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`cooker_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.048 * S), 0, sz * (L.bodyD * 0.5 - 0.052 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRoundedBox(L.bodyW - 0.018 * S, L.plinthH + 0.008 * S, L.bodyD - 0.018 * S, 0.010 * S, 2, L.smoothVal);
  const plinthMesh = markNamedPart(makeMesh('cooker_base_plinth', plinthGeo, matDark));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Lower Hollow Cooking Chamber (+Z recessed bay)
  const chamberGeo = makeRecessedPanel(L.bodyW, L.chamberH, L.bodyD, L.wallBorder, L.cavityDepth, 0.016 * S, { upAxis: '+z' });
  const chamberMesh = markNamedPart(makeMesh('cooker_chamber_housing', chamberGeo, matBody));
  chamberMesh.position.set(0, L.chamberCenterY, 0);
  animGroup.add(chamberMesh);
  chamberGeo.dispose();

  // Internal heating element coil & halogen lamp strip inside chamber ceiling
  const coilGeo = new THREE.TorusGeometry(Math.min(L.basketW, L.basketD) * 0.24, 0.007 * S, 8, 20);
  const coilMesh = makeMesh('cooker_heating_coil', coilGeo, matDark, false);
  coilMesh.rotation.x = Math.PI * 0.5;
  coilMesh.position.set(0, L.hoodBotY - L.wallBorder - 0.008 * S, 0.02 * S);
  animGroup.add(coilMesh);
  coilGeo.dispose();

  const lampStripGeo = makeRoundedBox(L.basketW * 0.42, 0.010 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  const lampStrip = makeMesh('cooker_chamber_lamp', lampStripGeo, matOvenLamp, false);
  lampStrip.position.set(0, L.hoodBotY - L.wallBorder - 0.005 * S, L.bodyD * 0.5 - 0.055 * S);
  animGroup.add(lampStrip);
  lampStripGeo.dispose();

  // 3. Waist Metallic Collar & Upper Convection Hood
  const waistGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.010 * S, 0.014 * S, L.bodyD + 0.010 * S, 0.006 * S, 2, 2.5));
  const waistMesh = markNamedPart(makeMesh('cooker_waist_trim', waistGeo, matTrim));
  waistMesh.position.set(0, L.hoodBotY, 0);
  animGroup.add(waistMesh);
  waistGeo.dispose();

  const hoodGeo = makeRoundedBox(L.bodyW, L.hoodH + 0.008 * S, L.bodyD, 0.032 * S, 3, L.smoothVal, 0.94);
  const hoodMesh = markNamedPart(makeMesh('cooker_upper_hood', hoodGeo, matBody));
  hoodMesh.position.set(0, L.hoodCenterY, 0);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  // 4. Top Crown & Intake Louver Assembly (Top-Down Detail)
  const crownGeo = makeRoundedBox(L.bodyW * 0.86, L.crownH + 0.010 * S, L.bodyD * 0.84, 0.010 * S, 2, 2.45);
  const crownMesh = markNamedPart(makeMesh('cooker_top_crown', crownGeo, matDark));
  crownMesh.position.set(0, L.hoodBotY + L.hoodH + L.crownH * 0.35, -0.008 * S);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const rTopRing = Math.min(L.bodyW, L.bodyD) * 0.25;
  const topRingGeo = new THREE.TorusGeometry(rTopRing, 0.007 * S, 8, 24);
  const topRing = makeMesh('cooker_top_intake_ring', topRingGeo, matTrim);
  topRing.rotation.x = Math.PI * 0.5;
  topRing.position.set(0, L.totalH - 0.002 * S, -0.015 * S);
  animGroup.add(topRing);
  topRingGeo.dispose();

  const topSlatGeo = makeRoundedBox(rTopRing * 1.55, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.4);
  for (let i = -2; i <= 2; i++) {
    const slat = makeMesh(`cooker_top_vent_${i + 3}`, topSlatGeo, matTrim);
    slat.position.set(0, L.totalH - 0.004 * S, -0.015 * S + i * 0.022 * S);
    animGroup.add(slat);
  }
  topSlatGeo.dispose();

  // 5. Angled Front Digital Control Fascia & Rotary Dial
  const panelW = L.bodyW * 0.78;
  const panelH = L.hoodH * 0.58;
  const panelD = 0.026 * S;
  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(panelW, panelH, panelD, 0.009 * S, 2, 2.5));
  const bezelMesh = markNamedPart(makeMesh('cooker_control_bezel', bezelGeo, matDark));
  bezelMesh.position.set(0, L.hoodCenterY + 0.010 * S, L.bodyD * 0.5 - 0.004 * S);
  bezelMesh.rotation.x = -0.18;
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  mountSurfaceDecal('cooker_display_screen', bezelMesh, matDisplay, [panelW * 0.68, panelH * 0.74], {
    face: '+z',
    offsetUV: [-panelW * 0.11, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rotary selector dial + glowing LED halo on right side of fascia
  const rDial = 0.022 * S;
  const dialX = panelW * 0.34;
  const dialY = L.hoodCenterY + 0.010 * S;
  const dialZ = L.bodyD * 0.5 + 0.010 * S;
  const dialGeo = makeLatheProfile([
    [0, 0], [rDial, 0], [rDial, 0.014 * S], [rDial * 0.84, 0.020 * S], [0, 0.020 * S]
  ], 16);
  const dialMesh = markNamedPart(makeMesh('cooker_temp_dial', dialGeo, matTrim));
  dialMesh.rotation.x = Math.PI * 0.5 - 0.18;
  dialMesh.position.set(dialX, dialY, dialZ);
  animGroup.add(dialMesh);
  dialGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(rDial + 0.004 * S, 0.003 * S, 8, 20);
  const ledRing = makeMesh('cooker_dial_led_ring', ledRingGeo, matGlow, false);
  ledRing.rotation.x = -0.18;
  ledRing.position.set(dialX, dialY, dialZ - 0.002 * S);
  animGroup.add(ledRing);
  ledRingGeo.dispose();

  // 6. Asymmetric Side Details (-X intake louver, +X recessed side carry pocket + badge)
  const sideIntakeGeo = makeRecessedPanel(0.024 * S, L.hoodH * 0.44, L.bodyD * 0.46, 0.010 * S, 0.014 * S, 0.004 * S, { upAxis: '-x' });
  const sideIntake = makeMesh('cooker_side_intake_r', sideIntakeGeo, matDark);
  sideIntake.position.set(-L.bodyW * 0.5 + 0.006 * S, L.hoodCenterY, -0.015 * S);
  animGroup.add(sideIntake);
  sideIntakeGeo.dispose();

  const sideHandleBar = makeMesh('cooker_side_trim_l', bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.022 * S, L.bodyD * 0.34, 0.006 * S, 1, 2.5)), matTrim);
  sideHandleBar.position.set(L.bodyW * 0.5 + 0.004 * S, L.hoodCenterY - 0.010 * S, -0.010 * S);
  animGroup.add(sideHandleBar);

  // 7. Rear Exhaust Grille, Bumpers, Rating Plate & Coiled Power Cord (Back 3/4 Polish)
  const rearVentW = L.bodyW * 0.54;
  const rearVentH = L.hoodH * 0.56;
  const rearVentGeo = makeRecessedPanel(rearVentW, rearVentH, 0.026 * S, 0.012 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('cooker_rear_exhaust', rearVentGeo, matDark));
  rearVent.position.set(0, L.hoodCenterY, -L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const rearLouverGeo = makeRoundedBox(rearVentW - 0.032 * S, 0.008 * S, 0.016 * S, 0.002 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`cooker_rear_louver_${i + 1}`, rearLouverGeo, matTrim);
    fin.position.set(0, L.hoodCenterY - rearVentH * 0.28 + i * (rearVentH * 0.18), -L.bodyD * 0.5 - 0.010 * S);
    fin.rotation.x = 0.28;
    animGroup.add(fin);
  }
  rearLouverGeo.dispose();

  const bumperGeo = makeRoundedBox(0.028 * S, 0.032 * S, 0.026 * S, 0.008 * S, 2, 2.4);
  for (const sgn of [-1, 1]) {
    const bumper = makeMesh(`cooker_rear_bumper_${sgn > 0 ? 'l' : 'r'}`, bumperGeo, matRubber);
    bumper.position.set(sgn * (L.bodyW * 0.34), L.chamberBotY + 0.045 * S, -L.bodyD * 0.5 - 0.010 * S);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  // Rating specification plate on lower rear face
  mountSurfaceDecal('cooker_rear_spec_decal', chamberMesh, matSpecPlate, [L.bodyW * 0.44, 0.052 * S], {
    face: '-z',
    offsetUV: [0, 0.032 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Coiled rear power cord + strain relief + plug
  const rCord = 0.006 * S;
  const cordPts = [
    [0.05 * S, L.chamberBotY + 0.032 * S, -L.bodyD * 0.5 + 0.010 * S],
    [0.05 * S, L.chamberBotY + 0.032 * S, -L.bodyD * 0.5 - 0.026 * S],
    [0.01 * S, L.chamberBotY + 0.016 * S, -L.bodyD * 0.5 - 0.036 * S],
    [-0.045 * S, L.chamberBotY + 0.034 * S, -L.bodyD * 0.5 - 0.034 * S],
    [-0.062 * S, L.chamberBotY + 0.064 * S, -L.bodyD * 0.5 - 0.024 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, rCord, 18, 8);
  const cordMesh = markNamedPart(makeMesh('cooker_power_cord', cordGeo, matRubber));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const plugBody = makeMesh('cooker_power_plug', makeRoundedBox(0.030 * S, 0.036 * S, 0.022 * S, 0.006 * S, 1, 2.4), matRubber);
  plugBody.position.set(-0.062 * S, L.chamberBotY + 0.072 * S, -L.bodyD * 0.5 - 0.022 * S);
  animGroup.add(plugBody);

  // 8. Prismatic Slide-Out Frying Basket Assembly (Zeroed Rest Pose)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_basket_pivot', animGroup, [0, L.basketPivotY, L.bodyD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  // Inner hollow non-stick basket tub (+Y open cavity)
  const tubGeo = makeRecessedPanel(L.basketW, L.basketH, L.basketD, 0.014 * S, L.basketH * 0.80, 0.008 * S, { upAxis: '+y' });
  const tubMesh = markNamedPart(makeMesh('cooker_basket_tub', tubGeo, matDark));
  tubMesh.position.set(0, 0, -L.basketD * 0.5 - 0.006 * S);
  drawerOffset.add(tubMesh);
  tubGeo.dispose();

  // Removable perforated crisper plate + grill ribs + center lift loop
  const crisperPlateGeo = makeRoundedBox(L.basketW - 0.036 * S, 0.010 * S, L.basketD - 0.036 * S, 0.004 * S, 1, 2.4);
  const crisperPlate = markNamedPart(makeMesh('cooker_crisper_plate', crisperPlateGeo, matRubber));
  crisperPlate.position.set(0, -L.basketH * 0.30, -L.basketD * 0.5 - 0.006 * S);
  drawerOffset.add(crisperPlate);
  crisperPlateGeo.dispose();

  const ribGeo = makeRoundedBox(L.basketW - 0.056 * S, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  for (const rz of [-0.055 * S, 0, 0.055 * S]) {
    const rib = makeMesh(`cooker_crisper_rib_${rz === 0 ? 'm' : rz > 0 ? 'f' : 'b'}`, ribGeo, matTrim);
    rib.position.set(0, -L.basketH * 0.25, -L.basketD * 0.5 - 0.006 * S + rz);
    drawerOffset.add(rib);
  }
  ribGeo.dispose();

  // Curved front basket fascia + bottom metallic accent bar
  const fasciaGeo = makeRoundedBox(L.fasciaW, L.fasciaH, L.fasciaD, 0.012 * S, 2, L.smoothVal);
  const fasciaMesh = markNamedPart(makeMesh('cooker_basket_front', fasciaGeo, matBody));
  fasciaMesh.position.set(0, 0, 0.006 * S);
  drawerOffset.add(fasciaMesh);
  fasciaGeo.dispose();

  const chinTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.fasciaW - 0.024 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.5));
  const chinTrim = makeMesh('cooker_basket_chin_trim', chinTrimGeo, matTrim);
  chinTrim.position.set(0, -L.fasciaH * 0.42, 0.018 * S);
  drawerOffset.add(chinTrim);
  chinTrimGeo.dispose();

  // Structure knob: Viewing Window vs Solid Brushed Accent Band
  if (hasViewingWindow) {
    const winW = L.fasciaW * 0.58;
    const winH = L.fasciaH * 0.44;
    const winFrameGeo = makeRecessedPanel(winW, winH, 0.016 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' });
    const winFrame = markNamedPart(makeMesh('cooker_window_frame', winFrameGeo, matTrim));
    winFrame.position.set(0, 0.010 * S, 0.017 * S);
    drawerOffset.add(winFrame);
    winFrameGeo.dispose();

    const winBackGeo = makeRoundedBox(winW - 0.026 * S, winH - 0.026 * S, 0.006 * S, 0.002 * S, 1, 2.4);
    const winBack = makeMesh('cooker_window_cavity_glow', winBackGeo, matOvenLamp, false);
    winBack.position.set(0, 0.010 * S, 0.019 * S);
    drawerOffset.add(winBack);
    winBackGeo.dispose();

    const winGlassGeo = makeRoundedBox(winW - 0.024 * S, winH - 0.024 * S, 0.004 * S, 0.002 * S, 1, 2.4);
    const winGlass = markNamedPart(makeMesh('cooker_window_glass', winGlassGeo, matGlass, false));
    winGlass.position.set(0, 0.010 * S, 0.024 * S);
    drawerOffset.add(winGlass);
    winGlassGeo.dispose();
  } else {
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.fasciaW - 0.030 * S, 0.024 * S, 0.012 * S, 0.005 * S, 2, 2.5));
    const bandMesh = markNamedPart(makeMesh('cooker_solid_fascia_band', bandGeo, matTrim));
    bandMesh.position.set(0, 0.018 * S, 0.017 * S);
    drawerOffset.add(bandMesh);
    bandGeo.dispose();
  }

  // Cool-touch front pull handle + mounting collars + safety release button
  const handleOutZ = 0.068 * S;
  const handleTopY = 0.044 * S;
  const handleBotY = -0.036 * S;
  const collarGeo = makeRoundedBox(0.034 * S, 0.022 * S, 0.018 * S, 0.006 * S, 1, 2.4);
  const topCollar = makeMesh('cooker_handle_collar_top', collarGeo, matTrim);
  topCollar.position.set(0, handleTopY, 0.020 * S);
  const botCollar = makeMesh('cooker_handle_collar_bot', collarGeo, matTrim);
  botCollar.position.set(0, handleBotY, 0.020 * S);
  drawerOffset.add(topCollar, botCollar);
  collarGeo.dispose();

  makeStrutBetween('cooker_handle_arm_top', [0, handleTopY, 0.016 * S], [0, handleTopY, handleOutZ], 0.011 * S, matDark, { parent: drawerOffset, embed: 0.008 * S });
  makeStrutBetween('cooker_handle_arm_bot', [0, handleBotY, 0.016 * S], [0, handleBotY, handleOutZ], 0.011 * S, matDark, { parent: drawerOffset, embed: 0.008 * S });

  const gripGeo = makeRoundedBox(0.030 * S, handleTopY - handleBotY + 0.024 * S, 0.026 * S, 0.011 * S, 2, 2.3);
  const gripMesh = markNamedPart(makeMesh('cooker_handle_grip', gripGeo, matRubber));
  gripMesh.position.set(0, (handleTopY + handleBotY) * 0.5, handleOutZ);
  drawerOffset.add(gripMesh);
  gripGeo.dispose();

  const releaseBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.008 * S, 0.018 * S, 0.003 * S, 1, 2.4));
  const releaseBtn = makeMesh('cooker_release_button', releaseBtnGeo, matTrim);
  releaseBtn.position.set(0, handleTopY + 0.014 * S, handleOutZ - 0.016 * S);
  drawerOffset.add(releaseBtn);
  releaseBtnGeo.dispose();

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', drawerOffset, [0, -L.basketH * 0.16, -L.basketD * 0.5 - 0.006 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_cooker_body',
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