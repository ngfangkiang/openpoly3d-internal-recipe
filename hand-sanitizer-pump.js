// Asset: hand_sanitizer_pump | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial-grade refillable hand sanitizer pump bottle with contoured vessel, inner gel, dip tube, and prismatic plunger.
export const meta = {
  id: 'hand_sanitizer_pump',
  name: 'Hand Sanitizer Pump',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'interactive_pump', 'customizable_colorway'],
  sceneTags: ['sanitizer', 'hygiene', 'clinic', 'product', 'bottle', 'pump', 'ecommerce'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top focal callout anchor above pump head for product info badges',
    nozzle_tip_fx: 'Spout nozzle outlet for gel droplet or mist VFX emission'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_mint',
      options: ['clinical_mint', 'aloe_botanical', 'amber_apothecary']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bottleProfile: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.25,
      step: 0.05
    },
    hasDripTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressAmount: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Mint Pump',
      values: { colorway: 'clinical_mint', accentColor: '', bottleProfile: 1.0, hasDripTray: true, pressAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Aloe Travel Bottle',
      values: { colorway: 'aloe_botanical', accentColor: '', bottleProfile: 0.80, hasDripTray: false, pressAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Apothecary Dispenser',
      values: { colorway: 'amber_apothecary', accentColor: '', bottleProfile: 1.25, hasDripTray: true, pressAmount: 0.5, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Clinic Dispense',
      values: { colorway: 'clinical_mint', accentColor: '#00E5FF', bottleProfile: 1.05, hasDripTray: true, pressAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Amber Counter Bottle',
      values: { colorway: 'amber_apothecary', accentColor: '#FF9E2C', bottleProfile: 1.15, hasDripTray: false, pressAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'soap_dispenser_wall',
    'tissue_box_holder',
    'first_aid_kit_case',
    'touchless_thermometer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, makeCogPoints, makeCurvedPatch,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_mint', 'aloe_botanical', 'amber_apothecary'], 'clinical_mint');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bottleProfile = clamp(options.bottleProfile, 0.80, 1.25, 1.0);
  const hasDripTray = options.hasDripTray !== undefined ? Boolean(options.hasDripTray) : true;
  const pressAmount = clamp(options.pressAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bottleProfile, hasDripTray, pressAmount, nightMode, scale: S
  });

  const PALETTES = {
    clinical_mint: {
      glass: '#D6F3F7', gel: '#7BE3E8', shell: '#F4F8FA', metal: '#B8C4D0',
      tray: '#2C343F', labelBg: '#F9FCFD', labelAccent: '#1FA3B5', led: '#00E5FF'
    },
    aloe_botanical: {
      glass: '#DCF5E6', gel: '#6BD490', shell: '#F5F7F2', metal: '#C4CDD4',
      tray: '#2D3A34', labelBg: '#F6FBF7', labelAccent: '#2F8F5B', led: '#3FB950'
    },
    amber_apothecary: {
      glass: '#C9894B', gel: '#B56B2A', shell: '#2E323A', metal: '#D4A24C',
      tray: '#25211E', labelBg: '#F7EFE2', labelAccent: '#8C5223', led: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_mint;
  const ledHex = resolveHex(accentColor, pal.led);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const trayH = hasDripTray ? 0.095 * S : 0;
  const footH = hasDripTray ? 0.022 * S : 0;
  const bottleBaseY = hasDripTray ? footH + trayH - 0.014 * S : 0;
  const rBottle = 0.215 * bottleProfile * S;
  const bottleZScale = 0.82;
  const bottleH = 0.64 * S;
  const rNeck = 0.082 * S;
  const neckH = 0.085 * S;
  const rCollar = 0.104 * S;
  const collarH = 0.092 * S;
  const neckTopY = bottleBaseY + bottleH + neckH;
  const pumpStroke = 0.065 * S;
  const stemExposedH = 0.115 * S;
  const headH = 0.088 * S;
  const spoutLen = 0.265 * S;

  const L = strictLayout({
    S, trayH, footH, bottleBaseY, rBottle, bottleZScale, bottleH,
    rNeck, neckH, rCollar, collarH, neckTopY, pumpStroke, stemExposedH, headH, spoutLen,
    trayW: Math.max(0.62 * S, rBottle * 2.85),
    trayD: Math.max(0.56 * S, rBottle * bottleZScale * 3.15)
  });

  const matGlass = makeMat('mat_bottle_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false,
    transparentLayer: 'outer', renderOrder: 6
  });
  const matGel = makeMat('mat_gel_liquid', 'primary_surface', {
    color: pal.gel, roughness: 0.16, metalness: 0.06,
    clearcoat: 0.80, clearcoatRoughness: 0.12, hdrClearcoat: 0.88
  });
  const matShell = makeMat('mat_pump_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.38, metalness: 0.05, hdrClearcoat: 0.45
  });
  const matMetal = makeMat('mat_metal_collar', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matTray = makeMat('mat_tray_base', 'secondary_trim', {
    color: pal.tray, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matTube = makeMat('mat_dip_tube', 'secondary_trim', {
    color: '#E6F2F5', roughness: 0.30, metalness: 0.04
  });
  const matLed = makeMat('mat_status_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.40 : 0.25,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.25,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_mint;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_bottle_glass) matByName.mat_bottle_glass.color.set(p.glass);
    if (matByName.mat_gel_liquid) matByName.mat_gel_liquid.color.set(p.gel);
    if (matByName.mat_pump_shell) matByName.mat_pump_shell.color.set(p.shell);
    if (matByName.mat_metal_collar) matByName.mat_metal_collar.color.set(p.metal);
    if (matByName.mat_tray_base) matByName.mat_tray_base.color.set(p.tray);
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(lHex);
      setDayEmissive(matByName.mat_status_led, lHex, 0.25);
      setNightEmissive(matByName.mat_status_led, lHex, 1.40);
    }
  });

  if (hasDripTray) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.045 * S, 0.024 * S, 0.014 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('sanitizer_drip_tray', trayGeo, matTray));
    trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0.04 * S);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const footGeo = makeRoundedBox(0.085 * S, L.footH + 0.008 * S, 0.085 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
        foot.position.set(sx * (L.trayW * 0.39), L.footH * 0.5, 0.04 * S + sz * (L.trayD * 0.37));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const grateBarGeo = makeRoundedBox(L.trayW * 0.78, 0.014 * S, 0.020 * S, 0.005 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
      const zOff = 0.16 * S + i * 0.042 * S;
      if (zOff < L.trayD * 0.44 + 0.04 * S) {
        const bar = makeMesh(`tray_grate_bar_${i + 1}`, grateBarGeo, matMetal);
        bar.position.set(0, L.footH + L.trayH - 0.016 * S, zOff);
        animGroup.add(bar);
      }
    }
    grateBarGeo.dispose();

    const plaqueBezel = markNamedPart(makeMesh(
      'tray_plaque_bezel',
      bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.062 * S, 0.032 * S, 0.009 * S, 2, 2.6)),
      matMetal
    ));
    mountOnBounds(plaqueBezel, trayMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_tray_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#141A22';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = ledHex;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('75% ETHANOL GEL', w * 0.5, h * 0.42, w - 56);
      ctx2d.fillStyle = ledHex;
      ctx2d.fillRect(w * 0.22, h * 0.72, w * 0.56, 12);
    }, {
      width: 512, height: 128, roughness: 0.24, metalness: 0.15,
      dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
      nightEmissive: ledHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });
    mountSurfaceDecal('tray_plaque_face', plaqueBezel, matPlaque, [0.24 * S, 0.046 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  const basePuckGeo = makeLatheProfile([
    [0, 0],
    [L.rBottle * 0.86, 0],
    [L.rBottle * 0.94, 0.014 * S],
    [L.rBottle * 0.96, 0.044 * S],
    [L.rBottle * 0.88, 0.052 * S],
    [0, 0.052 * S]
  ], 28, [1, 1, L.bottleZScale]);
  const basePuck = markNamedPart(makeMesh('bottle_base_puck', basePuckGeo, matShell));
  basePuck.position.set(0, L.bottleBaseY, 0);
  animGroup.add(basePuck);
  basePuckGeo.dispose();

  const gelH = L.bottleH * 0.76;
  const gelGeo = makeLatheProfile([
    [0, 0.044 * S],
    [L.rBottle * 0.85, 0.044 * S],
    [L.rBottle * 0.90, 0.075 * S],
    [L.rBottle * 0.91, gelH * 0.88],
    [L.rBottle * 0.88, gelH],
    [L.rBottle * 0.65, gelH - 0.012 * S],
    [0, gelH - 0.016 * S]
  ], 24, [1, 1, L.bottleZScale]);
  const gelMesh = markNamedPart(makeMesh('bottle_gel_core', gelGeo, matGel));
  gelMesh.position.set(0, L.bottleBaseY, 0);
  animGroup.add(gelMesh);
  gelGeo.dispose();

  const bubbleGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const bubbleCoords = [
    [-0.08, 0.16, 0.09, 1.1], [0.09, 0.24, 0.07, 0.85], [-0.05, 0.34, -0.08, 0.95],
    [0.07, 0.40, 0.06, 0.75], [-0.10, 0.28, 0.03, 0.70], [0.03, 0.19, -0.09, 1.0]
  ];
  for (let i = 0; i < bubbleCoords.length; i++) {
    const [bx, by, bz, bs] = bubbleCoords[i];
    const bubble = makeMesh(`gel_bubble_${i + 1}`, bubbleGeo, matShell, false);
    bubble.position.set(bx * bottleProfile * S, L.bottleBaseY + by * S, bz * bottleProfile * S);
    bubble.scale.setScalar(bs);
    animGroup.add(bubble);
  }
  bubbleGeo.dispose();

  const dipTubePts = [
    [L.rBottle * 0.34, L.bottleBaseY + 0.056 * S, 0.02 * S],
    [L.rBottle * 0.22, L.bottleBaseY + L.bottleH * 0.32, 0.01 * S],
    [L.rBottle * 0.06, L.bottleBaseY + L.bottleH * 0.72, 0],
    [0, L.neckTopY + 0.02 * S, 0]
  ];
  const dipTubeGeo = makeTaperedTube(dipTubePts, 0.014 * S, 14, 8, { capEnds: true });
  const dipTube = markNamedPart(makeMesh('bottle_dip_tube', dipTubeGeo, matTube, false));
  animGroup.add(dipTube);
  dipTubeGeo.dispose();

  const bottleGeo = makeLatheProfile([
    [0, 0.036 * S],
    [L.rBottle * 0.93, 0.036 * S],
    [L.rBottle * 1.00, 0.085 * S],
    [L.rBottle * 1.02, L.bottleH * 0.56],
    [L.rBottle * 0.98, L.bottleH * 0.78],
    [L.rBottle * 0.74, L.bottleH * 0.91],
    [L.rNeck * 1.08, L.bottleH],
    [L.rNeck, L.bottleH + 0.015 * S],
    [0, L.bottleH + 0.015 * S]
  ], 32, [1, 1, L.bottleZScale]);
  const bottleMesh = markNamedPart(makeMesh('bottle_glass_body', bottleGeo, matGlass));
  bottleMesh.position.set(0, L.bottleBaseY, 0);
  animGroup.add(bottleMesh);
  bottleGeo.dispose();

  const ribGeo = makeRoundedBox(0.020 * S, L.bottleH * 0.44, 0.032 * S, 0.008 * S, 2, 2.5);
  for (const sx of [-1, 1]) {
    for (let rIdx = -1; rIdx <= 1; rIdx++) {
      const gripRib = makeMesh(`bottle_grip_rib_${sx > 0 ? 'l' : 'r'}_${rIdx + 2}`, ribGeo, matShell);
      gripRib.position.set(
        sx * (L.rBottle * 0.98),
        L.bottleBaseY + L.bottleH * 0.46,
        rIdx * 0.048 * S
      );
      animGroup.add(gripRib);
    }
  }
  ribGeo.dispose();

  const matFrontLabel = makeCanvasDecal('mat_bottle_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.labelAccent;
    ctx2d.fillRect(0, 0, w, h * 0.16);
    ctx2d.fillRect(0, h * 0.88, w, h * 0.12);
    ctx2d.strokeStyle = pal.labelAccent;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.fillStyle = pal.labelAccent;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.34, 54, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(w * 0.5 - 14, h * 0.34 - 34, 28, 68);
    ctx2d.fillRect(w * 0.5 - 34, h * 0.34 - 14, 68, 28);

    ctx2d.fillStyle = '#1B2430';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HAND SANITIZER', w * 0.5, h * 0.59, w - 64);
    ctx2d.fillStyle = pal.labelAccent;
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('KILLS 99.9% GERMS', w * 0.5, h * 0.69, w - 64);
    ctx2d.fillStyle = '#525E6E';
    ctx2d.font = '26px sans-serif';
    ctx2d.fillText('ALOE + VITAMIN E · 500 mL', w * 0.5, h * 0.79, w - 64);
  }, { width: 512, height: 512, roughness: 0.46, metalness: 0.04 });

  mountSurfaceDecal('bottle_front_label', bottleMesh, matFrontLabel, [L.rBottle * 1.18, L.bottleH * 0.52], {
    face: '+z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    conformSegX: 10,
    conformSegY: 4,
    parent: animGroup
  });

  const matBackLabel = makeCanvasDecal('mat_bottle_back_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B2';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = '#1B2430';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('DIRECTIONS', 44, 84, w - 88);
    ctx2d.fillStyle = '#4A5564';
    ctx2d.font = '24px sans-serif';
    ctx2d.fillText('Apply 1-2 pumps onto palm.', 44, 134, w - 88);
    ctx2d.fillText('Rub thoroughly until dry.', 44, 174, w - 88);
    ctx2d.fillText('External use only.', 44, 214, w - 88);
    ctx2d.fillStyle = '#1B2430';
    for (let b = 0; b < 22; b++) {
      const bw = b % 3 === 0 ? 10 : 5;
      ctx2d.fillRect(48 + b * 18, h - 138, bw, 86);
    }
  }, { width: 512, height: 384, roughness: 0.52, metalness: 0.02 });

  mountSurfaceDecal('bottle_back_label', bottleMesh, matBackLabel, [L.rBottle * 1.04, L.bottleH * 0.42], {
    face: '-z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    conformSegX: 10,
    conformSegY: 4,
    parent: animGroup
  });

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rCollar * 1.04, 0],
    [L.rCollar * 1.04, L.collarH * 0.22],
    [L.rCollar * 0.98, L.collarH * 0.26],
    [L.rCollar * 0.98, L.collarH * 0.86],
    [L.rCollar * 0.86, L.collarH],
    [0, L.collarH]
  ], 28);
  const collarMesh = markNamedPart(makeMesh('pump_screw_collar', collarGeo, matMetal));
  collarMesh.position.set(0, L.bottleBaseY + L.bottleH - 0.006 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const knurlGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(20, L.rCollar * 1.05, L.rCollar * 0.95, 0.48),
    L.collarH * 0.56, 0.004 * S, { axis: 'y', bevelSegments: 1 }
  ));
  const knurlRing = makeMesh('pump_collar_knurl', knurlGeo, matMetal);
  knurlRing.position.set(0, L.bottleBaseY + L.bottleH + L.collarH * 0.52, 0);
  animGroup.add(knurlRing);
  knurlGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(L.rCollar * 0.94, 0.009 * S, 8, 28);
  const ledRing = markNamedPart(makeMesh('pump_status_led_ring', ledRingGeo, matLed, false));
  ledRing.rotation.x = Math.PI * 0.5;
  ledRing.position.set(0, L.bottleBaseY + L.bottleH + L.collarH * 0.96, 0);
  animGroup.add(ledRing);
  ledRingGeo.dispose();

  const rearLockTab = makeMesh(
    'pump_safety_lock_tab',
    makeRoundedBox(0.055 * S, 0.042 * S, 0.036 * S, 0.008 * S, 2, 2.4),
    matTray
  );
  rearLockTab.position.set(0, L.neckTopY + 0.018 * S, -(L.rNeck * 0.72));
  animGroup.add(rearLockTab);

  const pumpPivot = markNamedPart(mountPivotAtLocal('pump_plunger_pivot', animGroup, [0, L.neckTopY, 0], {
    role: 'pump_plunger',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [-L.pumpStroke, 0] },
    defaultOpenRatio: pressAmount
  }));
  const pumpOffset = makeOffsetGroup(pumpPivot, 'pump_press_offset', {
    pos: [0, -pressAmount * L.pumpStroke, 0]
  });

  const stemGeo = makeLatheProfile([
    [0, -0.06 * S],
    [0.030 * S, -0.06 * S],
    [0.030 * S, L.stemExposedH + 0.018 * S],
    [0, L.stemExposedH + 0.018 * S]
  ], 18);
  const stemMesh = markNamedPart(makeMesh('pump_plunger_stem', stemGeo, matMetal));
  pumpOffset.add(stemMesh);
  stemGeo.dispose();

  const stemCollar = makeMesh(
    'pump_stem_gasket',
    makeRoundedBox(0.088 * S, 0.024 * S, 0.088 * S, 0.009 * S, 2, 2.6),
    matShell
  );
  stemCollar.position.set(0, L.stemExposedH * 0.88, 0);
  pumpOffset.add(stemCollar);

  const headY = L.stemExposedH + L.headH * 0.5;
  const pumpHead = markNamedPart(makeMesh(
    'pump_head_cap',
    makeRoundedBox(0.155 * S, L.headH, 0.175 * S, 0.028 * S, 3, 2.55),
    matShell
  ));
  pumpHead.position.set(0, headY, 0.015 * S);
  pumpOffset.add(pumpHead);

  const thumbPad = makeMesh(
    'pump_thumb_pad',
    makeCurvedPatch(0.115 * S, 0.125 * S, 0.014 * S, 0.25, 0.35, { segX: 8, segY: 8, oval: 0.85 }),
    matMetal
  );
  thumbPad.rotation.x = -Math.PI * 0.5;
  thumbPad.position.set(0, headY + L.headH * 0.5 + 0.002 * S, 0.008 * S);
  pumpOffset.add(thumbPad);

  const spoutPts = [
    [0, headY - 0.004 * S, 0.06 * S],
    [0, headY + 0.004 * S, 0.15 * S],
    [0, headY - 0.012 * S, L.spoutLen * 0.86],
    [0, headY - 0.048 * S, L.spoutLen]
  ];
  const spoutGeo = makeTaperedTube(spoutPts, [0.032 * S, 0.026 * S, 0.021 * S, 0.017 * S], 18, 12, {
    profile: 'd_trim', aspect: 0.85, capEnds: true
  });
  const spoutMesh = markNamedPart(makeMesh('pump_dispense_spout', spoutGeo, matShell));
  pumpOffset.add(spoutMesh);
  spoutGeo.dispose();

  const nozzleRingGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 8, 16);
  const nozzleRing = makeMesh('pump_nozzle_rim', nozzleRingGeo, matMetal);
  nozzleRing.rotation.x = Math.PI * 0.36;
  nozzleRing.position.set(0, headY - 0.048 * S, L.spoutLen);
  pumpOffset.add(nozzleRing);
  nozzleRingGeo.dispose();

  const rearHeadFin = makeMesh(
    'pump_head_rear_grip',
    makeRoundedBox(0.092 * S, L.headH * 0.54, 0.026 * S, 0.008 * S, 2, 2.4),
    matMetal
  );
  rearHeadFin.position.set(0, headY, -0.070 * S);
  pumpOffset.add(rearHeadFin);

  if (pressAmount > 0.15) {
    const dropScale = 0.65 + pressAmount * 0.55;
    const dropGeo = makeLatheProfile([
      [0, -0.042 * S * dropScale],
      [0.016 * S * dropScale, -0.032 * S * dropScale],
      [0.018 * S * dropScale, -0.018 * S * dropScale],
      [0.008 * S * dropScale, 0],
      [0, 0.006 * S * dropScale]
    ], 14);
    const dropMesh = markNamedPart(makeMesh('sanitizer_gel_droplet', dropGeo, matGel, false));
    dropMesh.position.set(0, headY - 0.056 * S, L.spoutLen + 0.006 * S);
    pumpOffset.add(dropMesh);
    dropGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.neckTopY + L.stemExposedH + L.headH + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('nozzle_tip_fx', pumpOffset, [0, headY - 0.056 * S, L.spoutLen + 0.008 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_sanitizer_body',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}