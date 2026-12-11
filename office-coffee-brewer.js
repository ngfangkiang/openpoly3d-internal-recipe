// Asset: office_coffee_brewer | Pack: office_tech | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'office_coffee_brewer',
  name: 'Office Coffee Brewer',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_lid', 'prismatic_drip_tray', 'brew_station', 'customizable_colorway'],
  sceneTags: ['office', 'coffee', 'brewer', 'appliance', 'breakroom', 'tech', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    cup_slot: 'Warming plate and carafe bay center for mugs or thermal carafes',
    interior_socket: 'Inside top recessed reservoir and filter basket cavity',
    top_stack: 'Top cup-warmer deck on the hinged reservoir lid'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_espresso',
      options: ['brushed_espresso', 'nordic_cream', 'studio_graphite']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.24,
      max: 0.38,
      step: 0.02
    },
    hasCarafeAndMugs: {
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
      label: 'Brushed Espresso Station',
      values: { colorway: 'brushed_espresso', accentColor: '', bodyWidth: 0.30, hasCarafeAndMugs: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pantry Brewer',
      values: { colorway: 'nordic_cream', accentColor: '', bodyWidth: 0.24, hasCarafeAndMugs: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Executive Brewer',
      values: { colorway: 'studio_graphite', accentColor: '', bodyWidth: 0.38, hasCarafeAndMugs: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Late Shift Brew Mode',
      values: { colorway: 'studio_graphite', accentColor: '#00E5FF', bodyWidth: 0.32, hasCarafeAndMugs: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Nordic Service Mode',
      values: { colorway: 'nordic_cream', accentColor: '#FF9E2C', bodyWidth: 0.34, hasCarafeAndMugs: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'office_breakroom_counter',
    'ceramic_mug_tree',
    'office_water_dispenser',
    'espresso_bean_canister'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_espresso', 'nordic_cream', 'studio_graphite'], 'brushed_espresso');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.24, 0.38, 0.30);
  const hasCarafeAndMugs = options.hasCarafeAndMugs !== undefined ? Boolean(options.hasCarafeAndMugs) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasCarafeAndMugs, openAmount, nightMode, scale: S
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
    brushed_espresso: { body: '#3B4048', steel: '#C4CED8', trim: '#252930', wood: '#8B5A32', brass: '#D4A24C', ceramic: '#FFF6E5', glow: '#FF9E2C' },
    nordic_cream:     { body: '#E9E1D3', steel: '#B8C4D0', trim: '#3A414A', wood: '#A87444', brass: '#CFA052', ceramic: '#3B6E8C', glow: '#00E5FF' },
    studio_graphite:  { body: '#2B3038', steel: '#9AA6B4', trim: '#1C2026', wood: '#6E4726', brass: '#D8A856', ceramic: '#C93B4B', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_espresso;
  const glowHex = resolveHex(accentColor, pal.glow);

  const w = bodyWidth * S;
  const d = 0.32 * S;
  const footH = 0.018 * S;
  const baseH = 0.056 * S;
  const towerD = 0.145 * S;
  const towerH = 0.335 * S;
  const headH = 0.102 * S;
  const headD = d - 0.016 * S;
  const resH = 0.044 * S;
  const lidH = 0.026 * S;
  const deckY = footH + baseH;
  const towerTopY = deckY + towerH;
  const headCenterY = towerTopY - headH * 0.5;
  const resCenterY = towerTopY + resH * 0.5 - 0.008 * S;
  const lidHingeY = towerTopY + resH - 0.010 * S;
  const lidHingeZ = -d * 0.5 + 0.018 * S;
  const dripW = w * 0.84;
  const dripH = 0.032 * S;
  const dripD = (d - towerD) * 0.92;
  const dripSlide = 0.085 * S;
  const rCarafe = Math.min(0.062, bodyWidth * 0.205) * S;
  const rMug = Math.min(0.032, bodyWidth * 0.112) * S;
  const carafeX = -0.032 * S;
  const mugX = carafeX + rCarafe + rMug + 0.018 * S;
  const bayCenterZ = -d * 0.5 + towerD + (d - towerD) * 0.52;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const L = strictLayout({
    S, w, d, footH, baseH, towerD, towerH, headH, headD, resH, lidH,
    deckY, towerTopY, headCenterY, resCenterY, lidHingeY, lidHingeZ,
    dripW, dripH, dripD, dripSlide, rCarafe, rMug, carafeX, mugX, bayCenterZ, smooth
  });

  const matBody = makeMat('mat_brewer_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.38, microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_brewer_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matTrim = makeMat('mat_brewer_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
  });
  const matWood = makeMat('mat_brewer_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matBrass = makeMat('mat_brewer_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_brewer_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
  });
  const matCoffee = makeMat('mat_brewer_coffee', 'secondary_trim', {
    color: '#2A140B', roughness: 0.12, metalness: 0.08
  });
  const matCeramic = makeMat('mat_brewer_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.18, metalness: 0.04
  });
  const matGlow = makeMat('mat_brewer_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDisplay = makeCanvasDecal('mat_brewer_display_ui', (ctx2d, cw, ch) => {
    ctx2d.fillStyle = '#0E141C';
    ctx2d.fillRect(0, 0, cw, ch);
    ctx2d.strokeStyle = '#2B3B4E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, cw - 16, ch - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('ROAST PRO', 28, 66, cw - 190);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 50px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('93°C', cw - 28, 70, 150);
    ctx2d.fillStyle = '#1C2836';
    ctx2d.fillRect(28, 108, cw - 56, 30);
    ctx2d.fillStyle = '#38D9A9';
    ctx2d.fillRect(28, 108, (cw - 56) * 0.78, 30);
    ctx2d.fillStyle = '#D8E6F2';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('BREW READY · 12 CUP', 28, 198, cw - 56);
    ctx2d.fillStyle = '#8FA4B8';
    ctx2d.font = '24px monospace';
    ctx2d.fillText('STRENGTH: BOLD   AUTO: 08:30', 28, 232, cw - 56);
  }, {
    width: 512, height: 256, roughness: 0.16, metalness: 0.08, transparent: false,
    emissive: '#56C8E8', emissiveIntensity: nightMode ? 0.95 : 0.22,
    dayEmissive: '#56C8E8', dayEmissiveIntensity: 0.22,
    nightEmissive: '#56C8E8', nightEmissiveIntensity: 0.95
  });

  const matBackSpec = makeCanvasDecal('mat_brewer_back_spec', (ctx2d, cw, ch) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, cw, ch);
    ctx2d.strokeStyle = '#9AA6B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, cw - 12, ch - 12);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OFFICE BREW CB-400', cw * 0.5, 42, cw - 28);
    ctx2d.fillStyle = '#A8B6C4';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('240V ~ 50Hz · 1800W', cw * 0.5, 76, cw - 28);
    ctx2d.fillText('CERTIFIED COMMERCIAL', cw * 0.5, 106, cw - 28);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.35, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_espresso;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_brewer_body) matByName.mat_brewer_body.color.set(p.body);
    if (matByName.mat_brewer_steel) matByName.mat_brewer_steel.color.set(p.steel);
    if (matByName.mat_brewer_trim) matByName.mat_brewer_trim.color.set(p.trim);
    if (matByName.mat_brewer_wood) matByName.mat_brewer_wood.color.set(p.wood);
    if (matByName.mat_brewer_brass) matByName.mat_brewer_brass.color.set(p.brass);
    if (matByName.mat_brewer_ceramic) matByName.mat_brewer_ceramic.color.set(p.ceramic);
    if (matByName.mat_brewer_glow) {
      matByName.mat_brewer_glow.color.set(gHex);
      setDayEmissive(matByName.mat_brewer_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_brewer_glow, gHex, 1.45);
    }
    if (matByName.mat_brewer_display_ui) {
      setDayEmissive(matByName.mat_brewer_display_ui, '#56C8E8', 0.22);
      setNightEmissive(matByName.mat_brewer_display_ui, '#56C8E8', 0.95);
    }
  });

  // --- Primary Base Plinth & Feet ---
  const footGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.025 * S, L.footH], [0, L.footH]], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`brewer_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.w * 0.5 - 0.036 * S), 0, sz * (L.d * 0.5 - 0.036 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const basePlinth = markNamedPart(makeMesh('brewer_base_plinth', makeRoundedBox(L.w, L.baseH, L.d, 0.014 * S, 2, L.smooth), matBody));
  basePlinth.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(basePlinth);

  const baseTrimBand = makeMesh('brewer_base_trim_band', bakeConvexEdgeHighlight(makeRoundedBox(L.w + 0.008 * S, 0.014 * S, L.d + 0.008 * S, 0.005 * S, 1, 2.6)), matSteel);
  baseTrimBand.position.set(0, L.footH + 0.014 * S, 0);
  animGroup.add(baseTrimBand);

  // --- Sliding Drip Tray (Prismatic Slide) ---
  const dripZ = L.d * 0.5 - L.dripD * 0.5 + 0.006 * S;
  const dripPivot = markNamedPart(mountPivotAtLocal('drawer_drip_pivot', animGroup, [0, L.deckY + L.dripH * 0.5 - 0.006 * S, dripZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.dripSlide] },
    defaultOpenRatio: openAmount
  }));
  const dripOffset = makeOffsetGroup(dripPivot, 'drawer_drip_offset', { pos: [0, 0, openAmount * L.dripSlide * 0.65] });

  const dripTrayMesh = markNamedPart(makeMesh('brewer_drip_tray', makeRecessedPanel(L.dripW, L.dripH, L.dripD, 0.014 * S, L.dripH * 0.68, 0.005 * S, { upAxis: '+y' }), matTrim));
  const dripGrate = makeMesh('brewer_drip_grate', bakeConvexEdgeHighlight(makeRoundedBox(L.dripW - 0.022 * S, 0.006 * S, L.dripD - 0.022 * S, 0.003 * S, 1, 2.6)), matSteel);
  dripGrate.position.set(0, L.dripH * 0.5 - 0.002 * S, 0);
  const dripPull = makeMesh('brewer_drip_handle', bakeConvexEdgeHighlight(makeRoundedBox(L.dripW * 0.36, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.6)), matBrass);
  dripPull.position.set(0, 0, L.dripD * 0.5 + 0.005 * S);
  dripOffset.add(dripTrayMesh, dripGrate, dripPull);

  // --- Warming Plate ---
  const rPlate = L.rCarafe + 0.014 * S;
  const plateTopY = L.deckY + L.dripH + 0.008 * S;
  const plateGeo = makeLatheProfile([[0, 0], [rPlate + 0.004 * S, 0], [rPlate, 0.014 * S], [0, 0.014 * S]], 20);
  const warmPlate = markNamedPart(makeMesh('brewer_warming_plate', plateGeo, matTrim));
  warmPlate.position.set(L.carafeX, L.deckY + L.dripH - 0.006 * S, L.bayCenterZ);
  animGroup.add(warmPlate);
  plateGeo.dispose();

  const warmRing = makeMesh('brewer_warming_glow_ring', new THREE.TorusGeometry(rPlate - 0.004 * S, 0.003 * S, 8, 24), matGlow, false);
  warmRing.rotation.x = Math.PI * 0.5;
  warmRing.position.set(L.carafeX, plateTopY + 0.001 * S, L.bayCenterZ);
  animGroup.add(warmRing);

  // --- Rear Tower Column & Side Trim ---
  const towerZ = -L.d * 0.5 + L.towerD * 0.5;
  const towerMesh = markNamedPart(makeMesh('brewer_rear_tower', makeRoundedBox(L.w * 0.96, L.towerH, L.towerD, 0.016 * S, 2, L.smooth), matBody));
  towerMesh.position.set(0, L.deckY + L.towerH * 0.5 - 0.008 * S, towerZ);
  animGroup.add(towerMesh);

  const backsplash = makeMesh('brewer_bay_backsplash', bakeConvexEdgeHighlight(makeRoundedBox(L.w * 0.86, L.towerH - L.headH - 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.5)), matSteel);
  backsplash.position.set(0, L.deckY + (L.towerH - L.headH) * 0.5, towerZ + L.towerD * 0.5 + 0.003 * S);
  animGroup.add(backsplash);

  for (const sgn of [-1, 1]) {
    const sideAccent = makeMesh(`brewer_side_wood_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.012 * S, L.towerH * 0.78, L.towerD * 0.42, 0.004 * S, 1, 2.5), matWood);
    sideAccent.position.set(sgn * (L.w * 0.48 + 0.003 * S), L.deckY + L.towerH * 0.48, towerZ - 0.008 * S);
    animGroup.add(sideAccent);
  }

  // --- Side Water-Level Sight Tube (+X) ---
  const gaugeX = L.w * 0.48 + 0.016 * S;
  const gaugeZ = towerZ + 0.032 * S;
  const gaugeBotY = L.deckY + 0.075 * S;
  const gaugeTopY = L.deckY + L.towerH - 0.055 * S;
  const gaugeH = gaugeTopY - gaugeBotY;
  const sightGlassGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, gaugeH], [0, gaugeH]], 12);
  const sightGlass = markNamedPart(makeMesh('brewer_water_sight_glass', sightGlassGeo, matGlass, false));
  sightGlass.position.set(gaugeX, gaugeBotY, gaugeZ);
  const waterColGeo = makeLatheProfile([[0, 0], [0.0075 * S, 0], [0.0075 * S, gaugeH * 0.74], [0, gaugeH * 0.74]], 10);
  const waterCol = makeMesh('brewer_water_level_col', waterColGeo, matGlow, false);
  waterCol.position.set(gaugeX, gaugeBotY + 0.006 * S, gaugeZ);
  animGroup.add(sightGlass, waterCol);
  sightGlassGeo.dispose(); waterColGeo.dispose();

  for (const [ci, cy] of [[1, gaugeBotY], [2, gaugeTopY]]) {
    makeStrutBetween(`brewer_gauge_collar_${ci}`, [L.w * 0.46, cy, gaugeZ], [gaugeX + 0.004 * S, cy, gaugeZ], 0.013 * S, matBrass, { parent: animGroup, embed: 0.006 * S });
  }

  // --- Back 3/4 Service Bay, Vents, Cord & Spec Plate (-Z) ---
  const rearBayZ = -L.d * 0.5 - 0.004 * S;
  const rearBay = markNamedPart(makeMesh('brewer_rear_service_bay', makeRecessedPanel(L.w * 0.78, L.towerH * 0.68, 0.022 * S, 0.018 * S, 0.012 * S, 0.005 * S), matTrim));
  rearBay.rotation.y = Math.PI;
  rearBay.position.set(0, L.deckY + L.towerH * 0.48, rearBayZ);
  animGroup.add(rearBay);

  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`brewer_rear_vent_${i + 1}`, makeRoundedBox(L.w * 0.58, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.5), matSteel);
    slat.position.set(0, L.deckY + L.towerH * 0.66 - i * 0.022 * S, rearBayZ - 0.004 * S);
    slat.rotation.x = 0.25;
    animGroup.add(slat);
  }

  const powerSwitch = makeMesh('brewer_rear_power_switch', makeRoundedBox(0.026 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.5), matCeramic);
  powerSwitch.position.set(-L.w * 0.24, L.deckY + 0.052 * S, rearBayZ - 0.006 * S);
  animGroup.add(powerSwitch);

  const cordGeo = makeTaperedTube([
    [L.w * 0.22, L.deckY + 0.045 * S, rearBayZ + 0.010 * S],
    [L.w * 0.22, L.deckY + 0.042 * S, rearBayZ - 0.028 * S],
    [L.w * 0.25, L.footH + 0.018 * S, rearBayZ - 0.046 * S],
    [L.w * 0.16, L.footH + 0.012 * S, rearBayZ - 0.054 * S]
  ], 0.007 * S, 12, 8, { capEnds: true });
  const powerCord = makeMesh('brewer_rear_power_cord', cordGeo, matTrim);
  animGroup.add(powerCord);
  cordGeo.dispose();

  mountSurfaceDecal('brewer_rear_spec_plate', towerMesh, matBackSpec, [L.w * 0.50, 0.068 * S], {
    face: '-z', offsetUV: [0, -0.052 * S], surfaceOffset: 0.012 * S, parent: animGroup
  });

  // --- Overhanging Brew Head Canopy & OLED Control Fascia ---
  const headZ = -L.d * 0.5 + L.headD * 0.5 + 0.004 * S;
  const brewHead = markNamedPart(makeMesh('brewer_brew_head', makeRoundedBox(L.w * 0.98, L.headH, L.headD, 0.016 * S, 2, L.smooth), matBody));
  brewHead.position.set(0, L.headCenterY, headZ);
  animGroup.add(brewHead);

  const frontFascia = markNamedPart(makeMesh('brewer_control_fascia', makeRecessedPanel(L.w * 0.88, L.headH * 0.78, 0.020 * S, 0.014 * S, 0.010 * S, 0.005 * S), matSteel));
  frontFascia.position.set(0, L.headCenterY, headZ + L.headD * 0.5 + 0.004 * S);
  animGroup.add(frontFascia);

  const screenW = L.w * 0.46;
  const screenH = L.headH * 0.54;
  mountSurfaceDecal('brewer_oled_screen', frontFascia, matDisplay, [screenW, screenH], {
    face: '+z', offsetUV: [-L.w * 0.14, 0], insideRecess: true, recessDepth: 0.008 * S, surfaceOffset: 0.002 * S, parent: animGroup
  });

  const dialGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.016 * S, 0.018 * S], [0, 0.018 * S]], 16);
  const strengthDial = markNamedPart(makeMesh('brewer_strength_dial', dialGeo, matBrass));
  strengthDial.rotation.x = Math.PI * 0.5;
  strengthDial.position.set(L.w * 0.27, L.headCenterY + 0.008 * S, headZ + L.headD * 0.5 + 0.012 * S);
  animGroup.add(strengthDial);
  dialGeo.dispose();

  const dialRing = makeMesh('brewer_power_led_ring', new THREE.TorusGeometry(0.020 * S, 0.0028 * S, 8, 20), matGlow, false);
  dialRing.position.set(L.w * 0.27, L.headCenterY + 0.008 * S, headZ + L.headD * 0.5 + 0.015 * S);
  animGroup.add(dialRing);

  const btnGeo = makeRoundedBox(0.022 * S, 0.011 * S, 0.010 * S, 0.003 * S, 1, 2.5);
  for (let b = 0; b < 3; b++) {
    const btn = makeMesh(`brewer_btn_${b + 1}`, btnGeo, b === 1 ? matGlow : matTrim, b !== 1);
    btn.position.set(L.w * 0.19 + b * 0.032 * S, L.headCenterY - 0.024 * S, headZ + L.headD * 0.5 + 0.014 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  // --- Under-Head Brew Basket & Twin Spouts + Hot-Water Wand ---
  const funnelGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.048 * S, 0.024 * S], [0.056 * S, 0.052 * S], [0, 0.052 * S]
  ], 18);
  const brewFunnel = markNamedPart(makeMesh('brewer_filter_funnel', funnelGeo, matTrim));
  brewFunnel.position.set(L.carafeX, L.headCenterY - L.headH * 0.5 - 0.044 * S, L.bayCenterZ);
  animGroup.add(brewFunnel);
  funnelGeo.dispose();

  const spoutGeo = makeLatheProfile([[0, 0], [0.006 * S, 0], [0.008 * S, 0.022 * S], [0, 0.022 * S]], 10);
  for (const [si, sx] of [[1, -0.012 * S], [2, 0.012 * S]]) {
    const spout = makeMesh(`brewer_spout_${si}`, spoutGeo, matSteel);
    spout.position.set(L.carafeX + sx, L.headCenterY - L.headH * 0.5 - 0.060 * S, L.bayCenterZ);
    animGroup.add(spout);
  }
  spoutGeo.dispose();

  const wandTopY = L.headCenterY - L.headH * 0.42;
  const wandGeo = makeTaperedTube([
    [L.mugX, wandTopY + 0.012 * S, L.bayCenterZ - 0.016 * S],
    [L.mugX, wandTopY - 0.035 * S, L.bayCenterZ - 0.006 * S],
    [L.mugX, wandTopY - 0.082 * S, L.bayCenterZ + 0.004 * S]
  ], 0.0055 * S, 10, 8, { capEnds: true });
  const hotWand = markNamedPart(makeMesh('brewer_hotwater_wand', wandGeo, matSteel));
  const wandGrip = makeMesh('brewer_wand_grip', makeRoundedBox(0.018 * S, 0.026 * S, 0.018 * S, 0.005 * S, 1, 2.5), matTrim);
  wandGrip.position.set(L.mugX, wandTopY - 0.046 * S, L.bayCenterZ - 0.003 * S);
  const wandTip = makeMesh('brewer_wand_tip', new THREE.CylinderGeometry(0.0075 * S, 0.0065 * S, 0.014 * S, 10), matBrass);
  wandTip.position.set(L.mugX, wandTopY - 0.084 * S, L.bayCenterZ + 0.004 * S);
  animGroup.add(hotWand, wandGrip, wandTip);
  wandGeo.dispose();

  // --- Recessed Top Water Reservoir Chamber (True Hollow Cavity) ---
  const resW = L.w * 0.90;
  const resD = L.headD * 0.90;
  const reservoirBox = markNamedPart(makeMesh('brewer_reservoir_chamber', makeRecessedPanel(resW, L.resH, resD, 0.020 * S, L.resH * 0.74, 0.007 * S, { upAxis: '+y' }), matTrim));
  reservoirBox.position.set(0, L.resCenterY, headZ);
  animGroup.add(reservoirBox);

  const basketRing = makeMesh('brewer_inner_filter_ring', new THREE.TorusGeometry(0.042 * S, 0.006 * S, 8, 18), matSteel);
  basketRing.rotation.x = Math.PI * 0.5;
  basketRing.position.set(L.carafeX, L.resCenterY + 0.004 * S, L.bayCenterZ - 0.012 * S);
  const waterSensor = makeMesh('brewer_reservoir_led', new THREE.SphereGeometry(0.008 * S, 8, 6), matGlow, false);
  waterSensor.position.set(L.w * 0.24, L.resCenterY + 0.004 * S, towerZ);
  animGroup.add(basketRing, waterSensor);

  // --- Hinged Top Lid & Cup-Warmer Rails ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidLenZ = L.headD - 0.010 * S;
  const lidCenterZ = lidLenZ * 0.5;
  const lidMesh = markNamedPart(makeMesh('brewer_top_lid', makeRoundedBox(L.w * 0.96, L.lidH, lidLenZ, 0.010 * S, 2, L.smooth), matBody));
  lidMesh.position.set(0, L.lidH * 0.5, lidCenterZ);
  lidOffset.add(lidMesh);

  const lidPlate = makeMesh('brewer_warmer_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.w * 0.78, 0.006 * S, lidLenZ * 0.72, 0.003 * S, 1, 2.5)), matSteel);
  lidPlate.position.set(0, L.lidH + 0.003 * S, lidCenterZ - 0.006 * S);
  const lidTab = makeMesh('brewer_lid_tab', bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.5)), matWood);
  lidTab.position.set(0, L.lidH * 0.5, lidLenZ + 0.008 * S);
  lidOffset.add(lidPlate, lidTab);

  for (const sgn of [-1, 1]) {
    const rx = sgn * (L.w * 0.39);
    makeStrutBetween(`brewer_lid_rail_${sgn > 0 ? 'l' : 'r'}`, [rx, L.lidH + 0.022 * S, lidCenterZ - lidLenZ * 0.32], [rx, L.lidH + 0.022 * S, lidCenterZ + lidLenZ * 0.28], 0.004 * S, matBrass, { parent: lidOffset, embed: 0.003 * S });
    for (const [pi, pz] of [[1, lidCenterZ - lidLenZ * 0.30], [2, lidCenterZ + lidLenZ * 0.26]]) {
      makeStrutBetween(`brewer_rail_post_${sgn > 0 ? 'l' : 'r'}_${pi}`, [rx, L.lidH - 0.002 * S, pz], [rx, L.lidH + 0.022 * S, pz], 0.004 * S, matBrass, { parent: lidOffset, embed: 0.003 * S });
    }
  }

  // --- Conditional Glass Carafe & Office Ceramic Mug ---
  if (hasCarafeAndMugs) {
    const carafeH = 0.148 * S;
    const carafeGeo = makeLatheProfile([
      [0, 0],
      [L.rCarafe * 0.92, 0],
      [L.rCarafe, carafeH * 0.28],
      [L.rCarafe * 0.96, carafeH * 0.58],
      [L.rCarafe * 0.72, carafeH * 0.84],
      [L.rCarafe * 0.76, carafeH],
      [0, carafeH]
    ], 20);
    const carafeMesh = markNamedPart(makeMesh('brewer_carafe_glass', carafeGeo, matGlass, false));
    carafeMesh.position.set(L.carafeX, plateTopY, L.bayCenterZ);
    animGroup.add(carafeMesh);
    carafeGeo.dispose();

    const coffeeGeo = makeLatheProfile([
      [0, 0.004 * S],
      [L.rCarafe * 0.84, 0.004 * S],
      [L.rCarafe * 0.92, carafeH * 0.28],
      [L.rCarafe * 0.88, carafeH * 0.56],
      [0, carafeH * 0.56]
    ], 18);
    const coffeeMesh = makeMesh('brewer_coffee_liquid', coffeeGeo, matCoffee);
    coffeeMesh.position.set(L.carafeX, plateTopY, L.bayCenterZ);
    animGroup.add(coffeeMesh);
    coffeeGeo.dispose();

    const collarGeo = makeLatheProfile([
      [0, carafeH * 0.78], [L.rCarafe * 0.79, carafeH * 0.78],
      [L.rCarafe * 0.81, carafeH * 0.94], [0, carafeH * 0.94]
    ], 18);
    const carafeCollar = makeMesh('brewer_carafe_collar', collarGeo, matSteel);
    carafeCollar.position.set(L.carafeX, plateTopY, L.bayCenterZ);
    const carafeLidGeo = makeLatheProfile([
      [0, carafeH * 0.92], [L.rCarafe * 0.80, carafeH * 0.92],
      [L.rCarafe * 0.74, carafeH * 1.07], [0, carafeH * 1.09]
    ], 18);
    const carafeLid = makeMesh('brewer_carafe_lid', carafeLidGeo, matTrim);
    carafeLid.position.set(L.carafeX, plateTopY, L.bayCenterZ);
    animGroup.add(carafeCollar, carafeLid);
    collarGeo.dispose(); carafeLidGeo.dispose();

    const handleGeo = makeTaperedTube([
      [L.carafeX, plateTopY + carafeH * 0.86, L.bayCenterZ + L.rCarafe * 0.70],
      [L.carafeX, plateTopY + carafeH * 0.82, L.bayCenterZ + L.rCarafe * 1.38],
      [L.carafeX, plateTopY + carafeH * 0.36, L.bayCenterZ + L.rCarafe * 1.34],
      [L.carafeX, plateTopY + carafeH * 0.22, L.bayCenterZ + L.rCarafe * 0.86]
    ], 0.0085 * S, 14, 8, { capEnds: true });
    const carafeHandle = makeMesh('brewer_carafe_handle', handleGeo, matWood);
    animGroup.add(carafeHandle);
    handleGeo.dispose();

    const mugH = 0.088 * S;
    const mugBaseY = L.deckY + L.dripH - 0.003 * S;
    const mugGeo = makeLatheProfile([
      [0, 0], [L.rMug * 0.92, 0], [L.rMug, mugH * 0.14], [L.rMug, mugH], [L.rMug * 0.84, mugH],
      [L.rMug * 0.84, mugH * 0.16], [0, mugH * 0.16]
    ], 18);
    const mugMesh = markNamedPart(makeMesh('brewer_office_mug', mugGeo, matCeramic));
    mugMesh.position.set(L.mugX, mugBaseY, L.bayCenterZ + 0.006 * S);
    const mugCoffee = makeMesh('brewer_mug_coffee', new THREE.CylinderGeometry(L.rMug * 0.82, L.rMug * 0.82, 0.008 * S, 14), matCoffee);
    mugCoffee.position.set(L.mugX, mugBaseY + mugH * 0.78, L.bayCenterZ + 0.006 * S);
    const mugHandleGeo = makeTaperedTube([
      [L.mugX + L.rMug * 0.88, mugBaseY + mugH * 0.76, L.bayCenterZ + 0.006 * S],
      [L.mugX + L.rMug * 1.48, mugBaseY + mugH * 0.68, L.bayCenterZ + 0.006 * S],
      [L.mugX + L.rMug * 1.44, mugBaseY + mugH * 0.28, L.bayCenterZ + 0.006 * S],
      [L.mugX + L.rMug * 0.88, mugBaseY + mugH * 0.22, L.bayCenterZ + 0.006 * S]
    ], 0.0055 * S, 12, 8, { capEnds: true });
    const mugHandle = makeMesh('brewer_mug_handle', mugHandleGeo, matCeramic);
    animGroup.add(mugMesh, mugCoffee, mugHandle);
    mugGeo.dispose(); mugHandleGeo.dispose();
  }

  // --- Sockets & Colliders ---
  addSocket('cup_slot', animGroup, [L.carafeX, plateTopY, L.bayCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.resCenterY + 0.004 * S, headZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.006 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([basePlinth, dripTrayMesh], {
    name: 'col_brewer_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([towerMesh, brewHead, reservoirBox], {
    name: 'col_brewer_body',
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