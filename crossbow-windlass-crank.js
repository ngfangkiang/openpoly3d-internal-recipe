// Asset: crossbow_windlass_crank | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Medieval double-handled crossbow windlass crank with ratchet drum, pawl latch, and sliding draw-claw pulley carriage.

export const meta = {
  id: 'crossbow_windlass_crank',
  name: 'Crossbow Windlass Crank',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'rotary_crank', 'customizable_colorway'],
  sceneTags: ['medieval', 'dungeon', 'crossbow', 'windlass', 'crank', 'siege', 'mechanism', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Rear buttstock socket cavity for mounting onto a crossbow stock or holding small inserts',
    top_stack: 'Top iron bridge above the windlass frame for small armory props or oil flasks',
    slot_1: 'Forward draw-claw hook yoke for engaging a bowstring or hanging small loot'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'siege_iron',
      options: ['siege_iron', 'royal_brass', 'arcane_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crankSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.32,
      min: 0.24,
      max: 0.40,
      step: 0.02
    },
    hasPulleyRig: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    windAmount: {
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
      label: 'Siege Iron Windlass',
      values: { colorway: 'siege_iron', accentColor: '', crankSpan: 0.32, hasPulleyRig: true, windAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Crank',
      values: { colorway: 'siege_iron', accentColor: '', crankSpan: 0.24, hasPulleyRig: false, windAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Royal Siege Windlass',
      values: { colorway: 'royal_brass', accentColor: '', crankSpan: 0.40, hasPulleyRig: true, windAmount: 0.7, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Arcane Tension Windlass',
      values: { colorway: 'arcane_steel', accentColor: '#00E5FF', crankSpan: 0.34, hasPulleyRig: true, windAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Gilded Crank',
      values: { colorway: 'royal_brass', accentColor: '#FF9E2C', crankSpan: 0.36, hasPulleyRig: false, windAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'heavy_siege_crossbow',
    'crossbow_bolt_quiver',
    'armory_weapon_rack',
    'ironbound_bolt_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['siege_iron', 'royal_brass', 'arcane_steel'], 'siege_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crankSpan = clamp(options.crankSpan, 0.24, 0.40, 0.32);
  const hasPulleyRig = options.hasPulleyRig !== undefined ? Boolean(options.hasPulleyRig) : true;
  const windAmount = clamp(options.windAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crankSpan, hasPulleyRig, windAmount, nightMode, scale: scaleVal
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
    siege_iron:   { iron: '#3A414A', steel: '#B4C0CC', brass: '#D4A24C', wood: '#9C6B3F', leather: '#5A3A22', rope: '#C9B082', gem: '#FF9E2C' },
    royal_brass:  { iron: '#433830', steel: '#C8D0D8', brass: '#E6B84C', wood: '#7E4A26', leather: '#4E2F1B', rope: '#D5C094', gem: '#FF3B6B' },
    arcane_steel: { iron: '#2C3442', steel: '#9BB4CC', brass: '#C0A46C', wood: '#5E493A', leather: '#3B2C24', rope: '#B8B09E', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.siege_iron;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const frameW = 0.22 * S;
  const frameD = 0.24 * S;
  const skidH = 0.036 * S;
  const housingH = 0.14 * S;
  const cheekHalfX = frameW * 0.5 - 0.018 * S;
  const axleY = skidH + housingH + 0.085 * S;
  const axleZ = -0.055 * S;
  const rGearOuter = 0.072 * S;
  const rGearInner = 0.056 * S;
  const rDrum = 0.042 * S;
  const rAxle = 0.020 * S;
  const crankArmLen = crankSpan * 0.5 * S;
  const handleLen = 0.115 * S;
  const rHandle = 0.022 * S;
  const railLen = 0.52 * S;
  const railCenterZ = 0.06 * S;
  const carriageRestZ = 0.25 * S;
  const slideTravel = 0.135 * S;
  const carriageCurrZ = carriageRestZ - windAmount * slideTravel;
  const carriageY = skidH + 0.055 * S;
  const rSheave = 0.036 * S;
  const rRope = 0.0085 * S;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);

  const L = strictLayout({
    S, frameW, frameD, skidH, housingH, cheekHalfX,
    axleY, axleZ, rGearOuter, rGearInner, rDrum, rAxle,
    crankArmLen, handleLen, rHandle, railLen, railCenterZ,
    carriageRestZ, slideTravel, carriageCurrZ, carriageY, rSheave, rRope, smooth
  });

  const matIron = makeMat('mat_windlass_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_windlass_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matGear = makeMat('mat_windlass_gear', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
  });
  const matBrass = makeMat('mat_windlass_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_windlass_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matLeather = makeMat('mat_windlass_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'leather'
  });
  const matRope = makeMat('mat_windlass_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matGem = makeMat('mat_windlass_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.siege_iron;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_windlass_iron) matByName.mat_windlass_iron.color.set(p.iron);
    if (matByName.mat_windlass_steel) matByName.mat_windlass_steel.color.set(p.steel);
    if (matByName.mat_windlass_gear) matByName.mat_windlass_gear.color.set(p.steel);
    if (matByName.mat_windlass_brass) matByName.mat_windlass_brass.color.set(p.brass);
    if (matByName.mat_windlass_wood) matByName.mat_windlass_wood.color.set(p.wood);
    if (matByName.mat_windlass_leather) matByName.mat_windlass_leather.color.set(p.leather);
    if (matByName.mat_windlass_rope) matByName.mat_windlass_rope.color.set(p.rope);
    if (matByName.mat_windlass_gem) {
      matByName.mat_windlass_gem.color.set(gHex);
      setDayEmissive(matByName.mat_windlass_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_windlass_gem, gHex, 1.35);
    }
  });

  // 1. Primary Base Cradle & Twin Iron Skid Rails (grounded solidly on y = 0)
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.skidH, L.railLen, 0.008 * S, 2, L.smooth));
  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.016 * S, 0.072 * S, 0.005 * S, 1, L.smooth));
  for (const [idx, sx] of [-1, 1].entries()) {
    const tag = idx === 0 ? 'r' : 'l';
    const rail = makeMesh(`windlass_rail_${tag}`, railGeo, matIron);
    rail.position.set(sx * L.cheekHalfX, L.skidH * 0.5, L.railCenterZ);
    animGroup.add(rail);

    for (const [fzIdx, fz] of [L.railCenterZ - L.railLen * 0.42, L.railCenterZ + L.railLen * 0.42].entries()) {
      const pad = makeMesh(`windlass_foot_${tag}_${fzIdx + 1}`, footPadGeo, matBrass);
      pad.position.set(sx * L.cheekHalfX, 0.008 * S, fz);
      animGroup.add(pad);
    }
  }
  railGeo.dispose();
  footPadGeo.dispose();

  const bedPlankGeo = makeRoundedBox(L.frameW - 0.044 * S, L.skidH * 0.85, L.railLen - 0.06 * S, 0.008 * S, 2, L.smooth);
  const bedPlank = markNamedPart(makeMesh('windlass_oak_bed', bedPlankGeo, matWood));
  bedPlank.position.set(0, L.skidH * 0.52, L.railCenterZ);
  animGroup.add(bedPlank);
  bedPlankGeo.dispose();

  // Front cross-bumper bar
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.018 * S, 0.042 * S, 0.040 * S, 0.009 * S, 2, L.smooth));
  const bumper = markNamedPart(makeMesh('windlass_front_bumper', bumperGeo, matIron));
  bumper.position.set(0, L.skidH + 0.012 * S, L.railCenterZ + L.railLen * 0.5 - 0.022 * S);
  animGroup.add(bumper);
  bumperGeo.dispose();

  // 2. Rear Buttstock Socket Housing (true recessed -Z cavity + leather liner for back_34 detail)
  const socketBoxGeo = makeRecessedPanel(L.frameW, L.housingH, L.frameD, 0.026 * S, L.frameD * 0.58, 0.010 * S, { upAxis: '-z' });
  const socketBox = markNamedPart(makeMesh('windlass_stock_housing', socketBoxGeo, matIron));
  socketBox.position.set(0, L.skidH + L.housingH * 0.5 - 0.006 * S, -0.075 * S);
  animGroup.add(socketBox);
  socketBoxGeo.dispose();

  const linerGeo = makeRoundedBox(L.frameW - 0.068 * S, L.housingH - 0.062 * S, 0.028 * S, 0.006 * S, 1, L.smooth);
  const liner = makeMesh('windlass_stock_liner', linerGeo, matLeather);
  liner.position.set(0, L.skidH + L.housingH * 0.5 - 0.006 * S, -0.075 * S - 0.016 * S);
  animGroup.add(liner);
  linerGeo.dispose();

  // Brass collar rim around the rear buttstock opening
  const rearTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.014 * S, L.housingH + 0.012 * S, 0.024 * S, 0.008 * S, 2, L.smooth));
  const rearTrim = makeMesh('windlass_rear_collar', rearTrimGeo, matBrass);
  rearTrim.position.set(0, L.skidH + L.housingH * 0.5 - 0.006 * S, -0.075 * S - L.frameD * 0.5 + 0.018 * S);
  animGroup.add(rearTrim);
  rearTrimGeo.dispose();

  // Armory Maker's Crest Decal on top of rear housing
  const matCrestDecal = makeCanvasDecal('mat_windlass_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('XII-ARMORY', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#C8D0D8';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('WINDLASS MK-IV', w * 0.5, h * 0.70, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25 });

  mountSurfaceDecal('windlass_top_crest', socketBox, matCrestDecal, [0.13 * S, 0.065 * S], {
    face: '+y',
    offsetUV: [0, 0.045 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Twin Sculpted A-Frame Cheek Plates & Bearing Pillows
  const cheekPts = [
    [-0.105 * S, 0],
    [0.095 * S, 0],
    [0.062 * S, 0.132 * S],
    [0.025 * S, 0.162 * S],
    [-0.032 * S, 0.162 * S],
    [-0.072 * S, 0.125 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.022 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const bearingGeo = makeLatheProfile([
    [0, -0.018 * S], [0.036 * S, -0.018 * S], [0.040 * S, -0.010 * S],
    [0.040 * S, 0.010 * S], [0.034 * S, 0.018 * S], [0, 0.018 * S]
  ], 18);
  const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);

  for (const [idx, sx] of [-1, 1].entries()) {
    const tag = idx === 0 ? 'r' : 'l';
    const cheek = markNamedPart(makeMesh(`windlass_cheek_${tag}`, cheekGeo, matIron));
    cheek.position.set(sx * L.cheekHalfX, L.skidH + L.housingH - 0.036 * S, L.axleZ);
    animGroup.add(cheek);

    const bearing = makeMesh(`windlass_bearing_${tag}`, bearingGeo, matBrass);
    bearing.rotation.z = -Math.PI * 0.5;
    bearing.position.set(sx * (L.cheekHalfX + 0.012 * S), L.axleY, L.axleZ);
    animGroup.add(bearing);

    for (const [rIdx, ry, rz] of [
      [1, L.skidH + L.housingH * 0.35, -0.145 * S],
      [2, L.skidH + L.housingH * 0.72, -0.145 * S],
      [3, L.skidH + L.housingH * 0.55, 0.012 * S],
      [4, L.axleY - 0.055 * S, L.axleZ - 0.052 * S],
      [5, L.axleY - 0.055 * S, L.axleZ + 0.052 * S]
    ]) {
      const rv = makeMesh(`windlass_rivet_${tag}_${rIdx}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.cheekHalfX + 0.014 * S), ry, rz);
      animGroup.add(rv);
    }
  }
  cheekGeo.dispose();
  bearingGeo.dispose();
  rivetGeo.dispose();

  // Twin brass structural tie-rods connecting the cheek plates
  makeStrutBetween('windlass_tie_rod_rear', [-L.cheekHalfX, L.axleY - 0.048 * S, L.axleZ - 0.068 * S], [L.cheekHalfX, L.axleY - 0.048 * S, L.axleZ - 0.068 * S], 0.011 * S, matBrass, { embed: 0.014 * S, parent: animGroup });
  makeStrutBetween('windlass_tie_rod_front', [-L.cheekHalfX, L.axleY - 0.052 * S, L.axleZ + 0.062 * S], [L.cheekHalfX, L.axleY - 0.052 * S, L.axleZ + 0.062 * S], 0.011 * S, matBrass, { embed: 0.014 * S, parent: animGroup });

  // Tension Rune Core (under standard core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.skidH + L.housingH + 0.022 * S, -0.168 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const coreBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.052 * S, 0.026 * S, 0.008 * S, 2, L.smooth));
  const coreBezel = makeMesh('windlass_rune_bezel', coreBezelGeo, matBrass);
  coreBezel.position.set(0, L.skidH + L.housingH + 0.020 * S, -0.160 * S);
  animGroup.add(coreBezel);
  coreBezelGeo.dispose();

  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.021 * S, 0)));
  const coreGem = markNamedPart(makeMesh('windlass_tension_gem', coreGemGeo, matGem, false));
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  // 4. Main Rotary Crank, Ratchet Gear & Winding Drum (lever_pivot, zeroed rest pose)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.axleY, L.axleZ], {
    role: 'crank_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    defaultOpenRatio: windAmount
  }));
  const crankOffset = makeOffsetGroup(leverPivot, 'crank_wind_offset', { rot: [windAmount * Math.PI * 1.5, 0, 0] });

  const axleSpan = L.cheekHalfX + 0.048 * S;
  const axleGeo = makeLatheProfile([
    [0, -axleSpan], [L.rAxle * 0.85, -axleSpan], [L.rAxle, -axleSpan + 0.010 * S],
    [L.rAxle, axleSpan - 0.010 * S], [L.rAxle * 0.85, axleSpan], [0, axleSpan]
  ], 16);
  const axleMesh = markNamedPart(makeMesh('windlass_main_axle', axleGeo, matGear));
  axleMesh.rotation.z = -Math.PI * 0.5;
  crankOffset.add(axleMesh);
  axleGeo.dispose();

  // Ribbed spool drum + coiled hemp rope wraps centered on local [0, 0, 0]
  const drumHalfW = L.cheekHalfX - 0.036 * S;
  const drumGeo = makeLatheProfile([
    [0, -drumHalfW], [L.rDrum * 1.28, -drumHalfW], [L.rDrum * 1.28, -drumHalfW + 0.012 * S],
    [L.rDrum, -drumHalfW + 0.014 * S], [L.rDrum, drumHalfW - 0.014 * S],
    [L.rDrum * 1.28, drumHalfW - 0.012 * S], [L.rDrum * 1.28, drumHalfW], [0, drumHalfW]
  ], 20);
  const drumMesh = markNamedPart(makeMesh('windlass_winding_drum', drumGeo, matGear));
  drumMesh.rotation.z = -Math.PI * 0.5;
  crankOffset.add(drumMesh);
  drumGeo.dispose();

  // Coiled rope layers around the winding drum
  const coilHalfW = drumHalfW - 0.018 * S;
  const coilPts = [[0, -coilHalfW]];
  const coilRibs = 6;
  for (let i = 0; i <= coilRibs * 2; i++) {
    const t = i / (coilRibs * 2);
    const yVal = -coilHalfW + t * coilHalfW * 2;
    const bulge = i % 2 === 1 ? L.rDrum + 0.013 * S : L.rDrum + 0.005 * S;
    coilPts.push([bulge, yVal]);
  }
  coilPts.push([0, coilHalfW]);
  const ropeCoilGeo = makeLatheProfile(coilPts, 20);
  const ropeCoil = markNamedPart(makeMesh('windlass_rope_coil', ropeCoilGeo, matRope));
  ropeCoil.rotation.z = -Math.PI * 0.5;
  crankOffset.add(ropeCoil);
  ropeCoilGeo.dispose();

  // 14-Tooth Forged Ratchet Gear Wheel (radial_x AO safe)
  const gearPts = makeCogPoints(14, L.rGearOuter, L.rGearInner, 0.44);
  const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gearPts, 0.020 * S, 0.004 * S, {
    axis: 'x', bevelSegments: 1
  }));
  const gearMesh = markNamedPart(makeMesh('windlass_ratchet_gear', gearGeo, matGear));
  gearMesh.position.set(L.cheekHalfX - 0.026 * S, 0, 0);
  crankOffset.add(gearMesh);
  gearGeo.dispose();

  // Twin Opposing S-Curved Crank Arms + Lathe-Turned Oak Handles
  const armPts = [
    [-0.024 * S, -0.026 * S],
    [0.024 * S, -0.026 * S],
    [0.020 * S, L.crankArmLen * 0.45],
    [0.016 * S, L.crankArmLen + 0.018 * S],
    [-0.016 * S, L.crankArmLen + 0.018 * S],
    [-0.020 * S, L.crankArmLen * 0.45]
  ];
  const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPts, 0.018 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const handleGeo = makeLatheProfile([
    [0, 0],
    [L.rHandle * 0.72, 0.004 * S],
    [L.rHandle * 0.96, L.handleLen * 0.25],
    [L.rHandle * 1.12, L.handleLen * 0.58],
    [L.rHandle * 0.88, L.handleLen * 0.88],
    [L.rHandle * 0.62, L.handleLen],
    [0, L.handleLen]
  ], 16);
  const ferruleGeo = makeLatheProfile([
    [0, -0.010 * S], [L.rHandle * 0.84, -0.010 * S], [L.rHandle * 0.88, 0.010 * S], [0, 0.010 * S]
  ], 14);

  for (const [idx, sx] of [-1, 1].entries()) {
    const tag = idx === 0 ? 'r' : 'l';
    const arm = markNamedPart(makeMesh(`windlass_crank_arm_${tag}`, armGeo, matSteel));
    arm.position.set(sx * (axleSpan - 0.012 * S), 0, 0);
    if (sx < 0) arm.rotation.x = Math.PI;
    crankOffset.add(arm);

    const handleY = sx > 0 ? L.crankArmLen : -L.crankArmLen;
    const handle = markNamedPart(makeMesh(`windlass_handle_${tag}`, handleGeo, matWood));
    handle.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    handle.position.set(sx * (axleSpan - 0.006 * S), handleY, 0);
    crankOffset.add(handle);

    const ferInner = makeMesh(`windlass_ferrule_in_${tag}`, ferruleGeo, matBrass);
    ferInner.rotation.z = -Math.PI * 0.5;
    ferInner.position.set(sx * (axleSpan + 0.002 * S), handleY, 0);
    crankOffset.add(ferInner);

    const ferOuter = makeMesh(`windlass_ferrule_out_${tag}`, ferruleGeo, matBrass);
    ferOuter.rotation.z = -Math.PI * 0.5;
    ferOuter.position.set(sx * (axleSpan + L.handleLen - 0.008 * S), handleY, 0);
    crankOffset.add(ferOuter);
  }
  armGeo.dispose();
  handleGeo.dispose();
  ferruleGeo.dispose();

  // 5. Spring-Loaded Ratchet Pawl Latch (pawl_pivot)
  const pawlPivot = markNamedPart(mountPivotAtLocal('pawl_pivot', animGroup, [L.cheekHalfX - 0.026 * S, L.axleY + L.rGearOuter + 0.024 * S, L.axleZ - 0.048 * S], {
    role: 'ratchet_pawl',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-24, 16] }
  }));
  const pawlPts = [
    [-0.018 * S, -0.012 * S],
    [0.054 * S, -0.026 * S],
    [0.044 * S, 0.008 * S],
    [-0.026 * S, 0.018 * S]
  ];
  const pawlGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pawlPts, 0.016 * S, 0.003 * S, {
    axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1
  }));
  const pawlMesh = markNamedPart(makeMesh('windlass_ratchet_pawl', pawlGeo, matBrass));
  pawlPivot.add(pawlMesh);
  pawlGeo.dispose();

  const pawlPinGeo = makeLatheProfile([[0, -0.022 * S], [0.009 * S, -0.022 * S], [0.009 * S, 0.022 * S], [0, 0.022 * S]], 12);
  const pawlPin = makeMesh('windlass_pawl_pin', pawlPinGeo, matIron);
  pawlPin.rotation.z = -Math.PI * 0.5;
  pawlPin.position.set(L.cheekHalfX - 0.016 * S, L.axleY + L.rGearOuter + 0.024 * S, L.axleZ - 0.048 * S);
  animGroup.add(pawlPin);
  pawlPinGeo.dispose();

  // 6. Sliding Draw-Claw Pulley Carriage (prismatic_slide along Z)
  const carriagePivot = markNamedPart(mountPivotAtLocal('carriage_slide_pivot', animGroup, [0, L.carriageY, L.carriageRestZ], {
    role: 'draw_carriage',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-L.slideTravel, 0] },
    defaultOpenRatio: windAmount
  }));
  const carriageOffset = makeOffsetGroup(carriagePivot, 'carriage_offset', {
    pos: [0, 0, -windAmount * L.slideTravel]
  });

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.012 * S, 0.044 * S, 0.056 * S, 0.009 * S, 2, L.smooth));
  const yokeMesh = markNamedPart(makeMesh('windlass_claw_yoke', yokeGeo, matIron));
  carriageOffset.add(yokeMesh);
  yokeGeo.dispose();

  // Guide shoes riding along the twin iron rails (zero floating)
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.048 * S, 0.072 * S, 0.007 * S, 1, L.smooth));
  const clawPts = [
    [-0.018 * S, 0.018 * S],
    [0.062 * S, 0.018 * S],
    [0.078 * S, -0.012 * S],
    [0.058 * S, -0.048 * S],
    [0.036 * S, -0.042 * S],
    [0.046 * S, -0.014 * S],
    [-0.018 * S, -0.016 * S]
  ];
  const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clawPts, 0.016 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
  }));

  for (const [idx, sx] of [-1, 1].entries()) {
    const tag = idx === 0 ? 'r' : 'l';
    const shoe = makeMesh(`windlass_guide_shoe_${tag}`, shoeGeo, matBrass);
    shoe.position.set(sx * L.cheekHalfX, -0.028 * S, 0);
    carriageOffset.add(shoe);

    const claw = markNamedPart(makeMesh(`windlass_draw_claw_${tag}`, clawGeo, matSteel));
    claw.position.set(sx * 0.048 * S, 0.002 * S, 0.024 * S);
    carriageOffset.add(claw);
  }
  shoeGeo.dispose();
  clawGeo.dispose();

  // Center brass sheave pulley inside carriage yoke
  const sheaveGeo = makeLatheProfile([
    [0, -0.013 * S], [L.rSheave, -0.013 * S], [L.rSheave, -0.008 * S],
    [L.rSheave * 0.72, 0], [L.rSheave, 0.008 * S], [L.rSheave, 0.013 * S], [0, 0.013 * S]
  ], 18);
  const centerSheave = markNamedPart(makeMesh('windlass_carriage_sheave', sheaveGeo, matBrass));
  centerSheave.rotation.z = -Math.PI * 0.5;
  centerSheave.position.set(0, 0.018 * S, -0.024 * S);
  carriageOffset.add(centerSheave);

  // 7. Compound Pulley Rig, Stabilizer Arch & Circular Tension Dial (Structure Knob)
  if (hasPulleyRig) {
    const archPts = [
      [-L.cheekHalfX, L.axleY + 0.025 * S, L.axleZ + 0.018 * S],
      [-L.cheekHalfX * 0.82, L.axleY + 0.118 * S, L.axleZ + 0.018 * S],
      [0, L.axleY + 0.138 * S, L.axleZ + 0.018 * S],
      [L.cheekHalfX * 0.82, L.axleY + 0.118 * S, L.axleZ + 0.018 * S],
      [L.cheekHalfX, L.axleY + 0.025 * S, L.axleZ + 0.018 * S]
    ];
    const archGeo = makeTaperedTube(archPts, 0.012 * S, 20, 10, { profile: 'round' });
    const archMesh = markNamedPart(makeMesh('windlass_stabilizer_arch', archGeo, matIron));
    animGroup.add(archMesh);
    archGeo.dispose();

    // Twin stationary forward pulley blocks on front bumper
    const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.068 * S, 0.054 * S, 0.007 * S, 2, L.smooth));
    for (const [idx, sx] of [-1, 1].entries()) {
      const tag = idx === 0 ? 'r' : 'l';
      const blk = makeMesh(`windlass_pulley_block_${tag}`, blockGeo, matIron);
      blk.position.set(sx * (L.cheekHalfX - 0.010 * S), L.carriageY + 0.016 * S, L.railCenterZ + L.railLen * 0.5 - 0.022 * S);
      animGroup.add(blk);

      const shv = makeMesh(`windlass_front_sheave_${tag}`, sheaveGeo, matBrass);
      shv.rotation.z = -Math.PI * 0.5;
      shv.position.set(sx * (L.cheekHalfX - 0.010 * S), L.carriageY + 0.020 * S, L.railCenterZ + L.railLen * 0.5 - 0.022 * S);
      animGroup.add(shv);
    }
    blockGeo.dispose();

    // Circular Brass Tension Dial Gauge mounted atop stabilizer arch
    const rDial = 0.042 * S;
    const dialCaseGeo = makeLatheProfile([
      [0, -0.016 * S], [rDial * 0.94, -0.016 * S], [rDial, -0.010 * S],
      [rDial, 0.010 * S], [rDial * 0.92, 0.016 * S], [0, 0.016 * S]
    ], 20);
    const dialCase = markNamedPart(makeMesh('windlass_tension_dial', dialCaseGeo, matBrass));
    dialCase.rotation.x = Math.PI * 0.5;
    dialCase.position.set(0, L.axleY + 0.145 * S, L.axleZ + 0.018 * S);
    animGroup.add(dialCase);
    dialCaseGeo.dispose();

    const matDialDecal = makeCanvasDecal('mat_windlass_dial_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const r = w * 0.45;
      ctx2d.fillStyle = '#F5EBD6';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#3A2E20';
      ctx2d.lineWidth = 8;
      ctx2d.stroke();
      for (let t = 0; t <= 8; t++) {
        const ang = Math.PI * 0.75 + (t / 8) * Math.PI * 1.5;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(ang) * r * 0.72, cy + Math.sin(ang) * r * 0.72);
        ctx2d.lineTo(cx + Math.cos(ang) * r * 0.90, cy + Math.sin(ang) * r * 0.90);
        ctx2d.strokeStyle = t >= 6 ? '#C93B4B' : '#3A2E20';
        ctx2d.lineWidth = 5;
        ctx2d.stroke();
      }
      const needleAng = Math.PI * 0.75 + windAmount * Math.PI * 1.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(needleAng) * r * 0.68, cy + Math.sin(needleAng) * r * 0.68);
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 7;
      ctx2d.stroke();
      ctx2d.fillStyle = '#3A2E20';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.font = 'bold 26px serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('LBS', cx, cy + r * 0.58, r * 1.1);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.25, metalness: 0.08 });

    mountSurfaceDecal('windlass_dial_face', dialCase, matDialDecal, [rDial * 1.70, rDial * 1.70], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  sheaveGeo.dispose();

  // 8. Taut Braided Hemp Tension Ropes (dynamically bridging drum -> carriage at current windAmount)
  const ropeAnchorZ = L.carriageCurrZ - 0.022 * S;
  for (const [idx, sx] of [-1, 1].entries()) {
    const tag = idx === 0 ? 'r' : 'l';
    const xDrum = sx * 0.036 * S;
    const xCarr = sx * 0.022 * S;
    const mainRopePts = [
      [xDrum, L.axleY + L.rDrum * 0.75, L.axleZ + 0.015 * S],
      [(xDrum + xCarr) * 0.5, (L.axleY + L.carriageY) * 0.5 + 0.012 * S, (L.axleZ + ropeAnchorZ) * 0.5],
      [xCarr, L.carriageY + 0.018 * S, ropeAnchorZ]
    ];
    const mainRopeGeo = makeTaperedTube(mainRopePts, L.rRope, 14, 8, { profile: 'round' });
    const mainRope = makeMesh(`windlass_rope_main_${tag}`, mainRopeGeo, matRope);
    animGroup.add(mainRope);
    mainRopeGeo.dispose();

    if (hasPulleyRig) {
      const xOut = sx * (L.cheekHalfX - 0.010 * S);
      const zFront = L.railCenterZ + L.railLen * 0.5 - 0.022 * S;
      const auxRopePts = [
        [xDrum * 1.25, L.axleY - L.rDrum * 0.55, L.axleZ + 0.020 * S],
        [xOut, L.carriageY + 0.028 * S, zFront],
        [sx * 0.048 * S, L.carriageY + 0.006 * S, L.carriageCurrZ + 0.018 * S]
      ];
      const auxRopeGeo = makeTaperedTube(auxRopePts, L.rRope * 0.85, 16, 8, { profile: 'round' });
      const auxRope = makeMesh(`windlass_rope_pulley_${tag}`, auxRopeGeo, matRope);
      animGroup.add(auxRope);
      auxRopeGeo.dispose();
    }
  }

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.skidH + L.housingH * 0.5, -0.155 * S], [0, Math.PI, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.skidH + L.housingH, -0.075 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', carriageOffset, [0, 0, 0.055 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_windlass_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverPivot, {
    name: 'col_crank_assembly',
    type: 'box',
    parentNode: leverPivot,
    layer: 'mechanism'
  });
  addAutoCollider(carriagePivot, {
    name: 'col_claw_carriage',
    type: 'box',
    parentNode: carriagePivot,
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