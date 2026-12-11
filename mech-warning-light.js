// Asset: mech_warning_light | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (Y-axis strobe rotor)
// Industrial mech hangar rotating beacon with armored roll-cage, Fresnel dome & optional klaxon

export const meta = {
  id: 'mech_warning_light',
  name: 'Mech Hangar Warning Light',
  pack: 'factory_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'status_beacon', 'customizable_colorway'],
  sceneTags: ['mech', 'warning_light', 'beacon', 'siren', 'hangar', 'factory', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Right-side armored conduit flange for power cable or pipe hookup',
    port_b: 'Left-side armored conduit flange for daisy-chaining hangar beacons',
    vfx_emitter: 'Dome apex emitter for volumetric strobe flare or alarm status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_amber',
      options: ['hazard_amber', 'crimson_alert', 'tactical_cyan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    domeHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.46,
      step: 0.02
    },
    cageRibCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasSideSiren: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Hazard Amber Hangar Beacon',
      values: { colorway: 'hazard_amber', accentColor: '', domeHeight: 0.34, cageRibCount: 4, hasSideSiren: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Deck Strobe',
      values: { colorway: 'crimson_alert', accentColor: '', domeHeight: 0.26, cageRibCount: 3, hasSideSiren: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy 6-Rib Gantry Siren',
      values: { colorway: 'hazard_amber', accentColor: '', domeHeight: 0.46, cageRibCount: 6, hasSideSiren: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Red Alert Lockdown Strobe',
      values: { colorway: 'crimson_alert', accentColor: '#FF3B6B', domeHeight: 0.36, cageRibCount: 4, hasSideSiren: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tactical Cyan Tall Beacon',
      values: { colorway: 'tactical_cyan', accentColor: '#00E5FF', domeHeight: 0.40, cageRibCount: 5, hasSideSiren: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'mech_hangar_gantry',
    'industrial_power_conduit',
    'hydraulic_dock_clamp',
    'hangar_control_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_amber', 'crimson_alert', 'tactical_cyan'], 'hazard_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const domeHeight = clamp(options.domeHeight, 0.26, 0.46, 0.34);
  const cageRibCount = clampInt(options.cageRibCount, 3, 6, 4);
  const hasSideSiren = options.hasSideSiren !== undefined ? Boolean(options.hasSideSiren) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, domeHeight, cageRibCount, hasSideSiren, nightMode, scale: S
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
    hazard_amber:  { armor: '#3D444E', frame: '#D4A24C', rubber: '#23272F', glow: '#FF9E2C', glass: '#FFB347' },
    crimson_alert: { armor: '#363C46', frame: '#B8C4D0', rubber: '#1F232A', glow: '#FF3B6B', glass: '#FF5A7A' },
    tactical_cyan: { armor: '#2E3B46', frame: '#9EB2C4', rubber: '#20262E', glow: '#00E5FF', glass: '#5CE6FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_amber;
  const glowHex = resolveHex(accentColor, pal.glow);
  const glassHex = resolveHex(accentColor, pal.glass);

  const plinthH = 0.068 * S;
  const rPlinth = 0.35 * S;
  const baseW = 0.52 * S;
  const baseH = 0.24 * S;
  const baseD = 0.52 * S;
  const baseCenterY = plinthH - 0.012 * S + baseH * 0.5;
  const baseTopY = plinthH - 0.012 * S + baseH;
  const collarH = 0.072 * S;
  const rCollar = 0.245 * S;
  const collarBaseY = baseTopY - 0.010 * S;
  const collarTopY = collarBaseY + collarH;
  const domeH = domeHeight * S;
  const rDome = 0.192 * S;
  const rCage = rDome + 0.032 * S;
  const rTopCap = 0.142 * S;
  const topCapY = collarTopY + domeH - 0.014 * S;
  const portY = plinthH + baseH * 0.44;
  const rFlange = 0.068 * S;
  const L = strictLayout({
    S, plinthH, rPlinth, baseW, baseH, baseD, baseCenterY, baseTopY,
    collarH, rCollar, collarBaseY, collarTopY, domeH, rDome, rCage,
    rTopCap, topCapY, portY, rFlange, cageRibCount, hasSideSiren
  });

  const matRubber = makeMat('mat_warn_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
  });
  const matArmor = makeMat('mat_warn_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
  });
  const matFrame = makeMat('mat_warn_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal'
  });
  const matChrome = makeMat('mat_warn_chrome', 'metal_hardware', {
    color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matCore = makeMat('mat_warn_core', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08, aoAxis: 'radial_y',
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.34,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.34,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_warn_glass', 'glass_clear', {
    color: glassHex, roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false,
    clearcoat: 0.85, clearcoatRoughness: 0.08, renderOrder: 4
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
    const gHex = rHex(applied.accentColor, p.glow);
    const glHex = rHex(applied.accentColor, p.glass);
    if (matByName.mat_warn_rubber) matByName.mat_warn_rubber.color.set(p.rubber);
    if (matByName.mat_warn_armor) matByName.mat_warn_armor.color.set(p.armor);
    if (matByName.mat_warn_frame) matByName.mat_warn_frame.color.set(p.frame);
    if (matByName.mat_warn_glass) matByName.mat_warn_glass.color.set(glHex);
    if (matByName.mat_warn_core) {
      matByName.mat_warn_core.color.set(gHex);
      setDayEmissive(matByName.mat_warn_core, gHex, 0.34);
      setNightEmissive(matByName.mat_warn_core, gHex, 1.65);
    }
  });

  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 + Math.PI / 8;
    octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
  }
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.012 * S, {
    axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('warn_rubber_plinth', plinthGeo, matRubber));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.032 * S, 0.052 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`warn_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matFrame);
      bolt.position.set(sx * (L.rPlinth * 0.68), L.plinthH + 0.006 * S, sz * (L.rPlinth * 0.68));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.036 * S, 2, roleProfile.smoothness || 2.55, 0.90));
  const housingMesh = markNamedPart(makeMesh('warn_base_housing', housingGeo, matArmor));
  housingMesh.position.set(0, L.baseCenterY, 0);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  const frontBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.115 * S, 0.024 * S, 0.008 * S, 1, 2.6));
  const frontBezel = markNamedPart(makeMesh('warn_front_bezel', frontBezelGeo, matFrame));
  frontBezel.position.set(0, L.baseCenterY - 0.012 * S, L.baseD * 0.485);
  animGroup.add(frontBezel);
  frontBezelGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_warn_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E222A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 14, 0);
      ctx2d.lineTo(x + 14 - h * 0.42, h * 0.42);
      ctx2d.lineTo(x - h * 0.42, h * 0.42);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#161920';
    ctx2d.fillRect(8, h * 0.44, w - 16, h * 0.48);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MECH BAY // CAUTION', w * 0.5, h * 0.69, w - 28);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('warn_front_hazard_plate', frontBezel, matHazardDecal, [0.285 * S, 0.090 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const ledGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const [idx, lx] of [[1, -0.175 * S], [2, 0.175 * S]]) {
    const led = makeMesh(`warn_status_led_${idx}`, ledGeo, matCore, false);
    led.position.set(lx, L.baseCenterY + 0.068 * S, L.baseD * 0.472);
    animGroup.add(led);
  }
  ledGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.022 * S, 0.044 * S, 0.006 * S, 1, 2.5));
  for (let f = 0; f < 3; f++) {
    const fin = makeMesh(`warn_rear_fin_${f + 1}`, finGeo, matFrame);
    fin.position.set(0, L.plinthH + 0.045 * S + f * 0.056 * S, -L.baseD * 0.49);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const matRearPlate = makeCanvasDecal('mat_warn_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#202630';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9EB2C4';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UNIT-07 // 240V', w * 0.5, h * 0.50, w - 32);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.24 });
  mountSurfaceDecal('warn_rear_spec_plate', housingMesh, matRearPlate, [0.22 * S, 0.072 * S], {
    face: '-z', offsetUV: [0, 0.075 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const flangeGeo = makeLatheProfile([
    [0, 0], [L.rFlange * 1.18, 0], [L.rFlange * 1.18, 0.026 * S],
    [L.rFlange * 0.78, 0.026 * S], [L.rFlange * 0.78, 0.095 * S],
    [L.rFlange * 0.96, 0.095 * S], [L.rFlange * 0.96, 0.115 * S], [0, 0.115 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const flange = markNamedPart(makeMesh(`warn_conduit_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame));
    flange.rotation.z = -sgn * Math.PI * 0.5;
    flange.position.set(sgn * (L.baseW * 0.475), L.portY, 0);
    animGroup.add(flange);
  }
  flangeGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [L.rCollar, 0], [L.rCollar, L.collarH * 0.55],
    [L.rCollar * 0.90, L.collarH * 0.80], [L.rCollar * 0.88, L.collarH],
    [0, L.collarH]
  ], 20);
  const collarMesh = markNamedPart(makeMesh('warn_beacon_collar', collarGeo, matArmor));
  collarMesh.position.set(0, L.collarBaseY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.collarTopY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 72, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const turntableGeo = makeLatheProfile([
    [0, -0.010 * S], [0.132 * S, -0.010 * S], [0.132 * S, 0.024 * S],
    [0.105 * S, 0.032 * S], [0, 0.032 * S]
  ], 16);
  rotorPivot.add(markNamedPart(makeMesh('warn_rotor_turntable', turntableGeo, matChrome)));
  turntableGeo.dispose();

  const spindleH = L.domeH * 0.72;
  const spindleGeo = makeLatheProfile([
    [0, 0.015 * S], [0.030 * S, 0.015 * S], [0.026 * S, spindleH], [0, spindleH]
  ], 12);
  rotorPivot.add(makeMesh('warn_rotor_spindle', spindleGeo, matChrome));
  spindleGeo.dispose();

  const bulbGeo = makeLatheProfile([
    [0, 0.032 * S], [0.044 * S, 0.032 * S], [0.052 * S, L.domeH * 0.36],
    [0.046 * S, L.domeH * 0.62], [0.024 * S, L.domeH * 0.70], [0, L.domeH * 0.72]
  ], 14);
  rotorPivot.add(markNamedPart(makeMesh('warn_halogen_core', bulbGeo, matCore, false)));
  bulbGeo.dispose();

  const dishGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.domeH * 0.44, 0.028 * S, 0.008 * S, 1, 2.4));
  const lensGeo = new THREE.CylinderGeometry(0.044 * S, 0.034 * S, 0.024 * S, 12);
  lensGeo.rotateX(Math.PI * 0.5);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'f' : 'b';
    const dish = makeMesh(`warn_reflector_cup_${tag}`, dishGeo, matChrome);
    dish.position.set(0, L.domeH * 0.40, sgn * 0.068 * S);
    rotorPivot.add(dish);

    const lens = makeMesh(`warn_beam_lens_${tag}`, lensGeo, matCore, false);
    lens.position.set(0, L.domeH * 0.40, sgn * 0.088 * S);
    rotorPivot.add(lens);
  }
  dishGeo.dispose();
  lensGeo.dispose();

  const domeProfile = [
    [0, -0.012 * S],
    [L.rDome, -0.012 * S],
    [L.rDome, L.domeH * 0.22],
    [L.rDome * 1.03, L.domeH * 0.25],
    [L.rDome * 0.99, L.domeH * 0.28],
    [L.rDome * 0.99, L.domeH * 0.48],
    [L.rDome * 1.02, L.domeH * 0.51],
    [L.rDome * 0.97, L.domeH * 0.54],
    [L.rDome * 0.95, L.domeH * 0.74],
    [L.rDome * 0.84, L.domeH * 0.89],
    [L.rDome * 0.62, L.domeH * 0.97],
    [0, L.domeH]
  ];
  const domeGeo = makeLatheProfile(domeProfile, 24);
  const domeMesh = markNamedPart(makeMesh('warn_fresnel_dome', domeGeo, matGlass, false));
  domeMesh.position.set(0, L.collarTopY, 0);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0], [L.rTopCap, 0], [L.rTopCap * 0.96, 0.032 * S],
    [L.rTopCap * 0.72, 0.056 * S], [0, 0.058 * S]
  ], 18);
  const capMesh = markNamedPart(makeMesh('warn_armor_cap', capGeo, matArmor));
  capMesh.position.set(0, L.topCapY, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const apexLed = makeMesh('warn_apex_led', new THREE.CylinderGeometry(0.036 * S, 0.042 * S, 0.018 * S, 12), matCore, false);
  apexLed.position.set(0, L.topCapY + 0.056 * S, 0);
  animGroup.add(apexLed);

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.022 * S, 0.005 * S, 1, 2.5));
  for (const sgn of [-1, 1]) {
    const lug = makeMesh(`warn_cap_lug_${sgn > 0 ? 'l' : 'r'}`, lugGeo, matFrame);
    lug.position.set(sgn * (L.rTopCap * 0.62), L.topCapY + 0.052 * S, 0);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const hoopGeo = new THREE.TorusGeometry(L.rCage, 0.013 * S, 8, 24);
  hoopGeo.rotateX(Math.PI * 0.5);
  const hoopMesh = markNamedPart(makeMesh('warn_cage_hoop', hoopGeo, matFrame));
  hoopMesh.position.set(0, L.collarTopY + L.domeH * 0.50, 0);
  animGroup.add(hoopMesh);
  hoopGeo.dispose();

  for (let i = 0; i < L.cageRibCount; i++) {
    const ang = (i * Math.PI * 2) / L.cageRibCount + Math.PI / L.cageRibCount;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const pts = [
      [ca * (L.rCollar - 0.018 * S), L.collarTopY - 0.022 * S, sa * (L.rCollar - 0.018 * S)],
      [ca * L.rCage, L.collarTopY + L.domeH * 0.16, sa * L.rCage],
      [ca * L.rCage, L.collarTopY + L.domeH * 0.54, sa * L.rCage],
      [ca * (L.rCage * 0.90), L.collarTopY + L.domeH * 0.86, sa * (L.rCage * 0.90)],
      [ca * (L.rTopCap - 0.020 * S), L.topCapY + 0.022 * S, sa * (L.rTopCap - 0.020 * S)]
    ];
    const ribGeo = makeTaperedTube(pts, 0.015 * S, 14, 6, { profile: 'rect', aspect: 1.35 });
    const ribMesh = makeMesh(`warn_cage_rib_${i + 1}`, ribGeo, matFrame);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  let sirenBox = null;
  if (L.hasSideSiren) {
    const jx = L.baseW * 0.5 + 0.115 * S;
    const jy = L.baseCenterY + 0.045 * S;
    const jz = -0.02 * S;
    const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.17 * S, 0.19 * S, 0.018 * S, 2, 2.6));
    sirenBox = markNamedPart(makeMesh('warn_siren_jbox', jBoxGeo, matArmor));
    sirenBox.position.set(jx, jy, jz);
    animGroup.add(sirenBox);
    jBoxGeo.dispose();

    makeStrutBetween('warn_siren_strut_a', [L.baseW * 0.44, jy + 0.03 * S, jz], [jx - 0.05 * S, jy + 0.03 * S, jz], 0.018 * S, matFrame, { parent: animGroup });
    makeStrutBetween('warn_siren_strut_b', [L.baseW * 0.44, jy - 0.04 * S, jz], [jx - 0.05 * S, jy - 0.04 * S, jz], 0.018 * S, matFrame, { parent: animGroup });

    const gaugeBezelGeo = makeLatheProfile([
      [0, 0], [0.054 * S, 0], [0.054 * S, 0.020 * S], [0.046 * S, 0.022 * S], [0, 0.022 * S]
    ], 16);
    gaugeBezelGeo.rotateZ(-Math.PI * 0.5);
    const gaugeBezel = makeMesh('warn_voltage_bezel', gaugeBezelGeo, matFrame);
    gaugeBezel.position.set(jx + 0.068 * S, jy, jz);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const matGauge = makeCanvasDecal('mat_warn_voltage_gauge', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#181C24';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#DCE4EC';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 12;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.5);
      ctx2d.lineTo(w * 0.76, h * 0.28);
      ctx2d.stroke();
    }, {
      width: 256, height: 256, clipCircle: true,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('warn_voltage_dial', gaugeBezel, matGauge, [0.084 * S, 0.084 * S], {
      face: '+x', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const hornY = jy + 0.145 * S;
    const hornGeo = makeLatheProfile([
      [0, -0.055 * S], [0.036 * S, -0.055 * S], [0.042 * S, -0.015 * S],
      [0.062 * S, 0.040 * S], [0.092 * S, 0.082 * S], [0.078 * S, 0.082 * S],
      [0.032 * S, 0.025 * S], [0, 0.025 * S]
    ], 16);
    hornGeo.rotateX(Math.PI * 0.5);
    const hornMesh = markNamedPart(makeMesh('warn_klaxon_horn', hornGeo, matFrame));
    hornMesh.position.set(jx + 0.012 * S, hornY, jz + 0.02 * S);
    animGroup.add(hornMesh);
    hornGeo.dispose();

    makeStrutBetween('warn_klaxon_neck', [jx, jy + 0.065 * S, jz], [jx + 0.012 * S, hornY - 0.02 * S, jz + 0.01 * S], 0.020 * S, matArmor, { parent: animGroup });
  }

  addSocket('port_a', animGroup, [-(L.baseW * 0.475 + 0.115 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.baseW * 0.475 + 0.115 * S, L.portY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('vfx_emitter', animGroup, [0, L.topCapY + 0.068 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinthMesh, housingMesh, collarMesh, domeMesh, capMesh], {
    name: 'col_warning_light_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  if (sirenBox) {
    addAutoCollider(sirenBox, {
      name: 'col_side_siren',
      type: 'box',
      parentNode: animGroup,
      layer: 'mechanism'
    });
  }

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