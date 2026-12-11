// Asset: mech_cockpit_hatch | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Armored hinged mech cockpit hatch with hollow bay, pilot console, telescoping hydraulics, and day/night beacons.

export const meta = {
  id: 'mech_cockpit_hatch',
  name: 'Mech Cockpit Hatch',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_trigger', 'customizable_colorway'],
  sceneTags: ['mech', 'cockpit', 'hatch', 'scifi', 'industrial', 'hangar', 'trigger', 'armor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed cockpit bay for pilot seat insert, diagnostic core, or loot pickup',
    top_stack: 'Top center of closed armored hatch canopy for beacon, sensor pod, or small prop',
    slot_1: 'Left external maintenance rail mount for status beacon or tool pack'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vanguard_steel',
      options: ['vanguard_steel', 'hazard_industrial', 'stealth_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hatchWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.24,
      min: 0.96,
      max: 1.56,
      step: 0.06
    },
    hasExternalHydraulics: {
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
      label: 'Vanguard Armored Hatch',
      values: { colorway: 'vanguard_steel', accentColor: '', hatchWidth: 1.24, hasExternalHydraulics: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Recon Hatch',
      values: { colorway: 'stealth_obsidian', accentColor: '', hatchWidth: 0.96, hasExternalHydraulics: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Titan Bay Hatch',
      values: { colorway: 'hazard_industrial', accentColor: '', hatchWidth: 1.56, hasExternalHydraulics: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Standby Cockpit',
      values: { colorway: 'stealth_obsidian', accentColor: '#00E5FF', hatchWidth: 1.30, hasExternalHydraulics: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Field Stripped Hatch',
      values: { colorway: 'hazard_industrial', accentColor: '#FF9E2C', hatchWidth: 1.44, hasExternalHydraulics: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'mech_power_cell_crate',
    'hangar_diagnostic_console',
    'hydraulic_service_jack',
    'armored_warning_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeTaperedTube, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    buildTelescopingPiston, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vanguard_steel', 'hazard_industrial', 'stealth_obsidian'], 'vanguard_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hatchWidth = clamp(options.hatchWidth, 0.96, 1.56, 1.24);
  const hasExternalHydraulics = options.hasExternalHydraulics !== undefined ? Boolean(options.hasExternalHydraulics) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hatchWidth, hasExternalHydraulics, openAmount, nightMode, scale: scaleVal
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
    vanguard_steel:    { armor: '#B8C4D0', frame: '#3A414A', chrome: '#D5DFE8', accent: '#C93B4B', rubber: '#2B3038', glow: '#00E5FF', glass: '#7BC8E8' },
    hazard_industrial: { armor: '#D99B26', frame: '#373D47', chrome: '#C4CDD6', accent: '#2E333B', rubber: '#262A30', glow: '#FF9E2C', glass: '#8ED0E6' },
    stealth_obsidian:  { armor: '#464F5C', frame: '#292E36', chrome: '#9BA8B8', accent: '#2F6FD6', rubber: '#1F2329', glow: '#00E5FF', glass: '#5FA6C8' }
  };
  const pal = PALETTES[colorway] || PALETTES.vanguard_steel;
  const glowHex = resolveHex(accentColor, pal.glow);
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);

  const S = scaleVal;
  const baseW = hatchWidth * S;
  const baseD = 1.04 * S;
  const plinthH = 0.072 * S;
  const baseH = 0.44 * S;
  const wallThick = 0.088 * S;
  const recessDepth = baseH * 0.76;
  const lidH = 0.16 * S;
  const archH = 0.20 * S;
  const lidHingeY = plinthH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const interiorFloorY = plinthH + baseH - recessDepth;
  const rBolt = 0.015 * S;
  const rPin = 0.024 * S;
  const rBeacon = 0.028 * S;

  const L = strictLayout({
    S, smooth, baseW, baseD, plinthH, baseH, wallThick, recessDepth,
    lidH, archH, lidHingeY, lidHingeZ, interiorFloorY, rBolt, rPin, rBeacon,
    hasExternalHydraulics
  });

  const matArmor = makeMat('mat_hatch_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.44, metalness: 0.24, hdrMetalness: 0.42,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matFrame = makeMat('mat_hatch_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matChrome = makeMat('mat_hatch_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
    microKind: 'metal'
  });
  const matAccent = makeMat('mat_hatch_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.48, metalness: 0.14,
    microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_hatch_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_hatch_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.28,
    transparent: true, opacity: 0.56, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_hatch_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matFrontStencil = makeCanvasDecal('mat_hatch_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 14, h);
      ctx2d.lineTo(x + 14 + h * 0.45, h * 0.72);
      ctx2d.lineTo(x + h * 0.45, h * 0.72);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#D5DFE8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION · COCKPIT', w * 0.5, h * 0.40, w - 32);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.16 });

  const matTopStencil = makeCanvasDecal('mat_hatch_top_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B313B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(16, 16, 62, h - 32);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('01', 47, h * 0.52, 54);
    ctx2d.fillStyle = '#252B33';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('MECH BAY', w * 0.64, h * 0.38, w - 104);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('PRESSURE SEALED', w * 0.64, h * 0.68, w - 104);
  }, { width: 256, height: 112, roughness: 0.46, metalness: 0.10 });

  const matMfdDecal = makeCanvasDecal('mat_hatch_mfd', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = '#1E7A8C';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.30, h * 0.52, 34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(w * 0.55, h * 0.28, 86, 12);
    ctx2d.fillRect(w * 0.55, h * 0.50, 64, 12);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(w * 0.55, h * 0.72, 48, 12);
    ctx2d.fillStyle = '#E6F9FF';
    ctx2d.font = 'bold 15px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SYS OK', w * 0.30, h * 0.56, 56);
  }, {
    width: 256, height: 128, transparent: false, roughness: 0.20, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vanguard_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hatch_armor) matByName.mat_hatch_armor.color.set(p.armor);
    if (matByName.mat_hatch_frame) matByName.mat_hatch_frame.color.set(p.frame);
    if (matByName.mat_hatch_chrome) matByName.mat_hatch_chrome.color.set(p.chrome);
    if (matByName.mat_hatch_accent) matByName.mat_hatch_accent.color.set(p.accent);
    if (matByName.mat_hatch_rubber) matByName.mat_hatch_rubber.color.set(p.rubber);
    if (matByName.mat_hatch_glass) matByName.mat_hatch_glass.color.set(p.glass);
    if (matByName.mat_hatch_glow) {
      matByName.mat_hatch_glow.color.set(gHex);
      setDayEmissive(matByName.mat_hatch_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_hatch_glow, gHex, 1.45);
    }
    if (matByName.mat_hatch_mfd) {
      setDayEmissive(matByName.mat_hatch_mfd, gHex, 0.25);
      setNightEmissive(matByName.mat_hatch_mfd, gHex, 1.15);
    }
  });

  // 1. Armored Mounting Plinth & Hollow Cockpit Coaming Base
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.12 * S, L.plinthH, L.baseD + 0.12 * S, 0.018 * S, 2, L.smooth, 0.96));
  const plinthMesh = markNamedPart(makeMesh('hatch_mounting_plinth', plinthGeo, matFrame));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const coamingGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.recessDepth, 0.018 * S, { upAxis: '+y' });
  const coamingMesh = markNamedPart(makeMesh('cockpit_coaming_base', coamingGeo, matArmor));
  coamingMesh.position.set(0, L.plinthH + L.baseH * 0.5, 0);
  animGroup.add(coamingMesh);
  coamingGeo.dispose();

  const sealGeo = makeRoundedBox(L.baseW - 0.03 * S, 0.016 * S, L.baseD - 0.03 * S, 0.005 * S, 1, 2.6);
  const sealMesh = makeMesh('coaming_rubber_gasket', sealGeo, matRubber);
  sealMesh.position.set(0, L.lidHingeY - 0.004 * S, 0);
  animGroup.add(sealMesh);
  sealGeo.dispose();

  // Corner armored gussets, bolts, and side access steps
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.baseH * 0.94, 0.088 * S, 0.014 * S, 2, L.smooth, 0.90));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.08, 0.022 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const gusset = makeMesh(`coaming_gusset_${tag}`, gussetGeo, matFrame);
      gusset.position.set(sx * (L.baseW * 0.5 - 0.024 * S), L.plinthH + L.baseH * 0.47, sz * (L.baseD * 0.5 - 0.024 * S));
      animGroup.add(gusset);

      const bolt = makeMesh(`plinth_bolt_${tag}`, boltGeo, matChrome);
      bolt.position.set(sx * (L.baseW * 0.5 + 0.026 * S), L.plinthH + 0.006 * S, sz * (L.baseD * 0.5 + 0.026 * S));
      animGroup.add(bolt);
    }

    const stepPlate = makeMesh(`side_access_step_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.24 * S, 0.010 * S, 1, 2.6)), matFrame);
    stepPlate.position.set(sx * (L.baseW * 0.5 + 0.022 * S), L.plinthH + L.baseH * 0.24, L.baseD * 0.22);
    animGroup.add(stepPlate);
  }
  gussetGeo.dispose();
  boltGeo.dispose();

  // Front armored latch housing + glowing status affordance bar
  const latchHousingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.14 * S, 0.08 * S], [0.14 * S, 0.08 * S], [0.11 * S, -0.09 * S], [-0.11 * S, -0.09 * S]],
    0.042 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  const latchHousing = markNamedPart(makeMesh('front_latch_housing', latchHousingGeo, matFrame));
  latchHousing.position.set(0, L.lidHingeY - 0.12 * S, L.baseD * 0.5 + 0.014 * S);
  animGroup.add(latchHousing);
  latchHousingGeo.dispose();

  const statusLedGeo = makeRoundedBox(0.14 * S, 0.024 * S, 0.018 * S, 0.006 * S, 1, 2.4);
  const statusLed = markNamedPart(makeMesh('front_status_led', statusLedGeo, matGlow, false));
  statusLed.position.set(0, L.lidHingeY - 0.078 * S, L.baseD * 0.5 + 0.036 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  // Rear cooling louver panel for back_34 visual depth
  const rearLouverGeo = makeRecessedPanel(L.baseW * 0.58, L.baseH * 0.62, 0.042 * S, 0.028 * S, 0.024 * S, 0.008 * S, { upAxis: '-z' });
  const rearLouver = markNamedPart(makeMesh('rear_exhaust_louver', rearLouverGeo, matFrame));
  rearLouver.position.set(0, L.plinthH + L.baseH * 0.46, -L.baseD * 0.5 - 0.012 * S);
  animGroup.add(rearLouver);
  rearLouverGeo.dispose();

  const slatGeo = makeRoundedBox(L.baseW * 0.48, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`rear_louver_slat_${i + 1}`, slatGeo, matChrome);
    slat.position.set(0, L.plinthH + L.baseH * (0.28 + i * 0.115), -L.baseD * 0.5 - 0.022 * S);
    slat.rotation.x = 0.35;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // Asymmetric left-side comms mast + warning beacon (outside hatch width for zero hinge sweep clip)
  const mastBaseX = L.baseW * 0.5 + 0.044 * S;
  const mastBaseZ = -L.baseD * 0.34;
  const mastBracket = makeMesh('comms_mast_bracket', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.12 * S, 0.082 * S, 0.010 * S, 1, 2.5)), matFrame);
  mastBracket.position.set(mastBaseX, L.plinthH + L.baseH * 0.72, mastBaseZ);
  animGroup.add(mastBracket);

  const mastRod = makeStrutBetween('comms_antenna_rod', [mastBaseX + 0.012 * S, L.plinthH + L.baseH * 0.78, mastBaseZ], [mastBaseX + 0.012 * S, L.lidHingeY + 0.34 * S, mastBaseZ], [0.014 * S, 0.008 * S], matChrome, { parent: animGroup, embed: 0.015 * S });
  markNamedPart(mastRod);

  const beaconGeo = makeLatheProfile([[0, 0], [L.rBeacon, 0], [L.rBeacon * 0.90, 0.028 * S], [L.rBeacon * 0.52, 0.046 * S], [0, 0.052 * S]], 12);
  const beaconMesh = markNamedPart(makeMesh('comms_beacon_lens', beaconGeo, matGlow, false));
  beaconMesh.position.set(mastBaseX + 0.012 * S, L.lidHingeY + 0.33 * S, mastBaseZ);
  animGroup.add(beaconMesh);
  beaconGeo.dispose();

  mountSurfaceDecal('hatch_front_stencil', coamingMesh, matFrontStencil, [0.36 * S, 0.13 * S], {
    face: '+z',
    offsetUV: [0, -0.105 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Recessed Interior Cockpit Bay (Floor Deck, Seat Rim, Console, MFD, Dual Sticks)
  const innerW = L.baseW - L.wallThick * 2.15;
  const innerD = L.baseD - L.wallThick * 2.15;
  const deckGeo = makeRoundedBox(innerW, 0.026 * S, innerD, 0.008 * S, 1, 2.4);
  const deckMesh = markNamedPart(makeMesh('interior_floor_deck', deckGeo, matRubber));
  deckMesh.position.set(0, L.interiorFloorY + 0.014 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const seatBackGeo = makeRoundedBox(innerW * 0.48, 0.22 * S, 0.08 * S, 0.022 * S, 2, 2.3);
  const seatBack = markNamedPart(makeMesh('interior_seat_back', seatBackGeo, matAccent));
  seatBack.position.set(0, L.interiorFloorY + 0.13 * S, -innerD * 0.32);
  seatBack.rotation.x = -0.18;
  animGroup.add(seatBack);
  seatBackGeo.dispose();

  const headrestGeo = makeRoundedBox(innerW * 0.28, 0.082 * S, 0.068 * S, 0.018 * S, 2, 2.3);
  const headrest = makeMesh('interior_seat_headrest', headrestGeo, matRubber);
  headrest.position.set(0, L.interiorFloorY + 0.255 * S, -innerD * 0.35);
  animGroup.add(headrest);
  headrestGeo.dispose();

  const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW * 0.68, 0.17 * S, 0.16 * S, 0.016 * S, 2, 2.5, 0.88));
  const consoleMesh = markNamedPart(makeMesh('interior_console_housing', consoleGeo, matFrame));
  consoleMesh.position.set(0, L.interiorFloorY + 0.11 * S, innerD * 0.32);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const mfdPlateGeo = makeRoundedBox(innerW * 0.44, 0.095 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const mfdPlate = makeMesh('interior_mfd_bezel', mfdPlateGeo, matFrame);
  mfdPlate.position.set(0, L.interiorFloorY + 0.165 * S, innerD * 0.24);
  mfdPlate.rotation.x = -0.45;
  animGroup.add(mfdPlate);
  mfdPlateGeo.dispose();

  mountSurfaceDecal('interior_mfd_screen', mfdPlate, matMfdDecal, [innerW * 0.38, 0.076 * S], {
    face: '-z',
    surfaceOffset: 0.004 * S,
    parent: mfdPlate
  });

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const stickX = sx * innerW * 0.34;
    const stickZ = innerD * 0.04;
    makeStrutBetween(`interior_stick_${tag}`, [stickX, L.interiorFloorY + 0.02 * S, stickZ], [stickX, L.interiorFloorY + 0.18 * S, stickZ - 0.03 * S], [0.014 * S, 0.012 * S], matChrome, { parent: animGroup, embed: 0.012 * S });
    const grip = makeMesh(`interior_stick_grip_${tag}`, makeRoundedBox(0.032 * S, 0.056 * S, 0.036 * S, 0.010 * S, 1, 2.3), matRubber);
    grip.position.set(stickX, L.interiorFloorY + 0.19 * S, stickZ - 0.032 * S);
    animGroup.add(grip);
  }

  // 3. Hinged Armored Cockpit Hatch (`lid_pivot` -> `lid_open_offset`)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  // Mechanical hinge bridge knuckles + hinge pin spanning coaming to hatch
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.072 * S, 0.092 * S, 0.014 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const knBase = makeMesh(`hinge_knuckle_base_${tag}`, knuckleGeo, matFrame);
    knBase.position.set(sx * L.baseW * 0.28, L.lidHingeY - 0.016 * S, L.lidHingeZ - 0.018 * S);
    animGroup.add(knBase);

    const knLid = makeMesh(`hinge_knuckle_lid_${tag}`, knuckleGeo, matAccent);
    knLid.position.set(sx * L.baseW * 0.16, 0.022 * S, 0.018 * S);
    lidOffset.add(knLid);
  }
  knuckleGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, L.baseW * 0.72, 12);
  pinGeo.rotateZ(Math.PI * 0.5);
  const hingePin = markNamedPart(makeMesh('hatch_hinge_pin', pinGeo, matChrome));
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ - 0.012 * S);
  animGroup.add(hingePin);
  pinGeo.dispose();

  // Hollow vaulted armored canopy shell + twin hollow structural ribs
  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.92, L.lidH, L.baseD, L.baseD * 0.94, L.archH, {
    hollow: true, wallThickness: 0.044 * S
  });
  const lidMesh = markNamedPart(makeMesh('hatch_canopy_shell', lidGeo, matArmor));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(0.082 * S, 0.088 * S, L.lidH + 0.022 * S, L.baseD + 0.026 * S, L.baseD * 0.96 + 0.026 * S, L.archH + 0.018 * S, {
    hollow: true, wallThickness: 0.028 * S
  }));
  for (const [idx, rx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const rib = makeMesh(`hatch_armor_rib_${idx}`, ribGeo, matFrame);
    rib.position.set(rx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  // Sloped front-top armored viewport bezel + translucent visor glass + HUD glow strip
  const vpW = L.baseW * 0.44;
  const vpH = 0.20 * S;
  const vpBezelGeo = makeRecessedPanel(vpW, vpH, 0.056 * S, 0.032 * S, 0.034 * S, 0.010 * S, { upAxis: '+z' });
  const vpBezel = markNamedPart(makeMesh('hatch_viewport_frame', vpBezelGeo, matFrame));
  vpBezel.position.set(0, L.lidH + L.archH * 0.48, L.baseD * 0.84);
  vpBezel.rotation.x = -0.62;
  lidOffset.add(vpBezel);
  vpBezelGeo.dispose();

  const vpGlassGeo = makeRoundedBox(vpW - 0.056 * S, vpH - 0.056 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const vpGlass = markNamedPart(makeMesh('hatch_viewport_glass', vpGlassGeo, matGlass, false));
  vpGlass.position.set(0, L.lidH + L.archH * 0.48, L.baseD * 0.848);
  vpGlass.rotation.x = -0.62;
  lidOffset.add(vpGlass);
  vpGlassGeo.dispose();

  const vpGlowGeo = makeRoundedBox(vpW - 0.09 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const vpGlow = makeMesh('hatch_hud_strip', vpGlowGeo, matGlow, false);
  vpGlow.position.set(0, L.lidH + L.archH * 0.36, L.baseD * 0.865);
  vpGlow.rotation.x = -0.62;
  lidOffset.add(vpGlow);
  vpGlowGeo.dispose();

  // Top-down armored vent panel & unit stencil decal
  const topVentGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.36, 0.034 * S, 0.16 * S, 0.009 * S, 1, 2.5));
  const topVent = markNamedPart(makeMesh('hatch_top_vent', topVentGeo, matAccent));
  topVent.position.set(0, L.lidH + L.archH - 0.008 * S, L.baseD * 0.24);
  lidOffset.add(topVent);
  topVentGeo.dispose();

  const topPlateGeo = makeRoundedBox(L.baseW * 0.40, 0.018 * S, 0.20 * S, 0.006 * S, 1, 2.4);
  const topPlate = makeMesh('hatch_top_plate', topPlateGeo, matArmor);
  topPlate.position.set(0, L.lidH + L.archH - 0.002 * S, L.baseD * 0.48);
  lidOffset.add(topPlate);
  topPlateGeo.dispose();

  mountSurfaceDecal('hatch_top_decal', topPlate, matTopStencil, [L.baseW * 0.34, 0.15 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Front emergency release lever (`lever_pivot` on `lidOffset`)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', lidOffset, [0, 0.045 * S, L.baseD + 0.014 * S], {
    role: 'hatch_latch_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 0] }
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_rest_offset', { rot: [-openAmount * 0.85, 0, 0] });
  const leverArmGeo = makeTaperedTube([[0, 0, 0], [0, -0.055 * S, 0.032 * S], [0, -0.088 * S, 0.026 * S]], [0.013 * S, 0.011 * S, 0.011 * S], 8, 8);
  for (const sx of [-1, 1]) {
    const arm = makeMesh(`hatch_lever_arm_${sx > 0 ? 'l' : 'r'}`, leverArmGeo, matChrome);
    arm.position.set(sx * 0.072 * S, 0, 0);
    leverOffset.add(arm);
  }
  leverArmGeo.dispose();

  const leverGrip = markNamedPart(makeMesh('hatch_lever_grip', bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.032 * S, 0.034 * S, 0.010 * S, 1, 2.4)), matAccent));
  leverGrip.position.set(0, -0.088 * S, 0.026 * S);
  leverOffset.add(leverGrip);

  // 4. Optional External Hydraulics, Grab Rails & Nose Bumper Guards (`hasExternalHydraulics`)
  if (L.hasExternalHydraulics) {
    const mountBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.058 * S, 0.068 * S, 0.010 * S, 1, 2.5));
    const railPts = [
      [0, 0.08 * S, L.baseD * 0.22],
      [0.042 * S, 0.12 * S, L.baseD * 0.26],
      [0.042 * S, 0.12 * S, L.baseD * 0.72],
      [0, 0.08 * S, L.baseD * 0.76]
    ];
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const pAx = sx * (L.baseW * 0.5 + 0.038 * S);
      const pAy = L.plinthH + L.baseH * 0.36;
      const pAz = -L.baseD * 0.08;
      const pBx = sx * (L.baseW * 0.5 + 0.038 * S);
      const pBy = L.lidH * 0.52;
      const pBz = L.baseD * 0.62;

      const brA = makeMesh(`piston_bracket_base_${tag}`, mountBracketGeo, matFrame);
      brA.position.set(sx * (L.baseW * 0.5 + 0.018 * S), pAy, pAz);
      animGroup.add(brA);

      const brB = makeMesh(`piston_bracket_lid_${tag}`, mountBracketGeo, matFrame);
      brB.position.set(sx * (L.baseW * 0.5 + 0.018 * S), pBy, pBz);
      lidOffset.add(brB);

      buildTelescopingPiston(
        `hatch_hydraulic_${tag}`,
        animGroup, [pAx, pAy, pAz],
        lidOffset, [pBx, pBy, pBz],
        [0.026 * S, 0.016 * S],
        { cylinder: matAccent, rod: matChrome },
        { embed: 0.014 * S, maxStrokeRatio: 2.0 }
      );

      const mirroredRail = railPts.map(([rx, ry, rz]) => [sx * (L.baseW * 0.48 + rx), ry, rz]);
      const railGeo = makeTaperedTube(mirroredRail, 0.013 * S, 12, 8);
      const railMesh = makeMesh(`hatch_grab_rail_${tag}`, railGeo, matChrome);
      lidOffset.add(railMesh);
      railGeo.dispose();

      const bumper = makeMesh(`front_bumper_guard_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.068 * S, 0.014 * S, 2, L.smooth)), matAccent);
      bumper.position.set(sx * L.baseW * 0.34, L.plinthH + L.baseH * 0.38, L.baseD * 0.5 + 0.022 * S);
      animGroup.add(bumper);
    }
    mountBracketGeo.dispose();
  }

  // 5. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.interiorFloorY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.baseW * 0.5 + 0.045 * S, L.plinthH + L.baseH * 0.72, L.baseD * 0.22], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_hatch_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(lidOffset, {
    name: 'col_hatch_lid',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}