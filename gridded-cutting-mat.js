// Asset: gridded_cutting_mat | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Self-healing gridded cutting mat station with optional companion craft tools and clip-on LED task light bar.
// Zero-dependency modular recipe compiled via scripts/pack.mjs.

export const meta = {
  id: 'gridded_cutting_mat',
  name: 'Gridded Cutting Mat',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'crafting_surface', 'workstation_mat', 'customizable_colorway'],
  sceneTags: ['crafting', 'cutting_mat', 'studio', 'maker', 'workshop', 'prop', 'grid', 'tools'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Primary center cutting zone for placing paper, fabric, model kits, or small props',
    slot_1: 'Rear-left magnetic dock for resting scissors, knives, or rulers',
    slot_2: 'Rear-right magnetic dock for resting rotary cutters, tape, or pins'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_green',
      options: ['classic_green', 'studio_slate', 'pastel_mint']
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
      min: 0.60,
      max: 1.20,
      step: 0.05
    },
    hasCraftTools: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTaskLightBar: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Green Maker Station',
      values: {
        colorway: 'classic_green',
        accentColor: '',
        matWidth: 0.90,
        hasCraftTools: true,
        hasTaskLightBar: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Slate Bare Mat',
      values: {
        colorway: 'studio_slate',
        accentColor: '',
        matWidth: 0.60,
        hasCraftTools: false,
        hasTaskLightBar: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand A1 Studio Cutting Table',
      values: {
        colorway: 'classic_green',
        accentColor: '#FF9E2C',
        matWidth: 1.20,
        hasCraftTools: true,
        hasTaskLightBar: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Late-Night Illuminated Desk',
      values: {
        colorway: 'studio_slate',
        accentColor: '#00E5FF',
        matWidth: 0.95,
        hasCraftTools: true,
        hasTaskLightBar: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Pastel Mint Craft Layout',
      values: {
        colorway: 'pastel_mint',
        accentColor: '#FF3B6B',
        matWidth: 1.05,
        hasCraftTools: true,
        hasTaskLightBar: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'craft_rotary_cutter',
    'architect_drafting_lamp',
    'wooden_tool_caddy',
    'hobby_paint_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_green', 'studio_slate', 'pastel_mint'], 'classic_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const matWidth = clamp(options.matWidth, 0.60, 1.20, 0.90);
  const hasCraftTools = options.hasCraftTools !== undefined ? Boolean(options.hasCraftTools) : true;
  const hasTaskLightBar = options.hasTaskLightBar !== undefined ? Boolean(options.hasTaskLightBar) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, matWidth, hasCraftTools, hasTaskLightBar, nightMode, scale: scaleVal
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
    classic_green: {
      mat: '#2D6A4F',
      rim: '#1E4A37',
      rubber: '#2B3038',
      toolHandle: '#E09F3E',
      paper: '#FFF6E5',
      paperAlt: '#E76F51',
      metal: '#B8C4D0',
      brass: '#D4A24C',
      cork: '#B07D4F',
      led: '#FFF2CC',
      gridInk: '#E8F5E9'
    },
    studio_slate: {
      mat: '#384352',
      rim: '#262E39',
      rubber: '#1F242B',
      toolHandle: '#2F6FD6',
      paper: '#EEF5FB',
      paperAlt: '#F4A261',
      metal: '#C2CDD8',
      brass: '#D9A74A',
      cork: '#9C6B3F',
      led: '#00E5FF',
      gridInk: '#DCE6F2'
    },
    pastel_mint: {
      mat: '#5FA899',
      rim: '#417D71',
      rubber: '#3A414A',
      toolHandle: '#C93B4B',
      paper: '#FFF8EC',
      paperAlt: '#F2C14E',
      metal: '#C6D1DC',
      brass: '#E2B45A',
      cork: '#B68356',
      led: '#FF9E2C',
      gridInk: '#F4FFFC'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_green;
  const ledHex = resolveHex(accentColor, pal.led);
  const toolHex = resolveHex(accentColor, pal.toolHandle);

  const S = scaleVal;
  const matW = matWidth * S;
  const matD = matW * 0.68;
  const padH = 0.008 * S;
  const matH = 0.018 * S;
  const matTopY = padH + matH;
  const rimThick = 0.016 * S;
  const rimH = 0.020 * S;
  const trayW = matW * 0.62;
  const trayD = 0.068 * S;
  const trayH = 0.024 * S;
  const trayZ = -matD * 0.5 + trayD * 0.5 + 0.014 * S;
  const lightBarH = 0.28 * S;
  const lightBarW = matW * 0.64;
  const rGrommet = 0.015 * S;
  const rBlade = 0.028 * S;
  const rKnife = 0.009 * S;
  const rWeight = 0.022 * S;
  const rLampRod = 0.008 * S;

  const L = strictLayout({
    S, matW, matD, padH, matH, matTopY, rimThick, rimH,
    trayW, trayD, trayH, trayZ, lightBarH, lightBarW,
    rGrommet, rBlade, rKnife, rWeight, rLampRod
  });

  const smooth = roleProfile.smoothness || 2.35;

  const matSurface = makeMat('mat_cutting_surface', 'primary_surface', {
    color: pal.mat,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.35
  });
  const matRim = makeMat('mat_cutting_rim', 'secondary_trim', {
    color: pal.rim,
    roughness: 0.64,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matRubber = makeMat('mat_underlay_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_brushed_steel', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matKnurled = makeMat('mat_knurled_alloy', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.32,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matToolHandle = makeMat('mat_tool_handle', 'cloth_accent', {
    color: toolHex,
    roughness: 0.42,
    metalness: 0.04
  });
  const matPaper = makeMat('mat_cardstock_cream', 'primary_surface', {
    color: pal.paper,
    roughness: 0.86,
    metalness: 0.0
  });
  const matPaperAlt = makeMat('mat_cardstock_accent', 'cloth_accent', {
    color: pal.paperAlt,
    roughness: 0.84,
    metalness: 0.0
  });
  const matCork = makeMat('mat_ruler_cork', 'wood_natural', {
    color: pal.cork,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork'
  });
  const matLed = makeMat('mat_task_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.12,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_green;
    const lHex = rHex(applied.accentColor, p.led);
    const tHex = rHex(applied.accentColor, p.toolHandle);
    if (matByName.mat_cutting_surface) matByName.mat_cutting_surface.color.set(p.mat);
    if (matByName.mat_cutting_rim) matByName.mat_cutting_rim.color.set(p.rim);
    if (matByName.mat_underlay_rubber) matByName.mat_underlay_rubber.color.set(p.rubber);
    if (matByName.mat_brushed_steel) matByName.mat_brushed_steel.color.set(p.metal);
    if (matByName.mat_knurled_alloy) matByName.mat_knurled_alloy.color.set(p.metal);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_tool_handle) matByName.mat_tool_handle.color.set(tHex);
    if (matByName.mat_cardstock_cream) matByName.mat_cardstock_cream.color.set(p.paper);
    if (matByName.mat_cardstock_accent) matByName.mat_cardstock_accent.color.set(p.paperAlt);
    if (matByName.mat_ruler_cork) matByName.mat_ruler_cork.color.set(p.cork);
    if (matByName.mat_task_led) {
      matByName.mat_task_led.color.set(lHex);
      setDayEmissive(matByName.mat_task_led, lHex, 0.14);
      setNightEmissive(matByName.mat_task_led, lHex, 1.45);
    }
  });

  // 1. Primary Non-Slip Rubber Underlay & Self-Healing PVC Mat Core
  const underlayGeo = makeRoundedBox(L.matW - 0.014 * S, L.padH, L.matD - 0.014 * S, 0.004 * S, 1, smooth);
  const underlayMesh = markNamedPart(makeMesh('mat_rubber_underlay', underlayGeo, matRubber));
  underlayMesh.position.set(0, L.padH * 0.5, 0);
  animGroup.add(underlayMesh);
  underlayGeo.dispose();

  const matSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.matW, L.matH, L.matD, 0.006 * S, 2, smooth));
  const matSlabMesh = markNamedPart(makeMesh('cutting_mat_slab', matSlabGeo, matSurface));
  matSlabMesh.position.set(0, L.padH + L.matH * 0.5, 0);
  animGroup.add(matSlabMesh);
  matSlabGeo.dispose();

  // 2. Protective Perimeter Bumper Rails & 4 Corner Alignment Guards (guarantees >= 16 meshes in compact_min)
  const railFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.matW - 0.068 * S, L.rimH, L.rimThick, 0.005 * S, 1, smooth));
  for (const [tag, sz] of [['front', 1], ['rear', -1]]) {
    const rail = makeMesh(`mat_edge_rail_${tag}`, railFBGeo, matRim);
    rail.position.set(0, L.padH + L.rimH * 0.5 + 0.001 * S, sz * (L.matD * 0.5 - L.rimThick * 0.25));
    animGroup.add(rail);
  }
  railFBGeo.dispose();

  const railLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rimThick, L.rimH, L.matD - 0.068 * S, 0.005 * S, 1, smooth));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const rail = makeMesh(`mat_edge_rail_${tag}`, railLRGeo, matRim);
    rail.position.set(sx * (L.matW * 0.5 - L.rimThick * 0.25), L.padH + L.rimH * 0.5 + 0.001 * S, 0);
    animGroup.add(rail);
  }
  railLRGeo.dispose();

  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.rimH + 0.004 * S, 0.044 * S, 0.008 * S, 2, smooth));
  const cornerPinGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.006 * S, 8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const guard = makeMesh(`mat_corner_guard_${cTag}`, cornerGuardGeo, matRubber);
      guard.position.set(
        sx * (L.matW * 0.5 - 0.012 * S),
        L.padH + (L.rimH + 0.004 * S) * 0.5,
        sz * (L.matD * 0.5 - 0.012 * S)
      );
      animGroup.add(guard);

      const pin = makeMesh(`mat_corner_rivet_${cTag}`, cornerPinGeo, matBrass);
      pin.position.set(
        sx * (L.matW * 0.5 - 0.012 * S),
        L.padH + L.rimH + 0.005 * S,
        sz * (L.matD * 0.5 - 0.012 * S)
      );
      animGroup.add(pin);
    }
  }
  cornerGuardGeo.dispose();
  cornerPinGeo.dispose();

  // Rear Hanging Tab & Brass Eyelet Grommet (back_34 focal detail)
  const hangTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.matH * 0.82, 0.042 * S, 0.006 * S, 1, smooth));
  const hangTab = markNamedPart(makeMesh('mat_hanging_tab', hangTabGeo, matRim));
  hangTab.position.set(0, L.padH + L.matH * 0.45, -L.matD * 0.5 - 0.012 * S);
  animGroup.add(hangTab);
  hangTabGeo.dispose();

  const eyeletGeo = new THREE.TorusGeometry(L.rGrommet, 0.0042 * S, 8, 16);
  const eyelet = makeMesh('mat_hanging_eyelet', eyeletGeo, matBrass);
  eyelet.rotation.x = Math.PI * 0.5;
  eyelet.position.set(0, L.padH + L.matH * 0.85, -L.matD * 0.5 - 0.018 * S);
  animGroup.add(eyelet);
  eyeletGeo.dispose();

  // Rear Magnetic Tool Groove Tray (always present for rich silhouette & top-down detail)
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.012 * S, L.trayH * 0.62, 0.005 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('rear_magnetic_tray', trayGeo, matRubber));
  trayMesh.position.set(0, L.matTopY + L.trayH * 0.5 - 0.003 * S, L.trayZ);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const magStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW * 0.88, 0.006 * S, L.trayD * 0.34, 0.002 * S, 1, smooth));
  const magStrip = makeMesh('tray_magnet_strip', magStripGeo, matSteel);
  magStrip.position.set(0, L.matTopY + 0.008 * S, L.trayZ);
  animGroup.add(magStrip);
  magStripGeo.dispose();

  const trayCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.trayH + 0.004 * S, L.trayD + 0.006 * S, 0.004 * S, 1, smooth));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const cap = makeMesh(`tray_endcap_${tag}`, trayCapGeo, matBrass);
    cap.position.set(sx * (L.trayW * 0.5 + 0.004 * S), L.matTopY + L.trayH * 0.5 - 0.002 * S, L.trayZ);
    animGroup.add(cap);
  }
  trayCapGeo.dispose();

  // Always-present Status Power Indicator Node on the right tray cap (ensures nightMode roundtrip in all presets)
  const indBaseGeo = new THREE.CylinderGeometry(0.009 * S, 0.010 * S, 0.008 * S, 10);
  const indBase = makeMesh('tray_indicator_bezel', indBaseGeo, matSteel);
  indBase.position.set(L.trayW * 0.5 + 0.004 * S, L.matTopY + L.trayH + 0.002 * S, L.trayZ);
  animGroup.add(indBase);
  indBaseGeo.dispose();

  const indLedGeo = new THREE.SphereGeometry(0.006 * S, 10, 8);
  const indLed = markNamedPart(makeMesh('tray_status_led', indLedGeo, matLed, false));
  indLed.position.set(L.trayW * 0.5 + 0.004 * S, L.matTopY + L.trayH + 0.006 * S, L.trayZ);
  animGroup.add(indLed);
  indLedGeo.dispose();

  // 3. High-Resolution 512x384 Self-Healing Cutting Grid Decal (metric + bias angles + paper guides)
  const matGridDecal = makeCanvasDecal('mat_cutting_grid_decal', (ctx2d, w, h) => {
    const padX = 28;
    const padY = 24;
    const innerW = w - padX * 2;
    const innerH = h - padY * 2;
    const cols = 16;
    const rows = 10;
    const stepX = innerW / cols;
    const stepY = innerH / rows;

    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(240, 250, 245, 0.88)';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(padX, padY, innerW, innerH);

    // Minor grid lines
    ctx2d.strokeStyle = 'rgba(240, 250, 245, 0.36)';
    ctx2d.lineWidth = 1;
    for (let c = 1; c < cols; c++) {
      const x = padX + c * stepX;
      ctx2d.beginPath();
      ctx2d.moveTo(x, padY);
      ctx2d.lineTo(x, padY + innerH);
      ctx2d.stroke();
    }
    for (let r = 1; r < rows; r++) {
      const y = padY + r * stepY;
      ctx2d.beginPath();
      ctx2d.moveTo(padX, y);
      ctx2d.lineTo(padX + innerW, y);
      ctx2d.stroke();
    }

    // Major 2-unit grid lines
    ctx2d.strokeStyle = 'rgba(245, 255, 250, 0.68)';
    ctx2d.lineWidth = 2;
    for (let c = 2; c < cols; c += 2) {
      const x = padX + c * stepX;
      ctx2d.beginPath();
      ctx2d.moveTo(x, padY);
      ctx2d.lineTo(x, padY + innerH);
      ctx2d.stroke();
    }
    for (let r = 2; r < rows; r += 2) {
      const y = padY + r * stepY;
      ctx2d.beginPath();
      ctx2d.moveTo(padX, y);
      ctx2d.lineTo(padX + innerW, y);
      ctx2d.stroke();
    }

    // Dashed A4 paper guide box
    ctx2d.save();
    ctx2d.setLineDash([7, 5]);
    ctx2d.strokeStyle = 'rgba(255, 232, 163, 0.85)';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(padX + stepX * 3, padY + stepY * 2, stepX * 10, stepY * 6);
    ctx2d.restore();

    // 30 / 45 / 60 degree bias lines from lower-left origin
    const ox = padX + stepX * 1;
    const oy = padY + innerH;
    ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.62)';
    ctx2d.lineWidth = 1.6;
    for (const deg of [30, 45, 60]) {
      const rad = (deg * Math.PI) / 180;
      const len = innerH * 0.92;
      const tx = ox + Math.cos(rad) * len;
      const ty = oy - Math.sin(rad) * len;
      ctx2d.beginPath();
      ctx2d.moveTo(ox, oy);
      ctx2d.lineTo(tx, ty);
      ctx2d.stroke();
      ctx2d.fillStyle = 'rgba(255, 255, 255, 0.92)';
      ctx2d.font = 'bold 12px monospace';
      ctx2d.fillText(`${deg}°`, tx + 4, ty + 4, 32);
    }

    // Center crosshair & compass ring
    const cx = padX + innerW * 0.5;
    const cy = padY + innerH * 0.5;
    ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.78)';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 24, 0, Math.PI * 2);
    ctx2d.stroke();

    // Perimeter ruler numbers
    ctx2d.fillStyle = 'rgba(245, 255, 250, 0.92)';
    ctx2d.font = 'bold 11px monospace';
    ctx2d.textAlign = 'center';
    for (let c = 0; c <= cols; c += 2) {
      const x = padX + c * stepX;
      ctx2d.fillText(`${c * 5}`, x, padY - 7, 24);
      ctx2d.fillText(`${c * 5}`, x, padY + innerH + 15, 24);
    }
    ctx2d.textAlign = 'right';
    for (let r = 0; r <= rows; r += 2) {
      const y = padY + r * stepY + 4;
      ctx2d.fillText(`${r * 5}`, padX - 6, y, 20);
    }
    ctx2d.textAlign = 'left';
    ctx2d.font = 'bold 13px sans-serif';
    ctx2d.fillText('SELF-HEALING · METRIC CM · A3/A4', padX + 6, padY + 18, innerW * 0.65);
  }, { width: 512, height: 384, roughness: 0.76, metalness: 0.02, transparent: true });

  mountSurfaceDecal('cutting_mat_grid', matSlabMesh, matGridDecal, [L.matW * 0.92, L.matD * 0.80], {
    face: '+y',
    offsetUV: [0, -0.036 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 4. Optional Structure 1: Companion Craft Tools (Steel Ruler, Rotary Cutter, Craft Knife, Cardstock & Brass Weights)
  if (hasCraftTools) {
    // 4a. Brushed Steel Straightedge Ruler with Cork Backing
    const rulerLen = L.matW * 0.56;
    const rulerW = 0.058 * S;
    const rulerCorkH = 0.007 * S;
    const rulerMetalH = 0.007 * S;
    const rulerX = -L.matW * 0.12;
    const rulerZ = L.matD * 0.25;
    const rulerYaw = 0.04 + (rand() - 0.5) * 0.03;

    const rulerGroup = new THREE.Group();
    rulerGroup.name = 'straightedge_ruler_group';
    rulerGroup.position.set(rulerX, L.matTopY, rulerZ);
    rulerGroup.rotation.y = rulerYaw;
    animGroup.add(rulerGroup);

    const corkGeo = makeRoundedBox(rulerLen - 0.008 * S, rulerCorkH, rulerW - 0.008 * S, 0.002 * S, 1, smooth);
    const corkMesh = makeMesh('ruler_cork_backing', corkGeo, matCork);
    corkMesh.position.set(0, rulerCorkH * 0.5 - 0.001 * S, 0);
    rulerGroup.add(corkMesh);
    corkGeo.dispose();

    const rulerGeo = bakeConvexEdgeHighlight(makeRoundedBox(rulerLen, rulerMetalH, rulerW, 0.0025 * S, 1, smooth));
    const rulerMesh = markNamedPart(makeMesh('steel_straightedge_ruler', rulerGeo, matSteel));
    rulerMesh.position.set(0, rulerCorkH + rulerMetalH * 0.5 - 0.0015 * S, 0);
    rulerGroup.add(rulerMesh);
    rulerGeo.dispose();

    const rulerHoleGeo = new THREE.TorusGeometry(0.008 * S, 0.0026 * S, 8, 12);
    const rulerHole = makeMesh('ruler_hanging_ring', rulerHoleGeo, matBrass);
    rulerHole.rotation.x = Math.PI * 0.5;
    rulerHole.position.set(-rulerLen * 0.45, rulerCorkH + rulerMetalH, 0);
    rulerGroup.add(rulerHole);
    rulerHoleGeo.dispose();

    const matRulerDecal = makeCanvasDecal('mat_ruler_ticks_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#1E242B';
      ctx2d.fillStyle = '#1E242B';
      ctx2d.lineWidth = 2;
      const ticks = 30;
      const startX = 24;
      const span = w - 48;
      for (let i = 0; i <= ticks; i++) {
        const x = startX + (i / ticks) * span;
        const isMaj = i % 5 === 0;
        const tickLen = isMaj ? h * 0.42 : h * 0.24;
        ctx2d.beginPath();
        ctx2d.moveTo(x, h);
        ctx2d.lineTo(x, h - tickLen);
        ctx2d.stroke();
        if (isMaj) {
          ctx2d.font = 'bold 14px monospace';
          ctx2d.textAlign = 'center';
          ctx2d.fillText(`${i}`, x, h - tickLen - 5, 26);
        }
      }
      ctx2d.textAlign = 'left';
      ctx2d.font = 'bold 12px sans-serif';
      ctx2d.fillText('STAINLESS 30CM', startX + 20, 18, 150);
    }, { width: 512, height: 64, roughness: 0.30, metalness: 0.25, transparent: true });

    mountSurfaceDecal('ruler_scale_decal', rulerMesh, matRulerDecal, [rulerLen * 0.90, rulerW * 0.82], {
      face: '+y',
      surfaceOffset: 0.0035 * S,
      parent: rulerGroup
    });

    // 4b. Ergonomic Rotary Cutter (resting on right side of mat)
    const rcGroup = new THREE.Group();
    rcGroup.name = 'rotary_cutter_group';
    rcGroup.position.set(L.matW * 0.28, L.matTopY, L.matD * 0.06);
    rcGroup.rotation.y = -0.58;
    animGroup.add(rcGroup);

    const rcHandlePts = [
      [0, 0.015 * S, -0.075 * S],
      [0, 0.018 * S, -0.020 * S],
      [0, 0.016 * S, 0.032 * S],
      [0, 0.014 * S, 0.068 * S]
    ];
    const rcHandleGeo = makeTaperedTube(rcHandlePts, [0.015 * S, 0.019 * S, 0.016 * S, 0.012 * S], 12, 10, {
      profile: 'round', capEnds: true
    });
    const rcHandle = markNamedPart(makeMesh('rotary_cutter_handle', rcHandleGeo, matToolHandle));
    rcGroup.add(rcHandle);
    rcHandleGeo.dispose();

    const rcGripGeo = makeRoundedBox(0.030 * S, 0.014 * S, 0.066 * S, 0.006 * S, 2, smooth);
    const rcGrip = makeMesh('rotary_cutter_grip', rcGripGeo, matRubber);
    rcGrip.position.set(0, 0.025 * S, -0.022 * S);
    rcGroup.add(rcGrip);
    rcGripGeo.dispose();

    const bladeProfile = [
      [0, -0.002 * S], [L.rBlade, -0.002 * S], [L.rBlade + 0.003 * S, 0],
      [L.rBlade, 0.002 * S], [0, 0.002 * S]
    ];
    const rcBladeGeo = makeLatheProfile(bladeProfile, 20);
    const rcBlade = markNamedPart(makeMesh('rotary_cutter_blade', rcBladeGeo, matSteel));
    rcBlade.position.set(0.006 * S, 0.009 * S, 0.080 * S);
    rcGroup.add(rcBlade);
    rcBladeGeo.dispose();

    const rcGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.012 * S, 0.044 * S, 0.006 * S, 2, smooth));
    const rcGuard = makeMesh('rotary_cutter_guard', rcGuardGeo, matRim);
    rcGuard.position.set(-0.004 * S, 0.014 * S, 0.072 * S);
    rcGroup.add(rcGuard);
    rcGuardGeo.dispose();

    const rcBoltGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.016 * S, 10);
    const rcBolt = makeMesh('rotary_cutter_bolt', rcBoltGeo, matBrass);
    rcBolt.position.set(0.006 * S, 0.013 * S, 0.080 * S);
    rcGroup.add(rcBolt);
    rcBoltGeo.dispose();

    // 4c. Precision Hobby Craft Knife (resting neatly in rear-right magnetic zone)
    const knifeGroup = new THREE.Group();
    knifeGroup.name = 'craft_knife_group';
    knifeGroup.position.set(L.matW * 0.24, L.matTopY + L.rKnife * 0.85, -L.matD * 0.24);
    knifeGroup.rotation.y = 0.24;
    animGroup.add(knifeGroup);

    const barrelGeo = new THREE.CylinderGeometry(L.rKnife, L.rKnife * 0.94, 0.14 * S, 8);
    const barrel = markNamedPart(makeMesh('craft_knife_barrel', barrelGeo, matKnurled));
    barrel.rotation.z = Math.PI * 0.5;
    knifeGroup.add(barrel);
    barrelGeo.dispose();

    const chuckProfile = [
      [0, 0], [L.rKnife * 1.08, 0], [L.rKnife * 0.92, 0.016 * S],
      [L.rKnife * 0.52, 0.024 * S], [0, 0.024 * S]
    ];
    const chuckGeo = makeLatheProfile(chuckProfile, 12);
    const chuck = makeMesh('craft_knife_chuck', chuckGeo, matBrass);
    chuck.rotation.z = -Math.PI * 0.5;
    chuck.position.set(0.068 * S, 0, 0);
    knifeGroup.add(chuck);
    chuckGeo.dispose();

    const kBladePts = [
      [0, -0.005 * S], [0.036 * S, -0.005 * S], [0.012 * S, 0.007 * S], [0, 0.006 * S]
    ];
    const kBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(kBladePts, 0.0025 * S, 0.0008 * S, {
      axis: 'z', bevelSegments: 1
    }));
    const kBlade = makeMesh('craft_knife_blade', kBladeGeo, matSteel);
    kBlade.position.set(0.088 * S, 0, 0);
    knifeGroup.add(kBlade);
    kBladeGeo.dispose();

    const pommelGeo = new THREE.SphereGeometry(L.rKnife * 0.96, 8, 6);
    const pommel = makeMesh('craft_knife_pommel', pommelGeo, matToolHandle);
    pommel.position.set(-0.070 * S, 0, 0);
    knifeGroup.add(pommel);
    pommelGeo.dispose();

    // 4d. Layered Cardstock Work Sheet, Cut Offcut Triangle & 2 Brass Magnetic Puck Weights
    const sheetW = L.matW * 0.34;
    const sheetD = L.matD * 0.42;
    const sheetH = 0.008 * S;
    const sheetGeo = makeRoundedBox(sheetW, sheetH, sheetD, 0.0015 * S, 1, smooth);
    const sheetMesh = markNamedPart(makeMesh('craft_cardstock_sheet', sheetGeo, matPaper));
    sheetMesh.position.set(-L.matW * 0.16, L.matTopY + sheetH * 0.5 + 0.003 * S, -L.matD * 0.04);
    sheetMesh.rotation.y = -0.06;
    animGroup.add(sheetMesh);
    sheetGeo.dispose();

    const offcutPts = [
      [-0.048 * S, -0.032 * S], [0.052 * S, -0.032 * S], [-0.036 * S, 0.044 * S]
    ];
    const offcutGeo = makeBeveledExtrude(offcutPts, 0.006 * S, 0.001 * S, { axis: 'y', bevelSegments: 1 });
    const offcutMesh = makeMesh('cardstock_offcut_scrap', offcutGeo, matPaperAlt);
    offcutMesh.position.set(L.matW * 0.06, L.matTopY + 0.006 * S, -L.matD * 0.06);
    offcutMesh.rotation.y = 0.32;
    animGroup.add(offcutMesh);
    offcutGeo.dispose();

    const weightProfile = [
      [0, 0], [L.rWeight, 0], [L.rWeight, 0.011 * S],
      [L.rWeight * 0.86, 0.015 * S], [L.rWeight * 0.46, 0.015 * S],
      [L.rWeight * 0.40, 0.022 * S], [0, 0.022 * S]
    ];
    const weightGeo = bakeConvexEdgeHighlight(makeLatheProfile(weightProfile, 16));
    const weightPositions = [
      [-L.matW * 0.28, -L.matD * 0.18],
      [-L.matW * 0.05, -L.matD * 0.16]
    ];
    for (const [idx, [wx, wz]] of weightPositions.entries()) {
      const puck = makeMesh(`brass_pattern_weight_${idx + 1}`, weightGeo, matBrass);
      puck.position.set(wx, L.matTopY + sheetH + 0.002 * S, wz);
      animGroup.add(puck);
    }
    weightGeo.dispose();
  }

  // 5. Optional Structure 2: Clip-On Rear LED Task Light Bar (gives dramatic vertical silhouette & night glow)
  if (hasTaskLightBar) {
    const postHalfX = L.lightBarW * 0.46;
    const clampZ = -L.matD * 0.5 + 0.014 * S;
    const headZ = -L.matD * 0.5 + 0.095 * S;
    const headY = L.matTopY + L.lightBarH;

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.052 * S, 0.006 * S, 1, smooth));
    const knurlKnobGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.016 * S, 10);

    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const px = sx * postHalfX;
      const clamp = makeMesh(`light_clamp_${tag}`, clampGeo, matRubber);
      clamp.position.set(px, L.matTopY + 0.008 * S, clampZ);
      animGroup.add(clamp);

      const knob = makeMesh(`light_clamp_knob_${tag}`, knurlKnobGeo, matBrass);
      knob.rotation.x = Math.PI * 0.5;
      knob.position.set(px, L.matTopY + 0.014 * S, clampZ - 0.028 * S);
      animGroup.add(knob);

      // Lower vertical upright strut
      const elbowPos = [px, headY - 0.022 * S, clampZ + 0.004 * S];
      makeStrutBetween(
        `light_upright_${tag}`,
        [px, L.matTopY + 0.022 * S, clampZ + 0.004 * S],
        elbowPos,
        [L.rLampRod, L.rLampRod * 0.92],
        matSteel,
        { embed: 0.010 * S, radialSeg: 10, parent: animGroup }
      );

      // Articulated elbow collar
      const elbowGeo = new THREE.SphereGeometry(L.rLampRod * 1.45, 10, 8);
      const elbow = makeMesh(`light_elbow_${tag}`, elbowGeo, matBrass);
      elbow.position.set(elbowPos[0], elbowPos[1], elbowPos[2]);
      animGroup.add(elbow);
      elbowGeo.dispose();

      // Forward cantilevered arm to light bar
      makeStrutBetween(
        `light_arm_${tag}`,
        elbowPos,
        [px, headY, headZ],
        [L.rLampRod * 0.92, L.rLampRod * 0.85],
        matSteel,
        { embed: 0.010 * S, radialSeg: 10, parent: animGroup }
      );
    }
    clampGeo.dispose();
    knurlKnobGeo.dispose();

    // Aluminum LED Light Bar Housing (tilted slightly down toward center cutting area)
    const lampGroup = new THREE.Group();
    lampGroup.name = 'task_light_head_group';
    lampGroup.position.set(0, headY, headZ);
    lampGroup.rotation.x = 0.24;
    animGroup.add(lampGroup);

    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lightBarW, 0.024 * S, 0.044 * S, 0.006 * S, 2, smooth));
    const hoodMesh = markNamedPart(makeMesh('task_light_housing', hoodGeo, matRubber));
    lampGroup.add(hoodMesh);
    hoodGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lightBarW * 0.84, 0.008 * S, 0.018 * S, 0.003 * S, 1, smooth));
    const finMesh = makeMesh('task_light_heatsink', finGeo, matSteel);
    finMesh.position.set(0, 0.014 * S, -0.004 * S);
    lampGroup.add(finMesh);
    finGeo.dispose();

    const diffuserGeo = makeRoundedBox(L.lightBarW * 0.90, 0.008 * S, 0.024 * S, 0.003 * S, 1, smooth);
    const diffuserMesh = markNamedPart(makeMesh('task_light_diffuser', diffuserGeo, matLed, false));
    diffuserMesh.position.set(0, -0.011 * S, 0.003 * S);
    lampGroup.add(diffuserMesh);
    diffuserGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.matTopY, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_1', animGroup, [-L.matW * 0.34, L.matTopY, -L.matD * 0.30], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.matW * 0.34, L.matTopY, -L.matD * 0.30], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_cutting_mat_station',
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