// Asset: optical_transceiver_module | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Optical Transceiver Module (QSFP-DD / OSFP 光模块) with hinged bail latch, heatsink fins & gold-finger PCB
export const meta = {
  id: 'optical_transceiver_module',
  name: 'Optical Transceiver Module',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_latch', 'tech_component', 'customizable_colorway'],
  sceneTags: ['optical', 'transceiver', 'sfp', 'qsfp', 'fiber', 'network', 'hardware', 'tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Front duplex LC optical port bay for fiber optic patch cable or laser test probe',
    top_stack: 'Top thermal deck for stacking diagnostic modules or small tech props',
    slot_1: 'Rear gold-finger PCB edge connector interface for switch cage docking'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'datacenter_silver',
      options: ['datacenter_silver', 'stealth_obsidian', 'industrial_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyLength: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.74,
      max: 1.16,
      step: 0.06
    },
    finCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 0,
      max: 7,
      step: 1
    },
    hasDustCap: {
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
    }
  },
  presets: {
    default_hero: {
      label: '800G OSFP Silver Transceiver',
      values: { colorway: 'datacenter_silver', accentColor: '', bodyLength: 0.94, finCount: 5, hasDustCap: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact SFP+ Low-Profile',
      values: { colorway: 'stealth_obsidian', accentColor: '', bodyLength: 0.74, finCount: 0, hasDustCap: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Heavy 1.6T Finned Unlocked',
      values: { colorway: 'industrial_amber', accentColor: '', bodyLength: 1.16, finCount: 7, hasDustCap: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Active Laser Link (Night)',
      values: { colorway: 'stealth_obsidian', accentColor: '#00E5FF', bodyLength: 0.98, finCount: 5, hasDustCap: false, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Long-Reach 1550nm Module',
      values: { colorway: 'datacenter_silver', accentColor: '#FF3B6B', bodyLength: 0.84, finCount: 3, hasDustCap: true, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'fiber_optic_patch_cable',
    'network_switch_blade',
    'optical_power_meter',
    'server_rack_cage_bay'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['datacenter_silver', 'stealth_obsidian', 'industrial_amber'], 'datacenter_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyLength = clamp(options.bodyLength, 0.74, 1.16, 0.94);
  const finCount = clampInt(options.finCount, 0, 7, 5);
  const hasDustCap = options.hasDustCap !== undefined ? Boolean(options.hasDustCap) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bodyLength, finCount, hasDustCap, openAmount, nightMode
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
    datacenter_silver: { chassis: '#B8C4D0', trim: '#3A414A', pcb: '#1E5B3A', gold: '#E6B84C', latch: '#2F6FD6', led: '#00E5FF', rubber: '#282D35' },
    stealth_obsidian:  { chassis: '#3C434E', trim: '#232830', pcb: '#194D33', gold: '#DFB048', latch: '#00C4E0', led: '#00E5FF', rubber: '#1F2329' },
    industrial_amber:  { chassis: '#8E98A4', trim: '#323842', pcb: '#245E3E', gold: '#F2BE46', latch: '#E07A22', led: '#FF9E2C', rubber: '#2B2F36' }
  };
  const pal = PALETTES[colorway] || PALETTES.datacenter_silver;
  const latchHex = resolveHex(accentColor, pal.latch);
  const ledHex = resolveHex(accentColor, pal.led);

  const footH = 0.016;
  const bodyW = 0.42;
  const bodyH = 0.24;
  const bodyD = bodyLength;
  const bodyMidY = footH + bodyH * 0.5;
  const bodyTopY = footH + bodyH;
  const frontZ = bodyD * 0.5;
  const rearZ = -bodyD * 0.5;
  const finBaseH = 0.018;
  const finH = 0.056;
  const finZoneD = bodyD * 0.56;
  const finZoneZ = -bodyD * 0.09;
  const pcbD = 0.19;
  const pcbW = bodyW * 0.72;
  const pcbH = 0.028;
  const faceD = 0.056;
  const faceCenterZ = frontZ + faceD * 0.5 - 0.012;
  const topStackY = finCount > 0 ? bodyTopY + finBaseH + finH : bodyTopY + 0.014;

  const L = strictLayout({
    footH, bodyW, bodyH, bodyD, bodyMidY, bodyTopY, frontZ, rearZ,
    finBaseH, finH, finZoneD, finZoneZ, pcbD, pcbW, pcbH,
    faceD, faceCenterZ, topStackY, finCount, hasDustCap
  });

  const matChassis = makeMat('mat_module_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_module_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.76
  });
  const matPcb = makeMat('mat_module_pcb', 'stone_mineral', {
    color: pal.pcb, roughness: 0.78, metalness: 0.04
  });
  const matGold = makeMat('mat_module_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLatch = makeMat('mat_module_latch', 'cloth_accent', {
    color: latchHex, roughness: 0.42, metalness: 0.12
  });
  const matRubber = makeMat('mat_module_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matLens = makeMat('mat_optical_lens', 'glass_clear', {
    color: '#D8F3FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.82, depthWrite: false
  });
  const matLed = makeMat('mat_optical_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.25,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.datacenter_silver;
    const lHex = rHex(applied.accentColor, p.latch);
    const eHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_module_chassis) matByName.mat_module_chassis.color.set(p.chassis);
    if (matByName.mat_module_trim) matByName.mat_module_trim.color.set(p.trim);
    if (matByName.mat_module_pcb) matByName.mat_module_pcb.color.set(p.pcb);
    if (matByName.mat_module_gold) matByName.mat_module_gold.color.set(p.gold);
    if (matByName.mat_module_latch) matByName.mat_module_latch.color.set(lHex);
    if (matByName.mat_module_rubber) matByName.mat_module_rubber.color.set(p.rubber);
    if (matByName.mat_optical_led) {
      matByName.mat_optical_led.color.set(eHex);
      setDayEmissive(matByName.mat_optical_led, eHex, 0.25);
      setNightEmissive(matByName.mat_optical_led, eHex, 1.55);
    }
  });

  // 1. Primary die-cast metal housing & elastomer feet
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.022, 2, 2.45));
  const chassisMesh = markNamedPart(makeMesh('module_chassis_main', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.bodyMidY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const footGeo = makeRoundedBox(0.085, L.footH + 0.008, 0.11, 0.006, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`chassis_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.068), L.footH * 0.5 + 0.004, sz * (L.bodyD * 0.5 - 0.11));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Front recessed optical bezel & dual LC duplex transceiver ports
  const faceGeo = makeRecessedPanel(L.bodyW - 0.022, L.bodyH - 0.022, L.faceD, 0.026, 0.036, 0.008, { upAxis: '+z' });
  const faceMesh = markNamedPart(makeMesh('module_front_face', faceGeo, matTrim));
  faceMesh.position.set(0, L.bodyMidY, L.faceCenterZ);
  animGroup.add(faceMesh);
  faceGeo.dispose();

  const portSleeveGeo = makeRecessedPanel(0.132, 0.128, 0.034, 0.016, 0.024, 0.004, { upAxis: '+z' });
  const ferruleGeo = makeLatheProfile([
    [0, 0], [0.024, 0], [0.024, 0.028], [0.017, 0.034], [0.015, 0.034], [0, 0.032]
  ], 14);
  ferruleGeo.rotateX(Math.PI * 0.5);
  const coreGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.012, 12);
  coreGeo.rotateX(Math.PI * 0.5);
  const lensGeo = new THREE.SphereGeometry(0.013, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55);
  lensGeo.rotateX(Math.PI * 0.5);

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const px = sx * 0.088;
    const py = L.bodyMidY - 0.006;
    const sleeve = markNamedPart(makeMesh(`optical_port_${side}`, portSleeveGeo, matChassis));
    sleeve.position.set(px, py, L.frontZ + 0.012);
    animGroup.add(sleeve);

    const ferrule = makeMesh(`ceramic_ferrule_${side}`, ferruleGeo, matGold);
    ferrule.position.set(px, py, L.frontZ + 0.002);
    animGroup.add(ferrule);

    const core = makeMesh(`laser_core_${side}`, coreGeo, matLed, false);
    core.position.set(px, py, L.frontZ + 0.034);
    animGroup.add(core);

    const lens = makeMesh(`optical_lens_${side}`, lensGeo, matLens, false);
    lens.position.set(px, py, L.frontZ + 0.036);
    animGroup.add(lens);
  }
  portSleeveGeo.dispose();
  ferruleGeo.dispose();
  coreGeo.dispose();
  lensGeo.dispose();

  const sepGeo = makeRoundedBox(0.024, 0.136, 0.036, 0.005, 1, 2.5);
  const sepMesh = makeMesh('port_center_divider', sepGeo, matTrim);
  sepMesh.position.set(0, L.bodyMidY - 0.006, L.frontZ + 0.016);
  animGroup.add(sepMesh);
  sepGeo.dispose();

  const ledPillGeo = makeRoundedBox(0.032, 0.014, 0.016, 0.004, 1, 2.4);
  for (const [tag, sx] of [['tx', 1], ['rx', -1]]) {
    const ledPill = makeMesh(`status_led_${tag}`, ledPillGeo, matLed, false);
    ledPill.position.set(sx * 0.145, L.bodyTopY - 0.024, L.frontZ + 0.038);
    animGroup.add(ledPill);
  }
  ledPillGeo.dispose();

  // 3. EMI shielding collar & spring contact fingers
  const emiZ = L.frontZ - 0.175;
  const emiCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.018, L.bodyH + 0.016, 0.044, 0.010, 1, 2.6));
  const emiCollar = markNamedPart(makeMesh('emi_shield_collar', emiCollarGeo, matTrim));
  emiCollar.position.set(0, L.bodyMidY, emiZ);
  animGroup.add(emiCollar);
  emiCollarGeo.dispose();

  const fingerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.016, -0.028], [0.016, -0.028], [0.012, 0.028], [-0.012, 0.028]],
    0.014, 0.003, { axis: 'y', cornerRadius: 0.004, bevelSegments: 1 }
  ));
  for (let i = 0; i < 4; i++) {
    const fx = -0.135 + i * 0.09;
    const fTop = makeMesh(`emi_finger_top_${i + 1}`, fingerGeo, matChassis);
    fTop.position.set(fx, L.bodyTopY + 0.011, emiZ);
    animGroup.add(fTop);
  }
  fingerGeo.dispose();

  // 4. Side guide rails, locking detents & chunky Torx screws
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.044, L.bodyD * 0.74, 0.006, 1, 2.5));
  const detentGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.022, -0.024], [0.022, -0.024], [0.018, 0.024], [-0.010, 0.018]],
    0.022, 0.004, { axis: 'x', cornerRadius: 0.004, bevelSegments: 1 }
  ));
  const screwGeo = makeLatheProfile([[0, 0], [0.016, 0], [0.016, 0.010], [0.012, 0.014], [0, 0.014]], 8);

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const rail = makeMesh(`cage_guide_rail_${side}`, railGeo, matTrim);
    rail.position.set(sx * (L.bodyW * 0.5 + 0.006), L.bodyMidY - 0.018, -0.03);
    animGroup.add(rail);

    const detent = makeMesh(`cage_lock_detent_${side}`, detentGeo, matChassis);
    detent.position.set(sx * (L.bodyW * 0.5 + 0.010), L.bodyMidY + 0.038, L.frontZ - 0.25);
    animGroup.add(detent);

    for (const [zi, sz] of [[1, -0.24], [2, 0.14]]) {
      const screw = makeMesh(`chassis_screw_${side}_${zi}`, screwGeo, matGold);
      screw.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      screw.position.set(sx * (L.bodyW * 0.5 + 0.002), L.bodyMidY - 0.068, sz);
      animGroup.add(screw);
    }
  }
  railGeo.dispose();
  detentGeo.dispose();
  screwGeo.dispose();

  // 5. Top thermal heatsink array (structure knob: finCount 0..7)
  if (L.finCount > 0) {
    const hsBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.048, L.finBaseH + 0.012, L.finZoneD, 0.007, 1, 2.5));
    const hsBase = markNamedPart(makeMesh('heatsink_baseplate', hsBaseGeo, matTrim));
    hsBase.position.set(0, L.bodyTopY + L.finBaseH * 0.5 - 0.002, L.finZoneZ);
    animGroup.add(hsBase);
    hsBaseGeo.dispose();

    const spanX = L.bodyW - 0.11;
    const finW = Math.min(0.028, (spanX / Math.max(L.finCount, 1)) * 0.48);
    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(finW, L.finH + 0.008, L.finZoneD - 0.028, 0.005, 1, 2.5));
    for (let i = 0; i < L.finCount; i++) {
      const t = L.finCount === 1 ? 0 : (i / (L.finCount - 1)) - 0.5;
      const fin = makeMesh(`heatsink_fin_${i + 1}`, finGeo, matChassis);
      fin.position.set(t * spanX, L.bodyTopY + L.finBaseH + L.finH * 0.5 - 0.004, L.finZoneZ);
      animGroup.add(fin);
    }
    finGeo.dispose();

    const bridgeGeo = makeRoundedBox(L.bodyW - 0.072, 0.022, 0.036, 0.005, 1, 2.5);
    const bridge = makeMesh('heatsink_rear_bridge', bridgeGeo, matTrim);
    bridge.position.set(0, L.bodyTopY + L.finBaseH + 0.016, L.finZoneZ - L.finZoneD * 0.5 + 0.026);
    animGroup.add(bridge);
    bridgeGeo.dispose();
  } else {
    const flatPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.056, 0.018, L.bodyD * 0.62, 0.007, 1, 2.5));
    const flatPlate = markNamedPart(makeMesh('top_cover_lowprofile', flatPlateGeo, matTrim));
    flatPlate.position.set(0, L.bodyTopY + 0.006, -0.04);
    animGroup.add(flatPlate);
    flatPlateGeo.dispose();
  }

  // 6. Rear PCB gold-finger edge connector & alignment guide pins (back_34 detail)
  const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.044, L.bodyH - 0.044, 0.052, 0.012, 1, 2.5));
  const shroud = markNamedPart(makeMesh('rear_connector_shroud', shroudGeo, matTrim));
  shroud.position.set(0, L.bodyMidY, L.rearZ - 0.014);
  animGroup.add(shroud);
  shroudGeo.dispose();

  const pcbGeo = makeRoundedBox(L.pcbW, L.pcbH, L.pcbD + 0.036, 0.005, 1, 2.6);
  const pcbMesh = markNamedPart(makeMesh('rear_pcb_tongue', pcbGeo, matPcb));
  pcbMesh.position.set(0, L.bodyMidY - 0.010, L.rearZ - L.pcbD * 0.5 + 0.012);
  animGroup.add(pcbMesh);
  pcbGeo.dispose();

  const padGeo = makeRoundedBox(0.026, 0.009, L.pcbD * 0.68, 0.002, 1, 2.6);
  for (let i = 0; i < 6; i++) {
    const px = -L.pcbW * 0.38 + i * ((L.pcbW * 0.76) / 5);
    const padTop = makeMesh(`gold_finger_top_${i + 1}`, padGeo, matGold);
    padTop.position.set(px, L.bodyMidY - 0.010 + L.pcbH * 0.5 + 0.002, L.rearZ - L.pcbD * 0.56);
    animGroup.add(padTop);

    const padBot = makeMesh(`gold_finger_bot_${i + 1}`, padGeo, matGold);
    padBot.position.set(px, L.bodyMidY - 0.010 - L.pcbH * 0.5 - 0.002, L.rearZ - L.pcbD * 0.56);
    animGroup.add(padBot);
  }
  padGeo.dispose();

  const guidePinGeo = makeLatheProfile([[0, 0], [0.018, 0], [0.018, 0.088], [0.010, 0.104], [0, 0.104]], 10);
  guidePinGeo.rotateX(-Math.PI * 0.5);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const pin = makeMesh(`rear_guide_pin_${side}`, guidePinGeo, matChassis);
    pin.position.set(sx * (L.bodyW * 0.5 - 0.048), L.bodyMidY + 0.044, L.rearZ - 0.016);
    animGroup.add(pin);
  }
  guidePinGeo.dispose();

  // 7. Laser-etched technical specification decals (top deck & side housing)
  const matSpecDecal = makeCanvasDecal('mat_module_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E242B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#151B22';
    ctx2d.fillRect(10, 10, w - 20, 62);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('OSFP-800G-DR8', 26, 52, w - 52);
    ctx2d.fillStyle = '#1C222A';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('1310nm · 500m · CLASS 1 LASER', 26, 118, w - 52);
    ctx2d.font = '22px monospace';
    ctx2d.fillText('S/N: OP3D-2026-8841A', 26, 158, w - 52);
    ctx2d.fillStyle = '#11161C';
    for (let b = 0; b < 26; b++) {
      const bw = (b % 3 === 0) ? 8 : 4;
      ctx2d.fillRect(26 + b * 14, 180, bw, 46);
    }
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.08 });

  mountSurfaceDecal('module_side_label', chassisMesh, matSpecDecal, [L.bodyD * 0.44, L.bodyH * 0.56], {
    face: '+x',
    offsetUV: [0.02, 0.028],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const matTopBadge = makeCanvasDecal('mat_module_top_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C222B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8F4FA';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('800G OPTICAL', 24, 52, w - 48);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('TX ▲   RX ▼', 24, 96, w - 48);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.14 });

  mountSurfaceDecal('module_top_badge', chassisMesh, matTopBadge, [0.24, 0.10], {
    face: '+y',
    offsetUV: [0, -(L.frontZ - 0.085)],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 8. Articulated Hinged Bail Latch (lever_pivot -> lever_open_offset)
  const latchHingeY = L.footH + 0.044;
  const latchHingeZ = L.frontZ + 0.024;
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, latchHingeY, latchHingeZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 95] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [openAmount * 1.48, 0, 0] });

  const bailHalfW = L.bodyW * 0.5 + 0.016;
  const bailTopY = L.bodyH - 0.036;
  const knuckleGeo = makeLatheProfile([[0, 0], [0.022, 0], [0.022, 0.032], [0, 0.032]], 12);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const knuckle = makeMesh(`latch_knuckle_${side}`, knuckleGeo, matChassis);
    knuckle.position.set(sx * (L.bodyW * 0.5 - 0.008), 0, 0);
    leverOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  const bailPts = [
    [-bailHalfW, 0, 0],
    [-bailHalfW, 0.02, 0.032],
    [-bailHalfW, bailTopY, 0.036],
    [-bailHalfW * 0.72, bailTopY + 0.022, 0.040],
    [bailHalfW * 0.72, bailTopY + 0.022, 0.040],
    [bailHalfW, bailTopY, 0.036],
    [bailHalfW, 0.02, 0.032],
    [bailHalfW, 0, 0]
  ];
  const bailGeo = makeTaperedTube(bailPts, 0.013, 24, 10, { profile: 'round' });
  const bailMesh = markNamedPart(makeMesh('latch_bail_wire', bailGeo, matLatch));
  leverOffset.add(bailMesh);
  bailGeo.dispose();

  const pullTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.044, 0.038, 0.009, 1, 2.5));
  const pullTab = markNamedPart(makeMesh('latch_pull_tab', pullTabGeo, matLatch));
  pullTab.position.set(0, bailTopY + 0.028, 0.048);
  leverOffset.add(pullTab);
  pullTabGeo.dispose();

  const ribGeo = makeRoundedBox(0.13, 0.006, 0.042, 0.002, 1, 2.4);
  for (let r = -1; r <= 1; r++) {
    const rib = makeMesh(`latch_grip_rib_${r + 2}`, ribGeo, matTrim);
    rib.position.set(0, bailTopY + 0.028 + r * 0.012, 0.048);
    leverOffset.add(rib);
  }
  ribGeo.dispose();

  // 9. Optional Sliding Elastomer Dust Cap (structure knob: hasDustCap)
  if (L.hasDustCap) {
    const capPivot = markNamedPart(mountPivotAtLocal('drawer_cap_pivot', animGroup, [0, L.bodyMidY - 0.006, L.frontZ + 0.032], {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, 0.16] },
      defaultOpenRatio: openAmount
    }));
    const capOffset = makeOffsetGroup(capPivot, 'cap_slide_offset', { pos: [0, 0, openAmount * 0.13] });

    const capFaceGeo = makeRoundedBox(0.30, 0.118, 0.028, 0.008, 1, 2.4);
    const capFace = markNamedPart(makeMesh('dust_cap_body', capFaceGeo, matRubber));
    capFace.position.set(0, 0, 0.016);
    capOffset.add(capFace);
    capFaceGeo.dispose();

    const plugPinGeo = makeLatheProfile([[0, 0], [0.034, 0], [0.034, 0.026], [0.028, 0.034], [0, 0.034]], 12);
    plugPinGeo.rotateX(-Math.PI * 0.5);
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const pPin = makeMesh(`dust_cap_plug_${side}`, plugPinGeo, matRubber);
      pPin.position.set(sx * 0.088, 0, 0.012);
      capOffset.add(pPin);
    }
    plugPinGeo.dispose();

    const capTabGeo = makeRoundedBox(0.088, 0.034, 0.056, 0.007, 1, 2.4);
    const capTab = makeMesh('dust_cap_pull_tab', capTabGeo, matRubber);
    capTab.position.set(0, -0.012, 0.052);
    capOffset.add(capTab);
    capTabGeo.dispose();
  }

  // 10. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.bodyMidY - 0.006, L.frontZ + 0.044], [0, 0, 0], {
    accepts: ['pipe_port', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.bodyMidY - 0.010, L.rearZ - L.pcbD], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_optical_module',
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