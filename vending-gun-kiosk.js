// Asset: vending_gun_kiosk | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'vending_gun_kiosk',
  name: 'Vending Gun Kiosk',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'illuminated_signage', 'customizable_colorway'],
  sceneTags: ['kiosk', 'vending', 'armory', 'retro_tech', 'scifi', 'terminal', 'prop', 'interactive'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower armored dispense chute for freshly vended weapon crates or pickups',
    slot_1: 'Upper weapon display rack mount inside the showcase bay',
    slot_2: 'Middle weapon display rack mount inside the showcase bay',
    slot_3: 'Lower weapon display rack mount inside the showcase bay',
    top_stack: 'Top crown surface for beacons, drones, or small utility props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_munitions',
      options: ['crimson_munitions', 'cyber_slate', 'desert_surplus']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kioskWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.90,
      max: 1.36,
      step: 0.04
    },
    hasCanopySign: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Armory Kiosk',
      values: { colorway: 'crimson_munitions', accentColor: '', kioskWidth: 1.12, hasCanopySign: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Slate Unit',
      values: { colorway: 'cyber_slate', accentColor: '', kioskWidth: 0.90, hasCanopySign: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Surplus Depot',
      values: { colorway: 'desert_surplus', accentColor: '', kioskWidth: 1.36, hasCanopySign: true, openAmount: 0.5, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Neon Night Kiosk',
      values: { colorway: 'cyber_slate', accentColor: '#00E5FF', kioskWidth: 1.16, hasCanopySign: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low-Profile Field Unit',
      values: { colorway: 'desert_surplus', accentColor: '#FF9E2C', kioskWidth: 1.28, hasCanopySign: false, openAmount: 0.2, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'tactical_ammo_crate',
    'cyber_credit_terminal',
    'armory_neon_signboard',
    'weapon_workbench_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_munitions', 'cyber_slate', 'desert_surplus'], 'crimson_munitions');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kioskWidth = clamp(options.kioskWidth, 0.90, 1.36, 1.12);
  const hasCanopySign = options.hasCanopySign !== undefined ? Boolean(options.hasCanopySign) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, kioskWidth, hasCanopySign, openAmount, nightMode, scale: scaleVal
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
    crimson_munitions: {
      body: '#B8363B',
      trim: '#353C46',
      metal: '#A8B4C2',
      brass: '#D4A24C',
      interior: '#262B33',
      gunBody: '#485260',
      emissive: '#FF9E2C',
      screenBg: '#0E1C26'
    },
    cyber_slate: {
      body: '#3C4A5E',
      trim: '#252B34',
      metal: '#B4C2D0',
      brass: '#7890A8',
      interior: '#1D222B',
      gunBody: '#546274',
      emissive: '#00E5FF',
      screenBg: '#0B1A24'
    },
    desert_surplus: {
      body: '#B89558',
      trim: '#423E37',
      metal: '#9EA49A',
      brass: '#D69A3A',
      interior: '#2C2A25',
      gunBody: '#4E534B',
      emissive: '#FF7A28',
      screenBg: '#1A1C14'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_munitions;
  const glowHex = resolveHex(accentColor, pal.emissive);

  const S = scaleVal;
  const kioskW = kioskWidth * S;
  const kioskD = 0.76 * S;
  const footH = 0.048 * S;
  const plinthH = 0.11 * S;
  const lowerH = 0.56 * S;
  const upperH = 1.22 * S;
  const roofH = 0.095 * S;
  const plinthTopY = footH + plinthH;
  const midDeckY = plinthTopY + lowerH;
  const cabTopY = midDeckY + upperH;
  const roofTopY = cabTopY + roofH;

  const seamGap = 0.008 * S;
  const dispW = kioskW * 0.65 - seamGap * 0.5;
  const ctrlW = kioskW * 0.35 - seamGap * 0.5;
  const dispCenterX = -kioskW * 0.5 + dispW * 0.5;
  const ctrlCenterX = kioskW * 0.5 - ctrlW * 0.5;
  const dispLeftX = -kioskW * 0.5;
  const ctrlStepZ = 0.016 * S;
  const dispRecessD = 0.34 * S;
  const dispBorder = 0.055 * S;
  const chuteBorder = 0.068 * S;
  const chuteRecessD = 0.34 * S;
  const chuteTopY = plinthTopY + lowerH - chuteBorder;
  const canopyH = hasCanopySign ? 0.32 * S : 0;
  const smoothVal = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, kioskW, kioskD, footH, plinthH, lowerH, upperH, roofH,
    plinthTopY, midDeckY, cabTopY, roofTopY,
    seamGap, dispW, ctrlW, dispCenterX, ctrlCenterX, dispLeftX, ctrlStepZ,
    dispRecessD, dispBorder, chuteBorder, chuteRecessD, chuteTopY, canopyH, smoothVal
  });

  const matBody = makeMat('mat_kiosk_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.16,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_kiosk_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.72, metalness: 0.10,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matMetal = makeMat('mat_kiosk_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_kiosk_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
  });
  const matInterior = makeMat('mat_kiosk_interior', 'stone_mineral', {
    color: pal.interior, roughness: 0.86, metalness: 0.04
  });
  const matGun = makeMat('mat_kiosk_gun', 'metal_hardware', {
    color: pal.gunBody, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_kiosk_glass', 'glass_clear', {
    color: '#9ADCF8', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_kiosk_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matUiScreen = makeCanvasDecal('mat_kiosk_ui_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(24, 24, w - 48, 46);
    ctx2d.fillStyle = '#0D131A';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ARMORY OS v4.2', w * 0.5, 56, w - 64);
    ctx2d.textAlign = 'left';
    ctx2d.fillStyle = '#E6F4FF';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('01 PULSE CARBINE   450 CR', 34, 122, w - 68);
    ctx2d.fillText('02 ARC SHOTGUN     620 CR', 34, 164, w - 68);
    ctx2d.fillText('03 RAIL PISTOL     280 CR', 34, 206, w - 68);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(34, 236, w - 68, 4);
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('SELECT SLOT & INSERT CRED', 34, 286, w - 68);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillText('STATUS: READY // STOCK OK', 34, 336, w - 68);
  }, {
    width: 512, height: 384, transparent: false, roughness: 0.18, metalness: 0.08,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.35,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });

  const matMarqueeDecal = makeCanvasDecal('mat_kiosk_marquee', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181E27';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('GUN VENDING', w * 0.5, 92, w - 56);
    ctx2d.fillStyle = '#FFF4DC';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('24H TACTICAL GEAR & AMMO', w * 0.5, 146, w - 56);
  }, {
    width: 512, height: 192, transparent: false, roughness: 0.22, metalness: 0.06,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.24,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.24,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  const matHazardDecal = makeCanvasDecal('mat_kiosk_hazard', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8A828';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1D2128';
    for (let i = -h; i < w + h; i += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 18, 0);
      ctx2d.lineTo(i - 14, h);
      ctx2d.lineTo(i - 32, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1D2128';
    ctx2d.fillRect(28, 28, w - 56, h - 56);
    ctx2d.strokeStyle = '#E8A828';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(32, 32, w - 64, h - 64);
    ctx2d.fillStyle = '#FFF4DC';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAUTION // DISPENSE', w * 0.5, h * 0.5 + 9, w - 80);
  }, { width: 256, height: 128, transparent: false, roughness: 0.42, metalness: 0.08 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_munitions;
    const gHex = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_kiosk_body) matByName.mat_kiosk_body.color.set(p.body);
    if (matByName.mat_kiosk_trim) matByName.mat_kiosk_trim.color.set(p.trim);
    if (matByName.mat_kiosk_metal) matByName.mat_kiosk_metal.color.set(p.metal);
    if (matByName.mat_kiosk_brass) matByName.mat_kiosk_brass.color.set(p.brass);
    if (matByName.mat_kiosk_interior) matByName.mat_kiosk_interior.color.set(p.interior);
    if (matByName.mat_kiosk_gun) matByName.mat_kiosk_gun.color.set(p.gunBody);
    if (matByName.mat_kiosk_emissive) {
      matByName.mat_kiosk_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_kiosk_emissive, gHex, 0.28);
      setNightEmissive(matByName.mat_kiosk_emissive, gHex, 1.45);
    }
    if (matByName.mat_kiosk_ui_screen) {
      setDayEmissive(matByName.mat_kiosk_ui_screen, '#FFFFFF', 0.35);
      setNightEmissive(matByName.mat_kiosk_ui_screen, '#FFFFFF', 0.95);
    }
    if (matByName.mat_kiosk_marquee) {
      setDayEmissive(matByName.mat_kiosk_marquee, '#FFFFFF', 0.24);
      setNightEmissive(matByName.mat_kiosk_marquee, '#FFFFFF', 1.15);
    }
  });

  // 1. Plinth & Leveling Feet
  const footGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.058 * S, 0.016 * S], [0.044 * S, L.footH + 0.014 * S], [0, L.footH + 0.014 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`kiosk_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.kioskW * 0.5 - 0.11 * S), 0, sz * (L.kioskD * 0.5 - 0.11 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.kioskW + 0.032 * S, L.plinthH, L.kioskD + 0.032 * S, 0.018 * S, {
    segments: 2, smoothness: L.smoothVal
  }));
  const plinthMesh = markNamedPart(makeMesh('kiosk_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Lower Dispense Module (True Recessed Chute Cavity on +Z)
  const lowerGeo = makeRecessedPanel(L.kioskW, L.lowerH, L.kioskD, L.chuteBorder, L.chuteRecessD, 0.016 * S, { face: '+z' });
  const lowerMesh = markNamedPart(makeMesh('kiosk_lower_chute_body', lowerGeo, matBody));
  lowerMesh.position.set(0, L.plinthTopY + L.lowerH * 0.5, 0);
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  const chuteFloorGeo = makeRoundedBox(L.kioskW - L.chuteBorder * 2.15, 0.022 * S, L.chuteRecessD - 0.02 * S, 0.006 * S, 1, 2.6);
  const chuteFloor = makeMesh('kiosk_chute_tray', chuteFloorGeo, matInterior);
  chuteFloor.position.set(0, L.plinthTopY + L.chuteBorder + 0.012 * S, L.kioskD * 0.5 - L.chuteRecessD * 0.5);
  animGroup.add(chuteFloor);
  chuteFloorGeo.dispose();

  // Articulated Dispense Chute Flap
  const flapPivot = markNamedPart(mountPivotAtLocal('flap_pivot', animGroup, [0, L.chuteTopY - 0.006 * S, L.kioskD * 0.5 + 0.006 * S], {
    role: 'dispense_flap',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-70, 0] },
    defaultOpenRatio: openAmount
  }));
  const flapOffset = makeOffsetGroup(flapPivot, 'flap_open_offset', { rot: [-openAmount * 1.05, 0, 0] });
  const flapW = L.kioskW - L.chuteBorder * 2.08;
  const flapH = L.lowerH - L.chuteBorder * 2.12;
  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(flapW, flapH, 0.024 * S, 0.008 * S, 1, 2.8));
  const flapMesh = markNamedPart(makeMesh('kiosk_dispense_flap', flapGeo, matMetal));
  flapMesh.position.set(0, -flapH * 0.5, 0.008 * S);
  flapOffset.add(flapMesh);
  flapGeo.dispose();

  const flapHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(flapW * 0.42, 0.028 * S, 0.032 * S, 0.008 * S, 1, 2.8));
  const flapHandle = makeMesh('kiosk_flap_handle', flapHandleGeo, matBrass);
  flapHandle.position.set(0, -flapH + 0.055 * S, 0.026 * S);
  flapOffset.add(flapHandle);
  flapHandleGeo.dispose();

  mountSurfaceDecal('kiosk_flap_hazard_decal', flapMesh, matHazardDecal, [flapW * 0.68, flapH * 0.34], {
    face: '+z',
    offsetUV: [0, 0.05 * S],
    surfaceOffset: 0.0045 * S,
    parent: flapOffset
  });

  // Mid-Deck Bumper Belt (steps proud around waist to separate lower & upper modules)
  const beltGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.kioskW + 0.024 * S, 0.044 * S, L.kioskD + 0.026 * S, 0.012 * S, 1, 2.8));
  const beltMesh = makeMesh('kiosk_waist_bumper', beltGeo, matTrim);
  beltMesh.position.set(0, L.midDeckY, 0);
  animGroup.add(beltMesh);
  beltGeo.dispose();

  // 3. Upper Left Display Showcase Bay (True Recessed Cavity on +Z)
  const dispGeo = makeRecessedPanel(L.dispW, L.upperH, L.kioskD, L.dispBorder, L.dispRecessD, 0.016 * S, { face: '+z' });
  const dispMesh = markNamedPart(makeMesh('kiosk_display_bay', dispGeo, matBody));
  dispMesh.position.set(L.dispCenterX, L.midDeckY + L.upperH * 0.5, 0);
  animGroup.add(dispMesh);
  dispGeo.dispose();

  // Interior Pegboard Liner & Overhead LED Strip
  const pegW = L.dispW - L.dispBorder * 2.15;
  const pegH = L.upperH - L.dispBorder * 2.15;
  const backWallZ = L.kioskD * 0.5 - L.dispRecessD + 0.012 * S;
  const pegGeo = makeRoundedBox(pegW, pegH, 0.018 * S, 0.005 * S, 1, 2.6);
  const pegMesh = makeMesh('kiosk_pegboard_liner', pegGeo, matInterior);
  pegMesh.position.set(L.dispCenterX, L.midDeckY + L.upperH * 0.5, backWallZ);
  animGroup.add(pegMesh);
  pegGeo.dispose();

  const bayLedGeo = makeRoundedBox(pegW * 0.88, 0.020 * S, 0.028 * S, 0.006 * S, 1, 2.4);
  const bayLed = makeMesh('kiosk_bay_led_bar', bayLedGeo, matEmissive, false);
  bayLed.position.set(L.dispCenterX, L.cabTopY - L.dispBorder - 0.016 * S, L.kioskD * 0.5 - L.dispRecessD * 0.45);
  animGroup.add(bayLed);
  bayLedGeo.dispose();

  // 3 Display Shelves + Stylized Sci-Fi Prop Blasters Inside Bay
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(pegW * 0.94, 0.022 * S, 0.14 * S, 0.006 * S, 1, 2.8));
  const pegPinGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.075 * S, 8);
  const tierYs = [
    L.midDeckY + L.upperH * 0.74,
    L.midDeckY + L.upperH * 0.48,
    L.midDeckY + L.upperH * 0.22
  ];

  const gunSpecs = [
    { name: 'prop_pulse_carbine', len: pegW * 0.76, h: 0.088 * S, stock: true, scope: true },
    { name: 'prop_arc_shotgun', len: pegW * 0.68, h: 0.078 * S, stock: true, scope: false },
    { name: 'prop_rail_pistol', len: pegW * 0.44, h: 0.072 * S, stock: false, scope: true }
  ];

  for (let i = 0; i < 3; i++) {
    const ty = tierYs[i];
    const shelf = makeMesh(`kiosk_display_shelf_${i + 1}`, shelfGeo, matTrim);
    shelf.position.set(L.dispCenterX, ty - 0.085 * S, backWallZ + 0.072 * S);
    animGroup.add(shelf);

    for (const px of [-0.14 * S, 0.14 * S]) {
      const pin = makeMesh(`kiosk_rack_pin_${i + 1}_${px > 0 ? 'l' : 'r'}`, pegPinGeo, matMetal);
      pin.rotation.x = Math.PI * 0.5;
      pin.position.set(L.dispCenterX + px, ty - 0.015 * S, backWallZ + 0.042 * S);
      animGroup.add(pin);
    }

    const spec = gunSpecs[i];
    const gGroup = makeGroup(spec.name);
    gGroup.position.set(L.dispCenterX, ty + 0.008 * S, backWallZ + 0.085 * S);
    animGroup.add(gGroup);

    const recGeo = bakeConvexEdgeHighlight(makeRoundedBox(spec.len * 0.64, spec.h, 0.046 * S, 0.012 * S, 1, 2.6));
    const rec = makeMesh(`${spec.name}_receiver`, recGeo, matGun);
    gGroup.add(rec);
    recGeo.dispose();

    const barrelGeo = makeRoundedBox(spec.len * 0.42, spec.h * 0.42, 0.032 * S, 0.008 * S, 1, 2.6);
    const barrel = makeMesh(`${spec.name}_barrel`, barrelGeo, matMetal);
    barrel.position.set(spec.len * 0.34, spec.h * 0.14, 0);
    gGroup.add(barrel);
    barrelGeo.dispose();

    const gripGeo = makeRoundedBox(0.038 * S, 0.082 * S, 0.034 * S, 0.008 * S, 1, 2.6);
    const grip = makeMesh(`${spec.name}_grip`, gripGeo, matTrim);
    grip.position.set(-spec.len * 0.14, -spec.h * 0.62, 0);
    grip.rotation.z = -0.22;
    gGroup.add(grip);
    gripGeo.dispose();

    const cellGeo = makeRoundedBox(spec.len * 0.22, spec.h * 0.32, 0.052 * S, 0.006 * S, 1, 2.4);
    const cell = makeMesh(`${spec.name}_cell`, cellGeo, matEmissive, false);
    cell.position.set(spec.len * 0.04, 0, 0);
    gGroup.add(cell);
    cellGeo.dispose();

    if (spec.stock) {
      const stockGeo = makeRoundedBox(spec.len * 0.28, spec.h * 0.72, 0.038 * S, 0.010 * S, 1, 2.6);
      const stock = makeMesh(`${spec.name}_stock`, stockGeo, matTrim);
      stock.position.set(-spec.len * 0.36, -spec.h * 0.08, 0);
      gGroup.add(stock);
      stockGeo.dispose();
    }
    if (spec.scope) {
      const scopeGeo = makeRoundedBox(spec.len * 0.24, 0.030 * S, 0.028 * S, 0.008 * S, 1, 2.4);
      const scope = makeMesh(`${spec.name}_optic`, scopeGeo, matBrass);
      scope.position.set(-spec.len * 0.02, spec.h * 0.64, 0);
      gGroup.add(scope);
      scopeGeo.dispose();
    }
  }
  shelfGeo.dispose();
  pegPinGeo.dispose();

  // 4. Articulated Armored Display Door (door_l_pivot on Left Outer Edge)
  const doorHingeX = L.dispLeftX + 0.016 * S;
  const doorCenterY = L.midDeckY + L.upperH * 0.5;
  const doorHingeZ = L.kioskD * 0.5 + 0.016 * S;
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, doorCenterY, doorHingeZ], {
    role: 'display_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.45, 0] });

  const doorW = L.dispW - 0.024 * S;
  const doorH = L.upperH - 0.032 * S;
  const railT = 0.042 * S;
  const doorD = 0.028 * S;

  const railVGeo = bakeConvexEdgeHighlight(makeRoundedBox(railT, doorH, doorD, 0.008 * S, 1, 2.8));
  const railHGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW - railT * 2 + 0.008 * S, railT, doorD, 0.008 * S, 1, 2.8));

  const doorRailL = makeMesh('kiosk_door_rail_l', railVGeo, matTrim);
  doorRailL.position.set(railT * 0.5, 0, 0);
  doorLOffset.add(doorRailL);

  const doorRailR = makeMesh('kiosk_door_rail_r', railVGeo, matTrim);
  doorRailR.position.set(doorW - railT * 0.5, 0, 0);
  doorLOffset.add(doorRailR);

  const doorRailT = makeMesh('kiosk_door_rail_t', railHGeo, matTrim);
  doorRailT.position.set(doorW * 0.5, doorH * 0.5 - railT * 0.5, 0);
  doorLOffset.add(doorRailT);

  const doorRailB = makeMesh('kiosk_door_rail_b', railHGeo, matTrim);
  doorRailB.position.set(doorW * 0.5, -doorH * 0.5 + railT * 0.5, 0);
  doorLOffset.add(doorRailB);
  railVGeo.dispose();
  railHGeo.dispose();

  const glassGeo = makeRoundedBox(doorW - railT * 1.9, doorH - railT * 1.9, 0.010 * S, 0.003 * S, 1, 2.4);
  const doorGlass = markNamedPart(makeMesh('kiosk_door_glass', glassGeo, matGlass, false));
  doorGlass.position.set(doorW * 0.5, 0, 0);
  doorLOffset.add(doorGlass);
  glassGeo.dispose();

  const doorHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.18 * S, 0.036 * S, 0.008 * S, 1, 2.6));
  const doorHandle = makeMesh('kiosk_door_handle', doorHandleGeo, matBrass);
  doorHandle.position.set(doorW - railT * 0.5, -0.02 * S, doorD * 0.5 + 0.016 * S);
  doorLOffset.add(doorHandle);
  doorHandleGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.075 * S, 10);
  for (const hy of [-doorH * 0.34, doorH * 0.34]) {
    const knuckle = makeMesh(`kiosk_door_hinge_${hy > 0 ? 'top' : 'bot'}`, hingeKnuckleGeo, matMetal);
    knuckle.position.set(0, hy, 0);
    doorLOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // 5. Upper Right Payment & Tactical Terminal Column (Stepped +Z by ctrlStepZ)
  const ctrlD = L.kioskD + L.ctrlStepZ;
  const ctrlGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlW, L.upperH, ctrlD, 0.018 * S, {
    segments: 2, smoothness: L.smoothVal
  }));
  const ctrlMesh = markNamedPart(makeMesh('kiosk_control_column', ctrlGeo, matTrim));
  ctrlMesh.position.set(L.ctrlCenterX, L.midDeckY + L.upperH * 0.5, L.ctrlStepZ * 0.5);
  animGroup.add(ctrlMesh);
  ctrlGeo.dispose();

  // Center Reveal Mullion Bridge (closes seam gap with zero coplanar overlap)
  const mullionGeo = makeRoundedBox(L.seamGap + 0.020 * S, L.upperH - 0.024 * S, L.kioskD - 0.04 * S, 0.006 * S, 1, 2.6);
  const mullion = makeMesh('kiosk_center_mullion', mullionGeo, matMetal);
  mullion.position.set(L.dispLeftX + L.dispW + L.seamGap * 0.5, L.midDeckY + L.upperH * 0.5, 0);
  animGroup.add(mullion);
  mullionGeo.dispose();

  // Recessed UI Screen Bezel & Tactile Terminal Controls
  const ctrlFrontZ = L.kioskD * 0.5 + L.ctrlStepZ;
  const bezelW = L.ctrlW - 0.048 * S;
  const bezelH = 0.32 * S;
  const bezelD = 0.042 * S;
  const bezelGeo = makeRecessedPanel(bezelW, bezelH, bezelD, 0.026 * S, 0.022 * S, 0.008 * S, { face: '+z' });
  const bezelMesh = markNamedPart(makeMesh('kiosk_screen_bezel', bezelGeo, matMetal));
  bezelMesh.position.set(L.ctrlCenterX, L.midDeckY + L.upperH * 0.74, ctrlFrontZ + bezelD * 0.5 - 0.010 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const screenPlateGeo = makeRoundedBox(bezelW - 0.056 * S, bezelH - 0.056 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  const screenPlate = makeMesh('kiosk_screen_plate', screenPlateGeo, matInterior, false);
  screenPlate.position.set(L.ctrlCenterX, L.midDeckY + L.upperH * 0.74, ctrlFrontZ + bezelD - 0.028 * S);
  animGroup.add(screenPlate);
  screenPlateGeo.dispose();

  mountSurfaceDecal('kiosk_ui_screen_decal', screenPlate, matUiScreen, [bezelW - 0.064 * S, bezelH - 0.064 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Keypad Grid (3x3 tactile keys)
  const keypadBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(bezelW * 0.88, 0.22 * S, 0.028 * S, 0.008 * S, 1, 2.6));
  const keypadBase = makeMesh('kiosk_keypad_plate', keypadBaseGeo, matMetal);
  keypadBase.position.set(L.ctrlCenterX, L.midDeckY + L.upperH * 0.44, ctrlFrontZ + 0.008 * S);
  animGroup.add(keypadBase);
  keypadBaseGeo.dispose();

  const keyGeo = makeRoundedBox(0.036 * S, 0.032 * S, 0.018 * S, 0.006 * S, 1, 2.6);
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const key = makeMesh(`kiosk_key_${row}_${col}`, keyGeo, (row === 2 && col === 2) ? matEmissive : matBody, false);
      key.position.set(
        L.ctrlCenterX + (col - 1) * 0.054 * S,
        L.midDeckY + L.upperH * 0.44 + (1 - row) * 0.052 * S,
        ctrlFrontZ + 0.024 * S
      );
      animGroup.add(key);
    }
  }
  keyGeo.dispose();

  // Credit Card Reader & Glowing VEND Button
  const readerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.12 * S, 0.034 * S, 0.008 * S, 1, 2.6));
  const reader = makeMesh('kiosk_card_reader', readerGeo, matBrass);
  reader.position.set(L.ctrlCenterX - bezelW * 0.20, L.midDeckY + L.upperH * 0.22, ctrlFrontZ + 0.010 * S);
  animGroup.add(reader);
  readerGeo.dispose();

  const vendBtnGeo = makeLatheProfile([
    [0, 0], [0.038 * S, 0], [0.036 * S, 0.024 * S], [0.026 * S, 0.032 * S], [0, 0.032 * S]
  ], 14);
  const vendBtn = markNamedPart(makeMesh('kiosk_vend_button', vendBtnGeo, matEmissive, false));
  vendBtn.rotation.x = Math.PI * 0.5;
  vendBtn.position.set(L.ctrlCenterX + bezelW * 0.22, L.midDeckY + L.upperH * 0.22, ctrlFrontZ + 0.008 * S);
  animGroup.add(vendBtn);
  vendBtnGeo.dispose();

  // Vertical Neon Trim Strip on Control Column Edge
  const trimStripGeo = makeRoundedBox(0.018 * S, L.upperH * 0.86, 0.018 * S, 0.005 * S, 1, 2.4);
  const trimStrip = makeMesh('kiosk_neon_edge_strip', trimStripGeo, matEmissive, false);
  trimStrip.position.set(L.kioskW * 0.5 - 0.016 * S, L.midDeckY + L.upperH * 0.5, ctrlFrontZ + 0.006 * S);
  animGroup.add(trimStrip);
  trimStripGeo.dispose();

  // 6. Roof Crown & Top-Down HVAC Exhaust Detail
  const roofGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.kioskW + 0.044 * S, L.roofH, L.kioskD + 0.052 * S, 0.020 * S, {
    segments: 2, smoothness: L.smoothVal
  }));
  const roofMesh = markNamedPart(makeMesh('kiosk_roof_crown', roofGeo, matBody));
  roofMesh.position.set(0, L.cabTopY + L.roofH * 0.5, 0.008 * S);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const ventShroudGeo = makeLatheProfile([
    [0, 0], [0.11 * S, 0], [0.105 * S, 0.048 * S], [0.088 * S, 0.056 * S], [0, 0.056 * S]
  ], 14);
  for (const vx of [-L.kioskW * 0.24, L.kioskW * 0.24]) {
    const vent = makeMesh(`kiosk_roof_vent_${vx > 0 ? 'l' : 'r'}`, ventShroudGeo, matTrim);
    vent.position.set(vx, L.roofTopY - 0.008 * S, -L.kioskD * 0.18);
    animGroup.add(vent);
  }
  ventShroudGeo.dispose();

  // 7. Optional Rooftop Marquee Canopy, Beacon & Side Ammo/Antenna Asymmetry
  if (hasCanopySign) {
    const signW = L.kioskW * 0.94;
    const signH = 0.26 * S;
    const signD = 0.20 * S;
    const signY = L.roofTopY + 0.06 * S + signH * 0.5;
    const signZ = L.kioskD * 0.28;

    const marqueeGeo = makeRecessedPanel(signW, signH, signD, 0.024 * S, 0.022 * S, 0.010 * S, { face: '+z' });
    const marqueeMesh = markNamedPart(makeMesh('kiosk_marquee_box', marqueeGeo, matTrim));
    marqueeMesh.position.set(0, signY, signZ);
    animGroup.add(marqueeMesh);
    marqueeGeo.dispose();

    const marqueeFaceGeo = makeRoundedBox(signW - 0.056 * S, signH - 0.056 * S, 0.012 * S, 0.004 * S, 1, 2.4);
    const marqueeFace = makeMesh('kiosk_marquee_face', marqueeFaceGeo, matInterior, false);
    marqueeFace.position.set(0, signY, signZ + signD * 0.5 - 0.018 * S);
    animGroup.add(marqueeFace);
    marqueeFaceGeo.dispose();

    mountSurfaceDecal('kiosk_marquee_decal', marqueeFace, matMarqueeDecal, [signW - 0.064 * S, signH - 0.064 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    for (const sx of [-signW * 0.36, signW * 0.36]) {
      makeStrutBetween(
        `kiosk_marquee_strut_${sx > 0 ? 'l' : 'r'}`,
        [sx, L.roofTopY - 0.012 * S, signZ - 0.02 * S],
        [sx, signY - signH * 0.5 + 0.015 * S, signZ - 0.02 * S],
        0.024 * S,
        matMetal,
        { parent: animGroup, embed: 0.012 * S }
      );
    }

    // Asymmetric Corner Beacon + Telemetry Mast Antenna on -X Flank
    const beaconBaseGeo = makeLatheProfile([
      [0, 0], [0.052 * S, 0], [0.044 * S, 0.036 * S], [0, 0.036 * S]
    ], 12);
    const beaconBase = makeMesh('kiosk_beacon_base', beaconBaseGeo, matBrass);
    beaconBase.position.set(L.kioskW * 0.38, L.roofTopY - 0.006 * S, -L.kioskD * 0.24);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconDomeGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.034 * S, 0.042 * S], [0.022 * S, 0.068 * S], [0, 0.074 * S]
    ], 12);
    const beaconDome = makeMesh('kiosk_beacon_dome', beaconDomeGeo, matEmissive, false);
    beaconDome.position.set(L.kioskW * 0.38, L.roofTopY + 0.026 * S, -L.kioskD * 0.24);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    // Side Tactical Telemetry Antenna & Bolted Utility Pod (-X side)
    const podW = 0.14 * S;
    const podH = 0.42 * S;
    const podD = 0.32 * S;
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(podW, podH, podD, 0.016 * S, 1, 2.6));
    const podMesh = markNamedPart(makeMesh('kiosk_side_utility_pod', podGeo, matBrass));
    podMesh.position.set(-L.kioskW * 0.5 - podW * 0.5 + 0.018 * S, L.midDeckY + L.upperH * 0.58, -0.04 * S);
    animGroup.add(podMesh);
    podGeo.dispose();

    const mastGeo = makeTaperedTube(
      [
        [-L.kioskW * 0.5 - podW * 0.48, L.midDeckY + L.upperH * 0.58 + podH * 0.46, -0.04 * S],
        [-L.kioskW * 0.5 - podW * 0.48, L.roofTopY + 0.44 * S, -0.04 * S]
      ],
      [0.016 * S, 0.007 * S],
      8, 8
    );
    const mastMesh = makeMesh('kiosk_antenna_mast', mastGeo, matMetal);
    animGroup.add(mastMesh);
    mastGeo.dispose();

    const tipBall = makeMesh('kiosk_antenna_tip', new THREE.SphereGeometry(0.018 * S, 8, 6), matEmissive, false);
    tipBall.position.set(-L.kioskW * 0.5 - podW * 0.48, L.roofTopY + 0.445 * S, -0.04 * S);
    animGroup.add(tipBall);
  }

  // 8. Back-3/4 Polish: Rear Radiator Louver Bay, Armored Conduits & Service Hatch (-Z)
  const rearZ = -L.kioskD * 0.5;
  const radW = L.kioskW * 0.62;
  const radH = 0.48 * S;
  const radD = 0.056 * S;
  const radGeo = makeRecessedPanel(radW, radH, radD, 0.032 * S, 0.032 * S, 0.010 * S, { face: '-z' });
  const radMesh = markNamedPart(makeMesh('kiosk_rear_radiator', radGeo, matTrim));
  radMesh.position.set(-L.kioskW * 0.10, L.midDeckY + L.upperH * 0.64, rearZ - radD * 0.5 + 0.014 * S);
  animGroup.add(radMesh);
  radGeo.dispose();

  const finGeo = makeRoundedBox(radW - 0.072 * S, 0.018 * S, 0.026 * S, 0.004 * S, 1, 2.4);
  for (let f = 0; f < 6; f++) {
    const fin = makeMesh(`kiosk_radiator_fin_${f + 1}`, finGeo, matMetal);
    fin.position.set(
      -L.kioskW * 0.10,
      L.midDeckY + L.upperH * 0.64 - radH * 0.34 + f * (radH * 0.68 / 5),
      rearZ - radD * 0.58
    );
    fin.rotation.x = 0.28;
    animGroup.add(fin);
  }
  finGeo.dispose();

  const hatchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.24 * S, 0.16 * S], [0.24 * S, 0.16 * S], [0.24 * S, -0.16 * S], [-0.24 * S, -0.16 * S]],
    0.026 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1 }
  ));
  const hatchMesh = makeMesh('kiosk_rear_service_hatch', hatchGeo, matMetal);
  hatchMesh.position.set(0, L.plinthTopY + L.lowerH * 0.52, rearZ - 0.010 * S);
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  const pipeGeo = makeTaperedTube(
    [
      [L.kioskW * 0.32, L.plinthTopY + 0.12 * S, rearZ + 0.015 * S],
      [L.kioskW * 0.32, L.plinthTopY + 0.12 * S, rearZ - 0.055 * S],
      [L.kioskW * 0.32, L.cabTopY - 0.14 * S, rearZ - 0.055 * S],
      [L.kioskW * 0.32, L.cabTopY - 0.14 * S, rearZ + 0.015 * S]
    ],
    0.022 * S,
    14, 10
  );
  const pipeMesh = makeMesh('kiosk_rear_power_conduit', pipeGeo, matBrass);
  animGroup.add(pipeMesh);
  pipeGeo.dispose();

  // Heavy Corner Armor Brackets & Chunky Rivets on Cabinet Corners
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.095 * S, 0.048 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const cy of [L.plinthTopY + 0.06 * S, L.cabTopY - 0.06 * S]) {
      const brk = makeMesh(`kiosk_corner_guard_${sx > 0 ? 'l' : 'r'}_${cy > L.midDeckY ? 't' : 'b'}`, cornerGeo, matMetal);
      brk.position.set(sx * (L.kioskW * 0.5 - 0.012 * S), cy, -L.kioskD * 0.5 + 0.012 * S);
      animGroup.add(brk);
    }
  }
  cornerGeo.dispose();

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.plinthTopY + L.chuteBorder + 0.08 * S, L.kioskD * 0.5 - L.chuteRecessD * 0.45], [0, 0, 0], {
    accepts: ['weapon_ranged', 'pickup', 'prop_small']
  });
  for (let i = 0; i < 3; i++) {
    addSocket(`slot_${i + 1}`, animGroup, [L.dispCenterX, tierYs[i] + 0.01 * S, backWallZ + 0.11 * S], [0, 0, 0], {
      accepts: ['weapon_ranged', 'weapon_melee', 'pickup']
    });
  }
  addSocket('top_stack', animGroup, [0, L.roofTopY + L.canopyH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, lowerMesh, dispMesh, ctrlMesh, roofMesh], {
    name: 'col_kiosk_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorLOffset, {
    name: 'col_display_door',
    type: 'box',
    parentNode: doorLOffset,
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