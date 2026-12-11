// Asset: keystone_network_patch_panel | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// 19-inch Rackmount Shielded Cat6A Keystone Network Patch Panel with Hinged EMI Service Lid & Cable Bar

export const meta = {
  id: 'keystone_network_patch_panel',
  name: 'Keystone Network Patch Panel',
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
  affordances: ['placeable_floor', 'openable_container', 'network_hardware', 'customizable_colorway'],
  sceneTags: ['network', 'patch_panel', 'keystone', 'rj45', 'rackmount', 'server', 'datacenter', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Internal shielded keystone termination bay beneath hinged EMI lid',
    top_stack: 'Top center of hinged service lid for stacking cable testers or small rack tools',
    slot_1: 'Left front keystone bank diagnostic port anchor',
    slot_2: 'Right front keystone bank diagnostic port anchor'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'datacenter_black',
      options: ['datacenter_black', 'brushed_rack_silver', 'industrial_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackUnits: {
      type: 'select',
      group: 'proportion',
      default: '1u_24port',
      options: ['1u_24port', '2u_48port']
    },
    hasCableBarAndCables: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: '1U Datacenter 24-Port',
      values: {
        colorway: 'datacenter_black',
        accentColor: '',
        rackUnits: '1u_24port',
        hasCableBarAndCables: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Silver Unwired',
      values: {
        colorway: 'brushed_rack_silver',
        accentColor: '',
        rackUnits: '1u_24port',
        hasCableBarAndCables: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: '2U 48-Port Open Service',
      values: {
        colorway: 'industrial_slate',
        accentColor: '',
        rackUnits: '2u_48port',
        hasCableBarAndCables: true,
        openAmount: 0.6,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Active Rack Night Ops',
      values: {
        colorway: 'datacenter_black',
        accentColor: '#00E5FF',
        rackUnits: '2u_48port',
        hasCableBarAndCables: true,
        openAmount: 0.4,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: '2U Silver Open Inspection',
      values: {
        colorway: 'brushed_rack_silver',
        accentColor: '#FF9E2C',
        rackUnits: '2u_48port',
        hasCableBarAndCables: false,
        openAmount: 0.8,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'managed_gigabit_network_switch',
    'wall_mount_server_rack_cabinet',
    'cat6a_patch_cable_bundle',
    'handheld_rj45_cable_tester'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['datacenter_black', 'brushed_rack_silver', 'industrial_slate'], 'datacenter_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackUnits = pick(options.rackUnits, ['1u_24port', '2u_48port'], '1u_24port');
  const hasCableBarAndCables = options.hasCableBarAndCables !== undefined ? Boolean(options.hasCableBarAndCables) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackUnits, hasCableBarAndCables, openAmount, nightMode, scale: scaleVal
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
    datacenter_black: {
      chassis: '#2B303A',
      faceplate: '#1E232B',
      hardware: '#B8C4D0',
      rubber: '#242830',
      jackA: '#2F6FD6',
      jackB: '#E07A2B',
      pcb: '#265E44',
      copper: '#D4A24C',
      glass: '#8FD3F4',
      led: '#00E5FF'
    },
    brushed_rack_silver: {
      chassis: '#9AA6B4',
      faceplate: '#BCC7D4',
      hardware: '#D8E0E8',
      rubber: '#343A44',
      jackA: '#2563EB',
      jackB: '#16A34A',
      pcb: '#1E563F',
      copper: '#D8A24A',
      glass: '#A5E1FA',
      led: '#22C55E'
    },
    industrial_slate: {
      chassis: '#434C59',
      faceplate: '#323A46',
      hardware: '#A8B5C2',
      rubber: '#262A30',
      jackA: '#D97706',
      jackB: '#2563EB',
      pcb: '#2B5B4A',
      copper: '#C99642',
      glass: '#93C5FD',
      led: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.datacenter_black;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const is2U = rackUnits === '2u_48port';
  const rowCount = is2U ? 2 : 1;
  const panelW = 0.88 * S;
  const chassisW = 0.78 * S;
  const earW = (panelW - chassisW) * 0.5;
  const chassisH = (is2U ? 0.23 : 0.145) * S;
  const chassisD = 0.24 * S;
  const faceThick = 0.014 * S;
  const footH = 0.022 * S;
  const lidThick = 0.020 * S;
  const chassisCenterY = footH + chassisH * 0.5;
  const lidHingeY = footH + chassisH;
  const lidHingeZ = -chassisD * 0.5 + 0.012 * S;
  const bankW = 0.168 * S;
  const bankH = 0.056 * S;
  const bankGapX = 0.014 * S;
  const cableBarOffsetZ = -chassisD * 0.5 - 0.105 * S;
  const rFoot = 0.024 * S;
  const rBolt = 0.010 * S;
  const rCable = 0.0085 * S;
  const rHinge = 0.009 * S;
  const rLug = 0.011 * S;
  const smoothK = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, is2U, rowCount, panelW, chassisW, earW, chassisH, chassisD, faceThick,
    footH, lidThick, chassisCenterY, lidHingeY, lidHingeZ,
    bankW, bankH, bankGapX, cableBarOffsetZ,
    rFoot, rBolt, rCable, rHinge, rLug, smoothK
  });

  const matChassis = makeMat('mat_patch_chassis', 'primary_surface', {
    color: pal.chassis,
    roughness: 0.44,
    metalness: 0.44,
    hdrMetalness: 0.76,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matFaceplate = makeMat('mat_patch_faceplate', 'secondary_trim', {
    color: pal.faceplate,
    roughness: 0.34,
    metalness: 0.50,
    hdrMetalness: 0.84,
    microKind: 'metal'
  });
  const matHardware = makeMat('mat_patch_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_patch_rubber', 'cloth_accent', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matJackA = makeMat('mat_keystone_a', 'cloth_accent', {
    color: pal.jackA,
    roughness: 0.46,
    metalness: 0.04
  });
  const matJackB = makeMat('mat_keystone_b', 'primary_surface', {
    color: pal.jackB,
    roughness: 0.46,
    metalness: 0.04
  });
  const matPcb = makeMat('mat_patch_pcb', 'secondary_trim', {
    color: pal.pcb,
    roughness: 0.48,
    metalness: 0.12
  });
  const matCopper = makeMat('mat_patch_copper', 'metal_hardware', {
    color: pal.copper,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_lid_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_patch_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.datacenter_black;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_patch_chassis) matByName.mat_patch_chassis.color.set(p.chassis);
    if (matByName.mat_patch_faceplate) matByName.mat_patch_faceplate.color.set(p.faceplate);
    if (matByName.mat_patch_hardware) matByName.mat_patch_hardware.color.set(p.hardware);
    if (matByName.mat_patch_rubber) matByName.mat_patch_rubber.color.set(p.rubber);
    if (matByName.mat_keystone_a) matByName.mat_keystone_a.color.set(p.jackA);
    if (matByName.mat_keystone_b) matByName.mat_keystone_b.color.set(p.jackB);
    if (matByName.mat_patch_pcb) matByName.mat_patch_pcb.color.set(p.pcb);
    if (matByName.mat_patch_copper) matByName.mat_patch_copper.color.set(p.copper);
    if (matByName.mat_lid_glass) matByName.mat_lid_glass.color.set(p.glass);
    if (matByName.mat_patch_led) {
      matByName.mat_patch_led.color.set(gHex);
      setDayEmissive(matByName.mat_patch_led, gHex, 0.24);
      setNightEmissive(matByName.mat_patch_led, gHex, 1.45);
    }
  });

  // 1. Hollow Shielded Chassis Tub (open top cavity for hinged EMI service lid)
  const chassisGeo = makeRecessedPanel(
    L.chassisW, L.chassisH, L.chassisD,
    0.026 * S, L.chassisH * 0.72, 0.008 * S,
    { upAxis: '+y' }
  );
  const chassisMesh = markNamedPart(makeMesh('patch_chassis_base', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.chassisCenterY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // 4 Rubber Anti-Slip Rack-Shelf Feet
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.88, 0],
    [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.92, L.footH],
    [0, L.footH]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`chassis_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.chassisW * 0.5 - 0.055 * S), 0, sz * (L.chassisD * 0.5 - 0.048 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Front Anodized Faceplate & 19-Inch Rackmount Ears
  const faceGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.chassisW + 0.012 * S, L.chassisH + 0.008 * S, L.faceThick,
    0.005 * S, 2, L.smoothK
  ));
  const faceMesh = markNamedPart(makeMesh('patch_front_faceplate', faceGeo, matFaceplate));
  faceMesh.position.set(0, L.chassisCenterY, L.chassisD * 0.5 + L.faceThick * 0.5 - 0.002 * S);
  animGroup.add(faceMesh);
  faceGeo.dispose();

  const earHalfH = L.chassisH * 0.5 + 0.004 * S;
  const earShape = [
    [-L.earW * 0.5, -earHalfH],
    [L.earW * 0.5, -earHalfH],
    [L.earW * 0.5, earHalfH],
    [-L.earW * 0.5, earHalfH]
  ];
  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earShape, L.faceThick * 0.92, 0.003 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const boltGeo = makeLatheProfile([
    [0, 0],
    [L.rBolt * 1.15, 0],
    [L.rBolt * 1.15, 0.006 * S],
    [L.rBolt * 0.82, 0.012 * S],
    [0, 0.012 * S]
  ], 6);
  const slotBackGeo = makeRoundedBox(0.022 * S, 0.013 * S, 0.005 * S, 0.003 * S, 1, 2.4);

  const earZ = L.chassisD * 0.5 + L.faceThick * 0.45 - 0.002 * S;
  const boltYOffsets = L.is2U ? [-0.072 * S, 0, 0.072 * S] : [-0.036 * S, 0.036 * S];

  for (const sgn of [-1, 1]) {
    const sideTag = sgn > 0 ? 'l' : 'r';
    const earX = sgn * (L.chassisW * 0.5 + L.earW * 0.5 - 0.004 * S);
    const ear = markNamedPart(makeMesh(`rack_ear_${sideTag}`, earGeo, matFaceplate));
    ear.position.set(earX, L.chassisCenterY, earZ);
    animGroup.add(ear);

    const gusset = makeMesh(
      `rack_ear_gusset_${sideTag}`,
      makeRoundedBox(0.014 * S, L.chassisH * 0.86, 0.032 * S, 0.003 * S, 1, 2.4),
      matHardware
    );
    gusset.position.set(sgn * (L.chassisW * 0.5 + 0.004 * S), L.chassisCenterY, L.chassisD * 0.5 - 0.018 * S);
    animGroup.add(gusset);

    for (const [bIdx, by] of boltYOffsets.entries()) {
      const slot = makeMesh(`rack_slot_${sideTag}_${bIdx + 1}`, slotBackGeo, matRubber);
      slot.position.set(earX + sgn * 0.004 * S, L.chassisCenterY + by, earZ + L.faceThick * 0.45);
      animGroup.add(slot);

      const bolt = makeMesh(`rack_bolt_${sideTag}_${bIdx + 1}`, boltGeo, matHardware);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(earX + sgn * 0.004 * S, L.chassisCenterY + by, earZ + L.faceThick * 0.48);
      animGroup.add(bolt);
    }
  }
  earGeo.dispose();
  boltGeo.dispose();
  slotBackGeo.dispose();

  // 3. Modular Keystone Banks, RJ45 Jacks, Status LEDs & Label Strip Decal
  const frontFaceZ = L.chassisD * 0.5 + L.faceThick - 0.002 * S;
  const bankFrameGeo = makeRecessedPanel(L.bankW, L.bankH, 0.014 * S, 0.007 * S, 0.008 * S, 0.0025 * S, { upAxis: '+z' });
  const jackHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.021 * S, 0.028 * S, 0.012 * S, 0.0025 * S, 1, 2.4));
  const jackCavityGeo = makeRoundedBox(0.013 * S, 0.014 * S, 0.006 * S, 0.0015 * S, 1, 2.2);
  const ledDotGeo = makeRoundedBox(0.008 * S, 0.0045 * S, 0.004 * S, 0.001 * S, 1, 2.2);

  const rowYs = L.is2U
    ? [L.chassisCenterY + 0.044 * S, L.chassisCenterY - 0.046 * S]
    : [L.chassisCenterY - 0.010 * S];

  const pluggedPortCoords = [];

  for (let r = 0; r < L.rowCount; r++) {
    const ry = rowYs[r];
    for (let b = 0; b < 4; b++) {
      const bx = (b - 1.5) * (L.bankW + L.bankGapX);
      const bankMesh = makeMesh(`keystone_bank_r${r + 1}_b${b + 1}`, bankFrameGeo, matHardware);
      bankMesh.position.set(bx, ry, frontFaceZ + 0.004 * S);
      animGroup.add(bankMesh);

      const useAltBank = (b + r) % 2 === 1;
      for (let p = 0; p < 6; p++) {
        const px = bx + (p - 2.5) * 0.0255 * S;
        const jackMat = useAltBank ? matJackB : matJackA;
        const jack = makeMesh(`keystone_jack_r${r + 1}_b${b + 1}_p${p + 1}`, jackHousingGeo, jackMat);
        jack.position.set(px, ry - 0.003 * S, frontFaceZ + 0.007 * S);
        animGroup.add(jack);

        const cav = makeMesh(`rj45_port_r${r + 1}_b${b + 1}_p${p + 1}`, jackCavityGeo, matRubber);
        cav.position.set(px, ry - 0.004 * S, frontFaceZ + 0.0115 * S);
        animGroup.add(cav);

        const isActiveLed = (p === 0 || p === 2 || p === 4);
        if (isActiveLed) {
          const led = makeMesh(`port_led_r${r + 1}_b${b + 1}_p${p + 1}`, ledDotGeo, matLed, false);
          led.position.set(px, ry + 0.0155 * S, frontFaceZ + 0.0115 * S);
          animGroup.add(led);
        }

        if (r === 0 && ((b === 0 && (p === 1 || p === 4)) || (b === 2 && p === 2) || (b === 3 && p === 3))) {
          pluggedPortCoords.push([px, ry - 0.004 * S, frontFaceZ + 0.012 * S, b < 2 ? -1 : 1]);
        }
      }
    }
  }
  bankFrameGeo.dispose();
  jackHousingGeo.dispose();
  jackCavityGeo.dispose();
  ledDotGeo.dispose();

  // Front Port Numbering & CAT6A Label Strip Decal
  const matLabelDecal = makeCanvasDecal('mat_port_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F4F6F9';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#334155';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);

    ctx2d.fillStyle = '#0F172A';
    ctx2d.fillRect(8, 8, w - 16, 22);
    ctx2d.fillStyle = '#38BDF8';
    ctx2d.font = 'bold 14px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CAT6A SHIELDED KEYSTONE PATCH PANEL', 16, 24, w - 180);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.textAlign = 'right';
    ctx2d.fillText(is2U ? '48-PORT 2U' : '24-PORT 1U', w - 16, 24, 150);

    const bankColors = ['#2563EB', '#EA580C', '#2563EB', '#EA580C'];
    const segW = (w - 24) / 4;
    for (let b = 0; b < 4; b++) {
      const x0 = 12 + b * segW;
      ctx2d.fillStyle = bankColors[b];
      ctx2d.fillRect(x0 + 2, 34, segW - 6, 6);
      ctx2d.fillStyle = '#1E293B';
      ctx2d.font = 'bold 13px monospace';
      ctx2d.textAlign = 'center';
      for (let p = 0; p < 6; p++) {
        const num = String(b * 6 + p + 1).padStart(2, '0');
        const cx = x0 + ((p + 0.5) * (segW - 6)) / 6 + 2;
        ctx2d.fillText(num, cx, 55, segW / 6 - 2);
      }
    }
  }, { width: 512, height: 64, roughness: 0.36, metalness: 0.05 });

  mountSurfaceDecal('front_port_label_strip', faceMesh, matLabelDecal, [L.chassisW * 0.90, 0.032 * S], {
    face: '+z',
    offsetUV: [0, (L.is2U ? 0.092 : 0.044) * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Internal Shielded Termination Cavity (visible through smoked lid glass & when opened)
  const cavityFloorY = L.footH + L.chassisH * 0.28;
  const pcbMesh = markNamedPart(makeMesh(
    'internal_backplane_pcb',
    makeRoundedBox(L.chassisW - 0.072 * S, 0.012 * S, L.chassisD - 0.072 * S, 0.003 * S, 1, 2.2),
    matPcb
  ));
  pcbMesh.position.set(0, cavityFloorY + 0.006 * S, 0);
  animGroup.add(pcbMesh);

  const busbarMesh = markNamedPart(makeMesh(
    'internal_ground_busbar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW - 0.08 * S, 0.018 * S, 0.016 * S, 0.003 * S, 1, 2.4)),
    matCopper
  ));
  busbarMesh.position.set(0, cavityFloorY + 0.022 * S, -L.chassisD * 0.5 + 0.046 * S);
  animGroup.add(busbarMesh);

  const idcBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.036 * S, 0.058 * S, 0.005 * S, 1, 2.4));
  const idcCapGeo = makeRoundedBox(0.132 * S, 0.010 * S, 0.042 * S, 0.0025 * S, 1, 2.2);
  for (let b = 0; b < 4; b++) {
    const bx = (b - 1.5) * (L.bankW + L.bankGapX);
    const idcBlock = makeMesh(`internal_idc_block_${b + 1}`, idcBlockGeo, matHardware);
    idcBlock.position.set(bx, cavityFloorY + 0.028 * S, L.chassisD * 0.5 - 0.068 * S);
    animGroup.add(idcBlock);

    const idcCap = makeMesh(`internal_idc_cap_${b + 1}`, idcCapGeo, b % 2 === 0 ? matJackA : matJackB);
    idcCap.position.set(bx, cavityFloorY + 0.050 * S, L.chassisD * 0.5 - 0.068 * S);
    animGroup.add(idcCap);

    makeStrutBetween(
      `internal_ground_lead_${b + 1}`,
      [bx, cavityFloorY + 0.028 * S, L.chassisD * 0.5 - 0.095 * S],
      [bx, cavityFloorY + 0.024 * S, -L.chassisD * 0.5 + 0.048 * S],
      0.004 * S, matCopper, { parent: animGroup, embed: 0.006 * S }
    );
  }
  idcBlockGeo.dispose();
  idcCapGeo.dispose();

  // 5. Rear Panel Details (Ground Lug, Vent Louver, T568A/B Spec Decal)
  const rearZ = -L.chassisD * 0.5;
  const ventMesh = makeMesh(
    'rear_vent_recess',
    makeRecessedPanel(L.chassisW * 0.42, L.chassisH * 0.52, 0.014 * S, 0.010 * S, 0.009 * S, 0.003 * S, { upAxis: '-z' }),
    matFaceplate
  );
  ventMesh.position.set(-L.chassisW * 0.16, L.chassisCenterY, rearZ - 0.004 * S);
  animGroup.add(ventMesh);

  const lugGeo = makeLatheProfile([
    [0, 0],
    [L.rLug * 1.1, 0],
    [L.rLug * 1.1, 0.008 * S],
    [L.rLug * 0.65, 0.008 * S],
    [L.rLug * 0.65, 0.022 * S],
    [L.rLug * 0.95, 0.024 * S],
    [L.rLug * 0.95, 0.032 * S],
    [0, 0.032 * S]
  ], 10);
  const lugMesh = markNamedPart(makeMesh('rear_grounding_lug', lugGeo, matCopper));
  lugMesh.rotation.x = -Math.PI * 0.5;
  lugMesh.position.set(L.chassisW * 0.40, L.chassisCenterY, rearZ + 0.004 * S);
  animGroup.add(lugMesh);
  lugGeo.dispose();

  const matRearSpecDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#94A3B8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('T568A / T568B IDC WIRING', 16, 30, w - 32);
    const wireColors = ['#22C55E', '#F97316', '#3B82F6', '#A16207'];
    for (let i = 0; i < 4; i++) {
      ctx2d.fillStyle = wireColors[i];
      ctx2d.fillRect(16 + i * 56, 44, 44, 18);
    }
    ctx2d.fillStyle = '#CBD5E1';
    ctx2d.font = '14px monospace';
    ctx2d.fillText('GND BOND <= 0.1 OHM | CAT6A', 16, 92, w - 32);
  }, { width: 256, height: 112, roughness: 0.42, metalness: 0.10 });

  mountSurfaceDecal('rear_wiring_spec_plate', chassisMesh, matRearSpecDecal, [0.22 * S, 0.088 * S], {
    face: '-z',
    offsetUV: [-0.14 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Hinged Top EMI Service Lid (lid_pivot at upper-rear rim Z <= baseCenter.z)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidDepth = L.chassisD - 0.006 * S;
  const lidCenterZ = lidDepth * 0.5 - 0.008 * S;
  const lidFrameGeo = makeRecessedPanel(
    L.chassisW - 0.006 * S, L.lidThick, lidDepth,
    0.044 * S, L.lidThick * 0.58, 0.004 * S,
    { upAxis: '+y' }
  );
  const lidFrame = markNamedPart(makeMesh('service_lid_frame', lidFrameGeo, matChassis));
  lidFrame.position.set(0, L.lidThick * 0.5, lidCenterZ);
  lidOffset.add(lidFrame);
  lidFrameGeo.dispose();

  const lidGlass = makeMesh(
    'service_lid_window',
    makeRoundedBox(L.chassisW - 0.102 * S, 0.006 * S, lidDepth - 0.098 * S, 0.002 * S, 1, 2.2),
    matGlass,
    false
  );
  lidGlass.position.set(0, L.lidThick * 0.62, lidCenterZ);
  lidOffset.add(lidGlass);

  const latchLip = markNamedPart(makeMesh(
    'service_lid_latch',
    bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.016 * S, 0.004 * S, 1, 2.4)),
    matHardware
  ));
  latchLip.position.set(0, L.lidThick * 0.35, lidDepth - 0.002 * S);
  lidOffset.add(latchLip);

  const lidStatusStrip = makeMesh(
    'service_lid_status_strip',
    makeRoundedBox(0.082 * S, 0.007 * S, 0.006 * S, 0.002 * S, 1, 2.2),
    matLed,
    false
  );
  lidStatusStrip.position.set(0, L.lidThick * 0.38, lidDepth + 0.006 * S);
  lidOffset.add(lidStatusStrip);

  const hingeBarrelGeo = makeLatheProfile([
    [0, -0.024 * S],
    [L.rHinge, -0.024 * S],
    [L.rHinge, 0.024 * S],
    [0, 0.024 * S]
  ], 10);
  for (const sgn of [-1, 1]) {
    const barrel = makeMesh(`lid_hinge_${sgn > 0 ? 'l' : 'r'}`, hingeBarrelGeo, matHardware);
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(sgn * (L.chassisW * 0.34), L.lidHingeY, L.lidHingeZ);
    animGroup.add(barrel);
  }
  hingeBarrelGeo.dispose();

  // 7. Structure Knob: Rear Cable Management Support Bar & Patch/Trunk Cables
  if (hasCableBarAndCables) {
    const barY = L.chassisCenterY;
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const armX = sgn * (L.chassisW * 0.5 - 0.022 * S);
      makeStrutBetween(
        `cable_bar_arm_${tag}`,
        [armX, barY, rearZ + 0.012 * S],
        [armX, barY, L.cableBarOffsetZ],
        0.011 * S, matHardware, { parent: animGroup, embed: 0.008 * S }
      );
    }

    const cableBar = markNamedPart(makeMesh(
      'rear_cable_management_bar',
      bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW - 0.024 * S, 0.020 * S, 0.024 * S, 0.005 * S, 1, 2.4)),
      matHardware
    ));
    cableBar.position.set(0, barY, L.cableBarOffsetZ);
    animGroup.add(cableBar);

    const saddleGeo = makeRoundedBox(0.028 * S, 0.032 * S, 0.018 * S, 0.004 * S, 1, 2.4);
    for (let s = 0; s < 4; s++) {
      const sx = (s - 1.5) * (L.bankW + L.bankGapX);
      const saddle = makeMesh(`cable_tie_saddle_${s + 1}`, saddleGeo, matRubber);
      saddle.position.set(sx, barY + 0.008 * S, L.cableBarOffsetZ);
      animGroup.add(saddle);

      const trunkGeo = makeTaperedTube([
        [sx, barY, rearZ + 0.010 * S],
        [sx, barY + 0.018 * S, (rearZ + L.cableBarOffsetZ) * 0.5],
        [sx, barY + 0.014 * S, L.cableBarOffsetZ - 0.014 * S],
        [sx + (s < 2 ? -0.024 : 0.024) * S, Math.max(0.022 * S, barY - 0.055 * S), L.cableBarOffsetZ - 0.048 * S]
      ], L.rCable * 1.15, 14, 8, { capEnds: true });
      const trunkCable = makeMesh(`rear_trunk_cable_${s + 1}`, trunkGeo, s % 2 === 0 ? matJackA : matJackB);
      animGroup.add(trunkCable);
      trunkGeo.dispose();
    }
    saddleGeo.dispose();

    const bootGeo = makeRoundedBox(0.016 * S, 0.018 * S, 0.026 * S, 0.004 * S, 1, 2.4);
    for (const [cIdx, pt] of pluggedPortCoords.entries()) {
      const [px, py, pz, sideDir] = pt;
      const boot = makeMesh(`patch_boot_${cIdx + 1}`, bootGeo, matRubber);
      boot.position.set(px, py, pz + 0.008 * S);
      animGroup.add(boot);

      const bendX = px + sideDir * (0.042 + cIdx * 0.008) * S;
      const dropY = Math.max(0.024 * S, py - 0.052 * S);
      const patchGeo = makeTaperedTube([
        [px, py, pz + 0.016 * S],
        [px, py - 0.006 * S, pz + 0.068 * S],
        [bendX, dropY + 0.012 * S, pz + 0.095 * S],
        [bendX + sideDir * 0.048 * S, dropY, pz + 0.042 * S]
      ], L.rCable, 16, 8, { capEnds: true });
      const patchCable = makeMesh(`front_patch_cable_${cIdx + 1}`, patchGeo, cIdx % 2 === 0 ? matJackA : matJackB);
      animGroup.add(patchCable);
      patchGeo.dispose();
    }
    bootGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, cavityFloorY + 0.036 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.004 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.bankW * 1.1, rowYs[0], frontFaceZ + 0.014 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [L.bankW * 1.1, rowYs[0], frontFaceZ + 0.014 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_patch_panel_body',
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