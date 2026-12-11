// Asset: siege_oil_cauldron | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized medieval tipping siege oil cauldron on oak/iron A-frame over a glowing coal brazier hearth.
// Rig: hinge_mechanism (cauldron_pivot + lever_pivot, zeroed rest pose, preview pourAmount via offset groups).

export const meta = {
  id: 'siege_oil_cauldron',
  name: 'Siege Oil Cauldron',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.92,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap_trigger', 'pouring_hazard', 'heat_source', 'customizable_colorway'],
  sceneTags: ['siege', 'medieval', 'cauldron', 'boiling_oil', 'trap', 'castle', 'brazier', 'fortification'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of boiling oil surface for bubbling or steam VFX',
    pour_vfx: 'Front pouring spout lip for cascading boiling oil VFX stream',
    top_stack: 'Rear crossbeam anchor for hanging lantern or small siege prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'bronze_bastion', 'volcanic_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cauldronRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.56,
      step: 0.02
    },
    hasSupplyCask: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pourAmount: {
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
      label: 'Castle Wall Oil Cauldron',
      values: { colorway: 'forged_iron', accentColor: '', cauldronRadius: 0.44, hasSupplyCask: true, pourAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Gatehouse Pot',
      values: { colorway: 'forged_iron', accentColor: '', cauldronRadius: 0.34, hasSupplyCask: false, pourAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Bronze Bastion Vat',
      values: { colorway: 'bronze_bastion', accentColor: '', cauldronRadius: 0.56, hasSupplyCask: true, pourAmount: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Siege Pouring Vat',
      values: { colorway: 'volcanic_obsidian', accentColor: '#FF5E1A', cauldronRadius: 0.46, hasSupplyCask: true, pourAmount: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Alchemical Greek Fire Vat',
      values: { colorway: 'bronze_bastion', accentColor: '#00E5FF', cauldronRadius: 0.50, hasSupplyCask: false, pourAmount: 0.25, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'castle_battlement_merlon',
    'iron_fire_brazier',
    'medieval_oil_barrel',
    'fortress_ballista_turret'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeCogPoints, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'bronze_bastion', 'volcanic_obsidian'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cauldronRadius = clamp(options.cauldronRadius, 0.34, 0.56, 0.44);
  const hasSupplyCask = options.hasSupplyCask !== undefined ? Boolean(options.hasSupplyCask) : true;
  const pourAmount = clamp(options.pourAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cauldronRadius, hasSupplyCask, pourAmount, nightMode, scale: scaleVal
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
    forged_iron:       { iron: '#38404A', brass: '#D4A24C', wood: '#875832', stone: '#737B86', grip: '#C93B4B', oil: '#FF8C1A', ember: '#FF5A1F' },
    bronze_bastion:    { iron: '#5B4A3A', brass: '#E2B454', wood: '#6E4528', stone: '#847E74', grip: '#2F6FD6', oil: '#FFB02E', ember: '#FF6B24' },
    volcanic_obsidian: { iron: '#282C34', brass: '#9AA6B4', wood: '#4E392C', stone: '#4E535E', grip: '#C93B4B', oil: '#FF4500', ember: '#FF3B30' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const oilHex = resolveHex(accentColor, pal.oil);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rPot = cauldronRadius * S;
  const hearthW = rPot * 2.78;
  const hearthD = rPot * 2.48;
  const plinthH = 0.14 * S;
  const rBrazier = rPot * 0.94;
  const brazierH = 0.23 * S;
  const sillW = 0.105 * S;
  const sillH = 0.085 * S;
  const sillD = hearthD * 0.86;
  const frameHalfW = rPot + 0.18 * S;
  const trunnionY = plinthH + brazierH + rPot * 0.82;
  const rearCrossZ = -sillD * 0.37;
  const rCask = 0.195 * S;
  const caskH = 0.52 * S;
  const caskX = -(hearthW * 0.5 + rCask + 0.045 * S);
  const caskZ = -0.08 * S;

  const L = strictLayout({
    S, rPot, hearthW, hearthD, plinthH, rBrazier, brazierH,
    sillW, sillH, sillD, frameHalfW, trunnionY, rearCrossZ,
    rCask, caskH, caskX, caskZ
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matStone = makeMat('mat_hearth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matWood = makeMat('mat_frame_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_cauldron_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGrip = makeMat('mat_lever_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.62, metalness: 0.04,
    microTexture: true, microKind: 'leather'
  });
  const matOil = makeMat('mat_boiling_oil', 'emissive_core', {
    color: oilHex, roughness: 0.12, metalness: 0.14,
    emissive: oilHex, emissiveIntensity: nightMode ? 1.35 : 0.26,
    dayEmissive: oilHex, dayEmissiveIntensity: 0.26,
    nightEmissive: oilHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_brazier_ember', 'emissive_core', {
    color: emberHex, roughness: 0.44, metalness: 0.06,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.60 : 0.34,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.34,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.60,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const oHex = rHex(applied.accentColor, p.oil);
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_hearth_stone) matByName.mat_hearth_stone.color.set(p.stone);
    if (matByName.mat_frame_wood) matByName.mat_frame_wood.color.set(p.wood);
    if (matByName.mat_cauldron_iron) matByName.mat_cauldron_iron.color.set(p.iron);
    if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
    if (matByName.mat_lever_grip) matByName.mat_lever_grip.color.set(p.grip);
    if (matByName.mat_boiling_oil) {
      matByName.mat_boiling_oil.color.set(oHex);
      setDayEmissive(matByName.mat_boiling_oil, oHex, 0.26);
      setNightEmissive(matByName.mat_boiling_oil, oHex, 1.35);
    }
    if (matByName.mat_brazier_ember) {
      matByName.mat_brazier_ember.color.set(eHex);
      setDayEmissive(matByName.mat_brazier_ember, eHex, 0.34);
      setNightEmissive(matByName.mat_brazier_ember, eHex, 1.60);
    }
  });

  // ---- Tier 1: Stone Hearth Plinth & Iron Brazier ----
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hearthW, L.plinthH, L.hearthD, 0.026 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.94
  }));
  const plinthMesh = markNamedPart(makeMesh('hearth_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const clampFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.plinthH * 0.78, 0.14 * S, 0.014 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const clampFoot = makeMesh(`hearth_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clampFootGeo, matIron);
      clampFoot.position.set(sx * (L.hearthW * 0.5 - 0.042 * S), L.plinthH * 0.39, sz * (L.hearthD * 0.5 - 0.042 * S));
      animGroup.add(clampFoot);

      const clampRivet = makeMesh(`hearth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      clampRivet.position.set(sx * (L.hearthW * 0.5 + 0.026 * S), L.plinthH * 0.48, sz * (L.hearthD * 0.5 - 0.042 * S));
      animGroup.add(clampRivet);
    }
  }
  clampFootGeo.dispose();

  const matHeraldryDecal = makeCanvasDecal('mat_siege_heraldry_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: '#2B2F36',
      primaryColor: '#D4A24C',
      accentColor: '#C93B4B'
    });
  }, { width: 128, height: 128, roughness: 0.38, metalness: 0.32 });
  mountSurfaceDecal('hearth_front_emblem', plinthMesh, matHeraldryDecal, [0.16 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const brazierGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBrazier * 0.72, 0],
    [L.rBrazier * 0.88, L.brazierH * 0.45],
    [L.rBrazier * 1.02, L.brazierH * 0.92],
    [L.rBrazier * 1.00, L.brazierH],
    [L.rBrazier * 0.86, L.brazierH],
    [L.rBrazier * 0.74, L.brazierH * 0.34],
    [0, L.brazierH * 0.28]
  ], lodSeg(20, 12)));
  const brazierMesh = markNamedPart(makeMesh('iron_brazier_bowl', brazierGeo, matIron));
  brazierMesh.position.set(0, L.plinthH - 0.016 * S, 0);
  animGroup.add(brazierMesh);
  brazierGeo.dispose();

  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const cA = Math.cos(ang);
    const sA = Math.sin(ang);
    makeStrutBetween(
      `brazier_buttress_${i + 1}`,
      [cA * L.rBrazier * 1.08, L.plinthH - 0.01 * S, sA * L.rBrazier * 1.08],
      [cA * L.rBrazier * 0.92, L.plinthH + L.brazierH * 0.84, sA * L.rBrazier * 0.92],
      [0.024 * S, 0.018 * S],
      matIron,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const coalBedGeo = makeSmoothBlob(L.rBrazier * 0.72, {
    wSeg: 12, hSeg: 8, amp: 0.12, freq: 3.4, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 19
  });
  const coalBed = markNamedPart(makeMesh('brazier_coal_bed', coalBedGeo, matEmber, false));
  coalBed.position.set(0, L.plinthH + L.brazierH * 0.56, 0);
  animGroup.add(coalBed);
  coalBedGeo.dispose();

  const emberChunkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  const emberCoords = [
    [-0.14, 0.02, 0.08], [0.15, 0.03, -0.06], [0.02, 0.05, 0.13],
    [-0.08, 0.04, -0.14], [0.11, 0.02, 0.11], [-0.16, 0.01, -0.04], [0.0, 0.06, -0.02]
  ];
  for (const [idx, [ex, ey, ez]] of emberCoords.entries()) {
    const chunk = makeMesh(`brazier_ember_${idx + 1}`, emberChunkGeo, matEmber, false);
    chunk.position.set(ex * S, L.plinthH + L.brazierH * 0.68 + ey * S, ez * S);
    chunk.rotation.set(rand() * 2.5, rand() * 2.5, rand() * 2.5);
    chunk.scale.setScalar(0.75 + rand() * 0.45);
    animGroup.add(chunk);
  }
  emberChunkGeo.dispose();

  for (const [li, pA, pB] of [
    [1, [-L.rBrazier * 0.56, L.plinthH + L.brazierH * 0.64, -0.09 * S], [L.rBrazier * 0.52, L.plinthH + L.brazierH * 0.76, 0.11 * S]],
    [2, [L.rBrazier * 0.44, L.plinthH + L.brazierH * 0.66, -0.14 * S], [-L.rBrazier * 0.42, L.plinthH + L.brazierH * 0.78, 0.15 * S]]
  ]) {
    const logGeo = makeTaperedTube([pA, pB], [0.038 * S, 0.032 * S], 6, 8, { profile: 'round', capEnds: true });
    animGroup.add(makeMesh(`brazier_log_${li}`, logGeo, matWood));
    logGeo.dispose();
  }

  // ---- Tier 2: Oak & Iron A-Frame Trunnion Stand ----
  const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sillW, L.sillH, L.sillD, 0.015 * S, 1, 2.5));
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 0.18 * S, 0.018 * S, 2, 2.4));
  const yokeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.156 * S, 0.036 * S, 0.20 * S, 0.008 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sill = markNamedPart(makeMesh(`aframe_sill_${tag}`, sillGeo, matWood));
    sill.position.set(sx * L.frameHalfW, L.plinthH + L.sillH * 0.5 - 0.012 * S, 0);
    animGroup.add(sill);

    makeStrutBetween(
      `aframe_leg_${tag}_f`,
      [sx * L.frameHalfW, L.plinthH + L.sillH * 0.45, L.sillD * 0.37],
      [sx * L.frameHalfW, L.trunnionY - 0.02 * S, 0.02 * S],
      [0.048 * S, 0.042 * S],
      matWood,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `aframe_leg_${tag}_b`,
      [sx * L.frameHalfW, L.plinthH + L.sillH * 0.45, -L.sillD * 0.37],
      [sx * L.frameHalfW, L.trunnionY - 0.02 * S, -0.02 * S],
      [0.048 * S, 0.042 * S],
      matWood,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `aframe_tie_${tag}`,
      [sx * L.frameHalfW, L.plinthH + (L.trunnionY - L.plinthH) * 0.44, L.sillD * 0.22],
      [sx * L.frameHalfW, L.plinthH + (L.trunnionY - L.plinthH) * 0.44, -L.sillD * 0.22],
      0.032 * S,
      matWood,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );

    const yoke = markNamedPart(makeMesh(`trunnion_yoke_${tag}`, yokeGeo, matIron));
    yoke.position.set(sx * L.frameHalfW, L.trunnionY, 0);
    animGroup.add(yoke);

    const strap = makeMesh(`trunnion_strap_${tag}`, yokeStrapGeo, matBrass);
    strap.position.set(sx * L.frameHalfW, L.trunnionY + 0.068 * S, 0);
    animGroup.add(strap);

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`yoke_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      bolt.position.set(sx * L.frameHalfW, L.trunnionY + 0.088 * S, sz * 0.062 * S);
      animGroup.add(bolt);
    }
  }
  sillGeo.dispose(); yokeGeo.dispose(); yokeStrapGeo.dispose();

  const rearBeamY = L.plinthH + (L.trunnionY - L.plinthH) * 0.56;
  makeStrutBetween(
    'aframe_rear_crossbeam',
    [-L.frameHalfW, rearBeamY, L.rearCrossZ * 0.62],
    [L.frameHalfW, rearBeamY, L.rearCrossZ * 0.62],
    0.044 * S,
    matWood,
    { embed: 0.028 * S, radialSeg: 8, parent: animGroup }
  );

  const shieldW = L.frameHalfW * 1.48;
  const shieldH = 0.28 * S;
  const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(shieldW, shieldH, 0.036 * S, 0.010 * S, 1, 2.6));
  const rearShield = markNamedPart(makeMesh('rear_heat_shield', shieldGeo, matIron));
  rearShield.position.set(0, rearBeamY, L.rearCrossZ * 0.62 - 0.038 * S);
  animGroup.add(rearShield);
  shieldGeo.dispose();

  const shieldBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, shieldH + 0.016 * S, 0.048 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const sBand = makeMesh(`rear_shield_band_${sx > 0 ? 'l' : 'r'}`, shieldBandGeo, matBrass);
    sBand.position.set(sx * shieldW * 0.34, rearBeamY, L.rearCrossZ * 0.62 - 0.038 * S);
    animGroup.add(sBand);
  }
  shieldBandGeo.dispose();

  const chainGeo = makeTaperedTube([
    [0.12 * S, rearBeamY - 0.02 * S, L.rearCrossZ * 0.62 - 0.065 * S],
    [0.16 * S, rearBeamY - 0.16 * S, L.rearCrossZ * 0.62 - 0.082 * S],
    [0.06 * S, rearBeamY - 0.24 * S, L.rearCrossZ * 0.62 - 0.075 * S],
    [-0.04 * S, rearBeamY - 0.14 * S, L.rearCrossZ * 0.62 - 0.080 * S],
    [0.02 * S, rearBeamY - 0.02 * S, L.rearCrossZ * 0.62 - 0.065 * S]
  ], 0.013 * S, 12, 8, { profile: 'round', capEnds: true });
  animGroup.add(makeMesh('rear_pull_chain', chainGeo, matIron));
  chainGeo.dispose();

  // ---- Tier 3: Articulated Tipping Cauldron Assembly ----
  const cauldronPivot = markNamedPart(mountPivotAtLocal('cauldron_pivot', animGroup, [0, L.trunnionY, 0], {
    role: 'cauldron_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 58] },
    defaultOpenRatio: pourAmount
  }));
  const cauldronOffset = makeOffsetGroup(cauldronPivot, 'cauldron_tilt_offset', {
    rot: [pourAmount * 0.96, 0, 0]
  });

  const potGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.rPot * 0.72],
    [L.rPot * 0.56, -L.rPot * 0.64],
    [L.rPot * 0.92, -L.rPot * 0.36],
    [L.rPot * 1.00, -L.rPot * 0.06],
    [L.rPot * 0.92, L.rPot * 0.34],
    [L.rPot * 1.03, L.rPot * 0.48],
    [L.rPot * 1.01, L.rPot * 0.56],
    [L.rPot * 0.84, L.rPot * 0.56],
    [L.rPot * 0.80, L.rPot * 0.36],
    [L.rPot * 0.74, -L.rPot * 0.42],
    [0, -L.rPot * 0.46]
  ], lodSeg(24, 14)));
  const potMesh = markNamedPart(makeMesh('cauldron_pot', potGeo, matIron));
  cauldronOffset.add(potMesh);
  potGeo.dispose();

  const lowerHoopGeo = new THREE.TorusGeometry(L.rPot * 0.995, 0.022 * S, 8, lodSeg(24, 14));
  const lowerHoop = makeMesh('cauldron_belly_hoop', lowerHoopGeo, matBrass);
  lowerHoop.rotation.x = Math.PI / 2;
  lowerHoop.position.y = -L.rPot * 0.04;
  cauldronOffset.add(lowerHoop);
  lowerHoopGeo.dispose();

  const upperHoopGeo = new THREE.TorusGeometry(L.rPot * 0.955, 0.018 * S, 8, lodSeg(24, 14));
  const upperHoop = makeMesh('cauldron_neck_hoop', upperHoopGeo, matBrass);
  upperHoop.rotation.x = Math.PI / 2;
  upperHoop.position.y = L.rPot * 0.34;
  cauldronOffset.add(upperHoop);
  upperHoopGeo.dispose();

  for (let ri = 0; ri < 8; ri++) {
    const ang = (ri / 8) * Math.PI * 2 + Math.PI / 8;
    const potRivet = makeMesh(`cauldron_rivet_${ri + 1}`, rivetGeo, matBrass);
    potRivet.position.set(Math.cos(ang) * L.rPot * 1.01, -L.rPot * 0.04, Math.sin(ang) * L.rPot * 1.01);
    cauldronOffset.add(potRivet);
  }

  // Forward pouring spout (trough + side lips + under-bracket)
  const spoutPts = [
    [-0.12 * S, 0.06 * S], [-0.09 * S, -0.05 * S], [0.09 * S, -0.05 * S], [0.12 * S, 0.06 * S],
    [0.08 * S, 0.06 * S], [0.06 * S, -0.012 * S], [-0.06 * S, -0.012 * S], [-0.08 * S, 0.06 * S]
  ];
  const spoutLen = L.rPot * 0.46;
  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spoutPts, spoutLen, 0.008 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const spoutMesh = markNamedPart(makeMesh('cauldron_pour_spout', spoutGeo, matIron));
  spoutMesh.position.set(0, L.rPot * 0.45, L.rPot * 0.86 + spoutLen * 0.42);
  spoutMesh.rotation.x = 0.14;
  cauldronOffset.add(spoutMesh);
  spoutGeo.dispose();

  makeStrutBetween(
    'cauldron_spout_brace',
    [0, L.rPot * 0.18, L.rPot * 0.90],
    [0, L.rPot * 0.38, L.rPot * 1.18],
    0.022 * S,
    matBrass,
    { embed: 0.02 * S, radialSeg: 8, parent: cauldronOffset }
  );

  // Twin trunnion axle shafts + hex nuts
  const axleGeo = new THREE.CylinderGeometry(0.036 * S, 0.036 * S, (L.frameHalfW + 0.095 * S) * 2, 12);
  const axleMesh = markNamedPart(makeMesh('cauldron_trunnion_axle', axleGeo, matIron));
  axleMesh.rotation.z = Math.PI / 2;
  cauldronOffset.add(axleMesh);
  axleGeo.dispose();

  const bossGeo = new THREE.CylinderGeometry(0.064 * S, 0.072 * S, 0.055 * S, 8);
  const endNutGeo = new THREE.CylinderGeometry(0.048 * S, 0.048 * S, 0.038 * S, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const boss = makeMesh(`trunnion_boss_${tag}`, bossGeo, matBrass);
    boss.rotation.z = Math.PI / 2;
    boss.position.set(sx * (L.rPot * 0.96), 0, 0);
    cauldronOffset.add(boss);

    const nut = makeMesh(`trunnion_nut_${tag}`, endNutGeo, matBrass);
    nut.rotation.z = Math.PI / 2;
    nut.position.set(sx * (L.frameHalfW + 0.092 * S), 0, 0);
    cauldronOffset.add(nut);
  }
  bossGeo.dispose(); endNutGeo.dispose();

  // Boiling oil surface & bubbles
  const oilGeo = makeLatheProfile([
    [0, 0],
    [L.rPot * 0.83, 0],
    [L.rPot * 0.84, 0.028 * S],
    [L.rPot * 0.45, 0.036 * S],
    [0, 0.032 * S]
  ], lodSeg(20, 12));
  const oilMesh = markNamedPart(makeMesh('boiling_oil_surface', oilGeo, matOil, false));
  oilMesh.position.set(0, L.rPot * 0.30, 0);
  cauldronOffset.add(oilMesh);
  oilGeo.dispose();

  const bubbleSpecs = [
    [-0.14, 0.08, 0.058], [0.16, -0.05, 0.050], [-0.04, -0.15, 0.044],
    [0.09, 0.14, 0.042], [-0.18, -0.09, 0.036], [0.02, 0.01, 0.064]
  ];
  for (const [bi, [bx, bz, rBub]] of bubbleSpecs.entries()) {
    const bGeo = makeSmoothBlob(rBub * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.5, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0, seed: 30 + bi });
    const bubble = makeMesh(`oil_bubble_${bi + 1}`, bGeo, matOil, false);
    bubble.position.set(bx * (L.rPot / 0.44), L.rPot * 0.33, bz * (L.rPot / 0.44));
    cauldronOffset.add(bubble);
    bGeo.dispose();
  }

  // Rear iron tilting bail handle
  const bailGeo = makeTaperedTube([
    [-L.rPot * 0.48, L.rPot * 0.32, -L.rPot * 0.82],
    [-L.rPot * 0.38, L.rPot * 0.36, -L.rPot * 1.06],
    [0, L.rPot * 0.38, -L.rPot * 1.12],
    [L.rPot * 0.38, L.rPot * 0.36, -L.rPot * 1.06],
    [L.rPot * 0.48, L.rPot * 0.32, -L.rPot * 0.82]
  ], 0.020 * S, 12, 8, { profile: 'round', capEnds: true });
  cauldronOffset.add(markNamedPart(makeMesh('cauldron_rear_handle', bailGeo, matIron)));
  bailGeo.dispose();

  // ---- Tier 4: Articulated Side Tipping Lever & Ratchet Gear ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.frameHalfW + 0.095 * S, L.trunnionY, 0], {
    role: 'tipping_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 62] },
    defaultOpenRatio: pourAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', {
    rot: [pourAmount * 1.0, 0, 0]
  });

  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(12, 0.135 * S, 0.098 * S, 0.45),
    0.032 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }
  ));
  const cogMesh = markNamedPart(makeMesh('lever_ratchet_gear', cogGeo, matBrass));
  leverOffset.add(cogMesh);
  cogGeo.dispose();

  const leverArmGeo = makeTaperedTube([
    [0.024 * S, 0, 0],
    [0.042 * S, 0.24 * S, -0.06 * S],
    [0.056 * S, 0.46 * S, -0.14 * S]
  ], [0.024 * S, 0.018 * S, 0.016 * S], 10, 8, { profile: 'round', capEnds: true });
  leverOffset.add(markNamedPart(makeMesh('lever_iron_arm', leverArmGeo, matIron)));
  leverArmGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0.012 * S],
    [0.034 * S, 0.08 * S],
    [0.030 * S, 0.16 * S],
    [0.038 * S, 0.19 * S],
    [0, 0.205 * S]
  ], 12);
  const gripMesh = markNamedPart(makeMesh('lever_grip_handle', gripGeo, matGrip));
  gripMesh.position.set(0.056 * S, 0.44 * S, -0.135 * S);
  gripMesh.rotation.set(-0.28, 0, -0.06);
  leverOffset.add(gripMesh);
  gripGeo.dispose();

  // ---- Tier 5: Optional Side Supply Cask & Siege Tools ----
  let caskMesh = null;
  if (hasSupplyCask) {
    const caskGeo = makeLatheProfile([
      [0, 0],
      [L.rCask * 0.84, 0],
      [L.rCask * 0.98, L.caskH * 0.30],
      [L.rCask * 1.00, L.caskH * 0.50],
      [L.rCask * 0.98, L.caskH * 0.70],
      [L.rCask * 0.84, L.caskH],
      [L.rCask * 0.76, L.caskH],
      [L.rCask * 0.74, L.caskH - 0.03 * S],
      [0, L.caskH - 0.03 * S]
    ], lodSeg(18, 12));
    caskMesh = markNamedPart(makeMesh('supply_oil_cask', caskGeo, matWood));
    caskMesh.position.set(L.caskX, 0, L.caskZ);
    animGroup.add(caskMesh);
    caskGeo.dispose();

    for (const [hi, fracY, rFrac] of [[1, 0.14, 0.90], [2, 0.50, 1.005], [3, 0.86, 0.90]]) {
      const hoopGeo = new THREE.TorusGeometry(L.rCask * rFrac, 0.012 * S, 8, 18);
      const hoop = makeMesh(`cask_hoop_${hi}`, hoopGeo, matIron);
      hoop.rotation.x = Math.PI / 2;
      hoop.position.set(L.caskX, L.caskH * fracY, L.caskZ);
      animGroup.add(hoop);
      hoopGeo.dispose();
    }

    const bungGeo = new THREE.CylinderGeometry(0.026 * S, 0.022 * S, 0.036 * S, 10);
    const bung = makeMesh('cask_top_bung', bungGeo, matBrass);
    bung.position.set(L.caskX + L.rCask * 0.25, L.caskH - 0.018 * S, L.caskZ + L.rCask * 0.18);
    animGroup.add(bung);
    bungGeo.dispose();

    // Iron oil ladle resting atop the supply cask
    const ladleCupGeo = makeLatheProfile([
      [0, 0],
      [0.065 * S, 0.014 * S],
      [0.082 * S, 0.068 * S],
      [0.070 * S, 0.072 * S],
      [0.056 * S, 0.018 * S],
      [0, 0.014 * S]
    ], 14);
    const ladleCup = markNamedPart(makeMesh('siege_oil_ladle_cup', ladleCupGeo, matIron));
    ladleCup.position.set(L.caskX - L.rCask * 0.18, L.caskH - 0.026 * S, L.caskZ - L.rCask * 0.12);
    animGroup.add(ladleCup);
    ladleCupGeo.dispose();

    makeStrutBetween(
      'siege_oil_ladle_shaft',
      [L.caskX - L.rCask * 0.14, L.caskH + 0.032 * S, L.caskZ - L.rCask * 0.10],
      [L.caskX - L.rCask * 0.95, L.caskH + 0.34 * S, L.caskZ + L.rCask * 0.38],
      [0.014 * S, 0.012 * S],
      matWood,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );

    // Iron coal poker hooked onto the right A-frame leg
    makeStrutBetween(
      'hearth_coal_poker',
      [L.frameHalfW + 0.055 * S, L.plinthH + 0.06 * S, -L.sillD * 0.26],
      [L.frameHalfW + 0.055 * S, L.plinthH + 0.62 * S, -L.sillD * 0.22],
      0.012 * S,
      matIron,
      { embed: 0.01 * S, radialSeg: 8, parent: animGroup }
    );
  }
  rivetGeo.dispose();

  // ---- Sockets & Colliders ----
  addSocket('interior_socket', cauldronOffset, [0, L.rPot * 0.34, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('pour_vfx', cauldronOffset, [0, L.rPot * 0.44, L.rPot * 1.32], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_trail']
  });
  addSocket('top_stack', animGroup, [0, rearBeamY + 0.05 * S, L.rearCrossZ * 0.62], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_hearth_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(cauldronOffset, {
    name: 'col_cauldron_pot',
    type: 'sphere',
    parentNode: cauldronOffset,
    layer: 'mechanism'
  });
  if (caskMesh) {
    addAutoCollider(caskMesh, {
      name: 'col_supply_cask',
      type: 'capsule',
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