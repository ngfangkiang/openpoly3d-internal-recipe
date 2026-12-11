// Asset: tactical_folding_shovel | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi tactical entrenching folding shovel with articulated spade hinge, optional pick spur, compass core & lanyard.
export const meta = {
  id: 'tactical_folding_shovel',
  name: 'Tactical Folding Shovel',
  pack: 'loot_pack',
  archetype: 'handheld_weapon',
  rigClass: 'handheld_showcase',
  pivot: 'grip-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'socket',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['equippable_melee', 'foldable_tool', 'energy_core', 'customizable_colorway'],
  sceneTags: ['weapon', 'tool', 'shovel', 'entrenching', 'survival', 'tactical', 'camping', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
  socketDescriptions: {
    grip: 'Primary shaft grip center for one-handed or two-handed melee and digging hold',
    tip_fx: 'Spade blade tip anchor for swing trails, dirt sparks, or impact VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_tactical',
      options: ['olive_tactical', 'desert_ranger', 'arctic_rescue']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shaftLength: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.62,
      step: 0.04
    },
    hasPickSpur: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    foldAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.25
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
      min: 0.85,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Olive Entrenching Tool',
      values: { colorway: 'olive_tactical', accentColor: '', shaftLength: 0.48, hasPickSpur: true, foldAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Scout Spade',
      values: { colorway: 'desert_ranger', accentColor: '', shaftLength: 0.36, hasPickSpur: false, foldAmount: 0.0, nightMode: false, scale: 0.88 }
    },
    grand_max: {
      label: 'Heavy Pioneer Shovel',
      values: { colorway: 'olive_tactical', accentColor: '', shaftLength: 0.62, hasPickSpur: true, foldAmount: 0.0, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Arctic Beacon E-Tool',
      values: { colorway: 'arctic_rescue', accentColor: '#00E5FF', shaftLength: 0.50, hasPickSpur: true, foldAmount: 0.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: '90-Deg Trench Hoe Mode',
      values: { colorway: 'desert_ranger', accentColor: '#FF9E2C', shaftLength: 0.44, hasPickSpur: true, foldAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camping_lantern',
    'tactical_field_backpack',
    'survival_canteen_flask',
    'foldable_camp_hatchet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
    inferEquipmentRoleProfile, buildSculptedWeaponGrip,
    makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeFaceted,
    makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerJoint, registerStyleUpdater, markNamedPart, addSocket,
    addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_tactical', 'desert_ranger', 'arctic_rescue'], 'olive_tactical');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shaftLength = clamp(options.shaftLength, 0.36, 0.62, 0.48);
  const hasPickSpur = options.hasPickSpur !== undefined ? Boolean(options.hasPickSpur) : true;
  const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, shaftLength, hasPickSpur, foldAmount, nightMode, scale: S
  });

  inferEquipmentRoleProfile({
    id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare'
  });

  const PALETTES = {
    olive_tactical: {
      blade: '#546350',
      edge: '#B8C4D0',
      shaft: '#3D473A',
      collar: '#2F363E',
      brass: '#D4A24C',
      grip: '#2B3036',
      lanyard: '#C95A2B',
      glow: '#39FF88'
    },
    desert_ranger: {
      blade: '#9C825E',
      edge: '#C6CFD8',
      shaft: '#7A6345',
      collar: '#3E3832',
      brass: '#D9A74A',
      grip: '#473629',
      lanyard: '#C93B4B',
      glow: '#FF9E2C'
    },
    arctic_rescue: {
      blade: '#DCE6F0',
      edge: '#C2D0DC',
      shaft: '#2F6FD6',
      collar: '#343D48',
      brass: '#E2B44F',
      grip: '#262C34',
      lanyard: '#FF5A36',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_tactical;
  const glowHex = resolveHex(accentColor, pal.glow);

  const gripLen = 0.22 * S;
  const upperShaftLen = Math.max(0.14 * S, (shaftLength * S) * 0.56);
  const lowerShaftLen = Math.max(0.08 * S, (shaftLength * S) * 0.26);
  const collarY = gripLen * 0.5 + upperShaftLen - 0.03 * S;
  const hingeY = collarY + 0.072 * S;
  const bladeLen = 0.28 * S;
  const bladeW = 0.215 * S;
  const bladeThickX = 0.022 * S;
  const handleTopY = -(gripLen * 0.5 + lowerShaftLen);
  const handleBarY = handleTopY - 0.115 * S;
  const handleHalfW = 0.082 * S;

  const L = strictLayout({
    S,
    gripLen,
    rGrip: 0.024 * S,
    rShaft: 0.021 * S,
    rCollar: 0.038 * S,
    rPin: 0.015 * S,
    rRivet: 0.0085 * S,
    upperShaftLen,
    lowerShaftLen,
    collarY,
    hingeY,
    bladeLen,
    bladeW,
    bladeThickX,
    bladeTipLocalY: 0.055 * S + bladeLen,
    handleTopY,
    handleBarY,
    handleHalfW,
    hasPickSpur,
    foldRad: foldAmount * (Math.PI * 0.86)
  });

  const matBlade = makeMat('mat_shovel_blade', 'metal_hardware', {
    color: pal.blade, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matEdge = makeMat('mat_shovel_edge', 'metal_hardware', {
    color: pal.edge, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matShaft = makeMat('mat_shovel_shaft', 'primary_surface', {
    color: pal.shaft, roughness: 0.42, metalness: 0.34, hdrMetalness: 0.62, microKind: 'panel_lines'
  });
  const matCollar = makeMat('mat_shovel_collar', 'metal_hardware', {
    color: pal.collar, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82, microKind: 'knurled_grip'
  });
  const matBrass = makeMat('mat_shovel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGrip = makeMat('mat_shovel_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.76, metalness: 0.04, microKind: 'rubber'
  });
  const matLanyard = makeMat('mat_shovel_lanyard', 'cloth_accent', {
    color: pal.lanyard, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_shovel_glow', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_tactical;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_shovel_blade) matByName.mat_shovel_blade.color.set(p.blade);
    if (matByName.mat_shovel_edge) matByName.mat_shovel_edge.color.set(p.edge);
    if (matByName.mat_shovel_shaft) matByName.mat_shovel_shaft.color.set(p.shaft);
    if (matByName.mat_shovel_collar) matByName.mat_shovel_collar.color.set(p.collar);
    if (matByName.mat_shovel_brass) matByName.mat_shovel_brass.color.set(p.brass);
    if (matByName.mat_shovel_grip) matByName.mat_shovel_grip.color.set(p.grip);
    if (matByName.mat_shovel_lanyard) matByName.mat_shovel_lanyard.color.set(p.lanyard);
    if (matByName.mat_shovel_glow) {
      matByName.mat_shovel_glow.color.set(g);
      setDayEmissive(matByName.mat_shovel_glow, g, 0.28);
      setNightEmissive(matByName.mat_shovel_glow, g, 1.45);
    }
  });

  // 1. Ergonomic main grip centered at [0, 0, 0]
  const gripRes = buildSculptedWeaponGrip(
    { grip: matGrip, metal: matCollar, gem: matBrass },
    { scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'shovel_main_grip' }
  );
  animGroup.add(markNamedPart(gripRes.group));

  // Upper & lower shaft segments (watertight lathe profiles)
  const upperShaftGeo = makeLatheProfile([
    [0, 0],
    [L.rShaft * 1.05, 0],
    [L.rShaft * 1.05, 0.025 * S],
    [L.rShaft, 0.04 * S],
    [L.rShaft * 0.96, L.upperShaftLen * 0.65],
    [L.rShaft * 1.12, L.upperShaftLen - 0.02 * S],
    [L.rShaft * 1.12, L.upperShaftLen],
    [0, L.upperShaftLen]
  ], 14);
  const upperShaft = markNamedPart(makeMesh('shovel_upper_shaft', upperShaftGeo, matShaft));
  upperShaft.position.set(0, L.gripLen * 0.5 - 0.015 * S, 0);
  animGroup.add(upperShaft);
  upperShaftGeo.dispose();

  const lowerShaftGeo = makeLatheProfile([
    [0, -L.lowerShaftLen],
    [L.rShaft * 1.12, -L.lowerShaftLen],
    [L.rShaft * 1.02, -L.lowerShaftLen * 0.35],
    [L.rShaft * 1.08, 0.015 * S],
    [0, 0.015 * S]
  ], 14);
  const lowerShaft = markNamedPart(makeMesh('shovel_lower_shaft', lowerShaftGeo, matShaft));
  lowerShaft.position.set(0, -L.gripLen * 0.5, 0);
  animGroup.add(lowerShaft);
  lowerShaftGeo.dispose();

  // Asymmetric paracord wrap near upper grip transition
  const wrapGeo = wrapRibbonOnSurface(
    () => L.rShaft * 1.03,
    L.gripLen * 0.5 + 0.018 * S,
    L.gripLen * 0.5 + 0.072 * S,
    { turns: 3.5, samples: 40, thickness: 0.0055 * S, width: 0.011 * S, profile: 'strap' }
  );
  animGroup.add(markNamedPart(makeMesh('shovel_paracord_wrap', wrapGeo, matLanyard)));
  wrapGeo.dispose();

  // 2. Chunky D-Handle assembly at bottom (-Y)
  const hw = L.handleHalfW;
  const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.026 * S, 0.025 * S],
    [0.026 * S, 0.025 * S],
    [hw + 0.016 * S, -0.075 * S],
    [hw + 0.016 * S, -0.132 * S],
    [hw - 0.014 * S, -0.132 * S],
    [hw - 0.016 * S, -0.068 * S],
    [0, -0.024 * S],
    [-(hw - 0.016 * S), -0.068 * S],
    [-(hw - 0.014 * S), -0.132 * S],
    [-(hw + 0.016 * S), -0.132 * S],
    [-(hw + 0.016 * S), -0.075 * S]
  ], 0.036 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
  const yokeMesh = markNamedPart(makeMesh('shovel_d_yoke', yokeGeo, matCollar));
  yokeMesh.position.set(0, L.handleTopY, 0);
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  const barLen = (hw - 0.004 * S) * 2;
  const barGeo = makeLatheProfile([
    [0, -barLen * 0.5],
    [0.019 * S, -barLen * 0.5],
    [0.023 * S, -barLen * 0.32],
    [0.026 * S, 0],
    [0.023 * S, barLen * 0.32],
    [0.019 * S, barLen * 0.5],
    [0, barLen * 0.5]
  ], 14);
  const handleBar = markNamedPart(makeMesh('shovel_d_crossbar', barGeo, matGrip));
  handleBar.rotation.x = Math.PI * 0.5;
  handleBar.position.set(0, L.handleBarY, 0);
  animGroup.add(handleBar);
  barGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.048 * S, 0.024 * S, 0.009 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sz of [-1, 1]) {
    const cap = makeMesh(`shovel_d_cap_${sz > 0 ? 'f' : 'b'}`, endCapGeo, matBrass);
    cap.position.set(0, L.handleBarY, sz * (hw + 0.006 * S));
    animGroup.add(cap);
    for (const sx of [-1, 1]) {
      const riv = makeMesh(`shovel_yoke_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matEdge);
      riv.position.set(sx * 0.019 * S, L.handleTopY - 0.042 * S, sz * (hw * 0.62));
      animGroup.add(riv);
    }
  }
  endCapGeo.dispose();

  // Compass / tritium core hub mounted on the yoke (+X side)
  const compassHousingGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.028 * S, 0.012 * S],
    [0.024 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 16);
  const compassHousing = markNamedPart(makeMesh('shovel_compass_bezel', compassHousingGeo, matBrass));
  compassHousing.rotation.z = -Math.PI * 0.5;
  compassHousing.position.set(0.012 * S, L.handleTopY - 0.004 * S, 0);
  animGroup.add(compassHousing);
  compassHousingGeo.dispose();

  const compassMat = makeCanvasDecal('mat_shovel_compass_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#141B22';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.fillStyle = '#E8F0F8';
    ctx2d.font = 'bold 38px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('N', cx, cy - r * 0.64, w * 0.4);
    ctx2d.fillStyle = '#FF4D4D';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - r * 0.44);
    ctx2d.lineTo(cx + 14, cy);
    ctx2d.lineTo(cx - 14, cy);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy + r * 0.44);
    ctx2d.lineTo(cx + 14, cy);
    ctx2d.lineTo(cx - 14, cy);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.14, metalness: 0.15 });
  mountSurfaceDecal('shovel_compass_dial', compassHousing, compassMat, [0.042 * S, 0.042 * S], {
    face: '+x', shape: 'circle', surfaceOffset: 0.003 * S, parent: animGroup
  });

  // Energy / Tritium Beacon Core under standard core_pivot
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.collarY - 0.042 * S, 0], {
    role: 'energy_core', order: 'XYZ', axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const beaconRingGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.TorusGeometry(L.rShaft * 1.18, 0.0065 * S, 6, 12)));
  const beaconRing = makeMesh('shovel_tritium_ring', beaconRingGeo, matGlow, false);
  beaconRing.rotation.x = Math.PI * 0.5;
  corePivot.add(beaconRing);
  beaconRingGeo.dispose();

  // Skinned paracord lanyard attached to bottom of D-handle
  const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
  const lanyardRing = makeMesh('shovel_lanyard_ring', ringGeo, matBrass);
  lanyardRing.position.set(0, L.handleBarY - 0.022 * S, hw * 0.55);
  animGroup.add(lanyardRing);
  ringGeo.dispose();

  const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.handleBarY - 0.030 * S, hw * 0.55], {
    role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
    limitsDeg: { x: [-40, 40], z: [-40, 40] }
  }));
  const lanyardRig = makeSkinnedTube('shovel_lanyard_strap', [
    [0, 0, 0],
    [0.006 * S, -0.055 * S, 0.010 * S],
    [0.010 * S, -0.125 * S, 0.006 * S]
  ], [0.010 * S, 0.013 * S, 0.007 * S], matLanyard, {
    boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'strap', aspect: 0.35
  });
  for (const b of lanyardRig.bones) {
    registerJoint(b, {
      role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
      limitsDeg: { x: [-35, 35], z: [-35, 35] }
    });
  }

  // 3. Oversized Knurled Locking Collar & Folding Hinge Clevis
  const collarGeo = makeLatheProfile([
    [0, -0.036 * S],
    [L.rShaft * 1.15, -0.036 * S],
    [L.rCollar, -0.026 * S],
    [L.rCollar * 1.04, 0],
    [L.rCollar, 0.026 * S],
    [L.rShaft * 1.22, 0.036 * S],
    [0, 0.036 * S]
  ], 16);
  const collarMesh = markNamedPart(makeMesh('shovel_lock_collar', collarGeo, matCollar));
  collarMesh.position.set(0, L.collarY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.044 * S, 0.012 * S, 0.003 * S, 1, 2.5));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const flute = makeMesh(`shovel_collar_flute_${i + 1}`, fluteGeo, matBrass);
    flute.position.set(Math.cos(ang) * (L.rCollar * 0.96), L.collarY, Math.sin(ang) * (L.rCollar * 0.96));
    flute.rotation.y = -ang;
    animGroup.add(flute);
  }
  fluteGeo.dispose();

  // Hinge clevis cheeks on ±Z
  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.072 * S, 0.018 * S, 0.008 * S, 2, 2.5));
  for (const sz of [-1, 1]) {
    const cheek = makeMesh(`shovel_clevis_cheek_${sz > 0 ? 'f' : 'b'}`, cheekGeo, matCollar);
    cheek.position.set(0, L.hingeY - 0.012 * S, sz * 0.032 * S);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  // Oversized hinge bolt along Z
  const pinGeo = makeLatheProfile([
    [0, -0.052 * S],
    [L.rPin * 1.25, -0.052 * S],
    [L.rPin * 1.25, -0.040 * S],
    [L.rPin, -0.038 * S],
    [L.rPin, 0.038 * S],
    [L.rPin * 1.25, 0.040 * S],
    [L.rPin * 1.25, 0.052 * S],
    [0, 0.052 * S]
  ], 12);
  const hingePin = markNamedPart(makeMesh('shovel_hinge_bolt', pinGeo, matBrass));
  hingePin.rotation.x = Math.PI * 0.5;
  hingePin.position.set(0, L.hingeY, 0);
  animGroup.add(hingePin);
  pinGeo.dispose();

  // 4. Articulated Folding Spade Blade Head (Zeroed Pivot + Fold Offset)
  const bladeHingePivot = markNamedPart(mountPivotAtLocal('blade_hinge_pivot', animGroup, [0, L.hingeY, 0], {
    role: 'blade_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 158] },
    defaultOpenRatio: foldAmount
  }));
  const bladeFoldOffset = makeOffsetGroup(bladeHingePivot, 'blade_fold_offset', { rot: [0, 0, L.foldRad] });

  // Forged knuckle tang
  const tangGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.095 * S, 0.044 * S, 0.010 * S, 2, 2.5));
  const tangMesh = markNamedPart(makeMesh('shovel_blade_tang', tangGeo, matCollar));
  tangMesh.position.set(0, 0.026 * S, 0);
  bladeFoldOffset.add(tangMesh);
  tangGeo.dispose();

  // Chunky asymmetric tactical spade blade (width along Z, serrated +Z edge, axe-beveled -Z edge, tip +Y)
  const bw = L.bladeW * 0.5;
  const bl = L.bladeLen;
  const spadePts = [
    [-bw * 0.72, 0.0],
    [bw * 0.72, 0.0],
    [bw, 0.042 * S],
    [bw * 0.98, bl * 0.28],
    [bw * 0.88, bl * 0.33],
    [bw * 0.99, bl * 0.39],
    [bw * 0.87, bl * 0.45],
    [bw * 0.96, bl * 0.52],
    [bw * 0.84, bl * 0.58],
    [bw * 0.90, bl * 0.65],
    [bw * 0.52, bl * 0.86],
    [0.0, bl],
    [-bw * 0.55, bl * 0.85],
    [-bw * 0.96, bl * 0.56],
    [-bw, 0.042 * S]
  ];
  const spadeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spadePts, L.bladeThickX, 0.008 * S, {
    axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2
  }), 0.16);
  const spadeMesh = markNamedPart(makeMesh('shovel_spade_blade', spadeGeo, matBlade));
  spadeMesh.position.set(0, 0.055 * S, 0);
  bladeFoldOffset.add(spadeMesh);
  spadeGeo.dispose();

  // Polished bevelled chopping edge strip along -Z & tip
  const edgeStripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-bw * 0.94, bl * 0.54],
    [-bw * 0.56, bl * 0.84],
    [0.0, bl + 0.004 * S],
    [bw * 0.44, bl * 0.86],
    [bw * 0.34, bl * 0.78],
    [0.0, bl * 0.90],
    [-bw * 0.48, bl * 0.76],
    [-bw * 0.84, bl * 0.50]
  ], L.bladeThickX * 0.58, 0.004 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
  }), 0.18);
  const edgeStrip = markNamedPart(makeMesh('shovel_cutting_edge', edgeStripGeo, matEdge));
  edgeStrip.position.set(0.002 * S, 0.055 * S, 0);
  bladeFoldOffset.add(edgeStrip);
  edgeStripGeo.dispose();

  // Rear structural spine rib (-X back face) + 3 chunky rivets
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, bl * 0.58, 0.046 * S, 0.008 * S, 2, 2.5));
  const spineMesh = markNamedPart(makeMesh('shovel_blade_spine', spineGeo, matCollar));
  spineMesh.position.set(-L.bladeThickX * 0.52, 0.055 * S + bl * 0.32, 0);
  bladeFoldOffset.add(spineMesh);
  spineGeo.dispose();

  for (const [ri, ry] of [0.12, 0.30, 0.48].entries()) {
    const bRiv = makeMesh(`shovel_blade_rivet_${ri + 1}`, rivetGeo, matBrass);
    bRiv.position.set(L.bladeThickX * 0.52, 0.055 * S + bl * ry, 0);
    bladeFoldOffset.add(bRiv);
  }

  // Top-shoulder boot-kick tread flanges (detail for top_down & back_34)
  const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.018 * S, bw * 0.62, 0.005 * S, 2, 2.5));
  for (const sz of [-1, 1]) {
    const tread = makeMesh(`shovel_foot_tread_${sz > 0 ? 'f' : 'b'}`, treadGeo, matCollar);
    tread.position.set(0.010 * S, 0.058 * S, sz * (bw * 0.58));
    bladeFoldOffset.add(tread);
  }
  treadGeo.dispose();

  // Front tactical stencil decal on upper spade face (+X)
  const stencilMat = makeCanvasDecal('mat_shovel_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.collar;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('E-TOOL', w * 0.5, h * 0.36, w - 36);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 36px sans-serif';
    ctx2d.fillText('MK-04', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 160, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('shovel_blade_stencil', spadeMesh, stencilMat, [0.095 * S, 0.058 * S], {
    face: '+x', offsetUV: [0, -0.025 * S], surfaceOffset: 0.0045 * S, parent: bladeFoldOffset
  });

  // 5. Conditional Rear Entrenching Pickaxe Spur (Structure Knob)
  if (L.hasPickSpur) {
    const pickGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0.0, 0.022 * S],
      [-0.065 * S, 0.018 * S],
      [-0.145 * S, -0.014 * S],
      [-0.172 * S, -0.036 * S],
      [-0.125 * S, -0.044 * S],
      [-0.045 * S, -0.020 * S],
      [0.0, -0.022 * S]
    ], 0.026 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.16);
    const pickSpur = markNamedPart(makeMesh('shovel_pick_spur', pickGeo, matEdge));
    pickSpur.position.set(-0.018 * S, 0.022 * S, 0);
    bladeFoldOffset.add(pickSpur);
    pickGeo.dispose();

    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.052 * S, 0.036 * S, 0.007 * S, 2, 2.5));
    const gusset = makeMesh('shovel_pick_gusset', gussetGeo, matBrass);
    gusset.position.set(-0.024 * S, 0.022 * S, 0);
    bladeFoldOffset.add(gusset);
    gussetGeo.dispose();

    for (const sz of [-1, 1]) {
      const pRiv = makeMesh(`shovel_pick_rivet_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matCollar);
      pRiv.position.set(-0.026 * S, 0.022 * S, sz * 0.019 * S);
      bladeFoldOffset.add(pRiv);
    }
  } else {
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.054 * S, 0.038 * S, 0.007 * S, 2, 2.5));
    const rearCap = markNamedPart(makeMesh('shovel_rear_hammer_cap', capGeo, matBrass));
    rearCap.position.set(-0.026 * S, 0.024 * S, 0);
    bladeFoldOffset.add(rearCap);
    capGeo.dispose();
  }
  rivetGeo.dispose();

  // Sockets & Analytical Collider
  addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
  addSocket('tip_fx', bladeFoldOffset, [0, L.bladeTipLocalY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
  addAutoCollider(animGroup, {
    name: 'col_shovel_main',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'equipment'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}