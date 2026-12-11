// Asset: wall_lever_switch | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: wall-back (+Z front)

export const meta = {
  id: 'wall_lever_switch',
  name: 'Wall Lever Switch',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.44,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'interactive_lever', 'state_toggle', 'customizable_colorway'],
  sceneTags: ['lever', 'switch', 'wall', 'trigger', 'industrial', 'dungeon', 'mechanism'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    lever_grip: 'Center of the movable T-handle grip for hand IK or spark VFX attachment',
    top_stack: 'Top crown anchor for status signifiers or warning VFX',
    wall_mount: 'Rear wall contact anchor (+Z outward normal) for wall snapping or conduit coupling'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'industrial_iron',
      options: ['industrial_iron', 'dungeon_brass', 'hazard_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plateHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.44,
      max: 0.68,
      step: 0.04
    },
    accessoryKit: {
      type: 'select',
      group: 'structure',
      default: 'full_rig',
      options: ['full_rig', 'lamp_only', 'bare_switch']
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
      label: 'Industrial Iron Breaker',
      values: {
        colorway: 'industrial_iron',
        accentColor: '',
        plateHeight: 0.54,
        accessoryKit: 'full_rig',
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Dungeon Switch',
      values: {
        colorway: 'dungeon_brass',
        accentColor: '',
        plateHeight: 0.44,
        accessoryKit: 'bare_switch',
        openAmount: 0.0,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Heavy Hazard Master Lever',
      values: {
        colorway: 'hazard_steel',
        accentColor: '',
        plateHeight: 0.68,
        accessoryKit: 'full_rig',
        openAmount: 1.0,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Active Night Beacon Switch',
      values: {
        colorway: 'industrial_iron',
        accentColor: '#00E5FF',
        plateHeight: 0.56,
        accessoryKit: 'full_rig',
        openAmount: 1.0,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Brass Signal Lever',
      values: {
        colorway: 'dungeon_brass',
        accentColor: '#FF9E2C',
        plateHeight: 0.50,
        accessoryKit: 'lamp_only',
        openAmount: 0.5,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'stone_pressure_plate',
    'wall_mounted_torch',
    'industrial_fuse_box',
    'dungeon_portcullis_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeCogPoints, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['industrial_iron', 'dungeon_brass', 'hazard_steel'], 'industrial_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plateHeight = clamp(options.plateHeight, 0.44, 0.68, 0.54);
  const accessoryKit = pick(options.accessoryKit, ['full_rig', 'lamp_only', 'bare_switch'], 'full_rig');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, plateHeight, accessoryKit, openAmount, nightMode, scale: scaleVal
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
    industrial_iron: {
      plate: '#464D57',
      housing: '#5B6573',
      brass: '#D4A24C',
      iron: '#323842',
      grip: '#C93B4B',
      emissive: '#FF9E2C',
      pipe: '#8C6239'
    },
    dungeon_brass: {
      plate: '#524942',
      housing: '#6E5A48',
      brass: '#E2B454',
      iron: '#3A3430',
      grip: '#2F8F5B',
      emissive: '#00E5FF',
      pipe: '#A6783C'
    },
    hazard_steel: {
      plate: '#3B4048',
      housing: '#C9962E',
      brass: '#B8C4D0',
      iron: '#2B3038',
      grip: '#D93B3B',
      emissive: '#FF3B6B',
      pipe: '#5A6470'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.industrial_iron;
  const glowHex = resolveHex(accentColor, pal.emissive);
  const isPulled = openAmount >= 0.5;

  const S = scaleVal;
  const plateW = 0.36 * S;
  const plateH = plateHeight * S;
  const plateD = 0.044 * S;
  const boxW = plateW * 0.72;
  const boxH = plateH * 0.62;
  const boxD = 0.132 * S;
  const boxZ = plateD - 0.012 * S + boxD * 0.5;
  const boxY = -0.014 * S;
  const axleY = boxY + 0.012 * S;
  const axleZ = plateD - 0.012 * S + boxD - 0.032 * S;
  const rAxle = 0.034 * S;
  const leverLen = 0.34 * S;
  const rGrip = 0.030 * S;
  const gripHalfW = 0.095 * S;
  const rGauge = 0.056 * S;
  const rLamp = 0.054 * S;
  const rPipe = 0.020 * S;
  const hasLamp = accessoryKit === 'full_rig' || accessoryKit === 'lamp_only';
  const hasConduits = accessoryKit === 'full_rig';
  const lampBaseY = plateH * 0.5 - 0.016 * S;
  const topSocketY = hasLamp ? lampBaseY + 0.165 * S : plateH * 0.5 + 0.008 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const L = strictLayout({
    S, plateW, plateH, plateD, boxW, boxH, boxD, boxZ, boxY,
    axleY, axleZ, rAxle, leverLen, rGrip, gripHalfW, rGauge, rLamp, rPipe,
    hasLamp, hasConduits, lampBaseY, topSocketY, smoothVal
  });

  const matPlate = makeMat('mat_switch_plate', 'stone_mineral', {
    color: pal.plate, roughness: 0.86, metalness: 0.04, microKind: 'panel_lines'
  });
  const matHousing = makeMat('mat_switch_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.54, metalness: 0.20, microKind: 'metal'
  });
  const matBrass = makeMat('mat_switch_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_switch_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matPipe = makeMat('mat_switch_pipe', 'metal_hardware', {
    color: pal.pipe, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGrip = makeMat('mat_switch_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.44, metalness: 0.04, microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_switch_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });
  const dayGlow = isPulled ? 0.45 : 0.14;
  const nightGlow = isPulled ? 1.65 : 0.95;
  const matEmissive = makeMat('mat_switch_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? nightGlow : dayGlow,
    dayEmissive: glowHex, dayEmissiveIntensity: dayGlow,
    nightEmissive: glowHex, nightEmissiveIntensity: nightGlow,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.industrial_iron;
    const gHex = rHex(applied.accentColor, p.emissive);
    const active = Number(applied.openAmount || 0) >= 0.5;
    if (matByName.mat_switch_plate) matByName.mat_switch_plate.color.set(p.plate);
    if (matByName.mat_switch_housing) matByName.mat_switch_housing.color.set(p.housing);
    if (matByName.mat_switch_brass) matByName.mat_switch_brass.color.set(p.brass);
    if (matByName.mat_switch_iron) matByName.mat_switch_iron.color.set(p.iron);
    if (matByName.mat_switch_pipe) matByName.mat_switch_pipe.color.set(p.pipe);
    if (matByName.mat_switch_grip) matByName.mat_switch_grip.color.set(p.grip);
    if (matByName.mat_switch_emissive) {
      matByName.mat_switch_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_switch_emissive, gHex, active ? 0.45 : 0.14);
      setNightEmissive(matByName.mat_switch_emissive, gHex, active ? 1.65 : 0.95);
    }
  });

  // ---- Primary: Chamfered Wall Backplate & Corner Mounting Bolts ----
  const hw = L.plateW * 0.5;
  const hh = L.plateH * 0.5;
  const ch = 0.048 * S;
  const platePts = [
    [-hw + ch, hh], [hw - ch, hh], [hw, hh - ch], [hw, -hh + ch],
    [hw - ch, -hh], [-hw + ch, -hh], [-hw, -hh + ch], [-hw, hh - ch]
  ];
  const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(platePts, L.plateD, 0.008 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const backplateMesh = markNamedPart(makeMesh('switch_backplate', plateGeo, matPlate));
  backplateMesh.position.set(0, 0, L.plateD * 0.5);
  animGroup.add(backplateMesh);
  plateGeo.dispose();

  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.026 * S, 0.010 * S, 2, L.smoothVal));
  const boltGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.018 * S, 6)));
  boltGeo.rotateX(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const ear = makeMesh(`switch_mount_ear_${tag}`, earGeo, matIron);
      ear.position.set(sx * (hw - 0.040 * S), sy * (hh - 0.042 * S), L.plateD + 0.004 * S);
      animGroup.add(ear);

      const bolt = makeMesh(`switch_mount_bolt_${tag}`, boltGeo, matBrass);
      bolt.position.set(sx * (hw - 0.040 * S), sy * (hh - 0.042 * S), L.plateD + 0.018 * S);
      animGroup.add(bolt);
    }
  }
  earGeo.dispose();
  boltGeo.dispose();

  // ---- Primary: Recessed Gearbox Housing ----
  const boxGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.boxW, L.boxH, L.boxD, 0.042 * S, 0.056 * S, 0.014 * S, { upAxis: '+z' }
  ));
  const gearboxMesh = markNamedPart(makeMesh('switch_gearbox', boxGeo, matHousing));
  gearboxMesh.position.set(0, L.boxY, L.boxZ);
  animGroup.add(gearboxMesh);
  boxGeo.dispose();

  // ---- Secondary: Vertical Slot Rails, Bumper Stops & Ratchet Cheeks ----
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.boxH * 0.72, 0.036 * S, 0.006 * S, 2, L.smoothVal));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const rail = makeMesh(`switch_slot_rail_${tag}`, railGeo, matIron);
    rail.position.set(sx * 0.048 * S, L.axleY, L.axleZ - 0.006 * S);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const stopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.024 * S, 0.030 * S, 0.007 * S, 2, L.smoothVal));
  const stopTop = makeMesh('switch_stop_top', stopGeo, matBrass);
  stopTop.position.set(0, L.axleY + L.boxH * 0.34, L.axleZ - 0.004 * S);
  animGroup.add(stopTop);
  const stopBot = makeMesh('switch_stop_bot', stopGeo, matBrass);
  stopBot.position.set(0, L.axleY - L.boxH * 0.34, L.axleZ - 0.004 * S);
  animGroup.add(stopBot);
  stopGeo.dispose();

  const cogPts = makeCogPoints(12, 0.068 * S, 0.052 * S, 0.48);
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.018 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1
  }));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const cheek = makeMesh(`switch_ratchet_${tag}`, cogGeo, matBrass);
    cheek.position.set(sx * (L.boxW * 0.5 + 0.004 * S), L.axleY, L.axleZ - 0.012 * S);
    animGroup.add(cheek);
  }
  cogGeo.dispose();

  const axleHalfW = L.boxW * 0.5 + 0.032 * S;
  const axleGeo = makeLatheProfile([
    [0, -axleHalfW],
    [L.rAxle * 0.65, -axleHalfW],
    [L.rAxle * 0.82, -axleHalfW + 0.012 * S],
    [L.rAxle, -axleHalfW + 0.022 * S],
    [L.rAxle, axleHalfW - 0.022 * S],
    [L.rAxle * 0.82, axleHalfW - 0.012 * S],
    [L.rAxle * 0.65, axleHalfW],
    [0, axleHalfW]
  ], 14);
  axleGeo.rotateZ(-Math.PI * 0.5);
  const axleDrum = markNamedPart(makeMesh('switch_axle_drum', axleGeo, matIron));
  axleDrum.position.set(0, L.axleY, L.axleZ);
  animGroup.add(axleDrum);
  axleGeo.dispose();

  // ---- Secondary: Lower Plaque Nameplate Decal & Pilot Indicator Jewels ----
  const plaqueW = L.boxW * 0.84;
  const plaqueH = 0.064 * S;
  const plaqueD = 0.020 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.006 * S, 2, L.smoothVal));
  const plaqueMesh = markNamedPart(makeMesh('switch_lower_plaque', plaqueGeo, matIron));
  plaqueMesh.position.set(0, L.boxY - L.boxH * 0.5 - plaqueH * 0.36, L.plateD + plaqueD * 0.5 + 0.004 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matNameplate = makeCanvasDecal('mat_switch_nameplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D4A24C';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 12, 0);
      ctx2d.lineTo(x - 6, 16);
      ctx2d.lineTo(x - 18, 16);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 20, w - 16, h - 28);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAIN POWER', w * 0.5, h * 0.62, w - 40);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('switch_nameplate_decal', plaqueMesh, matNameplate, [plaqueW * 0.86, plaqueH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const bezelGeo = new THREE.TorusGeometry(0.015 * S, 0.005 * S, 8, 14);
  const jewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
  for (const [tag, dy] of [['top', 0.088 * S], ['bot', -0.088 * S]]) {
    const bezel = makeMesh(`switch_pilot_bezel_${tag}`, bezelGeo, matBrass);
    bezel.position.set(-L.boxW * 0.35, L.axleY + dy, L.boxZ + L.boxD * 0.5 + 0.004 * S);
    animGroup.add(bezel);

    const jewel = makeMesh(`switch_pilot_jewel_${tag}`, jewelGeo, matEmissive, false);
    jewel.position.set(-L.boxW * 0.35, L.axleY + dy, L.boxZ + L.boxD * 0.5 + 0.009 * S);
    animGroup.add(jewel);
  }
  bezelGeo.dispose();
  jewelGeo.dispose();

  // ---- Secondary: Asymmetric Side Analog Pressure/Voltage Gauge (+X) ----
  const gaugeX = L.boxW * 0.5 + L.rGauge + 0.036 * S;
  const gaugeY = L.axleY + 0.072 * S;
  const gaugeZ = L.boxZ + 0.008 * S;
  const gaugeStem = makeStrutBetween(
    'switch_gauge_stem',
    [L.boxW * 0.5 - 0.015 * S, gaugeY, gaugeZ],
    [gaugeX - L.rGauge * 0.72, gaugeY, gaugeZ],
    0.015 * S, matBrass, { embed: 0.010 * S, radialSeg: 10, parent: animGroup }
  );
  markNamedPart(gaugeStem);

  const gaugeGeo = makeLatheProfile([
    [0, -0.026 * S],
    [L.rGauge * 0.86, -0.026 * S],
    [L.rGauge, -0.016 * S],
    [L.rGauge, 0.018 * S],
    [L.rGauge * 0.92, 0.026 * S],
    [L.rGauge * 0.78, 0.024 * S],
    [0, 0.024 * S]
  ], 18);
  gaugeGeo.rotateX(Math.PI * 0.5);
  const gaugeMesh = markNamedPart(makeMesh('switch_voltage_gauge', gaugeGeo, matBrass));
  gaugeMesh.position.set(gaugeX, gaugeY, gaugeZ);
  animGroup.add(gaugeMesh);
  gaugeGeo.dispose();

  const matGaugeDial = makeCanvasDecal('mat_switch_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#323842';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
      ctx2d.strokeStyle = i >= 6 ? '#C93B4B' : '#323842';
      ctx2d.lineWidth = i % 2 === 0 ? 7 : 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.68, cy + Math.sin(a) * rad * 0.68);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
      ctx2d.stroke();
    }
    const needleAng = Math.PI * 0.85 + openAmount * Math.PI * 1.2;
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(needleAng) * rad * 0.66, cy + Math.sin(needleAng) * rad * 0.66);
    ctx2d.stroke();
    ctx2d.fillStyle = '#323842';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#323842';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('KV', cx, cy + rad * 0.52, rad * 0.9);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.12 });
  const dialDiam = L.rGauge * 1.52;
  mountSurfaceDecal('switch_gauge_dial_decal', gaugeMesh, matGaugeDial, [dialDiam, dialDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- Articulated Lever Hierarchy (Zeroed Rest Pose) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.axleY, L.axleZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-46, 46] },
    defaultOpenRatio: openAmount
  }));
  const leverPitch = -0.72 + openAmount * 1.44;
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [leverPitch, 0, 0] });

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.088 * S, 0.014 * S, 2, L.smoothVal));
  const yokeMesh = markNamedPart(makeMesh('lever_yoke', yokeGeo, matIron));
  yokeMesh.position.set(0, 0, 0.018 * S);
  leverOffset.add(yokeMesh);
  yokeGeo.dispose();

  const shaftGeo = makeTaperedTube(
    [[0, 0, 0.025 * S], [0, 0, L.leverLen * 0.52], [0, 0, L.leverLen - 0.014 * S]],
    [0.022 * S, 0.018 * S, 0.016 * S],
    14, 12, { profile: 'round', capEnds: true }
  );
  const shaftMesh = markNamedPart(makeMesh('lever_shaft', shaftGeo, matIron));
  leverOffset.add(shaftMesh);
  shaftGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.032 * S, 0.016 * S], [0.028 * S, 0.038 * S], [0, 0.038 * S]
  ], 14);
  collarGeo.rotateX(Math.PI * 0.5);
  const midCollar = makeMesh('lever_mid_collar', collarGeo, matBrass);
  midCollar.position.set(0, 0, L.leverLen * 0.44);
  leverOffset.add(midCollar);
  const topFerrule = makeMesh('lever_top_ferrule', collarGeo, matBrass);
  topFerrule.position.set(0, 0, L.leverLen - 0.056 * S);
  leverOffset.add(topFerrule);
  collarGeo.dispose();

  const gripProfile = [
    [0, -L.gripHalfW],
    [L.rGrip * 0.72, -L.gripHalfW],
    [L.rGrip * 1.04, -L.gripHalfW + 0.018 * S],
    [L.rGrip * 0.92, -L.gripHalfW * 0.55],
    [L.rGrip * 1.08, 0],
    [L.rGrip * 0.92, L.gripHalfW * 0.55],
    [L.rGrip * 1.04, L.gripHalfW - 0.018 * S],
    [L.rGrip * 0.72, L.gripHalfW],
    [0, L.gripHalfW]
  ];
  const gripGeo = makeLatheProfile(gripProfile, 18);
  gripGeo.rotateZ(-Math.PI * 0.5);
  const gripMesh = markNamedPart(makeMesh('lever_grip_handle', gripGeo, matGrip));
  gripMesh.position.set(0, 0, L.leverLen);
  leverOffset.add(gripMesh);
  gripGeo.dispose();

  const pommelGeo = makeLatheProfile([
    [0, 0], [L.rGrip * 0.85, 0], [L.rGrip * 0.98, 0.012 * S], [L.rGrip * 0.60, 0.026 * S], [0, 0.028 * S]
  ], 14);
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const pommel = makeMesh(`lever_pommel_${tag}`, pommelGeo, matBrass);
    pommel.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    pommel.position.set(sx * (L.gripHalfW - 0.004 * S), 0, L.leverLen);
    leverOffset.add(pommel);
  }
  pommelGeo.dispose();

  const gripBandGeo = new THREE.TorusGeometry(L.rGrip * 1.08, 0.006 * S, 8, 16);
  gripBandGeo.rotateY(Math.PI * 0.5);
  const gripBand = makeMesh('lever_grip_ring', gripBandGeo, matBrass);
  gripBand.position.set(0, 0, L.leverLen);
  leverOffset.add(gripBand);
  gripBandGeo.dispose();

  // ---- Structure Extension A: Top Caged Status Beacon Lamp ----
  if (L.hasLamp) {
    const lampZ = L.plateD + 0.056 * S;
    const lampBaseGeo = makeLatheProfile([
      [0, 0], [L.rLamp * 1.15, 0], [L.rLamp * 1.12, 0.024 * S],
      [L.rLamp * 0.96, 0.036 * S], [0, 0.036 * S]
    ], 16);
    const lampBase = markNamedPart(makeMesh('lamp_beacon_base', lampBaseGeo, matBrass));
    lampBase.position.set(0, L.lampBaseY, lampZ);
    animGroup.add(lampBase);
    lampBaseGeo.dispose();

    const lampBracket = makeStrutBetween(
      'lamp_wall_bracket',
      [0, L.lampBaseY + 0.014 * S, 0.010 * S],
      [0, L.lampBaseY + 0.014 * S, lampZ],
      0.024 * S, matIron, { embed: 0.008 * S, radialSeg: 10, parent: animGroup }
    );
    markNamedPart(lampBracket);

    const coreGeo = makeLatheProfile([
      [0, 0], [L.rLamp * 0.42, 0], [L.rLamp * 0.56, 0.038 * S],
      [L.rLamp * 0.48, 0.072 * S], [0, 0.088 * S]
    ], 14);
    const lampCore = markNamedPart(makeMesh('lamp_beacon_core', coreGeo, matEmissive, false));
    lampCore.position.set(0, L.lampBaseY + 0.028 * S, lampZ);
    animGroup.add(lampCore);
    coreGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0], [L.rLamp * 0.88, 0], [L.rLamp * 0.90, 0.052 * S],
      [L.rLamp * 0.72, 0.098 * S], [L.rLamp * 0.36, 0.118 * S], [0, 0.124 * S]
    ], 18);
    const lampDome = markNamedPart(makeMesh('lamp_beacon_dome', domeGeo, matGlass, false));
    lampDome.position.set(0, L.lampBaseY + 0.030 * S, lampZ);
    animGroup.add(lampDome);
    domeGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0], [L.rLamp * 0.48, 0], [L.rLamp * 0.42, 0.018 * S], [0, 0.024 * S]
    ], 14);
    const lampCap = makeMesh('lamp_beacon_cap', capGeo, matBrass);
    lampCap.position.set(0, L.lampBaseY + 0.146 * S, lampZ);
    animGroup.add(lampCap);
    capGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(L.rLamp * 1.02, 0.0055 * S, 8, 18);
    cageRingGeo.rotateX(Math.PI * 0.5);
    const cageRing = makeMesh('lamp_cage_ring', cageRingGeo, matIron);
    cageRing.position.set(0, L.lampBaseY + 0.082 * S, lampZ);
    animGroup.add(cageRing);
    cageRingGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const ribGeo = makeTaperedTube([
        [ca * L.rLamp * 1.04, L.lampBaseY + 0.024 * S, lampZ + sa * L.rLamp * 1.04],
        [ca * L.rLamp * 1.04, L.lampBaseY + 0.088 * S, lampZ + sa * L.rLamp * 1.04],
        [ca * L.rLamp * 0.72, L.lampBaseY + 0.136 * S, lampZ + sa * L.rLamp * 0.72],
        [ca * L.rLamp * 0.28, L.lampBaseY + 0.154 * S, lampZ + sa * L.rLamp * 0.28]
      ], 0.005 * S, 10, 6, { capEnds: true });
      const rib = makeMesh(`lamp_cage_rib_${i + 1}`, ribGeo, matIron);
      animGroup.add(rib);
      ribGeo.dispose();
    }
  }

  // ---- Structure Extension B: Flanking Conduit Pipes & Bottom Junction Box ----
  if (L.hasConduits) {
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.048 * S, 0.007 * S, 2, L.smoothVal));
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const pipeX = sx * (L.plateW * 0.5 + 0.034 * S);
      const pipeZ = 0.032 * S;
      const pipeGeo = makeTaperedTube([
        [sx * (L.boxW * 0.5 - 0.015 * S), L.boxY - 0.068 * S, L.boxZ - 0.010 * S],
        [pipeX, L.boxY - 0.068 * S, pipeZ + 0.016 * S],
        [pipeX, L.boxY - 0.082 * S, pipeZ],
        [pipeX, -hh + 0.020 * S, pipeZ],
        [pipeX, -hh - 0.065 * S, pipeZ]
      ], L.rPipe, 18, 10, { capEnds: true });
      const pipeMesh = markNamedPart(makeMesh(`conduit_pipe_${tag}`, pipeGeo, matPipe));
      animGroup.add(pipeMesh);
      pipeGeo.dispose();

      const clampMesh = makeMesh(`conduit_clamp_${tag}`, clampGeo, matBrass);
      clampMesh.position.set(pipeX, -hh * 0.55, pipeZ - 0.008 * S);
      animGroup.add(clampMesh);
    }
    clampGeo.dispose();

    const jBoxW = 0.14 * S;
    const jBoxH = 0.072 * S;
    const jBoxD = 0.076 * S;
    const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(jBoxW, jBoxH, jBoxD, 0.010 * S, 2, L.smoothVal));
    const jBoxMesh = markNamedPart(makeMesh('switch_junction_box', jBoxGeo, matIron));
    jBoxMesh.position.set(0, -hh - jBoxH * 0.36, jBoxD * 0.5 + 0.008 * S);
    animGroup.add(jBoxMesh);
    jBoxGeo.dispose();

    const glandGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0], [0.020 * S, 0.018 * S], [0.014 * S, 0.032 * S], [0, 0.032 * S]
    ], 10);
    glandGeo.rotateX(Math.PI);
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const gland = makeMesh(`cable_gland_${tag}`, glandGeo, matBrass);
      gland.position.set(sx * 0.036 * S, -hh - jBoxH * 0.80, jBoxD * 0.5 + 0.008 * S);
      animGroup.add(gland);
    }
    glandGeo.dispose();
  }

  // ---- Sockets & Analytical Colliders ----
  addSocket('lever_grip', leverOffset, [0, 0, L.leverLen], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.topSocketY, L.plateD + L.boxD * 0.35], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_switch_housing',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(leverOffset, {
    name: 'col_switch_lever',
    type: 'capsule',
    parentNode: leverOffset,
    axis: 'z',
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}