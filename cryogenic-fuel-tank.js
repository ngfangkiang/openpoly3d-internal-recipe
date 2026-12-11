// Asset: cryogenic_fuel_tank | Pack: space_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'cryogenic_fuel_tank',
  name: 'Cryogenic Fuel Tank',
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
  affordances: ['rotary_machinery', 'pipe_ports', 'pressurized_storage', 'customizable_colorway'],
  sceneTags: ['cryogenic', 'fuel_tank', 'space', 'sci_fi', 'machinery', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left cryogenic intake manifold flange for modular pipe_port connections',
    port_b: 'Right cryogenic discharge manifold flange for modular pipe_port connections',
    top_vent: 'Upper pressure-relief vent collar for cryo-vapor or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'cryo_cobalt', 'hazard_titan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tankHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.45,
      max: 2.35,
      step: 0.15
    },
    coolingRibCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasValveWheel: {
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
      label: 'Orbital White Cryo Vessel',
      values: { colorway: 'orbital_white', accentColor: '', tankHeight: 1.85, coolingRibCount: 4, hasValveWheel: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cobalt Canister',
      values: { colorway: 'cryo_cobalt', accentColor: '', tankHeight: 1.45, coolingRibCount: 3, hasValveWheel: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Titan Cryo Silo',
      values: { colorway: 'hazard_titan', accentColor: '', tankHeight: 2.35, coolingRibCount: 6, hasValveWheel: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Active Cryo Core',
      values: { colorway: 'cryo_cobalt', accentColor: '#00E5FF', tankHeight: 2.00, coolingRibCount: 5, hasValveWheel: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Direct-Feed Hazard Tank',
      values: { colorway: 'hazard_titan', accentColor: '#FF9E2C', tankHeight: 1.70, coolingRibCount: 5, hasValveWheel: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cryo_transfer_pipe',
    'orbital_coolant_pump',
    'launch_pad_umbilical_tower',
    'space_cargo_canister'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'cryo_cobalt', 'hazard_titan'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tankHeight = clamp(options.tankHeight, 1.45, 2.35, 1.85);
  const coolingRibCount = clampInt(options.coolingRibCount, 3, 6, 4);
  const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tankHeight, coolingRibCount, hasValveWheel, nightMode, scale: S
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
    orbital_white: { shell: '#DCE6F0', frame: '#3A4350', hardware: '#B8C4D0', plinth: '#262C36', stripe: '#2F6FD6', glow: '#00E5FF' },
    cryo_cobalt:   { shell: '#2B5B9E', frame: '#2E3644', hardware: '#C4D0DC', plinth: '#222730', stripe: '#EEF5FB', glow: '#00E5FF' },
    hazard_titan:  { shell: '#545E6B', frame: '#343A42', hardware: '#D4A24C', plinth: '#24282E', stripe: '#E89B2D', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const baseW = 1.42 * S;
  const baseH = 0.16 * S;
  const baseD = 1.32 * S;
  const footH = 0.045 * S;
  const deckY = footH + baseH;
  const rTank = 0.44 * S;
  const tankBotY = deckY + 0.18 * S;
  const cylH = Math.max(0.55 * S, (tankHeight - 0.92) * S);
  const domeH = 0.30 * S;
  const cylBotY = tankBotY + domeH;
  const cylTopY = cylBotY + cylH;
  const tankTopY = cylTopY + domeH;
  const cowlH = 0.22 * S;
  const rotorY = tankTopY + cowlH * 0.56;
  const ventTopY = tankTopY + cowlH + 0.05 * S;
  const postOffX = 0.54 * S;
  const postOffZ = 0.48 * S;
  const portY = tankBotY + 0.28 * S;
  const portX = 0.72 * S;
  const rFlange = 0.145 * S;
  const rRotor = 0.195 * S;
  const rValve = 0.155 * S;
  const valveY = cylBotY + cylH * 0.74;
  const valveZ = rTank + 0.20 * S;
  const rGauge = 0.105 * S;
  const rSight = 0.056 * S;
  const rCanister = 0.105 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, deckY, rTank, tankBotY, cylH, domeH,
    cylBotY, cylTopY, tankTopY, cowlH, rotorY, ventTopY,
    postOffX, postOffZ, portY, portX, rFlange, rRotor, rValve,
    valveY, valveZ, rGauge, rSight, rCanister, coolingRibCount
  });

  const matPlinth = makeMat('mat_cryo_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.86, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matShell = makeMat('mat_cryo_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.10, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matStripe = makeMat('mat_cryo_stripe', 'cloth_accent', {
    color: pal.stripe, roughness: 0.50, metalness: 0.06
  });
  const matFrame = makeMat('mat_cryo_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.46, metalness: 0.46, hdrMetalness: 0.78, microKind: 'panel_lines'
  });
  const matHardware = makeMat('mat_cryo_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRotorMetal = makeMat('mat_cryo_rotor', 'metal_hardware', {
    color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matValveMetal = makeMat('mat_cryo_valve', 'metal_hardware', {
    color: pal.stripe, roughness: 0.26, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_z'
  });
  const matGlass = makeMat('mat_cryo_glass', 'glass_clear', {
    color: '#AEE8FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matCryoCore = makeMat('mat_cryo_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cryo_plinth) matByName.mat_cryo_plinth.color.set(p.plinth);
    if (matByName.mat_cryo_shell) matByName.mat_cryo_shell.color.set(p.shell);
    if (matByName.mat_cryo_stripe) matByName.mat_cryo_stripe.color.set(p.stripe);
    if (matByName.mat_cryo_frame) matByName.mat_cryo_frame.color.set(p.frame);
    if (matByName.mat_cryo_hardware) matByName.mat_cryo_hardware.color.set(p.hardware);
    if (matByName.mat_cryo_rotor) matByName.mat_cryo_rotor.color.set(p.hardware);
    if (matByName.mat_cryo_valve) matByName.mat_cryo_valve.color.set(p.stripe);
    if (matByName.mat_cryo_core) {
      matByName.mat_cryo_core.color.set(g);
      setDayEmissive(matByName.mat_cryo_core, g, 0.28);
      setNightEmissive(matByName.mat_cryo_core, g, 1.45);
    }
  });

  // 1. Heavy Skid Plinth & Corner Anchor Pads
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, 2.55));
  const skidBase = markNamedPart(makeMesh('cryo_skid_base', skidGeo, matPlinth));
  skidBase.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(skidBase);
  skidGeo.dispose();

  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.footH + 0.012 * S, 0.24 * S, 0.014 * S, 1, 2.6));
  const boltGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.032 * S, 0.028 * S], [0.020 * S, 0.036 * S], [0, 0.036 * S]
  ], 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pad = makeMesh(`cryo_anchor_pad_${tag}`, padGeo, matFrame);
      pad.position.set(sx * (L.baseW * 0.40), (L.footH + 0.012 * S) * 0.5, sz * (L.baseD * 0.39));
      animGroup.add(pad);

      const bolt = makeMesh(`cryo_base_bolt_${tag}`, boltGeo, matHardware);
      bolt.position.set(sx * (L.baseW * 0.43), L.deckY - 0.004 * S, sz * (L.baseD * 0.41));
      animGroup.add(bolt);
    }
  }
  padGeo.dispose();
  boltGeo.dispose();

  // Front hazard bumper trim + stencil decal
  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.11 * S, 0.06 * S, 0.012 * S, 1, 2.6));
  const frontApron = markNamedPart(makeMesh('cryo_front_apron', apronGeo, matFrame));
  frontApron.position.set(0, L.footH + L.baseH * 0.52, L.baseD * 0.5 + 0.016 * S);
  animGroup.add(frontApron);
  apronGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_cryo_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E89B2D';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 14, 0);
      ctx2d.lineTo(x + 14 - 16, 18);
      ctx2d.lineTo(x - 16, 18);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 18);
      ctx2d.lineTo(x + 14, h - 18);
      ctx2d.lineTo(x + 14 - 16, h);
      ctx2d.lineTo(x - 16, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#EAF4FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CRYO -196C', w * 0.5, h * 0.52, w - 24);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('cryo_hazard_stencil', frontApron, matHazardDecal, [0.58 * S, 0.078 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Primary Cryogenic Pressure Vessel (Watertight Lathe)
  const vesselProfile = [
    [0, 0],
    [L.rTank * 0.36, 0.015 * S],
    [L.rTank * 0.72, L.domeH * 0.30],
    [L.rTank * 0.94, L.domeH * 0.68],
    [L.rTank, L.domeH],
    [L.rTank, L.domeH + L.cylH],
    [L.rTank * 0.94, L.domeH + L.cylH + L.domeH * 0.32],
    [L.rTank * 0.72, L.domeH + L.cylH + L.domeH * 0.70],
    [L.rTank * 0.44, L.domeH + L.cylH + L.domeH * 0.94],
    [L.rTank * 0.36, L.domeH + L.cylH + L.domeH],
    [0, L.domeH + L.cylH + L.domeH]
  ];
  const vesselGeo = makeLatheProfile(vesselProfile, 28);
  const vesselMesh = markNamedPart(makeMesh('cryo_vessel_body', vesselGeo, matShell));
  vesselMesh.position.set(0, L.tankBotY, 0);
  animGroup.add(vesselMesh);
  vesselGeo.dispose();

  // Accent Equatorial Band
  const bandH = Math.min(0.24 * S, L.cylH * 0.28);
  const eqBandGeo = makeLatheProfile([
    [L.rTank - 0.008 * S, -bandH * 0.5],
    [L.rTank + 0.010 * S, -bandH * 0.44],
    [L.rTank + 0.010 * S, bandH * 0.44],
    [L.rTank - 0.008 * S, bandH * 0.5]
  ], 28);
  const eqBand = markNamedPart(makeMesh('cryo_equatorial_band', eqBandGeo, matStripe));
  eqBand.position.set(0, L.cylBotY + L.cylH * 0.50, 0);
  animGroup.add(eqBand);
  eqBandGeo.dispose();

  // Dynamic Cooling Rib Rings (Structure Knob)
  const ribGeo = makeLatheProfile([
    [L.rTank - 0.012 * S, -0.022 * S],
    [L.rTank + 0.036 * S, -0.016 * S],
    [L.rTank + 0.036 * S, 0.016 * S],
    [L.rTank - 0.012 * S, 0.022 * S]
  ], 24);
  for (let i = 0; i < L.coolingRibCount; i++) {
    const t = L.coolingRibCount === 1 ? 0.5 : i / (L.coolingRibCount - 1);
    const yRib = L.cylBotY + 0.07 * S + t * (L.cylH - 0.14 * S);
    const rib = makeMesh(`cryo_cooling_rib_${i + 1}`, ribGeo, matHardware);
    rib.position.set(0, yRib, 0);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 3. Structural Exo-Cage Stanchions, Saddle Struts & Collar Rings
  const cageTopY = L.cylTopY + 0.08 * S;
  const postH = cageTopY - L.deckY + 0.04 * S;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, postH, 0.085 * S, 0.014 * S, 1, 2.6));
  const collarH = 0.068 * S;
  const collarGeo = makeLatheProfile([
    [L.rTank + 0.06 * S, -collarH * 0.5],
    [L.rTank + 0.16 * S, -collarH * 0.42],
    [L.rTank + 0.16 * S, collarH * 0.42],
    [L.rTank + 0.06 * S, collarH * 0.5]
  ], 16);

  const lowerCollar = markNamedPart(makeMesh('cryo_cage_collar_bot', collarGeo, matFrame));
  lowerCollar.position.set(0, L.cylBotY - 0.02 * S, 0);
  const upperCollar = markNamedPart(makeMesh('cryo_cage_collar_top', collarGeo, matFrame));
  upperCollar.position.set(0, cageTopY - 0.02 * S, 0);
  animGroup.add(lowerCollar, upperCollar);
  collarGeo.dispose();

  const saddleTopY = L.tankBotY + L.domeH * 0.62;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * L.postOffX;
      const pz = sz * L.postOffZ;
      const post = makeMesh(`cryo_cage_post_${tag}`, postGeo, matFrame);
      post.position.set(px, L.deckY + postH * 0.5 - 0.015 * S, pz);
      animGroup.add(post);

      // Diagonal cradle strut bridging plinth to lower tank dome
      makeStrutBetween(
        `cryo_cradle_strut_${tag}`,
        [px * 0.88, L.deckY + 0.01 * S, pz * 0.88],
        [sx * L.rTank * 0.66, saddleTopY, sz * L.rTank * 0.60],
        [0.042 * S, 0.036 * S],
        matFrame,
        { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
      );

      // Upper horizontal tie-brace connecting post to upper collar
      makeStrutBetween(
        `cryo_upper_brace_${tag}`,
        [px, cageTopY - 0.02 * S, pz],
        [sx * (L.rTank + 0.08 * S) * 0.72, cageTopY - 0.02 * S, sz * (L.rTank + 0.08 * S) * 0.72],
        0.028 * S,
        matHardware,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }
  postGeo.dispose();

  // 4. Front Recessed Sight-Glass Bay & Energy/Cryo Core Pivot
  const sightH = Math.min(0.62 * S, L.cylH * 0.58);
  const sightCenterY = L.cylBotY + L.cylH * 0.44;
  const sightBoxGeo = makeRecessedPanel(0.24 * S, sightH + 0.10 * S, 0.15 * S, 0.032 * S, 0.08 * S, 0.012 * S, { upAxis: '+z' });
  const sightHousing = markNamedPart(makeMesh('cryo_sight_housing', sightBoxGeo, matFrame));
  sightHousing.position.set(0, sightCenterY, L.rTank + 0.038 * S);
  animGroup.add(sightHousing);
  sightBoxGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, sightCenterY, L.rTank + 0.072 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const liquidGeo = makeLatheProfile([
    [0, -sightH * 0.46],
    [L.rSight * 0.72, -sightH * 0.46],
    [L.rSight * 0.72, sightH * 0.42],
    [0, sightH * 0.42]
  ], 14);
  corePivot.add(markNamedPart(makeMesh('cryo_liquid_column', liquidGeo, matCryoCore, false)));
  liquidGeo.dispose();

  const glassGeo = makeLatheProfile([
    [0, -sightH * 0.48],
    [L.rSight, -sightH * 0.48],
    [L.rSight, sightH * 0.48],
    [0, sightH * 0.48]
  ], 16);
  const sightGlass = markNamedPart(makeMesh('cryo_sight_glass', glassGeo, matGlass, false));
  sightGlass.position.set(0, sightCenterY, L.rTank + 0.072 * S);
  animGroup.add(sightGlass);
  glassGeo.dispose();

  const tickGeo = new THREE.TorusGeometry(L.rSight + 0.008 * S, 0.007 * S, 6, 14);
  tickGeo.rotateX(Math.PI * 0.5);
  for (let k = -1; k <= 1; k++) {
    const tick = makeMesh(`cryo_sight_ring_${k + 2}`, tickGeo, matHardware);
    tick.position.set(0, sightCenterY + k * sightH * 0.28, L.rTank + 0.072 * S);
    animGroup.add(tick);
  }
  tickGeo.dispose();

  // 5. Front-Right Control Console & Circular Pressure Gauge
  const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.34 * S, 0.16 * S, 0.018 * S, 2, 2.55));
  const consoleBox = markNamedPart(makeMesh('cryo_control_box', consoleGeo, matFrame));
  consoleBox.position.set(0.34 * S, L.deckY + 0.24 * S, L.postOffZ + 0.02 * S);
  animGroup.add(consoleBox);
  consoleGeo.dispose();

  const bezelGeo = makeLatheProfile([
    [0, 0], [L.rGauge * 1.16, 0], [L.rGauge * 1.16, 0.028 * S],
    [L.rGauge * 1.02, 0.036 * S], [0, 0.036 * S]
  ], 18);
  bezelGeo.rotateX(Math.PI * 0.5);
  const gaugeBezel = markNamedPart(makeMesh('cryo_gauge_bezel', bezelGeo, matHardware));
  gaugeBezel.position.set(0.34 * S, L.deckY + 0.28 * S, L.postOffZ + 0.095 * S);
  animGroup.add(gaugeBezel);
  bezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_cryo_pressure_gauge', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#121822';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE6F0';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, Math.PI * 0.85, Math.PI * 1.75);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, Math.PI * 1.75, Math.PI * 2.15);
    ctx2d.stroke();
    ctx2d.fillStyle = '#DCE6F0';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BAR', cx, cy + 44, w * 0.45);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + w * 0.24, cy - h * 0.18);
    ctx2d.stroke();
    ctx2d.fillStyle = '#DCE6F0';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  const gaugeDialSize = L.rGauge * 1.84;
  mountSurfaceDecal('cryo_pressure_gauge_face', gaugeBezel, matGaugeDecal, [gaugeDialSize, gaugeDialSize], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Hero Asymmetry: Left Transfer Conduit + Purge Canister & Right Status Beacon Mast
  const pipeCurve = [
    [-L.rTank * 0.72, L.cylTopY + 0.08 * S, -0.14 * S],
    [-L.postOffX - 0.10 * S, L.cylTopY + 0.02 * S, -0.14 * S],
    [-L.postOffX - 0.14 * S, L.cylBotY + L.cylH * 0.45, -0.10 * S],
    [-L.postOffX - 0.10 * S, L.portY + 0.12 * S, -0.02 * S],
    [-L.rTank * 0.88, L.portY, 0]
  ];
  const transferPipeGeo = makeTaperedTube(pipeCurve, 0.044 * S, 20, 10, { capEnds: true });
  const transferPipe = markNamedPart(makeMesh('cryo_transfer_conduit', transferPipeGeo, matHardware));
  animGroup.add(transferPipe);
  transferPipeGeo.dispose();

  const canisterGeo = makeLatheProfile([
    [0, 0], [L.rCanister * 0.86, 0.015 * S], [L.rCanister, 0.06 * S],
    [L.rCanister, 0.44 * S], [L.rCanister * 0.80, 0.50 * S],
    [L.rCanister * 0.42, 0.54 * S], [0, 0.54 * S]
  ], 14);
  const purgeCanister = markNamedPart(makeMesh('cryo_purge_canister', canisterGeo, matStripe));
  purgeCanister.position.set(-L.postOffX - 0.08 * S, L.deckY + 0.02 * S, -L.postOffZ + 0.14 * S);
  animGroup.add(purgeCanister);
  canisterGeo.dispose();

  makeStrutBetween(
    'cryo_canister_bracket',
    [-L.postOffX, L.deckY + 0.30 * S, -L.postOffZ],
    [-L.postOffX - 0.08 * S, L.deckY + 0.30 * S, -L.postOffZ + 0.14 * S],
    0.024 * S,
    matFrame,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );

  // Right-side telemetry mast + status beacon (strictly outside top rotor sweep)
  const mastX = L.postOffX + 0.04 * S;
  const mastZ = L.postOffZ - 0.04 * S;
  const mastTopY = L.tankTopY + 0.24 * S;
  makeStrutBetween(
    'cryo_beacon_mast',
    [L.postOffX, cageTopY - 0.04 * S, L.postOffZ],
    [mastX, mastTopY, mastZ],
    0.022 * S,
    matFrame,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );
  const beaconCollarGeo = makeLatheProfile([
    [0, 0], [0.058 * S, 0], [0.058 * S, 0.032 * S], [0.044 * S, 0.046 * S], [0, 0.046 * S]
  ], 10);
  const beaconCollar = makeMesh('cryo_beacon_collar', beaconCollarGeo, matHardware);
  beaconCollar.position.set(mastX, mastTopY - 0.01 * S, mastZ);
  const statusBeacon = markNamedPart(makeMesh('cryo_status_beacon', new THREE.SphereGeometry(0.052 * S, 12, 8), matCryoCore, false));
  statusBeacon.position.set(mastX, mastTopY + 0.052 * S, mastZ);
  animGroup.add(beaconCollar, statusBeacon);
  beaconCollarGeo.dispose();

  // 7. Back-3/4 Detail: Heat-Exchanger Radiator Fins & Rear Service Hatch
  const rearFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.cylH * 0.72, 0.11 * S, 0.006 * S, 1, 2.6));
  for (let f = -2; f <= 2; f++) {
    const fin = makeMesh(`cryo_rear_radiator_fin_${f + 3}`, rearFinGeo, matFrame);
    fin.position.set(f * 0.11 * S, L.cylBotY + L.cylH * 0.50, -L.rTank - 0.045 * S);
    animGroup.add(fin);
  }
  rearFinGeo.dispose();

  const rearHatchGeo = makeRecessedPanel(0.46 * S, 0.24 * S, 0.08 * S, 0.032 * S, 0.035 * S, 0.010 * S, { upAxis: '-z' });
  const rearHatch = markNamedPart(makeMesh('cryo_rear_service_hatch', rearHatchGeo, matFrame));
  rearHatch.position.set(0, L.deckY + 0.18 * S, -L.postOffZ - 0.01 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  // 8. Left & Right Flanged Pipe Ports (port_a / port_b)
  const flangeGeo = makeLatheProfile([
    [0, 0], [L.rFlange * 0.62, 0], [L.rFlange * 0.62, 0.20 * S],
    [L.rFlange, 0.20 * S], [L.rFlange, 0.26 * S],
    [L.rFlange * 0.74, 0.26 * S], [L.rFlange * 0.74, 0.275 * S], [0, 0.275 * S]
  ], 16);
  const flangeBoltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.04 * S, 6);
  for (const sgn of [-1, 1]) {
    const sideTag = sgn < 0 ? 'a' : 'b';
    const portMesh = markNamedPart(makeMesh(`cryo_pipe_flange_${sideTag}`, flangeGeo, matHardware));
    portMesh.rotation.z = -sgn * Math.PI * 0.5;
    portMesh.position.set(sgn * (L.portX - 0.26 * S), L.portY, 0);
    animGroup.add(portMesh);

    for (let b = 0; b < 6; b++) {
      const ang = (b / 6) * Math.PI * 2;
      const fb = makeMesh(`cryo_flange_bolt_${sideTag}_${b + 1}`, flangeBoltGeo, matFrame);
      fb.rotation.z = Math.PI * 0.5;
      fb.position.set(
        sgn * (L.portX - 0.03 * S),
        L.portY + Math.cos(ang) * L.rFlange * 0.84,
        Math.sin(ang) * L.rFlange * 0.84
      );
      animGroup.add(fb);
    }
  }
  flangeGeo.dispose();
  flangeBoltGeo.dispose();

  // 9. Top Vent Cowl & Continuous Spinning Cryo-Vent Impeller (rotor_pivot)
  const cowlGeo = makeLatheProfile([
    [L.rRotor + 0.018 * S, 0],
    [L.rRotor + 0.078 * S, 0],
    [L.rRotor + 0.078 * S, 0.045 * S],
    [L.rRotor + 0.056 * S, 0.055 * S],
    [L.rRotor + 0.056 * S, L.cowlH],
    [L.rRotor + 0.018 * S, L.cowlH],
    [L.rRotor + 0.018 * S, 0]
  ], 20);
  const ventCowl = markNamedPart(makeMesh('cryo_vent_cowl', cowlGeo, matFrame));
  ventCowl.position.set(0, L.tankTopY - 0.02 * S, 0);
  animGroup.add(ventCowl);
  cowlGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const hubGeo = makeLatheProfile([
    [0, -0.05 * S], [0.062 * S, -0.05 * S], [0.062 * S, 0.03 * S], [0.038 * S, 0.055 * S], [0, 0.055 * S]
  ], 12);
  rotorPivot.add(markNamedPart(makeMesh('cryo_impeller_hub', hubGeo, matRotorMetal)));
  hubGeo.dispose();

  const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rRotor * 0.78, 0.016 * S, 0.064 * S, 0.004 * S, 1, 2.5));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const blade = makeMesh(`cryo_impeller_blade_${i + 1}`, bladeGeo, matRotorMetal);
    const dist = L.rRotor * 0.54;
    blade.position.set(Math.cos(ang) * dist, 0, Math.sin(ang) * dist);
    blade.rotation.set(0.32, -ang, 0);
    rotorPivot.add(blade);
  }
  bladeGeo.dispose();

  // Protective top vent cross-guard above rotor
  const guardGeo = makeRoundedBox((L.rRotor + 0.055 * S) * 2, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.6);
  const guardA = makeMesh('cryo_vent_guard_a', guardGeo, matHardware);
  guardA.position.set(0, L.tankTopY + L.cowlH - 0.008 * S, 0);
  const guardB = makeMesh('cryo_vent_guard_b', guardGeo, matHardware);
  guardB.position.set(0, L.tankTopY + L.cowlH - 0.008 * S, 0);
  guardB.rotation.y = Math.PI * 0.5;
  animGroup.add(guardA, guardB);
  guardGeo.dispose();

  // 10. Optional Front-Upper Rotary Valve Wheel (Structure Knob)
  if (hasValveWheel) {
    const stemGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.068 * S, 0.05 * S],
      [0.038 * S, 0.05 * S], [0.038 * S, 0.22 * S], [0, 0.22 * S]
    ], 12);
    stemGeo.rotateX(Math.PI * 0.5);
    const valveStem = markNamedPart(makeMesh('cryo_valve_stem', stemGeo, matFrame));
    valveStem.position.set(0, L.valveY, L.rTank - 0.02 * S);
    animGroup.add(valveStem);
    stemGeo.dispose();

    const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [0, L.valveY, L.valveZ], {
      role: 'valve_wheel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] }
    }));
    const rimGeo = new THREE.TorusGeometry(L.rValve, 0.022 * S, 8, 18);
    valvePivot.add(markNamedPart(makeMesh('cryo_valve_rim', rimGeo, matValveMetal)));
    rimGeo.dispose();

    const spokeGeo = makeRoundedBox(L.rValve * 1.92, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.6);
    const sp1 = makeMesh('cryo_valve_spoke_1', spokeGeo, matValveMetal);
    const sp2 = makeMesh('cryo_valve_spoke_2', spokeGeo, matValveMetal);
    sp2.rotation.z = Math.PI * 0.5;
    valvePivot.add(sp1, sp2);
    spokeGeo.dispose();

    const nutGeo = new THREE.CylinderGeometry(0.034 * S, 0.034 * S, 0.038 * S, 6);
    nutGeo.rotateX(Math.PI * 0.5);
    valvePivot.add(makeMesh('cryo_valve_hub_nut', nutGeo, matHardware));
    nutGeo.dispose();
  }

  // 11. Standard Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
  addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
  addSocket('top_vent', animGroup, [0, L.ventTopY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_thruster'] });

  addAutoCollider(skidBase, { name: 'col_cryo_skid_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
  addAutoCollider(vesselMesh, { name: 'col_cryo_vessel', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });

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