// Asset: smart_desk_mat | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Blueprint: G2 beveled ergonomic desk mat + rear aluminum dock rail + hinged Qi charger stand + modular organizer tray
export const meta = {
  id: 'smart_desk_mat',
  name: 'Smart Ergonomic Desk Mat',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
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
  affordances: ['workstation_accessory', 'openable_stand', 'wireless_charging', 'customizable_colorway'],
  sceneTags: ['desk_mat', 'office', 'workstation', 'tech', 'charger', 'organizer'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Primary keyboard placement zone on the center-left writing surface',
    slot_2: 'Mouse tracking zone on the center-right surface',
    top_stack: 'Magnetic wireless charging pad face on the hinged phone stand',
    cup_slot: 'Front-right coaster and beverage zone',
    interior_socket: 'Recessed dock cavity beneath the hinged wireless charging pad'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_felt',
      options: ['studio_felt', 'obsidian_rgb', 'saddle_leather']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    matWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.90,
      min: 0.70,
      max: 1.10,
      step: 0.05
    },
    hasOrganizerTray: {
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
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Felt Desk Mat',
      values: { colorway: 'studio_felt', accentColor: '', matWidth: 0.90, hasOrganizerTray: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Minimal Mat',
      values: { colorway: 'obsidian_rgb', accentColor: '', matWidth: 0.70, hasOrganizerTray: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Executive Leather Suite',
      values: { colorway: 'saddle_leather', accentColor: '', matWidth: 1.10, hasOrganizerTray: true, openAmount: 0.8, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Obsidian RGB Night Mode',
      values: { colorway: 'obsidian_rgb', accentColor: '#00E5FF', matWidth: 0.95, hasOrganizerTray: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Saddle Pad',
      values: { colorway: 'saddle_leather', accentColor: '#FF9E2C', matWidth: 1.00, hasOrganizerTray: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'mechanical_desk_keyboard',
    'ergonomic_wireless_mouse',
    'minimalist_monitor_riser',
    'articulated_led_desk_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_felt', 'obsidian_rgb', 'saddle_leather'], 'studio_felt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const matWidth = clamp(options.matWidth, 0.70, 1.10, 0.90);
  const hasOrganizerTray = options.hasOrganizerTray !== undefined ? Boolean(options.hasOrganizerTray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, matWidth, hasOrganizerTray, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    studio_felt:    { surface: '#5A616B', rubber: '#262A30', dock: '#B8C4D0', accentMetal: '#D4A24C', leather: '#7A5033', cable: '#3A414A', glow: '#00E5FF' },
    obsidian_rgb:   { surface: '#2B3038', rubber: '#1C2026', dock: '#48505C', accentMetal: '#B8C4D0', leather: '#343A44', cable: '#22262E', glow: '#00E5FF' },
    saddle_leather: { surface: '#7E4E2E', rubber: '#2E2622', dock: '#524840', accentMetal: '#D4A24C', leather: '#5A361E', cable: '#3E352E', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_felt;
  const glowHex = resolveHex(accentColor, pal.glow);

  const matW = matWidth * S;
  const matD = 0.42 * S;
  const baseRubberH = 0.008 * S;
  const padH = 0.014 * S;
  const matTopY = baseRubberH + padH - 0.002 * S;
  const railW = matW * 0.84;
  const railH = 0.022 * S;
  const railD = 0.068 * S;
  const railZ = -matD * 0.5 + railD * 0.5 + 0.014 * S;
  const railTopY = matTopY + railH - 0.004 * S;
  const bayW = 0.125 * S;
  const bayD = 0.165 * S;
  const bayH = 0.014 * S;
  const bayX = -matW * 0.34;
  const bayZ = -0.008 * S;
  const trayW = Math.min(0.24 * S, matW * 0.28);

  const L = strictLayout({
    S, matW, matD, baseRubberH, padH, matTopY,
    railW, railH, railD, railZ, railTopY,
    bayW, bayD, bayH, bayX, bayZ, trayW,
    smoothness: roleProfile.smoothness || 2.55
  });

  const surfaceMicro = colorway === 'studio_felt' ? 'cloth_fold' : 'leather';
  const matRubber = makeMat('mat_deskmat_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matSurface = makeMat('mat_deskmat_surface', 'primary_surface', {
    color: pal.surface, roughness: 0.78, metalness: 0.02, microKind: surfaceMicro
  });
  const matLeather = makeMat('mat_deskmat_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
  });
  const matDock = makeMat('mat_deskmat_dock', 'metal_hardware', {
    color: pal.dock, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matBrass = makeMat('mat_deskmat_brass', 'metal_hardware', {
    color: pal.accentMetal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matCable = makeMat('mat_deskmat_cable', 'secondary_trim', {
    color: pal.cable, roughness: 0.72, metalness: 0.05, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_deskmat_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_felt;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_deskmat_surface) matByName.mat_deskmat_surface.color.set(p.surface);
    if (matByName.mat_deskmat_rubber) matByName.mat_deskmat_rubber.color.set(p.rubber);
    if (matByName.mat_deskmat_dock) matByName.mat_deskmat_dock.color.set(p.dock);
    if (matByName.mat_deskmat_brass) matByName.mat_deskmat_brass.color.set(p.accentMetal);
    if (matByName.mat_deskmat_leather) matByName.mat_deskmat_leather.color.set(p.leather);
    if (matByName.mat_deskmat_cable) matByName.mat_deskmat_cable.color.set(p.cable);
    if (matByName.mat_deskmat_glow) {
      matByName.mat_deskmat_glow.color.set(gHex);
      setDayEmissive(matByName.mat_deskmat_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_deskmat_glow, gHex, 1.40);
    }
  });

  // 1. Primary Layered Mat Base (Anti-slip rubber + stepped felt/leather top + perimeter RGB lightguide)
  const rubberGeo = makeRoundedBox(L.matW, L.baseRubberH, L.matD, 0.014 * S, 2, 2.5);
  const rubberMesh = markNamedPart(makeMesh('mat_rubber_base', rubberGeo, matRubber));
  rubberMesh.position.set(0, L.baseRubberH * 0.5, 0);
  animGroup.add(rubberMesh);
  rubberGeo.dispose();

  const surfaceGeo = makeRoundedBox(L.matW - 0.016 * S, L.padH, L.matD - 0.016 * S, 0.014 * S, 2, L.smoothness);
  const surfaceMesh = markNamedPart(makeMesh('mat_main_surface', surfaceGeo, matSurface));
  surfaceMesh.position.set(0, L.baseRubberH + L.padH * 0.5 - 0.002 * S, 0);
  animGroup.add(surfaceMesh);
  surfaceGeo.dispose();

  const pipeHalfW = L.matW * 0.5 - 0.005 * S;
  const pipeHalfD = L.matD * 0.5 - 0.005 * S;
  const pipeCorner = 0.018 * S;
  const pipeY = L.baseRubberH + 0.0015 * S;
  const pipePts = [
    [-pipeHalfW + pipeCorner, pipeY,  pipeHalfD],
    [ pipeHalfW - pipeCorner, pipeY,  pipeHalfD],
    [ pipeHalfW,              pipeY,  pipeHalfD - pipeCorner],
    [ pipeHalfW,              pipeY, -pipeHalfD + pipeCorner],
    [ pipeHalfW - pipeCorner, pipeY, -pipeHalfD],
    [-pipeHalfW + pipeCorner, pipeY, -pipeHalfD],
    [-pipeHalfW,              pipeY, -pipeHalfD + pipeCorner],
    [-pipeHalfW,              pipeY,  pipeHalfD - pipeCorner]
  ];
  const pipeGeo = makeTaperedTube(pipePts, 0.0036 * S, 48, 8, { closed: true, profile: 'round' });
  const pipeMesh = markNamedPart(makeMesh('mat_rgb_edge_pipe', pipeGeo, matGlow, false));
  animGroup.add(pipeMesh);
  pipeGeo.dispose();

  // Subtle architectural ruler & mouse-zone surface decal
  const matGridDecal = makeCanvasDecal('mat_deskmat_grid_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(235, 240, 248, 0.24)';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    for (let x = 36; x < w - 36; x += 28) {
      const tall = ((x - 36) / 28) % 5 === 0 ? 18 : 10;
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 16);
      ctx2d.lineTo(x, h - 16 - tall);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = 'rgba(235, 240, 248, 0.16)';
    ctx2d.setLineDash([8, 8]);
    ctx2d.strokeRect(w * 0.64, 34, w * 0.30, h - 68);
    ctx2d.setLineDash([]);
    ctx2d.fillStyle = 'rgba(235, 240, 248, 0.38)';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('WORKSTATION // SERIES 01', w - 26, 40, w * 0.45);
  }, { width: 512, height: 256, roughness: 0.76, metalness: 0.02 });
  mountSurfaceDecal('mat_surface_grid_decal', surfaceMesh, matGridDecal, [L.matW * 0.62, L.matD * 0.64], {
    face: '+y',
    offsetUV: [L.matW * 0.09, -0.025 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Rear Aluminum Magnetic Dock Rail + Back-View Vents + USB-C Controller Pod
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, L.railD, 0.008 * S, 2, 2.5));
  const railMesh = markNamedPart(makeMesh('dock_rail_body', railGeo, matDock));
  railMesh.position.set(0.025 * S, L.matTopY + L.railH * 0.5 - 0.004 * S, L.railZ);
  animGroup.add(railMesh);
  railGeo.dispose();

  const railInlayGeo = makeRoundedBox(L.railW - 0.036 * S, 0.005 * S, L.railD - 0.022 * S, 0.003 * S, 1, 2.5);
  const railInlay = makeMesh('dock_rail_inlay', railInlayGeo, matLeather);
  railInlay.position.set(0.025 * S, L.railTopY + 0.0015 * S, L.railZ);
  animGroup.add(railInlay);
  railInlayGeo.dispose();

  const ventGeo = makeRoundedBox(0.075 * S, 0.009 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  for (const [vIdx, vx] of [-0.14 * S, 0.02 * S, 0.18 * S].entries()) {
    const vent = makeMesh(`dock_rear_vent_${vIdx + 1}`, ventGeo, matRubber);
    vent.position.set(vx, L.matTopY + L.railH * 0.42, L.railZ - L.railD * 0.5 - 0.001 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  const podX = -L.matW * 0.5 + 0.056 * S;
  const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.026 * S, 0.064 * S, 0.008 * S, 2, 2.5));
  const podMesh = markNamedPart(makeMesh('controller_pod', podGeo, matDock));
  podMesh.position.set(podX, L.matTopY + 0.010 * S, L.railZ);
  animGroup.add(podMesh);
  podGeo.dispose();

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.008 * S, 0.016 * S, 0.003 * S, 1, 2.4));
  const btnMode = makeMesh('controller_btn_mode', btnGeo, matBrass);
  btnMode.position.set(podX - 0.013 * S, L.matTopY + 0.024 * S, L.railZ + 0.008 * S);
  const btnBright = makeMesh('controller_btn_bright', btnGeo, matBrass);
  btnBright.position.set(podX + 0.013 * S, L.matTopY + 0.024 * S, L.railZ + 0.008 * S);
  animGroup.add(btnMode, btnBright);
  btnGeo.dispose();

  const ledGeo = makeRoundedBox(0.026 * S, 0.004 * S, 0.006 * S, 0.0015 * S, 1, 2.4);
  const ctrlLed = makeMesh('controller_led', ledGeo, matGlow, false);
  ctrlLed.position.set(podX, L.matTopY + 0.024 * S, L.railZ - 0.014 * S);
  animGroup.add(ctrlLed);
  ledGeo.dispose();

  const rCollar = 0.009 * S;
  const collarGeo = makeLatheProfile([
    [0, 0], [rCollar, 0], [rCollar * 0.92, 0.012 * S], [rCollar * 0.68, 0.024 * S], [0, 0.024 * S]
  ], 10);
  const collarMesh = makeMesh('usb_c_collar', collarGeo, matBrass);
  collarMesh.rotation.x = -Math.PI * 0.5;
  collarMesh.position.set(podX, L.matTopY + 0.008 * S, L.railZ - 0.026 * S);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const rCable = 0.0045 * S;
  const cablePts = [
    [podX, L.matTopY + 0.008 * S, L.railZ - 0.044 * S],
    [podX - 0.010 * S, 0.010 * S, L.railZ - 0.088 * S],
    [podX + 0.028 * S, rCable + 0.001 * S, L.railZ - 0.145 * S],
    [podX + 0.095 * S, rCable + 0.001 * S, L.railZ - 0.175 * S]
  ];
  const cableGeo = makeTaperedTube(cablePts, rCable, 18, 8, { profile: 'round', capEnds: true });
  const cableMesh = markNamedPart(makeMesh('usb_c_cable', cableGeo, matCable));
  animGroup.add(cableMesh);
  cableGeo.dispose();

  // 3. Recessed Wireless Charger Bay + Articulated Flip-Up Phone Stand (lid_pivot)
  const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.014 * S, L.bayH * 0.65, 0.004 * S, { upAxis: '+y' });
  const bayMesh = markNamedPart(makeMesh('charger_bay_base', bayGeo, matDock));
  bayMesh.position.set(L.bayX, L.matTopY + L.bayH * 0.5 - 0.003 * S, L.bayZ);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const bayLedGeo = makeRoundedBox(0.032 * S, 0.004 * S, 0.006 * S, 0.0015 * S, 1, 2.4);
  const bayLed = makeMesh('charger_bay_led', bayLedGeo, matGlow, false);
  bayLed.position.set(L.bayX, L.matTopY + 0.004 * S, L.bayZ + L.bayD * 0.5 - 0.018 * S);
  animGroup.add(bayLed);
  bayLedGeo.dispose();

  const lidHingeY = L.matTopY + L.bayH - 0.003 * S;
  const lidHingeZ = L.bayZ - L.bayD * 0.5 + 0.010 * S;
  const rHinge = 0.0065 * S;
  const hingeGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.022 * S, 10);
  for (const [hIdx, hx] of [-L.bayW * 0.30, L.bayW * 0.30].entries()) {
    const hMesh = makeMesh(`charger_hinge_${hIdx === 0 ? 'l' : 'r'}`, hingeGeo, matBrass);
    hMesh.rotation.z = Math.PI * 0.5;
    hMesh.position.set(L.bayX + hx, lidHingeY, lidHingeZ);
    animGroup.add(hMesh);
  }
  hingeGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.bayX, lidHingeY, lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-72, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const padW = L.bayW - 0.014 * S;
  const padD = L.bayD - 0.014 * S;
  const padThick = 0.012 * S;
  const padBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(padW, padThick, padD, 0.005 * S, 2, 2.5));
  const padBodyMesh = markNamedPart(makeMesh('charger_pad_body', padBodyGeo, matDock));
  padBodyMesh.position.set(0, padThick * 0.5, padD * 0.5 - 0.004 * S);
  lidOffset.add(padBodyMesh);
  padBodyGeo.dispose();

  const coilRingGeo = new THREE.TorusGeometry(0.032 * S, 0.003 * S, 8, 22);
  const coilRing = makeMesh('charger_coil_ring', coilRingGeo, matBrass);
  coilRing.rotation.x = Math.PI * 0.5;
  coilRing.position.set(0, padThick + 0.0012 * S, padD * 0.44);
  lidOffset.add(coilRing);
  coilRingGeo.dispose();

  const coilBarGeo = makeRoundedBox(0.006 * S, 0.003 * S, 0.018 * S, 0.0015 * S, 1, 2.4);
  const coilBar = makeMesh('charger_coil_bar', coilBarGeo, matBrass);
  coilBar.position.set(0, padThick + 0.0012 * S, padD * 0.44 + 0.044 * S);
  lidOffset.add(coilBar);
  coilBarGeo.dispose();

  const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(padW * 0.58, 0.011 * S, 0.012 * S, 0.003 * S, 1, 2.5));
  const lipMesh = makeMesh('charger_lip_ledge', lipGeo, matBrass);
  lipMesh.position.set(0, padThick + 0.003 * S, padD - 0.014 * S);
  lidOffset.add(lipMesh);
  lipGeo.dispose();

  const matQiDecal = makeCanvasDecal('mat_qi_charger_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5;
    ctx2d.fillStyle = '#242932';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.65)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.30, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.beginPath();
    ctx2d.moveTo(cx + 8, cy - 34);
    ctx2d.lineTo(cx - 16, cy + 4);
    ctx2d.lineTo(cx - 2, cy + 4);
    ctx2d.lineTo(cx - 10, cy + 34);
    ctx2d.lineTo(cx + 18, cy - 4);
    ctx2d.lineTo(cx + 2, cy - 4);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.18 });
  mountSurfaceDecal('charger_pad_decal', padBodyMesh, matQiDecal, [0.056 * S, 0.056 * S], {
    face: '+y',
    shape: 'circle',
    offsetUV: [0, 0.006 * S],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 4. Corner Stitched Leather Brand Tag + Domed Brass Rivets
  const tagGeo = makeBeveledExtrude(
    [[-0.036 * S, -0.014 * S], [0.036 * S, -0.014 * S], [0.036 * S, 0.014 * S], [-0.036 * S, 0.014 * S]],
    0.005 * S, 0.0018 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }
  );
  const tagMesh = markNamedPart(makeMesh('brand_tag_plate', tagGeo, matLeather));
  tagMesh.position.set(-L.matW * 0.38, L.matTopY + 0.001 * S, L.matD * 0.38);
  animGroup.add(tagMesh);
  tagGeo.dispose();

  const rRivet = 0.0038 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const [rIdx, rx] of [-0.025 * S, 0.025 * S].entries()) {
    const rv = makeMesh(`brand_tag_rivet_${rIdx + 1}`, rivetGeo, matBrass);
    rv.position.set(-L.matW * 0.38 + rx, L.matTopY + 0.0055 * S, L.matD * 0.38);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // 5. Optional Modular Organizer Suite (Structure Knob: Pen Tray + Stylus + Coaster + Cable Clips)
  if (hasOrganizerTray) {
    const trayX = L.matW * 0.24;
    const trayGeo = makeRecessedPanel(L.trayW, 0.020 * S, 0.050 * S, 0.008 * S, 0.013 * S, 0.003 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('pen_tray_body', trayGeo, matDock));
    trayMesh.position.set(trayX, L.railTopY + 0.007 * S, L.railZ + 0.003 * S);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const penLen = L.trayW * 0.78;
    const rPen = 0.0058 * S;
    const penGeo = makeLatheProfile([
      [0, 0], [rPen * 0.18, 0.016 * S], [rPen, 0.032 * S], [rPen, penLen - 0.012 * S], [rPen * 0.85, penLen], [0, penLen]
    ], 10);
    const penMesh = markNamedPart(makeMesh('stylus_body', penGeo, matRubber));
    penMesh.rotation.z = -Math.PI * 0.5;
    penMesh.rotation.y = (rand() - 0.5) * 0.05;
    penMesh.position.set(trayX - penLen * 0.5, L.railTopY + 0.009 * S, L.railZ + 0.003 * S);
    animGroup.add(penMesh);
    penGeo.dispose();

    const penClipGeo = makeRoundedBox(0.032 * S, 0.004 * S, 0.004 * S, 0.0012 * S, 1, 2.4);
    const penClip = makeMesh('stylus_clip', penClipGeo, matBrass);
    penClip.position.set(trayX + penLen * 0.28, L.railTopY + 0.0155 * S, L.railZ + 0.003 * S);
    animGroup.add(penClip);
    penClipGeo.dispose();

    const rCoaster = 0.052 * S;
    const coasterGeo = makeLatheProfile([
      [0, 0], [rCoaster, 0], [rCoaster, 0.008 * S], [rCoaster * 0.92, 0.010 * S], [0, 0.010 * S]
    ], 20);
    const coasterBase = markNamedPart(makeMesh('coaster_base', coasterGeo, matDock));
    coasterBase.position.set(L.matW * 0.36, L.matTopY - 0.002 * S, L.matD * 0.24);
    animGroup.add(coasterBase);
    coasterGeo.dispose();

    const inlayGeo = makeLatheProfile([
      [0, 0], [rCoaster * 0.84, 0], [rCoaster * 0.84, 0.004 * S], [0, 0.004 * S]
    ], 18);
    const coasterInlay = makeMesh('coaster_inlay', inlayGeo, matLeather);
    coasterInlay.position.set(L.matW * 0.36, L.matTopY + 0.0065 * S, L.matD * 0.24);
    animGroup.add(coasterInlay);
    inlayGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.016 * S, 0.024 * S, 0.006 * S, 2, 2.5));
    for (const [cIdx, cx] of [-0.14 * S, -0.06 * S, 0.02 * S].entries()) {
      const clip = makeMesh(`cable_clip_${cIdx + 1}`, clipGeo, matBrass);
      clip.position.set(cx, L.railTopY + 0.005 * S, L.railZ);
      animGroup.add(clip);
    }
    clipGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('slot_1', animGroup, [-0.02 * S, L.matTopY, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.matW * 0.22, L.matTopY, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, padThick + 0.004 * S, padD * 0.46], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('cup_slot', animGroup, [L.matW * 0.36, L.matTopY + (hasOrganizerTray ? 0.010 * S : 0), L.matD * 0.24], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [L.bayX, L.matTopY + 0.005 * S, L.bayZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_desk_mat_main',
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