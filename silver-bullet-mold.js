// Asset: silver_bullet_mold | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Hinged cast-iron silver bullet mold on a smithing slate plinth with sprue cutter, cooling tray & optional crucible stand.
export const meta = {
  id: 'silver_bullet_mold',
  name: 'Silver Bullet Mold',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['crafting', 'silver', 'bullet', 'mold', 'forge', 'alchemy', 'hunter', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the open bullet mold cavity for molten silver VFX or cast pickups',
    top_stack: 'Top of the closed mold sprue plate for stacking small tools or ingots',
    slot_1: 'Brass cooling tray slot for freshly cast silver rounds or small vials'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hunter_iron',
      options: ['hunter_iron', 'alchemist_brass', 'obsidian_forge']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    moldWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.92,
      step: 0.04
    },
    cavityCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasCrucibleStand: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Hunter Iron Mold',
      values: { colorway: 'hunter_iron', accentColor: '', moldWidth: 0.72, cavityCount: 3, hasCrucibleStand: true, openAmount: 0.35, nightMode: false }
    },
    compact_min: {
      label: 'Field Twin-Cavity Mold',
      values: { colorway: 'hunter_iron', accentColor: '', moldWidth: 0.56, cavityCount: 2, hasCrucibleStand: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Master Quad Casting Rig',
      values: { colorway: 'alchemist_brass', accentColor: '', moldWidth: 0.92, cavityCount: 4, hasCrucibleStand: true, openAmount: 0.65, nightMode: false }
    },
    night_or_state: {
      label: 'Moonlit Silver Pour',
      values: { colorway: 'obsidian_forge', accentColor: '#00E5FF', moldWidth: 0.76, cavityCount: 3, hasCrucibleStand: true, openAmount: 0.45, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Brass Quad Block',
      values: { colorway: 'alchemist_brass', accentColor: '#FF9E2C', moldWidth: 0.80, cavityCount: 4, hasCrucibleStand: false, openAmount: 0.85, nightMode: false }
    }
  },
  relatedAssets: [
    'molten_silver_crucible',
    'blacksmith_ingot_stack',
    'alchemist_powder_flask',
    'hunter_workbench_vise'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hunter_iron', 'alchemist_brass', 'obsidian_forge'], 'hunter_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const moldWidth = clamp(options.moldWidth, 0.56, 0.92, 0.72);
  const cavityCount = clampInt(options.cavityCount, 2, 4, 3);
  const hasCrucibleStand = options.hasCrucibleStand !== undefined ? Boolean(options.hasCrucibleStand) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, moldWidth, cavityCount, hasCrucibleStand, openAmount, nightMode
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
    hunter_iron:     { wood: '#6B4426', handle: '#8C5832', slate: '#525A66', iron: '#3A414C', brass: '#D4A24C', silver: '#DCE6F0', molten: '#8BE9FD' },
    alchemist_brass: { wood: '#7D4E2B', handle: '#9C6B3F', slate: '#5E636E', iron: '#4B443E', brass: '#E2B454', silver: '#E6EEF5', molten: '#FFAE42' },
    obsidian_forge:  { wood: '#4B3629', handle: '#6E4726', slate: '#3B414D', iron: '#2A303A', brass: '#B89352', silver: '#CFDCEB', molten: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.hunter_iron;
  const moltenHex = resolveHex(accentColor, pal.molten);

  const plinthW = moldWidth;
  const plinthH = 0.068;
  const plinthD = 0.48;
  const slateW = plinthW - 0.072;
  const slateH = 0.014;
  const slateD = plinthD - 0.072;
  const slateTopY = plinthH + slateH - 0.004;

  const moldW = clamp(0.18 + cavityCount * 0.058, 0.28, plinthW * 0.56, 0.354);
  const moldD = 0.145;
  const lowerMoldH = 0.088;
  const upperMoldH = 0.076;
  const moldX = hasCrucibleStand ? -plinthW * 0.15 : 0;
  const moldZ = -0.045;
  const moldSplitY = slateTopY + lowerMoldH - 0.006;
  const moldRearZ = moldZ - moldD * 0.5;
  const spruePlateH = 0.016;

  const rCrucible = 0.074;
  const rTripod = 0.086;
  const crucibleX = Math.min(
    plinthW * 0.5 - rTripod - 0.024,
    Math.max(moldX + moldW * 0.5 + rTripod + 0.032, plinthW * 0.28)
  );
  const crucibleZ = -0.055;
  const tripodH = 0.105;

  const trayW = 0.152;
  const trayD = 0.104;
  const trayH = 0.024;
  const trayX = hasCrucibleStand ? crucibleX : plinthW * 0.27;
  const trayZ = 0.132;

  const L = strictLayout({
    plinthW, plinthH, plinthD, slateW, slateH, slateD, slateTopY,
    moldW, moldD, lowerMoldH, upperMoldH, moldX, moldZ, moldSplitY, moldRearZ, spruePlateH,
    rCrucible, rTripod, crucibleX, crucibleZ, tripodH,
    trayW, trayD, trayH, trayX, trayZ,
    cavityCount, hasCrucibleStand
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.4);
  const weatherMode = roleProfile.weatheringPreset || 'subtle';

  const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: weatherMode
  });
  const matHandle = makeMat('mat_handle_wood', 'wood_natural', {
    color: pal.handle, roughness: 0.68, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matSlate = makeMat('mat_hearth_slate', 'stone_mineral', {
    color: pal.slate, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: weatherMode
  });
  const matIron = makeMat('mat_mold_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microTexture: true, microKind: 'metal', weathering: weatherMode
  });
  const matBrass = makeMat('mat_mold_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSilver = makeMat('mat_pure_silver', 'metal_hardware', {
    color: pal.silver, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
  });
  const matMolten = makeMat('mat_molten_silver', 'emissive_core', {
    color: moltenHex, roughness: 0.14, metalness: 0.15,
    emissive: moltenHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: moltenHex, dayEmissiveIntensity: 0.24,
    nightEmissive: moltenHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matFrontPlaque = makeCanvasDecal('mat_mold_front_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#DCE6F0';
    ctx2d.beginPath();
    ctx2d.arc(46, h * 0.5, 16, 0.35, Math.PI * 2 - 0.35);
    ctx2d.arc(54, h * 0.5, 13, Math.PI * 2 - 0.35, 0.35, true);
    ctx2d.fill();
    ctx2d.fillStyle = '#F2D28B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AG-999 MOLD', w * 0.58, h * 0.52, w - 110);
  }, { width: 256, height: 80, roughness: 0.32, metalness: 0.25 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hunter_iron;
    const mHex = rHex(applied.accentColor, p.molten);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
    if (matByName.mat_handle_wood) matByName.mat_handle_wood.color.set(p.handle);
    if (matByName.mat_hearth_slate) matByName.mat_hearth_slate.color.set(p.slate);
    if (matByName.mat_mold_iron) matByName.mat_mold_iron.color.set(p.iron);
    if (matByName.mat_mold_brass) matByName.mat_mold_brass.color.set(p.brass);
    if (matByName.mat_pure_silver) matByName.mat_pure_silver.color.set(p.silver);
    if (matByName.mat_molten_silver) {
      matByName.mat_molten_silver.color.set(mHex);
      setDayEmissive(matByName.mat_molten_silver, mHex, 0.24);
      setNightEmissive(matByName.mat_molten_silver, mHex, 1.45);
    }
  });

  // 1. Workbench Smithing Plinth & Heat-Resistant Slate Deck
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014, 2, smooth, 0.96);
  const plinthMesh = markNamedPart(makeMesh('mold_workbench_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const slateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slateW, L.slateH, L.slateD, 0.006, 1, 2.6));
  const slateMesh = markNamedPart(makeMesh('mold_slate_deck', slateGeo, matSlate));
  slateMesh.position.set(0, L.plinthH + L.slateH * 0.5 - 0.004, 0);
  animGroup.add(slateMesh);
  slateGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, L.plinthH + 0.006, 0.044, 0.008, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0085, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cMesh = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
      cMesh.position.set(sx * (L.plinthW * 0.5 - 0.016), L.plinthH * 0.5, sz * (L.plinthD * 0.5 - 0.016));
      animGroup.add(cMesh);

      const rTop = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rTop.position.set(sx * (L.plinthW * 0.5 - 0.018), L.plinthH + 0.003, sz * (L.plinthD * 0.5 - 0.018));
      animGroup.add(rTop);
    }
  }
  cornerGeo.dispose();

  mountSurfaceDecal('mold_front_nameplate', plinthMesh, matFrontPlaque, [0.22, 0.046], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.036, 0.012, 0.004, 1, 2.8));
  const rearPlate = makeMesh('plinth_rear_stamp', rearPlateGeo, matBrass);
  rearPlate.position.set(0, L.plinthH * 0.52, -L.plinthD * 0.5 - 0.002);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  // Shared Ogive Silver Bullet Lathe Profile (watertight capped)
  const bulletGeo = makeLatheProfile([
    [0, 0],
    [0.0135, 0],
    [0.0145, 0.005],
    [0.0142, 0.015],
    [0.0128, 0.018],
    [0.0142, 0.022],
    [0.0138, 0.034],
    [0.0112, 0.048],
    [0.0068, 0.060],
    [0.0022, 0.068],
    [0, 0.071]
  ], 14, null, 45);

  const handleGripGeo = makeLatheProfile([
    [0, 0],
    [0.015, 0.002],
    [0.018, 0.025],
    [0.022, 0.075],
    [0.020, 0.125],
    [0.014, 0.148],
    [0, 0.154]
  ], 14, null, 50);

  const ferruleGeo = makeLatheProfile([
    [0, 0],
    [0.018, 0],
    [0.019, 0.012],
    [0.017, 0.024],
    [0, 0.024]
  ], 12, null, 45);

  // 2. Lower Cast-Iron Mold Block (Fixed on Slate Deck)
  const lowerMoldGeo = makeRecessedPanel(L.moldW, L.lowerMoldH, L.moldD, 0.028, 0.026, 0.008, { upAxis: '+y' });
  const lowerMold = markNamedPart(makeMesh('mold_lower_block', lowerMoldGeo, matIron));
  lowerMold.position.set(L.moldX, L.slateTopY + L.lowerMoldH * 0.5 - 0.006, L.moldZ);
  animGroup.add(lowerMold);
  lowerMoldGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.026, 0.056, 0.006, 1, 2.8));
  const boltGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.011, 0.011, 0.016, 6)));
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`mold_mount_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matIron);
    lug.position.set(L.moldX + sx * (L.moldW * 0.5 + 0.014), L.slateTopY + 0.008, L.moldZ);
    animGroup.add(lug);

    const bolt = makeMesh(`mold_mount_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
    bolt.position.set(L.moldX + sx * (L.moldW * 0.5 + 0.018), L.slateTopY + 0.024, L.moldZ);
    animGroup.add(bolt);
  }
  lugGeo.dispose();
  boltGeo.dispose();

  const rPin = 0.0075;
  const pinGeo = new THREE.CylinderGeometry(rPin * 0.85, rPin, 0.026, 10);
  for (const sx of [-1, 1]) {
    const alignPin = makeMesh(`mold_align_pin_${sx > 0 ? 'l' : 'r'}`, pinGeo, matBrass);
    alignPin.position.set(L.moldX + sx * (L.moldW * 0.5 - 0.016), L.moldSplitY + 0.007, L.moldZ + L.moldD * 0.5 - 0.016);
    animGroup.add(alignPin);
  }
  pinGeo.dispose();

  const cavitySpacing = (L.moldW - 0.095) / Math.max(1, L.cavityCount - 1);
  const cavityStartX = L.cavityCount === 1 ? 0 : -(cavitySpacing * (L.cavityCount - 1)) * 0.5;
  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.014, 0.088, 0.004, 1, 2.6));
  for (let i = 0; i < L.cavityCount; i++) {
    const cx = L.moldX + cavityStartX + i * cavitySpacing;
    const cradle = makeMesh(`mold_cavity_cradle_${i + 1}`, cradleGeo, matBrass);
    cradle.position.set(cx, L.moldSplitY - 0.019, L.moldZ);
    animGroup.add(cradle);

    const castBullet = makeMesh(`mold_cavity_bullet_${i + 1}`, bulletGeo, matSilver);
    castBullet.rotation.x = Math.PI * 0.5;
    castBullet.position.set(cx, L.moldSplitY - 0.008, L.moldZ - 0.036);
    animGroup.add(castBullet);
  }
  cradleGeo.dispose();

  // Lower Front Handle (Stationary Tang + Turned Walnut Grip)
  const lowerTang = makeStrutBetween(
    'mold_lower_tang',
    [L.moldX, L.moldSplitY - 0.032, L.moldZ + L.moldD * 0.5 - 0.015],
    [L.moldX, L.moldSplitY - 0.044, L.moldZ + L.moldD * 0.5 + 0.052],
    [0.013, 0.012], matIron, { parent: animGroup }
  );
  const lowerFerrule = makeMesh('mold_lower_ferrule', ferruleGeo, matBrass);
  lowerFerrule.rotation.x = Math.PI * 0.5;
  lowerFerrule.position.set(L.moldX, L.moldSplitY - 0.044, L.moldZ + L.moldD * 0.5 + 0.042);
  animGroup.add(lowerFerrule);

  const lowerHandle = markNamedPart(makeMesh('mold_lower_handle', handleGripGeo, matHandle));
  lowerHandle.rotation.x = Math.PI * 0.5;
  lowerHandle.position.set(L.moldX, L.moldSplitY - 0.044, L.moldZ + L.moldD * 0.5 + 0.062);
  animGroup.add(lowerHandle);

  // Rear Hinge Knuckle & Brass Axle Pin
  const rHinge = 0.016;
  const knuckleGeo = new THREE.CylinderGeometry(rHinge, rHinge, L.moldW * 0.68, 12);
  const knuckle = makeMesh('mold_hinge_knuckle', knuckleGeo, matIron);
  knuckle.rotation.z = Math.PI * 0.5;
  knuckle.position.set(L.moldX, L.moldSplitY, L.moldRearZ - 0.004);
  animGroup.add(knuckle);
  knuckleGeo.dispose();

  const axleGeo = new THREE.CylinderGeometry(rHinge * 0.56, rHinge * 0.56, L.moldW * 0.82, 10);
  const axlePin = makeMesh('mold_hinge_pin', axleGeo, matBrass);
  axlePin.rotation.z = Math.PI * 0.5;
  axlePin.position.set(L.moldX, L.moldSplitY, L.moldRearZ - 0.004);
  animGroup.add(axlePin);
  axleGeo.dispose();

  // 3. Upper Hinged Mold Block (Zeroed lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.moldX, L.moldSplitY, L.moldRearZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const upperMoldGeo = makeRecessedPanel(L.moldW, L.upperMoldH, L.moldD, 0.028, 0.022, 0.008, { upAxis: '-y' });
  const upperMold = markNamedPart(makeMesh('mold_upper_block', upperMoldGeo, matIron));
  upperMold.position.set(0, L.upperMoldH * 0.5, L.moldD * 0.5);
  lidOffset.add(upperMold);
  upperMoldGeo.dispose();

  const upperRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030, 0.018, L.moldD + 0.016, 0.005, 1, 2.8));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`mold_upper_strap_${sx > 0 ? 'l' : 'r'}`, upperRibGeo, matBrass);
    rib.position.set(sx * (L.moldW * 0.34), L.upperMoldH * 0.52, L.moldD * 0.5);
    lidOffset.add(rib);

    const cheek = makeMesh(`mold_hinge_cheek_${sx > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(rHinge * 1.05, rHinge * 1.05, 0.024, 10), matBrass);
    cheek.rotation.z = Math.PI * 0.5;
    cheek.position.set(sx * (L.moldW * 0.36), 0.002, -0.004);
    lidOffset.add(cheek);
  }
  upperRibGeo.dispose();

  const upperGrooveGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.010, 0.082, 0.003, 1, 2.4));
  for (let i = 0; i < L.cavityCount; i++) {
    const cx = cavityStartX + i * cavitySpacing;
    const groove = makeMesh(`mold_upper_cavity_${i + 1}`, upperGrooveGeo, matSilver);
    groove.position.set(cx, 0.018, L.moldD * 0.5);
    lidOffset.add(groove);
  }
  upperGrooveGeo.dispose();

  // Upper Front Handle
  makeStrutBetween(
    'mold_upper_tang',
    [0, L.upperMoldH * 0.44, L.moldD - 0.014],
    [0, L.upperMoldH * 0.58, L.moldD + 0.052],
    [0.013, 0.012], matIron, { parent: lidOffset }
  );
  const upperFerrule = makeMesh('mold_upper_ferrule', ferruleGeo, matBrass);
  upperFerrule.rotation.x = Math.PI * 0.5;
  upperFerrule.position.set(0, L.upperMoldH * 0.58, L.moldD + 0.042);
  lidOffset.add(upperFerrule);

  const upperHandle = markNamedPart(makeMesh('mold_upper_handle', handleGripGeo, matHandle));
  upperHandle.rotation.x = Math.PI * 0.5;
  upperHandle.position.set(0, L.upperMoldH * 0.58, L.moldD + 0.062);
  lidOffset.add(upperHandle);

  // Pivoting Brass Sprue Cutter Plate & Conical Pouring Funnels
  const spruePivotX = -L.moldW * 0.38;
  const spruePivot = markNamedPart(mountPivotAtLocal('sprue_pivot', lidOffset, [spruePivotX, L.upperMoldH + L.spruePlateH * 0.5 - 0.003, L.moldD * 0.5], {
    role: 'sprue_cutter',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-45, 45] }
  }));

  const spruePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.028, -0.032], [L.moldW * 0.86, -0.026], [L.moldW * 0.94, 0],
      [L.moldW * 0.86, 0.026], [-0.028, 0.032], [-0.044, 0]
    ],
    L.spruePlateH, 0.0035, { axis: 'y', cornerRadius: 0.006, bevelSegments: 1 }
  ));
  const spruePlate = markNamedPart(makeMesh('mold_sprue_plate', spruePlateGeo, matBrass));
  spruePlate.position.set(0, 0, 0);
  spruePivot.add(spruePlate);
  spruePlateGeo.dispose();

  const sprueScrew = makeMesh('mold_sprue_screw', new THREE.CylinderGeometry(0.012, 0.012, 0.022, 10), matIron);
  sprueScrew.position.set(0, 0.006, 0);
  spruePivot.add(sprueScrew);

  const funnelGeo = makeLatheProfile([
    [0, 0],
    [0.011, 0],
    [0.013, 0.008],
    [0.021, 0.024],
    [0.017, 0.026],
    [0.009, 0.012],
    [0, 0.010]
  ], 12, null, 45);
  const beadGeo = new THREE.SphereGeometry(0.0095, 8, 6);
  for (let i = 0; i < L.cavityCount; i++) {
    const fx = (cavityStartX + i * cavitySpacing) - spruePivotX;
    const funnel = makeMesh(`mold_sprue_funnel_${i + 1}`, funnelGeo, matIron);
    funnel.position.set(fx, L.spruePlateH * 0.42, 0);
    spruePivot.add(funnel);

    const bead = makeMesh(`mold_sprue_bead_${i + 1}`, beadGeo, matMolten, false);
    bead.position.set(fx, L.spruePlateH * 0.42 + 0.013, 0);
    spruePivot.add(bead);
  }
  funnelGeo.dispose();
  beadGeo.dispose();

  // 4. Brass Cooling Tray & Freshly Cast Silver Bullets
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.014, 0.015, 0.004, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('silver_cooling_tray', trayGeo, matBrass));
  trayMesh.position.set(L.trayX, L.slateTopY + L.trayH * 0.5 - 0.004, L.trayZ);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const bStand = makeMesh('cast_bullet_standing', bulletGeo, matSilver);
  bStand.position.set(L.trayX + 0.036, L.slateTopY + 0.005, L.trayZ - 0.012);
  animGroup.add(bStand);

  for (let i = 0; i < 2; i++) {
    const bLay = makeMesh(`cast_bullet_tray_${i + 1}`, bulletGeo, matSilver);
    bLay.rotation.set(0, (i === 0 ? 0.14 : -0.18) + (rand() - 0.5) * 0.08, -Math.PI * 0.5);
    bLay.position.set(L.trayX - 0.048, L.slateTopY + 0.019, L.trayZ + (i === 0 ? -0.018 : 0.018));
    animGroup.add(bLay);
  }

  // 5. Optional Molten Silver Crucible & Tripod Stand (Structure Knob)
  if (L.hasCrucibleStand) {
    const ringGeo = new THREE.TorusGeometry(L.rCrucible * 0.96, 0.011, 8, 18);
    const tripodRing = markNamedPart(makeMesh('crucible_tripod_ring', ringGeo, matIron));
    tripodRing.rotation.x = Math.PI * 0.5;
    tripodRing.position.set(L.crucibleX, L.slateTopY + L.tripodH, L.crucibleZ);
    animGroup.add(tripodRing);
    ringGeo.dispose();

    for (let i = 0; i < 3; i++) {
      const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
      const topPt = [
        L.crucibleX + Math.cos(ang) * (L.rCrucible * 0.94),
        L.slateTopY + L.tripodH,
        L.crucibleZ + Math.sin(ang) * (L.rCrucible * 0.94)
      ];
      const botPt = [
        L.crucibleX + Math.cos(ang) * L.rTripod,
        L.slateTopY - 0.006,
        L.crucibleZ + Math.sin(ang) * L.rTripod
      ];
      makeStrutBetween(`crucible_tripod_leg_${i + 1}`, topPt, botPt, [0.009, 0.011], matIron, { parent: animGroup });
    }

    const potGeo = makeLatheProfile([
      [0, 0],
      [0.046, 0.003],
      [0.068, 0.032],
      [0.074, 0.082],
      [0.078, 0.106],
      [0.064, 0.108],
      [0.058, 0.076],
      [0, 0.072]
    ], 16, null, 45);
    const potMesh = markNamedPart(makeMesh('molten_silver_crucible', potGeo, matSlate));
    potMesh.position.set(L.crucibleX, L.slateTopY + L.tripodH - 0.038, L.crucibleZ);
    animGroup.add(potMesh);
    potGeo.dispose();

    const poolGeo = new THREE.CylinderGeometry(0.060, 0.058, 0.012, 16);
    const moltenPool = markNamedPart(makeMesh('crucible_molten_pool', poolGeo, matMolten, false));
    moltenPool.position.set(L.crucibleX, L.slateTopY + L.tripodH + 0.048, L.crucibleZ);
    animGroup.add(moltenPool);
    poolGeo.dispose();

    makeStrutBetween(
      'crucible_ladle_shaft',
      [L.crucibleX - 0.018, L.slateTopY + L.tripodH + 0.045, L.crucibleZ - 0.012],
      [L.crucibleX + 0.082, L.slateTopY + L.tripodH + 0.135, L.crucibleZ - 0.068],
      [0.007, 0.008], matBrass, { parent: animGroup }
    );
    const ladleCup = makeMesh('crucible_ladle_cup', new THREE.SphereGeometry(0.022, 10, 8, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55), matIron);
    ladleCup.position.set(L.crucibleX - 0.016, L.slateTopY + L.tripodH + 0.052, L.crucibleZ - 0.010);
    animGroup.add(ladleCup);
  }

  // Cleanup shared geometries
  bulletGeo.dispose();
  handleGripGeo.dispose();
  ferruleGeo.dispose();
  rivetGeo.dispose();

  // Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [L.moldX, L.moldSplitY + 0.012, L.moldZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.upperMoldH + L.spruePlateH + 0.028, L.moldD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.trayX, L.slateTopY + L.trayH * 0.5, L.trayZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_silver_bullet_mold_base',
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