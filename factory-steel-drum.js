// Asset: factory_steel_drum | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Sculpted hollow ribbed 200L industrial steel drum with hinged clamp lid, drain spigot, sight-glass, pressure gauge & optional spill pallet.
export const meta = {
  id: 'factory_steel_drum',
  name: 'Factory Steel Drum',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.44,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'hazard_prop', 'customizable_colorway'],
  sceneTags: ['factory', 'industrial', 'steel', 'drum', 'barrel', 'hazard', 'destructible', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside open steel drum cavity for chemical fluid, scrap, or hazard pickups',
    top_stack: 'Top center of closed drum lid for stacking crates, tools, or secondary drums',
    slot_1: 'Side valve spigot port for connecting industrial hoses or fluid transfer pipes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'factory_blue', 'crimson_fuel', 'toxic_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.72,
      max: 1.12,
      step: 0.05
    },
    hasSpillPallet: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Hazard Yellow Drum',
      values: { colorway: 'hazard_yellow', accentColor: '', drumHeight: 0.92, hasSpillPallet: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Fuel Keg',
      values: { colorway: 'crimson_fuel', accentColor: '', drumHeight: 0.72, hasSpillPallet: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Refinery Drum',
      values: { colorway: 'factory_blue', accentColor: '', drumHeight: 1.12, hasSpillPallet: true, openAmount: 0.5, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Toxic Night Vat',
      values: { colorway: 'toxic_olive', accentColor: '#00E5FF', drumHeight: 0.97, hasSpillPallet: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Loose Drum',
      values: { colorway: 'factory_blue', accentColor: '#FF9E2C', drumHeight: 0.87, hasSpillPallet: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'industrial_wooden_pallet',
    'factory_hazard_crate',
    'pressure_pipe_manifold',
    'factory_warning_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'factory_blue', 'crimson_fuel', 'toxic_olive'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumHeight = clamp(options.drumHeight, 0.72, 1.12, 0.92);
  const hasSpillPallet = options.hasSpillPallet !== undefined ? Boolean(options.hasSpillPallet) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, drumHeight, hasSpillPallet, openAmount, nightMode, scale: scaleVal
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
    hazard_yellow: { paint: '#E0A82E', band: '#2F3640', iron: '#3A414A', brass: '#D4A24C', pallet: '#D69A2B', valve: '#C93B4B', glow: '#FF9E2C' },
    factory_blue:  { paint: '#2F6FD6', band: '#EEF5FB', iron: '#3A414A', brass: '#C8A252', pallet: '#4B5563', valve: '#E05A2B', glow: '#00E5FF' },
    crimson_fuel:  { paint: '#C4383F', band: '#2B3038', iron: '#373D47', brass: '#D4A24C', pallet: '#525964', valve: '#F2B83B', glow: '#FF9E2C' },
    toxic_olive:   { paint: '#4B6E44', band: '#29302B', iron: '#383E46', brass: '#BFA054', pallet: '#3E463F', valve: '#D98A2B', glow: '#4CE668' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const palletH = hasSpillPallet ? 0.115 * S : 0.0;
  const palletW = 0.78 * S;
  const palletD = 0.78 * S;
  const drumH = drumHeight * S;
  const rDrum = 0.295 * S;
  const rRim = rDrum + 0.015 * S;
  const rRib = rDrum + 0.019 * S;
  const wallThick = 0.024 * S;
  const rInner = rDrum - wallThick;
  const drumBaseY = palletH;
  const drumTopY = drumBaseY + drumH;
  const lidH = 0.044 * S;
  const lidHingeY = drumTopY;
  const lidHingeZ = -rRim;
  const liquidY = drumBaseY + drumH * 0.72;
  const spigotAng = -Math.PI * 0.30;
  const spigotY = drumBaseY + drumH * 0.16;
  const spigotTipR = rDrum + 0.125 * S;
  const spigotTipX = Math.sin(spigotAng) * spigotTipR;
  const spigotTipY = spigotY - 0.052 * S;
  const spigotTipZ = Math.cos(spigotAng) * spigotTipR;
  const gaugeAng = Math.PI * 0.28;
  const rGauge = 0.052 * S;
  const rWheel = 0.046 * S;
  const rBungL = 0.036 * S;
  const rBungS = 0.024 * S;

  const L = strictLayout({
    S, hasSpillPallet, palletH, palletW, palletD, drumH,
    rDrum, rRim, rRib, wallThick, rInner, drumBaseY, drumTopY,
    lidH, lidHingeY, lidHingeZ, liquidY,
    spigotAng, spigotY, spigotTipR, spigotTipX, spigotTipY, spigotTipZ,
    gaugeAng, rGauge, rWheel, rBungL, rBungS
  });

  const smoothVal = roleProfile.smoothness || 2.55;
  const matPaint = makeMat('mat_drum_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.44, metalness: 0.26, hdrMetalness: 0.56,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matBand = makeMat('mat_drum_band', 'secondary_trim', {
    color: pal.band, roughness: 0.54, metalness: 0.16, hdrMetalness: 0.35,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matIron = makeMat('mat_drum_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_drum_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matValve = makeMat('mat_drum_valve', 'cloth_accent', {
    color: pal.valve, roughness: 0.42, metalness: 0.12
  });
  const matPallet = makeMat('mat_drum_pallet', 'secondary_trim', {
    color: pal.pallet, roughness: 0.62, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_drum_rubber', 'secondary_trim', {
    color: '#2A2F36', roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_drum_glass', 'glass_clear', {
    color: '#9FD8F5', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false
  });
  const matFluidGlow = makeMat('mat_drum_fluid_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_drum_paint) matByName.mat_drum_paint.color.set(p.paint);
    if (matByName.mat_drum_band) matByName.mat_drum_band.color.set(p.band);
    if (matByName.mat_drum_iron) matByName.mat_drum_iron.color.set(p.iron);
    if (matByName.mat_drum_brass) matByName.mat_drum_brass.color.set(p.brass);
    if (matByName.mat_drum_valve) matByName.mat_drum_valve.color.set(p.valve);
    if (matByName.mat_drum_pallet) matByName.mat_drum_pallet.color.set(p.pallet);
    if (matByName.mat_drum_fluid_glow) {
      matByName.mat_drum_fluid_glow.color.set(gHex);
      setDayEmissive(matByName.mat_drum_fluid_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_drum_fluid_glow, gHex, 1.35);
    }
  });

  // 1. Optional Industrial Spill-Containment Pallet Plinth
  let palletMesh = null;
  if (L.hasSpillPallet) {
    const palletGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.palletW, L.palletH, L.palletD, 0.018 * S, 2, smoothVal));
    palletMesh = markNamedPart(makeMesh('drum_spill_pallet', palletGeo, matPallet));
    palletMesh.position.set(0, L.palletH * 0.5, 0);
    animGroup.add(palletMesh);
    palletGeo.dispose();

    const grateDeckW = L.palletW - 0.08 * S;
    const grateDeckD = L.palletD - 0.08 * S;
    const grateBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(grateDeckW, 0.014 * S, 0.036 * S, 0.004 * S, 1, 2.8));
    for (let i = -2; i <= 2; i++) {
      const bar = makeMesh(`pallet_grate_bar_${i + 3}`, grateBarGeo, matIron);
      bar.position.set(0, L.palletH + 0.002 * S, i * 0.135 * S);
      animGroup.add(bar);
    }
    grateBarGeo.dispose();

    const bumperGeo = makeRoundedBox(0.11 * S, L.palletH + 0.010 * S, 0.11 * S, 0.016 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const b = makeMesh(`pallet_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
        b.position.set(sx * (L.palletW * 0.5 - 0.044 * S), (L.palletH + 0.010 * S) * 0.5, sz * (L.palletD * 0.5 - 0.044 * S));
        animGroup.add(b);
      }
    }
    bumperGeo.dispose();

    const slotGeo = makeRoundedBox(0.18 * S, L.palletH * 0.52, 0.028 * S, 0.006 * S, 1, 2.8);
    for (const sz of [-1, 1]) {
      for (const sx of [-1, 1]) {
        const slot = makeMesh(`pallet_fork_slot_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`, slotGeo, matRubber);
        slot.position.set(sx * 0.19 * S, L.palletH * 0.44, sz * (L.palletD * 0.5 + 0.004 * S));
        animGroup.add(slot);
      }
    }
    slotGeo.dispose();

    const tieGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.046 * S, 0.048 * S, 0.008 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const tie = makeMesh(`pallet_tie_bracket_${sx > 0 ? 'l' : 'r'}`, tieGeo, matIron);
      tie.position.set(sx * (L.rRim + 0.010 * S), L.palletH + 0.018 * S, 0);
      animGroup.add(tie);
    }
    tieGeo.dispose();
  }

  // 2. Primary Hollow Ribbed Steel Drum Shell (Watertight Double-Walled Lathe)
  const segRad = lodSeg(30, 18);
  const drumProfile = [
    [0, 0],
    [L.rDrum - 0.014 * S, 0],
    [L.rRim, 0.014 * S],
    [L.rRim, 0.036 * S],
    [L.rDrum, 0.048 * S],
    [L.rDrum, L.drumH * 0.285],
    [L.rRib, L.drumH * 0.312],
    [L.rRib, L.drumH * 0.342],
    [L.rDrum, L.drumH * 0.368],
    [L.rDrum, L.drumH * 0.632],
    [L.rRib, L.drumH * 0.658],
    [L.rRib, L.drumH * 0.688],
    [L.rDrum, L.drumH * 0.715],
    [L.rDrum, L.drumH - 0.044 * S],
    [L.rRim, L.drumH - 0.026 * S],
    [L.rRim, L.drumH],
    [L.rInner + 0.005 * S, L.drumH],
    [L.rInner, L.drumH - 0.016 * S],
    [L.rInner, 0.068 * S],
    [L.rInner - 0.016 * S, 0.054 * S],
    [0, 0.054 * S]
  ];
  const drumGeo = makeLatheProfile(drumProfile, segRad, null, 38);
  const drumBodyMesh = markNamedPart(makeMesh('drum_body', drumGeo, matPaint));
  drumBodyMesh.position.set(0, L.drumBaseY, 0);
  animGroup.add(drumBodyMesh);
  drumGeo.dispose();

  // Center Contrast Stripe Band (Stepped proud >= 0.007 * S for zero Z-fighting)
  const bandY0 = L.drumH * 0.382;
  const bandY1 = L.drumH * 0.618;
  const rBand = L.rDrum + 0.0075 * S;
  const bandGeo = makeLatheProfile([
    [L.rDrum - 0.002 * S, bandY0],
    [rBand, bandY0 + 0.006 * S],
    [rBand, bandY1 - 0.006 * S],
    [L.rDrum - 0.002 * S, bandY1]
  ], segRad, null, 34);
  const drumBandMesh = markNamedPart(makeMesh('drum_center_band', bandGeo, matBand));
  drumBandMesh.position.set(0, L.drumBaseY, 0);
  animGroup.add(drumBandMesh);
  bandGeo.dispose();

  // 3. Front Hazard Stencil Decal & Back Inspection Spec Plate
  const matHazardDecal = makeCanvasDecal('mat_drum_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2C94C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1D2128';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x - 10, 26);
      ctx2d.lineTo(x - 28, 26);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 26);
      ctx2d.lineTo(x + 18, h - 26);
      ctx2d.lineTo(x - 10, h);
      ctx2d.lineTo(x - 28, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1D2128';
    ctx2d.fillRect(10, 28, w - 20, h - 56);
    ctx2d.strokeStyle = '#F2C94C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(64, 46);
    ctx2d.lineTo(94, 102);
    ctx2d.lineTo(34, 102);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C94C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('!', 64, 96, 36);
    ctx2d.textAlign = 'left';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('CAUTION', 112, 76, w - 128);
    ctx2d.fillStyle = '#E5ECF4';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('200L IND-04', 112, 108, w - 128);
  }, { width: 256, height: 144, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('drum_front_hazard_decal', drumBandMesh, matHazardDecal, [0.27 * S, 0.15 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.12 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const backPlate = markNamedPart(makeMesh('drum_back_spec_plate', backPlateGeo, matIron));
  backPlate.position.set(0, L.drumBaseY + L.drumH * 0.50, -(rBand + 0.004 * S));
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_drum_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#C8D2DC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A3038';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1D2128';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('UN 1A2 / Y1.5', 18, 38, w - 36);
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('STEEL 200L · 25 BAR', 18, 66, w - 36);
    for (let bx = 20; bx < w - 24; bx += 9) {
      ctx2d.fillRect(bx, 80, (bx % 18 === 0) ? 5 : 2, 28);
    }
  }, { width: 224, height: 128, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('drum_back_spec_decal', backPlate, matSpecDecal, [0.175 * S, 0.098 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Top Clamping Collar Ring, Front Toggle Latch & Rear Hinge Knuckle
  const clampCollar = markNamedPart(makeMesh(
    'drum_clamp_ring',
    new THREE.TorusGeometry(L.rRim + 0.006 * S, 0.016 * S, 10, segRad),
    matIron
  ));
  clampCollar.rotation.x = Math.PI / 2;
  clampCollar.position.set(0, L.drumTopY - 0.012 * S, 0);
  animGroup.add(clampCollar);

  const latchBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.058 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  const latchBlock = markNamedPart(makeMesh('drum_clamp_latch', latchBlockGeo, matBrass));
  latchBlock.position.set(0.055 * S, L.drumTopY - 0.018 * S, L.rRim + 0.014 * S);
  latchBlock.rotation.y = 0.18;
  animGroup.add(latchBlock);
  latchBlockGeo.dispose();

  const latchLeverGeo = makeTaperedTube(
    [[0.022 * S, 0, 0.012 * S], [0.068 * S, -0.016 * S, 0.026 * S], [0.095 * S, -0.036 * S, 0.014 * S]],
    [0.010 * S, 0.009 * S, 0.011 * S], 10, 8
  );
  const latchLever = makeMesh('drum_clamp_lever', latchLeverGeo, matValve);
  latchLever.position.copy(latchBlock.position);
  latchLever.rotation.y = 0.18;
  animGroup.add(latchLever);
  latchLeverGeo.dispose();

  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.054 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  const hingeBase = markNamedPart(makeMesh('drum_hinge_base', hingeBaseGeo, matIron));
  hingeBase.position.set(0, L.lidHingeY - 0.020 * S, L.lidHingeZ - 0.008 * S);
  animGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  const hingePin = makeMesh('drum_hinge_pin', new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.135 * S, 10), matBrass);
  hingePin.rotation.z = Math.PI / 2;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ - 0.004 * S);
  animGroup.add(hingePin);

  // Side Welded Carry Handles (Left & Right)
  const handleGeo = makeTaperedTube(
    [[0, 0.055 * S, -0.045 * S], [0.036 * S, 0.030 * S, -0.038 * S], [0.036 * S, -0.030 * S, 0.038 * S], [0, -0.055 * S, 0.045 * S]],
    0.010 * S, 12, 8
  );
  for (const sx of [-1, 1]) {
    const hMesh = makeMesh(`drum_side_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matIron);
    hMesh.position.set(sx * (L.rDrum - 0.006 * S), L.drumBaseY + L.drumH * 0.80, 0);
    if (sx < 0) hMesh.rotation.y = Math.PI;
    animGroup.add(hMesh);
  }
  handleGeo.dispose();

  // 5. Industrial Drain Spigot Valve & Handwheel (Front-Right Asymmetry)
  const spigotGroup = markNamedPart(K.makeGroup('drum_spigot_assembly'));
  spigotGroup.position.set(Math.sin(L.spigotAng) * (L.rDrum - 0.014 * S), L.spigotY, Math.cos(L.spigotAng) * (L.rDrum - 0.014 * S));
  spigotGroup.rotation.y = L.spigotAng;
  animGroup.add(spigotGroup);

  const flangeGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.042 * S, 0.022 * S], [0.026 * S, 0.034 * S], [0, 0.034 * S]
  ], 14, null, 35);
  const flangeMesh = makeMesh('spigot_flange', flangeGeo, matIron);
  flangeMesh.rotation.x = Math.PI / 2;
  spigotGroup.add(flangeMesh);
  flangeGeo.dispose();

  const pipeGeo = makeTaperedTube(
    [[0, 0, 0.012 * S], [0, 0, 0.095 * S], [0, -0.014 * S, 0.132 * S], [0, -0.052 * S, 0.138 * S]],
    [0.019 * S, 0.017 * S, 0.016 * S, 0.020 * S], 14, 10
  );
  const pipeMesh = makeMesh('spigot_pipe', pipeGeo, matBrass);
  spigotGroup.add(pipeMesh);
  pipeGeo.dispose();

  const valveStem = makeMesh('spigot_valve_stem', new THREE.CylinderGeometry(0.010 * S, 0.012 * S, 0.052 * S, 10), matBrass);
  valveStem.position.set(0, 0.032 * S, 0.072 * S);
  spigotGroup.add(valveStem);

  const wheelRing = makeMesh('spigot_handwheel_rim', new THREE.TorusGeometry(L.rWheel, 0.0085 * S, 8, 16), matValve);
  wheelRing.rotation.x = Math.PI / 2;
  wheelRing.position.set(0, 0.058 * S, 0.072 * S);
  spigotGroup.add(wheelRing);

  const spokeGeo = makeRoundedBox(L.rWheel * 1.9, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.6);
  for (let si = 0; si < 2; si++) {
    const sp = makeMesh(`spigot_handwheel_spoke_${si + 1}`, spokeGeo, matValve);
    sp.position.set(0, 0.058 * S, 0.072 * S);
    sp.rotation.y = si * (Math.PI / 2);
    spigotGroup.add(sp);
  }
  spokeGeo.dispose();

  // 6. Sight-Glass Level Column & Circular Pressure Gauge (Front-Left Asymmetry)
  const sightGroup = markNamedPart(K.makeGroup('drum_sight_gauge_assembly'));
  sightGroup.position.set(Math.sin(L.gaugeAng) * (L.rDrum - 0.010 * S), L.drumBaseY + L.drumH * 0.50, Math.cos(L.gaugeAng) * (L.rDrum - 0.010 * S));
  sightGroup.rotation.y = L.gaugeAng;
  animGroup.add(sightGroup);

  const sightCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.068 * S, 0.007 * S, 1, 2.8));
  for (const sy of [-0.14 * S, 0.14 * S]) {
    const cap = makeMesh(`sight_bracket_${sy > 0 ? 'top' : 'bot'}`, sightCapGeo, matIron);
    cap.position.set(0, sy, 0.022 * S);
    sightGroup.add(cap);
  }
  sightCapGeo.dispose();

  const sightCore = makeMesh('sight_fluid_core', new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.25 * S, 10), matFluidGlow, false);
  sightCore.position.set(0, -0.005 * S, 0.042 * S);
  sightGroup.add(sightCore);

  const sightGlass = makeMesh('sight_glass_tube', new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.26 * S, 12), matGlass, false);
  sightGlass.position.set(0, 0, 0.042 * S);
  sightGroup.add(sightGlass);

  const gaugeHousingGeo = makeLatheProfile([
    [0, 0], [L.rGauge, 0], [L.rGauge, 0.034 * S], [L.rGauge * 0.90, 0.040 * S], [0, 0.040 * S]
  ], 18, null, 35);
  const gaugeHousing = markNamedPart(makeMesh('drum_pressure_gauge', gaugeHousingGeo, matBrass));
  gaugeHousing.rotation.x = Math.PI / 2;
  gaugeHousing.position.set(0, 0.21 * S, 0.024 * S);
  sightGroup.add(gaugeHousing);
  gaugeHousingGeo.dispose();

  const matGaugeDial = makeCanvasDecal('mat_drum_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.80, -0.4, 0.85);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#1D2128';
    ctx2d.lineWidth = 5;
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.64, cy + Math.sin(a) * rad * 0.64);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.56, cy - rad * 0.34);
    ctx2d.stroke();
    ctx2d.fillStyle = '#1D2128';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 192, height: 192, clipCircle: true, roughness: 0.22, metalness: 0.05, dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.08, nightEmissive: '#FFF6E5', nightEmissiveIntensity: 0.65 });
  const dialDiam = L.rGauge * 1.62;
  mountSurfaceDecal('drum_gauge_dial_decal', gaugeHousing, matGaugeDial, [dialDiam, dialDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: sightGroup
  });

  // 7. Interior Chemical Fill & Surface Bubbles (Visible when lid opens)
  const liqGeo = makeLatheProfile([
    [0, 0],
    [L.rInner - 0.005 * S, 0],
    [L.rInner - 0.005 * S, 0.024 * S],
    [L.rInner * 0.62, 0.032 * S],
    [L.rInner * 0.28, 0.026 * S],
    [0, 0.030 * S]
  ], 22, null, 45);
  const liquidMesh = markNamedPart(makeMesh('drum_interior_liquid', liqGeo, matFluidGlow, false));
  liquidMesh.position.set(0, L.liquidY, 0);
  animGroup.add(liquidMesh);
  liqGeo.dispose();

  const bubbleGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.4, scaleY: 0.65, seed: 11 });
  for (const [bi, bx, bz, bs] of [[1, -0.08, 0.05, 1.0], [2, 0.09, -0.04, 0.78], [3, 0.01, 0.11, 0.62]]) {
    const bub = makeMesh(`drum_liquid_bubble_${bi}`, bubbleGeo, matFluidGlow, false);
    bub.position.set(bx * S, L.liquidY + 0.026 * S, bz * S);
    bub.scale.set(bs, bs, bs);
    animGroup.add(bub);
  }
  bubbleGeo.dispose();

  // 8. Articulated Hinged Clamping Lid (Zeroed Rest Pose on lid_pivot)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidGeo = makeLatheProfile([
    [0, 0],
    [L.rInner - 0.004 * S, 0],
    [L.rRim + 0.004 * S, 0.006 * S],
    [L.rRim + 0.004 * S, L.lidH],
    [L.rDrum - 0.010 * S, L.lidH],
    [L.rDrum - 0.022 * S, L.lidH * 0.64],
    [L.rDrum * 0.56, L.lidH * 0.64],
    [L.rDrum * 0.50, L.lidH * 0.84],
    [L.rDrum * 0.42, L.lidH * 0.64],
    [0, L.lidH * 0.64]
  ], segRad, null, 34);
  const lidMesh = markNamedPart(makeMesh('drum_lid_plate', lidGeo, matPaint));
  lidMesh.position.set(0, 0, L.rRim);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidGasket = makeMesh('drum_lid_gasket', new THREE.TorusGeometry(L.rDrum + 0.004 * S, 0.009 * S, 8, segRad), matRubber);
  lidGasket.rotation.x = Math.PI / 2;
  lidGasket.position.set(0, 0.004 * S, L.rRim);
  lidOffset.add(lidGasket);

  const hexPts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    hexPts.push([Math.cos(a) * L.rBungL, Math.sin(a) * L.rBungL]);
  }
  const bungLargeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.028 * S, 0.005 * S, { axis: 'y', bevelSegments: 1 }));
  const bungLarge = markNamedPart(makeMesh('drum_bung_large', bungLargeGeo, matBrass));
  bungLarge.position.set(0.115 * S, L.lidH * 0.62, L.rRim + 0.095 * S);
  lidOffset.add(bungLarge);
  bungLargeGeo.dispose();

  const bungSmallGeo = makeLatheProfile([
    [0, 0], [L.rBungS, 0], [L.rBungS, 0.022 * S], [L.rBungS * 0.72, 0.032 * S], [0, 0.032 * S]
  ], 12, null, 30);
  const bungSmall = markNamedPart(makeMesh('drum_bung_small', bungSmallGeo, matIron));
  bungSmall.position.set(-0.115 * S, L.lidH * 0.60, L.rRim - 0.085 * S);
  lidOffset.add(bungSmall);
  bungSmallGeo.dispose();

  const lidHandleGeo = makeTaperedTube(
    [[-0.075 * S, 0, 0], [-0.068 * S, 0.036 * S, 0.006 * S], [0.068 * S, 0.036 * S, 0.006 * S], [0.075 * S, 0, 0]],
    0.009 * S, 12, 8
  );
  const lidHandle = markNamedPart(makeMesh('drum_lid_handle', lidHandleGeo, matIron));
  lidHandle.position.set(0, L.lidH * 0.62, L.rRim + 0.175 * S);
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  const beaconBase = makeMesh('drum_lid_beacon_base', new THREE.CylinderGeometry(0.026 * S, 0.030 * S, 0.018 * S, 12), matIron);
  beaconBase.position.set(-0.11 * S, L.lidH * 0.68, L.rRim + 0.095 * S);
  lidOffset.add(beaconBase);

  const beaconDome = makeMesh('drum_lid_beacon_glow', new THREE.SphereGeometry(0.020 * S, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), matFluidGlow, false);
  beaconDome.position.set(-0.11 * S, L.lidH * 0.68 + 0.008 * S, L.rRim + 0.095 * S);
  lidOffset.add(beaconDome);

  // 9. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.liquidY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.006 * S, L.rRim], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.spigotTipX, L.spigotTipY, L.spigotTipZ], [0, L.spigotAng, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(drumBodyMesh, {
    name: 'col_drum_body',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (palletMesh) {
    addAutoCollider(palletMesh, {
      name: 'col_spill_pallet',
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