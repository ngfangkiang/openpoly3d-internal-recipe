// Asset: mech_target_dummy | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Armored recoil-hinged mech training target dummy with bullseye shield, side target paddles, hydraulic damper & hit counter.

export const meta = {
  id: 'mech_target_dummy',
  name: 'Mech Target Dummy',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trigger', 'combat_target', 'customizable_colorway'],
  sceneTags: ['mech', 'target', 'dummy', 'training', 'range', 'industrial', 'trigger', 'sci_fi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front chest bullseye impact anchor for hit sparks or status VFX',
    top_stack: 'Top of armored sensor head for status icons, hats, or range beacons',
    interior_socket: 'Base plinth rear-right utility pad for ammo boxes or small range props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'tactical_olive', 'cyber_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dummyHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.72,
      min: 1.45,
      max: 2.05,
      step: 0.05
    },
    hasSideTargets: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHitCounter: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    recoilAmount: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Hazard Range Dummy',
      values: {
        colorway: 'hazard_yellow', accentColor: '', dummyHeight: 1.72,
        hasSideTargets: true, hasHitCounter: true, recoilAmount: 0.0, nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Scout Target',
      values: {
        colorway: 'tactical_olive', accentColor: '', dummyHeight: 1.45,
        hasSideTargets: false, hasHitCounter: false, recoilAmount: 0.0, nightMode: false
      }
    },
    grand_max: {
      label: 'Heavy Titan Range Rig',
      values: {
        colorway: 'cyber_white', accentColor: '#FF3B6B', dummyHeight: 2.05,
        hasSideTargets: true, hasHitCounter: true, recoilAmount: 0.4, nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Holo-Range Dummy',
      values: {
        colorway: 'cyber_white', accentColor: '#00E5FF', dummyHeight: 1.75,
        hasSideTargets: true, hasHitCounter: false, recoilAmount: 0.7, nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Armored Core Striker',
      values: {
        colorway: 'tactical_olive', accentColor: '#FF9E2C', dummyHeight: 1.85,
        hasSideTargets: false, hasHitCounter: true, recoilAmount: 0.2, nightMode: false
      }
    }
  },
  relatedAssets: [
    'pop_up_range_target',
    'tactical_ammo_supply_crate',
    'armored_shooting_barricade',
    'range_scoreboard_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeStrutBetween, buildTelescopingPiston,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'tactical_olive', 'cyber_white'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dummyHeight = clamp(options.dummyHeight, 1.45, 2.05, 1.72);
  const hasSideTargets = options.hasSideTargets !== undefined ? Boolean(options.hasSideTargets) : true;
  const hasHitCounter = options.hasHitCounter !== undefined ? Boolean(options.hasHitCounter) : true;
  const recoilAmount = clamp(options.recoilAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, dummyHeight, hasSideTargets, hasHitCounter, recoilAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    hazard_yellow:  { armor: '#E8A825', trim: '#2E343E', steel: '#9AA6B4', rubber: '#262B33', accent: '#C93B4B', glow: '#00E5FF' },
    tactical_olive: { armor: '#556B45', trim: '#2B3036', steel: '#8B96A3', rubber: '#25292E', accent: '#D4A24C', glow: '#FF9E2C' },
    cyber_white:    { armor: '#DCE4EE', trim: '#323B48', steel: '#A6B4C4', rubber: '#282E38', accent: '#2F6FD6', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = dummyHeight / 1.72;
  const footH = 0.032 * S;
  const baseW = 0.78 * S;
  const baseD = 0.74 * S;
  const baseH = 0.135 * S;
  const baseTopY = footH + baseH;
  const leverY = baseTopY + 0.048 * S;
  const colH = 0.42 * S;
  const pelvisY = leverY + colH;
  const pelvisW = 0.34 * S;
  const pelvisH = 0.16 * S;
  const pelvisD = 0.25 * S;
  const torsoW = 0.56 * S;
  const torsoH = 0.52 * S;
  const torsoD = 0.34 * S;
  const torsoCenterY = pelvisY + pelvisH * 0.46 + torsoH * 0.5;
  const shoulderY = torsoCenterY + torsoH * 0.28;
  const neckY = torsoCenterY + torsoH * 0.5 + 0.035 * S;
  const headY = neckY + 0.06 * S;
  const headW = 0.24 * S;
  const headH = 0.22 * S;
  const headD = 0.23 * S;
  const rChestShield = 0.165 * S;
  const rSideTarget = 0.132 * S;
  const rSpring = 0.072 * S;
  const rNeck = 0.068 * S;
  const rCore = 0.034 * S;
  const smoothness = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, footH, baseW, baseD, baseH, baseTopY, leverY, colH,
    pelvisY, pelvisW, pelvisH, pelvisD,
    torsoW, torsoH, torsoD, torsoCenterY, shoulderY,
    neckY, headY, headW, headH, headD,
    rChestShield, rSideTarget, rSpring, rNeck, rCore,
    hasSideTargets, hasHitCounter, recoilAmount
  });

  const matArmor = makeMat('mat_dummy_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.44, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_dummy_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_dummy_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_dummy_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matAccent = makeMat('mat_dummy_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.46, metalness: 0.16
  });
  const matGlow = makeMat('mat_dummy_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matAlertLed = makeMat('mat_dummy_alert_led', 'emissive_core', {
    color: '#FF3B6B', roughness: 0.14, metalness: 0.12,
    emissive: '#FF3B6B', emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: '#FF3B6B', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FF3B6B', nightEmissiveIntensity: 1.25
  });
  const matGlass = makeMat('mat_dummy_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.40, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_dummy_armor) matByName.mat_dummy_armor.color.set(p.armor);
    if (matByName.mat_dummy_trim) matByName.mat_dummy_trim.color.set(p.trim);
    if (matByName.mat_dummy_steel) matByName.mat_dummy_steel.color.set(p.steel);
    if (matByName.mat_dummy_rubber) matByName.mat_dummy_rubber.color.set(p.rubber);
    if (matByName.mat_dummy_accent) matByName.mat_dummy_accent.color.set(p.accent);
    if (matByName.mat_dummy_glow) {
      matByName.mat_dummy_glow.color.set(gHex);
      setDayEmissive(matByName.mat_dummy_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_dummy_glow, gHex, 1.45);
    }
    if (matByName.mat_dummy_alert_led) {
      setDayEmissive(matByName.mat_dummy_alert_led, '#FF3B6B', 0.22);
      setNightEmissive(matByName.mat_dummy_alert_led, '#FF3B6B', 1.25);
    }
  });

  // ---- 1. Weighted Octagonal Base Plinth & Stabilizer Feet ----
  const bw = L.baseW * 0.5;
  const bd = L.baseD * 0.5;
  const ch = 0.13 * S;
  const basePts = [
    [-bw + ch, -bd], [bw - ch, -bd], [bw, -bd + ch], [bw, bd - ch],
    [bw - ch, bd], [-bw + ch, bd], [-bw, bd - ch], [-bw, -bd + ch]
  ];
  const baseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(basePts, L.baseH, 0.018 * S, {
    axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const baseMesh = markNamedPart(makeMesh('dummy_base_plinth', baseGeo, matTrim));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.72, 0.026 * S, L.baseD * 0.68, 0.010 * S, 2, smoothness));
  const deckMesh = makeMesh('dummy_base_deck', deckGeo, matArmor);
  deckMesh.position.set(0, L.baseTopY + 0.008 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.footH + 0.010 * S, 0.14 * S, 0.012 * S, 1, 2.6));
  const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.022 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`dummy_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (bw - 0.095 * S), (L.footH + 0.010 * S) * 0.5, sz * (bd - 0.095 * S));
      animGroup.add(foot);

      const bolt = makeMesh(`dummy_base_bolt_${tag}`, boltGeo, matSteel);
      bolt.position.set(sx * (bw - 0.11 * S), L.baseTopY + 0.006 * S, sz * (bd - 0.11 * S));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  boltGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_dummy_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 14, h);
      ctx2d.lineTo(x + 14 + h * 0.7, 0);
      ctx2d.lineTo(x + h * 0.7, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1B1F26';
    ctx2d.fillRect(w * 0.22, h * 0.20, w * 0.56, h * 0.60);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RANGE UNIT 07', w * 0.5, h * 0.52, w * 0.50);
  }, { width: 256, height: 64, roughness: 0.45, metalness: 0.15 });
  mountSurfaceDecal('dummy_base_hazard_decal', baseMesh, matHazardDecal, [0.42 * S, 0.088 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Base hinge yoke cheeks + rear hydraulic damper clevis
  const yokeEarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.11 * S, 0.14 * S, 0.010 * S, 2, 2.6));
  for (const sx of [-1, 1]) {
    const ear = makeMesh(`dummy_yoke_ear_${sx > 0 ? 'l' : 'r'}`, yokeEarGeo, matSteel);
    ear.position.set(sx * 0.095 * S, L.baseTopY + 0.045 * S, 0);
    animGroup.add(ear);
  }
  yokeEarGeo.dispose();

  const hingeAxleGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.25 * S, 10);
  const hingeAxle = makeMesh('dummy_hinge_axle', hingeAxleGeo, matSteel);
  hingeAxle.rotation.z = Math.PI * 0.5;
  hingeAxle.position.set(0, L.leverY, 0);
  animGroup.add(hingeAxle);
  hingeAxleGeo.dispose();

  const rearClevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.065 * S, 0.09 * S, 0.010 * S, 1, 2.6));
  const rearClevis = makeMesh('dummy_base_damper_clevis', rearClevisGeo, matSteel);
  rearClevis.position.set(0, L.baseTopY + 0.028 * S, -L.baseD * 0.34);
  animGroup.add(rearClevis);
  rearClevisGeo.dispose();

  // ---- 2. Optional Front-Left Armored Hit-Counter Console (Structure Knob) ----
  if (hasHitCounter) {
    const consoleX = L.baseW * 0.34;
    const consoleZ = L.baseD * 0.26;
    const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.22 * S, 0.08 * S, 0.012 * S, 2, 2.5));
    const ped = makeMesh('dummy_counter_pedestal', pedGeo, matTrim);
    ped.position.set(consoleX, L.baseTopY + 0.095 * S, consoleZ);
    animGroup.add(ped);
    pedGeo.dispose();

    const housingGeo = makeRecessedPanel(0.21 * S, 0.135 * S, 0.075 * S, 0.018 * S, 0.022 * S, 0.010 * S, { upAxis: '+z' });
    const housing = markNamedPart(makeMesh('dummy_counter_housing', housingGeo, matArmor));
    housing.position.set(consoleX, L.baseTopY + 0.24 * S, consoleZ + 0.012 * S);
    housing.rotation.x = -0.32;
    housing.rotation.y = -0.26;
    animGroup.add(housing);
    housingGeo.dispose();

    const matCounterDecal = makeCanvasDecal('mat_dummy_counter_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0D1724';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#00E5FF';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#00E5FF';
      ctx2d.font = 'bold 20px monospace';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('HITS: 042', 18, 44, w - 36);
      ctx2d.fillStyle = '#FF9E2C';
      ctx2d.font = 'bold 26px monospace';
      ctx2d.fillText('DPS 1,280', 18, 90, w - 36);
    }, {
      width: 256, height: 128, transparent: false, roughness: 0.18, metalness: 0.05,
      emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.1 : 0.35,
      dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35,
      nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.10
    });
    mountSurfaceDecal('dummy_counter_screen', housing, matCounterDecal, [0.165 * S, 0.092 * S], {
      face: '+z', insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    const ledCapGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    const ledCap = makeMesh('dummy_counter_led', ledCapGeo, matAlertLed, false);
    ledCap.position.set(consoleX + 0.075 * S, L.baseTopY + 0.312 * S, consoleZ + 0.008 * S);
    animGroup.add(ledCap);
    ledCapGeo.dispose();
  }

  // ---- 3. Zeroed Recoil Hinge (`lever_pivot`) & Offset Sink ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.leverY, 0], {
    role: 'recoil_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 15] },
    defaultOpenRatio: recoilAmount
  }));
  const recoilOffset = makeOffsetGroup(leverPivot, 'recoil_offset', { rot: [-recoilAmount * 0.62, 0, 0] });

  // Recoil column shaft + heavy shock coil spring
  const shaftGeo = makeLatheProfile([
    [0, -0.02 * S], [0.052 * S, -0.02 * S], [0.056 * S, 0.04 * S],
    [0.036 * S, 0.06 * S], [0.036 * S, L.colH - 0.04 * S],
    [0.058 * S, L.colH - 0.02 * S], [0.058 * S, L.colH + 0.04 * S], [0, L.colH + 0.04 * S]
  ], 14);
  const shaftMesh = markNamedPart(makeMesh('dummy_recoil_column', shaftGeo, matSteel));
  recoilOffset.add(shaftMesh);
  shaftGeo.dispose();

  const coilGeo = new THREE.TorusGeometry(L.rSpring, 0.017 * S, 8, 18);
  for (let i = 0; i < 6; i++) {
    const coil = makeMesh(`dummy_spring_coil_${i + 1}`, coilGeo, matRubber);
    coil.rotation.x = Math.PI * 0.5 + 0.08;
    coil.position.set(0, 0.075 * S + i * 0.054 * S, 0);
    recoilOffset.add(coil);
  }
  coilGeo.dispose();

  // ---- 4. Armored Pelvis & V-Tapered Mech Torso ----
  const pelvisLocalY = L.pelvisY - L.leverY;
  const torsoLocalY = L.torsoCenterY - L.leverY;

  const pelvisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pelvisW, L.pelvisH, L.pelvisD, 0.022 * S, 2, smoothness, 0.90));
  const pelvisMesh = markNamedPart(makeMesh('dummy_pelvis_block', pelvisGeo, matTrim));
  pelvisMesh.position.set(0, pelvisLocalY, 0);
  recoilOffset.add(pelvisMesh);
  pelvisGeo.dispose();

  const groinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.07 * S, 0.014 * S, 2, 2.5, 0.82));
  const groinMesh = makeMesh('dummy_groin_plate', groinGeo, matArmor);
  groinMesh.position.set(0, pelvisLocalY - 0.01 * S, L.pelvisD * 0.5 + 0.015 * S);
  recoilOffset.add(groinMesh);
  groinGeo.dispose();

  const hipCapGeo = makeLatheProfile([
    [0, -0.02 * S], [0.052 * S, -0.02 * S], [0.056 * S, 0.015 * S], [0.044 * S, 0.03 * S], [0, 0.03 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const hipCap = makeMesh(`dummy_hip_cap_${sx > 0 ? 'l' : 'r'}`, hipCapGeo, matSteel);
    hipCap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    hipCap.position.set(sx * (L.pelvisW * 0.5 + 0.008 * S), pelvisLocalY, 0);
    recoilOffset.add(hipCap);
  }
  hipCapGeo.dispose();

  const torsoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW, L.torsoH, L.torsoD, 0.032 * S, 2, smoothness, 1.12));
  const torsoMesh = markNamedPart(makeMesh('dummy_torso_chassis', torsoGeo, matArmor));
  torsoMesh.position.set(0, torsoLocalY, 0);
  recoilOffset.add(torsoMesh);
  torsoGeo.dispose();

  // Side recessed cooling intakes on torso (+X / -X)
  const intakeGeoL = makeRecessedPanel(0.045 * S, 0.18 * S, 0.16 * S, 0.018 * S, 0.024 * S, 0.008 * S, { upAxis: '+x' });
  const intakeL = makeMesh('dummy_torso_intake_l', intakeGeoL, matTrim);
  intakeL.position.set(L.torsoW * 0.5 + 0.008 * S, torsoLocalY - 0.02 * S, 0);
  recoilOffset.add(intakeL);
  intakeGeoL.dispose();

  const intakeGeoR = makeRecessedPanel(0.045 * S, 0.18 * S, 0.16 * S, 0.018 * S, 0.024 * S, 0.008 * S, { upAxis: '-x' });
  const intakeR = makeMesh('dummy_torso_intake_r', intakeGeoR, matTrim);
  intakeR.position.set(-L.torsoW * 0.5 - 0.008 * S, torsoLocalY - 0.02 * S, 0);
  recoilOffset.add(intakeR);
  intakeGeoR.dispose();

  // Upper armored collar shroud + lifting eyebolts (top-down polish)
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.62, 0.075 * S, L.torsoD * 0.72, 0.016 * S, 2, 2.5, 0.92));
  const collarMesh = makeMesh('dummy_upper_collar', collarGeo, matTrim);
  collarMesh.position.set(0, torsoLocalY + L.torsoH * 0.5 + 0.012 * S, -0.01 * S);
  recoilOffset.add(collarMesh);
  collarGeo.dispose();

  const lugGeo = new THREE.TorusGeometry(0.024 * S, 0.008 * S, 6, 12);
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`dummy_lift_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matSteel);
    lug.position.set(sx * (L.torsoW * 0.36), torsoLocalY + L.torsoH * 0.5 + 0.022 * S, -0.02 * S);
    recoilOffset.add(lug);
  }
  lugGeo.dispose();

  // Upper chest reactor core (`core_pivot`, unobstructed above bullseye)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', recoilOffset, [0, torsoLocalY + L.torsoH * 0.34, L.torsoD * 0.5 + 0.014 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const coreBezelGeo = makeLatheProfile([
    [0, -0.018 * S], [L.rCore * 1.45, -0.018 * S], [L.rCore * 1.50, 0.008 * S],
    [L.rCore * 1.15, 0.018 * S], [0, 0.018 * S]
  ], 12);
  const coreBezel = makeMesh('dummy_core_bezel', coreBezelGeo, matTrim);
  coreBezel.rotation.x = Math.PI * 0.5;
  coreBezel.position.set(0, torsoLocalY + L.torsoH * 0.34, L.torsoD * 0.5 + 0.006 * S);
  recoilOffset.add(coreBezel);
  coreBezelGeo.dispose();

  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const coreGem = makeMesh('dummy_chest_core_gem', coreGemGeo, matGlow, false);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  // Front circular armored bullseye target shield + 512px circular bullseye decal
  const shieldGeo = makeLatheProfile([
    [0, -0.022 * S], [L.rChestShield * 1.04, -0.022 * S], [L.rChestShield, 0.014 * S],
    [L.rChestShield * 0.90, 0.026 * S], [0, 0.026 * S]
  ], 24);
  const chestShield = markNamedPart(makeMesh('dummy_chest_target_shield', shieldGeo, matSteel));
  chestShield.rotation.x = Math.PI * 0.5;
  chestShield.position.set(0, torsoLocalY - 0.048 * S, L.torsoD * 0.5 + 0.016 * S);
  recoilOffset.add(chestShield);
  shieldGeo.dispose();

  const matBullseyeDecal = makeCanvasDecal('mat_dummy_bullseye_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.48;
    const rings = [
      [1.00, '#222730'], [0.90, '#F5F7FA'], [0.70, '#C93B4B'],
      [0.50, '#F5F7FA'], [0.30, '#C93B4B'], [0.13, '#FF9E2C']
    ];
    for (const [rf, col] of rings) {
      ctx2d.fillStyle = col;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rMax * rf, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.strokeStyle = 'rgba(20, 24, 30, 0.55)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - rMax * 0.92, cy); ctx2d.lineTo(cx + rMax * 0.92, cy);
    ctx2d.moveTo(cx, cy - rMax * 0.92); ctx2d.lineTo(cx, cy + rMax * 0.92);
    ctx2d.stroke();
    ctx2d.fillStyle = '#1B2028';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('10', cx, cy, 70);
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.08 });
  mountSurfaceDecal('dummy_chest_bullseye_decal', chestShield, matBullseyeDecal, [L.rChestShield * 1.62, L.rChestShield * 1.62], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: recoilOffset
  });

  // Hero asymmetry: right chest tactical weld plate + rivet bolts
  const chestTagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.052 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const chestTag = makeMesh('dummy_chest_serial_tag', chestTagGeo, matAccent);
  chestTag.position.set(-L.torsoW * 0.34, torsoLocalY + L.torsoH * 0.34, L.torsoD * 0.5 + 0.008 * S);
  recoilOffset.add(chestTag);
  chestTagGeo.dispose();

  // ---- 5. Rear Backpack Power Unit & Telescoping Hydraulic Damper (Back-3/4 Polish) ----
  const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.66, L.torsoH * 0.72, 0.14 * S, 0.020 * S, 2, smoothness, 0.94));
  const packMesh = markNamedPart(makeMesh('dummy_rear_power_pack', packGeo, matTrim));
  packMesh.position.set(0, torsoLocalY + 0.03 * S, -L.torsoD * 0.5 - 0.055 * S);
  recoilOffset.add(packMesh);
  packGeo.dispose();

  const stackGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.028 * S, 0.14 * S], [0.034 * S, 0.16 * S], [0.022 * S, 0.16 * S], [0, 0.13 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const stack = makeMesh(`dummy_exhaust_stack_${sx > 0 ? 'l' : 'r'}`, stackGeo, matSteel);
    stack.position.set(sx * 0.11 * S, torsoLocalY + L.torsoH * 0.32, -L.torsoD * 0.5 - 0.07 * S);
    recoilOffset.add(stack);
  }
  stackGeo.dispose();

  const matRearStencil = makeCanvasDecal('mat_dummy_rear_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8A825';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8A825';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MK-IV TARGET', w * 0.5, 52, w - 32);
    ctx2d.fillStyle = '#DCE4EE';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('HYDRO-RECOIL', w * 0.5, 92, w - 32);
  }, { width: 256, height: 128, roughness: 0.50, metalness: 0.15 });
  mountSurfaceDecal('dummy_rear_stencil_decal', packMesh, matRearStencil, [0.24 * S, 0.12 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: recoilOffset
  });

  // Coupled telescoping hydraulic damper bridging base plinth -> rear torso
  buildTelescopingPiston(
    'recoil_piston',
    animGroup, [0, L.baseTopY + 0.032 * S, -L.baseD * 0.34],
    recoilOffset, [0, torsoLocalY - 0.14 * S, -L.torsoD * 0.5 - 0.04 * S],
    [0.032 * S, 0.018 * S],
    { cylinder: matAccent, rod: matSteel },
    { embed: 0.018 * S, maxStrokeRatio: 1.6 }
  );

  // ---- 6. Articulated Sensor Head (`head_pivot`) ----
  const neckGeo = makeLatheProfile([
    [0, -0.02 * S], [L.rNeck * 1.1, -0.02 * S], [L.rNeck * 0.88, 0.04 * S],
    [L.rNeck * 0.96, 0.08 * S], [0, 0.08 * S]
  ], 12);
  const neckMesh = makeMesh('dummy_neck_column', neckGeo, matRubber);
  neckMesh.position.set(0, L.neckY - L.leverY - 0.02 * S, 0);
  recoilOffset.add(neckMesh);
  neckGeo.dispose();

  const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', recoilOffset, [0, L.headY - L.leverY, 0.008 * S], {
    role: 'head_look',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y'],
    limitsDeg: { x: [-20, 20], y: [-35, 35] }
  }));

  const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.028 * S, 2, smoothness, 0.94));
  const headMesh = markNamedPart(makeMesh('dummy_sensor_head', headGeo, matArmor));
  headMesh.position.set(0, L.headH * 0.45, 0);
  headPivot.add(headMesh);
  headGeo.dispose();

  const visorFrameGeo = makeRecessedPanel(L.headW * 0.80, L.headH * 0.42, 0.042 * S, 0.016 * S, 0.020 * S, 0.008 * S, { upAxis: '+z' });
  const visorFrame = makeMesh('dummy_head_visor_frame', visorFrameGeo, matTrim);
  visorFrame.position.set(0, L.headH * 0.48, L.headD * 0.5 + 0.004 * S);
  headPivot.add(visorFrame);
  visorFrameGeo.dispose();

  const opticBarGeo = makeRoundedBox(L.headW * 0.58, L.headH * 0.20, 0.018 * S, 0.006 * S, 1, 2.4);
  const opticBar = makeMesh('dummy_head_optic_bar', opticBarGeo, matGlow, false);
  opticBar.position.set(0, L.headH * 0.48, L.headD * 0.5 + 0.012 * S);
  headPivot.add(opticBar);
  opticBarGeo.dispose();

  const visorGlassGeo = makeRoundedBox(L.headW * 0.66, L.headH * 0.28, 0.010 * S, 0.004 * S, 1, 2.2);
  const visorGlass = makeMesh('dummy_head_visor_glass', visorGlassGeo, matGlass, false);
  visorGlass.position.set(0, L.headH * 0.48, L.headD * 0.5 + 0.024 * S);
  headPivot.add(visorGlass);
  visorGlassGeo.dispose();

  const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.068 * S, L.headD * 0.82, 0.010 * S, 2, 2.5));
  const crestMesh = makeMesh('dummy_head_crest', crestGeo, matAccent);
  crestMesh.position.set(0, L.headH * 0.94, -0.005 * S);
  headPivot.add(crestMesh);
  crestGeo.dispose();

  const earGeo = makeLatheProfile([
    [0, -0.018 * S], [0.042 * S, -0.018 * S], [0.044 * S, 0.012 * S], [0.032 * S, 0.024 * S], [0, 0.024 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const ear = makeMesh(`dummy_head_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matSteel);
    ear.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    ear.position.set(sx * (L.headW * 0.5 + 0.006 * S), L.headH * 0.46, 0);
    headPivot.add(ear);
  }
  earGeo.dispose();

  // Asymmetric left comms antenna + beacon tip
  const antRod = makeStrutBetween('dummy_head_antenna', [L.headW * 0.52, L.headH * 0.56, -0.02 * S], [L.headW * 0.58, L.headH * 1.48, -0.05 * S], [0.009 * S, 0.005 * S], matSteel, {
    embed: 0.015 * S, radialSeg: 8, parent: headPivot
  });
  antRod.castShadow = true;
  const antTipGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const antTip = makeMesh('dummy_head_antenna_tip', antTipGeo, matAlertLed, false);
  antTip.position.set(L.headW * 0.58, L.headH * 1.49, -0.05 * S);
  headPivot.add(antTip);
  antTipGeo.dispose();

  // ---- 7. Articulated Armored Pauldrons & Optional Side Target Paddles ----
  const pauldronGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.19 * S, 0.24 * S, 0.024 * S, 2, smoothness, 0.88));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const shoulderHubGeo = makeLatheProfile([
    [0, -0.04 * S], [0.058 * S, -0.04 * S], [0.062 * S, 0.03 * S], [0.048 * S, 0.045 * S], [0, 0.045 * S]
  ], 12);

  let matSideBullseye = null;
  let sideTargetGeo = null;
  if (hasSideTargets) {
    matSideBullseye = makeCanvasDecal('mat_dummy_side_bullseye', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rMax = w * 0.48;
      for (const [rf, col] of [[1.0, '#222730'], [0.88, '#F5F7FA'], [0.62, '#FF9E2C'], [0.34, '#222730']]) {
        ctx2d.fillStyle = col;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax * rf, 0, Math.PI * 2);
        ctx2d.fill();
      }
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('HIT', cx, cy, 68);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.08 });

    sideTargetGeo = makeLatheProfile([
      [0, -0.018 * S], [L.rSideTarget * 1.04, -0.018 * S], [L.rSideTarget, 0.012 * S],
      [L.rSideTarget * 0.90, 0.022 * S], [0, 0.022 * S]
    ], 20);
  }

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const armPivot = markNamedPart(mountPivotAtLocal(`arm_${side}_pivot`, recoilOffset, [sx * (L.torsoW * 0.5 + 0.032 * S), L.shoulderY - L.leverY, 0], {
      role: 'shoulder_target_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-35, 35], z: sx > 0 ? [-10, 32] : [-32, 10] }
    }));

    const hub = makeMesh(`dummy_shoulder_hub_${side}`, shoulderHubGeo, matTrim);
    hub.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    armPivot.add(hub);

    const pauldron = markNamedPart(makeMesh(`dummy_pauldron_${side}`, pauldronGeo, matArmor));
    pauldron.position.set(sx * 0.068 * S, 0.035 * S, 0);
    pauldron.rotation.z = -sx * 0.18;
    armPivot.add(pauldron);

    for (const sz of [-1, 1]) {
      const rv = makeMesh(`dummy_pauldron_rivet_${side}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
      rv.position.set(sx * 0.145 * S, 0.06 * S, sz * 0.075 * S);
      armPivot.add(rv);
    }

    if (hasSideTargets && sideTargetGeo && matSideBullseye) {
      makeStrutBetween(`dummy_target_arm_${side}`, [sx * 0.03 * S, -0.01 * S, 0], [sx * 0.18 * S, -0.17 * S, 0.02 * S], [0.022 * S, 0.018 * S], matSteel, {
        embed: 0.02 * S, radialSeg: 10, parent: armPivot
      });

      const paddle = markNamedPart(makeMesh(`dummy_side_target_${side}`, sideTargetGeo, matTrim));
      paddle.rotation.x = Math.PI * 0.5;
      paddle.position.set(sx * 0.20 * S, -0.20 * S, 0.032 * S);
      armPivot.add(paddle);

      mountSurfaceDecal(`dummy_side_bullseye_${side}`, paddle, matSideBullseye, [L.rSideTarget * 1.62, L.rSideTarget * 1.62], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: armPivot
      });
    }
  }
  pauldronGeo.dispose();
  rivetGeo.dispose();
  shoulderHubGeo.dispose();
  if (sideTargetGeo) sideTargetGeo.dispose();

  // ---- 8. Sockets & Analytical Colliders ----
  addSocket('slot_1', recoilOffset, [0, torsoLocalY - 0.048 * S, L.torsoD * 0.5 + 0.046 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status', 'prop_small']
  });
  addSocket('top_stack', headPivot, [0, L.headH + 0.03 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'hat', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [-L.baseW * 0.30, L.baseTopY + 0.022 * S, -L.baseD * 0.24], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(baseMesh, { name: 'col_dummy_base', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(torsoMesh, { name: 'col_dummy_torso', type: 'box', parentNode: recoilOffset, layer: 'mechanism' });
  addAutoCollider(headMesh, { name: 'col_dummy_head', type: 'box', parentNode: headPivot, layer: 'mechanism' });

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