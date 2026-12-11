// Asset: siege_lance_rack | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'siege_lance_rack',
  name: 'Siege Lance Rack',
  pack: 'dungeon_pack',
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
  affordances: ['placeable_floor', 'weapon_rack', 'openable_lock_bar', 'customizable_colorway'],
  sceneTags: ['dungeon', 'medieval', 'siege', 'lance', 'weapon_rack', 'armory', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left lance cradle slot for melee polearms or javelins',
    slot_2: 'Center lance cradle slot for melee polearms or javelins',
    slot_3: 'Right lance cradle slot for melee polearms or javelins',
    interior_socket: 'Lower butt-trough cavity for oil flasks, whetstones, or small pickups',
    top_stack: 'Top center of the hinged iron locking bar for small props or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_siege',
      options: ['royal_siege', 'iron_vanguard', 'crimson_crusade']
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.96,
      max: 1.64,
      step: 0.04
    },
    lanceCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 2,
      max: 5,
      step: 1
    },
    hasPennants: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Siege Rack',
      values: { colorway: 'royal_siege', rackWidth: 1.28, lanceCount: 4, hasPennants: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Vanguard Pair',
      values: { colorway: 'iron_vanguard', rackWidth: 0.96, lanceCount: 2, hasPennants: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Crusade Battery',
      values: { colorway: 'crimson_crusade', rackWidth: 1.64, lanceCount: 5, hasPennants: true, openAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Watch Armory',
      values: { colorway: 'iron_vanguard', rackWidth: 1.32, lanceCount: 4, hasPennants: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Stripped Rack',
      values: { colorway: 'crimson_crusade', rackWidth: 1.44, lanceCount: 3, hasPennants: false, openAmount: 0.9, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'siege_battering_ram',
    'medieval_shield_stand',
    'ironbound_ammo_crate',
    'camp_brazier_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_siege', 'iron_vanguard', 'crimson_crusade'], 'royal_siege');
  const rackWidth = clamp(options.rackWidth, 0.96, 1.64, 1.28);
  const lanceCount = clampInt(options.lanceCount, 2, 5, 4);
  const hasPennants = options.hasPennants !== undefined ? Boolean(options.hasPennants) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, rackWidth, lanceCount, hasPennants, openAmount, nightMode, scale: scaleVal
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
    royal_siege:     { wood: '#8E5C34', darkWood: '#5E3B20', iron: '#38404B', steel: '#B9C5D2', brass: '#D4A24C', cloth: '#2F6FD6', clothTrim: '#E6B84C', leather: '#5A3A22', glow: '#FF9E2C' },
    iron_vanguard:   { wood: '#664B38', darkWood: '#463225', iron: '#2E343E', steel: '#A8B6C4', brass: '#9EA8B4', cloth: '#3B8C5A', clothTrim: '#D4A24C', leather: '#473121', glow: '#00E5FF' },
    crimson_crusade: { wood: '#7A4728', darkWood: '#4E2C18', iron: '#3D383A', steel: '#C2CCD6', brass: '#E0AA44', cloth: '#C93B4B', clothTrim: '#FFF2D6', leather: '#522E1E', glow: '#FF8A2B' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_siege;

  const S = scaleVal;
  const rackW = rackWidth * S;
  const rackH = 1.18 * S;
  const footLen = 0.72 * S;
  const footW = 0.092 * S;
  const footH = 0.068 * S;
  const postX = rackW * 0.5 - footW * 0.58;
  const innerW = rackW - footW * 1.16;
  const troughY = footH + 0.095 * S;
  const troughH = 0.115 * S;
  const troughD = 0.24 * S;
  const troughZ = 0.12 * S;
  const troughRecess = 0.072 * S;
  const troughFloorY = troughY + troughH * 0.5 - troughRecess;
  const yokeY = rackH - 0.085 * S;
  const yokeH = 0.092 * S;
  const yokeD = 0.128 * S;
  const yokeZ = -0.04 * S;
  const lockHingeY = yokeY + yokeH * 0.5 + 0.012 * S;
  const lockHingeZ = yokeZ - yokeD * 0.5 + 0.012 * S;
  const lockBarFwdZ = 0.225 * S;
  const lanceLen = 2.08 * S;
  const L = strictLayout({
    S, rackW, rackH, footLen, footW, footH, postX, innerW,
    troughY, troughH, troughD, troughZ, troughRecess, troughFloorY,
    yokeY, yokeH, yokeD, yokeZ, lockHingeY, lockHingeZ, lockBarFwdZ, lanceLen,
    lanceCount, hasPennants
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_rack_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle' });
  const matDarkWood = makeMat('mat_rack_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.72, metalness: 0.03, weathering: 'subtle' });
  const matLeather = makeMat('mat_lance_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
  const matCloth = makeMat('mat_pennant_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle' });
  const matSteel = makeMat('mat_lance_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90 });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', { color: '#DCEEF8', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false });
  const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.14, metalness: 0.10,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_siege;
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_dark_wood) matByName.mat_rack_dark_wood.color.set(p.darkWood);
    if (matByName.mat_lance_leather) matByName.mat_lance_leather.color.set(p.leather);
    if (matByName.mat_pennant_cloth) matByName.mat_pennant_cloth.color.set(p.cloth);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_lance_steel) matByName.mat_lance_steel.color.set(p.steel);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_rack_glow) {
      matByName.mat_rack_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_rack_glow, p.glow, 0.22);
      setNightEmissive(matByName.mat_rack_glow, p.glow, 1.45);
    }
  });

  // 1. A-Frame Timber Trestles, Iron-Shod Sled Feet & Bracing
  const footGeo = makeRoundedBox(L.footW, L.footH, L.footLen, 0.012 * S, 2, smooth);
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW + 0.016 * S, L.footH + 0.008 * S, 0.088 * S, 0.010 * S, 1, 2.8));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW + 0.022 * S, 0.105 * S, 0.23 * S, 0.014 * S, 2, 2.5));
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.042 * S, 0.024 * S], [0.024 * S, 0.052 * S], [0.032 * S, 0.078 * S], [0, 0.102 * S]
  ], lodSeg(12, 8)));
  const tieGeo = makeRoundedBox(L.footW - 0.018 * S, 0.064 * S, 0.36 * S, 0.009 * S, 1, smooth);
  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  const zFBot = 0.24 * S;
  const zFTop = 0.02 * S;
  const zBBot = -0.26 * S;
  const zBTop = -0.06 * S;
  const yLegBot = L.footH * 0.68;
  const yLegTop = L.rackH - 0.035 * S;
  const legFLen = Math.hypot(zFTop - zFBot, yLegTop - yLegBot) + 0.04 * S;
  const legFAng = Math.atan2(zFTop - zFBot, yLegTop - yLegBot);
  const legBLen = Math.hypot(zBTop - zBBot, yLegTop - yLegBot) + 0.04 * S;
  const legBAng = Math.atan2(zBTop - zBBot, yLegTop - yLegBot);
  const legFGeo = makeRoundedBox(L.footW * 0.84, legFLen, 0.074 * S, 0.010 * S, 2, smooth);
  const legBGeo = makeRoundedBox(L.footW * 0.84, legBLen, 0.074 * S, 0.010 * S, 2, smooth);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const foot = markNamedPart(makeMesh(`rack_sled_foot_${tag}`, footGeo, matDarkWood));
    foot.position.set(px, L.footH * 0.5, 0);
    animGroup.add(foot);

    for (const sz of [-1, 1]) {
      const shoe = makeMesh(`rack_foot_shoe_${tag}_${sz > 0 ? 'f' : 'b'}`, shoeGeo, matIron);
      shoe.position.set(px, L.footH * 0.5 + 0.004 * S, sz * (L.footLen * 0.5 - 0.040 * S));
      animGroup.add(shoe);

      const rv = makeMesh(`rack_shoe_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(px + sx * (L.footW * 0.5 + 0.009 * S), L.footH * 0.58, sz * (L.footLen * 0.5 - 0.040 * S));
      animGroup.add(rv);
    }

    const legF = markNamedPart(makeMesh(`rack_leg_front_${tag}`, legFGeo, matWood));
    legF.position.set(px, (yLegBot + yLegTop) * 0.5, (zFBot + zFTop) * 0.5);
    legF.rotation.x = legFAng;
    animGroup.add(legF);

    const legB = markNamedPart(makeMesh(`rack_leg_rear_${tag}`, legBGeo, matWood));
    legB.position.set(px, (yLegBot + yLegTop) * 0.5, (zBBot + zBTop) * 0.5);
    legB.rotation.x = legBAng;
    animGroup.add(legB);

    const tie = makeMesh(`rack_side_tie_${tag}`, tieGeo, matDarkWood);
    tie.position.set(px, L.rackH * 0.44, -0.015 * S);
    animGroup.add(tie);

    const cap = markNamedPart(makeMesh(`rack_top_cap_${tag}`, capGeo, matIron));
    cap.position.set(px, L.rackH, -0.02 * S);
    animGroup.add(cap);

    const finial = makeMesh(`rack_finial_${tag}`, finialGeo, matBrass);
    finial.position.set(px, L.rackH + 0.048 * S, -0.02 * S);
    animGroup.add(finial);

    for (const rz of [-0.072 * S, 0.032 * S]) {
      const capRv = makeMesh(`rack_cap_rivet_${tag}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      capRv.position.set(px + sx * (L.footW * 0.5 + 0.012 * S), L.rackH, rz);
      animGroup.add(capRv);
    }
  }
  footGeo.dispose(); shoeGeo.dispose(); capGeo.dispose(); finialGeo.dispose();
  tieGeo.dispose(); legFGeo.dispose(); legBGeo.dispose();

  // Rear diagonal iron X-braces (offset in Z to avoid coplanar overlap)
  makeStrutBetween('rack_rear_brace_a', [-L.postX, L.footH + 0.14 * S, -0.21 * S], [L.postX, L.yokeY - 0.02 * S, -0.095 * S], 0.017 * S, matIron, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
  makeStrutBetween('rack_rear_brace_b', [L.postX, L.footH + 0.14 * S, -0.245 * S], [-L.postX, L.yokeY - 0.02 * S, -0.13 * S], 0.017 * S, matIron, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
  const braceHub = makeMesh('rack_rear_brace_hub', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, 0.056 * S, 0.012 * S, 1, 2.6)), matBrass);
  braceHub.position.set(0, (L.footH + 0.14 * S + L.yokeY - 0.02 * S) * 0.5, -0.17 * S);
  braceHub.rotation.z = Math.PI * 0.25;
  animGroup.add(braceHub);

  // 2. Lower Recessed Lance Butt Trough & Front Heraldic Crest
  const troughGeo = makeRecessedPanel(L.innerW + 0.04 * S, L.troughH, L.troughD, 0.028 * S, L.troughRecess, 0.012 * S, { upAxis: '+y' });
  const troughMesh = markNamedPart(makeMesh('rack_butt_trough', troughGeo, matWood));
  troughMesh.position.set(0, L.troughY, L.troughZ);
  animGroup.add(troughMesh);
  troughGeo.dispose();

  const troughBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.troughH + 0.014 * S, L.troughD + 0.018 * S, 0.008 * S, 1, 2.8));
  for (const bx of [-L.innerW * 0.36, L.innerW * 0.36]) {
    const band = makeMesh(`rack_trough_band_${bx > 0 ? 'l' : 'r'}`, troughBandGeo, matIron);
    band.position.set(bx, L.troughY, L.troughZ);
    animGroup.add(band);
  }
  troughBandGeo.dispose();

  const plaqueW = Math.min(0.32 * S, L.innerW * 0.42);
  const plaqueH = 0.105 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.022 * S, 0.007 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('rack_front_plaque', plaqueGeo, matDarkWood));
  plaqueMesh.position.set(0, L.troughY, L.troughZ + L.troughD * 0.5 + 0.010 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matHeraldryDecal = makeCanvasDecal('mat_rack_heraldry_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: '#2B1F16',
      primaryColor: pal.cloth,
      accentColor: pal.brass
    });
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARMORY IV', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.22 });
  mountSurfaceDecal('rack_front_crest_decal', plaqueMesh, matHeraldryDecal, [plaqueW * 0.88, plaqueH * 0.82], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Upper Yoke Beam & Forged Iron Cradle Forks
  const yokeGeo = makeRoundedBox(L.innerW + 0.06 * S, L.yokeH, L.yokeD, 0.014 * S, 2, smooth);
  const yokeMesh = markNamedPart(makeMesh('rack_upper_yoke', yokeGeo, matWood));
  yokeMesh.position.set(0, L.yokeY, L.yokeZ);
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.82, L.yokeH * 0.64, 0.018 * S, 0.006 * S, 1, 2.8));
  const rearPlate = makeMesh('rack_yoke_rear_plate', rearPlateGeo, matIron);
  rearPlate.position.set(0, L.yokeY, L.yokeZ - L.yokeD * 0.5 - 0.006 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const slotSpan = L.lanceCount > 1 ? Math.max(0.24 * S, L.innerW - 0.22 * S) : 0;
  const slotStep = L.lanceCount > 1 ? slotSpan / (L.lanceCount - 1) : 0;
  const slotXs = [];
  for (let i = 0; i < L.lanceCount; i++) {
    slotXs.push(L.lanceCount > 1 ? -slotSpan * 0.5 + i * slotStep : 0);
  }

  const forkBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.066 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  const forkProngGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.044 * S, 0.095 * S, 0.006 * S, 1, 2.8));
  const forkCenterZ = L.yokeZ + L.yokeD * 0.5 + 0.042 * S;
  for (let i = 0; i < slotXs.length; i++) {
    const sxPos = slotXs[i];
    const fb = makeMesh(`rack_fork_base_${i + 1}`, forkBackGeo, matIron);
    fb.position.set(sxPos, L.yokeY, L.yokeZ + L.yokeD * 0.5 + 0.006 * S);
    animGroup.add(fb);

    for (const side of [-1, 1]) {
      const prong = makeMesh(`rack_fork_prong_${i + 1}_${side > 0 ? 'l' : 'r'}`, forkProngGeo, matIron);
      prong.position.set(sxPos + side * 0.038 * S, L.yokeY, forkCenterZ);
      animGroup.add(prong);
    }
  }
  forkBackGeo.dispose(); forkProngGeo.dispose();

  // 4. Hinged Forged Iron Locking Bar (lid_pivot — Zeroed Rest Pose, opens -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lockHingeY, L.lockHingeZ], {
    role: 'lock_bar_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const hingeArmX = L.innerW * 0.45;
  const knuckleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.032 * S], [0.022 * S, -0.032 * S], [0.022 * S, 0.032 * S], [0, 0.032 * S]
  ], lodSeg(10, 8)));
  const swingArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.032 * S, L.lockBarFwdZ + 0.02 * S, 0.006 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const kn = makeMesh(`lock_hinge_knuckle_${tag}`, knuckleGeo, matBrass);
    kn.rotation.z = Math.PI * 0.5;
    kn.position.set(sx * hingeArmX, 0, 0);
    lidOffset.add(kn);

    const arm = makeMesh(`lock_swing_arm_${tag}`, swingArmGeo, matIron);
    arm.position.set(sx * hingeArmX, -0.008 * S, L.lockBarFwdZ * 0.5);
    lidOffset.add(arm);
  }
  knuckleGeo.dispose(); swingArmGeo.dispose();

  const lockBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.94, 0.038 * S, 0.034 * S, 0.008 * S, 1, 2.8));
  const lockBarMesh = markNamedPart(makeMesh('lock_cross_bar', lockBarGeo, matIron));
  lockBarMesh.position.set(0, -0.018 * S, L.lockBarFwdZ);
  lidOffset.add(lockBarMesh);
  lockBarGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.042 * S], [0.048 * S, 0.042 * S], [0.038 * S, -0.046 * S], [0, -0.068 * S], [-0.038 * S, -0.046 * S]],
    0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const lockHasp = markNamedPart(makeMesh('lock_center_hasp', haspGeo, matBrass));
  lockHasp.position.set(0, -0.024 * S, L.lockBarFwdZ + 0.016 * S);
  lidOffset.add(lockHasp);
  haspGeo.dispose();

  const lockGem = markNamedPart(makeMesh('lock_rune_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0))), matGlow, false));
  lockGem.position.set(0, -0.022 * S, L.lockBarFwdZ + 0.032 * S);
  lidOffset.add(lockGem);

  // 5. Sculpted Siege Lances (Lathe Shaft + Vamplate Cone + Faceted Warhead + Optional Pennants)
  const rVamplate = 0.068 * S;
  const shaftGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0.008 * S],
    [0.026 * S, 0.045 * S],
    [0.020 * S, 0.12 * S],
    [0.022 * S, 0.44 * S],
    [0.032 * S, 0.56 * S],
    [0.027 * S, 1.05 * S],
    [0.021 * S, 1.56 * S],
    [0.017 * S, 1.72 * S],
    [0, 1.73 * S]
  ], lodSeg(12, 8));

  const gripGeo = makeLatheProfile([
    [0, 0.14 * S],
    [0.0245 * S, 0.145 * S],
    [0.026 * S, 0.24 * S],
    [0.025 * S, 0.36 * S],
    [0.024 * S, 0.42 * S],
    [0, 0.425 * S]
  ], lodSeg(12, 8));

  const vamplateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.42 * S],
    [rVamplate, 0.435 * S],
    [rVamplate * 0.96, 0.462 * S],
    [rVamplate * 0.68, 0.55 * S],
    [0.035 * S, 0.64 * S],
    [0, 0.645 * S]
  ], lodSeg(14, 10)));

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 1.69 * S],
    [0.025 * S, 1.70 * S],
    [0.028 * S, 1.735 * S],
    [0.024 * S, 1.78 * S],
    [0, 1.785 * S]
  ], lodSeg(10, 8)));

  const tipGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 1.77 * S],
    [0.026 * S, 1.79 * S],
    [0.030 * S, 1.84 * S],
    [0.014 * S, 2.00 * S],
    [0, L.lanceLen]
  ], 4)));

  const pennantGeo = L.hasPennants
    ? makeSubdividedSheet(0.11 * S, 0.34 * S, 0.005 * S, {
      segX: 5, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.14,
      curveZ: -0.042 * S, pleatAmp: 0.012 * S, pleatCount: 2, centered: false
    })
    : null;

  const dzLance = forkCenterZ - L.troughZ;
  const dyLance = L.yokeY - (L.troughFloorY + 0.012 * S);
  const baseLeanX = Math.atan2(dzLance, dyLance);

  for (let i = 0; i < slotXs.length; i++) {
    const lanceGrp = makeGroup(`siege_lance_${i + 1}`);
    const jitterX = (rand() - 0.5) * 0.016;
    const jitterZ = (rand() - 0.5) * 0.018;
    lanceGrp.position.set(slotXs[i], L.troughFloorY + 0.012 * S, L.troughZ);
    lanceGrp.rotation.set(baseLeanX + jitterX, 0, jitterZ);
    animGroup.add(lanceGrp);

    const shaft = markNamedPart(makeMesh(`lance_shaft_${i + 1}`, shaftGeo, i % 2 === 0 ? matWood : matDarkWood));
    lanceGrp.add(shaft);

    const grip = makeMesh(`lance_grip_${i + 1}`, gripGeo, matLeather);
    lanceGrp.add(grip);

    const vamplate = markNamedPart(makeMesh(`lance_vamplate_${i + 1}`, vamplateGeo, i % 2 === 0 ? matSteel : matIron));
    lanceGrp.add(vamplate);

    const collar = makeMesh(`lance_collar_${i + 1}`, collarGeo, matBrass);
    lanceGrp.add(collar);

    const tip = markNamedPart(makeMesh(`lance_warhead_${i + 1}`, tipGeo, matSteel));
    lanceGrp.add(tip);

    if (pennantGeo) {
      const pen = markNamedPart(makeMesh(`lance_pennant_${i + 1}`, pennantGeo, matCloth));
      pen.position.set(0.018 * S, 1.66 * S, -0.012 * S);
      pen.rotation.set(0.10, (rand() - 0.5) * 0.35 + 0.25, -0.14);
      pen.receiveShadow = false;
      lanceGrp.add(pen);
    }
  }
  shaftGeo.dispose(); gripGeo.dispose(); vamplateGeo.dispose(); collarGeo.dispose(); tipGeo.dispose();
  if (pennantGeo) pennantGeo.dispose();

  // 6. Hero Asymmetry — Left (+X) Hanging Brass Camp Lantern & Right (-X) Mounted Buckler
  const hookPts = [
    [L.postX + L.footW * 0.35, L.rackH - 0.01 * S, -0.02 * S],
    [L.postX + 0.14 * S, L.rackH + 0.04 * S, -0.02 * S],
    [L.postX + 0.21 * S, L.rackH + 0.02 * S, -0.02 * S],
    [L.postX + 0.21 * S, L.rackH - 0.03 * S, -0.02 * S]
  ];
  const hookMesh = markNamedPart(makeMesh('rack_lantern_hook', makeTaperedTube(hookPts, [0.014 * S, 0.012 * S, 0.010 * S, 0.009 * S], 12, 8), matIron));
  animGroup.add(hookMesh);

  const lanX = L.postX + 0.21 * S;
  const lanTopY = L.rackH - 0.035 * S;
  const lanGrp = makeGroup('rack_camp_lantern');
  lanGrp.position.set(lanX, lanTopY, -0.02 * S);
  animGroup.add(lanGrp);

  const lanCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.022 * S, -0.018 * S], [0.072 * S, -0.056 * S], [0.078 * S, -0.072 * S], [0, -0.072 * S]
  ], lodSeg(10, 8)));
  lanGrp.add(markNamedPart(makeMesh('lantern_roof_cap', lanCapGeo, matBrass)));
  lanCapGeo.dispose();

  const lanGlassGeo = makeLatheProfile([
    [0, -0.070 * S], [0.054 * S, -0.072 * S], [0.048 * S, -0.205 * S], [0, -0.205 * S]
  ], lodSeg(10, 8));
  lanGrp.add(makeMesh('lantern_glass_body', lanGlassGeo, matGlass, false));
  lanGlassGeo.dispose();

  const lanFlameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const lanFlame = markNamedPart(makeMesh('lantern_flame_core', lanFlameGeo, matGlow, false));
  lanFlame.scale.set(0.85, 1.45, 0.85);
  lanFlame.position.set(0, -0.145 * S, 0);
  lanGrp.add(lanFlame);
  lanFlameGeo.dispose();

  const lanBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.202 * S], [0.068 * S, -0.204 * S], [0.064 * S, -0.232 * S], [0.038 * S, -0.248 * S], [0, -0.252 * S]
  ], lodSeg(10, 8)));
  lanGrp.add(makeMesh('lantern_base_cup', lanBaseGeo, matBrass));
  lanBaseGeo.dispose();

  for (let c = 0; c < 4; c++) {
    const ang = c * Math.PI * 0.5 + Math.PI * 0.25;
    makeStrutBetween(
      `lantern_cage_rib_${c + 1}`,
      [Math.cos(ang) * 0.060 * S, -0.068 * S, Math.sin(ang) * 0.060 * S],
      [Math.cos(ang) * 0.054 * S, -0.208 * S, Math.sin(ang) * 0.054 * S],
      0.005 * S, matIron, { embed: 0.006 * S, radialSeg: 6, parent: lanGrp }
    );
  }

  // Right (-X) Mounted Heraldic Buckler Shield
  const rShield = 0.165 * S;
  const shieldPeg = makeMesh('rack_shield_peg', makeRoundedBox(0.065 * S, 0.028 * S, 0.028 * S, 0.006 * S, 1, 2.6), matIron);
  shieldPeg.position.set(-L.postX - L.footW * 0.58, L.rackH * 0.58, -0.02 * S);
  animGroup.add(shieldPeg);

  const bucklerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [rShield, 0.006 * S], [rShield * 0.98, 0.026 * S], [rShield * 0.55, 0.048 * S], [0, 0.056 * S]
  ], lodSeg(16, 10)));
  const buckler = markNamedPart(makeMesh('rack_side_buckler', bucklerGeo, matIron));
  buckler.rotation.z = Math.PI * 0.5;
  buckler.position.set(-L.postX - L.footW * 0.56, L.rackH * 0.58, -0.02 * S);
  animGroup.add(buckler);
  bucklerGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.048 * S], [0.052 * S, 0.048 * S], [0.044 * S, 0.078 * S], [0, 0.092 * S]
  ], lodSeg(12, 8)));
  const boss = makeMesh('rack_buckler_boss', bossGeo, matBrass);
  boss.rotation.z = Math.PI * 0.5;
  boss.position.set(-L.postX - L.footW * 0.56, L.rackH * 0.58, -0.02 * S);
  animGroup.add(boss);
  bossGeo.dispose();

  rivetGeo.dispose();

  // 7. Standard Sockets & Colliders
  const sockIndices = L.lanceCount >= 3 ? [0, Math.floor(L.lanceCount / 2), L.lanceCount - 1] : [0, L.lanceCount - 1, 0];
  addSocket('slot_1', animGroup, [slotXs[sockIndices[0]], L.yokeY, forkCenterZ], [baseLeanX, 0, 0], {
    accepts: ['weapon_melee', 'prop_small']
  });
  addSocket('slot_2', animGroup, [slotXs[sockIndices[1]], L.yokeY, forkCenterZ], [baseLeanX, 0, 0], {
    accepts: ['weapon_melee', 'prop_small']
  });
  addSocket('slot_3', animGroup, [slotXs[sockIndices[2]], L.yokeY, forkCenterZ], [baseLeanX, 0, 0], {
    accepts: ['weapon_melee', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, L.troughFloorY + 0.02 * S, L.troughZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.012 * S, L.lockBarFwdZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_siege_lance_rack',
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