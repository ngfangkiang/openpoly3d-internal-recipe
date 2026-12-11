// Asset: wall_air_conditioner | Pack: interior | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'wall_air_conditioner',
  name: 'Wall Air Conditioner',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mountable', 'climate_appliance', 'articulated_louver', 'customizable_colorway'],
  sceneTags: ['air_conditioner', 'appliance', 'hvac', 'interior', 'modern', 'wall_unit'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top intake hatch center for small sensor pods or dust filters',
    interior_socket: 'Inside lower air outlet bay for cool airflow VFX emitters',
    pipe_port: 'Rear-right refrigerant and condensate line wall-entry port'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arctic_white',
      options: ['arctic_white', 'matte_graphite', 'champagne_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    unitWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.78,
      max: 1.24,
      step: 0.06
    },
    hasSidePipingKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.6,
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Arctic Split AC (Active)',
      values: { colorway: 'arctic_white', accentColor: '', unitWidth: 0.96, hasSidePipingKit: true, openAmount: 0.6, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Unit (Off)',
      values: { colorway: 'arctic_white', accentColor: '', unitWidth: 0.78, hasSidePipingKit: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Champagne Dual-Inverter Max',
      values: { colorway: 'champagne_gold', accentColor: '', unitWidth: 1.24, hasSidePipingKit: true, openAmount: 1.0, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Graphite Sleep Mode',
      values: { colorway: 'matte_graphite', accentColor: '#00E5FF', unitWidth: 1.02, hasSidePipingKit: true, openAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Graphite Recessed',
      values: { colorway: 'matte_graphite', accentColor: '#3FB950', unitWidth: 1.14, hasSidePipingKit: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ac_outdoor_condenser',
    'smart_wall_thermostat',
    'standing_tower_fan',
    'modern_air_purifier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arctic_white', 'matte_graphite', 'champagne_gold'], 'arctic_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const unitWidth = clamp(options.unitWidth, 0.78, 1.24, 0.96);
  const hasSidePipingKit = options.hasSidePipingKit !== undefined ? Boolean(options.hasSidePipingKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.6);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, unitWidth, hasSidePipingKit, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    arctic_white:   { shell: '#EEF2F6', fascia: '#F7F9FC', trim: '#3B424D', metal: '#B8C4D0', glow: '#00E5FF' },
    matte_graphite: { shell: '#343A44', fascia: '#292E36', trim: '#1E2229', metal: '#9AA6B4', glow: '#38BDF8' },
    champagne_gold: { shell: '#E7DCCB', fascia: '#F2EAE0', trim: '#47423D', metal: '#D4A24C', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.arctic_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const bodyW = unitWidth * S;
  const bodyH = 0.31 * S;
  const bodyD = 0.23 * S;
  const fasciaW = bodyW - 0.026 * S;
  const fasciaH = bodyH * 0.62;
  const fasciaD = 0.028 * S;
  const ventW = bodyW - 0.095 * S;
  const ventH = 0.072 * S;
  const ventY = 0.056 * S;
  const louverHingeY = ventY - ventH * 0.34;
  const louverHingeZ = bodyD * 0.5 + 0.002 * S;
  const lidHingeY = bodyH - 0.012 * S;
  const lidHingeZ = -bodyD * 0.5 + 0.022 * S;
  const rBlower = 0.022 * S;
  const rPipe = 0.013 * S;
  const rDrain = 0.009 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, fasciaW, fasciaH, fasciaD,
    ventW, ventH, ventY, louverHingeY, louverHingeZ,
    lidHingeY, lidHingeZ, rBlower, rPipe, rDrain,
    hasSidePipingKit: hasSidePipingKit ? 1 : 0,
    smoothness: clamp(roleProfile.smoothness, 2.2, 2.65, 2.4)
  });

  const matShell = makeMat('mat_ac_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.04,
    clearcoat: 0.18, clearcoatRoughness: 0.34, microKind: 'panel_lines'
  });
  const matFascia = makeMat('mat_ac_fascia', 'primary_surface', {
    color: pal.fascia, roughness: 0.36, metalness: 0.04,
    clearcoat: 0.26, clearcoatRoughness: 0.28
  });
  const matTrim = makeMat('mat_ac_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_ac_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCopper = makeMat('mat_ac_copper', 'metal_hardware', {
    color: '#C87A4B', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_ac_rubber', 'secondary_trim', {
    color: '#2B3038', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_ac_glass', 'glass_clear', {
    color: '#1E2A36', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matGlow = makeMat('mat_ac_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDisplayDecal = makeCanvasDecal('mat_ac_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#223244';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 58px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('22°C', 22, h * 0.52, w * 0.58);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('COOL', w - 20, h * 0.34, w * 0.32);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillText('ECO', w - 20, h * 0.68, w * 0.32);
  }, {
    width: 256, height: 128, roughness: 0.16, metalness: 0.08, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });

  const matBrandDecal = makeCanvasDecal('mat_ac_brand_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#6C7785';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AEROFLOW', w * 0.5, h * 0.52, w - 24);
  }, { width: 256, height: 64, roughness: 0.35, metalness: 0.22 });

  const matSpecDecal = makeCanvasDecal('mat_ac_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E5E9EF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B424D';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1E242C';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('INVERTER 1.5HP', 18, 36, w - 36);
    ctx2d.font = '18px monospace';
    ctx2d.fillText('230V~ 50Hz R32', 18, 68, w - 36);
    ctx2d.fillText('IPX4 CERTIFIED', 18, 100, w - 36);
  }, { width: 256, height: 128, roughness: 0.55, metalness: 0.05 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arctic_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ac_shell) matByName.mat_ac_shell.color.set(p.shell);
    if (matByName.mat_ac_fascia) matByName.mat_ac_fascia.color.set(p.fascia);
    if (matByName.mat_ac_trim) matByName.mat_ac_trim.color.set(p.trim);
    if (matByName.mat_ac_metal) matByName.mat_ac_metal.color.set(p.metal);
    if (matByName.mat_ac_glow) {
      matByName.mat_ac_glow.color.set(g);
      setDayEmissive(matByName.mat_ac_glow, g, 0.35);
      setNightEmissive(matByName.mat_ac_glow, g, 1.45);
    }
    if (matByName.mat_ac_display_decal) {
      setDayEmissive(matByName.mat_ac_display_decal, g, 0.28);
      setNightEmissive(matByName.mat_ac_display_decal, g, 1.15);
    }
  });

  const mainChassisGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.032 * S, 2, L.smoothness);
  const mainChassis = markNamedPart(makeMesh('ac_main_chassis', mainChassisGeo, matShell));
  mainChassis.position.set(0, L.bodyH * 0.5, 0);
  animGroup.add(mainChassis);
  mainChassisGeo.dispose();

  const fasciaGeo = makeRoundedBox(L.fasciaW, L.fasciaH, L.fasciaD, 0.016 * S, 2, 2.45);
  const fasciaMesh = markNamedPart(makeMesh('ac_front_fascia', fasciaGeo, matFascia));
  fasciaMesh.position.set(0, L.bodyH * 0.64, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  const accentBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.fasciaW - 0.016 * S, 0.014 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const accentBar = markNamedPart(makeMesh('ac_chrome_accent_bar', accentBarGeo, matMetal));
  accentBar.position.set(0, L.bodyH * 0.33, L.bodyD * 0.5 + 0.014 * S);
  animGroup.add(accentBar);
  accentBarGeo.dispose();

  mountSurfaceDecal('ac_brand_logo', fasciaMesh, matBrandDecal, [0.16 * S, 0.036 * S], {
    face: '+z',
    offsetUV: [0, -0.028 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const dispX = -L.bodyW * 0.27;
  const dispY = L.bodyH * 0.62;
  const dispBezelGeo = makeRecessedPanel(0.145 * S, 0.068 * S, 0.018 * S, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' });
  const dispBezel = markNamedPart(makeMesh('ac_display_bezel', dispBezelGeo, matTrim));
  dispBezel.position.set(dispX, dispY, L.bodyD * 0.5 + L.fasciaD * 0.5 + 0.004 * S);
  animGroup.add(dispBezel);
  dispBezelGeo.dispose();

  mountSurfaceDecal('ac_display_screen', dispBezel, matDisplayDecal, [0.120 * S, 0.046 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.008 * S,
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const dispGlassGeo = makeRoundedBox(0.128 * S, 0.052 * S, 0.004 * S, 0.002 * S, 1, 2.6);
  const dispGlass = makeMesh('ac_display_glass', dispGlassGeo, matGlass, false);
  dispGlass.position.set(dispX, dispY, L.bodyD * 0.5 + L.fasciaD * 0.5 + 0.013 * S);
  animGroup.add(dispGlass);
  dispGlassGeo.dispose();

  const statusLedGeo = makeRoundedBox(0.034 * S, 0.007 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const statusLed = markNamedPart(makeMesh('ac_status_led', statusLedGeo, matGlow, false));
  statusLed.position.set(dispX - 0.045 * S, dispY - 0.048 * S, L.bodyD * 0.5 + L.fasciaD * 0.5 + 0.007 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  const irGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.008 * S, 8);
  irGeo.rotateX(Math.PI * 0.5);
  const irSensor = makeMesh('ac_ir_sensor', irGeo, matRubber, false);
  irSensor.position.set(dispX + 0.042 * S, dispY - 0.048 * S, L.bodyD * 0.5 + L.fasciaD * 0.5 + 0.007 * S);
  animGroup.add(irSensor);
  irGeo.dispose();

  const ventBayGeo = makeRecessedPanel(L.ventW, L.ventH, 0.056 * S, 0.014 * S, 0.044 * S, 0.006 * S, { upAxis: '+z' });
  const ventBay = markNamedPart(makeMesh('ac_vent_bay', ventBayGeo, matTrim));
  ventBay.position.set(0, L.ventY, L.bodyD * 0.5 - 0.014 * S);
  animGroup.add(ventBay);
  ventBayGeo.dispose();

  const blowerGeo = new THREE.CylinderGeometry(L.rBlower, L.rBlower, L.ventW - 0.05 * S, 10);
  blowerGeo.rotateZ(Math.PI * 0.5);
  const blowerDrum = markNamedPart(makeMesh('ac_blower_drum', blowerGeo, matRubber));
  blowerDrum.position.set(0, L.ventY + 0.004 * S, L.bodyD * 0.5 - 0.022 * S);
  animGroup.add(blowerDrum);
  blowerGeo.dispose();

  const innerVaneGeo = makeRoundedBox(0.007 * S, L.ventH - 0.026 * S, 0.028 * S, 0.002 * S, 1, 2.6);
  const vaneCount = 6;
  for (let i = 0; i < vaneCount; i++) {
    const frac = (i / (vaneCount - 1)) - 0.5;
    const vane = makeMesh(`ac_inner_vane_${i + 1}`, innerVaneGeo, matTrim);
    vane.position.set(frac * (L.ventW - 0.14 * S), L.ventY, L.bodyD * 0.5 - 0.006 * S);
    animGroup.add(vane);
  }
  innerVaneGeo.dispose();

  const louverPivot = markNamedPart(mountPivotAtLocal('louver_pivot', animGroup, [0, L.louverHingeY, L.louverHingeZ], {
    role: 'louver_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 75] },
    defaultOpenRatio: openAmount
  }));
  const louverOffset = makeOffsetGroup(louverPivot, 'louver_open_offset', { rot: [openAmount * 1.12, 0, 0] });

  const louverBladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ventW - 0.018 * S, 0.012 * S, 0.056 * S, 0.004 * S, 1, 2.5));
  const louverBlade = markNamedPart(makeMesh('ac_louver_blade', louverBladeGeo, matFascia));
  louverBlade.position.set(0, 0.020 * S, 0.022 * S);
  louverBlade.rotation.x = -0.36;
  louverOffset.add(louverBlade);
  louverBladeGeo.dispose();

  const subBladeGeo = makeRoundedBox(L.ventW - 0.05 * S, 0.007 * S, 0.026 * S, 0.002 * S, 1, 2.6);
  const subBlade = makeMesh('ac_louver_sub_blade', subBladeGeo, matTrim);
  subBlade.position.set(0, 0.006 * S, 0.012 * S);
  louverOffset.add(subBlade);
  subBladeGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.022 * S, 8);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  for (const sgn of [-1, 1]) {
    const knuckle = makeMesh(`ac_louver_hinge_${sgn > 0 ? 'l' : 'r'}`, knuckleGeo, matMetal);
    knuckle.position.set(sgn * (L.ventW * 0.5 - 0.026 * S), 0.004 * S, -0.004 * S);
    louverOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 0] },
    defaultOpenRatio: 0
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [0, 0, 0] });

  const topFrameW = L.bodyW - 0.12 * S;
  const topFrameD = L.bodyD * 0.62;
  const topIntakeGeo = makeRecessedPanel(topFrameW, 0.020 * S, topFrameD, 0.016 * S, 0.012 * S, 0.004 * S, { upAxis: '+y' });
  const topIntake = markNamedPart(makeMesh('ac_top_intake_frame', topIntakeGeo, matTrim));
  topIntake.position.set(0, 0.012 * S, topFrameD * 0.5 + 0.010 * S);
  lidOffset.add(topIntake);
  topIntakeGeo.dispose();

  const topRibGeo = makeRoundedBox(topFrameW - 0.036 * S, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.6);
  for (let r = 0; r < 5; r++) {
    const rz = 0.034 * S + r * ((topFrameD - 0.05 * S) / 4);
    const rib = makeMesh(`ac_top_grille_rib_${r + 1}`, topRibGeo, matShell);
    rib.position.set(0, 0.016 * S, rz);
    rib.rotation.x = 0.22;
    lidOffset.add(rib);
  }
  topRibGeo.dispose();

  const lidHingeGeo = makeRoundedBox(0.038 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.6);
  for (const sgn of [-1, 1]) {
    const lh = makeMesh(`ac_lid_hinge_${sgn > 0 ? 'l' : 'r'}`, lidHingeGeo, matMetal);
    lh.position.set(sgn * (topFrameW * 0.34), 0.006 * S, 0.004 * S);
    lidOffset.add(lh);
  }
  lidHingeGeo.dispose();

  const sideCapGeo = makeRoundedBox(0.024 * S, L.bodyH - 0.024 * S, L.bodyD - 0.026 * S, 0.010 * S, 2, 2.4);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cap = markNamedPart(makeMesh(`ac_side_cap_${tag}`, sideCapGeo, matShell));
    cap.position.set(sgn * (L.bodyW * 0.5 - 0.002 * S), L.bodyH * 0.5, 0);
    animGroup.add(cap);

    const sideVentGeo = makeRecessedPanel(0.016 * S, L.bodyH * 0.44, L.bodyD * 0.48, 0.010 * S, 0.009 * S, 0.003 * S, {
      upAxis: sgn > 0 ? '+x' : '-x'
    });
    const sideVent = makeMesh(`ac_side_intake_${tag}`, sideVentGeo, matTrim);
    sideVent.position.set(sgn * (L.bodyW * 0.5 + 0.008 * S), L.bodyH * 0.54, -0.012 * S);
    animGroup.add(sideVent);
    sideVentGeo.dispose();
  }
  sideCapGeo.dispose();

  const mountPlateW = L.bodyW * 0.74;
  const mountPlateH = L.bodyH * 0.72;
  const mountPlateGeo = makeRecessedPanel(mountPlateW, mountPlateH, 0.016 * S, 0.022 * S, 0.008 * S, 0.003 * S, { upAxis: '-z' });
  const mountPlate = markNamedPart(makeMesh('ac_rear_mount_plate', mountPlateGeo, matMetal));
  mountPlate.position.set(0, L.bodyH * 0.52, -L.bodyD * 0.5 - 0.002 * S);
  animGroup.add(mountPlate);
  mountPlateGeo.dispose();

  const hookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.028 * S, 0.018 * S, 0.004 * S, 1, 2.8));
  for (const sgn of [-1, 1]) {
    const hook = makeMesh(`ac_rear_hook_${sgn > 0 ? 'l' : 'r'}`, hookGeo, matTrim);
    hook.position.set(sgn * (mountPlateW * 0.36), L.bodyH * 0.80, -L.bodyD * 0.5 - 0.008 * S);
    animGroup.add(hook);
  }
  hookGeo.dispose();

  mountSurfaceDecal('ac_rear_spec_plate', mainChassis, matSpecDecal, [0.16 * S, 0.08 * S], {
    face: '-z',
    offsetUV: [L.bodyW * 0.24, -0.04 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const portX = -L.bodyW * 0.44;
  const portY = 0.075 * S;
  const portZ = -L.bodyD * 0.5 + 0.006 * S;

  if (hasSidePipingKit) {
    const shroudGeo = makeRoundedBox(0.068 * S, 0.088 * S, 0.056 * S, 0.014 * S, 2, 2.4);
    const shroud = markNamedPart(makeMesh('ac_pipe_shroud', shroudGeo, matTrim));
    shroud.position.set(portX - 0.024 * S, portY, portZ + 0.016 * S);
    animGroup.add(shroud);
    shroudGeo.dispose();

    const suctionGeo = makeTaperedTube([
      [portX - 0.020 * S, portY + 0.018 * S, portZ + 0.010 * S],
      [portX - 0.075 * S, portY + 0.016 * S, portZ - 0.012 * S],
      [portX - 0.105 * S, portY - 0.018 * S, portZ - 0.024 * S],
      [portX - 0.115 * S, 0.036 * S, portZ - 0.024 * S]
    ], L.rPipe, 12, 8);
    const suctionPipe = markNamedPart(makeMesh('ac_pipe_suction', suctionGeo, matRubber));
    animGroup.add(suctionPipe);
    suctionGeo.dispose();

    const liquidGeo = makeTaperedTube([
      [portX - 0.020 * S, portY - 0.008 * S, portZ + 0.014 * S],
      [portX - 0.068 * S, portY - 0.010 * S, portZ - 0.002 * S],
      [portX - 0.092 * S, portY - 0.030 * S, portZ - 0.010 * S],
      [portX - 0.098 * S, 0.036 * S, portZ - 0.010 * S]
    ], L.rPipe * 0.78, 12, 8);
    const liquidPipe = makeMesh('ac_pipe_liquid', liquidGeo, matCopper);
    animGroup.add(liquidPipe);
    liquidGeo.dispose();

    const drainGeo = makeTaperedTube([
      [portX - 0.016 * S, portY - 0.028 * S, portZ + 0.018 * S],
      [portX - 0.056 * S, portY - 0.036 * S, portZ + 0.008 * S],
      [portX - 0.076 * S, 0.032 * S, portZ + 0.004 * S]
    ], L.rDrain, 10, 8);
    const drainHose = makeMesh('ac_drain_hose', drainGeo, matShell);
    animGroup.add(drainHose);
    drainGeo.dispose();

    const collarGeo = makeLatheProfile([
      [0, 0], [0.042 * S, 0], [0.042 * S, 0.012 * S],
      [0.032 * S, 0.028 * S], [0, 0.028 * S]
    ], 12);
    const collar = markNamedPart(makeMesh('ac_wall_collar', collarGeo, matMetal));
    collar.position.set(portX - 0.098 * S, 0.022 * S, portZ - 0.010 * S);
    animGroup.add(collar);
    collarGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.014 * S, 0.032 * S, 0.004 * S, 1, 2.8));
    for (const [idx, cy] of [[1, portY - 0.004 * S], [2, 0.046 * S]]) {
      const pipeClamp = makeMesh(`ac_pipe_clamp_${idx}`, clampGeo, matMetal);
      pipeClamp.position.set(portX - 0.096 * S, cy, portZ - 0.012 * S);
      animGroup.add(pipeClamp);
    }
    clampGeo.dispose();
  }

  addSocket('top_stack', lidOffset, [0, 0.024 * S, topFrameD * 0.5 + 0.010 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.ventY, L.bodyD * 0.5 - 0.006 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('pipe_port', animGroup, [portX - (hasSidePipingKit ? 0.098 * S : 0.010 * S), 0.036 * S, portZ - 0.010 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_ac_body',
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