// Asset: laboratory_lab_fridge | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical glass-door laboratory cold-storage refrigerator with articulated door, sliding cryo drawer & reagent shelves.
// Archetype: #10 ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'laboratory_lab_fridge',
  name: 'Laboratory Cold-Storage Fridge',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'cold_storage', 'customizable_colorway'],
  sceneTags: ['laboratory', 'fridge', 'refrigerator', 'medical', 'science', 'clinic', 'cryo', 'storage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top roof deck for stacking sample cases, monitors, or clipboards',
    interior_socket: 'Inside lower sliding cryo-specimen drawer for small pickups or vials',
    shelf_slot_1: 'Upper refrigerated shelf center for reagent bottles or sample racks',
    shelf_slot_2: 'Middle refrigerated shelf center for bio-vials or flasks',
    shelf_slot_3: 'Lower refrigerated shelf center for specimen trays'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'stainless_cryo', 'biohazard_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fridgeHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.80,
      min: 1.50,
      max: 2.00,
      step: 0.05
    },
    shelfTiers: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical White Lab Fridge',
      values: { colorway: 'clinical_white', accentColor: '', fridgeHeight: 1.80, shelfTiers: 3, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Under-Counter Unit',
      values: { colorway: 'clinical_white', accentColor: '', fridgeHeight: 1.50, shelfTiers: 2, openAmount: 0.0, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Tall Stainless Cryo Vault',
      values: { colorway: 'stainless_cryo', accentColor: '', fridgeHeight: 2.00, shelfTiers: 4, openAmount: 0.65, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Shift Bio-Chiller',
      values: { colorway: 'biohazard_slate', accentColor: '#00E5FF', fridgeHeight: 1.85, shelfTiers: 3, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Mid-Height 4-Tier Research Fridge',
      values: { colorway: 'stainless_cryo', accentColor: '#3FB950', fridgeHeight: 1.65, shelfTiers: 4, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'laboratory_centrifuge_unit',
    'clinical_microscope_station',
    'cryo_sample_vial_rack',
    'laboratory_fume_hood'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'stainless_cryo', 'biohazard_slate'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fridgeHeight = clamp(options.fridgeHeight, 1.50, 2.00, 1.80);
  const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, fridgeHeight, shelfTiers, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    clinical_white:  { shell: '#EBF0F5', interior: '#DCE6F0', trim: '#38424F', metal: '#BDC8D4', reagentA: '#2F6FD6', reagentB: '#3B8C5A', led: '#00E5FF' },
    stainless_cryo:  { shell: '#AEB9C6', interior: '#CFD9E4', trim: '#2A313C', metal: '#D0DBE6', reagentA: '#00B8D4', reagentB: '#F29F3D', led: '#40E8FF' },
    biohazard_slate: { shell: '#424B57', interior: '#C6D4E0', trim: '#232830', metal: '#98A4B2', reagentA: '#D9485B', reagentB: '#E0A82E', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const ledHex = resolveHex(accentColor, pal.led);

  const totalH = fridgeHeight * S;
  const footH = 0.062 * S;
  const plinthH = 0.14 * S;
  const headerH = 0.21 * S;
  const bodyW = 0.78 * S;
  const bodyD = 0.70 * S;
  const wallThick = 0.052 * S;
  const chamberH = totalH - footH - plinthH - headerH;
  const chamberBotY = footH + plinthH;
  const chamberTopY = chamberBotY + chamberH;
  const recessDepth = bodyD - 0.085 * S;
  const innerW = bodyW - wallThick * 2;
  const innerH = chamberH - wallThick * 2;
  const doorThick = 0.056 * S;
  const doorFrameW = 0.068 * S;
  const drawerH = 0.145 * S;
  const drawerW = innerW - 0.036 * S;
  const drawerD = recessDepth - 0.065 * S;
  const drawerStroke = 0.28 * S;

  const L = strictLayout({
    S, totalH, footH, plinthH, headerH, bodyW, bodyD, wallThick,
    chamberH, chamberBotY, chamberTopY, recessDepth, innerW, innerH,
    doorThick, doorFrameW, drawerH, drawerW, drawerD, drawerStroke,
    shelfTiers, smoothness: roleProfile.smoothness || 2.45
  });

  const matShell = makeMat('mat_fridge_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.08, hdrMetalness: 0.22,
    clearcoat: 0.24, clearcoatRoughness: 0.28, microKind: 'panel_lines'
  });
  const matInterior = makeMat('mat_fridge_interior', 'secondary_trim', {
    color: pal.interior, roughness: 0.48, metalness: 0.14, hdrMetalness: 0.30
  });
  const matTrim = makeMat('mat_fridge_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.80, metalness: 0.04, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_fridge_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matGlass = makeMat('mat_fridge_glass', 'glass_clear', {
    color: '#A8DFF5', roughness: 0.09, metalness: 0.12,
    transparent: true, opacity: 0.30, side: THREE.FrontSide, depthWrite: false
  });
  const matReagentA = makeMat('mat_reagent_a', 'cloth_accent', {
    color: pal.reagentA, roughness: 0.18, metalness: 0.06
  });
  const matReagentB = makeMat('mat_reagent_b', 'cloth_accent', {
    color: pal.reagentB, roughness: 0.18, metalness: 0.06
  });
  const matLed = makeMat('mat_fridge_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.05,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.35,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDisplayDecal = makeCanvasDecal('mat_fridge_display', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A52';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 74px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('-20.4°C', 28, 102, w - 170);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('CRYO LOCK · OK', 30, 152, w - 170);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = '22px monospace';
    ctx2d.fillText('RH 18%  COMP 92%', 30, 196, w - 170);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    for (let i = 0; i <= 14; i++) {
      const px = w - 145 + i * 8.5;
      const py = 110 + Math.sin(i * 0.7) * 24 + (i % 3 === 0 ? -10 : 6);
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();
    ctx2d.fillStyle = '#173248';
    ctx2d.fillRect(w - 145, 168, 118, 22);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(w - 142, 171, 96, 16);
  }, {
    width: 512, height: 224, roughness: 0.16, metalness: 0.08,
    transparent: false,
    dayEmissive: '#38B6D8', dayEmissiveIntensity: 0.45,
    nightEmissive: '#58E6FF', nightEmissiveIntensity: 1.25
  });

  const matBadgeDecal = makeCanvasDecal('mat_fridge_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1F2937';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F59E0B';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 22);
    ctx2d.lineTo(w - 28, h - 54);
    ctx2d.lineTo(28, h - 54);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#111827';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('*', w * 0.5, h - 76, w - 80);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('LAB COLD', w * 0.5, h - 16, w - 24);
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.15, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_fridge_shell) matByName.mat_fridge_shell.color.set(p.shell);
    if (matByName.mat_fridge_interior) matByName.mat_fridge_interior.color.set(p.interior);
    if (matByName.mat_fridge_trim) matByName.mat_fridge_trim.color.set(p.trim);
    if (matByName.mat_fridge_metal) matByName.mat_fridge_metal.color.set(p.metal);
    if (matByName.mat_reagent_a) matByName.mat_reagent_a.color.set(p.reagentA);
    if (matByName.mat_reagent_b) matByName.mat_reagent_b.color.set(p.reagentB);
    if (matByName.mat_fridge_led) {
      matByName.mat_fridge_led.color.set(lHex);
      setDayEmissive(matByName.mat_fridge_led, lHex, 0.35);
      setNightEmissive(matByName.mat_fridge_led, lHex, 1.45);
    }
    if (matByName.mat_fridge_display) {
      setDayEmissive(matByName.mat_fridge_display, '#38B6D8', 0.45);
      setNightEmissive(matByName.mat_fridge_display, '#58E6FF', 1.25);
    }
  });

  // 1. Leveling Casters & Ventilated Plinth Base
  const rCaster = 0.032 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rCaster, 0], [rCaster, 0.024 * S],
    [rCaster * 0.65, 0.032 * S], [rCaster * 0.65, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`fridge_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.085 * S), 0, sz * (L.bodyD * 0.5 - 0.085 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.bodyW - 0.016 * S, L.plinthH, L.bodyD - 0.016 * S, 0.038 * S, 0.042 * S, 0.010 * S, { upAxis: '+z' }
  ));
  const plinthMesh = markNamedPart(makeMesh('fridge_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const louverGeo = makeRoundedBox(L.bodyW - 0.12 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.5);
  for (let i = 0; i < 3; i++) {
    const slat = makeMesh(`fridge_plinth_louver_${i + 1}`, louverGeo, matMetal);
    slat.position.set(0, L.footH + 0.042 * S + i * 0.026 * S, (L.bodyD - 0.016 * S) * 0.5 - 0.016 * S);
    slat.rotation.x = 0.22;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  // 2. Main Hollow Insulated Cabinet Chamber (+Z Recessed Cavity)
  const bodyGeo = makeRecessedPanel(L.bodyW, L.chamberH, L.bodyD, L.wallThick, L.recessDepth, 0.018 * S, { upAxis: '+z' });
  const bodyMesh = markNamedPart(makeMesh('fridge_cabinet_body', bodyGeo, matShell));
  bodyMesh.position.set(0, L.chamberBotY + L.chamberH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Inner Rear Cooling Plenum & Top Interior LED Bar
  const innerBackZ = L.bodyD * 0.5 - L.recessDepth;
  const baffleGeo = makeRoundedBox(L.innerW * 0.68, L.innerH * 0.84, 0.024 * S, 0.008 * S, 1, 2.4);
  const baffleMesh = markNamedPart(makeMesh('fridge_cooling_baffle', baffleGeo, matInterior));
  baffleMesh.position.set(0, L.chamberBotY + L.chamberH * 0.52, innerBackZ + 0.014 * S);
  animGroup.add(baffleMesh);
  baffleGeo.dispose();

  const innerLightGeo = makeRoundedBox(L.innerW * 0.72, 0.018 * S, 0.026 * S, 0.006 * S, 1, 2.4);
  const innerLight = makeMesh('fridge_interior_led_bar', innerLightGeo, matLed, false);
  innerLight.position.set(0, L.chamberTopY - L.wallThick - 0.012 * S, L.bodyD * 0.5 - 0.14 * S);
  animGroup.add(innerLight);
  innerLightGeo.dispose();

  // 3. Upper Telemetry & Compressor Header Unit
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.012 * S, L.headerH, L.bodyD - 0.012 * S, 0.018 * S, 2, L.smoothness));
  const headerMesh = markNamedPart(makeMesh('fridge_telemetry_header', headerGeo, matShell));
  headerMesh.position.set(0, L.chamberTopY + L.headerH * 0.5 - 0.004 * S, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const headerFrontZ = (L.bodyD - 0.012 * S) * 0.5;
  const screenBezelGeo = makeRecessedPanel(0.32 * S, 0.128 * S, 0.026 * S, 0.016 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' });
  const screenBezel = markNamedPart(makeMesh('fridge_display_bezel', screenBezelGeo, matTrim));
  screenBezel.position.set(-0.12 * S, L.chamberTopY + L.headerH * 0.5, headerFrontZ + 0.006 * S);
  animGroup.add(screenBezel);
  screenBezelGeo.dispose();

  const screenBackGeo = makeRoundedBox(0.282 * S, 0.094 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  const screenBack = makeMesh('fridge_display_screen', screenBackGeo, matTrim, false);
  screenBack.position.set(-0.12 * S, L.chamberTopY + L.headerH * 0.5, headerFrontZ + 0.010 * S);
  animGroup.add(screenBack);
  screenBackGeo.dispose();
  mountSurfaceDecal('fridge_display_readout', screenBack, matDisplayDecal, [0.274 * S, 0.088 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Control buttons, rotary dial & status LED pill on right side of header
  const rDial = 0.024 * S;
  const dialGeo = makeLatheProfile([
    [0, 0], [rDial, 0], [rDial, 0.016 * S], [rDial * 0.82, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const tempDial = makeMesh('fridge_temp_dial', dialGeo, matMetal);
  tempDial.rotation.x = Math.PI / 2;
  tempDial.position.set(0.22 * S, L.chamberTopY + L.headerH * 0.54, headerFrontZ + 0.002 * S);
  animGroup.add(tempDial);
  dialGeo.dispose();

  const btnGeo = makeRoundedBox(0.024 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  for (let b = 0; b < 3; b++) {
    const btn = makeMesh(`fridge_ctrl_btn_${b + 1}`, btnGeo, matTrim);
    btn.position.set(0.11 * S + b * 0.032 * S, L.chamberTopY + L.headerH * 0.34, headerFrontZ + 0.004 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const statusPill = makeMesh('fridge_status_led', makeRoundedBox(0.085 * S, 0.016 * S, 0.014 * S, 0.006 * S, 1, 2.4), matLed, false);
  statusPill.position.set(0.14 * S, L.chamberTopY + L.headerH * 0.68, headerFrontZ + 0.004 * S);
  animGroup.add(statusPill);

  // Top roof exhaust cowling & transport rails (Top-down polish)
  const roofVentGeo = makeRecessedPanel(L.bodyW * 0.52, 0.036 * S, L.bodyD * 0.34, 0.022 * S, 0.022 * S, 0.008 * S, { upAxis: '+y' });
  const roofVent = markNamedPart(makeMesh('fridge_roof_vent', roofVentGeo, matTrim));
  roofVent.position.set(0, L.totalH + 0.012 * S, -0.10 * S);
  animGroup.add(roofVent);
  roofVentGeo.dispose();

  for (const sx of [-1, 1]) {
    const railX = sx * (L.bodyW * 0.5 - 0.08 * S);
    makeStrutBetween(`fridge_roof_rail_${sx > 0 ? 'l' : 'r'}`, [railX, L.totalH + 0.036 * S, -L.bodyD * 0.34], [railX, L.totalH + 0.036 * S, L.bodyD * 0.30], 0.010 * S, matMetal, { parent: animGroup });
    for (const sz of [-0.30, 0.26]) {
      makeStrutBetween(`fridge_roof_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [railX, L.totalH - 0.010 * S, sz * L.bodyD], [railX, L.totalH + 0.038 * S, sz * L.bodyD], 0.009 * S, matMetal, { parent: animGroup });
    }
  }

  // Side warning badge decal on +X exterior wall
  mountSurfaceDecal('fridge_side_badge', bodyMesh, matBadgeDecal, [0.14 * S, 0.14 * S], {
    face: '+x', offsetUV: [0.12 * S, L.chamberH * 0.24], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4. Rear Service Panel & Condenser Coil Assembly (-Z Back 3/4 Polish)
  const backZ = -L.bodyD * 0.5;
  const serviceHatchGeo = makeRecessedPanel(L.bodyW * 0.64, L.chamberH * 0.26, 0.024 * S, 0.022 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' });
  const serviceHatch = markNamedPart(makeMesh('fridge_rear_service_hatch', serviceHatchGeo, matTrim));
  serviceHatch.position.set(0, L.chamberBotY + L.chamberH * 0.18, backZ - 0.006 * S);
  animGroup.add(serviceHatch);
  serviceHatchGeo.dispose();

  const coilPts = [];
  const coilW = L.bodyW * 0.32;
  const coilBotY = L.chamberBotY + L.chamberH * 0.38;
  const coilStepY = (L.chamberH * 0.48) / 5;
  for (let row = 0; row < 6; row++) {
    const cy = coilBotY + row * coilStepY;
    const xA = row % 2 === 0 ? -coilW : coilW;
    const xB = -xA;
    coilPts.push([xA, cy, backZ - 0.028 * S], [xB, cy, backZ - 0.028 * S]);
  }
  const coilGeo = makeTaperedTube(coilPts, 0.0085 * S, 42, 8);
  const coilMesh = markNamedPart(makeMesh('fridge_condenser_coil', coilGeo, matMetal));
  animGroup.add(coilMesh);
  coilGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(`fridge_coil_rail_${sx > 0 ? 'l' : 'r'}`, [sx * coilW * 0.72, coilBotY - 0.02 * S, backZ - 0.020 * S], [sx * coilW * 0.72, coilBotY + coilStepY * 5 + 0.02 * S, backZ - 0.020 * S], 0.009 * S, matTrim, { parent: animGroup });
    for (const ry of [coilBotY + 0.04 * S, coilBotY + coilStepY * 4.5]) {
      makeStrutBetween(`fridge_coil_standoff_${sx > 0 ? 'l' : 'r'}_${ry > coilBotY + 0.2 * S ? 't' : 'b'}`, [sx * coilW * 0.72, ry, backZ + 0.012 * S], [sx * coilW * 0.72, ry, backZ - 0.024 * S], 0.008 * S, matTrim, { parent: animGroup });
    }
  }

  // 5. Interior Refrigerated Shelves, Reagent Flasks, Vial Racks & Sliding Cryo Drawer
  const shelfStartY = L.chamberBotY + L.wallThick + L.drawerH + 0.095 * S;
  const shelfSpanY = (L.chamberTopY - L.wallThick - 0.14 * S) - shelfStartY;
  const shelfDeckGeo = makeRoundedBox(L.innerW - 0.022 * S, 0.014 * S, L.recessDepth - 0.075 * S, 0.004 * S, 1, 2.4);
  const shelfRailGeo = makeRoundedBox(L.innerW - 0.018 * S, 0.020 * S, 0.016 * S, 0.004 * S, 1, 2.4);

  const rFlask = 0.036 * S;
  const flaskGeo = makeLatheProfile([
    [0, 0], [rFlask, 0], [rFlask * 1.04, 0.022 * S],
    [rFlask * 0.36, 0.085 * S], [rFlask * 0.36, 0.118 * S],
    [rFlask * 0.44, 0.124 * S], [0, 0.124 * S]
  ], 12);

  const rBottle = 0.028 * S;
  const bottleGeo = makeLatheProfile([
    [0, 0], [rBottle, 0], [rBottle, 0.092 * S],
    [rBottle * 0.56, 0.106 * S], [rBottle * 0.56, 0.132 * S], [0, 0.132 * S]
  ], 10);

  const rVial = 0.012 * S;
  const vialGeo = makeLatheProfile([
    [0, 0], [rVial, 0], [rVial, 0.068 * S], [rVial * 1.15, 0.076 * S], [0, 0.076 * S]
  ], 8);
  const rackGeo = makeRoundedBox(0.14 * S, 0.026 * S, 0.072 * S, 0.005 * S, 1, 2.4);
  const sampleBoxGeo = makeRoundedBox(0.13 * S, 0.068 * S, 0.13 * S, 0.008 * S, 1, 2.4);

  for (let t = 0; t < L.shelfTiers; t++) {
    const sy = L.shelfTiers === 1 ? shelfStartY : shelfStartY + (t / (L.shelfTiers - 1)) * shelfSpanY;
    const shelfZ = innerBackZ + (L.recessDepth - 0.075 * S) * 0.5 + 0.035 * S;
    const deck = markNamedPart(makeMesh(`fridge_shelf_${t + 1}`, shelfDeckGeo, matGlass, false));
    deck.position.set(0, sy, shelfZ);
    const frontRail = makeMesh(`fridge_shelf_rail_${t + 1}`, shelfRailGeo, matMetal);
    frontRail.position.set(0, sy, shelfZ + (L.recessDepth - 0.075 * S) * 0.5 - 0.004 * S);
    animGroup.add(deck, frontRail);

    const itemY = sy + 0.007 * S;
    const jitter = (rand() - 0.5) * 0.06;
    if (t % 2 === 0) {
      const rack = makeMesh(`fridge_vial_rack_${t + 1}`, rackGeo, matMetal);
      rack.position.set(-0.14 * S, itemY + 0.013 * S, shelfZ + 0.04 * S);
      rack.rotation.y = jitter;
      animGroup.add(rack);
      for (let v = 0; v < 4; v++) {
        const vial = makeMesh(`fridge_vial_${t + 1}_${v + 1}`, vialGeo, v % 2 === 0 ? matReagentA : matReagentB);
        vial.position.set(-0.185 * S + v * 0.030 * S, itemY + 0.022 * S, shelfZ + 0.04 * S);
        animGroup.add(vial);
      }
      const flask = makeMesh(`fridge_flask_${t + 1}`, flaskGeo, matReagentB);
      flask.position.set(0.15 * S, itemY, shelfZ + 0.02 * S);
      animGroup.add(flask);
    } else {
      const box = makeMesh(`fridge_cryo_box_${t + 1}`, sampleBoxGeo, matInterior);
      box.position.set(0.14 * S, itemY + 0.034 * S, shelfZ + 0.01 * S);
      box.rotation.y = -jitter;
      animGroup.add(box);
      for (let b = 0; b < 2; b++) {
        const bot = makeMesh(`fridge_bottle_${t + 1}_${b + 1}`, bottleGeo, b === 0 ? matReagentA : matReagentB);
        bot.position.set(-0.17 * S + b * 0.085 * S, itemY, shelfZ + 0.03 * S);
        animGroup.add(bot);
      }
    }

    addSocket(`shelf_slot_${t + 1}`, animGroup, [0, itemY, shelfZ], [0, 0, 0], {
      accepts: ['pickup', 'prop_small', 'vfx_status']
    });
  }
  shelfDeckGeo.dispose(); shelfRailGeo.dispose(); flaskGeo.dispose();
  bottleGeo.dispose(); vialGeo.dispose(); rackGeo.dispose(); sampleBoxGeo.dispose();

  // Lower Sliding Cryo-Specimen Drawer (prismatic_slide)
  const drawerY = L.chamberBotY + L.wallThick + L.drawerH * 0.5 + 0.008 * S;
  const drawerPivotZ = L.bodyD * 0.5 - 0.024 * S;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_crisper_pivot', animGroup, [0, drawerY, drawerPivotZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: 0
  }));
  const drawerPreviewSlide = openAmount > 0.55 ? ((openAmount - 0.55) / 0.45) * 0.35 * L.drawerStroke : 0;
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, drawerPreviewSlide] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.80, 0.006 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('fridge_cryo_drawer', drawerBoxGeo, matInterior));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerPull = makeMesh('fridge_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.024 * S, 0.022 * S, 0.006 * S, 1, 2.5)), matMetal);
  drawerPull.position.set(0, L.drawerH * 0.24, 0.012 * S);
  drawerOff.add(drawerBox, drawerPull);
  drawerBoxGeo.dispose();

  // 6. Articulated Insulated Glass Door (Zeroed Rest Pose, Hinged on -X Edge)
  const doorHingeX = -L.bodyW * 0.5 + 0.012 * S;
  const doorHingeZ = L.bodyD * 0.5 + 0.008 * S;
  const doorPivot = markNamedPart(mountPivotAtLocal('door_main_pivot', animGroup, [doorHingeX, L.chamberBotY + L.chamberH * 0.5, doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.78, 0] });

  const doorW = L.bodyW - 0.012 * S;
  const doorH = L.chamberH - 0.010 * S;
  const doorCenterX = doorW * 0.5 - 0.006 * S;
  const doorCenterZ = L.doorThick * 0.5 + 0.006 * S;
  const winW = doorW - L.doorFrameW * 2;
  const winH = doorH - L.doorFrameW * 2;

  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorFrameW, doorH, L.doorThick, 0.012 * S, 2, L.smoothness));
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(winW + 0.006 * S, L.doorFrameW, L.doorThick - 0.008 * S, 0.010 * S, 2, L.smoothness));
  const stileL = markNamedPart(makeMesh('fridge_door_stile_l', stileGeo, matShell));
  stileL.position.set(doorCenterX - (winW * 0.5 + L.doorFrameW * 0.5), 0, doorCenterZ);
  const stileR = markNamedPart(makeMesh('fridge_door_stile_r', stileGeo, matShell));
  stileR.position.set(doorCenterX + (winW * 0.5 + L.doorFrameW * 0.5), 0, doorCenterZ);
  const railTop = makeMesh('fridge_door_rail_top', railGeo, matShell);
  railTop.position.set(doorCenterX, winH * 0.5 + L.doorFrameW * 0.5, doorCenterZ);
  const railBot = makeMesh('fridge_door_rail_bot', railGeo, matShell);
  railBot.position.set(doorCenterX, -(winH * 0.5 + L.doorFrameW * 0.5), doorCenterZ);
  doorOff.add(stileL, stileR, railTop, railBot);
  stileGeo.dispose(); railGeo.dispose();

  // Magnetic door gasket seal behind frame
  const gasketSideGeo = makeRoundedBox(0.022 * S, doorH - 0.024 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const gasketTopGeo = makeRoundedBox(doorW - 0.068 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const gs = makeMesh(`fridge_door_gasket_${sx > 0 ? 'r' : 'l'}`, gasketSideGeo, matTrim);
    gs.position.set(doorCenterX + sx * (doorW * 0.5 - 0.024 * S), 0, 0.002 * S);
    doorOff.add(gs);
  }
  for (const sy of [-1, 1]) {
    const gt = makeMesh(`fridge_door_gasket_${sy > 0 ? 't' : 'b'}`, gasketTopGeo, matTrim);
    gt.position.set(doorCenterX, sy * (doorH * 0.5 - 0.024 * S), 0.002 * S);
    doorOff.add(gt);
  }
  gasketSideGeo.dispose(); gasketTopGeo.dispose();

  // Double-pane insulated window glass inside door aperture
  const glassGeo = makeRoundedBox(winW + 0.012 * S, winH + 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.4);
  const glassPane = markNamedPart(makeMesh('fridge_door_glass', glassGeo, matGlass, false));
  glassPane.position.set(doorCenterX, 0, doorCenterZ);
  doorOff.add(glassPane);
  glassGeo.dispose();

  // Brushed stainless ergonomic handle & cylindrical key lock
  const handleX = doorCenterX + winW * 0.5 + L.doorFrameW * 0.52;
  const handleHalfH = Math.min(0.24 * S, doorH * 0.24);
  const handleZ = doorCenterZ + L.doorThick * 0.5 + 0.044 * S;
  const handleBar = markNamedPart(makeStrutBetween('fridge_door_handle', [handleX, -handleHalfH, handleZ], [handleX, handleHalfH, handleZ], 0.013 * S, matMetal, { parent: doorOff, embed: 0.010 * S }));
  for (const sy of [-1, 1]) {
    makeStrutBetween(`fridge_handle_standoff_${sy > 0 ? 't' : 'b'}`, [handleX, sy * (handleHalfH - 0.022 * S), doorCenterZ + L.doorThick * 0.42], [handleX, sy * (handleHalfH - 0.022 * S), handleZ], 0.010 * S, matMetal, { parent: doorOff });
  }
  void handleBar;

  const rLock = 0.015 * S;
  const lockGeo = makeLatheProfile([[0, 0], [rLock, 0], [rLock, 0.014 * S], [rLock * 0.72, 0.018 * S], [0, 0.018 * S]], 10);
  const keyLock = makeMesh('fridge_door_lock', lockGeo, matMetal);
  keyLock.rotation.x = Math.PI / 2;
  keyLock.position.set(handleX, handleHalfH + 0.085 * S, doorCenterZ + L.doorThick * 0.5 - 0.002 * S);
  doorOff.add(keyLock);
  lockGeo.dispose();

  // Exterior stainless hinge knuckles on -X edge
  const rHinge = 0.014 * S;
  const hingeGeo = makeLatheProfile([[0, -0.028 * S], [rHinge, -0.028 * S], [rHinge, 0.028 * S], [0, 0.028 * S]], 10);
  for (const sy of [-1, 1]) {
    const hinge = makeMesh(`fridge_hinge_barrel_${sy > 0 ? 'top' : 'bot'}`, hingeGeo, matMetal);
    hinge.position.set(doorHingeX - 0.004 * S, L.chamberBotY + L.chamberH * 0.5 + sy * (doorH * 0.36), doorHingeZ + 0.006 * S);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  // 7. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, 0.02 * S, -L.drawerD * 0.35], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(bodyMesh, {
    name: 'col_fridge_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([stileL, stileR, railTop, railBot], {
    name: 'col_fridge_door',
    type: 'box',
    parentNode: doorOff,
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