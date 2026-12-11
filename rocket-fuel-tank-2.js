// Asset: rocket_fuel_tank | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Cryogenic aerospace propellant tank with rotary vent impeller, shutoff valve, sight-glass, and flanged cryo ports.

export const meta = {
  id: 'rocket_fuel_tank',
  name: 'Rocket Fuel Tank',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'placeable_floor', 'customizable_colorway'],
  sceneTags: ['space', 'rocket', 'fuel_tank', 'cryogenic', 'machinery', 'scifi', 'launchpad'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left flanged cryogenic intake pipe port (-X)',
    port_b: 'Right flanged cryogenic feed pipe port (+X)',
    top_stack: 'Top center of vent shroud cage for sensor mast or beacon attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cryo_white',
      options: ['cryo_white', 'orbital_orange', 'stealth_titanium']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tankHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.15,
      max: 1.85,
      step: 0.05
    },
    bandCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cryo White Propellant Tank',
      values: { colorway: 'cryo_white', accentColor: '', tankHeight: 1.45, bandCount: 3, hasValveWheel: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stealth Reserve',
      values: { colorway: 'stealth_titanium', accentColor: '', tankHeight: 1.15, bandCount: 2, hasValveWheel: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Orbital LOX Tower',
      values: { colorway: 'orbital_orange', accentColor: '', tankHeight: 1.85, bandCount: 4, hasValveWheel: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Pressurized Core',
      values: { colorway: 'cryo_white', accentColor: '#00E5FF', tankHeight: 1.50, bandCount: 3, hasValveWheel: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Clean Booster Tank',
      values: { colorway: 'orbital_orange', accentColor: '#FF9E2C', tankHeight: 1.65, bandCount: 4, hasValveWheel: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cryo_fuel_hose_manifold',
    'orbital_launch_gantry_crane',
    'pressurized_oxygen_sphere',
    'spaceport_telemetry_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cryo_white', 'orbital_orange', 'stealth_titanium'], 'cryo_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tankHeight = clamp(options.tankHeight, 1.15, 1.85, 1.45);
  const bandCount = clampInt(options.bandCount, 2, 4, 3);
  const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tankHeight, bandCount, hasValveWheel, nightMode, scale: S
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
    cryo_white:       { tank: '#E6ECF2', frame: '#363E4A', metal: '#B8C4D0', valve: '#D94343', base: '#272C35', glow: '#00E5FF' },
    orbital_orange:   { tank: '#D96B27', frame: '#343A44', metal: '#C4CCD4', valve: '#F2B83B', base: '#252932', glow: '#FF9E2C' },
    stealth_titanium: { tank: '#4C5666', frame: '#282E38', metal: '#9AA6B5', valve: '#D4A24C', base: '#1E222A', glow: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.cryo_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const baseW = 1.28 * S;
  const baseH = 0.14 * S;
  const baseD = 1.28 * S;
  const rTank = 0.44 * S;
  const tankBotY = baseH + 0.16 * S;
  const barrelH = tankHeight * S;
  const domeH = 0.24 * S;
  const tankTopY = tankBotY + domeH * 0.5 + barrelH + domeH;
  const neckTopY = tankTopY + 0.10 * S;
  const rImpeller = 0.16 * S;
  const portY = tankBotY + domeH * 0.5 + barrelH * 0.22;
  const valveY = tankBotY + domeH * 0.5 + barrelH * 0.26;
  const valveZ = rTank + 0.16 * S;
  const rValve = 0.13 * S;
  const rGauge = 0.085 * S;
  const L = strictLayout({
    S, baseW, baseH, baseD, rTank, tankBotY, barrelH, domeH,
    tankTopY, neckTopY, rImpeller, portY, valveY, valveZ, rValve, rGauge,
    bandCount
  });

  const matBase = makeMat('mat_tank_base', 'stone_mineral', {
    color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
  });
  const matTank = makeMat('mat_tank_shell', 'primary_surface', {
    color: pal.tank, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matFrame = makeMat('mat_tank_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82
  });
  const matMetal = makeMat('mat_tank_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matImpeller = makeMat('mat_tank_impeller', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matValve = makeMat('mat_tank_valve', 'metal_hardware', {
    color: pal.valve, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_z'
  });
  const matGlass = makeMat('mat_tank_glass', 'glass_clear', {
    color: '#A8E4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_tank_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  const matGauge = makeCanvasDecal('mat_tank_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#151A22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF5252';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.25, Math.PI * 0.18);
    ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.74, h * 0.30);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.50);
  }, {
    width: 256, height: 256, clipCircle: true,
    roughness: 0.22, metalness: 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matPlacard = makeCanvasDecal('mat_tank_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#222730';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 22, 0);
      ctx2d.lineTo(x + 22 - 28, 34);
      ctx2d.lineTo(x - 28, 34);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LOX / RP-1', w * 0.5, h * 0.56, w - 48);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('CRYO PRESSURIZED', w * 0.5, h * 0.82, w - 48);
  }, { width: 512, height: 256, roughness: 0.40, metalness: 0.10 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cryo_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tank_shell) matByName.mat_tank_shell.color.set(p.tank);
    if (matByName.mat_tank_frame) matByName.mat_tank_frame.color.set(p.frame);
    if (matByName.mat_tank_metal) matByName.mat_tank_metal.color.set(p.metal);
    if (matByName.mat_tank_impeller) matByName.mat_tank_impeller.color.set(p.metal);
    if (matByName.mat_tank_valve) matByName.mat_tank_valve.color.set(p.valve);
    if (matByName.mat_tank_base) matByName.mat_tank_base.color.set(p.base);
    if (matByName.mat_tank_glow) {
      matByName.mat_tank_glow.color.set(g);
      setDayEmissive(matByName.mat_tank_glow, g, 0.28);
      setNightEmissive(matByName.mat_tank_glow, g, 1.50);
    }
    if (matByName.mat_tank_gauge_decal) {
      setDayEmissive(matByName.mat_tank_gauge_decal, g, 0.20);
      setNightEmissive(matByName.mat_tank_gauge_decal, g, 1.15);
    }
  });

  // 1. Launchpad Skid Plinth & Corner Anchor Pads
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.035 * S, 2, 2.5));
  const skidMesh = markNamedPart(makeMesh('tank_skid_base', skidGeo, matBase));
  skidMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(skidMesh);
  skidGeo.dispose();

  const plinthRingGeo = makeLatheProfile([
    [0, 0], [L.rTank * 1.06, 0], [L.rTank * 1.06, 0.07 * S],
    [L.rTank * 0.94, 0.11 * S], [0, 0.11 * S]
  ], 20);
  const plinthRing = markNamedPart(makeMesh('tank_lower_cradle_ring', plinthRingGeo, matFrame));
  plinthRing.position.set(0, L.baseH - 0.015 * S, 0);
  animGroup.add(plinthRing);
  plinthRingGeo.dispose();

  const padGeo = makeRoundedBox(0.18 * S, 0.05 * S, 0.18 * S, 0.014 * S, 1, 2.5);
  const boltGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.032 * S], [0.018 * S, 0.042 * S], [0, 0.042 * S]], 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cx = sx * (L.baseW * 0.40);
      const cz = sz * (L.baseD * 0.40);
      const pad = makeMesh(`tank_corner_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matFrame);
      pad.position.set(cx, L.baseH + 0.015 * S, cz);
      animGroup.add(pad);

      const bolt = makeMesh(`tank_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
      bolt.position.set(cx, L.baseH + 0.034 * S, cz);
      animGroup.add(bolt);

      makeStrutBetween(
        `tank_cradle_strut_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
        [cx * 0.92, L.baseH + 0.02 * S, cz * 0.92],
        [sx * L.rTank * 0.68, L.tankBotY + L.domeH * 0.5 + 0.14 * S, sz * L.rTank * 0.68],
        [0.042 * S, 0.034 * S],
        matFrame,
        { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }
  padGeo.dispose();
  boltGeo.dispose();

  // 2. Primary Cryogenic Pressure Vessel (Watertight Lathe)
  const vesselPts = [
    [0, L.tankBotY - 0.06 * S],
    [L.rTank * 0.58, L.tankBotY - 0.04 * S],
    [L.rTank * 0.88, L.tankBotY + L.domeH * 0.18],
    [L.rTank, L.tankBotY + L.domeH * 0.52],
    [L.rTank, L.tankBotY + L.domeH * 0.5 + L.barrelH],
    [L.rTank * 0.95, L.tankBotY + L.domeH * 0.5 + L.barrelH + L.domeH * 0.34],
    [L.rTank * 0.74, L.tankBotY + L.domeH * 0.5 + L.barrelH + L.domeH * 0.72],
    [L.rTank * 0.44, L.tankTopY],
    [L.rTank * 0.44, L.neckTopY],
    [0, L.neckTopY]
  ];
  const vesselGeo = makeLatheProfile(vesselPts, 28);
  const vesselMesh = markNamedPart(makeMesh('tank_pressure_vessel', vesselGeo, matTank));
  animGroup.add(vesselMesh);
  vesselGeo.dispose();

  // Structural Reinforcement Hoop Bands (bandCount knob: 2..4)
  const bandH = 0.065 * S;
  const rBand = L.rTank + 0.018 * S;
  const bandGeo = makeLatheProfile([
    [L.rTank - 0.01 * S, -bandH * 0.5],
    [rBand, -bandH * 0.42],
    [rBand + 0.006 * S, 0],
    [rBand, bandH * 0.42],
    [L.rTank - 0.01 * S, bandH * 0.5]
  ], 28);
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const bandYStart = L.tankBotY + L.domeH * 0.5 + 0.12 * S;
  const bandYEnd = L.tankBotY + L.domeH * 0.5 + L.barrelH - 0.10 * S;
  for (let i = 0; i < L.bandCount; i++) {
    const t = L.bandCount === 1 ? 0.5 : i / (L.bandCount - 1);
    const by = bandYStart + (bandYEnd - bandYStart) * t;
    const band = markNamedPart(makeMesh(`tank_hoop_band_${i + 1}`, bandGeo, matMetal));
    band.position.set(0, by, 0);
    animGroup.add(band);

    for (let r = 0; r < 8; r++) {
      const ang = (r / 8) * Math.PI * 2 + Math.PI / 8;
      const riv = makeMesh(`tank_band_${i + 1}_rivet_${r + 1}`, rivetGeo, matFrame);
      riv.position.set(Math.cos(ang) * (rBand + 0.005 * S), by, Math.sin(ang) * (rBand + 0.005 * S));
      animGroup.add(riv);
    }
  }
  bandGeo.dispose();
  rivetGeo.dispose();

  // 3. Top Rotary Cryo-Vent Impeller (gear_pivot) + Protective Shroud Cage
  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.neckTopY + 0.045 * S, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const impGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(10, L.rImpeller, L.rImpeller * 0.62, 0.44),
    0.045 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }
  ));
  impGeo.rotateX(Math.PI * 0.5);
  gearPivot.add(markNamedPart(makeMesh('tank_vent_impeller', impGeo, matImpeller)));
  impGeo.dispose();

  const impHubGeo = makeLatheProfile([[0, -0.04 * S], [0.06 * S, -0.04 * S], [0.06 * S, 0.04 * S], [0.03 * S, 0.06 * S], [0, 0.06 * S]], 12);
  gearPivot.add(makeMesh('tank_impeller_hub', impHubGeo, matFrame));
  impHubGeo.dispose();

  // Protective Shroud Cage strictly outside rImpeller sweep radius
  const rShroud = L.rImpeller + 0.065 * S;
  const shroudTopY = L.neckTopY + 0.14 * S;
  const shroudRingGeo = new THREE.TorusGeometry(rShroud, 0.022 * S, 8, 22);
  shroudRingGeo.rotateX(Math.PI * 0.5);
  const shroudRing = markNamedPart(makeMesh('tank_vent_shroud_ring', shroudRingGeo, matFrame));
  shroudRing.position.set(0, shroudTopY, 0);
  animGroup.add(shroudRing);
  shroudRingGeo.dispose();

  for (let p = 0; p < 4; p++) {
    const a = (p / 4) * Math.PI * 2 + Math.PI * 0.25;
    makeStrutBetween(
      `tank_shroud_post_${p + 1}`,
      [Math.cos(a) * (rShroud - 0.015 * S), L.tankTopY + 0.01 * S, Math.sin(a) * (rShroud - 0.015 * S)],
      [Math.cos(a) * rShroud, shroudTopY, Math.sin(a) * rShroud],
      0.018 * S,
      matMetal,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // Top Shoulder Lifting Lugs (Top-Down Detail)
  const lugGeo = new THREE.TorusGeometry(0.052 * S, 0.014 * S, 8, 14);
  for (const sgn of [-1, 1]) {
    const lug = makeMesh(`tank_lifting_lug_${sgn > 0 ? 'l' : 'r'}`, lugGeo, matMetal);
    lug.position.set(sgn * (L.rTank * 0.66), L.tankTopY - 0.03 * S, 0);
    lug.rotation.y = Math.PI * 0.5;
    animGroup.add(lug);
  }
  lugGeo.dispose();

  // 4. Front Telemetry Manifold, Pressure Gauge, Sight-Glass & Optional Manual Valve Wheel
  const manifoldGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.36 * S, 0.42 * S, 0.20 * S, 0.04 * S, 0.045 * S, 0.014 * S, { upAxis: '+z' }));
  const manifoldMesh = markNamedPart(makeMesh('tank_front_manifold', manifoldGeo, matFrame));
  manifoldMesh.position.set(0, L.valveY, L.rTank + 0.02 * S);
  animGroup.add(manifoldMesh);
  manifoldGeo.dispose();

  // Circular Pressure Gauge Dial Housing (offset upper-left of front manifold)
  const gaugeY = L.valveY + 0.34 * S;
  const gaugeX = -0.18 * S;
  const gaugeZ = L.rTank + 0.055 * S;
  const gaugeCapGeo = makeLatheProfile([
    [0, -0.05 * S], [L.rGauge * 1.12, -0.05 * S], [L.rGauge * 1.12, 0.045 * S],
    [L.rGauge * 1.02, 0.055 * S], [0, 0.055 * S]
  ], 18);
  gaugeCapGeo.rotateX(Math.PI * 0.5);
  const gaugeBody = markNamedPart(makeMesh('tank_pressure_gauge_body', gaugeCapGeo, matMetal));
  gaugeBody.position.set(gaugeX, gaugeY, gaugeZ);
  animGroup.add(gaugeBody);
  gaugeCapGeo.dispose();

  const dialDiam = L.rGauge * 1.82;
  mountSurfaceDecal('tank_pressure_gauge_dial', gaugeBody, matGauge, [dialDiam, dialDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Front Cryogenic Level Sight-Glass (right of centerline, Hero Asymmetry)
  const sightX = 0.24 * S;
  const sightBotY = L.tankBotY + L.domeH * 0.5 + 0.22 * S;
  const sightTopY = L.tankBotY + L.domeH * 0.5 + L.barrelH - 0.16 * S;
  const sightH = sightTopY - sightBotY;
  const sightMidY = (sightBotY + sightTopY) * 0.5;
  const sightZ = L.rTank + 0.065 * S;

  const capFittingGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.05 * S], [0.038 * S, 0.06 * S], [0, 0.06 * S]], 12);
  const sightCapBot = makeMesh('tank_sight_cap_bot', capFittingGeo, matMetal);
  sightCapBot.position.set(sightX, sightBotY - 0.03 * S, sightZ);
  const sightCapTop = makeMesh('tank_sight_cap_top', capFittingGeo, matMetal);
  sightCapTop.rotation.x = Math.PI;
  sightCapTop.position.set(sightX, sightTopY + 0.03 * S, sightZ);
  animGroup.add(sightCapBot, sightCapTop);
  capFittingGeo.dispose();

  makeStrutBetween('tank_sight_bridge_bot', [sightX * 0.85, sightBotY, L.rTank - 0.04 * S], [sightX, sightBotY, sightZ], 0.024 * S, matFrame, { embed: 0.015 * S, parent: animGroup });
  makeStrutBetween('tank_sight_bridge_top', [sightX * 0.85, sightTopY, L.rTank - 0.04 * S], [sightX, sightTopY, sightZ], 0.024 * S, matFrame, { embed: 0.015 * S, parent: animGroup });

  const fuelColGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, sightH * 0.76], [0, sightH * 0.76]], 12);
  const fuelCol = markNamedPart(makeMesh('tank_fuel_level_column', fuelColGeo, matGlow, false));
  fuelCol.position.set(sightX, sightBotY + 0.01 * S, sightZ);
  animGroup.add(fuelCol);
  fuelColGeo.dispose();

  const glassTubeGeo = new THREE.CylinderGeometry(0.036 * S, 0.036 * S, sightH, 14, 1, false);
  const glassTube = markNamedPart(makeMesh('tank_sight_glass_tube', glassTubeGeo, matGlass, false));
  glassTube.position.set(sightX, sightMidY, sightZ);
  animGroup.add(glassTube);
  glassTubeGeo.dispose();

  // Optional Front Manual Shutoff Valve Wheel (rotor_pivot)
  if (hasValveWheel) {
    const stemGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.09 * S], [0.028 * S, 0.12 * S], [0, 0.12 * S]], 12);
    stemGeo.rotateX(Math.PI * 0.5);
    const stem = makeMesh('tank_valve_stem', stemGeo, matMetal);
    stem.position.set(0, L.valveY, L.rTank + 0.07 * S);
    animGroup.add(stem);
    stemGeo.dispose();

    const valvePivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.valveY, L.valveZ + 0.045 * S], {
      role: 'valve_wheel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] }
    }));
    const vRimGeo = new THREE.TorusGeometry(L.rValve, 0.022 * S, 8, 18);
    valvePivot.add(markNamedPart(makeMesh('tank_valve_wheel_rim', vRimGeo, matValve)));
    vRimGeo.dispose();

    const vSpokeGeo = makeRoundedBox(L.rValve * 1.92, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.5);
    for (let s = 0; s < 3; s++) {
      const sp = makeMesh(`tank_valve_spoke_${s + 1}`, vSpokeGeo, matValve);
      sp.rotation.z = (s * Math.PI) / 3;
      valvePivot.add(sp);
    }
    vSpokeGeo.dispose();

    const vHubGeo = makeLatheProfile([[0, -0.025 * S], [0.036 * S, -0.025 * S], [0.036 * S, 0.028 * S], [0, 0.028 * S]], 10);
    vHubGeo.rotateX(Math.PI * 0.5);
    valvePivot.add(makeMesh('tank_valve_hub', vHubGeo, matMetal));
    vHubGeo.dispose();
  }

  // 5. Twin Flanged Cryo Pipe Ports (Left -X / Right +X)
  const flangeGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.095 * S, 0.14 * S],
    [0.145 * S, 0.14 * S], [0.145 * S, 0.185 * S], [0.08 * S, 0.185 * S], [0, 0.185 * S]
  ], 16);
  for (const sgn of [-1, 1]) {
    const portMesh = markNamedPart(makeMesh(`tank_cryo_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matMetal));
    portMesh.rotation.z = -sgn * Math.PI * 0.5;
    portMesh.position.set(sgn * (L.rTank - 0.03 * S), L.portY, 0);
    animGroup.add(portMesh);
  }
  flangeGeo.dispose();

  // 6. Asymmetric External Cryo Conduit (+X) & Shoulder Status Beacon (-X)
  const conduitPts = [
    [L.rTank * 0.72, L.tankTopY - 0.10 * S, 0.08 * S],
    [L.rTank + 0.12 * S, L.tankTopY - 0.18 * S, 0.10 * S],
    [L.rTank + 0.12 * S, L.portY + 0.24 * S, 0.10 * S],
    [L.rTank - 0.02 * S, L.portY + 0.18 * S, 0.06 * S]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, 0.032 * S, 18, 10, { capEnds: true });
  animGroup.add(markNamedPart(makeMesh('tank_external_conduit', conduitGeo, matMetal)));
  conduitGeo.dispose();

  const clampGeo = makeRoundedBox(0.11 * S, 0.045 * S, 0.09 * S, 0.01 * S, 1, 2.5);
  for (const [ci, cy] of [[1, L.tankBotY + L.domeH * 0.5 + L.barrelH * 0.72], [2, L.portY + 0.34 * S]]) {
    const cl = makeMesh(`tank_conduit_clamp_${ci}`, clampGeo, matFrame);
    cl.position.set(L.rTank + 0.06 * S, cy, 0.09 * S);
    animGroup.add(cl);
  }
  clampGeo.dispose();

  const beaconX = -L.rTank * 0.62;
  const beaconY = L.tankTopY - 0.06 * S;
  const beaconBase = makeMesh('tank_beacon_base', makeLatheProfile([[0, 0], [0.065 * S, 0], [0.065 * S, 0.04 * S], [0.048 * S, 0.055 * S], [0, 0.055 * S]], 12), matFrame);
  beaconBase.position.set(beaconX, beaconY, 0.16 * S);
  const beaconBulb = markNamedPart(makeMesh('tank_status_beacon', new THREE.SphereGeometry(0.052 * S, 12, 8), matGlow, false));
  beaconBulb.position.set(beaconX, beaconY + 0.072 * S, 0.16 * S);
  animGroup.add(beaconBase, beaconBulb);

  // 7. Back-3/4 Polish: Thermal Radiator Fin Stack, Hazard Placard & Rear Ladder
  const placardPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.22 * S, 0.05 * S, 0.010 * S, 1, 2.6));
  const placardPlate = markNamedPart(makeMesh('tank_rear_placard_plate', placardPlateGeo, matFrame));
  placardPlate.position.set(0, L.tankBotY + L.domeH * 0.5 + L.barrelH * 0.66, -(L.rTank + 0.012 * S));
  animGroup.add(placardPlate);
  placardPlateGeo.dispose();

  mountSurfaceDecal('tank_rear_hazard_stencil', placardPlate, matPlacard, [0.38 * S, 0.18 * S], {
    face: '-z',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const finGeo = makeRoundedBox(0.46 * S, 0.028 * S, 0.09 * S, 0.007 * S, 1, 2.5);
  const finBaseY = L.tankBotY + L.domeH * 0.5 + L.barrelH * 0.16;
  for (let f = 0; f < 4; f++) {
    const fin = makeMesh(`tank_radiator_fin_${f + 1}`, finGeo, matFrame);
    fin.position.set(0, finBaseY + f * 0.085 * S, -(L.rTank + 0.018 * S));
    animGroup.add(fin);
  }
  finGeo.dispose();

  // Rear-Left Service Ladder Rails & Rungs
  const ladBotY = L.baseH + 0.06 * S;
  const ladTopY = L.tankBotY + L.domeH * 0.5 + L.barrelH * 0.88;
  const ladZ = -(L.rTank + 0.075 * S);
  for (const [ri, rx] of [[1, -0.34 * S], [2, -0.18 * S]]) {
    makeStrutBetween(`tank_ladder_rail_${ri}`, [rx, ladBotY, ladZ], [rx, ladTopY, ladZ], 0.014 * S, matMetal, { embed: 0.015 * S, radialSeg: 6, parent: animGroup });
    makeStrutBetween(`tank_ladder_tie_bot_${ri}`, [rx, ladBotY + 0.18 * S, -(L.rTank - 0.03 * S)], [rx, ladBotY + 0.18 * S, ladZ], 0.012 * S, matFrame, { embed: 0.012 * S, radialSeg: 6, parent: animGroup });
    makeStrutBetween(`tank_ladder_tie_top_${ri}`, [rx, ladTopY - 0.12 * S, -(L.rTank - 0.03 * S)], [rx, ladTopY - 0.12 * S, ladZ], 0.012 * S, matFrame, { embed: 0.012 * S, radialSeg: 6, parent: animGroup });
  }
  const rungCount = 5;
  for (let k = 0; k < rungCount; k++) {
    const ry = ladBotY + 0.16 * S + (k / (rungCount - 1)) * (ladTopY - ladBotY - 0.30 * S);
    makeStrutBetween(`tank_ladder_rung_${k + 1}`, [-0.34 * S, ry, ladZ], [-0.18 * S, ry, ladZ], 0.011 * S, matMetal, { embed: 0.008 * S, radialSeg: 6, parent: animGroup });
  }

  // 8. Standard Hardware Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [-(L.rTank + 0.155 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.rTank + 0.155 * S, L.portY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_stack', animGroup, [0, shroudTopY + 0.022 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(skidMesh, { name: 'col_tank_skid', type: 'box', parentNode: animGroup, layer: 'mechanism' });
  addAutoCollider(vesselMesh, { name: 'col_tank_vessel', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'mechanism' });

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