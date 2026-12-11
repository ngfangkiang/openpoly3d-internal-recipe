// Asset: tactical_solar_mat | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Tri-fold tactical field solar charging mat with hinged solar wings, MPPT controller lid, and optional auxiliary LiFePO4 battery pack.

export const meta = {
  id: 'tactical_solar_mat',
  name: 'Tactical Solar Mat',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'openable_container', 'power_source', 'foldable_wings', 'customizable_colorway'],
  sceneTags: ['tactical', 'solar', 'camping', 'outdoor', 'energy', 'military', 'charger', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside MPPT controller bay for power status VFX or small tactical plug-ins',
    top_stack: 'Top center of closed MPPT controller lid for stacking radios, compasses, or small gear',
    slot_1: 'Auxiliary charging pad beside controller for devices, batteries, or tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_tactical',
      options: ['olive_tactical', 'desert_coyote', 'arctic_recon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    panelWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.72,
      step: 0.04
    },
    hasBatteryModule: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Olive Field Deploy',
      values: { colorway: 'olive_tactical', accentColor: '', panelWidth: 0.56, hasBatteryModule: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Flat Patrol Mat',
      values: { colorway: 'desert_coyote', accentColor: '', panelWidth: 0.44, hasBatteryModule: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Basecamp Array',
      values: { colorway: 'olive_tactical', accentColor: '', panelWidth: 0.72, hasBatteryModule: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arctic Night Telemetry',
      values: { colorway: 'arctic_recon', accentColor: '#00E5FF', panelWidth: 0.60, hasBatteryModule: true, openAmount: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Coyote Solar Wing',
      values: { colorway: 'desert_coyote', accentColor: '#FF9E2C', panelWidth: 0.68, hasBatteryModule: false, openAmount: 0.90, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'rugged_field_powerbank',
    'tactical_comms_radio',
    'foldable_camp_lantern',
    'weatherproof_gear_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
    makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_tactical', 'desert_coyote', 'arctic_recon'], 'olive_tactical');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const panelWidth = clamp(options.panelWidth, 0.44, 0.72, 0.56);
  const hasBatteryModule = options.hasBatteryModule !== undefined ? Boolean(options.hasBatteryModule) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, panelWidth, hasBatteryModule, openAmount, nightMode, scale: scaleVal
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
    olive_tactical: { fabric: '#4A573E', rubber: '#2C3138', casing: '#3B4436', metal: '#8A96A3', brass: '#D4A24C', solar: '#142238', led: '#3FB950' },
    desert_coyote:  { fabric: '#9E835C', rubber: '#3A3229', casing: '#735E42', metal: '#9EA4A8', brass: '#D9A74A', solar: '#16253D', led: '#FF9E2C' },
    arctic_recon:   { fabric: '#C8D2DC', rubber: '#323A45', casing: '#6E7C8C', metal: '#B8C4D0', brass: '#C99E4E', solar: '#112036', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_tactical;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const panelW = panelWidth * S;
  const panelD = 0.68 * S;
  const panelH = 0.036 * S;
  const bumperLift = 0.008 * S;
  const panelCenterY = bumperLift + panelH * 0.5;
  const hingeGap = 0.022 * S;
  const wingHingeY = bumperLift + panelH;
  const wingFoldRad = openAmount * 0.52;

  const ctrlW = panelW * 0.52;
  const ctrlH = 0.092 * S;
  const ctrlD = 0.165 * S;
  const ctrlZ = -panelD * 0.5 + ctrlD * 0.52;
  const ctrlBaseY = bumperLift + panelH - 0.008 * S;
  const lidThick = 0.022 * S;
  const lidHingeY = ctrlBaseY + ctrlH;
  const lidHingeZ = ctrlZ - ctrlD * 0.5;

  const batW = 0.22 * S;
  const batH = 0.128 * S;
  const batD = 0.145 * S;
  const batX = ctrlW * 0.5 + batW * 0.5 + 0.055 * S;
  const batZ = -panelD * 0.5 - batD * 0.5 - 0.042 * S;

  const rGrommet = 0.018 * S;
  const rPin = 0.011 * S;
  const rCable = 0.012 * S;
  const rStake = 0.007 * S;

  const L = strictLayout({
    S, panelW, panelD, panelH, bumperLift, panelCenterY, hingeGap, wingHingeY, wingFoldRad,
    ctrlW, ctrlH, ctrlD, ctrlZ, ctrlBaseY, lidThick, lidHingeY, lidHingeZ,
    batW, batH, batD, batX, batZ, rGrommet, rPin, rCable, rStake, hasBatteryModule
  });

  const smooth = roleProfile.smoothness || 2.4;

  const matFabric = makeMat('mat_solar_fabric', 'cloth_accent', {
    color: pal.fabric, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matRubber = makeMat('mat_solar_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matCase = makeMat('mat_solar_case', 'primary_surface', {
    color: pal.casing, roughness: 0.58, metalness: 0.06, microKind: 'panel_lines'
  });
  const matMetal = makeMat('mat_solar_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
  });
  const matBrass = makeMat('mat_solar_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSolar = makeMat('mat_solar_cell', 'glass_clear', {
    color: pal.solar, roughness: 0.12, metalness: 0.36, hdrMetalness: 0.55,
    clearcoat: 0.8, clearcoatRoughness: 0.12
  });
  const matLed = makeMat('mat_solar_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matCellDecal = makeCanvasDecal('mat_solar_matrix_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D192B';
    ctx2d.fillRect(0, 0, w, h);
    const cols = 4;
    const rows = 6;
    const pad = 12;
    const gap = 8;
    const cellW = (w - pad * 2 - gap * (cols - 1)) / cols;
    const cellH = (h - pad * 2 - gap * (rows - 1)) / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = pad + c * (cellW + gap);
        const cy = pad + r * (cellH + gap);
        const grad = ctx2d.createLinearGradient(cx, cy, cx + cellW, cy + cellH);
        grad.addColorStop(0, '#183052');
        grad.addColorStop(0.5, '#132542');
        grad.addColorStop(1, '#1C3961');
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(cx, cy, cellW, cellH);

        ctx2d.strokeStyle = 'rgba(184, 212, 240, 0.28)';
        ctx2d.lineWidth = 1.5;
        for (let k = 1; k < 5; k++) {
          const ly = cy + (cellH * k) / 5;
          ctx2d.beginPath();
          ctx2d.moveTo(cx + 2, ly);
          ctx2d.lineTo(cx + cellW - 2, ly);
          ctx2d.stroke();
        }
        ctx2d.fillStyle = '#B8C8D8';
        ctx2d.fillRect(cx + cellW * 0.28, cy, 3, cellH);
        ctx2d.fillRect(cx + cellW * 0.72, cy, 3, cellH);

        ctx2d.fillStyle = '#0B1422';
        const ch = 7;
        ctx2d.fillRect(cx, cy, ch, ch);
        ctx2d.fillRect(cx + cellW - ch, cy, ch, ch);
        ctx2d.fillRect(cx, cy + cellH - ch, ch, ch);
        ctx2d.fillRect(cx + cellW - ch, cy + cellH - ch, ch, ch);
      }
    }
    ctx2d.strokeStyle = '#6A839E';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
  }, { width: 512, height: 512, roughness: 0.14, metalness: 0.34, transparent: false });

  const matOledDecal = makeCanvasDecal('mat_solar_oled_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#091318';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3C47';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.fillText('120W', 22, 62, w - 44);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('24.4V  CHG 98%', 22, 102, w - 44);
    for (let i = 0; i < 6; i++) {
      ctx2d.fillStyle = i < 5 ? '#3FB950' : '#263840';
      ctx2d.fillRect(22 + i * 36, 118, 28, 16);
    }
  }, {
    width: 256, height: 148, roughness: 0.16, metalness: 0.10, transparent: false,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.15 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matStencilDecal = makeCanvasDecal('mat_solar_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(28, 32, 36, 0.82)';
    ctx2d.fillRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2EFE6';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SOLAR-MAT // 120W', w * 0.5, h * 0.62, w - 36);
  }, { width: 256, height: 64, roughness: 0.68, metalness: 0.08 });

  const matBatDecal = makeCanvasDecal('mat_solar_bat_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('LiFePO4 480Wh', 18, 44, w - 36);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('OUT: 24V DC / PD', 18, 76, w - 36);
  }, { width: 256, height: 96, roughness: 0.45, metalness: 0.14, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_tactical;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_solar_fabric) matByName.mat_solar_fabric.color.set(p.fabric);
    if (matByName.mat_solar_rubber) matByName.mat_solar_rubber.color.set(p.rubber);
    if (matByName.mat_solar_case) matByName.mat_solar_case.color.set(p.casing);
    if (matByName.mat_solar_metal) matByName.mat_solar_metal.color.set(p.metal);
    if (matByName.mat_solar_brass) matByName.mat_solar_brass.color.set(p.brass);
    if (matByName.mat_solar_cell) matByName.mat_solar_cell.color.set(p.solar);
    if (matByName.mat_solar_led) {
      matByName.mat_solar_led.color.set(lHex);
      setDayEmissive(matByName.mat_solar_led, lHex, 0.22);
      setNightEmissive(matByName.mat_solar_led, lHex, 1.45);
    }
    if (matByName.mat_solar_oled_decal) {
      setDayEmissive(matByName.mat_solar_oled_decal, lHex, 0.28);
      setNightEmissive(matByName.mat_solar_oled_decal, lHex, 1.15);
    }
  });

  const panelFrameGeo = makeRecessedPanel(L.panelW, L.panelH, L.panelD, 0.044 * S, 0.012 * S, 0.008 * S, { upAxis: '+y' });
  const cellPlateGeo = makeRoundedBox(L.panelW - 0.104 * S, 0.008 * S, L.panelD - 0.104 * S, 0.003 * S, 1, 2.8);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.panelH + L.bumperLift + 0.004 * S, 0.068 * S, 0.012 * S, 2, smooth));
  const grommetGeo = new THREE.TorusGeometry(L.rGrommet, 0.0055 * S, 8, 14);
  const molleGeo = makeRoundedBox(0.064 * S, 0.010 * S, 0.022 * S, 0.004 * S, 1, 2.6);

  const buildSolarPanel = (prefix, parentNode, localCenterX, localCenterY, isCenter) => {
    const frame = markNamedPart(makeMesh(`${prefix}_frame`, panelFrameGeo, matFabric));
    frame.position.set(localCenterX, localCenterY, 0);
    parentNode.add(frame);

    const cellPlate = makeMesh(`${prefix}_cells`, cellPlateGeo, matSolar);
    cellPlate.position.set(localCenterX, localCenterY + L.panelH * 0.5 - 0.010 * S, 0);
    parentNode.add(cellPlate);

    mountSurfaceDecal(`${prefix}_matrix_decal`, cellPlate, matCellDecal, [L.panelW - 0.118 * S, L.panelD - 0.118 * S], {
      face: '+y',
      surfaceOffset: 0.0035 * S,
      parent: parentNode
    });

    const sxList = isCenter ? [-1, 1] : [localCenterX > 0 ? 1 : -1];
    for (const sx of sxList) {
      for (const sz of [-1, 1]) {
        const bx = localCenterX + sx * (L.panelW * 0.5 - 0.024 * S);
        const bz = sz * (L.panelD * 0.5 - 0.024 * S);
        const bumper = makeMesh(`${prefix}_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
        bumper.position.set(bx, localCenterY - L.bumperLift * 0.5, bz);
        parentNode.add(bumper);

        const grommet = makeMesh(`${prefix}_grommet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, grommetGeo, matBrass);
        grommet.rotation.x = Math.PI / 2;
        grommet.position.set(bx - sx * 0.006 * S, localCenterY + L.panelH * 0.5 + 0.005 * S, bz - sz * 0.006 * S);
        parentNode.add(grommet);
      }
    }

    for (const [mIdx, mx] of [[-0.14 * S], [0], [0.14 * S]].map((v, i) => [i + 1, v[0]])) {
      const loop = makeMesh(`${prefix}_molle_${mIdx}`, molleGeo, matRubber);
      loop.position.set(localCenterX + mx, localCenterY + L.panelH * 0.5 + 0.002 * S, L.panelD * 0.5 - 0.020 * S);
      parentNode.add(loop);
    }

    return frame;
  };

  const centerFrame = buildSolarPanel('solar_center', animGroup, 0, L.panelCenterY, true);

  mountSurfaceDecal('solar_front_stencil', centerFrame, matStencilDecal, [L.panelW * 0.52, 0.032 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const hingePinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.095 * S, 10);
  const hingeStrapGeo = makeRoundedBox(0.058 * S, 0.012 * S, 0.072 * S, 0.004 * S, 1, 2.6);

  const wingLPivot = markNamedPart(mountPivotAtLocal('wing_l_pivot', animGroup, [L.panelW * 0.5 + L.hingeGap * 0.5, L.wingHingeY, 0], {
    role: 'solar_wing_fold',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 80] },
    defaultOpenRatio: openAmount
  }));
  const wingLOffset = makeOffsetGroup(wingLPivot, 'wing_l_offset', { rot: [0, 0, L.wingFoldRad] });
  buildSolarPanel('solar_wing_l', wingLOffset, L.panelW * 0.5 + L.hingeGap * 0.5, -L.panelH * 0.5, false);

  const wingRPivot = markNamedPart(mountPivotAtLocal('wing_r_pivot', animGroup, [-(L.panelW * 0.5 + L.hingeGap * 0.5), L.wingHingeY, 0], {
    role: 'solar_wing_fold',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-80, 0] },
    defaultOpenRatio: openAmount
  }));
  const wingROffset = makeOffsetGroup(wingRPivot, 'wing_r_offset', { rot: [0, 0, -L.wingFoldRad] });
  buildSolarPanel('solar_wing_r', wingROffset, -(L.panelW * 0.5 + L.hingeGap * 0.5), -L.panelH * 0.5, false);

  for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
    for (const [hIdx, hz] of [[1, -L.panelD * 0.28], [2, L.panelD * 0.28]]) {
      const pin = makeMesh(`hinge_pin_${sideTag}_${hIdx}`, hingePinGeo, matMetal);
      pin.rotation.x = Math.PI / 2;
      pin.position.set(sgn * (L.panelW * 0.5 + L.hingeGap * 0.5), L.wingHingeY - 0.004 * S, hz);
      animGroup.add(pin);

      const strap = makeMesh(`hinge_strap_${sideTag}_${hIdx}`, hingeStrapGeo, matRubber);
      strap.position.set(sgn * (L.panelW * 0.5 + L.hingeGap * 0.5), L.wingHingeY - 0.018 * S, hz);
      animGroup.add(strap);
    }
  }

  const ctrlGeo = makeRecessedPanel(L.ctrlW, L.ctrlH, L.ctrlD, 0.022 * S, L.ctrlH * 0.42, 0.010 * S, { upAxis: '+y' });
  const ctrlBox = markNamedPart(makeMesh('mppt_controller_box', ctrlGeo, matCase));
  ctrlBox.position.set(0, L.ctrlBaseY + L.ctrlH * 0.5, L.ctrlZ);
  animGroup.add(ctrlBox);

  const oledBackingGeo = makeRoundedBox(L.ctrlW - 0.068 * S, 0.008 * S, L.ctrlD * 0.48, 0.003 * S, 1, 2.5);
  const oledBacking = makeMesh('mppt_oled_screen', oledBackingGeo, matRubber);
  oledBacking.position.set(-L.ctrlW * 0.08, L.ctrlBaseY + L.ctrlH * 0.64, L.ctrlZ - L.ctrlD * 0.08);
  animGroup.add(oledBacking);

  mountSurfaceDecal('mppt_oled_decal', oledBacking, matOledDecal, [L.ctrlW - 0.078 * S, L.ctrlD * 0.44], {
    face: '+y',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const ledPipGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.008 * S, 10);
  for (let i = 0; i < 4; i++) {
    const pip = makeMesh(`mppt_led_pip_${i + 1}`, ledPipGeo, matLed, false);
    pip.position.set(-L.ctrlW * 0.24 + i * 0.026 * S, L.ctrlBaseY + L.ctrlH * 0.68, L.ctrlZ + L.ctrlD * 0.26);
    animGroup.add(pip);
  }

  const portGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.8));
  for (const [pIdx, px] of [[1, L.ctrlW * 0.16], [2, L.ctrlW * 0.30]]) {
    const port = makeMesh(`mppt_port_${pIdx}`, portGeo, matBrass);
    port.position.set(px, L.ctrlBaseY + L.ctrlH * 0.68, L.ctrlZ + L.ctrlD * 0.26);
    animGroup.add(port);
  }

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.ctrlH * 0.68, 0.022 * S, 0.003 * S, 1, 2.8));
  for (let f = -2; f <= 2; f++) {
    const fin = makeMesh(`mppt_heatsink_fin_${f + 3}`, finGeo, matMetal);
    fin.position.set(f * (L.ctrlW * 0.15), L.ctrlBaseY + L.ctrlH * 0.48, L.ctrlZ - L.ctrlD * 0.5 - 0.008 * S);
    animGroup.add(fin);
  }

  const handlePts = [
    [-L.ctrlW * 0.34, L.ctrlBaseY + L.ctrlH * 0.35, L.ctrlZ - L.ctrlD * 0.46],
    [-L.ctrlW * 0.30, L.ctrlBaseY + L.ctrlH * 0.32, L.ctrlZ - L.ctrlD * 0.5 - 0.055 * S],
    [0, L.ctrlBaseY + L.ctrlH * 0.30, L.ctrlZ - L.ctrlD * 0.5 - 0.068 * S],
    [L.ctrlW * 0.30, L.ctrlBaseY + L.ctrlH * 0.32, L.ctrlZ - L.ctrlD * 0.5 - 0.055 * S],
    [L.ctrlW * 0.34, L.ctrlBaseY + L.ctrlH * 0.35, L.ctrlZ - L.ctrlD * 0.46]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.011 * S, 16, 8, { profile: 'round' });
  const carryHandle = markNamedPart(makeMesh('mppt_carry_handle', handleGeo, matRubber));
  animGroup.add(carryHandle);

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlW + 0.010 * S, L.lidThick, L.ctrlD + 0.010 * S, 0.007 * S, 2, smooth));
  const lidMesh = markNamedPart(makeMesh('mppt_weather_lid', lidGeo, matCase));
  lidMesh.position.set(0, L.lidThick * 0.5, L.ctrlD * 0.5);
  lidOffset.add(lidMesh);

  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.024 * S, 0.018 * S], [0.024 * S, 0.018 * S], [0.018 * S, -0.026 * S], [-0.018 * S, -0.026 * S]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const lidClasp = makeMesh('mppt_lid_clasp', claspGeo, matBrass);
  lidClasp.position.set(0, -0.004 * S, L.ctrlD + 0.008 * S);
  lidOffset.add(lidClasp);

  mountSurfaceDecal('mppt_lid_stencil', lidMesh, matStencilDecal, [L.ctrlW * 0.78, L.ctrlD * 0.34], {
    face: '+y',
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  if (L.hasBatteryModule) {
    const batBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.batW, L.batH, L.batD, 0.016 * S, 2, smooth));
    const batBody = markNamedPart(makeMesh('aux_battery_pack', batBodyGeo, matCase));
    batBody.position.set(L.batX, L.batH * 0.5, L.batZ);
    animGroup.add(batBody);

    const batCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.batH + 0.008 * S, L.batD + 0.010 * S, 0.010 * S, 2, smooth));
    for (const sx of [-1, 1]) {
      const cap = makeMesh(`aux_battery_cap_${sx > 0 ? 'l' : 'r'}`, batCapGeo, matRubber);
      cap.position.set(L.batX + sx * (L.batW * 0.5 - 0.010 * S), L.batH * 0.5, L.batZ);
      animGroup.add(cap);
    }

    const batHandleGeo = makeRoundedBox(L.batW * 0.56, 0.014 * S, 0.028 * S, 0.005 * S, 1, 2.5);
    const batHandle = makeMesh('aux_battery_strap', batHandleGeo, matFabric);
    batHandle.position.set(L.batX, L.batH + 0.006 * S, L.batZ);
    animGroup.add(batHandle);

    mountSurfaceDecal('aux_battery_label', batBody, matBatDecal, [L.batW * 0.68, L.batH * 0.54], {
      face: '+z',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const batLed = makeMesh('aux_battery_led', ledPipGeo, matLed, false);
    batLed.position.set(L.batX + L.batW * 0.24, L.batH + 0.002 * S, L.batZ + L.batD * 0.28);
    animGroup.add(batLed);

    const cablePts = [
      [L.ctrlW * 0.48, L.ctrlBaseY + L.ctrlH * 0.45, L.ctrlZ - L.ctrlD * 0.12],
      [L.ctrlW * 0.5 + 0.032 * S, L.ctrlBaseY + L.ctrlH * 0.40, L.ctrlZ - L.ctrlD * 0.35],
      [L.batX - L.batW * 0.5 - 0.038 * S, L.batH * 0.58, (L.ctrlZ + L.batZ) * 0.5],
      [L.batX - L.batW * 0.5 - 0.018 * S, L.batH * 0.52, L.batZ + 0.012 * S],
      [L.batX - L.batW * 0.46, L.batH * 0.50, L.batZ]
    ];
    const cableGeo = makeTaperedTube(cablePts, L.rCable, 18, 8, { profile: 'round' });
    const powerCable = markNamedPart(makeMesh('aux_power_cable', cableGeo, matRubber));
    animGroup.add(powerCable);

    const plugGeo = new THREE.CylinderGeometry(L.rCable * 1.45, L.rCable * 1.45, 0.026 * S, 10);
    const plugA = makeMesh('aux_cable_plug_ctrl', plugGeo, matBrass);
    plugA.rotation.z = Math.PI / 2;
    plugA.position.set(L.ctrlW * 0.5 + 0.006 * S, L.ctrlBaseY + L.ctrlH * 0.45, L.ctrlZ - L.ctrlD * 0.12);
    animGroup.add(plugA);

    const plugB = makeMesh('aux_cable_plug_bat', plugGeo, matBrass);
    plugB.rotation.z = Math.PI / 2;
    plugB.position.set(L.batX - L.batW * 0.5 - 0.006 * S, L.batH * 0.50, L.batZ);
    animGroup.add(plugB);

    for (const [stIdx, sx] of [[1, -1], [2, 1]]) {
      const gx = sx * (L.panelW * 0.5 - 0.030 * S);
      const gz = L.panelD * 0.5 - 0.030 * S;
      const stake = makeStrutBetween(
        `ground_stake_${stIdx}`,
        [gx, L.panelCenterY + L.panelH * 0.5 + 0.026 * S, gz + 0.008 * S],
        [gx, 0.004 * S, gz - 0.004 * S],
        [L.rStake, L.rStake * 0.55],
        matMetal,
        { embed: 0.004 * S, radialSeg: 8, parent: animGroup }
      );
      markNamedPart(stake);
    }

    batBodyGeo.dispose();
    batCapGeo.dispose();
    batHandleGeo.dispose();
    cableGeo.dispose();
    plugGeo.dispose();
  }

  panelFrameGeo.dispose();
  cellPlateGeo.dispose();
  bumperGeo.dispose();
  grommetGeo.dispose();
  molleGeo.dispose();
  hingePinGeo.dispose();
  hingeStrapGeo.dispose();
  ctrlGeo.dispose();
  oledBackingGeo.dispose();
  ledPipGeo.dispose();
  portGeo.dispose();
  finGeo.dispose();
  handleGeo.dispose();
  lidGeo.dispose();
  claspGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.ctrlBaseY + L.ctrlH * 0.72, L.ctrlZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick, L.ctrlD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.ctrlW * 0.23, L.ctrlBaseY + L.ctrlH * 0.72, L.ctrlZ + L.ctrlD * 0.26], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider([centerFrame, ctrlBox], {
    name: 'col_solar_center',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(wingLOffset, {
    name: 'col_solar_wing_l',
    type: 'box',
    parentNode: wingLOffset,
    layer: 'prop'
  });
  addAutoCollider(wingROffset, {
    name: 'col_solar_wing_r',
    type: 'box',
    parentNode: wingROffset,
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