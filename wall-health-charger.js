// Asset: wall_health_charger | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Wall-mounted sci-fi bio-gel health station with hinged visor, glowing core, telemetry display & reserve canisters.

export const meta = {
  id: 'wall_health_charger',
  name: 'Wall Health Charger',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'interactive_trigger', 'health_restore', 'customizable_colorway'],
  sceneTags: ['scifi', 'medical', 'charger', 'wall', 'station', 'trigger', 'clinical'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed bio-gel bay for status VFX or replaceable canister pickups',
    top_stack: 'Top chassis mount for auxiliary warning beacons or small sensor props',
    slot_1: 'Lower injector nozzle port for healing beam VFX or conduit hoses'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'hazard_industrial', 'tactical_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    unitWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.60,
      min: 0.50,
      max: 0.74,
      step: 0.04
    },
    hasSideCanisters: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Med-Station',
      values: { colorway: 'clinical_white', accentColor: '', unitWidth: 0.60, hasSideCanisters: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Wall Unit',
      values: { colorway: 'tactical_olive', accentColor: '', unitWidth: 0.50, hasSideCanisters: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Industrial Bay',
      values: { colorway: 'hazard_industrial', accentColor: '', unitWidth: 0.74, hasSideCanisters: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Emergency Night Mode',
      values: { colorway: 'clinical_white', accentColor: '#00E5FF', unitWidth: 0.64, hasSideCanisters: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Slimline Charger',
      values: { colorway: 'hazard_industrial', accentColor: '#FF9E2C', unitWidth: 0.70, hasSideCanisters: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wall_armor_charger',
    'portable_medkit_case',
    'wall_security_keypad',
    'emergency_wall_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeCurvedPatch, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'hazard_industrial', 'tactical_olive'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const unitWidth = clamp(options.unitWidth, 0.50, 0.74, 0.60);
  const hasSideCanisters = options.hasSideCanisters !== undefined ? Boolean(options.hasSideCanisters) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, unitWidth, hasSideCanisters, openAmount, nightMode, scale: scaleVal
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
    clinical_white:    { body: '#E8EEF2', trim: '#3B4552', metal: '#B8C4D0', darkMetal: '#3A414A', accent: '#D63B48', core: '#00E5FF', glass: '#8FD3F4' },
    hazard_industrial: { body: '#D99B2B', trim: '#2E333B', metal: '#C2B088', darkMetal: '#343A42', accent: '#C93B4B', core: '#3BFF8C', glass: '#9CE5C4' },
    tactical_olive:    { body: '#586952', trim: '#2D3430', metal: '#98A4A8', darkMetal: '#313836', accent: '#E07A2F', core: '#42E8A8', glass: '#9CD9CC' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const bodyW = unitWidth * S;
  const bodyH = 0.86 * S;
  const bodyD = 0.21 * S;
  const plateThick = 0.030 * S;
  const plateW = bodyW + 0.084 * S;
  const plateH = bodyH + 0.072 * S;
  const upperH = 0.44 * S;
  const upperCenterY = 0.19 * S;
  const lowerH = 0.35 * S;
  const lowerW = bodyW * 0.92;
  const lowerD = bodyD * 1.12;
  const lowerCenterY = -0.195 * S;
  const bayBorder = 0.052 * S;
  const bayRecess = 0.115 * S;
  const upperCenterZ = plateThick + bodyD * 0.5 - 0.008 * S;
  const upperFrontZ = upperCenterZ + bodyD * 0.5;
  const lowerCenterZ = plateThick + lowerD * 0.5 - 0.008 * S;
  const lowerFrontZ = lowerCenterZ + lowerD * 0.5;
  const rVial = 0.042 * S;
  const vialZ = upperFrontZ - 0.052 * S;
  const lidHingeY = upperCenterY + upperH * 0.5 - 0.018 * S;
  const lidHingeZ = plateThick + bodyD * 0.42;
  const rCanister = 0.044 * S;
  const canisterX = bodyW * 0.5 + 0.068 * S;
  const canisterY = upperCenterY - 0.04 * S;
  const canisterZ = plateThick + bodyD * 0.50;
  const rBeacon = 0.046 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, plateThick, plateW, plateH,
    upperH, upperCenterY, lowerH, lowerW, lowerD, lowerCenterY,
    bayBorder, bayRecess, upperCenterZ, upperFrontZ, lowerCenterZ, lowerFrontZ,
    rVial, vialZ, lidHingeY, lidHingeZ, rCanister, canisterX, canisterY, canisterZ,
    rBeacon, smoothVal, hasSideCanisters
  });

  const matBody = makeMat('mat_charger_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_charger_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.82, metalness: 0.04,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matMetal = makeMat('mat_charger_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_charger_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.85
  });
  const matAccent = makeMat('mat_charger_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.46, metalness: 0.05
  });
  const matGlass = makeMat('mat_charger_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, side: THREE.FrontSide, depthWrite: false
  });
  const matCore = makeMat('mat_charger_core', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.10,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_charger_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0C1B22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E5B6B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#D63B48';
    ctx2d.fillRect(36, 48, 28, 84);
    ctx2d.fillRect(8, 76, 84, 28);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.fillText('MED-CHARGE', 118, 72, w - 140);

    ctx2d.fillStyle = '#3BFF8C';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('BIO-GEL 100%', 118, 114, w - 140);

    for (let i = 0; i < 8; i++) {
      ctx2d.fillStyle = i < 7 ? '#00E5FF' : '#1E4652';
      ctx2d.fillRect(118 + i * 44, 134, 34, 24);
    }

    ctx2d.strokeStyle = '#3BFF8C';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(28, 206);
    ctx2d.lineTo(130, 206);
    ctx2d.lineTo(156, 174);
    ctx2d.lineTo(182, 230);
    ctx2d.lineTo(208, 192);
    ctx2d.lineTo(234, 206);
    ctx2d.lineTo(w - 28, 206);
    ctx2d.stroke();
  }, {
    width: 512, height: 256, transparent: false,
    roughness: 0.16, metalness: 0.08,
    emissive: coreHex, emissiveIntensity: nightMode ? 0.85 : 0.22,
    dayEmissive: '#144B56', dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matGaugeDecal = makeCanvasDecal('mat_charger_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#F2F5F7';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2E333B';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();

    ctx2d.strokeStyle = '#28A86B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.74, Math.PI * 0.75, Math.PI * 1.85);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#D63B48';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.74, Math.PI * 1.85, Math.PI * 2.25);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#1E242B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.56, cy - rad * 0.34);
    ctx2d.stroke();

    ctx2d.fillStyle = '#D63B48';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#2E333B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PSI', cx, cy + rad * 0.56, rad * 0.9);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.20, metalness: 0.10 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_charger_body) matByName.mat_charger_body.color.set(p.body);
    if (matByName.mat_charger_trim) matByName.mat_charger_trim.color.set(p.trim);
    if (matByName.mat_charger_metal) matByName.mat_charger_metal.color.set(p.metal);
    if (matByName.mat_charger_dark_metal) matByName.mat_charger_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_charger_accent) matByName.mat_charger_accent.color.set(p.accent);
    if (matByName.mat_charger_glass) matByName.mat_charger_glass.color.set(p.glass);
    if (matByName.mat_charger_core) {
      matByName.mat_charger_core.color.set(cHex);
      setDayEmissive(matByName.mat_charger_core, cHex, 0.28);
      setNightEmissive(matByName.mat_charger_core, cHex, 1.45);
    }
    if (matByName.mat_charger_screen_decal) {
      setDayEmissive(matByName.mat_charger_screen_decal, '#144B56', 0.22);
      setNightEmissive(matByName.mat_charger_screen_decal, cHex, 0.85);
    }
  });

  // Primary: Wall Mounting Backplate & Anchor Hardware
  const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateThick, 0.016 * S, 2, L.smoothVal));
  const backplate = markNamedPart(makeMesh('charger_backplate', backplateGeo, matDarkMetal));
  backplate.position.set(0, 0, L.plateThick * 0.5);
  animGroup.add(backplate);
  backplateGeo.dispose();

  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW * 0.72, 0.044 * S, 0.016 * S, 0.006 * S, 1, 2.8));
  for (const [rIdx, ry] of [[-0.24 * S], [0.24 * S]].map((v, i) => [i + 1, v[0]])) {
    const rib = makeMesh(`charger_rear_rail_${rIdx}`, rearRibGeo, matTrim);
    rib.position.set(0, ry, 0.006 * S);
    animGroup.add(rib);
  }
  rearRibGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.062 * S, 0.022 * S, 0.009 * S, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.022 * S, 6);
  boltGeo.rotateX(Math.PI / 2);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const lug = makeMesh(`charger_lug_${tag}`, lugGeo, matTrim);
      lug.position.set(sx * (L.plateW * 0.5 - 0.036 * S), sy * (L.plateH * 0.5 - 0.036 * S), L.plateThick + 0.004 * S);
      animGroup.add(lug);

      const bolt = makeMesh(`charger_bolt_${tag}`, boltGeo, matMetal);
      bolt.position.set(sx * (L.plateW * 0.5 - 0.036 * S), sy * (L.plateH * 0.5 - 0.036 * S), L.plateThick + 0.014 * S);
      animGroup.add(bolt);
    }
  }
  lugGeo.dispose();
  boltGeo.dispose();

  // Primary: Upper Recessed Med-Core Bay
  const upperBayGeo = makeRecessedPanel(L.bodyW, L.upperH, L.bodyD, L.bayBorder, L.bayRecess, 0.016 * S, { face: '+z' });
  const upperBay = markNamedPart(makeMesh('charger_upper_bay', upperBayGeo, matBody));
  upperBay.position.set(0, L.upperCenterY, L.upperCenterZ);
  animGroup.add(upperBay);
  upperBayGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.upperH * 0.86, L.bodyD * 0.78, 0.010 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const bumper = makeMesh(`charger_side_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matTrim);
    bumper.position.set(sx * (L.bodyW * 0.5 + 0.006 * S), L.upperCenterY, L.upperCenterZ);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  // Primary: Lower Control & Injector Console
  const lowerConsoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lowerW, L.lowerH, L.lowerD, 0.022 * S, 2, L.smoothVal, 0.96));
  const lowerConsole = markNamedPart(makeMesh('charger_lower_console', lowerConsoleGeo, matBody));
  lowerConsole.position.set(0, L.lowerCenterY, L.lowerCenterZ);
  animGroup.add(lowerConsole);
  lowerConsoleGeo.dispose();

  const chinGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lowerW * 0.84, 0.044 * S, L.lowerD * 0.86, 0.012 * S, 1, 2.5));
  const chinGuard = makeMesh('charger_chin_guard', chinGuardGeo, matTrim);
  chinGuard.position.set(0, L.lowerCenterY - L.lowerH * 0.5 - 0.010 * S, L.lowerCenterZ - 0.008 * S);
  animGroup.add(chinGuard);
  chinGuardGeo.dispose();

  // Secondary: Bio-Gel Energy Core (core_pivot) inside Recessed Bay
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.upperCenterY, L.vialZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const bayInnerHalfH = L.upperH * 0.5 - L.bayBorder;
  const liquidHalfH = bayInnerHalfH - 0.032 * S;
  const liquidGeo = makeLatheProfile([
    [0, -liquidHalfH],
    [L.rVial * 0.78, -liquidHalfH],
    [L.rVial * 0.82, -liquidHalfH + 0.012 * S],
    [L.rVial * 0.82, liquidHalfH - 0.012 * S],
    [L.rVial * 0.78, liquidHalfH],
    [0, liquidHalfH]
  ], 18);
  const vialLiquid = markNamedPart(makeMesh('charger_vial_core', liquidGeo, matCore, false));
  corePivot.add(vialLiquid);
  liquidGeo.dispose();

  const glassHalfH = bayInnerHalfH - 0.016 * S;
  const glassGeo = makeLatheProfile([
    [0, -glassHalfH],
    [L.rVial, -glassHalfH],
    [L.rVial * 1.03, -glassHalfH + 0.014 * S],
    [L.rVial * 1.03, glassHalfH - 0.014 * S],
    [L.rVial, glassHalfH],
    [0, glassHalfH]
  ], 18);
  const vialGlass = makeMesh('charger_vial_glass', glassGeo, matGlass, false);
  corePivot.add(vialGlass);
  glassGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rVial * 1.32, 0],
    [L.rVial * 1.32, 0.022 * S],
    [L.rVial * 1.15, 0.036 * S],
    [0, 0.036 * S]
  ], 16));
  const botCap = makeMesh('charger_vial_cap_bot', capGeo, matMetal);
  botCap.position.set(0, -bayInnerHalfH - 0.008 * S, 0);
  corePivot.add(botCap);

  const topCap = makeMesh('charger_vial_cap_top', capGeo, matMetal);
  topCap.rotation.z = Math.PI;
  topCap.position.set(0, bayInnerHalfH + 0.008 * S, 0);
  corePivot.add(topCap);
  capGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `charger_vial_guard_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.rVial * 1.24), -bayInnerHalfH - 0.006 * S, 0.016 * S],
      [sx * (L.rVial * 1.24), bayInnerHalfH + 0.006 * S, 0.016 * S],
      0.008 * S, matDarkMetal, { embed: 0.008 * S, parent: corePivot }
    );
  }

  // Secondary: Telemetry Screen Bezel & Full-Bleed Decal on Lower Console
  const screenW = L.lowerW * 0.72;
  const screenH = 0.14 * S;
  const screenBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(screenW + 0.028 * S, screenH + 0.024 * S, 0.026 * S, 0.009 * S, 1, 2.6));
  const screenBezel = markNamedPart(makeMesh('charger_screen_bezel', screenBezelGeo, matTrim));
  screenBezel.position.set(0, L.lowerCenterY + 0.072 * S, L.lowerFrontZ + 0.006 * S);
  animGroup.add(screenBezel);
  screenBezelGeo.dispose();

  mountSurfaceDecal('charger_telemetry_screen', screenBezel, matScreenDecal, [screenW, screenH], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Secondary: Lower Sculpted Activation Pad & Bio-Gel Injector Nozzle
  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lowerW * 0.42, 0.088 * S, 0.028 * S, 0.010 * S, 1, 2.4));
  const actPad = markNamedPart(makeMesh('charger_activation_pad', padGeo, matAccent));
  actPad.position.set(-L.lowerW * 0.14, L.lowerCenterY - 0.078 * S, L.lowerFrontZ + 0.008 * S);
  animGroup.add(actPad);
  padGeo.dispose();

  const crossVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.052 * S, 0.012 * S, 0.003 * S, 1, 2.5));
  const crossV = makeMesh('charger_pad_cross_v', crossVGeo, matBody);
  crossV.position.set(-L.lowerW * 0.14, L.lowerCenterY - 0.078 * S, L.lowerFrontZ + 0.024 * S);
  animGroup.add(crossV);
  crossVGeo.dispose();

  const crossHGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.016 * S, 0.010 * S, 0.003 * S, 1, 2.5));
  const crossH = makeMesh('charger_pad_cross_h', crossHGeo, matBody);
  crossH.position.set(-L.lowerW * 0.14, L.lowerCenterY - 0.078 * S, L.lowerFrontZ + 0.023 * S);
  animGroup.add(crossH);
  crossHGeo.dispose();

  const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.036 * S, 0.020 * S],
    [0.024 * S, 0.038 * S],
    [0.028 * S, 0.052 * S],
    [0.016 * S, 0.068 * S],
    [0, 0.068 * S]
  ], 14));
  nozzleGeo.rotateX(Math.PI / 2);
  const nozzle = markNamedPart(makeMesh('charger_injector_nozzle', nozzleGeo, matMetal));
  nozzle.position.set(L.lowerW * 0.24, L.lowerCenterY - 0.078 * S, L.lowerFrontZ - 0.006 * S);
  animGroup.add(nozzle);
  nozzleGeo.dispose();

  const nozzleRing = makeMesh('charger_nozzle_glow', new THREE.TorusGeometry(0.018 * S, 0.005 * S, 8, 16), matCore, false);
  nozzleRing.position.set(L.lowerW * 0.24, L.lowerCenterY - 0.078 * S, L.lowerFrontZ + 0.056 * S);
  animGroup.add(nozzleRing);

  // Secondary: Top Emergency Status Beacon & Conduit Junction (top_down & back_34 detail)
  const beaconPlinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBeacon * 1.42, 0],
    [L.rBeacon * 1.28, 0.028 * S],
    [L.rBeacon * 1.05, 0.036 * S],
    [0, 0.036 * S]
  ], 16));
  const beaconBaseY = L.upperCenterY + L.upperH * 0.5 - 0.008 * S;
  const beaconPlinth = markNamedPart(makeMesh('charger_beacon_plinth', beaconPlinthGeo, matDarkMetal));
  beaconPlinth.position.set(0, beaconBaseY, L.upperCenterZ + 0.010 * S);
  animGroup.add(beaconPlinth);
  beaconPlinthGeo.dispose();

  const beaconCoreGeo = makeLatheProfile([
    [0, 0],
    [L.rBeacon * 0.74, 0],
    [L.rBeacon * 0.72, 0.042 * S],
    [L.rBeacon * 0.48, 0.068 * S],
    [0, 0.076 * S]
  ], 14);
  const beaconCore = makeMesh('charger_beacon_core', beaconCoreGeo, matCore, false);
  beaconCore.position.set(0, beaconBaseY + 0.030 * S, L.upperCenterZ + 0.010 * S);
  animGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, 0],
    [L.rBeacon, 0],
    [L.rBeacon * 0.96, 0.048 * S],
    [L.rBeacon * 0.66, 0.082 * S],
    [0, 0.094 * S]
  ], 16);
  const beaconDome = makeMesh('charger_beacon_dome', beaconDomeGeo, matGlass, false);
  beaconDome.position.set(0, beaconBaseY + 0.028 * S, L.upperCenterZ + 0.010 * S);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  const cageArcGeo = makeTaperedTube([
    [-L.rBeacon * 1.18, 0, 0],
    [-L.rBeacon * 1.08, 0.068 * S, 0],
    [0, 0.106 * S, 0],
    [L.rBeacon * 1.08, 0.068 * S, 0],
    [L.rBeacon * 1.18, 0, 0]
  ], 0.007 * S, 12, 6);
  for (const [cIdx, rotY] of [[1, 0], [2, Math.PI / 2]]) {
    const cage = makeMesh(`charger_beacon_cage_${cIdx}`, cageArcGeo, matMetal);
    cage.position.set(0, beaconBaseY + 0.024 * S, L.upperCenterZ + 0.010 * S);
    cage.rotation.y = rotY;
    animGroup.add(cage);
  }
  cageArcGeo.dispose();

  const conduitGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.028 * S, 0.065 * S],
    [0.036 * S, 0.072 * S],
    [0.036 * S, 0.092 * S],
    [0, 0.092 * S]
  ], 12));
  for (const sx of [-1, 1]) {
    const conduit = makeMesh(`charger_top_conduit_${sx > 0 ? 'l' : 'r'}`, conduitGeo, matMetal);
    conduit.position.set(sx * (L.bodyW * 0.30), beaconBaseY, L.plateThick + 0.048 * S);
    animGroup.add(conduit);
  }
  conduitGeo.dispose();

  // Hinged Armored Visor Cover (lid_pivot -> lid_open_offset, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const visorLocalZ = (L.upperFrontZ + 0.016 * S) - L.lidHingeZ;
  const visorLocalY = L.upperCenterY - L.lidHingeY;
  const visorW = L.bodyW * 0.78;
  const visorH = L.upperH * 0.76;

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.032 * S, 0.034 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const armX = sx * (visorW * 0.5 - 0.018 * S);
    const knuckle = makeMesh(`visor_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matMetal);
    knuckle.position.set(armX, 0, 0);
    lidOffset.add(knuckle);

    const armGeo = makeTaperedTube([
      [armX, 0, 0],
      [armX, 0.014 * S, visorLocalZ * 0.55],
      [armX, -0.020 * S, visorLocalZ]
    ], 0.011 * S, 10, 8, { profile: 'strap', aspect: 1.4 });
    const armMesh = makeMesh(`visor_hinge_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matDarkMetal);
    lidOffset.add(armMesh);
    armGeo.dispose();
  }
  knuckleGeo.dispose();

  const visorFrameBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(visorW, 0.028 * S, 0.022 * S, 0.007 * S, 1, 2.5));
  const visorTopBar = makeMesh('visor_frame_top', visorFrameBarGeo, matTrim);
  visorTopBar.position.set(0, visorLocalY + visorH * 0.5 - 0.012 * S, visorLocalZ);
  lidOffset.add(visorTopBar);

  const visorBotBar = makeMesh('visor_frame_bot', visorFrameBarGeo, matTrim);
  visorBotBar.position.set(0, visorLocalY - visorH * 0.5 + 0.012 * S, visorLocalZ);
  lidOffset.add(visorBotBar);
  visorFrameBarGeo.dispose();

  const visorSideBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, visorH - 0.028 * S, 0.020 * S, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const sBar = makeMesh(`visor_frame_side_${sx > 0 ? 'l' : 'r'}`, visorSideBarGeo, matMetal);
    sBar.position.set(sx * (visorW * 0.5 - 0.013 * S), visorLocalY, visorLocalZ);
    lidOffset.add(sBar);
  }
  visorSideBarGeo.dispose();

  const visorShieldGeo = makeCurvedPatch(visorW - 0.036 * S, visorH - 0.036 * S, 0.009 * S, 0.018 * S, 0.0, { segX: 10, segY: 6 });
  const visorShield = markNamedPart(makeMesh('charger_visor_shield', visorShieldGeo, matGlass, false));
  visorShield.position.set(0, visorLocalY, visorLocalZ + 0.004 * S);
  lidOffset.add(visorShield);
  visorShieldGeo.dispose();

  const visorHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(visorW * 0.36, 0.022 * S, 0.026 * S, 0.007 * S, 1, 2.4));
  const visorHandle = makeMesh('visor_grip_handle', visorHandleGeo, matAccent);
  visorHandle.position.set(0, visorLocalY - visorH * 0.5 + 0.012 * S, visorLocalZ + 0.018 * S);
  lidOffset.add(visorHandle);
  visorHandleGeo.dispose();

  // Secondary Hinged Manual Activation Lever (lever_pivot -> lever_offset)
  const leverPivot = markNamedPart(mountPivotAtLocal(
    'lever_pivot',
    animGroup,
    [-(L.lowerW * 0.5 + 0.010 * S), L.lowerCenterY + 0.032 * S, L.lowerCenterZ + 0.024 * S],
    {
      role: 'activation_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-40, 50] },
      defaultOpenRatio: openAmount
    }
  ));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [openAmount * 0.65, 0, 0] });

  const leverHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S],
    [0.030 * S, -0.022 * S],
    [0.030 * S, 0.016 * S],
    [0.022 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 14));
  leverHubGeo.rotateZ(Math.PI / 2);
  const leverHub = makeMesh('lever_hub', leverHubGeo, matDarkMetal);
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  const leverArmGeo = makeTaperedTube([
    [-0.014 * S, 0, 0],
    [-0.044 * S, -0.028 * S, 0.048 * S],
    [-0.044 * S, -0.095 * S, 0.072 * S]
  ], 0.011 * S, 10, 8);
  const leverArm = makeMesh('lever_arm', leverArmGeo, matMetal);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.074 * S, 0.034 * S, 0.012 * S, 1, 2.3));
  const leverGrip = markNamedPart(makeMesh('lever_grip', leverGripGeo, matAccent));
  leverGrip.position.set(-0.044 * S, -0.105 * S, 0.076 * S);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // Structure Knob: Twin Reserve Bio-Gel Side Canisters, Gauges & Hoses
  if (L.hasSideCanisters) {
    const tankH = 0.28 * S;
    const tankGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -tankH * 0.5],
      [L.rCanister * 0.84, -tankH * 0.5],
      [L.rCanister, -tankH * 0.40],
      [L.rCanister, tankH * 0.40],
      [L.rCanister * 0.84, tankH * 0.5],
      [0, tankH * 0.5]
    ], 16));
    const sightBandGeo = makeLatheProfile([
      [0, -0.048 * S],
      [L.rCanister * 1.04, -0.048 * S],
      [L.rCanister * 1.04, 0.048 * S],
      [0, 0.048 * S]
    ], 16);
    const gaugeBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.030 * S, 0],
      [0.030 * S, 0.022 * S],
      [0.026 * S, 0.026 * S],
      [0, 0.026 * S]
    ], 16));

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const cx = sx * L.canisterX;

      const tank = markNamedPart(makeMesh(`charger_canister_${sideTag}`, tankGeo, matMetal));
      tank.position.set(cx, L.canisterY, L.canisterZ);
      animGroup.add(tank);

      const sightBand = makeMesh(`charger_canister_core_${sideTag}`, sightBandGeo, matCore, false);
      sightBand.position.set(cx, L.canisterY, L.canisterZ);
      animGroup.add(sightBand);

      const gaugeBody = makeMesh(`charger_canister_gauge_${sideTag}`, gaugeBodyGeo, matDarkMetal);
      gaugeBody.position.set(cx, L.canisterY + tankH * 0.5 - 0.006 * S, L.canisterZ);
      animGroup.add(gaugeBody);

      mountSurfaceDecal(`charger_gauge_face_${sideTag}`, gaugeBody, matGaugeDecal, [0.046 * S, 0.046 * S], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.003 * S,
        parent: animGroup
      });

      for (const [bIdx, by] of [[1, L.canisterY + 0.075 * S], [2, L.canisterY - 0.075 * S]]) {
        makeStrutBetween(
          `charger_canister_bracket_${sideTag}_${bIdx}`,
          [sx * (L.bodyW * 0.5 - 0.012 * S), by, L.canisterZ],
          [cx, by, L.canisterZ],
          0.013 * S, matTrim, { embed: 0.010 * S, parent: animGroup }
        );
      }

      const hoseGeo = makeTaperedTube([
        [cx, L.canisterY - tankH * 0.46, L.canisterZ],
        [cx + sx * 0.012 * S, L.canisterY - tankH * 0.68, L.canisterZ + 0.014 * S],
        [sx * (L.lowerW * 0.5 + 0.022 * S), L.lowerCenterY + 0.02 * S, L.lowerCenterZ + 0.010 * S],
        [sx * (L.lowerW * 0.5 - 0.016 * S), L.lowerCenterY + 0.02 * S, L.lowerCenterZ + 0.010 * S]
      ], 0.013 * S, 14, 8);
      const hose = makeMesh(`charger_canister_hose_${sideTag}`, hoseGeo, matTrim);
      animGroup.add(hose);
      hoseGeo.dispose();
    }
    tankGeo.dispose();
    sightBandGeo.dispose();
    gaugeBodyGeo.dispose();
  }

  // Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.upperCenterY, L.vialZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, beaconBaseY + 0.11 * S, L.upperCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.lowerW * 0.24, L.lowerCenterY - 0.078 * S, L.lowerFrontZ + 0.068 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_charger_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_charger_visor',
    type: 'box',
    parentNode: lidOffset,
    layer: 'mechanism'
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