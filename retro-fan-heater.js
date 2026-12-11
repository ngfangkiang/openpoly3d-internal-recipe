// Asset: retro_fan_heater | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Portable oscillating retro ceramic fan heater with spinning 5-blade rotor, glowing heating coils, and tactile top dials.

export const meta = {
  id: 'retro_fan_heater',
  name: 'Retro Ceramic Fan Heater',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_tabletop', 'rotating_rotor', 'oscillating_head', 'customizable_colorway'],
  sceneTags: ['retro', 'appliance', 'heater', 'fan', 'interior', 'tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of heater housing for small resting props or thermal status VFX',
    port_a: 'Rear power cord inlet for cable or conduit attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cream_retro',
      options: ['cream_retro', 'mint_studio', 'charcoal_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.32,
      max: 0.46,
      step: 0.02
    },
    hasCarryHandle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    grilleStyle: {
      type: 'select',
      group: 'structure',
      default: 'radial_wire',
      options: ['radial_wire', 'slatted_louver']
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
      label: 'Cream Retro Heater',
      values: { colorway: 'cream_retro', accentColor: '', bodyWidth: 0.38, hasCarryHandle: true, grilleStyle: 'radial_wire', nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Desk Heater',
      values: { colorway: 'mint_studio', accentColor: '', bodyWidth: 0.32, hasCarryHandle: false, grilleStyle: 'slatted_louver', nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Studio Blower',
      values: { colorway: 'charcoal_pro', accentColor: '', bodyWidth: 0.46, hasCarryHandle: true, grilleStyle: 'radial_wire', nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Glowing Heater',
      values: { colorway: 'charcoal_pro', accentColor: '#FF5A1F', bodyWidth: 0.40, hasCarryHandle: true, grilleStyle: 'slatted_louver', nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Minimalist Mint',
      values: { colorway: 'mint_studio', accentColor: '#FF9E2C', bodyWidth: 0.44, hasCarryHandle: false, grilleStyle: 'radial_wire', nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_desk_fan',
    'vintage_thermostat_wall',
    'portable_air_purifier',
    'retro_power_strip'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cream_retro', 'mint_studio', 'charcoal_pro'], 'cream_retro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.32, 0.46, 0.38);
  const hasCarryHandle = options.hasCarryHandle !== undefined ? Boolean(options.hasCarryHandle) : true;
  const grilleStyle = pick(options.grilleStyle, ['radial_wire', 'slatted_louver'], 'radial_wire');
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasCarryHandle, grilleStyle, nightMode, scale: scaleVal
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
    cream_retro:  { body: '#F2E7D3', trim: '#D4A24C', dark: '#3A414A', rubber: '#2B3038', blade: '#C95B3C', coil: '#FF6B2B', led: '#FF5A1F' },
    mint_studio:  { body: '#9ED2C6', trim: '#C6D1DC', dark: '#3E4A52', rubber: '#2D343B', blade: '#4E6E78', coil: '#FF7B29', led: '#00E5FF' },
    charcoal_pro: { body: '#454C56', trim: '#B8C4D0', dark: '#292E36', rubber: '#1F2329', blade: '#D48A3B', coil: '#FF5A1F', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.cream_retro;
  const coilHex = resolveHex(accentColor, pal.coil);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const bodyH = 0.40 * S;
  const bodyD = 0.24 * S;
  const footH = 0.024 * S;
  const plinthH = 0.036 * S;
  const plinthW = bodyW * 0.86;
  const plinthD = bodyD * 0.94;
  const plinthTopY = footH - 0.006 * S + plinthH;
  const swivelCollarH = 0.020 * S;
  const swivelY = plinthTopY + swivelCollarH - 0.006 * S;
  const bodyTopY = bodyH - 0.008 * S;
  const bodyFrontZ = bodyD * 0.5;
  const bodyBackZ = -bodyD * 0.5;
  const bayW = bodyW * 0.78;
  const bayH = bodyH * 0.72;
  const bayD = 0.064 * S;
  const bayRecess = 0.048 * S;
  const bayCenterZ = bodyFrontZ + 0.024 * S;
  const bayBackZ = bayCenterZ + bayD * 0.5 - bayRecess;
  const bayFrontZ = bayCenterZ + bayD * 0.5;
  const fanLocalY = bodyH * 0.49 - 0.008 * S;
  const fanLocalZ = bayBackZ + 0.030 * S;
  const rFan = Math.min(bayW, bayH) * 0.38;
  const rHub = rFan * 0.25;
  const rGrille = Math.min(bayW, bayH) * 0.42;
  const rDial = 0.024 * S;
  const grilleZ = bayFrontZ + 0.006 * S;
  const deckY = bodyTopY + 0.012 * S;
  const deckZ = bodyD * 0.14;
  const handleZ = -bodyD * 0.18;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, plinthH, plinthW, plinthD, plinthTopY,
    swivelCollarH, swivelY, bodyTopY, bodyFrontZ, bodyBackZ,
    bayW, bayH, bayD, bayRecess, bayCenterZ, bayBackZ, bayFrontZ,
    fanLocalY, fanLocalZ, rFan, rHub, rGrille, rDial, grilleZ, deckY, deckZ, handleZ,
    hasCarryHandle, grilleStyle
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matBody = makeMat('mat_heater_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.06, aoMode: 'warm', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_heater_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matDark = makeMat('mat_heater_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_heater_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matBlade = makeMat('mat_heater_blade', 'cloth_accent', {
    color: pal.blade, roughness: 0.38, metalness: 0.22
  });
  const matCoil = makeMat('mat_heater_coil', 'emissive_core', {
    color: coilHex, roughness: 0.14, metalness: 0.20,
    emissive: coilHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: coilHex, dayEmissiveIntensity: 0.22,
    nightEmissive: coilHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_heater_led', 'emissive_core', {
    color: ledHex, roughness: 0.10, metalness: 0.14,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.30,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cream_retro;
    const cHex = rHex(applied.accentColor, p.coil);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_heater_body) matByName.mat_heater_body.color.set(p.body);
    if (matByName.mat_heater_trim) matByName.mat_heater_trim.color.set(p.trim);
    if (matByName.mat_heater_dark) matByName.mat_heater_dark.color.set(p.dark);
    if (matByName.mat_heater_rubber) matByName.mat_heater_rubber.color.set(p.rubber);
    if (matByName.mat_heater_blade) matByName.mat_heater_blade.color.set(p.blade);
    if (matByName.mat_heater_coil) {
      matByName.mat_heater_coil.color.set(cHex);
      setDayEmissive(matByName.mat_heater_coil, cHex, 0.22);
      setNightEmissive(matByName.mat_heater_coil, cHex, 1.55);
    }
    if (matByName.mat_heater_led) {
      matByName.mat_heater_led.color.set(lHex);
      setDayEmissive(matByName.mat_heater_led, lHex, 0.30);
      setNightEmissive(matByName.mat_heater_led, lHex, 1.65);
    }
  });

  // 1. Base Plinth & Anti-Slip Rubber Feet (Static on animGroup)
  const footGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.028 * S, 0.006 * S], [0.024 * S, L.footH], [0, L.footH]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`heater_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.plinthW * 0.38), 0, sz * (L.plinthD * 0.36));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014 * S, 2, smooth, 0.94));
  const plinthMesh = markNamedPart(makeMesh('heater_plinth_base', plinthGeo, matDark));
  plinthMesh.position.set(0, L.footH - 0.006 * S + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [0.088 * S, 0], [0.090 * S, 0.006 * S], [0.078 * S, L.swivelCollarH], [0, L.swivelCollarH]
  ], 20);
  const collarMesh = markNamedPart(makeMesh('heater_swivel_collar', collarGeo, matTrim));
  collarMesh.position.set(0, L.plinthTopY - 0.006 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 2. Oscillating Head Pivot (turret_yaw_pivot)
  const yawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.swivelY, 0], {
    role: 'oscillate_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-45, 45] }
  }));

  // Primary Housing Shell
  const bodyGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.028 * S, 2, smooth, 0.96);
  const bodyMesh = markNamedPart(makeMesh('heater_body_shell', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyH * 0.5 - 0.008 * S, 0);
  yawPivot.add(bodyMesh);
  bodyGeo.dispose();

  // Side Bumper Trim Ribs
  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.bodyH * 0.62, L.bodyD * 0.56, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`heater_side_rib_${sx > 0 ? 'l' : 'r'}`, sideRibGeo, matTrim);
    rib.position.set(sx * (L.bodyW * 0.5 + 0.002 * S), L.fanLocalY, 0);
    yawPivot.add(rib);
  }
  sideRibGeo.dispose();

  // Asymmetric Right-Side Cord Cleat
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.068 * S, 0.036 * S, 0.006 * S, 1, 2.6));
  const cleatMesh = markNamedPart(makeMesh('heater_cord_cleat_r', cleatGeo, matRubber));
  cleatMesh.position.set(-L.bodyW * 0.5 - 0.006 * S, L.bodyH * 0.28, -L.bodyD * 0.14);
  yawPivot.add(cleatMesh);
  cleatGeo.dispose();

  // 3. Front Recessed Blower Bay, Reflector & Glowing Heating Coils
  const frontBayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.024 * S, L.bayRecess, 0.010 * S, { upAxis: '+z' });
  const frontBayMesh = markNamedPart(makeMesh('heater_front_bay', frontBayGeo, matDark));
  frontBayMesh.position.set(0, L.fanLocalY, L.bayCenterZ);
  yawPivot.add(frontBayMesh);
  frontBayGeo.dispose();

  const reflectorGeo = makeLatheProfile([
    [0, 0], [L.rGrille * 0.88, 0.008 * S], [L.rGrille * 0.92, 0.014 * S], [L.rGrille * 0.86, 0.016 * S], [0, 0.006 * S]
  ], 24);
  const reflectorMesh = markNamedPart(makeMesh('heater_reflector_dish', reflectorGeo, matTrim));
  reflectorMesh.rotation.x = Math.PI * 0.5;
  reflectorMesh.position.set(0, L.fanLocalY, L.bayBackZ + 0.003 * S);
  yawPivot.add(reflectorMesh);
  reflectorGeo.dispose();

  const rCoilOuter = L.rFan * 0.82;
  const rCoilInner = L.rFan * 0.50;
  const coilOuterMesh = markNamedPart(makeMesh('heater_coil_outer', new THREE.TorusGeometry(rCoilOuter, 0.0055 * S, 8, 28), matCoil, false));
  coilOuterMesh.position.set(0, L.fanLocalY, L.bayBackZ + 0.014 * S);
  yawPivot.add(coilOuterMesh);

  const coilInnerMesh = makeMesh('heater_coil_inner', new THREE.TorusGeometry(rCoilInner, 0.0050 * S, 8, 24), matCoil, false);
  coilInnerMesh.position.set(0, L.fanLocalY, L.bayBackZ + 0.014 * S);
  yawPivot.add(coilInnerMesh);

  for (const ang of [0, Math.PI * 0.5]) {
    const cx = Math.cos(ang) * rCoilOuter * 0.96;
    const cy = Math.sin(ang) * rCoilOuter * 0.96;
    makeStrutBetween(`heater_coil_bridge_${ang === 0 ? 'h' : 'v'}`,
      [-cx, L.fanLocalY - cy, L.bayBackZ + 0.011 * S],
      [cx, L.fanLocalY + cy, L.bayBackZ + 0.011 * S],
      0.004 * S, matDark, { embed: 0.006 * S, radialSeg: 6, parent: yawPivot }
    );
  }

  // 4. Spinning 5-Blade Fan Impeller (rotor_pivot)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', yawPivot, [0, L.fanLocalY, L.fanLocalZ], {
    role: 'fan_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 420, spinAxis: 'z' }
  }));

  const hubGeo = makeLatheProfile([
    [0, -0.010 * S], [L.rHub, -0.010 * S], [L.rHub * 0.96, 0.006 * S], [L.rHub * 0.58, 0.014 * S], [0, 0.016 * S]
  ], 16);
  const hubMesh = markNamedPart(makeMesh('rotor_hub', hubGeo, matDark));
  hubMesh.rotation.x = Math.PI * 0.5;
  rotorPivot.add(hubMesh);
  hubGeo.dispose();

  const bladeLen = L.rFan - L.rHub * 0.55;
  const bladeGeo = makeRoundedBox(L.rFan * 0.34, bladeLen, 0.005 * S, 0.002 * S, 1, 2.2, 1.18);
  for (let i = 0; i < 5; i++) {
    const theta = (i / 5) * Math.PI * 2;
    const bladeHolder = new THREE.Group();
    bladeHolder.name = `rotor_blade_arm_${i + 1}`;
    bladeHolder.rotation.z = theta;
    const bladeMesh = makeMesh(`rotor_blade_${i + 1}`, bladeGeo, matBlade);
    bladeMesh.position.set(0, L.rHub * 0.65 + bladeLen * 0.46, 0);
    bladeMesh.rotation.y = 0.36;
    bladeHolder.add(bladeMesh);
    rotorPivot.add(bladeHolder);
  }
  bladeGeo.dispose();

  // 5. Front Protective Grille (Structure Knob: radial_wire vs slatted_louver)
  const bezelGeo = new THREE.TorusGeometry(L.rGrille, 0.010 * S, 10, 32);
  const bezelMesh = markNamedPart(makeMesh('heater_grille_bezel', bezelGeo, matTrim));
  bezelMesh.position.set(0, L.fanLocalY, L.grilleZ);
  yawPivot.add(bezelMesh);
  bezelGeo.dispose();

  if (grilleStyle === 'radial_wire') {
    for (const [idx, frac] of [[1, 0.72], [2, 0.44]]) {
      const ring = makeMesh(`heater_grille_ring_${idx}`, new THREE.TorusGeometry(L.rGrille * frac, 0.0042 * S, 8, 28), matTrim);
      ring.position.set(0, L.fanLocalY, L.grilleZ + 0.003 * S);
      yawPivot.add(ring);
    }
    for (let s = 0; s < 4; s++) {
      const a = (s / 4) * Math.PI;
      const dx = Math.cos(a) * L.rGrille * 0.98;
      const dy = Math.sin(a) * L.rGrille * 0.98;
      makeStrutBetween(`heater_grille_spoke_${s + 1}`,
        [-dx, L.fanLocalY - dy, L.grilleZ + 0.001 * S],
        [dx, L.fanLocalY + dy, L.grilleZ + 0.001 * S],
        0.0038 * S, matTrim, { embed: 0.006 * S, radialSeg: 6, parent: yawPivot }
      );
    }
  } else {
    const slatCount = 6;
    for (let k = 0; k < slatCount; k++) {
      const u = (k / (slatCount - 1)) * 2 - 1;
      const yOff = u * L.rGrille * 0.76;
      const halfChord = Math.sqrt(Math.max(0.0001, L.rGrille * L.rGrille - yOff * yOff)) * 0.96;
      const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(halfChord * 2, 0.007 * S, 0.014 * S, 0.002 * S, 1, 2.4));
      const slat = makeMesh(`heater_grille_slat_${k + 1}`, slatGeo, matTrim);
      slat.position.set(0, L.fanLocalY + yOff, L.grilleZ + 0.002 * S);
      slat.rotation.x = -0.22;
      yawPivot.add(slat);
      slatGeo.dispose();
    }
  }

  // Center Brand Badge Cap + Circular Decal
  const rBadge = 0.032 * S;
  const badgeGeo = makeLatheProfile([
    [0, 0], [rBadge, 0], [rBadge, 0.008 * S], [rBadge * 0.88, 0.012 * S], [0, 0.012 * S]
  ], 18);
  const badgeMesh = markNamedPart(makeMesh('heater_center_badge', badgeGeo, matTrim));
  badgeMesh.rotation.x = Math.PI * 0.5;
  badgeMesh.position.set(0, L.fanLocalY, L.grilleZ + 0.002 * S);
  yawPivot.add(badgeMesh);
  badgeGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_heater_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2E7D3';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('THERM', w * 0.5, h * 0.44, w * 0.68);
    ctx2d.fillStyle = '#FF6B2B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('2000W', w * 0.5, h * 0.68, w * 0.56);
  }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.25 });
  mountSurfaceDecal('heater_badge_decal', badgeMesh, matBadgeDecal, [rBadge * 1.66, rBadge * 1.66], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: yawPivot
  });

  // 6. Top Control Deck, Rotary Dials & Pilot LED
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.70, 0.016 * S, L.bodyD * 0.42, 0.005 * S, 2, 2.5));
  const deckMesh = markNamedPart(makeMesh('heater_control_deck', deckGeo, matDark));
  deckMesh.position.set(0, L.bodyTopY + 0.004 * S, L.deckZ);
  yawPivot.add(deckMesh);
  deckGeo.dispose();

  const dialGeo = makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial * 0.98, 0.018 * S], [L.rDial * 0.86, 0.024 * S], [0, 0.024 * S]
  ], 18);
  const pointerGeo = makeRoundedBox(0.005 * S, 0.006 * S, L.rDial * 0.72, 0.0015 * S, 1, 2.4);

  const matDialDecal = makeCanvasDecal('mat_heater_dial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A414A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2E7D3';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF6B2B';
    ctx2d.fillRect(w * 0.46, h * 0.14, w * 0.08, h * 0.30);
  }, { size: 128, clipCircle: true, roughness: 0.32, metalness: 0.20 });

  for (const [dName, dx, rotY] of [['dial_thermostat', -L.bodyW * 0.19, -0.45], ['dial_mode', L.bodyW * 0.19, 0.52]]) {
    const dial = markNamedPart(makeMesh(dName, dialGeo, matTrim));
    dial.position.set(dx, L.deckY - 0.002 * S, L.deckZ);
    dial.rotation.y = rotY;
    yawPivot.add(dial);

    const ptr = makeMesh(`${dName}_ptr`, pointerGeo, matDark);
    ptr.position.set(dx, L.deckY + 0.023 * S, L.deckZ);
    ptr.rotation.y = rotY;
    yawPivot.add(ptr);

    mountSurfaceDecal(`${dName}_cap_decal`, dial, matDialDecal, [L.rDial * 1.56, L.rDial * 1.56], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: yawPivot
    });
  }
  dialGeo.dispose();
  pointerGeo.dispose();

  const ledCollar = makeMesh('heater_led_collar', new THREE.TorusGeometry(0.011 * S, 0.003 * S, 8, 16), matTrim);
  ledCollar.rotation.x = Math.PI * 0.5;
  ledCollar.position.set(0, L.deckY + 0.002 * S, L.deckZ + 0.012 * S);
  yawPivot.add(ledCollar);

  const ledDome = markNamedPart(makeMesh('heater_power_led', new THREE.SphereGeometry(0.009 * S, 10, 8), matLed, false));
  ledDome.position.set(0, L.deckY + 0.005 * S, L.deckZ + 0.012 * S);
  yawPivot.add(ledDome);

  // 7. Optional Top Arch Carry Handle (Structure Knob)
  if (hasCarryHandle) {
    const hHalfW = L.bodyW * 0.34;
    const hLift = 0.072 * S;
    const handlePts = [
      [-hHalfW, L.bodyTopY - 0.004 * S, L.handleZ],
      [-hHalfW, L.bodyTopY + hLift * 0.72, L.handleZ],
      [-hHalfW * 0.65, L.bodyTopY + hLift, L.handleZ],
      [0, L.bodyTopY + hLift * 1.04, L.handleZ],
      [hHalfW * 0.65, L.bodyTopY + hLift, L.handleZ],
      [hHalfW, L.bodyTopY + hLift * 0.72, L.handleZ],
      [hHalfW, L.bodyTopY - 0.004 * S, L.handleZ]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.011 * S, 20, 10, { profile: 'round' });
    const handleMesh = markNamedPart(makeMesh('heater_carry_handle', handleGeo, matTrim));
    yawPivot.add(handleMesh);
    handleGeo.dispose();

    const brkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.038 * S, 0.005 * S, 1, 2.6));
    const rivetGeo = new THREE.SphereGeometry(0.005 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const brk = makeMesh(`heater_handle_bracket_${sx > 0 ? 'l' : 'r'}`, brkGeo, matDark);
      brk.position.set(sx * hHalfW, L.bodyTopY + 0.005 * S, L.handleZ);
      yawPivot.add(brk);
      for (const sz of [-1, 1]) {
        const riv = makeMesh(`heater_handle_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
        riv.position.set(sx * hHalfW, L.bodyTopY + 0.014 * S, L.handleZ + sz * 0.011 * S);
        yawPivot.add(riv);
      }
    }
    brkGeo.dispose();
    rivetGeo.dispose();
  }

  // 8. Rear Intake Louvers, Spec Plate Decal & Power Cord Strain Relief (Back-3/4 Polish)
  const rearBayW = L.bodyW * 0.68;
  const rearBayH = L.bodyH * 0.50;
  const rearBayGeo = makeRecessedPanel(rearBayW, rearBayH, 0.036 * S, 0.018 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' });
  const rearBayMesh = markNamedPart(makeMesh('heater_rear_intake_bay', rearBayGeo, matDark));
  rearBayMesh.position.set(0, L.bodyH * 0.56 - 0.008 * S, L.bodyBackZ - 0.012 * S);
  yawPivot.add(rearBayMesh);
  rearBayGeo.dispose();

  const rearSlatGeo = makeRoundedBox(rearBayW - 0.044 * S, 0.008 * S, 0.012 * S, 0.002 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const sy = L.bodyH * 0.56 - 0.008 * S + (i - 1.5) * (rearBayH * 0.19);
    const rSlat = makeMesh(`heater_rear_slat_${i + 1}`, rearSlatGeo, matTrim);
    rSlat.position.set(0, sy, L.bodyBackZ - 0.020 * S);
    rSlat.rotation.x = 0.25;
    yawPivot.add(rSlat);
  }
  rearSlatGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_heater_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MODEL FH-2000R', w * 0.5, 42, w - 28);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = '18px sans-serif';
    ctx2d.fillText('220-240V ~ 50Hz  2000W', w * 0.5, 76, w - 28);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = '15px sans-serif';
    ctx2d.fillText('DO NOT COVER INTAKE', w * 0.5, 104, w - 28);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.15 });
  mountSurfaceDecal('heater_rear_spec_plate', bodyMesh, matSpecDecal, [L.bodyW * 0.44, 0.064 * S], {
    face: '-z',
    offsetUV: [0, -L.bodyH * 0.28],
    surfaceOffset: 0.0045 * S,
    parent: yawPivot
  });

  const bootGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.014 * S, 0.018 * S], [0.009 * S, 0.036 * S], [0, 0.036 * S]
  ], 12);
  const bootMesh = markNamedPart(makeMesh('heater_cord_boot', bootGeo, matRubber));
  bootMesh.rotation.x = -Math.PI * 0.5;
  bootMesh.position.set(L.plinthW * 0.22, L.footH + L.plinthH * 0.40, -L.plinthD * 0.48);
  animGroup.add(bootMesh);
  bootGeo.dispose();

  const cordPts = [
    [L.plinthW * 0.22, L.footH + L.plinthH * 0.40, -L.plinthD * 0.48 - 0.030 * S],
    [L.plinthW * 0.24, L.footH + 0.008 * S, -L.plinthD * 0.58],
    [L.plinthW * 0.12, 0.009 * S, -L.plinthD * 0.64],
    [-L.plinthW * 0.04, 0.009 * S, -L.plinthD * 0.60]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.0075 * S, 16, 8, { profile: 'round' });
  const cordMesh = makeMesh('heater_power_cord_stub', cordGeo, matRubber);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 9. Sockets & Analytical Colliders
  addSocket('top_stack', yawPivot, [0, L.bodyTopY + 0.014 * S, L.deckZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('port_a', animGroup, [L.plinthW * 0.22, L.footH + L.plinthH * 0.40, -L.plinthD * 0.52], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_heater_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(yawPivot, {
    name: 'col_heater_head',
    type: 'box',
    parentNode: yawPivot,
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