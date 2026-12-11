// Asset: stylized_vending_machine | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (door_l_pivot, flap_pivot, lever_pivot)
// Style: vinyl_chibi retro-modern Japanese street beverage vending machine

export const meta = {
  id: 'stylized_vending_machine',
  name: 'Stylized Vending Machine',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'illuminated_signage', 'customizable_colorway'],
  sceneTags: ['vending', 'machine', 'retro_tech', 'street', 'beverage', 'prop', 'arcade'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower pickup dispenser bay for dispensed drink cans or small pickups',
    top_stack: 'Top surface of the vending machine for stacking crates, signage, or small props',
    slot_1: 'Center of middle illuminated display shelf for featured beverage or collectible'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tokyo_cherry',
      options: ['tokyo_cherry', 'mint_soda', 'cyber_midnight']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    machineWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.86,
      max: 1.24,
      step: 0.06
    },
    hasTopSignboard: {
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
      min: 0.75,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tokyo Cherry Classic',
      values: { colorway: 'tokyo_cherry', accentColor: '', machineWidth: 1.04, hasTopSignboard: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Mini',
      values: { colorway: 'mint_soda', accentColor: '', machineWidth: 0.86, hasTopSignboard: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Restock Service',
      values: { colorway: 'tokyo_cherry', accentColor: '', machineWidth: 1.24, hasTopSignboard: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Cyber Midnight Neon',
      values: { colorway: 'cyber_midnight', accentColor: '#00E5FF', machineWidth: 1.08, hasTopSignboard: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Flat-Top Mint Dispenser',
      values: { colorway: 'mint_soda', accentColor: '#FF9E2C', machineWidth: 1.18, hasTopSignboard: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_arcade_cabinet',
    'street_recycling_bin',
    'neon_drink_sign',
    'coin_changer_kiosk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tokyo_cherry', 'mint_soda', 'cyber_midnight'], 'tokyo_cherry');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const machineWidth = clamp(options.machineWidth, 0.86, 1.24, 1.04);
  const hasTopSignboard = options.hasTopSignboard !== undefined ? Boolean(options.hasTopSignboard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, machineWidth, hasTopSignboard, openAmount, nightMode, scale: scaleVal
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
    tokyo_cherry: {
      body: '#D64550',
      secondary: '#F4EFE6',
      trim: '#38404B',
      metal: '#B8C4D0',
      rubber: '#2B3038',
      glow: '#FF9E2C',
      stripe: '#FFF6E5'
    },
    mint_soda: {
      body: '#4DB6AC',
      secondary: '#FFF6E5',
      trim: '#2F454A',
      metal: '#C2CED8',
      rubber: '#263238',
      glow: '#00E5FF',
      stripe: '#FF8A80'
    },
    cyber_midnight: {
      body: '#2B3548',
      secondary: '#5B697D',
      trim: '#1E242E',
      metal: '#AEB9C6',
      rubber: '#1A1E24',
      glow: '#FF3B6B',
      stripe: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tokyo_cherry;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyW = machineWidth * S;
  const bodyD = 0.72 * S;
  const footH = 0.065 * S;
  const plinthH = 0.092 * S;
  const plinthTopY = footH + plinthH;
  const lowerH = 0.56 * S;
  const upperH = 1.14 * S;
  const upperY0 = plinthTopY + lowerH;
  const crownH = 0.068 * S;
  const crownY0 = upperY0 + upperH;
  const crownTopY = crownY0 + crownH;
  const displayW = bodyW * 0.69;
  const ctrlW = bodyW - displayW;
  const displayCenterX = -bodyW * 0.5 + displayW * 0.5;
  const ctrlCenterX = -bodyW * 0.5 + displayW + ctrlW * 0.5;
  const displayRecessD = 0.28 * S;
  const displayBorder = 0.056 * S;
  const pickupRecessD = 0.24 * S;
  const pickupBorder = 0.082 * S;
  const frontZ = bodyD * 0.5;
  const marqueeH = 0.24 * S;
  const marqueeGap = 0.042 * S;
  const cansPerShelf = Math.max(3, Math.min(5, Math.round(machineWidth * 3.8)));
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, bodyW, bodyD, footH, plinthH, plinthTopY, lowerH, upperH, upperY0,
    crownH, crownY0, crownTopY, displayW, ctrlW, displayCenterX, ctrlCenterX,
    displayRecessD, displayBorder, pickupRecessD, pickupBorder, frontZ,
    marqueeH, marqueeGap, cansPerShelf, smoothness, hasTopSignboard
  });

  const matBody = makeMat('mat_vend_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.18
  });
  const matSecondary = makeMat('mat_vend_secondary', 'secondary_trim', {
    color: pal.secondary, roughness: 0.46, metalness: 0.04
  });
  const matTrim = makeMat('mat_vend_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.62, metalness: 0.10,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.22
  });
  const matMetal = makeMat('mat_vend_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', normalScale: 0.16
  });
  const matRubber = makeMat('mat_vend_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.28
  });
  const matStripe = makeMat('mat_vend_stripe', 'cloth_accent', {
    color: pal.stripe, roughness: 0.48, metalness: 0.04
  });
  const matGlass = makeMat('mat_vend_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_vend_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matCanBerry = makeMat('mat_can_berry', 'primary_surface', { color: '#E84855', roughness: 0.30, metalness: 0.28, hdrMetalness: 0.52 });
  const matCanCitrus = makeMat('mat_can_citrus', 'primary_surface', { color: '#F9A825', roughness: 0.30, metalness: 0.28, hdrMetalness: 0.52 });
  const matCanSoda = makeMat('mat_can_soda', 'primary_surface', { color: '#29B6F6', roughness: 0.30, metalness: 0.28, hdrMetalness: 0.52 });
  const matCanMatcha = makeMat('mat_can_matcha', 'primary_surface', { color: '#56A846', roughness: 0.32, metalness: 0.24, hdrMetalness: 0.46 });
  const canMats = [matCanBerry, matCanCitrus, matCanSoda, matCanMatcha];

  const matScreenDecal = makeCanvasDecal('mat_vend_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#14202E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ICE COLD', w * 0.5, h * 0.44, w - 36);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.fillText('120 CR', w * 0.5, h * 0.78, w - 36);
  }, {
    width: 256, height: 128, roughness: 0.22, metalness: 0.08, transparent: false,
    emissive: '#38BDF8', emissiveIntensity: nightMode ? 0.95 : 0.25,
    dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.25,
    nightEmissive: '#38BDF8', nightEmissiveIntensity: 0.95
  });

  const matBackplateDecal = makeCanvasDecal('mat_vend_backplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F3EA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6EEF5';
    for (let i = 0; i < 6; i++) {
      ctx2d.fillRect(0, i * (h / 6), w, h / 12);
    }
    ctx2d.fillStyle = '#D64550';
    ctx2d.fillRect(0, 0, w, 46);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FRESH DRINKS', w * 0.5, 32, w - 32);
  }, {
    width: 256, height: 384, roughness: 0.44, metalness: 0.04, transparent: false,
    emissive: '#FFF6E5', emissiveIntensity: nightMode ? 0.55 : 0.08,
    dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.08,
    nightEmissive: '#FFF6E5', nightEmissiveIntensity: 0.55
  });

  const matPushDecal = makeCanvasDecal('mat_vend_push_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#26303B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFCA3A';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PUSH', w * 0.5, h * 0.64, w - 32);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.20, transparent: false });

  const matMarqueeDecal = makeCanvasDecal('mat_vend_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D64550';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#FFCA3A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 50px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FIZZ POP 24H', w * 0.5, h * 0.66, w - 64);
  }, {
    width: 512, height: 128, roughness: 0.24, metalness: 0.06, transparent: false,
    emissive: '#FFF0D6', emissiveIntensity: nightMode ? 1.05 : 0.16,
    dayEmissive: '#FFF0D6', dayEmissiveIntensity: 0.16,
    nightEmissive: '#FFF0D6', nightEmissiveIntensity: 1.05
  });

  const matSideSticker = makeCanvasDecal('mat_vend_side_sticker', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2B3548';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B3548';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('24H', w * 0.5, h * 0.48, w * 0.72);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('COLD', w * 0.5, h * 0.72, w * 0.72);
  }, { width: 192, height: 192, roughness: 0.36, metalness: 0.04, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tokyo_cherry;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vend_body) matByName.mat_vend_body.color.set(p.body);
    if (matByName.mat_vend_secondary) matByName.mat_vend_secondary.color.set(p.secondary);
    if (matByName.mat_vend_trim) matByName.mat_vend_trim.color.set(p.trim);
    if (matByName.mat_vend_metal) matByName.mat_vend_metal.color.set(p.metal);
    if (matByName.mat_vend_rubber) matByName.mat_vend_rubber.color.set(p.rubber);
    if (matByName.mat_vend_stripe) matByName.mat_vend_stripe.color.set(p.stripe);
    if (matByName.mat_vend_glow) {
      matByName.mat_vend_glow.color.set(gHex);
      setDayEmissive(matByName.mat_vend_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_vend_glow, gHex, 1.45);
    }
    if (matByName.mat_vend_screen_decal) {
      setDayEmissive(matByName.mat_vend_screen_decal, '#38BDF8', 0.25);
      setNightEmissive(matByName.mat_vend_screen_decal, '#38BDF8', 0.95);
    }
    if (matByName.mat_vend_backplate_decal) {
      setDayEmissive(matByName.mat_vend_backplate_decal, '#FFF6E5', 0.08);
      setNightEmissive(matByName.mat_vend_backplate_decal, '#FFF6E5', 0.55);
    }
    if (matByName.mat_vend_marquee_decal) {
      setDayEmissive(matByName.mat_vend_marquee_decal, '#FFF0D6', 0.16);
      setNightEmissive(matByName.mat_vend_marquee_decal, '#FFF0D6', 1.05);
    }
  });

  // 1. Leveling feet & recessed kick-plate plinth
  const rFoot = 0.044 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot, 0], [rFoot, L.footH * 0.45],
    [rFoot * 0.65, L.footH * 0.55], [rFoot * 0.65, L.footH + 0.015 * S], [0, L.footH + 0.015 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`vend_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.10 * S), 0, sz * (L.bodyD * 0.5 - 0.10 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.048 * S, L.plinthH + 0.012 * S, L.bodyD - 0.048 * S, 0.014 * S, 2, L.smoothness));
  const plinthMesh = markNamedPart(makeMesh('vend_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Lower Cabinet Module with True Recessed Pickup Bay (+Z)
  const lowerGeo = makeRecessedPanel(L.bodyW, L.lowerH, L.bodyD, L.pickupBorder, L.pickupRecessD, 0.020 * S, { face: '+z' });
  const lowerMesh = markNamedPart(makeMesh('vend_lower_cabinet', lowerGeo, matBody));
  lowerMesh.position.set(0, L.plinthTopY + L.lowerH * 0.5, 0);
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  const pickupBayW = L.bodyW - L.pickupBorder * 2 - 0.012 * S;
  const pickupBayH = L.lowerH - L.pickupBorder * 2 - 0.012 * S;
  const pickupFloorY = L.plinthTopY + L.pickupBorder + 0.008 * S;
  const pickupBackZ = L.frontZ - L.pickupRecessD + 0.010 * S;

  const pickupLinerGeo = makeRoundedBox(pickupBayW, 0.016 * S, L.pickupRecessD - 0.024 * S, 0.004 * S, 1, 2.5);
  const pickupLiner = makeMesh('vend_pickup_liner', pickupLinerGeo, matTrim);
  pickupLiner.position.set(0, pickupFloorY + 0.004 * S, L.frontZ - L.pickupRecessD * 0.5);
  animGroup.add(pickupLiner);
  pickupLinerGeo.dispose();

  const flapHingeY = L.plinthTopY + L.lowerH - L.pickupBorder - 0.010 * S;
  const flapHingeZ = L.frontZ - 0.036 * S;
  const flapPivot = markNamedPart(mountPivotAtLocal('flap_pivot', animGroup, [0, flapHingeY, flapHingeZ], {
    role: 'dispenser_flap',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 0] },
    defaultOpenRatio: openAmount
  }));
  const flapOffset = makeOffsetGroup(flapPivot, 'flap_open_offset', { rot: [-openAmount * 0.82, 0, 0] });

  const flapH = pickupBayH * 0.84;
  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(pickupBayW - 0.016 * S, flapH, 0.018 * S, 0.006 * S, 2, 2.6));
  const flapMesh = markNamedPart(makeMesh('vend_pickup_flap', flapGeo, matMetal));
  flapMesh.position.set(0, -flapH * 0.5, 0);
  flapOffset.add(flapMesh);
  flapGeo.dispose();

  mountSurfaceDecal('vend_push_label', flapMesh, matPushDecal, [pickupBayW * 0.42, flapH * 0.44], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: flapOffset
  });

  // 3. Upper Left Display Bay (True Hollow Recessed Cavity) + Right Control Column
  const upperDisplayGeo = makeRecessedPanel(L.displayW, L.upperH, L.bodyD, L.displayBorder, L.displayRecessD, 0.020 * S, { face: '+z' });
  const upperDisplayMesh = markNamedPart(makeMesh('vend_display_bay', upperDisplayGeo, matBody));
  upperDisplayMesh.position.set(L.displayCenterX, L.upperY0 + L.upperH * 0.5, 0);
  animGroup.add(upperDisplayMesh);
  upperDisplayGeo.dispose();

  const ctrlColGeo = makeRoundedBox(L.ctrlW, L.upperH, L.bodyD - 0.014 * S, 0.018 * S, 2, L.smoothness);
  const ctrlColMesh = markNamedPart(makeMesh('vend_control_column', ctrlColGeo, matSecondary));
  ctrlColMesh.position.set(L.ctrlCenterX, L.upperY0 + L.upperH * 0.5, 0);
  animGroup.add(ctrlColMesh);
  ctrlColGeo.dispose();

  const seamX = -L.bodyW * 0.5 + L.displayW;
  const dividerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.upperH + 0.008 * S, 0.028 * S, 0.006 * S, 1, 2.8));
  const dividerMesh = makeMesh('vend_vertical_mullion', dividerGeo, matMetal);
  dividerMesh.position.set(seamX, L.upperY0 + L.upperH * 0.5, L.frontZ + 0.004 * S);
  animGroup.add(dividerMesh);
  dividerGeo.dispose();

  const waistTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.014 * S, 0.024 * S, L.bodyD + 0.014 * S, 0.008 * S, 1, 2.8));
  const waistTrim = makeMesh('vend_waist_trim', waistTrimGeo, matMetal);
  waistTrim.position.set(0, L.upperY0, 0);
  animGroup.add(waistTrim);
  waistTrimGeo.dispose();

  // Interior Display Backplate & Shelves + Drink Cans/Bottles
  const innerDispW = L.displayW - L.displayBorder * 2 - 0.012 * S;
  const innerDispH = L.upperH - L.displayBorder * 2 - 0.012 * S;
  const dispBackZ = L.frontZ - L.displayRecessD + 0.008 * S;

  const backplateGeo = makeRoundedBox(innerDispW, innerDispH, 0.014 * S, 0.004 * S, 1, 2.5);
  const backplateMesh = makeMesh('vend_display_backplate', backplateGeo, matSecondary);
  backplateMesh.position.set(L.displayCenterX, L.upperY0 + L.upperH * 0.5, dispBackZ);
  animGroup.add(backplateMesh);
  backplateGeo.dispose();

  mountSurfaceDecal('vend_display_backdrop_graphic', backplateMesh, matBackplateDecal, [innerDispW * 0.94, innerDispH * 0.94], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const shelfCount = 3;
  const shelfThick = 0.020 * S;
  const shelfD = L.displayRecessD - 0.055 * S;
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerDispW - 0.008 * S, shelfThick, shelfD, 0.005 * S, 1, 2.6));
  const ledStripGeo = makeRoundedBox(innerDispW - 0.028 * S, 0.009 * S, 0.010 * S, 0.003 * S, 1, 2.4);

  const rCan = 0.031 * S;
  const canH = 0.118 * S;
  const canGeo = makeLatheProfile([
    [0, 0], [rCan * 0.88, 0], [rCan, 0.010 * S],
    [rCan, canH - 0.016 * S], [rCan * 0.84, canH - 0.004 * S], [rCan * 0.84, canH], [0, canH]
  ], 10);

  const rBottle = 0.032 * S;
  const bottleH = 0.158 * S;
  const bottleGeo = makeLatheProfile([
    [0, 0], [rBottle * 0.86, 0], [rBottle, 0.014 * S],
    [rBottle, bottleH * 0.58], [rBottle * 0.42, bottleH * 0.82],
    [rBottle * 0.42, bottleH - 0.014 * S], [rBottle * 0.48, bottleH - 0.012 * S],
    [rBottle * 0.48, bottleH], [0, bottleH]
  ], 10);

  let midShelfCenterY = L.upperY0 + L.upperH * 0.5;
  for (let si = 0; si < shelfCount; si++) {
    const shelfY = L.upperY0 + L.displayBorder + 0.08 * S + si * (innerDispH * 0.31);
    if (si === 1) midShelfCenterY = shelfY + shelfThick * 0.5;
    const shelfMesh = makeMesh(`vend_shelf_${si + 1}`, shelfGeo, matMetal);
    shelfMesh.position.set(L.displayCenterX, shelfY, dispBackZ + shelfD * 0.5 + 0.006 * S);
    animGroup.add(shelfMesh);

    const ledBar = makeMesh(`vend_shelf_led_${si + 1}`, ledStripGeo, matGlow, false);
    ledBar.position.set(L.displayCenterX, shelfY, dispBackZ + shelfD + 0.008 * S);
    animGroup.add(ledBar);

    const spanW = innerDispW - 0.09 * S;
    for (let ci = 0; ci < L.cansPerShelf; ci++) {
      const u = L.cansPerShelf > 1 ? ci / (L.cansPerShelf - 1) - 0.5 : 0;
      const cx = L.displayCenterX + u * spanW;
      const isBottle = si === 0;
      const itemMat = canMats[(si * 2 + ci) % canMats.length];
      const itemMesh = makeMesh(`vend_drink_s${si + 1}_${ci + 1}`, isBottle ? bottleGeo : canGeo, itemMat);
      itemMesh.position.set(cx, shelfY + shelfThick * 0.5, dispBackZ + shelfD * 0.56);
      animGroup.add(itemMesh);
    }
  }
  shelfGeo.dispose();
  ledStripGeo.dispose();

  // Dispensed drink can resting inside the lower pickup bay
  const dispensedCan = markNamedPart(makeMesh('vend_dispensed_can', canGeo, matCanCitrus));
  dispensedCan.rotation.z = Math.PI * 0.5;
  dispensedCan.position.set(0.06 * S, pickupFloorY + 0.012 * S + rCan, pickupBackZ + 0.095 * S);
  animGroup.add(dispensedCan);
  canGeo.dispose();
  bottleGeo.dispose();

  // 4. Hinged Front Glass Display Service Door (door_l_pivot — Mandatory Hinge Baseline)
  const doorHingeX = L.displayCenterX - L.displayW * 0.5 + 0.018 * S;
  const doorHingeY = L.upperY0 + L.upperH * 0.5;
  const doorHingeZ = L.frontZ + 0.010 * S;
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, doorHingeY, doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, -openAmount * 1.35, 0] });

  const doorW = L.displayW - 0.036 * S;
  const doorH = L.upperH - 0.036 * S;
  const frameThick = 0.036 * S;
  const doorDepth = 0.024 * S;

  const hRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, frameThick, doorDepth, 0.006 * S, 1, 2.8));
  const vRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameThick, doorH - frameThick * 2 + 0.004 * S, doorDepth - 0.004 * S, 0.005 * S, 1, 2.8));

  const topRail = makeMesh('vend_door_rail_top', hRailGeo, matMetal);
  topRail.position.set(doorW * 0.5, doorH * 0.5 - frameThick * 0.5, doorDepth * 0.5);
  doorOffset.add(topRail);

  const botRail = makeMesh('vend_door_rail_bot', hRailGeo, matMetal);
  botRail.position.set(doorW * 0.5, -doorH * 0.5 + frameThick * 0.5, doorDepth * 0.5);
  doorOffset.add(botRail);

  const leftRail = makeMesh('vend_door_rail_l', vRailGeo, matMetal);
  leftRail.position.set(frameThick * 0.5, 0, doorDepth * 0.5);
  doorOffset.add(leftRail);

  const rightRail = makeMesh('vend_door_rail_r', vRailGeo, matMetal);
  rightRail.position.set(doorW - frameThick * 0.5, 0, doorDepth * 0.5);
  doorOffset.add(rightRail);

  hRailGeo.dispose();
  vRailGeo.dispose();

  const glassGeo = makeRoundedBox(doorW - frameThick * 2 + 0.008 * S, doorH - frameThick * 2 + 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  const glassMesh = markNamedPart(makeMesh('vend_door_glass', glassGeo, matGlass, false));
  glassMesh.position.set(doorW * 0.5, 0, doorDepth * 0.5);
  doorOffset.add(glassMesh);
  glassGeo.dispose();

  const doorHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.14 * S, 0.026 * S, 0.006 * S, 1, 2.8));
  const doorHandle = markNamedPart(makeMesh('vend_door_handle', doorHandleGeo, matTrim));
  doorHandle.position.set(doorW - frameThick * 0.45, -0.02 * S, doorDepth + 0.010 * S);
  doorOffset.add(doorHandle);
  doorHandleGeo.dispose();

  const rHinge = 0.012 * S;
  const hingeGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.056 * S, 8);
  for (const [hi, hy] of [[1, doorH * 0.34], [2, -doorH * 0.34]]) {
    const hingePin = makeMesh(`vend_door_hinge_${hi}`, hingeGeo, matTrim);
    hingePin.position.set(0, hy, 0.004 * S);
    doorOffset.add(hingePin);
  }
  hingeGeo.dispose();

  // 5. Right Control Column Hardware (Display Screen, Keypad, Coin Slot, Return Lever, NFC Pad)
  const ctrlFrontZ = L.frontZ - 0.007 * S;
  const screenW = L.ctrlW - 0.052 * S;
  const screenH = 0.14 * S;
  const screenBezelGeo = makeRecessedPanel(screenW, screenH, 0.032 * S, 0.014 * S, 0.014 * S, 0.006 * S, { face: '+z' });
  const screenBezel = markNamedPart(makeMesh('vend_ctrl_screen_bezel', screenBezelGeo, matTrim));
  screenBezel.position.set(L.ctrlCenterX, L.upperY0 + L.upperH - 0.15 * S, ctrlFrontZ + 0.008 * S);
  animGroup.add(screenBezel);
  screenBezelGeo.dispose();

  mountSurfaceDecal('vend_ctrl_screen_decal', screenBezel, matScreenDecal, [screenW - 0.032 * S, screenH - 0.032 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.014 * S,
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const keypadBaseGeo = makeRoundedBox(screenW, 0.25 * S, 0.022 * S, 0.008 * S, 1, 2.6);
  const keypadBase = makeMesh('vend_keypad_plate', keypadBaseGeo, matTrim);
  keypadBase.position.set(L.ctrlCenterX, L.upperY0 + L.upperH * 0.62, ctrlFrontZ + 0.006 * S);
  animGroup.add(keypadBase);
  keypadBaseGeo.dispose();

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.028 * S, 0.016 * S, 0.006 * S, 1, 2.8));
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 2; col++) {
      const btn = makeMesh(`vend_btn_${row * 2 + col + 1}`, btnGeo, (row === 0 && col === 0) ? matGlow : matMetal, false);
      btn.position.set(
        L.ctrlCenterX + (col === 0 ? -0.042 * S : 0.042 * S),
        L.upperY0 + L.upperH * 0.68 - row * 0.056 * S,
        ctrlFrontZ + 0.019 * S
      );
      animGroup.add(btn);
    }
  }
  btnGeo.dispose();

  // Coin Acceptor Plate & Articulated Coin Return Lever (lever_pivot)
  const coinPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(screenW * 0.86, 0.15 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const coinPlate = makeMesh('vend_coin_plate', coinPlateGeo, matMetal);
  coinPlate.position.set(L.ctrlCenterX, L.upperY0 + L.upperH * 0.36, ctrlFrontZ + 0.008 * S);
  animGroup.add(coinPlate);
  coinPlateGeo.dispose();

  const coinSlotGeo = makeRoundedBox(0.012 * S, 0.048 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  const coinSlot = makeMesh('vend_coin_slot', coinSlotGeo, matRubber);
  coinSlot.position.set(L.ctrlCenterX + 0.034 * S, L.upperY0 + L.upperH * 0.37, ctrlFrontZ + 0.018 * S);
  animGroup.add(coinSlot);
  coinSlotGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [
    L.ctrlCenterX - 0.034 * S, L.upperY0 + L.upperH * 0.37, ctrlFrontZ + 0.018 * S
  ], {
    role: 'coin_return_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 35] }
  }));
  const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.038 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  const leverMesh = makeMesh('vend_coin_return_lever', leverGeo, matBody);
  leverMesh.position.set(0, -0.012 * S, 0.008 * S);
  leverPivot.add(leverMesh);
  leverGeo.dispose();

  const coinCupGeo = makeRecessedPanel(screenW * 0.72, 0.095 * S, 0.032 * S, 0.014 * S, 0.022 * S, 0.005 * S, { face: '+z' });
  const coinCup = makeMesh('vend_coin_return_cup', coinCupGeo, matTrim);
  coinCup.position.set(L.ctrlCenterX, L.upperY0 + L.upperH * 0.16, ctrlFrontZ + 0.008 * S);
  animGroup.add(coinCup);
  coinCupGeo.dispose();

  const nfcPadGeo = makeRoundedBox(screenW * 0.78, 0.068 * S, 0.016 * S, 0.008 * S, 1, 2.6);
  const nfcPad = makeMesh('vend_nfc_pad', nfcPadGeo, matRubber);
  nfcPad.position.set(L.ctrlCenterX, L.upperY0 + L.upperH * 0.84, ctrlFrontZ + 0.008 * S);
  animGroup.add(nfcPad);
  nfcPadGeo.dispose();

  const nfcRingGeo = new THREE.TorusGeometry(0.016 * S, 0.004 * S, 6, 14);
  const nfcRing = makeMesh('vend_nfc_glow_ring', nfcRingGeo, matGlow, false);
  nfcRing.position.set(L.ctrlCenterX, L.upperY0 + L.upperH * 0.84, ctrlFrontZ + 0.018 * S);
  animGroup.add(nfcRing);
  nfcRingGeo.dispose();

  // 6. Crown Cap & Optional Rooftop Marquee Signboard (hasTopSignboard)
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.022 * S, L.crownH, L.bodyD + 0.022 * S, 0.018 * S, 2, L.smoothness));
  const crownMesh = markNamedPart(makeMesh('vend_crown_cap', crownGeo, matBody));
  crownMesh.position.set(0, L.crownY0 + L.crownH * 0.5, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const topLedGeo = makeRoundedBox(L.bodyW - 0.08 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const topLed = makeMesh('vend_crown_glow_bar', topLedGeo, matGlow, false);
  topLed.position.set(0, L.crownY0 + L.crownH * 0.5, L.frontZ + 0.014 * S);
  animGroup.add(topLed);
  topLedGeo.dispose();

  let topStackY = L.crownTopY;
  if (L.hasTopSignboard) {
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.marqueeGap + 0.036 * S, 0.082 * S, 0.008 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const brk = makeMesh(`vend_marquee_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matMetal);
      brk.position.set(sx * (L.bodyW * 0.34), L.crownTopY + L.marqueeGap * 0.5, 0.14 * S);
      animGroup.add(brk);
    }
    bracketGeo.dispose();

    const marqueeW = L.bodyW * 0.94;
    const marqueeD = 0.15 * S;
    const marqueeY = L.crownTopY + L.marqueeGap + L.marqueeH * 0.5;
    const marqueeGeo = bakeConvexEdgeHighlight(makeRoundedBox(marqueeW, L.marqueeH, marqueeD, 0.022 * S, 2, L.smoothness));
    const marqueeMesh = markNamedPart(makeMesh('vend_top_marquee', marqueeGeo, matSecondary));
    marqueeMesh.position.set(0, marqueeY, 0.14 * S);
    animGroup.add(marqueeMesh);
    marqueeGeo.dispose();

    mountSurfaceDecal('vend_marquee_front_sign', marqueeMesh, matMarqueeDecal, [marqueeW * 0.90, L.marqueeH * 0.80], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('vend_marquee_back_sign', marqueeMesh, matMarqueeDecal, [marqueeW * 0.90, L.marqueeH * 0.80], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Asymmetric rooftop chiller unit for top-down & back-3/4 silhouette interest
    const chillerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.14 * S, 0.24 * S, 0.016 * S, 2, 2.5));
    const chillerMesh = markNamedPart(makeMesh('vend_roof_chiller', chillerGeo, matTrim));
    chillerMesh.position.set(-L.bodyW * 0.24, L.crownTopY + 0.062 * S, -0.16 * S);
    animGroup.add(chillerMesh);
    chillerGeo.dispose();

    const fanGuardGeo = new THREE.TorusGeometry(0.068 * S, 0.010 * S, 8, 14);
    const fanGuard = makeMesh('vend_chiller_fan_ring', fanGuardGeo, matMetal);
    fanGuard.rotation.x = Math.PI * 0.5;
    fanGuard.position.set(-L.bodyW * 0.24, L.crownTopY + 0.132 * S, -0.16 * S);
    animGroup.add(fanGuard);
    fanGuardGeo.dispose();

    topStackY = L.crownTopY + L.marqueeGap + L.marqueeH;
  } else {
    const ventCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.44, 0.032 * S, 0.22 * S, 0.008 * S, 1, 2.6));
    const ventCap = makeMesh('vend_roof_vent_plate', ventCapGeo, matTrim);
    ventCap.position.set(0, L.crownTopY + 0.012 * S, -0.14 * S);
    animGroup.add(ventCap);
    ventCapGeo.dispose();
  }

  // 7. Side Stripes, Asymmetric Side Decal & Rear Service Detail (Back-3/4 Polish)
  const stripeGeo = makeRoundedBox(0.014 * S, L.upperH * 0.78, 0.16 * S, 0.004 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const stripe = makeMesh(`vend_side_stripe_${sx > 0 ? 'l' : 'r'}`, stripeGeo, matStripe);
    stripe.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.upperY0 + L.upperH * 0.5, 0.06 * S);
    animGroup.add(stripe);
  }
  stripeGeo.dispose();

  mountSurfaceDecal('vend_side_badge_24h', upperDisplayMesh, matSideSticker, [0.22 * S, 0.22 * S], {
    face: '-x',
    shape: 'circle',
    offsetUV: [-0.08 * S, 0.22 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const rearPanelGeo = makeRecessedPanel(L.bodyW * 0.76, L.upperH * 0.62, 0.028 * S, 0.032 * S, 0.016 * S, 0.006 * S, { face: '-z' });
  const rearPanel = markNamedPart(makeMesh('vend_rear_service_panel', rearPanelGeo, matTrim));
  rearPanel.position.set(0, L.upperY0 + L.upperH * 0.52, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = makeRoundedBox(L.bodyW * 0.62, 0.018 * S, 0.022 * S, 0.004 * S, 1, 2.5);
  for (let li = 0; li < 5; li++) {
    const louver = makeMesh(`vend_rear_louver_${li + 1}`, louverGeo, matMetal);
    louver.rotation.x = 0.28;
    louver.position.set(0, L.plinthTopY + 0.16 * S + li * 0.062 * S, -L.bodyD * 0.5 - 0.010 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const rCord = 0.010 * S;
  const cordGeo = makeTaperedTube([
    [L.bodyW * 0.28, L.plinthTopY + 0.34 * S, -L.bodyD * 0.5 + 0.010 * S],
    [L.bodyW * 0.30, L.plinthTopY + 0.26 * S, -L.bodyD * 0.5 - 0.048 * S],
    [L.bodyW * 0.22, L.plinthTopY + 0.14 * S, -L.bodyD * 0.5 - 0.062 * S],
    [L.bodyW * 0.14, L.plinthTopY + 0.20 * S, -L.bodyD * 0.5 - 0.030 * S],
    [L.bodyW * 0.14, L.plinthTopY + 0.22 * S, -L.bodyD * 0.5 + 0.008 * S]
  ], rCord, 18, 8);
  const cordMesh = makeMesh('vend_rear_power_cord', cordGeo, matRubber);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 8. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, pickupFloorY + 0.024 * S, pickupBackZ + 0.10 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, topStackY, L.hasTopSignboard ? 0.14 * S : 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.displayCenterX, midShelfCenterY, dispBackZ + shelfD * 0.56], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([plinthMesh, lowerMesh, upperDisplayMesh, ctrlColMesh, crownMesh], {
    name: 'col_vending_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([topRail, botRail, leftRail, rightRail], {
    name: 'col_vending_door',
    type: 'box',
    parentNode: doorOffset,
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