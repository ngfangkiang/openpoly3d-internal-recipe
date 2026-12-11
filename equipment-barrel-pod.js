// Asset: equipment_barrel_pod | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Rugged hollow-cavity equipment barrel pod with hinged domed lid, armor ribs & interior field kit.
// Rig: hinge_mechanism (lid_pivot -> lid_open_offset) | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'equipment_barrel_pod',
  name: 'Equipment Barrel Pod',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['equipment', 'barrel', 'pod', 'container', 'industrial', 'scifi', 'supply', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow pod cavity for primary equipment or supply pickups',
    slot_1: 'Front-left interior tray bay for auxiliary canisters or small tools',
    slot_2: 'Rear-right interior tray bay for power cells or compact gear',
    top_stack: 'Top center of closed domed lid for stacking small props or beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_amber',
      options: ['hazard_amber', 'tactical_olive', 'orbital_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    podHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.76,
      max: 1.18,
      step: 0.02
    },
    ribCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 2
    },
    hasInteriorKit: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Hazard Field Pod',
      values: { colorway: 'hazard_amber', accentColor: '', podHeight: 0.94, ribCount: 4, hasInteriorKit: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Drum',
      values: { colorway: 'tactical_olive', accentColor: '', podHeight: 0.76, ribCount: 2, hasInteriorKit: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Orbital Supply Pod',
      values: { colorway: 'orbital_white', accentColor: '', podHeight: 1.18, ribCount: 6, hasInteriorKit: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Night Beacon Supply Pod',
      values: { colorway: 'tactical_olive', accentColor: '#00E5FF', podHeight: 0.98, ribCount: 4, hasInteriorKit: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Tall Stripped Capsule',
      values: { colorway: 'orbital_white', accentColor: '#FF9E2C', podHeight: 1.06, ribCount: 6, hasInteriorKit: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'field_power_cell_pack',
    'pressurized_supply_crate',
    'portable_relay_beacon',
    'industrial_tool_locker'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_amber', 'tactical_olive', 'orbital_white'], 'hazard_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const podHeight = clamp(options.podHeight, 0.76, 1.18, 0.94);
  const rawRibs = clampInt(options.ribCount, 2, 6, 4);
  const ribCount = rawRibs <= 2 ? 2 : rawRibs >= 6 ? 6 : 4;
  const hasInteriorKit = options.hasInteriorKit !== undefined ? Boolean(options.hasInteriorKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, podHeight, ribCount, hasInteriorKit, openAmount, nightMode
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
    hazard_amber:   { hull: '#D98A2B', trim: '#2E343D', metal: '#586270', brass: '#D4A24C', kit: '#3B6E8C', glow: '#00E5FF', stripe: '#F4C430' },
    tactical_olive: { hull: '#4E6346', trim: '#2A2F2A', metal: '#4B525C', brass: '#C89B4B', kit: '#8C523B', glow: '#FF9E2C', stripe: '#D6B24C' },
    orbital_white:  { hull: '#DCE3EC', trim: '#343C47', metal: '#6E7A8A', brass: '#D8A84E', kit: '#2F6FD6', glow: '#00E5FF', stripe: '#E05A3A' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_amber;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = podHeight / 0.94;
  const footH = 0.044 * S;
  const bodyH = podHeight * 0.72;
  const lidH = 0.072 * S;
  const lidDomeH = 0.095 * S;
  const rBase = 0.255 * S;
  const rBelly = 0.295 * S;
  const rRim = 0.275 * S;
  const wallThick = 0.036 * S;
  const rInner = rRim - wallThick;
  const innerFloorY = footH + bodyH * 0.28;
  const lidHingeY = footH + bodyH;
  const lidHingeZ = -rRim - 0.012 * S;
  const rGauge = 0.076 * S;

  const L = strictLayout({
    S, podHeight, ribCount, footH, bodyH, lidH, lidDomeH,
    rBase, rBelly, rRim, wallThick, rInner, innerFloorY, lidHingeY, lidHingeZ, rGauge
  });

  const matHull = makeMat('mat_pod_hull', 'primary_surface', {
    color: pal.hull,
    roughness: 0.44,
    metalness: 0.14,
    hdrMetalness: 0.36,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_pod_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_pod_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_pod_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matKit = makeMat('mat_pod_kit', 'cloth_accent', {
    color: pal.kit,
    roughness: 0.54,
    metalness: 0.10
  });
  const matGlass = makeMat('mat_pod_glass', 'glass_clear', {
    color: '#AEE4FA',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.38,
    depthWrite: false
  });
  const matGlow = makeMat('mat_pod_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pod_hull) matByName.mat_pod_hull.color.set(p.hull);
    if (matByName.mat_pod_trim) matByName.mat_pod_trim.color.set(p.trim);
    if (matByName.mat_pod_metal) matByName.mat_pod_metal.color.set(p.metal);
    if (matByName.mat_pod_brass) matByName.mat_pod_brass.color.set(p.brass);
    if (matByName.mat_pod_kit) matByName.mat_pod_kit.color.set(p.kit);
    if (matByName.mat_pod_glow) {
      matByName.mat_pod_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pod_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_pod_glow, gHex, 1.45);
    }
  });

  const radialSeg = lodSeg(24, 16);

  // 1. Shock-Absorbing Base Plinth Ring (Seated at y = 0)
  const plinthProfile = [
    [0, 0],
    [L.rBase * 1.04, 0],
    [L.rBase * 1.07, L.footH * 0.35],
    [L.rBase * 1.03, L.footH * 0.92],
    [L.rBase * 0.96, L.footH + 0.015 * S],
    [0, L.footH + 0.015 * S]
  ];
  const plinthGeo = makeLatheProfile(plinthProfile, radialSeg);
  const plinthMesh = markNamedPart(makeMesh('pod_base_plinth', plinthGeo, matTrim));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Hollow Double-Walled Barrel Pod Shell (Watertight Cavity)
  const y0 = L.footH;
  const yTop = L.footH + L.bodyH;
  const hullProfile = [
    [0, y0],
    [L.rBase * 0.97, y0],
    [L.rBase * 1.02, y0 + L.bodyH * 0.06],
    [L.rBelly * 0.98, y0 + L.bodyH * 0.22],
    [L.rBelly, y0 + L.bodyH * 0.48],
    [L.rBelly * 0.985, y0 + L.bodyH * 0.74],
    [L.rRim * 1.02, y0 + L.bodyH * 0.92],
    [L.rRim, yTop],
    [L.rInner + 0.008 * S, yTop],
    [L.rInner, yTop - 0.016 * S],
    [L.rInner * 0.985, L.innerFloorY + 0.018 * S],
    [L.rInner * 0.92, L.innerFloorY],
    [0, L.innerFloorY]
  ];
  const hullGeo = makeLatheProfile(hullProfile, radialSeg);
  const hullMesh = markNamedPart(makeMesh('pod_barrel_body', hullGeo, matHull));
  animGroup.add(hullMesh);
  hullGeo.dispose();

  // 3. Forged Compression Hoops (Lower & Upper Barrel Rings)
  const hoopThick = 0.015 * S;
  const hoopH = 0.044 * S;
  const hoopProfile = [
    [L.rBelly - 0.006 * S, -hoopH * 0.5],
    [L.rBelly + hoopThick, -hoopH * 0.36],
    [L.rBelly + hoopThick, hoopH * 0.36],
    [L.rBelly - 0.006 * S, hoopH * 0.5],
    [L.rBelly - 0.006 * S, -hoopH * 0.5]
  ];
  const hoopGeo = makeLatheProfile(hoopProfile, radialSeg);
  for (const [hIdx, frac] of [[1, 0.24], [2, 0.76]]) {
    const hoop = markNamedPart(makeMesh(`pod_hoop_${hIdx}`, hoopGeo, matMetal));
    hoop.position.set(0, y0 + L.bodyH * frac, 0);
    animGroup.add(hoop);
  }
  hoopGeo.dispose();

  // Upper Sealing Collar Flange
  const collarProfile = [
    [L.rRim - 0.008 * S, -0.020 * S],
    [L.rRim + 0.018 * S, -0.014 * S],
    [L.rRim + 0.018 * S, 0.010 * S],
    [L.rRim - 0.002 * S, 0.016 * S],
    [L.rRim - 0.008 * S, -0.020 * S]
  ];
  const collarGeo = makeLatheProfile(collarProfile, radialSeg);
  const collarMesh = markNamedPart(makeMesh('pod_rim_collar', collarGeo, matTrim));
  collarMesh.position.set(0, yTop - 0.012 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 4. Armored Vertical Bumper Ribs & Stabilizer Feet (Dynamic ribCount: 2 / 4 / 6)
  const ribAnglesDeg = ribCount === 2
    ? [50, -50]
    : ribCount === 4
      ? [45, -45, 135, -135]
      : [34, -34, 114, -114, 150, -150];

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.bodyH * 0.84, 0.042 * S, 0.010 * S, 2, 2.5));
  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.footH * 1.15, 0.078 * S, 0.011 * S, 2, 2.6));
  const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.012 * S, 6);
  boltGeo.rotateX(Math.PI * 0.5);

  for (let i = 0; i < ribAnglesDeg.length; i++) {
    const ang = (ribAnglesDeg[i] * Math.PI) / 180;
    const sinA = Math.sin(ang);
    const cosA = Math.cos(ang);
    const ribRad = L.rBelly + 0.004 * S;

    const rib = makeMesh(`pod_armor_rib_${i + 1}`, ribGeo, matTrim);
    rib.position.set(sinA * ribRad, y0 + L.bodyH * 0.50, cosA * ribRad);
    rib.rotation.y = ang;
    animGroup.add(rib);

    const fPad = makeMesh(`pod_stabilizer_foot_${i + 1}`, footPadGeo, matMetal);
    const footRad = L.rBase + 0.014 * S;
    fPad.position.set(sinA * footRad, L.footH * 0.575, cosA * footRad);
    fPad.rotation.y = ang;
    animGroup.add(fPad);

    for (const [bIdx, bFrac] of [[1, 0.24], [2, 0.76]]) {
      const bolt = makeMesh(`pod_rib_bolt_${i + 1}_${bIdx}`, boltGeo, matBrass);
      const boltRad = L.rBelly + 0.026 * S;
      bolt.position.set(sinA * boltRad, y0 + L.bodyH * bFrac, cosA * boltRad);
      bolt.rotation.y = ang;
      animGroup.add(bolt);
    }
  }
  ribGeo.dispose();
  footPadGeo.dispose();
  boltGeo.dispose();

  // 5. Front Heavy Latch Console & Glowing Status Core (+Z)
  const latchPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.068 * S, 0.070 * S], [0.068 * S, 0.070 * S], [0.056 * S, -0.068 * S], [0, -0.088 * S], [-0.056 * S, -0.068 * S]],
    0.032 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  const latchPlate = markNamedPart(makeMesh('pod_front_latch', latchPlateGeo, matMetal));
  latchPlate.position.set(0, yTop - 0.072 * S, L.rBelly + 0.008 * S);
  animGroup.add(latchPlate);
  latchPlateGeo.dispose();

  const statusBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.034 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const statusBezel = makeMesh('pod_status_bezel', statusBezelGeo, matTrim);
  statusBezel.position.set(0, yTop - 0.058 * S, L.rBelly + 0.024 * S);
  animGroup.add(statusBezel);
  statusBezelGeo.dispose();

  const statusGemGeo = makeRoundedBox(0.044 * S, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const statusGem = markNamedPart(makeMesh('pod_status_led', statusGemGeo, matGlow, false));
  statusGem.position.set(0, yTop - 0.058 * S, L.rBelly + 0.031 * S);
  animGroup.add(statusGem);
  statusGemGeo.dispose();

  // Front Hazard Stencil & Serial Decal (+Z)
  const matStencil = makeCanvasDecal('mat_pod_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stripe;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.stripe;
    for (let sx = -24; sx < w + 24; sx += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 12);
      ctx2d.lineTo(sx + 14, 12);
      ctx2d.lineTo(sx + 2, 30);
      ctx2d.lineTo(sx - 12, 30);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('POD-07', w * 0.5, h * 0.56, w - 36);
    ctx2d.fillStyle = pal.stripe;
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('FIELD EQUIP', w * 0.5, h * 0.82, w - 36);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.14 });
  mountSurfaceDecal('pod_front_stencil', hullMesh, matStencil, [0.19 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 6. Rear Hinge Assembly & Service Vent (-Z Back Detail)
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.072 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  for (const [kIdx, kx] of [[1, -0.064 * S], [2, 0.064 * S]]) {
    const knuckle = makeMesh(`pod_rear_hinge_${kIdx}`, hingeKnuckleGeo, matMetal);
    knuckle.position.set(kx, L.lidHingeY - 0.024 * S, L.lidHingeZ + 0.008 * S);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.19 * S, 10);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  const hingePin = markNamedPart(makeMesh('pod_hinge_pin', hingePinGeo, matBrass));
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const rearVentGeo = makeRecessedPanel(0.15 * S, 0.12 * S, 0.036 * S, 0.018 * S, 0.016 * S, 0.006 * S, { face: '-z' });
  const rearVent = markNamedPart(makeMesh('pod_rear_vent', rearVentGeo, matMetal));
  rearVent.position.set(0, y0 + L.bodyH * 0.50, -(L.rBelly + 0.004 * S));
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  // 7. Side Grab Handles (±X)
  const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.036 * S, 0.036 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * (L.rBelly - 0.004 * S);
    const hy = y0 + L.bodyH * 0.52;
    for (const sz of [-1, 1]) {
      const mount = makeMesh(`pod_handle_mount_${tag}_${sz > 0 ? 'f' : 'b'}`, handleMountGeo, matMetal);
      mount.position.set(hx + sx * 0.008 * S, hy, sz * 0.056 * S);
      animGroup.add(mount);
    }
    const gripPts = [
      [hx + sx * 0.004 * S, hy, -0.056 * S],
      [hx + sx * 0.048 * S, hy - 0.008 * S, -0.046 * S],
      [hx + sx * 0.052 * S, hy - 0.012 * S, 0],
      [hx + sx * 0.048 * S, hy - 0.008 * S, 0.046 * S],
      [hx + sx * 0.004 * S, hy, 0.056 * S]
    ];
    const gripGeo = makeTaperedTube(gripPts, 0.012 * S, 12, 8);
    const gripMesh = markNamedPart(makeMesh(`pod_side_handle_${tag}`, gripGeo, matBrass));
    animGroup.add(gripMesh);
    gripGeo.dispose();
  }
  handleMountGeo.dispose();

  // 8. Interior Foam Tray & Field Equipment Kit (Optional Structure Knob)
  const trayGeo = makeLatheProfile([
    [0, L.innerFloorY],
    [L.rInner * 0.94, L.innerFloorY],
    [L.rInner * 0.96, L.innerFloorY + 0.028 * S],
    [0, L.innerFloorY + 0.028 * S]
  ], radialSeg);
  const trayMesh = markNamedPart(makeMesh('pod_inner_tray', trayGeo, matTrim));
  animGroup.add(trayMesh);
  trayGeo.dispose();

  if (hasInteriorKit) {
    const trayTopY = L.innerFloorY + 0.026 * S;
    const availH = yTop - trayTopY - 0.022 * S;

    // Item A: Pressurized Fuel Canister (Rear-Left)
    const rCan = 0.064 * S;
    const canH = availH * 0.92;
    const canGeo = makeLatheProfile([
      [0, 0],
      [rCan * 0.92, 0],
      [rCan, canH * 0.08],
      [rCan, canH * 0.78],
      [rCan * 0.72, canH * 0.90],
      [rCan * 0.36, canH * 0.92],
      [rCan * 0.36, canH],
      [0, canH]
    ], 14);
    const canMesh = markNamedPart(makeMesh('pod_kit_canister', canGeo, matBrass));
    canMesh.position.set(-0.082 * S, trayTopY, -0.055 * S);
    animGroup.add(canMesh);
    canGeo.dispose();

    // Item B: Field Power Cell (Front-Right)
    const cellH = availH * 0.76;
    const cellGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, cellH, 0.095 * S, 0.012 * S, 2, 2.6));
    const cellMesh = markNamedPart(makeMesh('pod_kit_power_cell', cellGeo, matMetal));
    cellMesh.position.set(0.068 * S, trayTopY + cellH * 0.5, 0.055 * S);
    cellMesh.rotation.y = -0.32;
    animGroup.add(cellMesh);
    cellGeo.dispose();

    const cellBarGeo = makeRoundedBox(0.068 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.2);
    const cellBar = makeMesh('pod_kit_cell_led', cellBarGeo, matGlow, false);
    cellBar.position.set(0.068 * S, trayTopY + cellH + 0.004 * S, 0.055 * S);
    cellBar.rotation.y = -0.32;
    animGroup.add(cellBar);
    cellBarGeo.dispose();

    // Item C: Field Med/Tool Cylinder (Front-Left)
    const rMed = 0.050 * S;
    const medH = availH * 0.68;
    const medGeo = makeLatheProfile([
      [0, 0],
      [rMed, 0],
      [rMed, medH * 0.86],
      [rMed * 0.88, medH],
      [0, medH]
    ], 14);
    const medMesh = markNamedPart(makeMesh('pod_kit_med_tube', medGeo, matKit));
    medMesh.position.set(-0.072 * S, trayTopY, 0.082 * S);
    animGroup.add(medMesh);
    medGeo.dispose();
  }

  // 9. Hinged Hollow Domed Lid (Zeroed Rest Pose + Offset Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  // Hollow Domed Lid Shell (Recessed Underside Clears Interior Equipment)
  const lidProfile = [
    [L.rInner - 0.004 * S, 0],
    [L.rRim + 0.014 * S, 0],
    [L.rRim + 0.018 * S, L.lidH * 0.65],
    [L.rRim * 0.94, L.lidH],
    [L.rRim * 0.72, L.lidH + L.lidDomeH * 0.68],
    [L.rGauge * 1.18, L.lidH + L.lidDomeH],
    [0, L.lidH + L.lidDomeH],
    [0, L.lidH + L.lidDomeH * 0.45],
    [L.rInner * 0.78, L.lidH * 0.88],
    [L.rInner - 0.004 * S, L.lidH * 0.30],
    [L.rInner - 0.004 * S, 0]
  ];
  const lidGeo = makeLatheProfile(lidProfile, radialSeg);
  const lidMesh = markNamedPart(makeMesh('pod_domed_lid', lidGeo, matHull));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Top-Down Stepped Cross-Ribs (Offset in Y so zero coplanar Z-fighting)
  const crossRibXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rRim * 1.62, 0.024 * S, 0.036 * S, 0.006 * S, 1, 2.6));
  const crossRibX = makeMesh('pod_lid_rib_x', crossRibXGeo, matTrim);
  crossRibX.position.set(0, L.lidH + L.lidDomeH * 0.54, lidCenterZ);
  lidOffset.add(crossRibX);
  crossRibXGeo.dispose();

  const crossRibZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, L.rRim * 1.62, 0.006 * S, 1, 2.6));
  const crossRibZ = makeMesh('pod_lid_rib_z', crossRibZGeo, matTrim);
  crossRibZ.position.set(0, L.lidH + L.lidDomeH * 0.62, lidCenterZ);
  lidOffset.add(crossRibZ);
  crossRibZGeo.dispose();

  // Central Circular Pressure Gauge Bezel & Dial Decal
  const gaugeBaseY = L.lidH + L.lidDomeH - 0.006 * S;
  const gaugeH = 0.028 * S;
  const gaugeGeo = makeLatheProfile([
    [0, 0],
    [L.rGauge * 1.08, 0],
    [L.rGauge * 1.04, gaugeH],
    [0, gaugeH]
  ], 18);
  const gaugeMesh = markNamedPart(makeMesh('pod_top_gauge_bezel', gaugeGeo, matMetal));
  gaugeMesh.position.set(0, gaugeBaseY, lidCenterZ);
  lidOffset.add(gaugeMesh);
  gaugeGeo.dispose();

  const matGaugeDial = makeCanvasDecal('mat_pod_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#1B222A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.86, Math.PI * 0.75, Math.PI * 2.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF5252';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.86, Math.PI * 1.85, Math.PI * 2.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = pal.stripe;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.52, cy - r * 0.34);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PSI', cx, cy + r * 0.52, r * 1.1);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.12 });

  const dialDiam = L.rGauge * 1.76;
  mountSurfaceDecal('pod_top_gauge_dial', gaugeMesh, matGaugeDial, [dialDiam, dialDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0035 * S,
    parent: lidOffset
  });

  const lensGeo = new THREE.CylinderGeometry(L.rGauge * 0.90, L.rGauge * 0.90, 0.008 * S, 16);
  const lensMesh = makeMesh('pod_top_gauge_lens', lensGeo, matGlass, false);
  lensMesh.position.set(0, gaugeBaseY + gaugeH + 0.005 * S, lidCenterZ);
  lidOffset.add(lensMesh);
  lensGeo.dispose();

  // Asymmetric Hero Focal Accent: Side Beacon & Pressure Valve on Lid
  const beaconBaseGeo = makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.028 * S, 0.036 * S],
    [0, 0.036 * S]
  ], 12);
  const beaconBase = markNamedPart(makeMesh('pod_beacon_housing', beaconBaseGeo, matBrass));
  beaconBase.position.set(0.135 * S, L.lidH + L.lidDomeH * 0.42, lidCenterZ - 0.065 * S);
  lidOffset.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconBulbGeo = new THREE.SphereGeometry(0.021 * S, 10, 8);
  const beaconBulb = markNamedPart(makeMesh('pod_beacon_light', beaconBulbGeo, matGlow, false));
  beaconBulb.position.set(0.135 * S, L.lidH + L.lidDomeH * 0.42 + 0.044 * S, lidCenterZ - 0.065 * S);
  lidOffset.add(beaconBulb);
  beaconBulbGeo.dispose();

  // Front Locking Hasp Tongue on Lid
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.088 * S, 0.024 * S, 0.007 * S, 1, 2.8));
  const haspMesh = markNamedPart(makeMesh('pod_lid_hasp', haspGeo, matBrass));
  haspMesh.position.set(0, 0.004 * S, lidCenterZ + L.rRim + 0.020 * S);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  // Rear Hinge Straps on Lid
  const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.042 * S, 0.062 * S, 0.006 * S, 1, 2.8));
  for (const [sIdx, sx] of [[1, -0.064 * S], [2, 0.064 * S]]) {
    const strap = makeMesh(`pod_lid_hinge_strap_${sIdx}`, lidStrapGeo, matMetal);
    strap.position.set(sx, 0.018 * S, 0.024 * S);
    lidOffset.add(strap);
  }
  lidStrapGeo.dispose();

  // 10. Strongly-Bound Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.innerFloorY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-0.08 * S, L.innerFloorY + 0.05 * S, 0.06 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0.08 * S, L.innerFloorY + 0.05 * S, -0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, gaugeBaseY + gaugeH + 0.012 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_pod_body',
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