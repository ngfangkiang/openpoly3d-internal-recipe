// Asset: logic_gate_block | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Modular interactive AND/OR/XOR logic gate block with hinged inspection cover,
// front override toggle lever, rear dual inputs, front output port, and glowing core die.

export const meta = {
  id: 'logic_gate_block',
  name: 'Logic Gate Block',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'logic_circuit_node', 'customizable_colorway'],
  sceneTags: ['puzzle', 'circuit', 'logic', 'trigger', 'tech', 'electronic', 'stem'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed top logic core bay for status VFX or plug-in modules',
    top_stack: 'Top center of closed inspection cover for stacking small props or indicators',
    slot_1: 'Rear-left Input A signal port (-Z)',
    slot_2: 'Rear-right Input B signal port (-Z)',
    slot_3: 'Front Output Q signal port (+Z)'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'circuit_cobalt',
      options: ['circuit_cobalt', 'hazard_amber', 'retro_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gateType: {
      type: 'select',
      group: 'structure',
      default: 'and',
      options: ['and', 'or', 'xor']
    },
    blockWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.72,
      max: 1.16,
      step: 0.04
    },
    hasHeatsinkFins: {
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
      label: 'AND Logic Gate Block',
      values: { colorway: 'circuit_cobalt', accentColor: '', gateType: 'and', blockWidth: 0.92, hasHeatsinkFins: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact OR Module',
      values: { colorway: 'retro_cream', accentColor: '', gateType: 'or', blockWidth: 0.72, hasHeatsinkFins: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Heavy XOR Logic Unit',
      values: { colorway: 'hazard_amber', accentColor: '', gateType: 'xor', blockWidth: 1.16, hasHeatsinkFins: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Active Night Circuit',
      values: { colorway: 'circuit_cobalt', accentColor: '#00E5FF', gateType: 'xor', blockWidth: 0.96, hasHeatsinkFins: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Slim Open OR Gate',
      values: { colorway: 'retro_cream', accentColor: '#FF3B6B', gateType: 'or', blockWidth: 1.04, hasHeatsinkFins: false, openAmount: 0.8, nightMode: false }
    }
  },
  relatedAssets: [
    'circuit_signal_relay',
    'pressure_plate_switch',
    'modular_power_conduit',
    'digital_counter_display'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['circuit_cobalt', 'hazard_amber', 'retro_cream'], 'circuit_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gateType = pick(options.gateType, ['and', 'or', 'xor'], 'and');
  const blockWidth = clamp(options.blockWidth, 0.72, 1.16, 0.92);
  const hasHeatsinkFins = options.hasHeatsinkFins !== undefined ? Boolean(options.hasHeatsinkFins) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, gateType, blockWidth, hasHeatsinkFins, openAmount, nightMode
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
    circuit_cobalt: { chassis: '#2F6FD6', trim: '#3A414A', rubber: '#262B32', metal: '#B8C4D0', brass: '#D4A24C', lever: '#C93B4B', glow: '#00E5FF' },
    hazard_amber:   { chassis: '#525964', trim: '#2E333B', rubber: '#23272E', metal: '#B8C4D0', brass: '#E2A83B', lever: '#FF9E2C', glow: '#FF9E2C' },
    retro_cream:    { chassis: '#E6DEC8', trim: '#3A414A', rubber: '#2E333B', metal: '#A8B5C2', brass: '#D4A24C', lever: '#C93B4B', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.circuit_cobalt;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = 1.0;
  const w = blockWidth * S;
  const d = 0.78 * S;
  const footH = 0.044 * S;
  const baseH = 0.34 * S;
  const deckY = footH + baseH;
  const bezelW = w * 0.68;
  const bezelD = d * 0.54;
  const bezelH = 0.084 * S;
  const bezelCenterY = deckY + bezelH * 0.5 - 0.012 * S;
  const lidHingeY = deckY + bezelH - 0.010 * S;
  const lidHingeZ = -bezelD * 0.5 - 0.010 * S;
  const lidW = bezelW * 0.96;
  const lidD = bezelD * 0.96;
  const lidThick = 0.024 * S;
  const portY = footH + baseH * 0.50;
  const rPort = 0.068 * S;
  const portDepth = 0.068 * S;
  const inPortX = w * 0.25;
  const outPortX = -w * 0.17;
  const leverX = w * 0.21;
  const leverPivotZ = d * 0.5 + 0.024 * S;
  const rRivet = 0.011 * S;
  const rCore = 0.042 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const L = strictLayout({
    S, w, d, footH, baseH, deckY, bezelW, bezelD, bezelH, bezelCenterY,
    lidHingeY, lidHingeZ, lidW, lidD, lidThick,
    portY, rPort, portDepth, inPortX, outPortX, leverX, leverPivotZ,
    rRivet, rCore, smoothness
  });

  const matChassis = makeMat('mat_gate_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.44, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_gate_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.52, metalness: 0.18,
    microTexture: true, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_gate_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_gate_steel', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLever = makeMat('mat_gate_lever', 'cloth_accent', {
    color: pal.lever, roughness: 0.40, metalness: 0.06
  });
  const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
    color: '#AEE8FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_gate_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.circuit_cobalt;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_gate_chassis) matByName.mat_gate_chassis.color.set(p.chassis);
    if (matByName.mat_gate_trim) matByName.mat_gate_trim.color.set(p.trim);
    if (matByName.mat_gate_rubber) matByName.mat_gate_rubber.color.set(p.rubber);
    if (matByName.mat_gate_steel) matByName.mat_gate_steel.color.set(p.metal);
    if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
    if (matByName.mat_gate_lever) matByName.mat_gate_lever.color.set(p.lever);
    if (matByName.mat_gate_glow) {
      matByName.mat_gate_glow.color.set(gHex);
      setDayEmissive(matByName.mat_gate_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_gate_glow, gHex, 1.45);
    }
  });

  // 1. Primary Chassis, Lower Skid Plinth & 4 Corner Isolator Feet
  const chassisGeo = makeRoundedBox(L.w, L.baseH, L.d, 0.042 * S, {
    segments: 3, smoothness: L.smoothness, taper: 0.96
  });
  const chassisMesh = markNamedPart(makeMesh('gate_chassis', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w * 0.93, 0.036 * S, L.d * 0.93, 0.012 * S, 2, 2.5));
  const skidMesh = makeMesh('gate_skid_plinth', skidGeo, matTrim);
  skidMesh.position.set(0, L.footH + 0.008 * S, 0);
  animGroup.add(skidMesh);
  skidGeo.dispose();

  const footGeo = makeRoundedBox(0.125 * S, L.footH + 0.016 * S, 0.125 * S, 0.014 * S, 2, 2.4);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH * 0.88, 0.056 * S, 0.012 * S, 2, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`gate_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.w * 0.5 - 0.085 * S), (L.footH + 0.016 * S) * 0.5, sz * (L.d * 0.5 - 0.085 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`gate_corner_bumper_${tag}`, bumperGeo, matTrim);
      bumper.position.set(sx * (L.w * 0.5 - 0.014 * S), L.footH + L.baseH * 0.48, sz * (L.d * 0.5 - 0.014 * S));
      animGroup.add(bumper);

      const rivet = makeMesh(`gate_corner_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.w * 0.5 + 0.008 * S), L.footH + L.baseH * 0.82, sz * (L.d * 0.5 - 0.012 * S));
      animGroup.add(rivet);
    }

    // Side industrial grab handle bars (+/-X)
    const handleBossGeo = makeRoundedBox(0.032 * S, 0.044 * S, 0.044 * S, 0.008 * S, 1, 2.5);
    for (const [bIdx, bz] of [[1, -0.14 * S], [2, 0.14 * S]]) {
      const boss = makeMesh(`gate_handle_boss_${sx > 0 ? 'l' : 'r'}_${bIdx}`, handleBossGeo, matTrim);
      boss.position.set(sx * (L.w * 0.5 + 0.004 * S), L.portY, bz);
      animGroup.add(boss);
    }
    handleBossGeo.dispose();

    const barX = sx * (L.w * 0.5 + 0.042 * S);
    const sTag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(`gate_handle_bar_${sTag}`, [barX, L.portY, -0.14 * S], [barX, L.portY, 0.14 * S], 0.013 * S, matSteel, {
      embed: 0.008 * S, radialSeg: 10, parent: animGroup
    });
    makeStrutBetween(`gate_handle_arm_a_${sTag}`, [sx * (L.w * 0.5 - 0.008 * S), L.portY, -0.14 * S], [barX, L.portY, -0.14 * S], 0.012 * S, matSteel, {
      embed: 0.010 * S, radialSeg: 8, parent: animGroup
    });
    makeStrutBetween(`gate_handle_arm_b_${sTag}`, [sx * (L.w * 0.5 - 0.008 * S), L.portY, 0.14 * S], [barX, L.portY, 0.14 * S], 0.012 * S, matSteel, {
      embed: 0.010 * S, radialSeg: 8, parent: animGroup
    });
  }
  footGeo.dispose();
  bumperGeo.dispose();
  rivetGeo.dispose();

  // 2. Top Recessed Logic Bay, PCB Floor, Logic Diagram Decal & Core Die
  const topBayGeo = makeRecessedPanel(L.bezelW, L.bezelH, L.bezelD, 0.044 * S, L.bezelH * 0.68, 0.014 * S, { upAxis: '+y' });
  const topBayMesh = markNamedPart(makeMesh('gate_top_bay', topBayGeo, matTrim));
  topBayMesh.position.set(0, L.bezelCenterY, 0);
  animGroup.add(topBayMesh);
  topBayGeo.dispose();

  const bayFloorY = L.bezelCenterY - L.bezelH * 0.18;
  const pcbGeo = makeRoundedBox(L.bezelW - 0.096 * S, 0.016 * S, L.bezelD - 0.096 * S, 0.004 * S, 1, 2.5);
  const pcbMesh = makeMesh('gate_pcb_floor', pcbGeo, matRubber);
  pcbMesh.position.set(0, bayFloorY, 0);
  animGroup.add(pcbMesh);
  pcbGeo.dispose();

  const gateTitle = gateType.toUpperCase();
  const matTopDiagram = makeCanvasDecal('mat_gate_top_diagram', (ctx2d, cw, ch) => {
    ctx2d.fillStyle = '#18242C';
    ctx2d.fillRect(0, 0, cw, ch);
    ctx2d.strokeStyle = '#2B5B6E';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, cw - 20, ch - 20);

    // Circuit trace lines
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(96, 20); ctx2d.lineTo(96, 95);
    ctx2d.moveTo(cw - 96, 20); ctx2d.lineTo(cw - 96, 95);
    ctx2d.moveTo(cw * 0.5, ch - 80); ctx2d.lineTo(cw * 0.5, ch - 18);
    ctx2d.stroke();

    // ANSI Logic Symbol outline
    ctx2d.strokeStyle = '#EAF6FF';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    if (gateType === 'and') {
      ctx2d.moveTo(cw * 0.34, 86);
      ctx2d.lineTo(cw * 0.66, 86);
      ctx2d.lineTo(cw * 0.66, 152);
      ctx2d.arc(cw * 0.5, 152, cw * 0.16, 0, Math.PI, false);
      ctx2d.closePath();
    } else {
      ctx2d.moveTo(cw * 0.34, 88);
      ctx2d.quadraticCurveTo(cw * 0.5, 114, cw * 0.66, 88);
      ctx2d.quadraticCurveTo(cw * 0.68, 168, cw * 0.5, 208);
      ctx2d.quadraticCurveTo(cw * 0.32, 168, cw * 0.34, 88);
      if (gateType === 'xor') {
        ctx2d.moveTo(cw * 0.34, 72);
        ctx2d.quadraticCurveTo(cw * 0.5, 98, cw * 0.66, 72);
      }
    }
    ctx2d.stroke();

    ctx2d.fillStyle = '#EAF6FF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText(`${gateTitle} GATE`, cw * 0.5, ch - 26, cw - 60);
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillStyle = '#9BD8F2';
    ctx2d.fillText('IN A', 96, 48, 80);
    ctx2d.fillText('IN B', cw - 96, 48, 80);
  }, {
    width: 512, height: 256, roughness: 0.32, metalness: 0.12,
    transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });
  mountSurfaceDecal('gate_top_symbol_decal', pcbMesh, matTopDiagram, [L.bezelW - 0.115 * S, L.bezelD - 0.115 * S], {
    face: '+y', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // Energy Core Pivot inside top bay
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, bayFloorY + 0.022 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y' }
  }));

  const icPackageGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.028 * S, 0.14 * S, 0.008 * S, 2, 2.6));
  const icPackage = markNamedPart(makeMesh('gate_ic_substrate', icPackageGeo, matTrim));
  icPackage.position.set(0, 0, 0);
  corePivot.add(icPackage);
  icPackageGeo.dispose();

  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const coreCrystal = markNamedPart(makeMesh('gate_core_die', coreCrystalGeo, matGlow, false));
  coreCrystal.scale.set(1.0, 0.62, 1.0);
  coreCrystal.position.set(0, 0.024 * S, 0);
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const pinGeo = makeRoundedBox(0.024 * S, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (let pIdx = 0; pIdx < 4; pIdx++) {
      const pz = (-0.045 + pIdx * 0.030) * S;
      const pin = makeMesh(`gate_ic_pin_${sx > 0 ? 'l' : 'r'}_${pIdx + 1}`, pinGeo, matBrass);
      pin.position.set(sx * 0.078 * S, -0.006 * S, pz);
      corePivot.add(pin);
    }
  }
  pinGeo.dispose();

  // Gate-Type Structural Circuitry inside bay (AND / OR / XOR sculptural differentiation)
  if (gateType === 'and') {
    const busGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.018 * S, L.bezelD * 0.34, 0.005 * S, 1, 2.4));
    for (const [bIdx, bx] of [[1, -L.bezelW * 0.24], [2, L.bezelW * 0.24]]) {
      const bus = makeMesh(`gate_and_bus_${bIdx}`, busGeo, matBrass);
      bus.position.set(bx, bayFloorY + 0.014 * S, -L.bezelD * 0.14);
      animGroup.add(bus);
    }
    busGeo.dispose();
  } else if (gateType === 'or') {
    const archPts = [
      [-L.bezelW * 0.26, bayFloorY + 0.018 * S, -L.bezelD * 0.22],
      [-L.bezelW * 0.14, bayFloorY + 0.026 * S, -L.bezelD * 0.08],
      [0, bayFloorY + 0.028 * S, -L.bezelD * 0.04],
      [L.bezelW * 0.14, bayFloorY + 0.026 * S, -L.bezelD * 0.08],
      [L.bezelW * 0.26, bayFloorY + 0.018 * S, -L.bezelD * 0.22]
    ];
    const archGeo = makeTaperedTube(archPts, 0.013 * S, 14, 8, { profile: 'strap', aspect: 0.7 });
    const archMesh = makeMesh('gate_or_collector_arch', archGeo, matBrass);
    animGroup.add(archMesh);
    archGeo.dispose();
  } else {
    const xorRingGeo = new THREE.TorusGeometry(0.115 * S, 0.010 * S, 8, 20);
    const xorRing = makeMesh('gate_xor_phase_ring', xorRingGeo, matBrass);
    xorRing.rotation.x = Math.PI / 2;
    xorRing.position.set(0, bayFloorY + 0.020 * S, 0);
    animGroup.add(xorRing);
    xorRingGeo.dispose();

    const capGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.036 * S], [0.016 * S, 0.042 * S], [0, 0.042 * S]], 12);
    for (const [cIdx, cx] of [[1, -L.bezelW * 0.26], [2, L.bezelW * 0.26]]) {
      const cap = makeMesh(`gate_xor_capacitor_${cIdx}`, capGeo, matSteel);
      cap.position.set(cx, bayFloorY + 0.006 * S, -L.bezelD * 0.18);
      animGroup.add(cap);
    }
    capGeo.dispose();
  }

  // 3. Hinged Protective Inspection Cover (lid_pivot at rear rim, opens -X)
  const hingeKnuckleGeo = makeLatheProfile([[0, -0.026 * S], [0.016 * S, -0.026 * S], [0.016 * S, 0.026 * S], [0, 0.026 * S]], 10);
  for (const [hIdx, hx] of [[1, -L.lidW * 0.30], [2, L.lidW * 0.30]]) {
    const knuckle = makeMesh(`gate_hinge_knuckle_${hIdx}`, hingeKnuckleGeo, matSteel);
    knuckle.rotation.z = Math.PI / 2;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const railW = 0.034 * S;
  const frontBackRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidThick, railW, 0.006 * S, 1, 2.5));
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(railW, L.lidThick - 0.004 * S, L.lidD - railW * 1.9, 0.006 * S, 1, 2.5));

  const railRear = makeMesh('gate_lid_rail_rear', frontBackRailGeo, matSteel);
  railRear.position.set(0, L.lidThick * 0.5, railW * 0.5);
  lidOffset.add(railRear);

  const railFront = makeMesh('gate_lid_rail_front', frontBackRailGeo, matSteel);
  railFront.position.set(0, L.lidThick * 0.5, L.lidD - railW * 0.5);
  lidOffset.add(railFront);

  for (const sx of [-1, 1]) {
    const sideRail = makeMesh(`gate_lid_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matSteel);
    sideRail.position.set(sx * (L.lidW * 0.5 - railW * 0.5), L.lidThick * 0.5, L.lidD * 0.5);
    lidOffset.add(sideRail);
  }
  frontBackRailGeo.dispose();
  sideRailGeo.dispose();

  const glassGeo = makeRoundedBox(L.lidW - railW * 1.85, 0.008 * S, L.lidD - railW * 1.85, 0.002 * S, 1, 2.2);
  const glassMesh = markNamedPart(makeMesh('gate_cover_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.lidThick * 0.52, L.lidD * 0.5);
  lidOffset.add(glassMesh);
  glassGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.022 * S, 0.028 * S, 0.006 * S, 1, 2.6));
  const latchMesh = makeMesh('gate_cover_latch', latchGeo, matBrass);
  latchMesh.position.set(0, L.lidThick * 0.35, L.lidD + 0.012 * S);
  lidOffset.add(latchMesh);
  latchGeo.dispose();

  // 4. Signal Ports: Rear Dual Inputs (IN A / IN B on -Z) & Front Output (OUT Q on +Z)
  const portShellGeo = makeLatheProfile([
    [0, 0],
    [L.rPort * 1.12, 0],
    [L.rPort * 1.12, 0.018 * S],
    [L.rPort * 0.92, 0.024 * S],
    [L.rPort * 0.92, L.portDepth * 0.85],
    [L.rPort * 0.72, L.portDepth],
    [0, L.portDepth]
  ], 16);
  const portRingGeo = new THREE.TorusGeometry(L.rPort * 0.86, 0.009 * S, 8, 18);
  const portPinGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.022 * S], [0.010 * S, 0.028 * S], [0, 0.028 * S]], 10);

  const portDefs = [
    { name: 'gate_port_in_a', x: -L.inPortX, z: -L.d * 0.5 + 0.012 * S, dirZ: -1 },
    { name: 'gate_port_in_b', x: L.inPortX, z: -L.d * 0.5 + 0.012 * S, dirZ: -1 },
    { name: 'gate_port_out_q', x: L.outPortX, z: L.d * 0.5 - 0.012 * S, dirZ: 1 }
  ];

  for (const pd of portDefs) {
    const shell = markNamedPart(makeMesh(pd.name, portShellGeo, matTrim));
    shell.rotation.x = pd.dirZ > 0 ? Math.PI / 2 : -Math.PI / 2;
    shell.position.set(pd.x, L.portY, pd.z);
    animGroup.add(shell);

    const ring = makeMesh(`${pd.name}_glow_ring`, portRingGeo, matGlow, false);
    ring.position.set(pd.x, L.portY, pd.z + pd.dirZ * (L.portDepth * 0.72));
    animGroup.add(ring);

    const centerPin = makeMesh(`${pd.name}_pin`, portPinGeo, matBrass);
    centerPin.rotation.x = pd.dirZ > 0 ? Math.PI / 2 : -Math.PI / 2;
    centerPin.position.set(pd.x, L.portY, pd.z + pd.dirZ * (L.portDepth * 0.78));
    animGroup.add(centerPin);
  }
  portShellGeo.dispose();
  portRingGeo.dispose();
  portPinGeo.dispose();

  // 5. Front Override Toggle Switch (lever_pivot) & Status LED Bar (+Z)
  const switchBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.165 * S, 0.056 * S, 0.012 * S, 2, 2.6));
  const switchBox = markNamedPart(makeMesh('gate_switch_housing', switchBoxGeo, matTrim));
  switchBox.position.set(L.leverX, L.portY, L.d * 0.5 + 0.008 * S);
  animGroup.add(switchBox);
  switchBoxGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX, L.portY, L.leverPivotZ], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-38, 38] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [(openAmount - 0.5) * 1.15, 0, 0] });

  const leverShaftGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.014 * S],
    [0.011 * S, 0.020 * S], [0.013 * S, 0.088 * S], [0, 0.088 * S]
  ], 12);
  const leverShaft = makeMesh('gate_lever_shaft', leverShaftGeo, matSteel);
  leverShaft.rotation.x = Math.PI / 2;
  leverOffset.add(leverShaft);
  leverShaftGeo.dispose();

  const leverKnobGeo = new THREE.SphereGeometry(0.028 * S, 12, 10);
  const leverKnob = markNamedPart(makeMesh('gate_lever_grip', leverKnobGeo, matLever));
  leverKnob.position.set(0, 0, 0.095 * S);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // 3 Front-Top Status LED Pips
  const ledBezelGeo = makeRoundedBox(0.036 * S, 0.024 * S, 0.020 * S, 0.005 * S, 1, 2.4);
  const ledPipGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (let i = 0; i < 3; i++) {
    const lx = (-0.09 + i * 0.09) * S;
    const bezel = makeMesh(`gate_led_bezel_${i + 1}`, ledBezelGeo, matTrim);
    bezel.position.set(lx, L.deckY - 0.034 * S, L.d * 0.5 - 0.004 * S);
    animGroup.add(bezel);

    const pip = makeMesh(`gate_led_pip_${i + 1}`, ledPipGeo, matGlow, false);
    pip.position.set(lx, L.deckY - 0.034 * S, L.d * 0.5 + 0.006 * S);
    animGroup.add(pip);
  }
  ledBezelGeo.dispose();
  ledPipGeo.dispose();

  // Front Spec Decal Plate (placed cleanly below top LEDs / between port and switch or bottom strip)
  const matFrontPlate = makeCanvasDecal('mat_gate_front_plate', (ctx2d, cw, ch) => {
    ctx2d.fillStyle = '#232930';
    ctx2d.fillRect(0, 0, cw, ch);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(0, 0, cw, 10);
    ctx2d.fillRect(0, ch - 10, cw, 10);
    ctx2d.fillStyle = '#EAF6FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText(`LOGIC // ${gateTitle}`, cw * 0.5, ch * 0.62, cw - 28);
  }, { width: 256, height: 80, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('gate_front_label', chassisMesh, matFrontPlate, [L.w * 0.44, 0.068 * S], {
    face: '+z',
    offsetUV: [0, -L.baseH * 0.34],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 6. Optional Rear & Side Heatsink Fin Arrays (hasHeatsinkFins)
  if (hasHeatsinkFins) {
    const rearManifoldW = Math.max(0.14 * S, L.inPortX * 2 - L.rPort * 2.75);
    const rearBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearManifoldW, L.baseH * 0.66, 0.032 * S, 0.008 * S, 1, 2.5));
    const rearBase = makeMesh('gate_heatsink_rear_base', rearBaseGeo, matTrim);
    rearBase.position.set(0, L.portY, -L.d * 0.5 - 0.006 * S);
    animGroup.add(rearBase);
    rearBaseGeo.dispose();

    const finCount = 5;
    const finSpan = rearManifoldW * 0.78;
    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.baseH * 0.62, 0.044 * S, 0.004 * S, 1, 2.5));
    for (let f = 0; f < finCount; f++) {
      const fx = -finSpan * 0.5 + (finSpan / (finCount - 1)) * f;
      const fin = makeMesh(`gate_heatsink_fin_${f + 1}`, finGeo, matSteel);
      fin.position.set(fx, L.portY, -L.d * 0.5 - 0.026 * S);
      animGroup.add(fin);
    }
    finGeo.dispose();

    const sideFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.022 * S, L.d * 0.36, 0.005 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      for (let sf = 0; sf < 3; sf++) {
        const sy = L.footH + 0.075 * S + sf * 0.042 * S;
        const sFin = makeMesh(`gate_side_fin_${sx > 0 ? 'l' : 'r'}_${sf + 1}`, sideFinGeo, matSteel);
        sFin.position.set(sx * (L.w * 0.5 + 0.006 * S), sy, 0);
        animGroup.add(sFin);
      }
    }
    sideFinGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, bayFloorY + 0.032 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.004 * S, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.inPortX, L.portY, -L.d * 0.5 - L.portDepth * 0.85], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [L.inPortX, L.portY, -L.d * 0.5 - L.portDepth * 0.85], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });
  addSocket('slot_3', animGroup, [L.outPortX, L.portY, L.d * 0.5 + L.portDepth * 0.85], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_logic_gate_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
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