// Asset: gate_waiting_podium | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Airport boarding gate waiting podium with agent workstation, barcode scanner, PA mic, sliding drawer, rear service doors & optional illuminated gate sign pylon.

export const meta = {
  id: 'gate_waiting_podium',
  name: 'Gate Waiting Podium',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'workstation_desk',
    'openable_drawer',
    'service_counter',
    'customizable_colorway'
  ],
  sceneTags: ['airport', 'gate', 'podium', 'terminal', 'counter', 'waiting', 'workstation', 'office_tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Agent workstation deck for laptops, manifest binders, or handheld scanners',
    top_stack: 'Raised passenger transaction counter for boarding passes or small desk signage',
    interior_socket: 'Inside sliding rear agent drawer for stamps, lanyards, or handheld radios',
    monitor_slot: 'Secondary agent desk mount for an auxiliary display or barcode reader'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aero_cobalt',
      options: ['aero_cobalt', 'terminal_slate', 'lounge_walnut']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    podiumWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.24,
      min: 0.96,
      max: 1.56,
      step: 0.06
    },
    hasGateSignPylon: {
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
      step: 0.2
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
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Aero Cobalt Gate Podium',
      values: {
        colorway: 'aero_cobalt', accentColor: '', podiumWidth: 1.24,
        hasGateSignPylon: true, openAmount: 0.0, nightMode: false, scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Boarding Desk',
      values: {
        colorway: 'terminal_slate', accentColor: '', podiumWidth: 0.96,
        hasGateSignPylon: false, openAmount: 0.0, nightMode: false, scale: 0.88
      }
    },
    grand_max: {
      label: 'Executive Lounge Gate',
      values: {
        colorway: 'lounge_walnut', accentColor: '', podiumWidth: 1.56,
        hasGateSignPylon: true, openAmount: 0.7, nightMode: false, scale: 1.12
      }
    },
    night_or_state: {
      label: 'Red-Eye Night Boarding',
      values: {
        colorway: 'aero_cobalt', accentColor: '#00E5FF', podiumWidth: 1.30,
        hasGateSignPylon: true, openAmount: 0.4, nightMode: true, scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Low-Profile Walnut Desk',
      values: {
        colorway: 'lounge_walnut', accentColor: '#FF9E2C', podiumWidth: 1.36,
        hasGateSignPylon: false, openAmount: 0.2, nightMode: false, scale: 1.0
      }
    }
  },
  relatedAssets: [
    'airport_waiting_bench',
    'retractable_queue_stanchion',
    'flight_info_display_board',
    'self_checkin_kiosk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aero_cobalt', 'terminal_slate', 'lounge_walnut'], 'aero_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const podiumWidth = clamp(options.podiumWidth, 0.96, 1.56, 1.24);
  const hasGateSignPylon = options.hasGateSignPylon !== undefined ? Boolean(options.hasGateSignPylon) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, podiumWidth, hasGateSignPylon, openAmount, nightMode, scale: scaleVal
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
    aero_cobalt: {
      body: '#E8EEF5', fascia: '#244A86', wood: '#9C6B3F', metal: '#B8C4D0',
      dark: '#2D3440', pad: '#334155', glow: '#00E5FF', signBg: '#102344'
    },
    terminal_slate: {
      body: '#D8DFE8', fascia: '#3B4452', wood: '#6E5A47', metal: '#C4CFD9',
      dark: '#232830', pad: '#2E3744', glow: '#38BDF8', signBg: '#1A2230'
    },
    lounge_walnut: {
      body: '#EFE8DC', fascia: '#7A4F2B', wood: '#5E3B1E', metal: '#D4A24C',
      dark: '#2F2A26', pad: '#3F352E', glow: '#FF9E2C', signBg: '#261C14'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.aero_cobalt;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.5);
  const baseW = podiumWidth * S;
  const baseD = 0.68 * S;
  const footH = 0.020 * S;
  const plinthH = 0.092 * S;
  const deskH = 0.80 * S;
  const deskThick = 0.044 * S;
  const bodyH = deskH - footH - plinthH - deskThick;
  const counterH = 1.08 * S;
  const counterThick = 0.042 * S;
  const shroudH = counterH - deskH - counterThick;
  const cabWall = 0.058 * S;
  const cabInnerW = baseW - cabWall * 2;
  const cabRecessD = baseD * 0.56;
  const drawerH = 0.115 * S;
  const drawerW = cabInnerW - 0.024 * S;
  const drawerD = cabRecessD - 0.04 * S;
  const drawerStroke = 0.28 * S;
  const doorZoneH = bodyH - drawerH - 0.045 * S;
  const doorLeafW = cabInnerW * 0.5 - 0.010 * S;
  const pylonH = 2.06 * S;
  const pylonX = baseW * 0.5 + 0.085 * S;

  const L = strictLayout({
    S, smooth, baseW, baseD, footH, plinthH, deskH, deskThick, bodyH,
    counterH, counterThick, shroudH, cabWall, cabInnerW, cabRecessD,
    drawerH, drawerW, drawerD, drawerStroke, doorZoneH, doorLeafW,
    pylonH, pylonX, hasGateSignPylon
  });

  const matBody = makeMat('mat_podium_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.06, aoMode: 'cool'
  });
  const matFascia = makeMat('mat_podium_fascia', 'wood_natural', {
    color: pal.fascia, roughness: 0.72, metalness: 0.04,
    microKind: colorway === 'lounge_walnut' ? 'wood' : 'panel_lines'
  });
  const matMetal = makeMat('mat_podium_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_podium_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.36, metalness: 0.46, hdrMetalness: 0.80
  });
  const matRubber = makeMat('mat_podium_rubber', 'secondary_trim', {
    color: pal.pad, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_podium_paper', 'cloth_accent', {
    color: '#F8FAFC', roughness: 0.84, metalness: 0.0
  });
  const matGlass = makeMat('mat_podium_glass', 'glass_clear', {
    color: '#9ADBF5', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_podium_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matFrontGateSign = makeCanvasDecal('mat_podium_front_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(10, 10, w - 20, 44);
    ctx2d.fillStyle = '#0B1320';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DEPARTURES · BOARDING', w * 0.5, 40, w - 40);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 84px sans-serif';
    ctx2d.fillText('GATE B12', w * 0.5, 148, w - 44);
    ctx2d.fillStyle = '#CBD5E1';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('FLIGHT MH 108  |  ON TIME', w * 0.5, 206, w - 44);
  }, {
    width: 512, height: 256, roughness: 0.24, metalness: 0.06, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.92 : 0.14,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.14,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.92
  });

  const matAgentScreen = makeCanvasDecal('mat_podium_agent_ui', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F172A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(0, 0, w, 46);
    ctx2d.fillStyle = '#38BDF8';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('GATE B12 · MANIFEST', 18, 30, w - 36);
    ctx2d.fillStyle = '#22C55E';
    ctx2d.fillRect(18, 64, 210, 62);
    ctx2d.fillStyle = '#052E16';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('BOARDED: 142/168', 28, 103, 190);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(244, 64, 250, 62);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('ZONE 1-3 OPEN', 258, 102, 224);
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 12; c++) {
        ctx2d.fillStyle = (r * 12 + c) < 46 ? '#38BDF8' : '#334155';
        ctx2d.fillRect(20 + c * 39, 148 + r * 28, 28, 18);
      }
    }
  }, {
    width: 512, height: 320, roughness: 0.18, metalness: 0.05, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.85 : 0.18,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.18,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
  });

  const matPylonSign = makeCanvasDecal('mat_podium_pylon_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BOARDING GATE', w * 0.5, 68, w - 44);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 126px sans-serif';
    ctx2d.fillText('B12', w * 0.5, 198, w - 44);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('PRIORITY · GROUP 1', w * 0.5, 246, w - 44);
  }, {
    width: 512, height: 288, roughness: 0.22, metalness: 0.06, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.05 : 0.16,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.16,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.05
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aero_cobalt;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_podium_body) matByName.mat_podium_body.color.set(p.body);
    if (matByName.mat_podium_fascia) matByName.mat_podium_fascia.color.set(p.fascia);
    if (matByName.mat_podium_metal) matByName.mat_podium_metal.color.set(p.metal);
    if (matByName.mat_podium_dark) matByName.mat_podium_dark.color.set(p.dark);
    if (matByName.mat_podium_rubber) matByName.mat_podium_rubber.color.set(p.pad);
    if (matByName.mat_podium_glow) {
      matByName.mat_podium_glow.color.set(g);
      setDayEmissive(matByName.mat_podium_glow, g, 0.24);
      setNightEmissive(matByName.mat_podium_glow, g, 1.45);
    }
    if (matByName.mat_podium_front_sign) {
      setDayEmissive(matByName.mat_podium_front_sign, '#FFFFFF', 0.14);
      setNightEmissive(matByName.mat_podium_front_sign, '#FFFFFF', 0.92);
    }
    if (matByName.mat_podium_agent_ui) {
      setDayEmissive(matByName.mat_podium_agent_ui, '#FFFFFF', 0.18);
      setNightEmissive(matByName.mat_podium_agent_ui, '#FFFFFF', 0.85);
    }
    if (matByName.mat_podium_pylon_sign) {
      setDayEmissive(matByName.mat_podium_pylon_sign, '#FFFFFF', 0.16);
      setNightEmissive(matByName.mat_podium_pylon_sign, '#FFFFFF', 1.05);
    }
  });

  // 1. Grounded Leveling Feet & Kick-Plate Plinth
  const footGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.024 * S, L.footH], [0, L.footH]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`podium_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.08 * S), 0, sz * (L.baseD * 0.5 - 0.08 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.05 * S, L.plinthH, L.baseD - 0.05 * S, 0.012 * S, 2, L.smooth));
  const plinthMesh = markNamedPart(makeMesh('podium_plinth', plinthGeo, matDark));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Main Pedestal Body (True Rear-Opening Recessed Cabinet toward -Z)
  const bodyCenterY = L.footH + L.plinthH + L.bodyH * 0.5;
  const bodyGeo = makeRecessedPanel(L.baseW, L.bodyH, L.baseD, L.cabWall, L.cabRecessD, 0.016 * S, { upAxis: '-z' });
  const bodyMesh = markNamedPart(makeMesh('podium_pedestal_body', bodyGeo, matBody));
  bodyMesh.position.set(0, bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Interior Shelf & Terminal PC Controller inside Rear Cavity
  const shelfGeo = makeRoundedBox(L.cabInnerW - 0.012 * S, 0.022 * S, L.cabRecessD - 0.05 * S, 0.005 * S, 1, L.smooth);
  const shelfMesh = makeMesh('podium_cabinet_shelf', shelfGeo, matDark);
  shelfMesh.position.set(0, L.footH + L.plinthH + L.doorZoneH * 0.54, -L.baseD * 0.5 + L.cabRecessD * 0.5 + 0.02 * S);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  const pcGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.24 * S, 0.26 * S, 0.010 * S, 1, L.smooth));
  const pcMesh = makeMesh('podium_terminal_pc', pcGeo, matDark);
  pcMesh.position.set(L.cabInnerW * 0.26, L.footH + L.plinthH + L.cabWall + 0.11 * S, -L.baseD * 0.5 + L.cabRecessD * 0.5 + 0.03 * S);
  animGroup.add(pcMesh);
  pcGeo.dispose();

  // 3. Front Passenger-Facing Architectural Fascia, Flutes, Gate Plaque & LED Bar (+Z)
  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.08 * S, L.bodyH - 0.06 * S, 0.026 * S, 0.010 * S, 2, L.smooth));
  const fasciaMesh = markNamedPart(makeMesh('podium_front_fascia', fasciaGeo, matFascia));
  fasciaMesh.position.set(0, bodyCenterY, L.baseD * 0.5 + 0.010 * S);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  const slatGeo = makeRoundedBox(0.020 * S, L.bodyH - 0.10 * S, 0.014 * S, 0.004 * S, 1, L.smooth);
  const sideBandW = Math.max(0.10 * S, (L.baseW - 0.62 * S) * 0.42);
  for (const sgn of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const slatX = sgn * (L.baseW * 0.5 - 0.085 * S - i * (sideBandW * 0.28));
      const slat = makeMesh(`podium_front_slat_${sgn > 0 ? 'l' : 'r'}_${i + 1}`, slatGeo, matMetal);
      slat.position.set(slatX, bodyCenterY, L.baseD * 0.5 + 0.024 * S);
      animGroup.add(slat);
    }
  }
  slatGeo.dispose();

  const plaqueW = Math.min(L.baseW * 0.54, 0.62 * S);
  const plaqueH = 0.30 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.024 * S, 0.010 * S, 2, L.smooth));
  const plaqueFrame = markNamedPart(makeMesh('podium_front_plaque', plaqueGeo, matDark));
  mountOnBounds(plaqueFrame, fasciaMesh, '+z', 0.002 * S, [0, 0.04 * S, 0], animGroup);
  plaqueGeo.dispose();

  mountSurfaceDecal('podium_front_gate_decal', plaqueFrame, matFrontGateSign, [plaqueW - 0.026 * S, plaqueH - 0.026 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4. Agent Workstation Desk (y = 0.80 * S) & Raised Passenger Counter Shroud (y = 1.08 * S)
  const deskGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.02 * S, L.deskThick, L.baseD + 0.02 * S, 0.014 * S, 2, L.smooth));
  const deskMesh = markNamedPart(makeMesh('podium_agent_desk', deskGeo, matBody));
  deskMesh.position.set(0, L.deskH - L.deskThick * 0.5, 0);
  animGroup.add(deskMesh);
  deskGeo.dispose();

  const padGeo = makeRoundedBox(L.baseW * 0.56, 0.008 * S, L.baseD * 0.44, 0.004 * S, 1, L.smooth);
  const padMesh = makeMesh('podium_desk_pad', padGeo, matRubber);
  padMesh.position.set(0.04 * S, L.deskH + 0.004 * S, -0.08 * S);
  animGroup.add(padMesh);
  padGeo.dispose();

  // Front & Side Shroud Walls rising from Agent Desk to Passenger Counter
  const frontShroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.shroudH + 0.016 * S, 0.056 * S, 0.012 * S, 2, L.smooth));
  const frontShroud = markNamedPart(makeMesh('podium_front_shroud', frontShroudGeo, matBody));
  frontShroud.position.set(0, L.deskH + L.shroudH * 0.5, L.baseD * 0.5 - 0.028 * S);
  animGroup.add(frontShroud);
  frontShroudGeo.dispose();

  const sideWingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.shroudH + 0.014 * S, L.baseD * 0.62, 0.012 * S, 2, L.smooth));
  for (const sgn of [-1, 1]) {
    const wing = makeMesh(`podium_side_wing_${sgn > 0 ? 'l' : 'r'}`, sideWingGeo, matBody);
    wing.position.set(sgn * (L.baseW * 0.5 - 0.026 * S), L.deskH + L.shroudH * 0.5, L.baseD * 0.16);
    animGroup.add(wing);
  }
  sideWingGeo.dispose();

  // Overhanging Passenger Transaction Counter Ledge & Front Accent LED Strip
  const ledgeD = 0.28 * S;
  const ledgeZ = L.baseD * 0.5 - ledgeD * 0.36;
  const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.05 * S, L.counterThick, ledgeD, 0.014 * S, 2, L.smooth));
  const ledgeMesh = markNamedPart(makeMesh('podium_transaction_ledge', ledgeGeo, matFascia));
  ledgeMesh.position.set(0, L.counterH - L.counterThick * 0.5, ledgeZ);
  animGroup.add(ledgeMesh);
  ledgeGeo.dispose();

  const ledBarGeo = makeRoundedBox(L.baseW - 0.12 * S, 0.016 * S, 0.016 * S, 0.006 * S, 1, 2.4);
  const ledBar = markNamedPart(makeMesh('podium_front_led_bar', ledBarGeo, matGlow, false));
  ledBar.position.set(0, L.counterH - L.counterThick - 0.012 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(ledBar);
  ledBarGeo.dispose();

  // 5. Boarding Pass Barcode Scanner (Passenger Counter) + Agent Monitor + PA Mic + Thermal Printer
  const scanX = -L.baseW * 0.28;
  const scanBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.032 * S, 0.16 * S, 0.010 * S, 2, L.smooth));
  const scanBase = markNamedPart(makeMesh('podium_barcode_scanner', scanBaseGeo, matDark));
  scanBase.position.set(scanX, L.counterH + 0.012 * S, ledgeZ + 0.01 * S);
  animGroup.add(scanBase);
  scanBaseGeo.dispose();

  const scanGlassGeo = makeRoundedBox(0.12 * S, 0.008 * S, 0.10 * S, 0.004 * S, 1, 2.4);
  const scanGlass = makeMesh('podium_scanner_window', scanGlassGeo, matGlass, false);
  scanGlass.position.set(scanX, L.counterH + 0.030 * S, ledgeZ + 0.01 * S);
  animGroup.add(scanGlass);
  scanGlassGeo.dispose();

  const scanRingGeo = new THREE.TorusGeometry(0.034 * S, 0.005 * S, 8, 16);
  const scanRing = makeMesh('podium_scanner_led', scanRingGeo, matGlow, false);
  scanRing.rotation.x = Math.PI * 0.5;
  scanRing.position.set(scanX, L.counterH + 0.029 * S, ledgeZ + 0.01 * S);
  animGroup.add(scanRing);
  scanRingGeo.dispose();

  // Agent Flight-Manifest Monitor (facing -Z toward gate agent)
  const monX = 0.06 * S;
  const monZ = L.baseD * 0.12;
  const monFootGeo = makeRoundedBox(0.18 * S, 0.018 * S, 0.14 * S, 0.006 * S, 1, L.smooth);
  const monFoot = makeMesh('podium_monitor_foot', monFootGeo, matMetal);
  monFoot.position.set(monX, L.deskH + 0.009 * S, monZ);
  animGroup.add(monFoot);
  monFootGeo.dispose();

  makeStrutBetween('podium_monitor_arm', [monX, L.deskH + 0.012 * S, monZ + 0.02 * S], [monX, L.deskH + 0.25 * S, monZ - 0.01 * S], 0.016 * S, matMetal, { parent: animGroup, embed: 0.012 * S });

  const monW = 0.42 * S;
  const monH = 0.26 * S;
  const monBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(monW, monH, 0.028 * S, 0.010 * S, 2, L.smooth));
  const monBezel = markNamedPart(makeMesh('podium_agent_monitor', monBezelGeo, matDark));
  monBezel.position.set(monX, L.deskH + 0.26 * S, monZ - 0.02 * S);
  monBezel.rotation.x = -0.18;
  animGroup.add(monBezel);
  monBezelGeo.dispose();

  mountSurfaceDecal('podium_agent_screen_decal', monBezel, matAgentScreen, [monW - 0.028 * S, monH - 0.028 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: monBezel
  });

  // Gooseneck PA Announcement Microphone
  const micX = -L.baseW * 0.34;
  const micZ = L.baseD * 0.10;
  const micBaseGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.036 * S, 0.024 * S], [0, 0.024 * S]], 12);
  const micBase = markNamedPart(makeMesh('podium_pa_mic_base', micBaseGeo, matDark));
  micBase.position.set(micX, L.deskH, micZ);
  animGroup.add(micBase);
  micBaseGeo.dispose();

  const micNeckGeo = makeTaperedTube(
    [
      [micX, L.deskH + 0.018 * S, micZ],
      [micX + 0.01 * S, L.deskH + 0.18 * S, micZ + 0.01 * S],
      [micX + 0.025 * S, L.deskH + 0.30 * S, micZ - 0.06 * S],
      [micX + 0.035 * S, L.deskH + 0.32 * S, micZ - 0.14 * S]
    ],
    [0.008 * S, 0.007 * S, 0.006 * S, 0.006 * S],
    14, 8
  );
  const micNeck = makeMesh('podium_pa_mic_neck', micNeckGeo, matMetal);
  animGroup.add(micNeck);
  micNeckGeo.dispose();

  const micHeadGeo = makeLatheProfile([[0, -0.026 * S], [0.018 * S, -0.016 * S], [0.020 * S, 0.012 * S], [0.010 * S, 0.028 * S], [0, 0.030 * S]], 10);
  const micHead = makeMesh('podium_pa_mic_head', micHeadGeo, matRubber);
  micHead.position.set(micX + 0.035 * S, L.deskH + 0.32 * S, micZ - 0.155 * S);
  micHead.rotation.x = Math.PI * 0.45;
  animGroup.add(micHead);
  micHeadGeo.dispose();

  // Thermal Boarding Pass Printer (Agent Left)
  const prX = L.baseW * 0.34;
  const prZ = -0.04 * S;
  const printerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.12 * S, 0.21 * S, 0.014 * S, 2, L.smooth));
  const printerMesh = markNamedPart(makeMesh('podium_pass_printer', printerGeo, matDark));
  printerMesh.position.set(prX, L.deskH + 0.06 * S, prZ);
  animGroup.add(printerMesh);
  printerGeo.dispose();

  const slipGeo = makeRoundedBox(0.082 * S, 0.004 * S, 0.095 * S, 0.001 * S, 1, 2.4);
  const slipMesh = makeMesh('podium_boarding_pass_slip', slipGeo, matPaper);
  slipMesh.position.set(prX, L.deskH + 0.072 * S, prZ - 0.115 * S);
  slipMesh.rotation.x = 0.22;
  animGroup.add(slipMesh);
  slipGeo.dispose();

  // 6. Articulated Rear Sliding Drawer (prismatic_slide toward -Z) & Outward-Swinging Rear Cabinet Doors
  const drawerY = L.deskH - L.deskThick - L.drawerH * 0.5 - 0.018 * S;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, drawerY, -L.baseD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-L.drawerStroke, 0] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('podium_drawer_box', drawerBoxGeo, matDark));
  drawerBox.position.set(0, 0, L.drawerD * 0.5 + 0.012 * S);
  drawerOff.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.010 * S, 0.022 * S, 0.007 * S, 2, L.smooth));
  const drawerFace = makeMesh('podium_drawer_face', drawerFaceGeo, matBody);
  drawerFace.position.set(0, 0, -0.008 * S);
  drawerOff.add(drawerFace);
  drawerFaceGeo.dispose();

  const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5));
  const drawerPull = makeMesh('podium_drawer_pull', drawerPullGeo, matMetal);
  drawerPull.position.set(0, 0, -0.024 * S);
  drawerOff.add(drawerPull);
  drawerPullGeo.dispose();

  const doorCenterY = L.footH + L.plinthH + L.doorZoneH * 0.5 + 0.012 * S;
  const doorHingeX = L.cabInnerW * 0.5;
  const doorLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorLeafW, L.doorZoneH - 0.018 * S, 0.022 * S, 0.007 * S, 2, L.smooth));
  const doorHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.11 * S, 0.022 * S, 0.005 * S, 1, 2.5));

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, doorCenterY, -L.baseD * 0.5], {
    role: 'cabinet_door_l',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.35, 0] });
  const doorLMesh = makeMesh('podium_rear_door_l', doorLeafGeo, matBody);
  doorLMesh.position.set(-L.doorLeafW * 0.5 - 0.004 * S, 0, -0.008 * S);
  const doorLHandle = makeMesh('podium_rear_handle_l', doorHandleGeo, matMetal);
  doorLHandle.position.set(-L.doorLeafW + 0.036 * S, 0.06 * S, -0.024 * S);
  doorLOff.add(doorLMesh, doorLHandle);

  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-doorHingeX, doorCenterY, -L.baseD * 0.5], {
    role: 'cabinet_door_r',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 105] },
    defaultOpenRatio: openAmount
  }));
  const doorROff = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, openAmount * 1.35, 0] });
  const doorRMesh = makeMesh('podium_rear_door_r', doorLeafGeo, matBody);
  doorRMesh.position.set(L.doorLeafW * 0.5 + 0.004 * S, 0, -0.008 * S);
  const doorRHandle = makeMesh('podium_rear_handle_r', doorHandleGeo, matMetal);
  doorRHandle.position.set(L.doorLeafW - 0.036 * S, 0.06 * S, -0.024 * S);
  doorROff.add(doorRMesh, doorRHandle);
  doorLeafGeo.dispose();
  doorHandleGeo.dispose();

  // 7. Optional Illuminated Airport Gate Sign Pylon (Structure Knob)
  let pylonMastMesh = null;
  if (L.hasGateSignPylon) {
    const pylonFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.034 * S, 0.24 * S, 0.010 * S, 2, L.smooth));
    const pylonFoot = makeMesh('podium_pylon_foot', pylonFootGeo, matDark);
    pylonFoot.position.set(L.pylonX, 0.017 * S, 0.06 * S);
    animGroup.add(pylonFoot);
    pylonFootGeo.dispose();

    const mastGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.pylonH - 0.03 * S, 0.088 * S, 0.014 * S, 2, L.smooth));
    pylonMastMesh = markNamedPart(makeMesh('podium_pylon_mast', mastGeo, matMetal));
    pylonMastMesh.position.set(L.pylonX, L.pylonH * 0.5 + 0.012 * S, 0.06 * S);
    animGroup.add(pylonMastMesh);
    mastGeo.dispose();

    makeStrutBetween('podium_pylon_brace_low', [L.baseW * 0.5 - 0.02 * S, 0.34 * S, 0.06 * S], [L.pylonX, 0.34 * S, 0.06 * S], 0.018 * S, matDark, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('podium_pylon_brace_high', [L.baseW * 0.5 - 0.02 * S, 0.94 * S, 0.06 * S], [L.pylonX, 0.94 * S, 0.06 * S], 0.018 * S, matDark, { parent: animGroup, embed: 0.015 * S });

    const signW = 0.54 * S;
    const signH = 0.30 * S;
    const signD = 0.072 * S;
    const signX = L.pylonX - signW * 0.42;
    const signY = L.pylonH - signH * 0.5 - 0.02 * S;
    const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, signD, 0.014 * S, 2, L.smooth));
    const signBox = markNamedPart(makeMesh('podium_pylon_sign_box', signGeo, matDark));
    signBox.position.set(signX, signY, 0.06 * S);
    animGroup.add(signBox);
    signGeo.dispose();

    mountSurfaceDecal('podium_pylon_sign_front', signBox, matPylonSign, [signW - 0.032 * S, signH - 0.032 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('podium_pylon_sign_back', signBox, matPylonSign, [signW - 0.032 * S, signH - 0.032 * S], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const beaconGeo = makeRoundedBox(signW - 0.06 * S, 0.020 * S, 0.036 * S, 0.008 * S, 1, 2.4);
    const beaconMesh = markNamedPart(makeMesh('podium_pylon_beacon', beaconGeo, matGlow, false));
    beaconMesh.position.set(signX, signY + signH * 0.5 + 0.012 * S, 0.06 * S);
    animGroup.add(beaconMesh);
    beaconGeo.dispose();
  }

  // 8. Strongly-Bound Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.deskH, -0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0.12 * S, L.counterH, ledgeZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.01 * S, L.drawerD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('monitor_slot', animGroup, [-L.baseW * 0.14, L.deskH, L.baseD * 0.10], [0, Math.PI, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider([plinthMesh, bodyMesh, deskMesh, frontShroud, ledgeMesh], {
    name: 'col_podium_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (pylonMastMesh) {
    addAutoCollider(pylonMastMesh, {
      name: 'col_podium_pylon',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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