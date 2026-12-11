// Asset: mech_cockpit_hatch | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Armored hinged mech cockpit access hatch with recessed pilot bay, coupled hydraulic struts, and tactical sensor pod.
// Rig: hinge_mechanism (lid_pivot, core_pivot, look_at_pair pistons) | Pivot: bottom-center | Align: bottom-only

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
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_trigger', 'customizable_colorway'],
  sceneTags: ['mech', 'cockpit', 'hatch', 'scifi', 'industrial', 'trigger', 'hangar'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed cockpit bay for pilot gear, power cell, or status VFX',
    top_stack: 'Top armor deck of hatch lid for stacking beacons, crates, or tactical sensors',
    slot_1: 'Front-right external deck port for tether cable or keycard trigger module'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vanguard_slate',
      options: ['vanguard_slate', 'hazard_ochre', 'orbital_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hatchWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.90,
      max: 1.36,
      step: 0.06
    },
    hasSensorPod: {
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
      label: 'Vanguard Slate Hatch',
      values: { colorway: 'vanguard_slate', accentColor: '', hatchWidth: 1.12, hasSensorPod: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Service Hatch',
      values: { colorway: 'hazard_ochre', accentColor: '', hatchWidth: 0.90, hasSensorPod: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Titan Cockpit Hatch',
      values: { colorway: 'orbital_white', accentColor: '', hatchWidth: 1.36, hasSensorPod: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Hangar Active Hatch',
      values: { colorway: 'vanguard_slate', accentColor: '#00E5FF', hatchWidth: 1.18, hasSensorPod: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Flush Cargo Hatch',
      values: { colorway: 'hazard_ochre', accentColor: '#FF9E2C', hatchWidth: 1.24, hasSensorPod: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'mech_power_cell_crate',
    'hangar_access_console',
    'hydraulic_floor_vent',
    'tactical_warning_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    buildTelescopingPiston,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vanguard_slate', 'hazard_ochre', 'orbital_white'], 'vanguard_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hatchWidth = clamp(options.hatchWidth, 0.90, 1.36, 1.12);
  const hasSensorPod = options.hasSensorPod !== undefined ? Boolean(options.hasSensorPod) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hatchWidth, hasSensorPod, openAmount, nightMode, scale: scaleVal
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
    vanguard_slate: {
      armor: '#525E6E',
      frame: '#333A44',
      steel: '#A8B5C4',
      caution: '#E69F2A',
      rubber: '#272C33',
      glass: '#6FC8E8',
      glow: '#00E5FF',
      seat: '#454C56'
    },
    hazard_ochre: {
      armor: '#C8842E',
      frame: '#3A3E45',
      steel: '#B2BDC8',
      caution: '#D94336',
      rubber: '#26282C',
      glass: '#84D4F2',
      glow: '#FF9E2C',
      seat: '#4A433B'
    },
    orbital_white: {
      armor: '#DDE5EE',
      frame: '#3D4654',
      steel: '#9AA8B8',
      caution: '#E05A2B',
      rubber: '#2B313B',
      glass: '#64C2E8',
      glow: '#38BDF8',
      seat: '#3B4452'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vanguard_slate;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = hatchWidth * S;
  const baseH = 0.44 * S;
  const baseD = 0.92 * S;
  const plinthH = 0.055 * S;
  const wallT = 0.088 * S;
  const wellDepth = baseH * 0.74;
  const rimY = plinthH + baseH;
  const wellFloorY = rimY - wellDepth;
  const lidW = baseW * 0.94;
  const lidD = baseD * 0.92;
  const lidH = 0.14 * S;
  const lidDomeH = 0.095 * S;
  const lidHingeY = rimY + 0.014 * S;
  const lidHingeZ = -baseD * 0.45;
  const maxOpenRad = 1.22;
  const openRad = openAmount * maxOpenRad;
  const smoothness = roleProfile ? roleProfile.smoothness : 2.45;

  const L = strictLayout({
    S, baseW, baseH, baseD, plinthH, wallT, wellDepth, rimY, wellFloorY,
    lidW, lidD, lidH, lidDomeH, lidHingeY, lidHingeZ, maxOpenRad, openRad,
    smoothness, hasSensorPod
  });

  const matArmor = makeMat('mat_hatch_armor', 'primary_surface', {
    color: pal.armor,
    roughness: 0.44,
    metalness: 0.18,
    hdrMetalness: 0.36,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matFrame = makeMat('mat_hatch_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.62,
    metalness: 0.22,
    hdrMetalness: 0.45,
    microTexture: true,
    microKind: 'carbon_weave',
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_hatch_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matChrome = makeMat('mat_hatch_chrome', 'metal_hardware', {
    color: '#D4DEE8',
    roughness: 0.18,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_hatch_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matCaution = makeMat('mat_hatch_caution', 'cloth_accent', {
    color: pal.caution,
    roughness: 0.48,
    metalness: 0.08
  });
  const matSeat = makeMat('mat_hatch_seat', 'cloth_accent', {
    color: pal.seat,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'leather'
  });
  const matGlass = makeMat('mat_hatch_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.12,
    metalness: 0.24,
    transparent: true,
    opacity: 0.62,
    depthWrite: false
  });
  const matGlow = makeMat('mat_hatch_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vanguard_slate;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hatch_armor) matByName.mat_hatch_armor.color.set(p.armor);
    if (matByName.mat_hatch_frame) matByName.mat_hatch_frame.color.set(p.frame);
    if (matByName.mat_hatch_steel) matByName.mat_hatch_steel.color.set(p.steel);
    if (matByName.mat_hatch_rubber) matByName.mat_hatch_rubber.color.set(p.rubber);
    if (matByName.mat_hatch_caution) matByName.mat_hatch_caution.color.set(p.caution);
    if (matByName.mat_hatch_seat) matByName.mat_hatch_seat.color.set(p.seat);
    if (matByName.mat_hatch_glass) matByName.mat_hatch_glass.color.set(p.glass);
    if (matByName.mat_hatch_glow) {
      matByName.mat_hatch_glow.color.set(gHex);
      setDayEmissive(matByName.mat_hatch_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_hatch_glow, gHex, 1.45);
    }
  });

  // 1. Primary Bulkhead Plinth & Hollow Cockpit Coaming
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.09 * S, L.plinthH, L.baseD + 0.09 * S, 0.016 * S, {
    segments: 2, smoothness: L.smoothness
  }));
  const plinthMesh = markNamedPart(makeMesh('hatch_plinth', plinthGeo, matFrame));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const coamingGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.wellDepth, 0.022 * S, { upAxis: '+y' });
  const coamingMesh = markNamedPart(makeMesh('hatch_coaming', coamingGeo, matArmor));
  coamingMesh.position.set(0, L.plinthH + L.baseH * 0.5, 0);
  animGroup.add(coamingMesh);
  coamingGeo.dispose();

  // Perimeter anchor bolts on plinth flange
  const rBolt = 0.016 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt * 1.15, 0.022 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 0, 1]) {
      const bolt = makeMesh(`hatch_plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz + 1}`, boltGeo, matSteel);
      bolt.position.set(sx * (L.baseW * 0.5 + 0.024 * S), L.plinthH + 0.006 * S, sz * (L.baseD * 0.42));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 4 Heavy Corner Armor Gussets & Rubber Bumpers
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.baseH * 0.92, 0.088 * S, 0.016 * S, {
    segments: 2, smoothness: 2.5, taper: 0.88
  }));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const gusset = makeMesh(`hatch_gusset_${tag}`, gussetGeo, matFrame);
      gusset.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.plinthH + L.baseH * 0.46, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(gusset);

      const rivet = makeMesh(`hatch_corner_rivet_${tag}`, rivetGeo, matSteel);
      rivet.position.set(sx * (L.baseW * 0.5 + 0.026 * S), L.plinthH + L.baseH * 0.78, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(rivet);
    }
  }
  gussetGeo.dispose();
  rivetGeo.dispose();

  // Stepped Rubber Sealing Gasket along top coaming rim (zero coplanar overlap)
  const gasketFBGeo = makeRoundedBox(L.baseW - 0.04 * S, 0.018 * S, 0.032 * S, 0.005 * S, 1, 2.4);
  const gasketLRGeo = makeRoundedBox(0.032 * S, 0.018 * S, L.baseD - 0.12 * S, 0.005 * S, 1, 2.4);
  for (const sz of [-1, 1]) {
    const gFB = makeMesh(`hatch_gasket_${sz > 0 ? 'f' : 'b'}`, gasketFBGeo, matRubber);
    gFB.position.set(0, L.rimY + 0.004 * S, sz * (L.baseD * 0.5 - L.wallT * 0.45));
    animGroup.add(gFB);
  }
  for (const sx of [-1, 1]) {
    const gLR = makeMesh(`hatch_gasket_${sx > 0 ? 'l' : 'r'}`, gasketLRGeo, matRubber);
    gLR.position.set(sx * (L.baseW * 0.5 - L.wallT * 0.45), L.rimY + 0.004 * S, 0);
    animGroup.add(gLR);
  }
  gasketFBGeo.dispose();
  gasketLRGeo.dispose();

  // 2. Front Release Latch, Emergency Pull Bar & Status Beacon (+Z Hero Affordance)
  const latchHousingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.14 * S, 0.085 * S], [0.14 * S, 0.085 * S], [0.11 * S, -0.075 * S], [-0.11 * S, -0.075 * S]],
    0.044 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  const latchHousing = markNamedPart(makeMesh('hatch_front_latch_housing', latchHousingGeo, matFrame));
  latchHousing.position.set(0, L.plinthH + L.baseH * 0.68, L.baseD * 0.5 + 0.012 * S);
  animGroup.add(latchHousing);
  latchHousingGeo.dispose();

  const pullBarGeo = makeTaperedTube([
    [-0.085 * S, L.plinthH + L.baseH * 0.64, L.baseD * 0.5 + 0.022 * S],
    [-0.085 * S, L.plinthH + L.baseH * 0.64, L.baseD * 0.5 + 0.072 * S],
    [0.085 * S, L.plinthH + L.baseH * 0.64, L.baseD * 0.5 + 0.072 * S],
    [0.085 * S, L.plinthH + L.baseH * 0.64, L.baseD * 0.5 + 0.022 * S]
  ], 0.013 * S, 18, 8);
  const pullBar = markNamedPart(makeMesh('hatch_release_bar', pullBarGeo, matCaution));
  animGroup.add(pullBar);
  pullBarGeo.dispose();

  const statusBarGeo = makeRoundedBox(0.15 * S, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.4);
  const statusBar = markNamedPart(makeMesh('hatch_status_strip', statusBarGeo, matGlow, false));
  statusBar.position.set(0, L.plinthH + L.baseH * 0.80, L.baseD * 0.5 + 0.036 * S);
  animGroup.add(statusBar);
  statusBarGeo.dispose();

  // Front Caution Placard Decal
  const matFrontPlacard = makeCanvasDecal('mat_hatch_front_placard', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E69F2A';
    for (let i = -h; i < w + h; i += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 14, 0);
      ctx2d.lineTo(i - 4, 24);
      ctx2d.lineTo(i - 18, 24);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#9AA8B8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRESSURIZED HATCH', w * 0.5, h * 0.56, w - 28);
    ctx2d.fillStyle = '#E69F2A';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('PULL TO VENT // BAY-07', w * 0.5, h * 0.82, w - 28);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.15 });
  mountSurfaceDecal('hatch_front_placard', coamingMesh, matFrontPlacard, [0.34 * S, 0.13 * S], {
    face: '+z',
    offsetUV: [0, -0.105 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Side Access Steps & Hydraulic Conduits (±X Detail)
  const conduitBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.14 * S, 0.34 * S, 0.012 * S, {
    segments: 2, smoothness: 2.5
  }));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const conduit = makeMesh(`hatch_conduit_${tag}`, conduitBoxGeo, matFrame);
    conduit.position.set(sx * (L.baseW * 0.5 + 0.016 * S), L.plinthH + L.baseH * 0.36, -0.10 * S);
    animGroup.add(conduit);

    const stepRungGeo = makeTaperedTube([
      [sx * (L.baseW * 0.5 - 0.015 * S), L.plinthH + L.baseH * 0.44, 0.14 * S],
      [sx * (L.baseW * 0.5 + 0.055 * S), L.plinthH + L.baseH * 0.44, 0.14 * S],
      [sx * (L.baseW * 0.5 + 0.055 * S), L.plinthH + L.baseH * 0.44, 0.30 * S],
      [sx * (L.baseW * 0.5 - 0.015 * S), L.plinthH + L.baseH * 0.44, 0.30 * S]
    ], 0.012 * S, 16, 8);
    const stepRung = makeMesh(`hatch_side_step_${tag}`, stepRungGeo, matSteel);
    animGroup.add(stepRung);
    stepRungGeo.dispose();
  }
  conduitBoxGeo.dispose();

  // 4. Rear Hinge Knuckles, Cooling Radiator & Armored Hoses (Back-3/4 Polish)
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, 0.11 * S, 0.016 * S, {
    segments: 2, smoothness: 2.4
  }));
  const hingePinGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.16 * S, 10);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * L.lidW * 0.30;
    const knuckle = makeMesh(`hatch_rear_hinge_block_${tag}`, hingeKnuckleGeo, matFrame);
    knuckle.position.set(hx, L.lidHingeY - 0.042 * S, L.lidHingeZ - 0.045 * S);
    animGroup.add(knuckle);

    const pin = makeMesh(`hatch_rear_hinge_pin_${tag}`, hingePinGeo, matSteel);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(pin);

    const hoseGeo = makeTaperedTube([
      [sx * (L.baseW * 0.22), L.plinthH + L.baseH * 0.58, -L.baseD * 0.5 + 0.01 * S],
      [sx * (L.baseW * 0.26), L.plinthH + L.baseH * 0.44, -L.baseD * 0.5 - 0.068 * S],
      [sx * (L.baseW * 0.24), L.plinthH + 0.03 * S, -L.baseD * 0.5 - 0.035 * S],
      [sx * (L.baseW * 0.20), L.plinthH * 0.6, -L.baseD * 0.5 + 0.01 * S]
    ], 0.018 * S, 16, 8);
    const hose = makeMesh(`hatch_rear_hose_${tag}`, hoseGeo, matRubber);
    animGroup.add(hose);
    hoseGeo.dispose();
  }
  hingeKnuckleGeo.dispose();
  hingePinGeo.dispose();

  const rearVentGeo = makeRecessedPanel(L.baseW * 0.36, L.baseH * 0.52, 0.068 * S, 0.026 * S, 0.034 * S, 0.010 * S, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('hatch_rear_exhaust_manifold', rearVentGeo, matFrame));
  rearVent.position.set(0, L.plinthH + L.baseH * 0.44, -L.baseD * 0.5 - 0.022 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const louverGeo = makeRoundedBox(L.baseW * 0.28, 0.016 * S, 0.024 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`hatch_rear_louver_${i + 1}`, louverGeo, matSteel);
    louver.position.set(0, L.plinthH + L.baseH * (0.30 + i * 0.095), -L.baseD * 0.5 - 0.034 * S);
    louver.rotation.x = 0.28;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // 5. Recessed Interior Pilot Bay (Visible When Open, Strictly Below Coaming Rim)
  const floorGrateGeo = makeRoundedBox(L.baseW - L.wallT * 2.15, 0.024 * S, L.baseD - L.wallT * 2.15, 0.008 * S, 1, 2.4);
  const floorGrate = markNamedPart(makeMesh('cockpit_floor_grate', floorGrateGeo, matFrame));
  floorGrate.position.set(0, L.wellFloorY + 0.014 * S, 0);
  animGroup.add(floorGrate);
  floorGrateGeo.dispose();

  const seatBackGeo = makeRoundedBox(0.34 * S, 0.21 * S, 0.078 * S, 0.022 * S, { segments: 2, smoothness: 2.3, taper: 0.88 });
  const seatBack = markNamedPart(makeMesh('cockpit_seat_back', seatBackGeo, matSeat));
  seatBack.position.set(0, L.wellFloorY + 0.125 * S, -L.baseD * 0.16);
  seatBack.rotation.x = -0.18;
  animGroup.add(seatBack);
  seatBackGeo.dispose();

  const headrestGeo = makeRoundedBox(0.22 * S, 0.085 * S, 0.068 * S, 0.020 * S, { segments: 2, smoothness: 2.2 });
  const headrest = makeMesh('cockpit_headrest', headrestGeo, matCaution);
  headrest.position.set(0, L.wellFloorY + 0.245 * S, -L.baseD * 0.185);
  animGroup.add(headrest);
  headrestGeo.dispose();

  const consoleGeo = makeRoundedBox(L.baseW * 0.56, 0.15 * S, 0.18 * S, 0.016 * S, { segments: 2, smoothness: 2.4, taper: 0.90 });
  const consoleMesh = markNamedPart(makeMesh('cockpit_console_body', consoleGeo, matFrame));
  consoleMesh.position.set(0, L.wellFloorY + 0.105 * S, L.baseD * 0.21);
  consoleMesh.rotation.x = 0.22;
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const matMfdDecal = makeCanvasDecal('mat_cockpit_mfd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.beginPath();
    ctx2d.arc(w * 0.28, h * 0.54, 34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(w * 0.54, h * 0.30, w * 0.36, 12);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(w * 0.54, h * 0.52, w * 0.26, 12);
    ctx2d.fillStyle = '#38BDF8';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('SYS OK 98%', w * 0.54, h * 0.80, w * 0.38);
  }, {
    width: 256, height: 128, roughness: 0.18, metalness: 0.10, transparent: false,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15
  });
  mountSurfaceDecal('cockpit_mfd_screen', consoleMesh, matMfdDecal, [L.baseW * 0.42, 0.10 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const stickGeo = makeTaperedTube([
    [0, 0, 0],
    [0, 0.06 * S, -0.015 * S],
    [0, 0.12 * S, -0.025 * S]
  ], [0.014 * S, 0.011 * S, 0.016 * S], 10, 8);
  const stickR = makeMesh('cockpit_stick_r', stickGeo, matRubber);
  stickR.position.set(-L.baseW * 0.24, L.wellFloorY + 0.08 * S, L.baseD * 0.04);
  animGroup.add(stickR);
  stickGeo.dispose();

  const throttleGeo = makeRoundedBox(0.045 * S, 0.09 * S, 0.065 * S, 0.010 * S, 1, 2.4);
  const throttleL = makeMesh('cockpit_throttle_l', throttleGeo, matRubber);
  throttleL.position.set(L.baseW * 0.24, L.wellFloorY + 0.10 * S, L.baseD * 0.04);
  throttleL.rotation.x = 0.25;
  animGroup.add(throttleL);
  throttleGeo.dispose();

  // Energy Core Diagnostic Node (Standard core_pivot Contract)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.baseW * 0.26, L.wellFloorY + 0.13 * S, -L.baseD * 0.14], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const coreMesh = makeMesh('cockpit_core_cell', coreGeo, matGlow, false);
  corePivot.add(coreMesh);
  coreGeo.dispose();

  // 6. Articulated Armored Hatch Lid (Zeroed Rest Pose via lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-72, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.openRad, 0, 0] });

  const lidShellGeo = makeVaultedChestBox(L.lidW, L.lidW * 0.86, L.lidH, L.lidD, L.lidD * 0.84, L.lidDomeH, {
    hollow: true,
    wallThickness: 0.036 * S
  });
  const lidShell = markNamedPart(makeMesh('hatch_lid_shell', lidShellGeo, matArmor));
  lidShell.position.set(0, L.lidH * 0.5, L.lidD * 0.5);
  lidOffset.add(lidShell);
  lidShellGeo.dispose();

  // Twin Armored Reinforcing Ribs (hollow vaulted straps, stepped proud of shell)
  const ribGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.088 * S, 0.082 * S, L.lidH + 0.018 * S, L.lidD + 0.022 * S, L.lidD * 0.86 + 0.022 * S, L.lidDomeH + 0.016 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [rIdx, rx] of [[1, -L.lidW * 0.27], [2, L.lidW * 0.27]]) {
    const rib = makeMesh(`hatch_lid_rib_${rIdx}`, ribGeo, matFrame);
    rib.position.set(rx, L.lidH * 0.5, L.lidD * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  // Forward Sloped Armored Viewport & Tinted Visor Glass
  const visorFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW * 0.52, 0.088 * S, 0.14 * S, 0.014 * S, {
    segments: 2, smoothness: 2.4, taper: 0.86
  }));
  const visorFrame = markNamedPart(makeMesh('hatch_viewport_frame', visorFrameGeo, matFrame));
  visorFrame.position.set(0, L.lidH + L.lidDomeH * 0.36, L.lidD * 0.82);
  visorFrame.rotation.x = 0.42;
  lidOffset.add(visorFrame);
  visorFrameGeo.dispose();

  const visorGlassGeo = makeRoundedBox(L.lidW * 0.42, 0.044 * S, 0.042 * S, 0.008 * S, 1, 2.2);
  const visorGlass = markNamedPart(makeMesh('hatch_viewport_glass', visorGlassGeo, matGlass, false));
  visorGlass.position.set(0, L.lidH + L.lidDomeH * 0.38, L.lidD * 0.865);
  visorGlass.rotation.x = 0.42;
  lidOffset.add(visorGlass);
  visorGlassGeo.dispose();

  const visorGlowGeo = makeRoundedBox(L.lidW * 0.36, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.2);
  const visorGlow = makeMesh('hatch_viewport_hud_glow', visorGlowGeo, matGlow, false);
  visorGlow.position.set(0, L.lidH + L.lidDomeH * 0.36, L.lidD * 0.842);
  visorGlow.rotation.x = 0.42;
  lidOffset.add(visorGlow);
  visorGlowGeo.dispose();

  // Manual Industrial Locking Wheel on Lid Top-Center
  const wheelHubGeo = new THREE.CylinderGeometry(0.036 * S, 0.044 * S, 0.046 * S, 10);
  const wheelHub = markNamedPart(makeMesh('hatch_lock_wheel_hub', wheelHubGeo, matSteel));
  wheelHub.position.set(0, L.lidH + L.lidDomeH + 0.014 * S, L.lidD * 0.54);
  lidOffset.add(wheelHub);
  wheelHubGeo.dispose();

  const wheelRimGeo = new THREE.TorusGeometry(0.115 * S, 0.015 * S, 8, 18);
  const wheelRim = markNamedPart(makeMesh('hatch_lock_wheel_rim', wheelRimGeo, matCaution));
  wheelRim.rotation.x = Math.PI * 0.5;
  wheelRim.position.set(0, L.lidH + L.lidDomeH + 0.032 * S, L.lidD * 0.54);
  lidOffset.add(wheelRim);
  wheelRimGeo.dispose();

  const spokeGeo = makeRoundedBox(0.21 * S, 0.016 * S, 0.020 * S, 0.004 * S, 1, 2.4);
  for (let sIdx = 0; sIdx < 3; sIdx++) {
    const spoke = makeMesh(`hatch_lock_spoke_${sIdx + 1}`, spokeGeo, matSteel);
    spoke.position.set(0, L.lidH + L.lidDomeH + 0.032 * S, L.lidD * 0.54);
    spoke.rotation.y = (sIdx * Math.PI) / 3;
    lidOffset.add(spoke);
  }
  spokeGeo.dispose();

  // Front Lid Clasp Tongue
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.095 * S, 0.034 * S, 0.009 * S, 1, 2.6));
  const clasp = makeMesh('hatch_lid_clasp', claspGeo, matSteel);
  clasp.position.set(0, 0.015 * S, L.lidD + 0.012 * S);
  lidOffset.add(clasp);
  claspGeo.dispose();

  // Top Deck Stencil Decal (Top-Down Polish)
  const matTopStencil = makeCanvasDecal('mat_hatch_top_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E69F2A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UNIT MK-07', w * 0.5, h * 0.40, w - 44);
    ctx2d.fillStyle = '#E69F2A';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('NO STEP // EJECT CLEAR', w * 0.5, h * 0.72, w - 44);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('hatch_top_stencil', lidShell, matTopStencil, [L.lidW * 0.40, L.lidD * 0.24], {
    face: '+y',
    offsetUV: [0, 0.19 * S],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 7. Structure Knob: Asymmetric Tactical Sensor Pod & Exhaust Cowl
  if (L.hasSensorPod) {
    const podBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.11 * S, 0.22 * S, 0.018 * S, {
      segments: 2, smoothness: 2.35, taper: 0.90
    }));
    const podBase = markNamedPart(makeMesh('hatch_sensor_pod', podBaseGeo, matFrame));
    podBase.position.set(L.lidW * 0.28, L.lidH + L.lidDomeH * 0.72, L.lidD * 0.28);
    lidOffset.add(podBase);
    podBaseGeo.dispose();

    const rLens = 0.036 * S;
    const lensRingGeo = new THREE.CylinderGeometry(rLens * 1.25, rLens * 1.32, 0.042 * S, 12);
    const lensRing = makeMesh('hatch_sensor_lens_bezel', lensRingGeo, matSteel);
    lensRing.rotation.x = Math.PI * 0.5;
    lensRing.position.set(L.lidW * 0.28, L.lidH + L.lidDomeH * 0.75, L.lidD * 0.28 + 0.105 * S);
    lidOffset.add(lensRing);
    lensRingGeo.dispose();

    const lensCoreGeo = new THREE.SphereGeometry(rLens * 0.92, 10, 8);
    const lensCore = makeMesh('hatch_sensor_lens_glow', lensCoreGeo, matGlow, false);
    lensCore.position.set(L.lidW * 0.28, L.lidH + L.lidDomeH * 0.75, L.lidD * 0.28 + 0.118 * S);
    lidOffset.add(lensCore);
    lensCoreGeo.dispose();

    const antennaGeo = makeTaperedTube([
      [L.lidW * 0.32, L.lidH + L.lidDomeH * 0.96, L.lidD * 0.22],
      [L.lidW * 0.34, L.lidH + L.lidDomeH * 0.96 + 0.16 * S, L.lidD * 0.18],
      [L.lidW * 0.35, L.lidH + L.lidDomeH * 0.96 + 0.32 * S, L.lidD * 0.14]
    ], [0.014 * S, 0.008 * S, 0.004 * S], 10, 6);
    const antenna = makeMesh('hatch_sensor_antenna', antennaGeo, matSteel);
    lidOffset.add(antenna);
    antennaGeo.dispose();

    const cowlGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.068 * S, 0.24 * S, 0.014 * S, {
      segments: 2, smoothness: 2.4, taper: 0.85
    }));
    const cowl = makeMesh('hatch_aux_vent_cowl', cowlGeo, matCaution);
    cowl.position.set(-L.lidW * 0.28, L.lidH + L.lidDomeH * 0.65, L.lidD * 0.26);
    lidOffset.add(cowl);
    cowlGeo.dispose();
  }

  // 8. Coupled Telescoping Hydraulic Actuators (look_at_pair across lid_pivot)
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const localPtA = [sx * (L.baseW * 0.5 - L.wallT * 0.50), L.rimY - 0.095 * S, L.lidHingeZ + L.lidD * 0.36];
    const localPtB = [sx * (L.lidW * 0.42), L.lidH * 0.24, L.lidD * 0.46];
    buildTelescopingPiston(
      `hatch_piston_${tag}`,
      animGroup,
      localPtA,
      lidOffset,
      localPtB,
      [0.021 * S, 0.012 * S],
      { cylinder: matSteel, rod: matChrome },
      { maxStrokeRatio: 1.95 }
    );
  }

  // 9. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.wellFloorY + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidDomeH + 0.048 * S, L.lidD * 0.54], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.34, L.rimY + 0.012 * S, L.baseD * 0.42], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([plinthMesh, coamingMesh], {
    name: 'col_hatch_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_hatch_lid',
    type: 'box',
    parentNode: lidOffset,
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