// Asset: tactical_proximity_mine | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Deployable kinetic proximity trap with rising sensor core (prismatic_slide) & hinged safety shroud (lid_pivot).

export const meta = {
  id: 'tactical_proximity_mine',
  name: 'Tactical Proximity Mine',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'proximity_trigger', 'deployable_core', 'customizable_colorway'],
  sceneTags: ['tactical', 'mine', 'trap', 'trigger', 'military', 'scifi', 'hazard', 'gadget'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the rising proximity sensor core for status rings or detonation VFX',
    top_stack: 'Top surface of the protective arming shroud when closed',
    slot_1: 'Upper deck mounting socket for status signifiers or secondary tactical beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_specops',
      options: ['olive_specops', 'urban_stealth', 'hazard_caution']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chassisRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.34,
      step: 0.02
    },
    hasSensorArray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    armedAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      min: 0.7,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Spec-Ops Olive Mine',
      values: { colorway: 'olive_specops', accentColor: '', chassisRadius: 0.24, hasSensorArray: true, armedAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stealth Disc',
      values: { colorway: 'urban_stealth', accentColor: '', chassisRadius: 0.18, hasSensorArray: false, armedAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Armed Hazard Mine',
      values: { colorway: 'hazard_caution', accentColor: '', chassisRadius: 0.32, hasSensorArray: true, armedAmount: 1.0, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Night Active Perimeter Mine',
      values: { colorway: 'urban_stealth', accentColor: '#FF2A4B', chassisRadius: 0.26, hasSensorArray: true, armedAmount: 0.85, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Clean Field Mine',
      values: { colorway: 'hazard_caution', accentColor: '#00E5FF', chassisRadius: 0.28, hasSensorArray: false, armedAmount: 0.5, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'tactical_tripwire_stake',
    'remote_detonator_handset',
    'armored_ammo_crate',
    'portable_radar_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_specops', 'urban_stealth', 'hazard_caution'], 'olive_specops');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chassisRadius = clamp(options.chassisRadius, 0.18, 0.34, 0.24);
  const hasSensorArray = options.hasSensorArray !== undefined ? Boolean(options.hasSensorArray) : true;
  const armedAmount = clamp(options.armedAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, chassisRadius, hasSensorArray, armedAmount, nightMode, scale: scaleVal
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
    olive_specops:  { armor: '#4F5D46', rubber: '#282D32', trim: '#3A414A', steel: '#A8B4C0', hazard: '#D8A438', beacon: '#FF3B4E' },
    urban_stealth:  { armor: '#3A424E', rubber: '#22262B', trim: '#2E343D', steel: '#9AA6B4', hazard: '#5E8AB4', beacon: '#00E5FF' },
    hazard_caution: { armor: '#C98F2B', rubber: '#26292E', trim: '#353B44', steel: '#B4C0CC', hazard: '#2B2F36', beacon: '#FF6B00' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_specops;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const rHull = chassisRadius * S;
  const rBase = rHull * 0.94;
  const baseH = 0.024 * S;
  const hullH = 0.092 * S;
  const hullTopY = baseH + hullH;
  const rDeck = rHull * 0.68;
  const collarH = 0.022 * S;
  const rCore = rHull * 0.34;
  const coreHeight = 0.068 * S;
  const coreRestY = hullTopY - 0.024 * S;
  const coreRiseMax = 0.088 * S;
  const rDome = rCore * 0.72;
  const lidW = rCore * 2.25;
  const lidDepth = rCore * 2.25;
  const lidThick = 0.020 * S;
  const lidHingeY = hullTopY + collarH + 0.008 * S;
  const lidHingeZ = -rCore * 1.12;
  const footReach = rHull * 1.18;
  const footH = 0.024 * S;

  const L = strictLayout({
    S, rHull, rBase, baseH, hullH, hullTopY, rDeck, collarH,
    rCore, coreHeight, coreRestY, coreRiseMax, rDome,
    lidW, lidDepth, lidThick, lidHingeY, lidHingeZ, footReach, footH
  });

  const matArmor = makeMat('mat_mine_armor', 'primary_surface', {
    color: pal.armor,
    roughness: 0.54,
    metalness: 0.14,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matRubber = makeMat('mat_mine_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matTrim = makeMat('mat_mine_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.32,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matSteel = makeMat('mat_mine_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matHazard = makeMat('mat_mine_hazard', 'cloth_accent', {
    color: pal.hazard,
    roughness: 0.44,
    metalness: 0.08
  });
  const matGlass = makeMat('mat_mine_optic_glass', 'glass_clear', {
    color: '#A8E2FF',
    roughness: 0.10,
    metalness: 0.18,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matBeacon = makeMat('mat_mine_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.65 : 0.35,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_specops;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_mine_armor) matByName.mat_mine_armor.color.set(p.armor);
    if (matByName.mat_mine_rubber) matByName.mat_mine_rubber.color.set(p.rubber);
    if (matByName.mat_mine_trim) matByName.mat_mine_trim.color.set(p.trim);
    if (matByName.mat_mine_steel) matByName.mat_mine_steel.color.set(p.steel);
    if (matByName.mat_mine_hazard) matByName.mat_mine_hazard.color.set(p.hazard);
    if (matByName.mat_mine_beacon) {
      matByName.mat_mine_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_mine_beacon, bHex, 0.35);
      setNightEmissive(matByName.mat_mine_beacon, bHex, 1.65);
    }
  });

  const segMain = lodSeg(24, 16);

  // 1. Primary Massing: Rubberized Base Pad, Armored Disc Hull & Deck Collar
  const basePadGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.94, 0],
    [L.rBase, L.baseH * 0.45],
    [L.rBase * 0.98, L.baseH + 0.008 * S],
    [0, L.baseH + 0.008 * S]
  ], segMain, null, 38);
  const basePad = markNamedPart(makeMesh('mine_base_pad', basePadGeo, matRubber));
  animGroup.add(basePad);
  basePadGeo.dispose();

  const hullGeo = makeLatheProfile([
    [0, L.baseH],
    [L.rHull * 0.96, L.baseH],
    [L.rHull, L.baseH + L.hullH * 0.24],
    [L.rHull * 0.97, L.baseH + L.hullH * 0.44],
    [L.rHull * 1.01, L.baseH + L.hullH * 0.56],
    [L.rHull * 0.94, L.baseH + L.hullH * 0.84],
    [L.rHull * 0.78, L.hullTopY],
    [0, L.hullTopY]
  ], segMain, null, 36);
  const hullMesh = markNamedPart(makeMesh('mine_main_hull', hullGeo, matArmor));
  animGroup.add(hullMesh);
  hullGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, L.hullTopY - 0.008 * S],
    [L.rDeck, L.hullTopY - 0.008 * S],
    [L.rDeck * 0.96, L.hullTopY + L.collarH * 0.65],
    [L.rDeck * 0.84, L.hullTopY + L.collarH],
    [L.rCore * 1.06, L.hullTopY + L.collarH],
    [L.rCore * 1.02, L.hullTopY - 0.004 * S],
    [0, L.hullTopY - 0.004 * S]
  ], segMain, null, 34);
  const collarMesh = markNamedPart(makeMesh('mine_deck_collar', collarGeo, matTrim));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 2. Four Diagonal Stabilizer Legs & Armored Bumper Ribs (45, 135, 225, 315 deg)
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, L.rHull * 0.46, 0.008 * S, 1, 2.8));
  const legArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.034 * S, L.rHull * 0.36, 0.007 * S, 1, 2.8));
  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.footH, 0.072 * S, 0.007 * S, 1, 2.6));
  const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.018 * S, 8);

  const diagAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
  for (const [idx, ang] of diagAngles.entries()) {
    const tag = idx + 1;
    const dirX = Math.sin(ang);
    const dirZ = Math.cos(ang);

    const bumper = makeMesh(`mine_bumper_${tag}`, bumperGeo, matHazard);
    bumper.position.set(dirX * L.rHull * 0.74, L.hullTopY - 0.008 * S, dirZ * L.rHull * 0.74);
    bumper.rotation.y = ang;
    animGroup.add(bumper);

    const legArm = makeMesh(`mine_leg_arm_${tag}`, legArmGeo, matTrim);
    legArm.position.set(dirX * (L.rHull * 0.98), L.footH + 0.020 * S, dirZ * (L.rHull * 0.98));
    legArm.rotation.y = ang;
    legArm.rotation.x = 0.26;
    animGroup.add(legArm);

    const footPad = markNamedPart(makeMesh(`mine_foot_pad_${tag}`, footPadGeo, matRubber));
    footPad.position.set(dirX * L.footReach, L.footH * 0.5, dirZ * L.footReach);
    footPad.rotation.y = ang;
    animGroup.add(footPad);

    const bolt = makeMesh(`mine_leg_bolt_${tag}`, boltGeo, matSteel);
    bolt.position.set(dirX * (L.rHull * 0.88), L.hullTopY - 0.004 * S, dirZ * (L.rHull * 0.88));
    animGroup.add(bolt);
  }
  bumperGeo.dispose(); legArmGeo.dispose(); footPadGeo.dispose(); boltGeo.dispose();

  // 3. Side Folding Carry Bails (+X and -X)
  const bailBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.036 * S, 0.088 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const boss = makeMesh(`mine_handle_boss_${sideTag}`, bailBossGeo, matTrim);
    boss.position.set(sx * (L.rHull * 0.96), L.baseH + L.hullH * 0.52, 0);
    animGroup.add(boss);

    const bailGeo = makeTaperedTube([
      [sx * (L.rHull * 0.96), L.baseH + L.hullH * 0.52, -0.032 * S],
      [sx * (L.rHull * 1.12), L.baseH + L.hullH * 0.44, -0.028 * S],
      [sx * (L.rHull * 1.14), L.baseH + L.hullH * 0.42, 0],
      [sx * (L.rHull * 1.12), L.baseH + L.hullH * 0.44, 0.028 * S],
      [sx * (L.rHull * 0.96), L.baseH + L.hullH * 0.52, 0.032 * S]
    ], 0.0075 * S, 14, 8);
    const bail = makeMesh(`mine_carry_bail_${sideTag}`, bailGeo, matSteel);
    animGroup.add(bail);
    bailGeo.dispose();
  }
  bailBossGeo.dispose();

  // 4. Front (+Z) Recessed Diagnostic Bay & Stencil Decal
  const frontBayGeo = makeRecessedPanel(0.118 * S, 0.056 * S, 0.032 * S, 0.011 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' });
  const frontBay = markNamedPart(makeMesh('mine_front_bay', frontBayGeo, matTrim));
  frontBay.position.set(0, L.baseH + L.hullH * 0.50, L.rHull * 0.94);
  animGroup.add(frontBay);
  frontBayGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_mine_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181D22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D8A438';
    for (let i = -1; i < 10; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(i * 36, 0);
      ctx2d.lineTo(i * 36 + 18, 0);
      ctx2d.lineTo(i * 36 + 4, 24);
      ctx2d.lineTo(i * 36 - 14, 24);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PROX-M7', w * 0.5, h * 0.62, w - 32);
    ctx2d.fillStyle = '#FF3B4E';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('ARMED // 360', w * 0.5, h * 0.88, w - 32);
  }, { width: 256, height: 128, transparent: false, roughness: 0.28, metalness: 0.12 });
  mountSurfaceDecal('mine_front_stencil', frontBay, matFrontDecal, [0.092 * S, 0.034 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.010 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const ledGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const led = makeMesh(`mine_front_led_${sx > 0 ? 'l' : 'r'}`, ledGeo, matBeacon, false);
    led.position.set(sx * 0.072 * S, L.baseH + L.hullH * 0.56, L.rHull * 0.99);
    animGroup.add(led);
  }
  ledGeo.dispose();

  // 5. Rear (-Z) Battery Module, Rotary Arming Dial & Conduit Cables (Back-3/4 Polish)
  const rearPackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112 * S, 0.062 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  const rearPack = markNamedPart(makeMesh('mine_rear_battery', rearPackGeo, matTrim));
  rearPack.position.set(0, L.baseH + L.hullH * 0.48, -L.rHull * 0.94);
  animGroup.add(rearPack);
  rearPackGeo.dispose();

  const rDial = 0.022 * S;
  const dialGeo = makeLatheProfile([
    [0, 0],
    [rDial, 0],
    [rDial, 0.014 * S],
    [rDial * 0.86, 0.018 * S],
    [0, 0.018 * S]
  ], 14, null, 34);
  const rearDial = makeMesh('mine_rear_arming_dial', dialGeo, matSteel);
  rearDial.rotation.x = -Math.PI * 0.5;
  rearDial.position.set(0, L.baseH + L.hullH * 0.50, -L.rHull * 1.03);
  animGroup.add(rearDial);
  dialGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_mine_dial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8A438';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF3B4E';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.72, h * 0.26);
    ctx2d.stroke();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.26, metalness: 0.15 });
  mountSurfaceDecal('mine_rear_dial_face', rearDial, matDialDecal, [rDial * 1.65, rDial * 1.65], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  for (const sx of [-1, 1]) {
    const cableGeo = makeTaperedTube([
      [sx * 0.044 * S, L.baseH + L.hullH * 0.48, -L.rHull * 0.96],
      [sx * 0.082 * S, L.baseH + L.hullH * 0.44, -L.rHull * 0.94],
      [sx * 0.098 * S, L.baseH + L.hullH * 0.48, -L.rHull * 0.82]
    ], 0.0065 * S, 10, 6);
    const cable = makeMesh(`mine_rear_cable_${sx > 0 ? 'l' : 'r'}`, cableGeo, matRubber);
    animGroup.add(cable);
    cableGeo.dispose();
  }

  // 6. Asymmetric Safety Pull-Pin Assembly (Right-Front Deck Focal Accent)
  const pinShaftGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.036 * S, 8);
  const pinShaft = makeMesh('mine_safety_pin_shaft', pinShaftGeo, matSteel);
  pinShaft.rotation.z = Math.PI * 0.5;
  pinShaft.rotation.y = 0.45;
  pinShaft.position.set(-L.rDeck * 0.82, L.hullTopY + 0.008 * S, L.rDeck * 0.46);
  animGroup.add(pinShaft);
  pinShaftGeo.dispose();

  const pinRingGeo = new THREE.TorusGeometry(0.022 * S, 0.0048 * S, 8, 16);
  const pinRing = markNamedPart(makeMesh('mine_safety_pin_ring', pinRingGeo, matHazard));
  pinRing.position.set(-L.rDeck * 0.96, L.hullTopY + 0.012 * S, L.rDeck * 0.54);
  pinRing.rotation.set(0.35, 0.45, 0.15);
  animGroup.add(pinRing);
  pinRingGeo.dispose();

  // 7. Top-Down Circular Sector Markings Decal
  const matTopRingDecal = makeCanvasDecal('mat_mine_top_ring_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8A438';
    ctx2d.lineWidth = 10;
    ctx2d.setLineDash([24, 14]);
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.setLineDash([]);
    ctx2d.strokeStyle = '#E6EDF3';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.08 });
  mountSurfaceDecal('mine_top_sector_ring', collarMesh, matTopRingDecal, [L.rDeck * 1.72, L.rDeck * 1.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 8. Conditional Perimeter Sensor Array & Telemetry Whip Antennae (Structure Knob)
  if (hasSensorArray) {
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.044 * S, 0.006 * S, 1, 2.6));
    const lensGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    const podAngles = [0.0, Math.PI * 0.66, -Math.PI * 0.66];
    for (const [pIdx, pAng] of podAngles.entries()) {
      const px = Math.sin(pAng) * L.rDeck * 1.06;
      const pz = Math.cos(pAng) * L.rDeck * 1.06;
      const pod = makeMesh(`mine_sensor_pod_${pIdx + 1}`, podGeo, matTrim);
      pod.position.set(px, L.hullTopY + 0.008 * S, pz);
      pod.rotation.y = pAng;
      animGroup.add(pod);

      const lens = makeMesh(`mine_sensor_lens_${pIdx + 1}`, lensGeo, matBeacon, false);
      lens.position.set(px + Math.sin(pAng) * 0.021 * S, L.hullTopY + 0.009 * S, pz + Math.cos(pAng) * 0.021 * S);
      animGroup.add(lens);
    }
    podGeo.dispose(); lensGeo.dispose();

    const tipBeadGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const baseX = sx * L.rDeck * 0.92;
      const baseZ = -L.rDeck * 0.42;
      const antGeo = makeTaperedTube([
        [baseX, L.hullTopY - 0.004 * S, baseZ],
        [baseX + sx * 0.024 * S, L.hullTopY + 0.068 * S, baseZ - 0.016 * S],
        [baseX + sx * 0.046 * S, L.hullTopY + 0.145 * S, baseZ - 0.032 * S]
      ], [0.006 * S, 0.0038 * S, 0.0024 * S], 10, 6);
      const ant = markNamedPart(makeMesh(`mine_whip_antenna_${sideTag}`, antGeo, matSteel));
      animGroup.add(ant);
      antGeo.dispose();

      const bead = makeMesh(`mine_antenna_tip_${sideTag}`, tipBeadGeo, matBeacon, false);
      bead.position.set(baseX + sx * 0.046 * S, L.hullTopY + 0.147 * S, baseZ - 0.032 * S);
      animGroup.add(bead);
    }
    tipBeadGeo.dispose();
  }

  // 9. Rising Proximity Sensor Core (Zeroed Prismatic Slide Pivot -> core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreRestY, 0], {
    role: 'energy_core',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.coreRiseMax] },
    defaultOpenRatio: armedAmount
  }));
  const coreOffset = makeOffsetGroup(corePivot, 'core_slide_offset', {
    pos: [0, armedAmount * L.coreRiseMax, 0]
  });

  const stemGeo = makeLatheProfile([
    [0, -L.coreRiseMax - 0.020 * S],
    [L.rCore * 0.56, -L.coreRiseMax - 0.020 * S],
    [L.rCore * 0.56, 0.004 * S],
    [L.rCore * 0.92, 0.010 * S],
    [L.rCore * 0.92, 0.024 * S],
    [0, 0.024 * S]
  ], 18, null, 34);
  const stemMesh = markNamedPart(makeMesh('mine_core_column', stemGeo, matSteel));
  coreOffset.add(stemMesh);
  stemGeo.dispose();

  const beaconRingGeo = new THREE.TorusGeometry(L.rCore * 0.86, 0.012 * S, 10, 22);
  const beaconRing = markNamedPart(makeMesh('mine_core_beacon_ring', beaconRingGeo, matBeacon, false));
  beaconRing.rotation.x = Math.PI * 0.5;
  beaconRing.position.set(0, 0.034 * S, 0);
  coreOffset.add(beaconRing);
  beaconRingGeo.dispose();

  const emitterGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rDome * 0.58, 0)));
  const emitterMesh = markNamedPart(makeMesh('mine_core_emitter', emitterGeo, matBeacon, false));
  emitterMesh.position.set(0, 0.044 * S, 0);
  coreOffset.add(emitterMesh);
  emitterGeo.dispose();

  const domeGeo = makeLatheProfile([
    [0, 0.022 * S],
    [L.rDome, 0.022 * S],
    [L.rDome * 0.96, 0.042 * S],
    [L.rDome * 0.72, 0.060 * S],
    [L.rDome * 0.34, 0.068 * S],
    [0, 0.070 * S]
  ], 18, null, 55);
  const domeMesh = markNamedPart(makeMesh('mine_core_dome', domeGeo, matGlass, false));
  coreOffset.add(domeMesh);
  domeGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0.062 * S],
    [L.rDome * 0.44, 0.062 * S],
    [L.rDome * 0.36, 0.074 * S],
    [0, 0.074 * S]
  ], 14, null, 34);
  const capMesh = makeMesh('mine_core_cap', capGeo, matTrim);
  coreOffset.add(capMesh);
  capGeo.dispose();

  // 10. Rear-Hinged Protective Arming Shroud (Zeroed Hinge Pivot -> lid_pivot)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: armedAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [-armedAmount * 1.65, 0, 0]
  });

  const lidPts = [
    [-L.lidW * 0.34, 0],
    [L.lidW * 0.34, 0],
    [L.lidW * 0.50, L.lidDepth * 0.32],
    [L.lidW * 0.50, L.lidDepth * 0.72],
    [L.lidW * 0.32, L.lidDepth],
    [-L.lidW * 0.32, L.lidDepth],
    [-L.lidW * 0.50, L.lidDepth * 0.72],
    [-L.lidW * 0.50, L.lidDepth * 0.32]
  ];
  const lidPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lidPts, L.lidThick, 0.005 * S, {
    axis: 'y',
    cornerRadius: 0.008 * S,
    bevelSegments: 2
  }));
  const lidPlate = markNamedPart(makeMesh('mine_safety_shroud', lidPlateGeo, matArmor));
  lidPlate.position.set(0, L.lidThick * 0.5 + 0.036 * S, 0);
  lidOffset.add(lidPlate);
  lidPlateGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.024 * S, 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`mine_lid_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matSteel);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * L.lidW * 0.22, 0, 0);
    lidOffset.add(knuckle);

    const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.044 * S, 0.022 * S, 0.004 * S, 1, 2.6));
    const arm = makeMesh(`mine_lid_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matTrim);
    arm.position.set(sx * L.lidW * 0.22, 0.022 * S, 0.012 * S);
    lidOffset.add(arm);
    armGeo.dispose();
  }
  hingeKnuckleGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.016 * S, 0.024 * S, 0.004 * S, 1, 2.8));
  const latchMesh = makeMesh('mine_lid_latch', latchGeo, matHazard);
  latchMesh.position.set(0, 0.036 * S + L.lidThick * 0.5, L.lidDepth + 0.006 * S);
  lidOffset.add(latchMesh);
  latchGeo.dispose();

  // 11. Sockets & Analytical Collider
  addSocket('interior_socket', coreOffset, [0, 0.044 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('top_stack', lidOffset, [0, 0.036 * S + L.lidThick, L.lidDepth * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.hullTopY + L.collarH + 0.006 * S, L.rDeck * 0.52], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_tactical_mine',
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