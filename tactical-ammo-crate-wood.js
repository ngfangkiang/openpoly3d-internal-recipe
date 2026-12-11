// Asset: tactical_ammo_crate_wood | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Blueprint: Hollow wooden tactical ammo crate with reinforced steel corner brackets, rope handles, stencil decals, and hinged hollow lid.

export const meta = {
  id: 'tactical_ammo_crate_wood',
  name: 'Tactical Wood Ammo Crate',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'ammo_resupply', 'customizable_colorway'],
  sceneTags: ['tactical', 'military', 'ammo', 'crate', 'wood', 'supply', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow crate interior for ammo tins, gear, or tactical pickups',
    slot_1: 'Left interior bay for tactical ammo cans or equipment packs',
    slot_2: 'Right interior bay for cartridge trays or field supplies',
    top_stack: 'Top center of lid for stacking crates, field radios, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_pine',
      options: ['olive_pine', 'desert_cedar', 'surplus_oak']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.98,
      min: 0.76,
      max: 1.24,
      step: 0.04
    },
    hasAmmoContents: {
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
      label: 'Olive Tactical Crate',
      values: { colorway: 'olive_pine', accentColor: '', crateWidth: 0.98, hasAmmoContents: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Crate',
      values: { colorway: 'surplus_oak', accentColor: '', crateWidth: 0.76, hasAmmoContents: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Desert Resupply',
      values: { colorway: 'desert_cedar', accentColor: '', crateWidth: 1.24, hasAmmoContents: true, openAmount: 0.65, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Beacon Supply',
      values: { colorway: 'olive_pine', accentColor: '#00E5FF', crateWidth: 1.02, hasAmmoContents: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Surplus Box',
      values: { colorway: 'desert_cedar', accentColor: '#FF9E2C', crateWidth: 1.12, hasAmmoContents: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'metal_ammo_can_50cal',
    'tactical_supply_barrel',
    'sandbag_barricade_wall',
    'field_radio_pack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_pine', 'desert_cedar', 'surplus_oak'], 'olive_pine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.76, 1.24, 0.98);
  const hasAmmoContents = options.hasAmmoContents !== undefined ? Boolean(options.hasAmmoContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasAmmoContents, openAmount, nightMode, scale: scaleVal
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
    olive_pine:   { wood: '#745B3C', trimWood: '#4E3D28', steel: '#4A5745', iron: '#343B43', brass: '#D4A24C', rope: '#A68B64', foam: '#2C3238', led: '#FF9E2C' },
    desert_cedar: { wood: '#9C7B50', trimWood: '#6E5233', steel: '#7D6E56', iron: '#3C3A36', brass: '#DFAC4F', rope: '#C2A87E', foam: '#34312D', led: '#FF9E2C' },
    surplus_oak:  { wood: '#805432', trimWood: '#55361E', steel: '#4D5764', iron: '#2E343D', brass: '#CFA048', rope: '#9C8360', foam: '#2A2F36', led: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_pine;
  const ledHex = resolveHex(accentColor, pal.led);
  const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);
  const weatherVal = roleProfile.weatheringPreset || 'subtle';

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.34 * S;
  const baseD = 0.52 * S;
  const skidH = 0.048 * S;
  const lidH = 0.086 * S;
  const lidOverhang = 0.014 * S;
  const wallT = 0.044 * S;
  const lidHingeY = skidH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = skidH + baseH * 0.24;
  const rRivet = 0.009 * S;
  const rHandle = 0.013 * S;
  const rKnuckle = 0.014 * S;
  const rShell = 0.015 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, skidH, lidH, lidOverhang, wallT,
    lidHingeY, lidHingeZ, cavityFloorY, rRivet, rHandle, rKnuckle, rShell
  });

  const matWood = makeMat('mat_crate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: weatherVal
  });
  const matTrimWood = makeMat('mat_crate_trim_wood', 'secondary_trim', {
    color: pal.trimWood, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: weatherVal
  });
  const matSteel = makeMat('mat_crate_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: weatherVal
  });
  const matIron = makeMat('mat_crate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_crate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRope = makeMat('mat_crate_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'woven_basket'
  });
  const matFoam = makeMat('mat_crate_foam', 'primary_surface', {
    color: pal.foam, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'rubber'
  });
  const matLed = makeMat('mat_crate_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_pine;
    const aHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.wood);
    if (matByName.mat_crate_trim_wood) matByName.mat_crate_trim_wood.color.set(p.trimWood);
    if (matByName.mat_crate_steel) matByName.mat_crate_steel.color.set(p.steel);
    if (matByName.mat_crate_iron) matByName.mat_crate_iron.color.set(p.iron);
    if (matByName.mat_crate_brass) matByName.mat_crate_brass.color.set(p.brass);
    if (matByName.mat_crate_rope) matByName.mat_crate_rope.color.set(p.rope);
    if (matByName.mat_crate_foam) matByName.mat_crate_foam.color.set(p.foam);
    if (matByName.mat_crate_led) {
      matByName.mat_crate_led.color.set(aHex);
      setDayEmissive(matByName.mat_crate_led, aHex, 0.22);
      setNightEmissive(matByName.mat_crate_led, aHex, 1.45);
    }
  });

  // Primary hollow crate body (upward cavity, zero AO inversion)
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.76, 0.010 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base', baseGeo, matWood));
  baseMesh.position.set(0, L.skidH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Bottom pallet skids
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, L.skidH + 0.010 * S, L.baseD - 0.024 * S, 0.010 * S, 2, smoothVal));
  for (const sx of [-1, 1]) {
    const skid = markNamedPart(makeMesh(`crate_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matTrimWood));
    skid.position.set(sx * (L.baseW * 0.5 - 0.095 * S), L.skidH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  // Outer perimeter framing battens (proud of walls to prevent Z-fighting)
  const horizBattenGeo = makeRoundedBox(L.baseW - 0.08 * S, 0.044 * S, 0.024 * S, 0.007 * S, 2, smoothVal);
  const sideBattenGeo = makeRoundedBox(0.024 * S, 0.044 * S, L.baseD - 0.08 * S, 0.007 * S, 2, smoothVal);
  for (const sz of [-1, 1]) {
    for (const [ti, ty] of [[1, L.skidH + 0.040 * S], [2, L.lidHingeY - 0.036 * S]]) {
      const batten = makeMesh(`crate_batten_fb_${sz > 0 ? 'f' : 'b'}_${ti}`, horizBattenGeo, matTrimWood);
      batten.position.set(0, ty, sz * (L.baseD * 0.5 + 0.004 * S));
      animGroup.add(batten);
    }
  }
  for (const sx of [-1, 1]) {
    for (const [ti, ty] of [[1, L.skidH + 0.040 * S], [2, L.lidHingeY - 0.036 * S]]) {
      const batten = makeMesh(`crate_batten_lr_${sx > 0 ? 'l' : 'r'}_${ti}`, sideBattenGeo, matTrimWood);
      batten.position.set(sx * (L.baseW * 0.5 + 0.004 * S), ty, 0);
      animGroup.add(batten);
    }
  }
  horizBattenGeo.dispose();
  sideBattenGeo.dispose();

  // Steel corner brackets + 1.5x domed rivets
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.baseH + 0.008 * S, 0.058 * S, 0.010 * S, 2, smoothVal));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cx = sx * (L.baseW * 0.5 - 0.012 * S);
      const cz = sz * (L.baseD * 0.5 - 0.012 * S);
      const post = makeMesh(`crate_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matSteel);
      post.position.set(cx, L.skidH + L.baseH * 0.5, cz);
      animGroup.add(post);

      for (const [ri, ry] of [[1, L.skidH + 0.046 * S], [2, L.lidHingeY - 0.042 * S]]) {
        const rvF = makeMesh(`crate_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${ri}`, rivetGeo, matBrass);
        rvF.position.set(cx, ry, sz * (L.baseD * 0.5 + 0.018 * S));
        animGroup.add(rvF);
      }
    }
  }
  cornerPostGeo.dispose();

  // Side rope carry handles + steel cleats
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.042 * S, 0.16 * S, 0.006 * S, 2, smoothVal));
  const ropePts = [
    [0.010 * S, 0.0, -0.058 * S],
    [0.036 * S, -0.038 * S, -0.036 * S],
    [0.042 * S, -0.054 * S, 0.0],
    [0.036 * S, -0.038 * S, 0.036 * S],
    [0.010 * S, 0.0, 0.058 * S]
  ];
  for (const sx of [-1, 1]) {
    const cleat = makeMesh(`crate_handle_cleat_${sx > 0 ? 'l' : 'r'}`, cleatGeo, matIron);
    cleat.position.set(sx * (L.baseW * 0.5 + 0.008 * S), L.skidH + L.baseH * 0.62, 0);
    animGroup.add(cleat);

    const sidePts = ropePts.map(([px, py, pz]) => [sx * px, py, pz]);
    const ropeGeo = makeTaperedTube(sidePts, L.rHandle, 12, 8, { profile: 'round', capEnds: true });
    const rope = markNamedPart(makeMesh(`crate_rope_handle_${sx > 0 ? 'l' : 'r'}`, ropeGeo, matRope));
    rope.position.set(sx * (L.baseW * 0.5 + 0.010 * S), L.skidH + L.baseH * 0.61, 0);
    animGroup.add(rope);
    ropeGeo.dispose();
  }
  cleatGeo.dispose();

  // Front draw-latch lower plates + central tactical RFID beacon seal
  const latchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.072 * S, 0.026 * S, 0.006 * S, 2, smoothVal));
  for (const [li, lx] of [[1, -L.baseW * 0.27], [2, L.baseW * 0.27]]) {
    const lb = markNamedPart(makeMesh(`crate_latch_base_${li}`, latchBaseGeo, matIron));
    lb.position.set(lx, L.lidHingeY - 0.044 * S, L.baseD * 0.5 + 0.016 * S);
    animGroup.add(lb);
  }
  latchBaseGeo.dispose();

  const sealBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, 0.024 * S, 0.007 * S, 2, smoothVal));
  const sealBezel = markNamedPart(makeMesh('crate_status_bezel', sealBezelGeo, matIron));
  sealBezel.position.set(0, L.lidHingeY - 0.036 * S, L.baseD * 0.5 + 0.016 * S);
  animGroup.add(sealBezel);
  sealBezelGeo.dispose();

  const ledGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
  const ledMesh = markNamedPart(makeMesh('crate_status_led', ledGeo, matLed, false));
  ledMesh.scale.set(1.35, 0.75, 0.65);
  ledMesh.position.set(0, L.lidHingeY - 0.036 * S, L.baseD * 0.5 + 0.028 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // Rear heavy strap hinge plates + knuckles (back-3/4 detail)
  const rearLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.12 * S, 0.022 * S, 0.005 * S, 2, smoothVal));
  const knuckleGeo = new THREE.CylinderGeometry(L.rKnuckle, L.rKnuckle, 0.068 * S, 8);
  knuckleGeo.rotateZ(Math.PI / 2);
  for (const [hi, hx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const leaf = makeMesh(`crate_rear_hinge_base_${hi}`, rearLeafGeo, matIron);
    leaf.position.set(hx, L.lidHingeY - 0.062 * S, L.lidHingeZ - 0.012 * S);
    animGroup.add(leaf);

    const knuckle = makeMesh(`crate_rear_hinge_pin_${hi}`, knuckleGeo, matBrass);
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.014 * S);
    animGroup.add(knuckle);
  }
  rearLeafGeo.dispose();
  knuckleGeo.dispose();

  // Front military stencil decal (clear center panel between battens)
  const matFrontStencil = makeCanvasDecal('mat_crate_front_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8D59E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8D59E';
    ctx2d.fillRect(22, 22, 22, h - 44);
    ctx2d.fillRect(w - 44, 22, 22, h - 44);
    ctx2d.font = 'bold 46px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AMMO 7.62MM', w * 0.5, h * 0.38, w - 120);
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillText('LOT 04-B  ·  240 RDS', w * 0.5, h * 0.72, w - 120);
  }, { width: 512, height: 192, roughness: 0.72, metalness: 0.04 });
  mountSurfaceDecal('crate_front_stencil', baseMesh, matFrontStencil, [L.baseW * 0.56, L.baseH * 0.44], {
    face: '+z',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Optional tactical ammo interior contents
  if (hasAmmoContents) {
    const innerW = L.baseW - L.wallT * 2 - 0.016 * S;
    const innerD = L.baseD - L.wallT * 2 - 0.016 * S;
    const foamH = 0.068 * S;
    const foamGeo = makeRoundedBox(innerW, foamH, innerD, 0.008 * S, 1, 2.4);
    const foamMesh = markNamedPart(makeMesh('crate_foam_insert', foamGeo, matFoam));
    foamMesh.position.set(0, L.cavityFloorY + foamH * 0.5, 0);
    animGroup.add(foamMesh);
    foamGeo.dispose();

    const divGeo = makeRoundedBox(0.022 * S, L.baseH * 0.52, innerD - 0.010 * S, 0.004 * S, 1, 2.4);
    const divider = makeMesh('crate_interior_divider', divGeo, matTrimWood);
    divider.position.set(0, L.cavityFloorY + L.baseH * 0.26, 0);
    animGroup.add(divider);
    divGeo.dispose();

    // Left bay: steel mini ammo tin + carry handle
    const tinW = Math.min(innerW * 0.40, 0.28 * S);
    const tinH = 0.14 * S;
    const tinD = innerD * 0.74;
    const tinGeo = bakeConvexEdgeHighlight(makeRoundedBox(tinW, tinH, tinD, 0.010 * S, 2, smoothVal));
    const tinMesh = markNamedPart(makeMesh('crate_ammo_tin', tinGeo, matSteel));
    tinMesh.position.set(-innerW * 0.25, L.cavityFloorY + foamH + tinH * 0.5 - 0.008 * S, 0);
    tinMesh.rotation.y = (rand() - 0.5) * 0.06;
    animGroup.add(tinMesh);
    tinGeo.dispose();

    const tinCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(tinW + 0.012 * S, 0.024 * S, tinD + 0.012 * S, 0.006 * S, 2, smoothVal));
    const tinCap = makeMesh('crate_ammo_tin_lid', tinCapGeo, matIron);
    tinCap.position.set(-innerW * 0.25, L.cavityFloorY + foamH + tinH + 0.002 * S, 0);
    tinCap.rotation.y = tinMesh.rotation.y;
    animGroup.add(tinCap);
    tinCapGeo.dispose();

    // Right bay: brass rifle cartridge rows (closed watertight lathe solids)
    const shellH = 0.125 * S;
    const shellGeo = makeLatheProfile([
      [0, 0],
      [L.rShell * 1.04, 0],
      [L.rShell * 1.04, shellH * 0.09],
      [L.rShell * 0.96, shellH * 0.13],
      [L.rShell * 0.92, shellH * 0.58],
      [L.rShell * 0.62, shellH * 0.72],
      [L.rShell * 0.58, shellH * 0.84],
      [L.rShell * 0.28, shellH * 0.95],
      [0, shellH]
    ], 10);
    const cols = Math.max(3, Math.floor((innerW * 0.42) / (L.rShell * 2.55)));
    const rows = 2;
    const stepX = (innerW * 0.36) / Math.max(1, cols - 1);
    const stepZ = L.rShell * 3.1;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const sx = innerW * 0.09 + c * stepX;
        const sz = (r - 0.5) * stepZ;
        const shell = makeMesh(`crate_shell_${r + 1}_${c + 1}`, shellGeo, matBrass);
        shell.position.set(sx, L.cavityFloorY + foamH - 0.012 * S, sz);
        animGroup.add(shell);
      }
    }
    shellGeo.dispose();
  }

  // Zeroed hinge pivot for lid (opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  // Hollow downward-opening tactical lid (prevents interior loot clipping)
  const lidW = L.baseW + L.lidOverhang * 2;
  const lidD = L.baseD + L.lidOverhang * 2;
  const lidGeo = makeRecessedPanel(lidW, L.lidH, lidD, 0.044 * S, L.lidH * 0.58, 0.010 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('crate_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Lid stacking cleats + steel reinforcement straps + rivets
  const cleatTopGeo = makeRoundedBox(0.068 * S, 0.022 * S, lidD - 0.036 * S, 0.006 * S, 2, smoothVal);
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.lidH + 0.018 * S, lidD + 0.018 * S, 0.006 * S, 2, smoothVal));
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.056 * S, 0.024 * S, 0.005 * S, 2, smoothVal));

  for (const [si, sx] of [[1, -L.baseW * 0.36], [2, L.baseW * 0.36]]) {
    const topCleat = makeMesh(`crate_lid_cleat_${si}`, cleatTopGeo, matTrimWood);
    topCleat.position.set(sx, L.lidH + 0.008 * S, L.baseD * 0.5);
    lidOffset.add(topCleat);
  }
  for (const [bi, bx] of [[1, -L.baseW * 0.27], [2, L.baseW * 0.27]]) {
    const strap = makeMesh(`crate_lid_strap_${bi}`, strapGeo, matSteel);
    strap.position.set(bx, L.lidH * 0.5 + 0.004 * S, L.baseD * 0.5);
    lidOffset.add(strap);

    const clasp = makeMesh(`crate_lid_clasp_${bi}`, claspGeo, matBrass);
    clasp.position.set(bx, 0.012 * S, L.baseD + L.lidOverhang + 0.010 * S);
    lidOffset.add(clasp);

    for (const [ri, rz] of [[1, 0.08 * S], [2, L.baseD - 0.08 * S]]) {
      const rvTop = makeMesh(`crate_lid_rivet_${bi}_${ri}`, rivetGeo, matBrass);
      rvTop.position.set(bx, L.lidH + 0.014 * S, rz);
      lidOffset.add(rvTop);
    }
  }
  cleatTopGeo.dispose();
  strapGeo.dispose();
  claspGeo.dispose();
  rivetGeo.dispose();

  // Top-down tactical lid stencil decal
  const matTopStencil = makeCanvasDecal('mat_crate_top_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8D59E';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8D59E';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ORDNANCE · TOP', w * 0.5, h * 0.36, w - 40);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('STACK MAX 4', w * 0.5, h * 0.70, w - 40);
  }, { width: 384, height: 160, roughness: 0.72, metalness: 0.04 });
  mountSurfaceDecal('crate_lid_top_stencil', lidMesh, matTopStencil, [L.baseW * 0.42, L.baseD * 0.44], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Strongly-bound sockets
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.22, L.cavityFloorY + 0.11 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.baseW * 0.22, L.cavityFloorY + 0.11 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.020 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  // Analytical colliders
  addAutoCollider(baseMesh, {
    name: 'col_crate_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_crate_lid',
    type: 'box',
    parentNode: lidOffset,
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