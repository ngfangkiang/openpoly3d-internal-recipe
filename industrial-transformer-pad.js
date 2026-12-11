// Asset: industrial_transformer_pad | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: Concrete plinth, finned oil tank, 3 HV porcelain bushings, spinning cooling fan, conservator tank & safety bollards

export const meta = {
  id: 'industrial_transformer_pad',
  name: 'Industrial Transformer Pad',
  pack: 'factory_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'power_distribution', 'customizable_colorway'],
  sceneTags: ['transformer', 'substation', 'industrial', 'factory', 'power', 'electrical', 'machinery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left-side flanged high-voltage conduit entry port',
    port_b: 'Right-side flanged high-voltage conduit entry port'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'utility_olive',
      options: ['utility_olive', 'hazard_yellow', 'substation_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    finCount: {
      type: 'number',
      group: 'proportion',
      default: 6,
      min: 4,
      max: 8,
      step: 2
    },
    hasSafetyBollards: {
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
      min: 0.85,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Utility Olive Substation',
      values: { colorway: 'utility_olive', accentColor: '', finCount: 6, hasSafetyBollards: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Slate Unit',
      values: { colorway: 'substation_slate', accentColor: '', finCount: 4, hasSafetyBollards: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Hazard Grid Pad',
      values: { colorway: 'hazard_yellow', accentColor: '', finCount: 8, hasSafetyBollards: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Active Substation',
      values: { colorway: 'substation_slate', accentColor: '#00E5FF', finCount: 6, hasSafetyBollards: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open High-Capacity Pad',
      values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', finCount: 8, hasSafetyBollards: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'high_voltage_switchgear_cabinet',
    'industrial_cable_conduit_bridge',
    'factory_backup_diesel_generator',
    'substation_chainlink_security_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['utility_olive', 'hazard_yellow', 'substation_slate'], 'utility_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const finCount = clampInt(options.finCount, 4, 8, 6);
  const hasSafetyBollards = options.hasSafetyBollards !== undefined ? Boolean(options.hasSafetyBollards) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, finCount, hasSafetyBollards, nightMode, scale: S });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    utility_olive:    { tank: '#4A5D4E', iron: '#343B44', brass: '#D4A24C', hazard: '#E5A924', porcelain: '#8C4A32', concrete: '#7A828E', glow: '#FF9E2C' },
    hazard_yellow:    { tank: '#D99B26', iron: '#2F353E', brass: '#C6D0DC', hazard: '#E8B828', porcelain: '#7A4230', concrete: '#707884', glow: '#FF3B6B' },
    substation_slate: { tank: '#4D5A6B', iron: '#2A303A', brass: '#D4A24C', hazard: '#E5A924', porcelain: '#5E7C8A', concrete: '#767E8A', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.utility_olive;
  const glowHex = resolveHex(accentColor, pal.glow);

  const baseW = 2.20 * S;
  const baseH = 0.22 * S;
  const baseD = 1.66 * S;
  const skidH = 0.08 * S;
  const tankW = 1.32 * S;
  const tankH = 1.04 * S;
  const tankD = 0.94 * S;
  const tankBottomY = baseH + skidH;
  const tankCenterY = tankBottomY + tankH * 0.5;
  const tankTopY = tankBottomY + tankH;
  const lidH = 0.08 * S;
  const lidTopY = tankTopY + lidH;
  const fanX = 0.34 * S;
  const fanY = tankBottomY + 0.54 * S;
  const fanZ = tankD * 0.5 + 0.085 * S;
  const rFan = 0.22 * S;
  const leverX = -0.05 * S;
  const leverY = tankBottomY + 0.72 * S;
  const leverZ = tankD * 0.5 + 0.055 * S;
  const rConservator = 0.14 * S;
  const conservatorLen = 0.72 * S;
  const conservatorX = -0.34 * S;
  const conservatorY = lidTopY + 0.28 * S;
  const conservatorZ = -0.18 * S;
  const rBollard = 0.058 * S;
  const bollardH = 0.78 * S;
  const portX = tankW * 0.5 + 0.26 * S;
  const portY = tankBottomY + 0.28 * S;
  const portZ = -0.32 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, skidH, tankW, tankH, tankD,
    tankBottomY, tankCenterY, tankTopY, lidH, lidTopY,
    fanX, fanY, fanZ, rFan, leverX, leverY, leverZ,
    rConservator, conservatorLen, conservatorX, conservatorY, conservatorZ,
    rBollard, bollardH, portX, portY, portZ, finCount, hasSafetyBollards
  });

  const smooth = roleProfile.smoothness || 2.5;
  const matConcrete = makeMat('mat_trans_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.04, weathering: 'subtle'
  });
  const matTank = makeMat('mat_trans_tank', 'primary_surface', {
    color: pal.tank, roughness: 0.42, metalness: 0.34, hdrMetalness: 0.58,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matIron = makeMat('mat_trans_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_trans_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matFanBlade = makeMat('mat_trans_fan', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
  });
  const matPorcelain = makeMat('mat_trans_porcelain', 'secondary_trim', {
    color: pal.porcelain, roughness: 0.16, metalness: 0.06
  });
  const matHazard = makeMat('mat_trans_hazard', 'secondary_trim', {
    color: pal.hazard, roughness: 0.46, metalness: 0.12
  });
  const matBeacon = makeMat('mat_trans_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.utility_olive;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_trans_tank) matByName.mat_trans_tank.color.set(p.tank);
    if (matByName.mat_trans_iron) matByName.mat_trans_iron.color.set(p.iron);
    if (matByName.mat_trans_brass) matByName.mat_trans_brass.color.set(p.brass);
    if (matByName.mat_trans_fan) matByName.mat_trans_fan.color.set(p.brass);
    if (matByName.mat_trans_porcelain) matByName.mat_trans_porcelain.color.set(p.porcelain);
    if (matByName.mat_trans_hazard) matByName.mat_trans_hazard.color.set(p.hazard);
    if (matByName.mat_trans_concrete) matByName.mat_trans_concrete.color.set(p.concrete);
    if (matByName.mat_trans_beacon) {
      matByName.mat_trans_beacon.color.set(gHex);
      setDayEmissive(matByName.mat_trans_beacon, gHex, 0.28);
      setNightEmissive(matByName.mat_trans_beacon, gHex, 1.55);
    }
  });

  // 1. Concrete Foundation Pad & Steel Anchor Plates
  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.036 * S, 2, smooth));
  const baseSlab = markNamedPart(makeMesh('trans_concrete_pad', padGeo, matConcrete));
  baseSlab.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(baseSlab);
  padGeo.dispose();

  const plinthTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.14 * S, 0.028 * S, L.baseD - 0.14 * S, 0.010 * S, 1, 2.6));
  const plinthTrim = makeMesh('trans_pad_collar', plinthTrimGeo, matIron);
  plinthTrim.position.set(0, L.baseH + 0.008 * S, 0);
  animGroup.add(plinthTrim);
  plinthTrimGeo.dispose();

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.skidH + 0.02 * S, L.tankD + 0.16 * S, 0.012 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const skid = markNamedPart(makeMesh(`trans_skid_beam_${sgn > 0 ? 'l' : 'r'}`, skidGeo, matIron));
    skid.position.set(sgn * (L.tankW * 0.36), L.baseH + L.skidH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const anchorBoltGeo = makeRoundedBox(0.052 * S, 0.032 * S, 0.052 * S, 0.008 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`trans_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matBrass);
      bolt.position.set(sx * (L.tankW * 0.36), L.baseH + L.skidH + 0.008 * S, sz * (L.tankD * 0.5 + 0.035 * S));
      animGroup.add(bolt);
    }
  }
  anchorBoltGeo.dispose();

  // 2. Main Transformer Steel Tank & Bolted Top Lid
  const tankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tankW, L.tankH, L.tankD, 0.042 * S, 2, smooth));
  const tankMesh = markNamedPart(makeMesh('trans_main_tank', tankGeo, matTank));
  tankMesh.position.set(0, L.tankCenterY, 0);
  animGroup.add(tankMesh);
  tankGeo.dispose();

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tankW + 0.08 * S, L.lidH, L.tankD + 0.08 * S, 0.024 * S, 2, 2.6));
  const lidMesh = markNamedPart(makeMesh('trans_tank_lid', lidGeo, matIron));
  lidMesh.position.set(0, L.tankTopY + L.lidH * 0.44, 0);
  animGroup.add(lidMesh);
  lidGeo.dispose();

  const lidBoltGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.028 * S, 6);
  for (const sx of [-1, 1]) {
    for (const zFrac of [-0.36, 0, 0.36]) {
      const lBolt = makeMesh(`trans_lid_bolt_${sx > 0 ? 'l' : 'r'}_${zFrac === 0 ? 'm' : zFrac > 0 ? 'f' : 'b'}`, lidBoltGeo, matBrass);
      lBolt.position.set(sx * (L.tankW * 0.5 + 0.012 * S), L.lidTopY + 0.006 * S, zFrac * L.tankD);
      animGroup.add(lBolt);
    }
  }
  lidBoltGeo.dispose();

  const lugGeo = new THREE.TorusGeometry(0.042 * S, 0.012 * S, 6, 12, Math.PI);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lug = makeMesh(`trans_lift_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lugGeo, matIron);
      lug.position.set(sx * (L.tankW * 0.45), L.lidTopY - 0.005 * S, sz * (L.tankD * 0.42));
      lug.rotation.y = Math.PI * 0.25 * sx * sz;
      animGroup.add(lug);
    }
  }
  lugGeo.dispose();

  // 3. Cooling Radiator Fin Banks (Left & Right) + Manifold Pipes
  const finSpanZ = L.tankD * 0.68;
  const finSpacing = finSpanZ / Math.max(1, L.finCount - 1);
  const finW = 0.22 * S;
  const finH = L.tankH * 0.72;
  const finThick = 0.028 * S;
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(finW, finH, finThick, 0.008 * S, 1, 2.5));

  for (const sgn of [-1, 1]) {
    const bankX = sgn * (L.tankW * 0.5 + finW * 0.46);
    for (let i = 0; i < L.finCount; i++) {
      const fz = -finSpanZ * 0.5 + i * finSpacing;
      const fin = makeMesh(`trans_rad_fin_${sgn > 0 ? 'l' : 'r'}_${i + 1}`, finGeo, matTank);
      fin.position.set(bankX, L.tankCenterY + 0.02 * S, fz);
      animGroup.add(fin);
    }
    for (const [mTag, my] of [['top', L.tankCenterY + finH * 0.36], ['bot', L.tankCenterY - finH * 0.34]]) {
      makeStrutBetween(
        `trans_rad_header_${sgn > 0 ? 'l' : 'r'}_${mTag}`,
        [bankX, my, -finSpanZ * 0.52],
        [bankX, my, finSpanZ * 0.52],
        0.028 * S, matIron, { embed: 0.01 * S, radialSeg: 8, parent: animGroup }
      );
      makeStrutBetween(
        `trans_rad_feed_${sgn > 0 ? 'l' : 'r'}_${mTag}`,
        [sgn * (L.tankW * 0.46), my, 0],
        [bankX, my, 0],
        0.036 * S, matIron, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }
  finGeo.dispose();

  // 4. Three High-Voltage Ribbed Porcelain Bushings & Copper Busbars
  const turretGeo = makeLatheProfile([
    [0, 0], [0.088 * S, 0], [0.088 * S, 0.04 * S], [0.072 * S, 0.08 * S], [0, 0.08 * S]
  ], 12);
  const bushingGeo = makeLatheProfile([
    [0, 0],
    [0.056 * S, 0], [0.068 * S, 0.045 * S], [0.044 * S, 0.07 * S],
    [0.074 * S, 0.115 * S], [0.042 * S, 0.145 * S],
    [0.070 * S, 0.19 * S], [0.040 * S, 0.22 * S],
    [0.064 * S, 0.265 * S], [0.036 * S, 0.295 * S],
    [0.054 * S, 0.34 * S], [0.032 * S, 0.37 * S],
    [0, 0.37 * S]
  ], 14);
  const lugCapGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.032 * S, 0.055 * S], [0.018 * S, 0.085 * S], [0, 0.085 * S]
  ], 10);

  const bushingPositions = [-0.34 * S, 0, 0.34 * S];
  const bushingZ = 0.14 * S;
  const bushingTipY = L.lidTopY + 0.065 * S + 0.36 * S + 0.05 * S;

  for (let b = 0; b < bushingPositions.length; b++) {
    const bx = bushingPositions[b];
    const turret = makeMesh(`trans_bushing_turret_${b + 1}`, turretGeo, matIron);
    turret.position.set(bx, L.lidTopY - 0.01 * S, bushingZ);
    animGroup.add(turret);

    const porcelain = markNamedPart(makeMesh(`trans_hv_bushing_${b + 1}`, bushingGeo, matPorcelain));
    porcelain.position.set(bx, L.lidTopY + 0.062 * S, bushingZ);
    animGroup.add(porcelain);

    const terminal = makeMesh(`trans_hv_terminal_${b + 1}`, lugCapGeo, matBrass);
    terminal.position.set(bx, L.lidTopY + 0.422 * S, bushingZ);
    animGroup.add(terminal);
  }
  turretGeo.dispose();
  bushingGeo.dispose();
  lugCapGeo.dispose();

  for (let b = 0; b < 2; b++) {
    const xA = bushingPositions[b];
    const xB = bushingPositions[b + 1];
    const busGeo = makeTaperedTube([
      [xA, bushingTipY, bushingZ],
      [(xA + xB) * 0.5, bushingTipY + 0.045 * S, bushingZ - 0.035 * S],
      [xB, bushingTipY, bushingZ]
    ], 0.012 * S, 10, 8);
    const bus = makeMesh(`trans_copper_busbar_${b + 1}`, busGeo, matBrass);
    animGroup.add(bus);
    busGeo.dispose();
  }

  // 5. Hero Asymmetry: Overhead Oil Conservator Expansion Tank (Left-Rear Top)
  const consGeo = makeLatheProfile([
    [0, -L.conservatorLen * 0.5],
    [L.rConservator * 0.88, -L.conservatorLen * 0.5],
    [L.rConservator, -L.conservatorLen * 0.42],
    [L.rConservator, L.conservatorLen * 0.42],
    [L.rConservator * 0.88, L.conservatorLen * 0.5],
    [0, L.conservatorLen * 0.5]
  ], 16);
  consGeo.rotateX(Math.PI * 0.5);
  const conservatorMesh = markNamedPart(makeMesh('trans_conservator_tank', consGeo, matTank));
  conservatorMesh.position.set(L.conservatorX, L.conservatorY, L.conservatorZ);
  animGroup.add(conservatorMesh);
  consGeo.dispose();

  for (const [idx, cz] of [[1, L.conservatorZ - 0.20 * S], [2, L.conservatorZ + 0.20 * S]]) {
    makeStrutBetween(
      `trans_conservator_strut_${idx}`,
      [L.conservatorX, L.lidTopY - 0.01 * S, cz],
      [L.conservatorX, L.conservatorY - L.rConservator * 0.72, cz],
      0.022 * S, matIron, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const consCapGeo = new THREE.CylinderGeometry(L.rConservator * 0.76, L.rConservator * 0.76, 0.024 * S, 14);
  consCapGeo.rotateX(Math.PI * 0.5);
  const consCap = makeMesh('trans_conservator_cap', consCapGeo, matIron);
  consCap.position.set(L.conservatorX, L.conservatorY, L.conservatorZ + L.conservatorLen * 0.5 + 0.008 * S);
  animGroup.add(consCap);
  consCapGeo.dispose();

  const matSightGauge = makeCanvasDecal('mat_trans_sight_gauge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#ECEFF4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D99B26';
    ctx2d.fillRect(0, h * 0.48, w, h * 0.52);
    ctx2d.strokeStyle = '#1E242E';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#1E242E';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OIL', w * 0.5, h * 0.38, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.20, metalness: 0.05 });
  mountSurfaceDecal('trans_oil_sight_decal', consCap, matSightGauge, [L.rConservator * 1.32, L.rConservator * 1.32], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 6. Status Beacon Strobe (Right-Rear Top Asymmetry)
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [0.08 * S, 0], [0.08 * S, 0.045 * S], [0.058 * S, 0.075 * S], [0, 0.075 * S]
  ], 12);
  const beaconBase = makeMesh('trans_beacon_base', beaconBaseGeo, matIron);
  beaconBase.position.set(0.46 * S, L.lidTopY - 0.008 * S, -0.26 * S);
  const beaconGlobe = markNamedPart(makeMesh('trans_status_beacon', new THREE.SphereGeometry(0.068 * S, 12, 10), matBeacon, false));
  beaconGlobe.position.set(0.46 * S, L.lidTopY + 0.095 * S, -0.26 * S);
  animGroup.add(beaconBase, beaconGlobe);
  beaconBaseGeo.dispose();

  // 7. Front Recessed Control Cabinet, Telemetry Stencil, Oil Temp Dial & Disconnect Lever
  const ctrlW = 0.52 * S;
  const ctrlH = 0.64 * S;
  const ctrlD = 0.11 * S;
  const ctrlX = -0.32 * S;
  const ctrlY = L.tankBottomY + 0.54 * S;
  const ctrlZ = L.tankD * 0.5 + ctrlD * 0.42;

  const ctrlBoxGeo = makeRecessedPanel(ctrlW, ctrlH, ctrlD, 0.048 * S, 0.036 * S, 0.012 * S, { upAxis: '+z' });
  const ctrlBox = markNamedPart(makeMesh('trans_control_cabinet', ctrlBoxGeo, matIron));
  ctrlBox.position.set(ctrlX, ctrlY, ctrlZ);
  animGroup.add(ctrlBox);
  ctrlBoxGeo.dispose();

  const ctrlBackingGeo = makeRoundedBox(ctrlW - 0.11 * S, ctrlH - 0.11 * S, 0.016 * S, 0.004 * S, 1, 2.5);
  const ctrlBacking = makeMesh('trans_control_plate', ctrlBackingGeo, matTank);
  ctrlBacking.position.set(ctrlX, ctrlY, ctrlZ + ctrlD * 0.5 - 0.028 * S);
  animGroup.add(ctrlBacking);
  ctrlBackingGeo.dispose();

  const matHazardPanel = makeCanvasDecal('mat_trans_hazard_panel', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2029';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E8B828';
    ctx2d.fillRect(16, 16, w - 32, h * 0.36);
    ctx2d.fillStyle = '#161A20';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h * 0.20, w - 56);
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('13.8 kV / 480 V', w * 0.5, h * 0.32, w - 56);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(24, h * 0.46, w - 48, h * 0.44);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('LOAD: 74% NOMINAL', w * 0.5, h * 0.64, w - 72);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillText('CORE TEMP: 62 C', w * 0.5, h * 0.80, w - 72);
  }, {
    width: 512, height: 512, transparent: false, roughness: 0.28, metalness: 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.72
  });
  mountSurfaceDecal('trans_front_telemetry', ctrlBacking, matHazardPanel, [ctrlW - 0.14 * S, ctrlH - 0.16 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Circular Analog Temp Gauge above Lever
  const rDial = 0.072 * S;
  const dialBezelGeo = makeLatheProfile([
    [0, 0], [rDial, 0], [rDial, 0.032 * S], [rDial * 0.88, 0.042 * S], [0, 0.042 * S]
  ], 16);
  dialBezelGeo.rotateX(Math.PI * 0.5);
  const dialBezel = makeMesh('trans_temp_dial_bezel', dialBezelGeo, matBrass);
  dialBezel.position.set(L.leverX, L.tankBottomY + 0.88 * S, L.tankD * 0.5 + 0.008 * S);
  animGroup.add(dialBezel);
  dialBezelGeo.dispose();

  const matTempDial = makeCanvasDecal('mat_trans_temp_dial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('kVA', w * 0.5, h * 0.78, w * 0.55);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.20, metalness: 0.05 });
  mountSurfaceDecal('trans_temp_dial_decal', dialBezel, matTempDial, [rDial * 1.62, rDial * 1.62], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Articulated Disconnect Breaker Lever (Hinged X)
  const leverBoxGeo = makeRoundedBox(0.08 * S, 0.14 * S, 0.06 * S, 0.010 * S, 1, 2.6);
  const leverBox = makeMesh('trans_breaker_housing', leverBoxGeo, matIron);
  leverBox.position.set(L.leverX, L.leverY, L.tankD * 0.5 + 0.025 * S);
  animGroup.add(leverBox);
  leverBoxGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX, L.leverY, L.leverZ], {
    role: 'disconnect_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 55] }
  }));
  const leverArmGeo = makeRoundedBox(0.024 * S, 0.14 * S, 0.024 * S, 0.005 * S, 1, 2.5);
  const leverArm = makeMesh('trans_breaker_arm', leverArmGeo, matBrass);
  leverArm.position.set(0, -0.055 * S, 0.028 * S);
  const leverGripGeo = makeRoundedBox(0.072 * S, 0.032 * S, 0.032 * S, 0.008 * S, 1, 2.5);
  const leverGrip = makeMesh('trans_breaker_grip', leverGripGeo, matHazard);
  leverGrip.position.set(0, -0.125 * S, 0.036 * S);
  leverPivot.add(leverArm, leverGrip);
  leverArmGeo.dispose();
  leverGripGeo.dispose();

  // 8. Forced-Air Cooling Fan Shroud & Spinning Rotor Pivot (Right-Front +Z)
  const shroudGeo = makeLatheProfile([
    [L.rFan * 1.04, 0], [L.rFan * 1.24, 0], [L.rFan * 1.24, 0.13 * S],
    [L.rFan * 1.08, 0.15 * S], [L.rFan * 1.02, 0.13 * S], [L.rFan * 1.02, 0.02 * S], [L.rFan * 1.04, 0]
  ], 20);
  shroudGeo.rotateX(Math.PI * 0.5);
  const fanShroud = markNamedPart(makeMesh('trans_fan_shroud', shroudGeo, matIron));
  fanShroud.position.set(L.fanX, L.fanY, L.tankD * 0.5 - 0.01 * S);
  animGroup.add(fanShroud);
  shroudGeo.dispose();

  const fanBackGeo = new THREE.CylinderGeometry(L.rFan * 1.03, L.rFan * 1.03, 0.024 * S, 18);
  fanBackGeo.rotateX(Math.PI * 0.5);
  const fanBack = makeMesh('trans_fan_backing', fanBackGeo, matIron);
  fanBack.position.set(L.fanX, L.fanY, L.tankD * 0.5 + 0.012 * S);
  animGroup.add(fanBack);
  fanBackGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.fanX, L.fanY, L.fanZ], {
    role: 'cooling_fan', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 48, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));

  const hubGeo = makeLatheProfile([
    [0, -0.036 * S], [0.058 * S, -0.036 * S], [0.058 * S, 0.024 * S], [0.038 * S, 0.042 * S], [0, 0.042 * S]
  ], 12);
  hubGeo.rotateX(Math.PI * 0.5);
  rotorPivot.add(makeMesh('trans_fan_hub', hubGeo, matIron));
  hubGeo.dispose();

  const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.rFan * 0.78, 0.014 * S, 0.004 * S, 1, 2.4));
  const bladeCount = 6;
  for (let i = 0; i < bladeCount; i++) {
    const ang = (i / bladeCount) * Math.PI * 2;
    const holder = new THREE.Group();
    holder.rotation.z = ang;
    const blade = makeMesh(`trans_fan_blade_${i + 1}`, bladeGeo, matFanBlade);
    blade.position.set(0, L.rFan * 0.50, 0);
    blade.rotation.y = 0.36;
    holder.add(blade);
    rotorPivot.add(holder);
  }
  bladeGeo.dispose();

  const guardRingGeo = new THREE.TorusGeometry(L.rFan * 0.68, 0.009 * S, 6, 18);
  const guardRing = makeMesh('trans_fan_guard_ring', guardRingGeo, matIron);
  guardRing.position.set(L.fanX, L.fanY, L.fanZ + 0.052 * S);
  animGroup.add(guardRing);
  guardRingGeo.dispose();

  const guardBarGeo = makeRoundedBox(L.rFan * 2.15, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  const gBarH = makeMesh('trans_fan_guard_h', guardBarGeo, matIron);
  gBarH.position.set(L.fanX, L.fanY, L.fanZ + 0.056 * S);
  const gBarV = makeMesh('trans_fan_guard_v', guardBarGeo, matIron);
  gBarV.rotation.z = Math.PI * 0.5;
  gBarV.position.set(L.fanX, L.fanY, L.fanZ + 0.064 * S);
  animGroup.add(gBarH, gBarV);
  guardBarGeo.dispose();

  // 9. Side Pipe Conduit Ports (port_a / port_b) & Rear Grounding Detail
  const flangeGeo = makeLatheProfile([
    [0.075 * S, 0], [0.145 * S, 0], [0.145 * S, 0.036 * S],
    [0.112 * S, 0.036 * S], [0.112 * S, 0.24 * S], [0.075 * S, 0.24 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const flange = markNamedPart(makeMesh(`trans_conduit_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matIron));
    flange.rotation.z = -sgn * Math.PI * 0.5;
    flange.position.set(sgn * (L.tankW * 0.5 + 0.01 * S), L.portY, L.portZ);
    animGroup.add(flange);
  }
  flangeGeo.dispose();

  const rearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.52 * S, 0.12 * S, 0.018 * S, 1, 2.6));
  const rearBox = markNamedPart(makeMesh('trans_rear_junction_box', rearBoxGeo, matIron));
  rearBox.position.set(0.24 * S, L.tankBottomY + 0.52 * S, -L.tankD * 0.5 - 0.045 * S);
  animGroup.add(rearBox);
  rearBoxGeo.dispose();

  makeStrutBetween(
    'trans_grounding_rod',
    [-0.36 * S, L.tankBottomY + 0.32 * S, -L.tankD * 0.5 - 0.02 * S],
    [-0.36 * S, L.baseH - 0.02 * S, -L.tankD * 0.5 - 0.08 * S],
    0.018 * S, matBrass, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );

  const matRearStencil = makeCanvasDecal('mat_trans_rear_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8B828';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#181C24';
    for (let sx = -h; sx < w + h; sx += 56) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + 26, 0);
      ctx2d.lineTo(sx - 18, h);
      ctx2d.lineTo(sx - 44, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#181C24';
    ctx2d.fillRect(42, h * 0.24, w - 84, h * 0.52);
    ctx2d.fillStyle = '#E8B828';
    ctx2d.font = 'bold 38px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAUTION: HOT OIL', w * 0.5, h * 0.58, w - 108);
  }, { width: 512, height: 192, roughness: 0.42, metalness: 0.08 });
  mountSurfaceDecal('trans_rear_caution_decal', tankMesh, matRearStencil, [0.54 * S, 0.20 * S], {
    face: '-z', offsetUV: [0.24 * S, 0.10 * S], surfaceOffset: 0.005 * S, parent: animGroup
  });

  // 10. Conditional Structure: 4 Corner Crash Bollards & Rear Safety Guard Rail
  if (L.hasSafetyBollards) {
    const bollardGeo = makeLatheProfile([
      [0, 0], [L.rBollard * 1.45, 0], [L.rBollard * 1.45, 0.036 * S],
      [L.rBollard, 0.045 * S], [L.rBollard, L.bollardH - 0.05 * S],
      [L.rBollard * 0.82, L.bollardH], [0, L.bollardH]
    ], 12);
    const bandGeo = new THREE.CylinderGeometry(L.rBollard + 0.005 * S, L.rBollard + 0.005 * S, 0.08 * S, 12);

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const bx = sx * (L.baseW * 0.5 - 0.14 * S);
        const bz = sz * (L.baseD * 0.5 - 0.14 * S);
        const bollard = markNamedPart(makeMesh(`trans_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bollardGeo, matHazard));
        bollard.position.set(bx, L.baseH - 0.015 * S, bz);
        animGroup.add(bollard);

        const band = makeMesh(`trans_bollard_band_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bandGeo, matIron);
        band.position.set(bx, L.baseH + L.bollardH * 0.72, bz);
        animGroup.add(band);
      }
    }
    bollardGeo.dispose();
    bandGeo.dispose();

    const railY = L.baseH + L.bollardH * 0.78;
    const railZ = -(L.baseD * 0.5 - 0.14 * S);
    const railSpanX = L.baseW * 0.5 - 0.14 * S;
    makeStrutBetween('trans_rear_guard_rail', [-railSpanX, railY, railZ], [railSpanX, railY, railZ], 0.022 * S, matHazard, {
      embed: 0.02 * S, radialSeg: 8, parent: animGroup
    });
  }

  // 11. Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [-L.portX, L.portY, L.portZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.portX, L.portY, L.portZ], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(baseSlab, { name: 'col_transformer_pad', type: 'box', parentNode: animGroup, layer: 'mechanism' });
  addAutoCollider(tankMesh, { name: 'col_transformer_tank', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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