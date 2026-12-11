// Asset: double_wall_titanium_mug | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Double-wall vacuum-insulated titanium camp mug with dual folding wire D-handles & articulated vented lid.
// Rig: hinge_mechanism (lid_pivot, handle_front_pivot, handle_rear_pivot) | Sockets: interior_socket, top_stack, slot_1

export const meta = {
  id: 'double_wall_titanium_mug',
  name: 'Double Wall Titanium Mug',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.22,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'titanium', 'mug', 'drinkware', 'backpacking', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside mug cavity for beverage surface, tea infuser, or rising steam VFX',
    top_stack: 'Top center of lid or rim for stacking camp cookware or small props',
    slot_1: 'Side carabiner clip point on the folding titanium handle loop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'raw_titanium',
      options: ['raw_titanium', 'anodized_cobalt', 'campfire_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mugHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.26,
      min: 0.20,
      max: 0.34,
      step: 0.02
    },
    hasLid: {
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
      label: 'Raw Titanium 450ml',
      values: { colorway: 'raw_titanium', accentColor: '', mugHeight: 0.26, hasLid: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Ultralight Open Cup',
      values: { colorway: 'raw_titanium', accentColor: '', mugHeight: 0.20, hasLid: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Campfire Tall Mug',
      values: { colorway: 'campfire_bronze', accentColor: '', mugHeight: 0.34, hasLid: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Campfire Glow Cobalt',
      values: { colorway: 'anodized_cobalt', accentColor: '#FF9E2C', mugHeight: 0.28, hasLid: true, openAmount: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Anodized Brew Mug',
      values: { colorway: 'anodized_cobalt', accentColor: '#00E5FF', mugHeight: 0.24, hasLid: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'titanium_camp_kettle',
    'foldable_camping_stove',
    'insulated_trail_flask',
    'campfire_tripod_grill'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['raw_titanium', 'anodized_cobalt', 'campfire_bronze'], 'raw_titanium');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mugHeight = clamp(options.mugHeight, 0.20, 0.34, 0.26);
  const hasLid = options.hasLid !== undefined ? Boolean(options.hasLid) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, mugHeight, hasLid, openAmount, nightMode, scale: scaleVal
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
    raw_titanium:    { body: '#AEB8C2', rim: '#CDD6E0', bracket: '#6C7580', silicone: '#333840', accent: '#FF9E2C', coffee: '#3D2314', crema: '#C89B6E' },
    anodized_cobalt: { body: '#3B6496', rim: '#7BA6D6', bracket: '#2F3D52', silicone: '#2B303A', accent: '#00E5FF', coffee: '#3A2113', crema: '#C99E72' },
    campfire_bronze: { body: '#8E6B52', rim: '#C89866', bracket: '#4D3C31', silicone: '#3B312B', accent: '#FF8C32', coffee: '#381E10', crema: '#D4A574' }
  };
  const pal = PALETTES[colorway] || PALETTES.raw_titanium;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const padH = 0.009 * S;
  const mugH = mugHeight * S;
  const rOuter = 0.106 * S;
  const rBase = 0.098 * S;
  const rInner = 0.092 * S;
  const floorThick = 0.022 * S;
  const coffeeY = padH + mugH * 0.75;
  const lidY = padH + mugH;
  const lidH = 0.024 * S;
  const rWire = 0.0056 * S;
  const rGrip = 0.0088 * S;
  const handleMidY = padH + mugH * 0.50;
  const handleHalfH = mugH * 0.255;
  const handleReach = 0.072 * S;
  const handleZSpan = 0.024 * S;
  const L = strictLayout({
    S, padH, mugH, rOuter, rBase, rInner, floorThick, coffeeY, lidY, lidH,
    rWire, rGrip, handleMidY, handleHalfH, handleReach, handleZSpan
  });

  const matBody = makeMat('mat_ti_body', 'primary_surface', {
    color: pal.body, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matRim = makeMat('mat_ti_rim', 'metal_hardware', {
    color: pal.rim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.94
  });
  const matBracket = makeMat('mat_ti_bracket', 'secondary_trim', {
    color: pal.bracket, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.84
  });
  const matSilicone = makeMat('mat_silicone_grip', 'cloth_accent', {
    color: pal.silicone, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matCoffee = makeMat('mat_coffee_liquid', 'glass_clear', {
    color: pal.coffee, roughness: 0.10, metalness: 0.08, clearcoat: 0.85, clearcoatRoughness: 0.12
  });
  const matCrema = makeMat('mat_coffee_crema', 'secondary_trim', {
    color: pal.crema, roughness: 0.68, metalness: 0.0
  });
  const matThermal = makeMat('mat_thermal_glow', 'emissive_core', {
    color: accentHex, roughness: 0.16, metalness: 0.18,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.14,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.raw_titanium;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_ti_body) matByName.mat_ti_body.color.set(p.body);
    if (matByName.mat_ti_rim) matByName.mat_ti_rim.color.set(p.rim);
    if (matByName.mat_ti_bracket) matByName.mat_ti_bracket.color.set(p.bracket);
    if (matByName.mat_silicone_grip) matByName.mat_silicone_grip.color.set(p.silicone);
    if (matByName.mat_coffee_liquid) matByName.mat_coffee_liquid.color.set(p.coffee);
    if (matByName.mat_coffee_crema) matByName.mat_coffee_crema.color.set(p.crema);
    if (matByName.mat_thermal_glow) {
      matByName.mat_thermal_glow.color.set(aHex);
      setDayEmissive(matByName.mat_thermal_glow, aHex, 0.14);
      setNightEmissive(matByName.mat_thermal_glow, aHex, 1.35);
    }
  });

  // Base anti-slip silicone pad (watertight lathe)
  const padGeo = makeLatheProfile([
    [0, 0],
    [L.rBase - 0.009 * S, 0],
    [L.rBase - 0.005 * S, 0.004 * S],
    [L.rBase - 0.005 * S, L.padH + 0.006 * S],
    [0, L.padH + 0.006 * S]
  ], 28);
  const padMesh = markNamedPart(makeMesh('mug_base_pad', padGeo, matSilicone));
  animGroup.add(padMesh);
  padGeo.dispose();

  // Primary hollow double-wall titanium body (watertight closed lathe)
  const bodyGeo = makeLatheProfile([
    [0, L.padH],
    [L.rBase - 0.010 * S, L.padH],
    [L.rBase, L.padH + 0.012 * S],
    [L.rOuter - 0.002 * S, L.padH + L.mugH * 0.16],
    [L.rOuter, L.padH + L.mugH * 0.88],
    [L.rOuter + 0.003 * S, L.lidY - 0.006 * S],
    [L.rOuter - 0.002 * S, L.lidY],
    [L.rInner + 0.004 * S, L.lidY],
    [L.rInner, L.lidY - 0.008 * S],
    [L.rInner - 0.003 * S, L.padH + L.floorThick + 0.010 * S],
    [L.rInner - 0.014 * S, L.padH + L.floorThick],
    [0, L.padH + L.floorThick]
  ], 36);
  const bodyMesh = markNamedPart(makeMesh('mug_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Polished rolled lip collar & localized lower thermal accent ring
  const lipRingGeo = new THREE.TorusGeometry(L.rOuter - 0.001 * S, 0.0065 * S, 10, 32);
  const lipRing = markNamedPart(makeMesh('mug_rim_collar', lipRingGeo, matRim));
  lipRing.rotation.x = Math.PI * 0.5;
  lipRing.position.set(0, L.lidY - 0.004 * S, 0);
  animGroup.add(lipRing);
  lipRingGeo.dispose();

  const thermalRingGeo = new THREE.TorusGeometry(L.rOuter - 0.001 * S, 0.0045 * S, 8, 32);
  const thermalRing = markNamedPart(makeMesh('mug_thermal_ring', thermalRingGeo, matThermal, false));
  thermalRing.rotation.x = Math.PI * 0.5;
  thermalRing.position.set(0, L.padH + L.mugH * 0.11, 0);
  animGroup.add(thermalRing);
  thermalRingGeo.dispose();

  // Interior coffee surface & crema ring
  const coffeeGeo = makeLatheProfile([
    [0, L.coffeeY - 0.012 * S],
    [L.rInner + 0.001 * S, L.coffeeY - 0.012 * S],
    [L.rInner + 0.001 * S, L.coffeeY],
    [L.rInner * 0.85, L.coffeeY - 0.0015 * S],
    [0, L.coffeeY - 0.0015 * S]
  ], 28);
  const coffeeMesh = markNamedPart(makeMesh('mug_coffee_liquid', coffeeGeo, matCoffee, false));
  animGroup.add(coffeeMesh);
  coffeeGeo.dispose();

  const cremaGeo = new THREE.TorusGeometry(L.rInner * 0.82, 0.0075 * S, 8, 28);
  const cremaMesh = makeMesh('mug_crema_ring', cremaGeo, matCrema, false);
  cremaMesh.rotation.x = Math.PI * 0.5;
  cremaMesh.scale.set(1.0, 1.0, 0.35);
  cremaMesh.position.set(0, L.coffeeY + 0.001 * S, 0);
  animGroup.add(cremaMesh);
  cremaGeo.dispose();

  // Contoured side spot-weld mounting plate (+X) & rivets
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.handleHalfH * 2.15, 0.068 * S, 0.005 * S, 1, 2.6));
  const plateMesh = markNamedPart(makeMesh('mug_handle_plate', plateGeo, matBracket));
  plateMesh.position.set(L.rOuter - 0.003 * S, L.handleMidY, 0);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);
  for (const [ri, ry, rz] of [
    [1, L.handleMidY + L.handleHalfH * 0.82, -0.018 * S],
    [2, L.handleMidY + L.handleHalfH * 0.82,  0.018 * S],
    [3, L.handleMidY - L.handleHalfH * 0.82, -0.018 * S],
    [4, L.handleMidY - L.handleHalfH * 0.82,  0.018 * S]
  ]) {
    const rivet = makeMesh(`mug_weld_rivet_${ri}`, rivetGeo, matRim);
    rivet.position.set(L.rOuter + 0.004 * S, ry, rz);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // Hinge barrels & dual folding titanium D-handles (+X side)
  const knuckleGeo = new THREE.CylinderGeometry(0.0072 * S, 0.0072 * S, L.handleHalfH * 1.78, 10);
  for (const [tag, sgn] of [['front', 1], ['rear', -1]]) {
    const kz = sgn * L.handleZSpan;
    const knuckle = makeMesh(`mug_hinge_knuckle_${tag}`, knuckleGeo, matBracket);
    knuckle.position.set(L.rOuter + 0.006 * S, L.handleMidY, kz);
    animGroup.add(knuckle);

    const hPivot = markNamedPart(mountPivotAtLocal(`handle_${tag}_pivot`, animGroup, [L.rOuter + 0.006 * S, L.handleMidY, kz], {
      role: 'handle_fold',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: sgn > 0 ? { y: [-105, 0] } : { y: [0, 105] },
      defaultOpenRatio: 0
    }));
    const hOffset = makeOffsetGroup(hPivot, `handle_${tag}_offset`, { rot: [0, sgn * (-0.08), 0] });

    const wirePts = [
      [-0.004 * S,  L.handleHalfH * 0.78, 0],
      [L.handleReach * 0.62,  L.handleHalfH * 0.92, sgn * 0.004 * S],
      [L.handleReach,  L.handleHalfH * 0.56, sgn * 0.006 * S],
      [L.handleReach, -L.handleHalfH * 0.56, sgn * 0.006 * S],
      [L.handleReach * 0.62, -L.handleHalfH * 0.92, sgn * 0.004 * S],
      [-0.004 * S, -L.handleHalfH * 0.78, 0]
    ];
    const wireGeo = makeTaperedTube(wirePts, L.rWire, 24, 10);
    const wireMesh = markNamedPart(makeMesh(`handle_${tag}_wire`, wireGeo, matRim));
    hOffset.add(wireMesh);
    wireGeo.dispose();

    const gripPts = [
      [L.handleReach,  L.handleHalfH * 0.46, sgn * 0.006 * S],
      [L.handleReach,  0, sgn * 0.006 * S],
      [L.handleReach, -L.handleHalfH * 0.46, sgn * 0.006 * S]
    ];
    const gripGeo = makeTaperedTube(gripPts, L.rGrip, 12, 10);
    const gripMesh = makeMesh(`handle_${tag}_grip`, gripGeo, matSilicone);
    hOffset.add(gripMesh);
    gripGeo.dispose();

    if (tag === 'front') {
      addSocket('slot_1', hOffset, [L.handleReach, 0, sgn * 0.012 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['prop_small', 'pickup']
      });
    }
  }
  knuckleGeo.dispose();

  // Rear (-Z) embossed volume graduation bars for back_34 detail
  const gradGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.007 * S, 0.012 * S, 0.0025 * S, 1, 2.4));
  for (const [gi, frac] of [[1, 0.34], [2, 0.54], [3, 0.74]]) {
    const gBar = makeMesh(`mug_grad_bar_${gi}`, gradGeo, matRim);
    gBar.position.set(0, L.padH + L.mugH * frac, -(L.rOuter - 0.002 * S));
    animGroup.add(gBar);
  }
  gradGeo.dispose();

  // Asymmetric left-side (-X) carabiner anchor lug & hanging ring
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.028 * S, 0.024 * S, 0.005 * S, 1, 2.4));
  const lugMesh = markNamedPart(makeMesh('mug_side_lug', lugGeo, matBracket));
  lugMesh.position.set(-(L.rOuter + 0.002 * S), L.padH + L.mugH * 0.78, 0);
  animGroup.add(lugMesh);
  lugGeo.dispose();

  const carabinerGeo = new THREE.TorusGeometry(0.016 * S, 0.0042 * S, 8, 16);
  const carabinerMesh = makeMesh('mug_carabiner_ring', carabinerGeo, matRim);
  carabinerMesh.rotation.y = Math.PI * 0.5;
  carabinerMesh.position.set(-(L.rOuter + 0.014 * S), L.padH + L.mugH * 0.72, 0);
  animGroup.add(carabinerMesh);
  carabinerGeo.dispose();

  // Laser-etched front emblem decal (+Z)
  const matBadgeDecal = makeCanvasDecal('mat_ti_badge_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8EEF5';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.24, h * 0.52);
    ctx2d.lineTo(w * 0.44, h * 0.22);
    ctx2d.lineTo(w * 0.58, h * 0.44);
    ctx2d.lineTo(w * 0.68, h * 0.30);
    ctx2d.lineTo(w * 0.80, h * 0.52);
    ctx2d.closePath();
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.fill();
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('Ti-450 DOUBLE WALL', w * 0.5, h * 0.76, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.35 });
  mountSurfaceDecal('mug_front_badge', bodyMesh, matBadgeDecal, [0.115 * S, 0.058 * S], {
    face: '+z',
    offsetUV: [0, 0.010 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (hasLid) {
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidY, -L.rOuter], {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-110, 0] },
      defaultOpenRatio: openAmount
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

    // Rear hinge bridge strap
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.016 * S, 0.026 * S, 0.004 * S, 1, 2.5));
    const strapMesh = makeMesh('mug_lid_hinge_strap', strapGeo, matBracket);
    strapMesh.position.set(0, 0.004 * S, 0.008 * S);
    lidOffset.add(strapMesh);
    strapGeo.dispose();

    // Stepped domed titanium lid shell (watertight lathe)
    const lidGeo = makeLatheProfile([
      [0, -0.002 * S],
      [L.rInner - 0.002 * S, -0.002 * S],
      [L.rInner - 0.002 * S, 0.002 * S],
      [L.rOuter + 0.005 * S, 0.002 * S],
      [L.rOuter + 0.006 * S, L.lidH * 0.55],
      [L.rOuter - 0.004 * S, L.lidH],
      [L.rOuter * 0.72, L.lidH],
      [L.rOuter * 0.66, L.lidH * 0.68],
      [0, L.lidH * 0.68]
    ], 32);
    const lidMesh = markNamedPart(makeMesh('mug_lid_shell', lidGeo, matBody));
    lidMesh.position.set(0, 0, L.rOuter);
    lidOffset.add(lidMesh);
    lidGeo.dispose();

    // Silicone thermal gasket under lid rim
    const gasketGeo = new THREE.TorusGeometry(L.rInner + 0.003 * S, 0.0052 * S, 8, 28);
    const gasketMesh = makeMesh('mug_lid_gasket', gasketGeo, matSilicone);
    gasketMesh.rotation.x = Math.PI * 0.5;
    gasketMesh.position.set(0, 0.001 * S, L.rOuter);
    lidOffset.add(gasketMesh);
    gasketGeo.dispose();

    // Front sip-spout bezel & silicone plug
    const sipBezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.022 * S, 0.012 * S], [0.022 * S, 0.012 * S], [0.016 * S, -0.012 * S], [-0.016 * S, -0.012 * S]],
      0.010 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));
    const sipBezel = markNamedPart(makeMesh('mug_lid_sip_bezel', sipBezelGeo, matRim));
    sipBezel.position.set(0, L.lidH - 0.002 * S, L.rOuter + L.rOuter * 0.72);
    lidOffset.add(sipBezel);
    sipBezelGeo.dispose();

    const sipPlugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.010 * S, 0.014 * S, 0.004 * S, 1, 2.4));
    const sipPlug = makeMesh('mug_lid_sip_plug', sipPlugGeo, matSilicone);
    sipPlug.position.set(0, L.lidH + 0.004 * S, L.rOuter + L.rOuter * 0.72);
    lidOffset.add(sipPlug);
    sipPlugGeo.dispose();

    // Top folding titanium lift D-tab & twin staples
    const tabPts = [
      [-0.018 * S, L.lidH * 0.64, L.rOuter],
      [-0.020 * S, L.lidH + 0.016 * S, L.rOuter],
      [0, L.lidH + 0.024 * S, L.rOuter],
      [0.020 * S, L.lidH + 0.016 * S, L.rOuter],
      [0.018 * S, L.lidH * 0.64, L.rOuter]
    ];
    const tabGeo = makeTaperedTube(tabPts, 0.0038 * S, 16, 8);
    const tabMesh = markNamedPart(makeMesh('mug_lid_tab_wire', tabGeo, matRim));
    lidOffset.add(tabMesh);
    tabGeo.dispose();

    const stapleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.009 * S, 0.014 * S, 0.003 * S, 1, 2.4));
    for (const [sTag, sx] of [['l', 0.018 * S], ['r', -0.018 * S]]) {
      const staple = makeMesh(`mug_lid_tab_staple_${sTag}`, stapleGeo, matBracket);
      staple.position.set(sx, L.lidH * 0.72, L.rOuter);
      lidOffset.add(staple);
    }
    stapleGeo.dispose();

    // Steam vent grommets on rear arc of lid
    const ventGeo = new THREE.TorusGeometry(0.0065 * S, 0.0024 * S, 6, 12);
    for (const [vi, vx, vz] of [
      [1, -0.024 * S, L.rOuter - 0.044 * S],
      [2,  0.000 * S, L.rOuter - 0.050 * S],
      [3,  0.024 * S, L.rOuter - 0.044 * S]
    ]) {
      const vent = makeMesh(`mug_lid_vent_${vi}`, ventGeo, matBracket);
      vent.rotation.x = Math.PI * 0.5;
      vent.position.set(vx, L.lidH * 0.74, vz);
      lidOffset.add(vent);
    }
    ventGeo.dispose();

    addSocket('top_stack', lidOffset, [0, L.lidH + 0.024 * S, L.rOuter], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  } else {
    // Open-cup camp stirring spoon resting diagonally inside the cavity
    const spoonStemPts = [
      [-0.028 * S, L.coffeeY - 0.052 * S, -0.014 * S],
      [0.014 * S, L.lidY - 0.012 * S, 0.016 * S],
      [0.046 * S, L.lidY + 0.048 * S, 0.036 * S]
    ];
    const spoonStemGeo = makeTaperedTube(spoonStemPts, [0.0035 * S, 0.0042 * S, 0.0062 * S], 14, 8, {
      profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0]
    });
    const spoonStem = markNamedPart(makeMesh('mug_spoon_stem', spoonStemGeo, matRim));
    animGroup.add(spoonStem);
    spoonStemGeo.dispose();

    const spoonTipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.006 * S, 0.024 * S, 0.0025 * S, 1, 2.4));
    const spoonTip = makeMesh('mug_spoon_handle_tip', spoonTipGeo, matSilicone);
    spoonTip.position.set(0.046 * S, L.lidY + 0.048 * S, 0.036 * S);
    spoonTip.rotation.set(0.35, -0.42, -0.52);
    animGroup.add(spoonTip);
    spoonTipGeo.dispose();

    addSocket('top_stack', animGroup, [0, L.lidY, 0], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }

  addSocket('interior_socket', animGroup, [0, L.coffeeY + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_titanium_mug',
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