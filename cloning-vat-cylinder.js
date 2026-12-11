// Asset: cloning_vat_cylinder | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
  id: 'cloning_vat_cylinder',
  name: 'Cloning Vat Cylinder',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'emissive_beacon', 'customizable_colorway'],
  sceneTags: ['cloning', 'vat', 'cylinder', 'scifi', 'lab', 'bio', 'machinery', 'space'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left lower coolant intake pipe flange for modular lab piping',
    port_b: 'Right lower nutrient exhaust pipe flange for modular lab piping',
    top_mount: 'Top dome center anchor for overhead status VFX or lab conduits'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_cyan',
      options: ['clinical_cyan', 'biohazard_emerald', 'crimson_prototype']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    vatHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.35,
      min: 1.85,
      max: 2.85,
      step: 0.10
    },
    ribCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasLifeSupportPack: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Bio-Vat',
      values: { colorway: 'clinical_cyan', accentColor: '', vatHeight: 2.35, ribCount: 4, hasLifeSupportPack: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Specimen Pod',
      values: { colorway: 'biohazard_emerald', accentColor: '', vatHeight: 1.85, ribCount: 3, hasLifeSupportPack: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Prototype Vat',
      values: { colorway: 'crimson_prototype', accentColor: '', vatHeight: 2.85, ribCount: 6, hasLifeSupportPack: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Active Incubator',
      values: { colorway: 'clinical_cyan', accentColor: '#00E5FF', vatHeight: 2.45, ribCount: 4, hasLifeSupportPack: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Five-Rib Field Tank',
      values: { colorway: 'biohazard_emerald', accentColor: '#FF9E2C', vatHeight: 2.15, ribCount: 5, hasLifeSupportPack: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'scifi_bio_analyzer_console',
    'cryo_nutrient_canister_rack',
    'modular_lab_coolant_pipe',
    'specimen_transport_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeBeveledExtrude, makeCogPoints, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_cyan', 'biohazard_emerald', 'crimson_prototype'], 'clinical_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const vatHeight = clamp(options.vatHeight, 1.85, 2.85, 2.35);
  const ribCount = clampInt(options.ribCount, 3, 6, 4);
  const hasLifeSupportPack = options.hasLifeSupportPack !== undefined ? Boolean(options.hasLifeSupportPack) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, vatHeight, ribCount, hasLifeSupportPack, nightMode, scale: S
  });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    clinical_cyan:     { hull: '#DCE4EC', metal: '#9AA8B8', dark: '#363E4A', brass: '#D4A24C', base: '#252A33', specimen: '#8EE4D8', glow: '#00E5FF', glass: '#8FD3F4' },
    biohazard_emerald: { hull: '#C7D3C9', metal: '#8A98A0', dark: '#2E3738', brass: '#CFA049', base: '#212729', specimen: '#A6E88B', glow: '#3FB950', glass: '#9CE8C4' },
    crimson_prototype: { hull: '#464C58', metal: '#B4BFC9', dark: '#282C34', brass: '#D98E44', base: '#1E2128', specimen: '#F2A2B0', glow: '#FF3B6B', glass: '#F4A6BA' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_cyan;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthH = 0.16 * S;
  const lowerHousingH = 0.34 * S;
  const upperHousingH = 0.28 * S;
  const domeH = 0.14 * S;
  const lowerTopY = plinthH + lowerHousingH;
  const chamberH = Math.max(0.86 * S, vatHeight * S - lowerTopY - upperHousingH - domeH);
  const chamberMidY = lowerTopY + chamberH * 0.5;
  const upperBotY = lowerTopY + chamberH;
  const upperTopY = upperBotY + upperHousingH;

  const L = strictLayout({
    S,
    plinthH,
    lowerHousingH,
    upperHousingH,
    domeH,
    lowerTopY,
    chamberH,
    chamberMidY,
    upperBotY,
    upperTopY,
    rBase: 0.66 * S,
    rCollar: 0.56 * S,
    rGlass: 0.44 * S,
    rRibOrbit: 0.495 * S,
    rCore: 0.155 * S,
    rTank: 0.15 * S,
    rValve: 0.115 * S,
    rDial: 0.085 * S,
    consoleX: 0.50 * S,
    consoleZ: 0.52 * S,
    consoleH: 1.06 * S,
    ribCount,
    hasLifeSupportPack
  });

  const matBase = makeMat('mat_vat_base', 'stone_mineral', {
    color: pal.base,
    roughness: 0.88,
    metalness: 0.04,
    weathering: roleProfile.weatheringPreset
  });
  const matHull = makeMat('mat_vat_hull', 'primary_surface', {
    color: pal.hull,
    roughness: 0.44,
    metalness: 0.16,
    hdrMetalness: 0.30,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_vat_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matDark = makeMat('mat_vat_dark', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.38,
    metalness: 0.46,
    hdrMetalness: 0.78,
    microKind: 'rubber'
  });
  const matRotorMetal = makeMat('mat_vat_rotor_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92,
    aoAxis: 'radial_y'
  });
  const matValve = makeMat('mat_vat_valve', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90,
    aoAxis: 'radial_z'
  });
  const matSpecimen = makeMat('mat_vat_specimen', 'organic_skin', {
    color: pal.specimen,
    roughness: 0.46,
    metalness: 0.04,
    aoAxis: 'radial_y'
  });
  const matGlass = makeMat('mat_vat_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.26,
    depthWrite: false,
    side: THREE.FrontSide,
    transparentLayer: 'outer'
  });
  const matBioGlow = makeMat('mat_vat_bio_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.08,
    aoAxis: 'radial_y',
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.34,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.34,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matBeacon = makeMat('mat_vat_beacon', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.60 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.60,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_cyan;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vat_base) matByName.mat_vat_base.color.set(p.base);
    if (matByName.mat_vat_hull) matByName.mat_vat_hull.color.set(p.hull);
    if (matByName.mat_vat_metal) matByName.mat_vat_metal.color.set(p.metal);
    if (matByName.mat_vat_dark) matByName.mat_vat_dark.color.set(p.dark);
    if (matByName.mat_vat_rotor_brass) matByName.mat_vat_rotor_brass.color.set(p.brass);
    if (matByName.mat_vat_valve) matByName.mat_vat_valve.color.set(p.brass);
    if (matByName.mat_vat_specimen) matByName.mat_vat_specimen.color.set(p.specimen);
    if (matByName.mat_vat_glass) matByName.mat_vat_glass.color.set(p.glass);
    if (matByName.mat_vat_bio_glow) {
      matByName.mat_vat_bio_glow.color.set(gHex);
      setDayEmissive(matByName.mat_vat_bio_glow, gHex, 0.34);
      setNightEmissive(matByName.mat_vat_bio_glow, gHex, 1.35);
    }
    if (matByName.mat_vat_beacon) {
      matByName.mat_vat_beacon.color.set(gHex);
      setDayEmissive(matByName.mat_vat_beacon, gHex, 0.28);
      setNightEmissive(matByName.mat_vat_beacon, gHex, 1.60);
    }
  });

  // 1. Primary Base Plinth & Lower Containment Housing
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rBase, 0],
    [L.rBase, L.plinthH * 0.62],
    [L.rBase * 0.93, L.plinthH],
    [0, L.plinthH]
  ], 16);
  const plinthMesh = markNamedPart(makeMesh('vat_base_plinth', plinthGeo, matBase));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const lowerCollarGeo = makeLatheProfile([
    [0, L.plinthH - 0.015 * S],
    [L.rCollar * 1.06, L.plinthH - 0.015 * S],
    [L.rCollar * 1.06, L.plinthH + L.lowerHousingH * 0.22],
    [L.rCollar, L.plinthH + L.lowerHousingH * 0.34],
    [L.rCollar, L.lowerTopY - 0.04 * S],
    [L.rCollar * 0.94, L.lowerTopY],
    [0, L.lowerTopY]
  ], 20);
  const lowerCollar = markNamedPart(makeMesh('vat_lower_housing', lowerCollarGeo, matHull));
  animGroup.add(lowerCollar);
  lowerCollarGeo.dispose();

  const lowerRimGeo = new THREE.TorusGeometry(L.rGlass + 0.025 * S, 0.028 * S, 8, 20);
  lowerRimGeo.rotateX(Math.PI * 0.5);
  const lowerRim = makeMesh('vat_lower_seal_ring', lowerRimGeo, matMetal);
  lowerRim.position.set(0, L.lowerTopY + 0.008 * S, 0);
  animGroup.add(lowerRim);
  lowerRimGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.plinthH * 0.92, 0.22 * S, 0.018 * S, 2, 2.4));
  const boltGeo = makeRoundedBox(0.048 * S, 0.028 * S, 0.048 * S, 0.008 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const fx = Math.cos(ang) * (L.rBase * 0.88);
    const fz = Math.sin(ang) * (L.rBase * 0.88);
    const foot = makeMesh(`vat_stabilizer_foot_${i + 1}`, footGeo, matDark);
    foot.position.set(fx, L.plinthH * 0.46, fz);
    foot.rotation.y = -ang + Math.PI / 2;
    animGroup.add(foot);

    const bolt = makeMesh(`vat_anchor_bolt_${i + 1}`, boltGeo, matMetal);
    bolt.position.set(Math.cos(ang) * (L.rBase * 0.93), L.plinthH * 0.94, Math.sin(ang) * (L.rBase * 0.93));
    animGroup.add(bolt);
  }
  footGeo.dispose();
  boltGeo.dispose();

  // Front Nameplate Housing & Stencil Decal
  const frontPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.20 * S, 0.08 * S, 0.014 * S, 2, 2.5));
  const frontPlaque = markNamedPart(makeMesh('vat_front_plaque', frontPlaqueGeo, matDark));
  frontPlaque.position.set(0, L.plinthH + L.lowerHousingH * 0.50, L.rCollar - 0.01 * S);
  animGroup.add(frontPlaque);
  frontPlaqueGeo.dispose();

  const matStencilDecal = makeCanvasDecal('mat_vat_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C222B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8F0F8';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BIO-VAT 04', w * 0.5, h * 0.46, w - 32);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('CLASS IV INCUBATOR', w * 0.5, h * 0.78, w - 32);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.18 });
  mountSurfaceDecal('vat_front_stencil', frontPlaque, matStencilDecal, [0.34 * S, 0.14 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Upper Containment Cap, Dome, Cooling Vents & Status Beacon
  const upperCollarGeo = makeLatheProfile([
    [0, L.upperBotY],
    [L.rCollar * 0.94, L.upperBotY],
    [L.rCollar, L.upperBotY + 0.04 * S],
    [L.rCollar, L.upperBotY + L.upperHousingH * 0.68],
    [L.rCollar * 0.92, L.upperTopY],
    [0, L.upperTopY]
  ], 20);
  const upperCollar = markNamedPart(makeMesh('vat_upper_housing', upperCollarGeo, matHull));
  animGroup.add(upperCollar);
  upperCollarGeo.dispose();

  const upperRimGeo = new THREE.TorusGeometry(L.rGlass + 0.025 * S, 0.028 * S, 8, 20);
  upperRimGeo.rotateX(Math.PI * 0.5);
  const upperRim = makeMesh('vat_upper_seal_ring', upperRimGeo, matMetal);
  upperRim.position.set(0, L.upperBotY - 0.008 * S, 0);
  animGroup.add(upperRim);
  upperRimGeo.dispose();

  const domeGeo = makeLatheProfile([
    [0, L.upperTopY - 0.015 * S],
    [L.rCollar * 0.76, L.upperTopY - 0.015 * S],
    [L.rCollar * 0.72, L.upperTopY + L.domeH * 0.45],
    [L.rCollar * 0.48, L.upperTopY + L.domeH * 0.88],
    [L.rCollar * 0.24, L.upperTopY + L.domeH],
    [0, L.upperTopY + L.domeH]
  ], 18);
  const domeMesh = markNamedPart(makeMesh('vat_top_dome', domeGeo, matDark));
  animGroup.add(domeMesh);
  domeGeo.dispose();

  const topHatchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(8, 0.16 * S, 0.13 * S, 0.5), 0.042 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }));
  const topHatch = makeMesh('vat_top_relief_hatch', topHatchGeo, matMetal);
  topHatch.position.set(0, L.upperTopY + L.domeH + 0.010 * S, 0);
  animGroup.add(topHatch);
  topHatchGeo.dispose();

  // Asymmetric Top-Right Status Beacon Mast
  const beaconStemGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.046 * S, 0.06 * S], [0.036 * S, 0.10 * S], [0, 0.10 * S]], 10);
  const beaconStem = makeMesh('vat_beacon_mast', beaconStemGeo, matMetal);
  beaconStem.position.set(0.28 * S, L.upperTopY - 0.01 * S, 0.14 * S);
  animGroup.add(beaconStem);
  beaconStemGeo.dispose();

  const beaconLens = markNamedPart(makeMesh('vat_status_beacon', new THREE.SphereGeometry(0.052 * S, 12, 8), matBeacon, false));
  beaconLens.position.set(0.28 * S, L.upperTopY + 0.115 * S, 0.14 * S);
  animGroup.add(beaconLens);

  // 3. Exterior Exo-Cage Structural Ribs (Parametric Structure Knob: ribCount)
  const ribClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.10 * S, 0.11 * S, 0.012 * S, 1, 2.5));
  const ribBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.chamberH + 0.06 * S, 0.068 * S, 0.010 * S, 1, 2.5));
  for (let r = 0; r < L.ribCount; r++) {
    const ang = (r / L.ribCount) * Math.PI * 2 + Math.PI / L.ribCount;
    const rx = Math.cos(ang) * L.rRibOrbit;
    const rz = Math.sin(ang) * L.rRibOrbit;
    const yaw = -ang + Math.PI / 2;

    const strut = makeMesh(`vat_cage_rib_${r + 1}`, ribBodyGeo, matMetal);
    strut.position.set(rx, L.chamberMidY, rz);
    strut.rotation.y = yaw;
    animGroup.add(strut);

    const clampBot = makeMesh(`vat_rib_clamp_bot_${r + 1}`, ribClampGeo, matDark);
    clampBot.position.set(rx, L.lowerTopY + 0.02 * S, rz);
    clampBot.rotation.y = yaw;
    animGroup.add(clampBot);

    const clampTop = makeMesh(`vat_rib_clamp_top_${r + 1}`, ribClampGeo, matDark);
    clampTop.position.set(rx, L.upperBotY - 0.02 * S, rz);
    clampTop.rotation.y = yaw;
    animGroup.add(clampTop);
  }
  ribClampGeo.dispose();
  ribBodyGeo.dispose();

  // 4. Inner Emitter Hubs & Glass Containment Cylinder
  const emitterHubGeo = makeLatheProfile([
    [0, -0.02 * S],
    [L.rGlass * 0.68, -0.02 * S],
    [L.rGlass * 0.62, 0.045 * S],
    [L.rGlass * 0.40, 0.075 * S],
    [0, 0.075 * S]
  ], 16);
  const botEmitter = makeMesh('vat_lower_emitter', emitterHubGeo, matDark);
  botEmitter.position.set(0, L.lowerTopY, 0);
  animGroup.add(botEmitter);

  const topEmitter = makeMesh('vat_upper_emitter', emitterHubGeo, matDark);
  topEmitter.rotation.x = Math.PI;
  topEmitter.position.set(0, L.upperBotY, 0);
  animGroup.add(topEmitter);
  emitterHubGeo.dispose();

  const poolGlowGeo = new THREE.TorusGeometry(L.rGlass * 0.52, 0.022 * S, 8, 20);
  poolGlowGeo.rotateX(Math.PI * 0.5);
  const botGlowRing = makeMesh('vat_lower_glow_ring', poolGlowGeo, matBioGlow, false);
  botGlowRing.position.set(0, L.lowerTopY + 0.055 * S, 0);
  animGroup.add(botGlowRing);

  const topGlowRing = makeMesh('vat_upper_glow_ring', poolGlowGeo, matBioGlow, false);
  topGlowRing.position.set(0, L.upperBotY - 0.055 * S, 0);
  animGroup.add(topGlowRing);
  poolGlowGeo.dispose();

  const glassGeo = makeLatheProfile([
    [0, -L.chamberH * 0.5 - 0.02 * S],
    [L.rGlass, -L.chamberH * 0.5 - 0.02 * S],
    [L.rGlass, L.chamberH * 0.5 + 0.02 * S],
    [0, L.chamberH * 0.5 + 0.02 * S]
  ], 24);
  const glassMesh = markNamedPart(makeMesh('vat_glass_cylinder', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.chamberMidY, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 5. Rotating Bio-Scanner Carousel (rotor_pivot · Concentric Y-Spin)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.chamberMidY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const scanRingGeo = new THREE.TorusGeometry(L.rGlass * 0.78, 0.018 * S, 8, 24);
  scanRingGeo.rotateX(Math.PI * 0.5);
  for (const [idx, sy] of [[1, -L.chamberH * 0.28], [2, L.chamberH * 0.28]]) {
    const ring = makeMesh(`vat_scanner_ring_${idx}`, scanRingGeo, matRotorMetal);
    ring.position.set(0, sy, 0);
    rotorPivot.add(ring);
  }
  scanRingGeo.dispose();

  const helixRadius = L.rGlass * 0.68;
  const helixHalfH = L.chamberH * 0.34;
  for (let h = 0; h < 2; h++) {
    const phase = h * Math.PI;
    const pts = [];
    for (let k = 0; k <= 12; k++) {
      const t = k / 12;
      const ang = phase + t * Math.PI * 2;
      const y = -helixHalfH + t * helixHalfH * 2;
      pts.push([Math.cos(ang) * helixRadius, y, Math.sin(ang) * helixRadius]);
    }
    const coilGeo = makeTaperedTube(pts, 0.014 * S, 18, 6, { capEnds: true });
    const coil = makeMesh(`vat_helix_coil_${h + 1}`, coilGeo, matRotorMetal);
    rotorPivot.add(coil);
    coilGeo.dispose();
  }

  const scanNodeGeo = makeRoundedBox(0.045 * S, 0.06 * S, 0.036 * S, 0.008 * S, 1, 2.5);
  for (let n = 0; n < 4; n++) {
    const ang = (n * Math.PI) / 2;
    const node = makeMesh(`vat_scanner_node_${n + 1}`, scanNodeGeo, matBioGlow, false);
    node.position.set(Math.cos(ang) * (L.rGlass * 0.74), (n % 2 === 0 ? 1 : -1) * L.chamberH * 0.28, Math.sin(ang) * (L.rGlass * 0.74));
    node.rotation.y = -ang;
    rotorPivot.add(node);
  }
  scanNodeGeo.dispose();

  // 6. Suspended Bio-Specimen Core (core_pivot · Vertical Bobbing)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.chamberMidY, 0], {
    role: 'energy_core',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-0.06 * S, 0.06 * S] },
    idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.035 * S, bobHz: 0.55 }
  }));

  const spineGeo = makeLatheProfile([
    [0, -L.chamberH * 0.44],
    [0.032 * S, -L.chamberH * 0.44],
    [0.048 * S, -L.chamberH * 0.16],
    [0.056 * S, 0],
    [0.048 * S, L.chamberH * 0.16],
    [0.032 * S, L.chamberH * 0.44],
    [0, L.chamberH * 0.44]
  ], 12);
  const coreSpine = makeMesh('vat_nutrient_spine', spineGeo, matBioGlow, false);
  corePivot.add(coreSpine);
  spineGeo.dispose();

  const specimenTorsoGeo = makeSmoothBlob(L.rCore, {
    wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.4, scaleX: 0.92, scaleY: 1.55, scaleZ: 0.85, seed: 11
  });
  const specimenTorso = markNamedPart(makeMesh('vat_specimen_body', specimenTorsoGeo, matSpecimen));
  specimenTorso.position.set(0, -0.02 * S, 0.02 * S);
  corePivot.add(specimenTorso);
  specimenTorsoGeo.dispose();

  const specimenHeadGeo = makeSmoothBlob(L.rCore * 0.68, {
    wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.0, scaleX: 0.96, scaleY: 1.05, scaleZ: 0.98, seed: 19
  });
  const specimenHead = makeMesh('vat_specimen_head', specimenHeadGeo, matSpecimen);
  specimenHead.position.set(0, L.rCore * 1.48, 0.04 * S);
  corePivot.add(specimenHead);
  specimenHeadGeo.dispose();

  const harnessGeo = new THREE.TorusGeometry(L.rCore * 0.98, 0.016 * S, 8, 16);
  harnessGeo.rotateX(Math.PI * 0.5);
  const specimenHarness = makeMesh('vat_specimen_harness', harnessGeo, matRotorMetal);
  specimenHarness.position.set(0, 0.02 * S, 0.02 * S);
  corePivot.add(specimenHarness);
  harnessGeo.dispose();

  const bubbleGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
  const bubbleCoords = [
    [-0.18, -0.32, 0.14, 1.0],
    [0.21, -0.18, -0.12, 0.85],
    [-0.15, 0.22, -0.18, 1.15],
    [0.16, 0.34, 0.16, 0.78],
    [0.06, -0.40, 0.22, 0.90],
    [-0.22, 0.06, 0.10, 0.70]
  ];
  for (let b = 0; b < bubbleCoords.length; b++) {
    const [bx, by, bz, bs] = bubbleCoords[b];
    const bub = makeMesh(`vat_bio_bubble_${b + 1}`, bubbleGeo, matBioGlow, false);
    bub.position.set(bx * S, by * S, bz * S);
    bub.scale.setScalar(bs);
    bub.userData.allowFloat = true;
    corePivot.add(bub);
  }
  bubbleGeo.dispose();

  // 7. Side Pipe Flanges (port_a / port_b) & Rear Power/Cooling Manifold
  const flangeGeo = makeLatheProfile([
    [0.065 * S, 0],
    [0.125 * S, 0],
    [0.125 * S, 0.036 * S],
    [0.095 * S, 0.036 * S],
    [0.095 * S, 0.16 * S],
    [0.065 * S, 0.16 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const flange = makeMesh(`vat_pipe_flange_${sgn > 0 ? 'r' : 'l'}`, flangeGeo, matMetal);
    flange.rotation.z = -sgn * Math.PI * 0.5;
    flange.position.set(sgn * (L.rCollar - 0.02 * S), L.plinthH + 0.17 * S, -0.10 * S);
    animGroup.add(flange);
  }
  flangeGeo.dispose();

  // Rear Power Junction Box & Cooling Fins (back_34 detail)
  const rearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.44 * S, 0.22 * S, 0.024 * S, 2, 2.5));
  const rearBox = markNamedPart(makeMesh('vat_rear_power_box', rearBoxGeo, matDark));
  rearBox.position.set(0, L.plinthH + 0.24 * S, -L.rCollar - 0.04 * S);
  animGroup.add(rearBox);
  rearBoxGeo.dispose();

  const finGeo = makeRoundedBox(0.36 * S, 0.026 * S, 0.065 * S, 0.006 * S, 1, 2.5);
  for (let f = 0; f < 4; f++) {
    const fin = makeMesh(`vat_rear_fin_${f + 1}`, finGeo, matMetal);
    fin.position.set(0, L.plinthH + 0.12 * S + f * 0.08 * S, -L.rCollar - 0.16 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const rearConduitPts = [
    [0.12 * S, L.plinthH + 0.40 * S, -L.rCollar - 0.04 * S],
    [0.14 * S, L.chamberMidY, -L.rCollar - 0.10 * S],
    [0.12 * S, L.upperBotY + 0.12 * S, -L.rCollar + 0.02 * S]
  ];
  const rearConduitGeo = makeTaperedTube(rearConduitPts, 0.032 * S, 14, 8, { capEnds: true });
  const rearConduit = makeMesh('vat_rear_power_conduit', rearConduitGeo, matDark);
  animGroup.add(rearConduit);
  rearConduitGeo.dispose();

  // 8. Hero Asymmetry: Front-Right Bio-Telemetry Control Console
  const consoleGroup = makeGroup('vat_telemetry_console');
  animGroup.add(consoleGroup);

  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.consoleH - 0.24 * S, 0.14 * S, 0.018 * S, 2, 2.4));
  const pedMesh = makeMesh('vat_console_pedestal', pedGeo, matDark);
  pedMesh.position.set(L.consoleX, (L.consoleH - 0.24 * S) * 0.5, L.consoleZ);
  consoleGroup.add(pedMesh);
  pedGeo.dispose();

  const pedFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.06 * S, 0.24 * S, 0.014 * S, 2, 2.4));
  const pedFoot = makeMesh('vat_console_base', pedFootGeo, matBase);
  pedFoot.position.set(L.consoleX, 0.03 * S, L.consoleZ);
  consoleGroup.add(pedFoot);
  pedFootGeo.dispose();

  const headGeo = makeRecessedPanel(0.36 * S, 0.26 * S, 0.10 * S, 0.032 * S, 0.028 * S, 0.012 * S, { upAxis: '+z' });
  const consoleHead = markNamedPart(makeMesh('vat_console_head', headGeo, matHull));
  consoleHead.position.set(L.consoleX, L.consoleH - 0.12 * S, L.consoleZ + 0.02 * S);
  consoleHead.rotation.set(-0.42, 0.35, 0);
  consoleGroup.add(consoleHead);
  headGeo.dispose();

  const matScreenDecal = makeCanvasDecal('mat_vat_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1720';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1F3B4D';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
    }
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(20, h * 0.56);
    ctx2d.lineTo(120, h * 0.56);
    ctx2d.lineTo(155, h * 0.28);
    ctx2d.lineTo(190, h * 0.78);
    ctx2d.lineTo(225, h * 0.44);
    ctx2d.lineTo(310, h * 0.56);
    ctx2d.lineTo(w - 20, h * 0.56);
    ctx2d.stroke();
    ctx2d.fillStyle = '#DCE8F2';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('VITALS: STABLE', 24, 46, w - 48);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('DNA SYNC 98.4%', 24, h - 24, w - 48);
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.05,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
  });
  mountSurfaceDecal('vat_console_screen', consoleHead, matScreenDecal, [0.29 * S, 0.19 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.024 * S,
    surfaceOffset: 0.004 * S,
    parent: consoleHead
  });

  makeStrutBetween(
    'vat_console_bridge',
    [L.consoleX, L.plinthH + 0.12 * S, L.consoleZ],
    [L.rCollar * 0.62, L.plinthH + 0.12 * S, L.rCollar * 0.62],
    0.036 * S,
    matDark,
    { embed: 0.025 * S, parent: consoleGroup }
  );

  // 9. Optional Rear-Left Auxiliary Life-Support Pack (Structure Knob: hasLifeSupportPack)
  if (L.hasLifeSupportPack) {
    const tankX = -0.56 * S;
    const tankZ = -0.44 * S;
    const tankH = 1.02 * S;

    const tankGeo = makeLatheProfile([
      [0, L.plinthH * 0.4],
      [L.rTank * 0.92, L.plinthH * 0.4],
      [L.rTank, L.plinthH * 0.4 + 0.08 * S],
      [L.rTank, L.plinthH * 0.4 + tankH - 0.10 * S],
      [L.rTank * 0.72, L.plinthH * 0.4 + tankH],
      [0, L.plinthH * 0.4 + tankH]
    ], 16);
    const tankMesh = markNamedPart(makeMesh('vat_nutrient_tank', tankGeo, matHull));
    tankMesh.position.set(tankX, 0, tankZ);
    animGroup.add(tankMesh);
    tankGeo.dispose();

    const tankBaseGeo = makeRoundedBox(0.34 * S, L.plinthH * 0.55, 0.34 * S, 0.016 * S, 1, 2.5);
    const tankBase = makeMesh('vat_tank_plinth', tankBaseGeo, matBase);
    tankBase.position.set(tankX, L.plinthH * 0.275, tankZ);
    animGroup.add(tankBase);
    tankBaseGeo.dispose();

    const strapGeo = new THREE.TorusGeometry(L.rTank + 0.008 * S, 0.014 * S, 6, 16);
    strapGeo.rotateX(Math.PI * 0.5);
    for (const [si, sy] of [[1, 0.36 * S], [2, 0.82 * S]]) {
      const strap = makeMesh(`vat_tank_band_${si}`, strapGeo, matMetal);
      strap.position.set(tankX, sy, tankZ);
      animGroup.add(strap);
    }
    strapGeo.dispose();

    makeStrutBetween(
      'vat_tank_brace',
      [tankX, L.plinthH + 0.24 * S, tankZ],
      [-L.rCollar * 0.65, L.plinthH + 0.24 * S, -L.rCollar * 0.52],
      0.032 * S,
      matDark,
      { embed: 0.025 * S, parent: animGroup }
    );

    const hosePts = [
      [tankX, L.plinthH * 0.4 + tankH - 0.02 * S, tankZ],
      [tankX - 0.04 * S, L.upperBotY + 0.18 * S, tankZ - 0.04 * S],
      [-L.rCollar * 0.68, L.upperBotY + 0.12 * S, -L.rCollar * 0.52]
    ];
    const hoseGeo = makeTaperedTube(hosePts, 0.028 * S, 14, 8, { capEnds: true });
    const hoseMesh = makeMesh('vat_nutrient_hose', hoseGeo, matDark);
    animGroup.add(hoseMesh);
    hoseGeo.dispose();

    // Circular Pressure Dial on Front Face of Tank
    const dialHousingGeo = makeLatheProfile([
      [0, 0],
      [L.rDial, 0],
      [L.rDial, 0.042 * S],
      [0, 0.042 * S]
    ], 16);
    dialHousingGeo.rotateX(Math.PI * 0.5);
    const dialHousing = makeMesh('vat_pressure_dial_body', dialHousingGeo, matMetal);
    dialHousing.position.set(tankX, 0.68 * S, tankZ + L.rTank - 0.01 * S);
    animGroup.add(dialHousing);
    dialHousingGeo.dispose();

    const matDialDecal = makeCanvasDecal('mat_vat_pressure_dial', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#181E26';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#DCE4EC';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 10;
      ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
      ctx2d.fillStyle = '#DCE4EC';
      ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.20, metalness: 0.10 });
    mountSurfaceDecal('vat_pressure_dial_face', dialHousing, matDialDecal, [L.rDial * 1.75, L.rDial * 1.75], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    // Articulated Side Valve Wheel (Z-axis rotary)
    const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [tankX, 0.48 * S, tankZ + L.rTank + 0.055 * S], {
      role: 'valve_wheel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] }
    }));
    const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.016 * S, 8, 16);
    valvePivot.add(makeMesh('vat_valve_rim', valveRimGeo, matValve));
    valveRimGeo.dispose();

    const valveSpokeGeo = makeRoundedBox(L.rValve * 1.9, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.5);
    const vSpoke1 = makeMesh('vat_valve_spoke_1', valveSpokeGeo, matValve);
    const vSpoke2 = makeMesh('vat_valve_spoke_2', valveSpokeGeo, matValve);
    vSpoke2.rotation.z = Math.PI * 0.5;
    valvePivot.add(vSpoke1, vSpoke2);
    valveSpokeGeo.dispose();

    makeStrutBetween(
      'vat_valve_stem',
      [tankX, 0.48 * S, tankZ + L.rTank - 0.02 * S],
      [tankX, 0.48 * S, tankZ + L.rTank + 0.055 * S],
      0.018 * S,
      matMetal,
      { embed: 0.012 * S, parent: animGroup }
    );
  }

  // 10. Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [-L.rCollar - 0.14 * S, L.plinthH + 0.17 * S, -0.10 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.rCollar + 0.14 * S, L.plinthH + 0.17 * S, -0.10 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_mount', animGroup, [0, L.upperTopY + L.domeH + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([plinthMesh, lowerCollar, glassMesh, upperCollar, domeMesh], {
    name: 'col_vat_cylinder',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(consoleGroup, {
    name: 'col_vat_console',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}