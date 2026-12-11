// Asset: meat_drying_rack | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'meat_drying_rack',
  name: 'Campfire Meat Drying Rack',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'camp_prop', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'drying_rack', 'meat', 'jerky', 'smokehouse', 'survival', 'crafting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left hanging hook slot on the upper drying crossbar',
    slot_2: 'Center hanging hook slot on the upper drying crossbar',
    slot_3: 'Right hanging hook slot on the upper drying crossbar',
    top_stack: 'Top ridge anchor for hanging camp charms, herbs, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'smoked_cedar',
      options: ['smoked_cedar', 'hunter_pine', 'savanna_acacia']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.10,
      max: 1.85,
      step: 0.05
    },
    meatCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasEmberBrazier: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Smoked Cedar Camp Rack',
      values: { colorway: 'smoked_cedar', accentColor: '', rackWidth: 1.45, meatCount: 5, hasEmberBrazier: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Rack',
      values: { colorway: 'hunter_pine', accentColor: '', rackWidth: 1.10, meatCount: 3, hasEmberBrazier: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Smokehouse Rack',
      values: { colorway: 'smoked_cedar', accentColor: '', rackWidth: 1.85, meatCount: 7, hasEmberBrazier: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Nighttime Smoking Embers',
      values: { colorway: 'savanna_acacia', accentColor: '#FF9E2C', rackWidth: 1.50, meatCount: 5, hasEmberBrazier: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open-Air Jerky Frame',
      values: { colorway: 'hunter_pine', accentColor: '#FF5E3A', rackWidth: 1.65, meatCount: 4, hasEmberBrazier: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'campfire_cooking_pot',
    'wooden_butcher_block',
    'canvas_camp_tent',
    'hanging_brass_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['smoked_cedar', 'hunter_pine', 'savanna_acacia'], 'smoked_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 1.10, 1.85, 1.45);
  const meatCount = clampInt(options.meatCount, 3, 7, 5);
  const hasEmberBrazier = options.hasEmberBrazier !== undefined ? Boolean(options.hasEmberBrazier) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, meatCount, hasEmberBrazier, nightMode, scale: scaleVal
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
    smoked_cedar:   { wood: '#8E5A36', woodDark: '#593720', rope: '#C8A977', stone: '#737B84', meat: '#A8382B', meatDark: '#7A261E', fat: '#F5E4C8', herb: '#4F7A44', ember: '#FF8C24' },
    hunter_pine:    { wood: '#7B5B3A', woodDark: '#4B3622', rope: '#BFA47A', stone: '#68717A', meat: '#B54233', meatDark: '#822C22', fat: '#F4E6CE', herb: '#3E6B42', ember: '#FF9E2C' },
    savanna_acacia: { wood: '#A36D3E', woodDark: '#694324', rope: '#D4B684', stone: '#847B72', meat: '#9E3328', meatDark: '#6E221B', fat: '#F7EBD5', herb: '#5C8047', ember: '#FF7A1A' }
  };
  const pal = PALETTES[colorway] || PALETTES.smoked_cedar;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rackW = rackWidth * S;
  const frameX = rackW * 0.5;
  const footSpreadZ = 0.44 * S;
  const upperBarY = 1.44 * S;
  const tipTopY = 1.66 * S;
  const spreaderY = 0.42 * S;
  const rPole = 0.044 * S;
  const rCrossbar = 0.036 * S;
  const barHalfSpan = frameX + 0.22 * S;
  const hearthRx = Math.min(frameX - 0.16 * S, 0.42 * S);
  const hearthRz = 0.26 * S;

  const L = strictLayout({
    S, rackW, frameX, footSpreadZ, upperBarY, tipTopY, spreaderY,
    rPole, rCrossbar, barHalfSpan, hearthRx, hearthRz,
    meatCount, hasEmberBrazier
  });

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_rack_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.82, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matRope = makeMat('mat_rack_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
  });
  const matStone = makeMat('mat_rack_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: '#3A414A', roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matMeat = makeMat('mat_smoked_meat', 'organic_skin', {
    color: pal.meat, roughness: 0.38, metalness: 0.04, microKind: 'leather'
  });
  const matMeatDark = makeMat('mat_smoked_jerky', 'organic_skin', {
    color: pal.meatDark, roughness: 0.44, metalness: 0.03, microKind: 'leather'
  });
  const matFat = makeMat('mat_meat_fat_bone', 'primary_surface', {
    color: pal.fat, roughness: 0.48, metalness: 0.02
  });
  const matHerb = makeMat('mat_dried_herb', 'cloth_accent', {
    color: pal.herb, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFECC8', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.38, depthWrite: false
  });
  const matEmber = makeMat('mat_ember_glow', 'emissive_core', {
    color: emberHex, roughness: 0.42, metalness: 0.04,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.24,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.smoked_cedar;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
    if (matByName.mat_rack_rope) matByName.mat_rack_rope.color.set(p.rope);
    if (matByName.mat_rack_stone) matByName.mat_rack_stone.color.set(p.stone);
    if (matByName.mat_smoked_meat) matByName.mat_smoked_meat.color.set(p.meat);
    if (matByName.mat_smoked_jerky) matByName.mat_smoked_jerky.color.set(p.meatDark);
    if (matByName.mat_meat_fat_bone) matByName.mat_meat_fat_bone.color.set(p.fat);
    if (matByName.mat_dried_herb) matByName.mat_dried_herb.color.set(p.herb);
    if (matByName.mat_ember_glow) {
      matByName.mat_ember_glow.color.set(eHex);
      setDayEmissive(matByName.mat_ember_glow, eHex, 0.24);
      setNightEmissive(matByName.mat_ember_glow, eHex, 1.65);
    }
  });

  // 1. Primary Timber A-Frame Legs, Spreaders, Wind Braces & Foot Wedge Stones
  const legZAtY = (sz, yVal) => sz * L.footSpreadZ * (1 - yVal / L.upperBarY);
  const wedgeGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.068 * S, {
    wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: 1.15, scaleY: 0.62, scaleZ: 1.05, seed: 11
  })));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const fbTag = sz > 0 ? 'f' : 'b';
      const xShift = sx * (sz > 0 ? 0.022 * S : -0.022 * S);
      const xFoot = sx * (L.frameX + 0.03 * S) + xShift;
      const xCross = sx * L.frameX + xShift;
      const zCross = 0;
      const zTip = -sz * 0.095 * S;
      const xTip = xCross - sx * 0.012 * S;
      const zMid = sz * L.footSpreadZ * 0.52;
      const xMid = (xFoot + xCross) * 0.5 + (rand() - 0.5) * 0.008 * S;

      const poleGeo = makeTaperedTube(
        [[xFoot, 0, sz * L.footSpreadZ], [xMid, L.upperBarY * 0.48, zMid], [xCross, L.upperBarY, zCross], [xTip, L.tipTopY, zTip]],
        [L.rPole * 1.12, L.rPole * 1.02, L.rPole * 0.94, L.rPole * 0.82],
        10, 8, { capEnds: true }
      );
      const poleMesh = markNamedPart(makeMesh(`rack_leg_${sideTag}_${fbTag}`, poleGeo, matWood));
      animGroup.add(poleMesh);
      poleGeo.dispose();

      const wedge = makeMesh(`rack_foot_stone_${sideTag}_${fbTag}`, wedgeGeo, matStone);
      wedge.position.set(xFoot + sx * 0.05 * S, 0.032 * S, sz * (L.footSpreadZ + 0.035 * S));
      wedge.rotation.set(0, rand() * Math.PI, 0);
      animGroup.add(wedge);
    }

    // Horizontal A-frame side spreader rung
    const zSpreader = legZAtY(1, L.spreaderY);
    makeStrutBetween(
      `rack_spreader_${sideTag}`,
      [sx * L.frameX, L.spreaderY, zSpreader],
      [sx * L.frameX, L.spreaderY, -zSpreader],
      [L.rPole * 0.72, L.rPole * 0.72],
      matWoodDark,
      { embed: 0.028 * S, radialSeg: 8, parent: animGroup }
    );

    // Diagonal stability brace from front/back leg to upper crossbar
    const braceY = L.upperBarY - 0.34 * S;
    makeStrutBetween(
      `rack_brace_${sideTag}`,
      [sx * L.frameX, braceY, legZAtY(-1, braceY)],
      [sx * (L.frameX - 0.30 * S), L.upperBarY + L.rCrossbar * 0.8, 0],
      [L.rPole * 0.58, L.rPole * 0.54],
      matWoodDark,
      { embed: 0.025 * S, radialSeg: 7, parent: animGroup }
    );

    // Hemp rope lashing coils at apex intersection
    for (let ci = 0; ci < 3; ci++) {
      const lashGeo = new THREE.TorusGeometry(L.rPole * 1.48, 0.014 * S, 7, 14);
      const lash = makeMesh(`rack_lashing_${sideTag}_${ci + 1}`, lashGeo, matRope);
      lash.position.set(sx * L.frameX, L.upperBarY + (ci - 1) * 0.022 * S, 0);
      lash.rotation.set(Math.PI * 0.5 + (ci - 1) * 0.24, 0.25 * sx, (ci - 1) * 0.18);
      animGroup.add(lash);
      lashGeo.dispose();
    }
  }
  wedgeGeo.dispose();

  // Main upper horizontal drying crossbar seated in the A-frame crotch
  const barY = L.upperBarY + L.rCrossbar * 0.82;
  const crossbarGeo = makeTaperedTube(
    [[-L.barHalfSpan, barY, 0], [-L.frameX * 0.4, barY + 0.008 * S, 0], [L.frameX * 0.4, barY + 0.006 * S, 0], [L.barHalfSpan, barY, 0]],
    [L.rCrossbar * 0.90, L.rCrossbar * 1.04, L.rCrossbar * 1.04, L.rCrossbar * 0.90],
    12, 8, { capEnds: true }
  );
  const crossbarMesh = markNamedPart(makeMesh('rack_upper_crossbar', crossbarGeo, matWood));
  animGroup.add(crossbarMesh);
  crossbarGeo.dispose();

  // Secondary rear drying rail for extra rigidity and rear-3/4 silhouette richness
  const rearRailY = L.spreaderY + 0.18 * S;
  const rearRailZ = -legZAtY(1, rearRailY);
  const rearRailGeo = makeTaperedTube(
    [[-L.frameX - 0.08 * S, rearRailY, rearRailZ], [0, rearRailY + 0.004 * S, rearRailZ], [L.frameX + 0.08 * S, rearRailY, rearRailZ]],
    [L.rCrossbar * 0.72, L.rCrossbar * 0.78, L.rCrossbar * 0.72],
    8, 8, { capEnds: true }
  );
  const rearRailMesh = markNamedPart(makeMesh('rack_rear_rail', rearRailGeo, matWoodDark));
  animGroup.add(rearRailMesh);
  rearRailGeo.dispose();

  // 2. Hanging Smoked Meats, Bone-In Hams, Rib Slabs & Jerky Strips
  const innerSpan = L.rackW - 0.34 * S;
  const meatStep = L.meatCount > 1 ? innerSpan / (L.meatCount - 1) : 0;

  const hamGeo = makeLatheProfile(
    [
      [0, -0.22 * S], [0.048 * S, -0.21 * S], [0.095 * S, -0.15 * S],
      [0.112 * S, -0.05 * S], [0.104 * S, 0.07 * S], [0.072 * S, 0.16 * S],
      [0.036 * S, 0.21 * S], [0, 0.22 * S]
    ],
    12, [1.0, 1.0, 0.78]
  );
  const hamFatGeo = makeLatheProfile(
    [[0, -0.225 * S], [0.046 * S, -0.218 * S], [0.078 * S, -0.175 * S], [0, -0.165 * S]],
    10, [1.02, 1.0, 0.80]
  );
  const slabGeo = makeRoundedBox(0.16 * S, 0.32 * S, 0.064 * S, 0.018 * S, 2, 2.35, 0.92);
  const slabFatGeo = makeRoundedBox(0.166 * S, 0.052 * S, 0.068 * S, 0.012 * S, 1, 2.4);
  const jerkyGeo = makeBeveledExtrude(
    [
      [-0.045 * S, 0.18 * S], [0.045 * S, 0.18 * S], [0.055 * S, 0.06 * S],
      [0.038 * S, -0.06 * S], [0.052 * S, -0.18 * S], [0, -0.21 * S],
      [-0.048 * S, -0.17 * S], [-0.036 * S, -0.04 * S], [-0.052 * S, 0.07 * S]
    ],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  );

  for (let i = 0; i < L.meatCount; i++) {
    const mx = L.meatCount > 1 ? -innerSpan * 0.5 + i * meatStep : 0;
    const cordLen = (0.14 + (i % 3) * 0.045) * S;
    const hookTopY = barY + L.rCrossbar * 0.95;
    const meatTopY = barY - L.rCrossbar * 0.7 - cordLen;
    const yawTilt = (rand() - 0.5) * 0.32;
    const rollTilt = (rand() - 0.5) * 0.08;

    // Iron S-hook & hanging twine loop wrapped over crossbar
    const hookGeo = makeTaperedTube(
      [
        [mx, barY - 0.01 * S, -L.rCrossbar * 1.15],
        [mx, hookTopY + 0.016 * S, 0],
        [mx, barY - 0.01 * S, L.rCrossbar * 1.15],
        [mx, barY - L.rCrossbar * 1.5, 0.01 * S],
        [mx, meatTopY + 0.015 * S, 0]
      ],
      [0.007 * S, 0.008 * S, 0.008 * S, 0.007 * S, 0.007 * S],
      10, 6, { capEnds: true }
    );
    const hookMesh = makeMesh(`rack_hook_${i + 1}`, hookGeo, matIron);
    animGroup.add(hookMesh);
    hookGeo.dispose();

    const kind = i % 3;
    if (kind === 0) {
      // Smoked bone-in ham
      const hamY = meatTopY - 0.21 * S;
      const ham = markNamedPart(makeMesh(`meat_ham_${i + 1}`, hamGeo, matMeat));
      ham.position.set(mx, hamY, 0);
      ham.rotation.set(0, yawTilt, rollTilt);
      animGroup.add(ham);

      const fatCap = makeMesh(`meat_ham_fat_${i + 1}`, hamFatGeo, matFat);
      fatCap.position.set(mx, hamY, 0);
      fatCap.rotation.set(0, yawTilt, rollTilt);
      animGroup.add(fatCap);

      const boneGeo = makeTaperedTube(
        [[mx, hamY + 0.16 * S, 0], [mx, hamY + 0.26 * S, 0]],
        [0.020 * S, 0.015 * S], 5, 6, { capEnds: true }
      );
      const bone = makeMesh(`meat_ham_bone_${i + 1}`, boneGeo, matFat);
      animGroup.add(bone);
      boneGeo.dispose();

      // Butcher twine bands around ham
      for (const ty of [-0.07 * S, 0.06 * S]) {
        const twineGeo = new THREE.TorusGeometry(0.104 * S, 0.007 * S, 6, 14);
        const twine = makeMesh(`meat_ham_twine_${i + 1}_${ty > 0 ? 'u' : 'l'}`, twineGeo, matRope);
        twine.position.set(mx, hamY + ty, 0);
        twine.rotation.set(Math.PI * 0.5, 0, rollTilt);
        twine.scale.set(1.0, 0.80, 1.0);
        animGroup.add(twine);
        twineGeo.dispose();
      }
    } else if (kind === 1) {
      // Smoked rib slab / pork belly
      const slabY = meatTopY - 0.15 * S;
      const slab = markNamedPart(makeMesh(`meat_rib_slab_${i + 1}`, slabGeo, matMeat));
      slab.position.set(mx, slabY, 0);
      slab.rotation.set(0, yawTilt, rollTilt);
      animGroup.add(slab);

      const fatBand = makeMesh(`meat_rib_fat_${i + 1}`, slabFatGeo, matFat);
      fatBand.position.set(mx, slabY + 0.04 * S, 0);
      fatBand.rotation.set(0, yawTilt, rollTilt);
      animGroup.add(fatBand);

      for (const bx of [-0.045 * S, 0, 0.045 * S]) {
        const ribGeo = makeRoundedBox(0.018 * S, 0.042 * S, 0.022 * S, 0.006 * S, 1, 2.5);
        const ribTip = makeMesh(`meat_rib_bone_${i + 1}_${bx < 0 ? 'l' : bx > 0 ? 'r' : 'c'}`, ribGeo, matFat);
        ribTip.position.set(mx + bx, slabY - 0.165 * S, 0);
        ribTip.rotation.set(0, yawTilt, rollTilt);
        animGroup.add(ribTip);
        ribGeo.dispose();
      }
    } else {
      // Cured jerky strip + twin sausage links
      const jerkyY = meatTopY - 0.17 * S;
      const jerky = markNamedPart(makeMesh(`meat_jerky_${i + 1}`, jerkyGeo, matMeatDark));
      jerky.position.set(mx, jerkyY, 0);
      jerky.rotation.set(0, yawTilt, rollTilt);
      animGroup.add(jerky);

      const linkGeo = makeTaperedTube(
        [
          [mx - 0.032 * S, meatTopY - 0.02 * S, 0.024 * S],
          [mx - 0.044 * S, meatTopY - 0.11 * S, 0.036 * S],
          [mx - 0.026 * S, meatTopY - 0.21 * S, 0.022 * S]
        ],
        [0.012 * S, 0.024 * S, 0.010 * S], 8, 7, { capEnds: true }
      );
      const link = makeMesh(`meat_sausage_${i + 1}`, linkGeo, matMeat);
      animGroup.add(link);
      linkGeo.dispose();
    }
  }
  hamGeo.dispose(); hamFatGeo.dispose(); slabGeo.dispose(); slabFatGeo.dispose(); jerkyGeo.dispose();

  // 3. Asymmetric Crossbar Overhang Details: Hanging Brass Lantern (-X) & Dried Herb Bundle (+X)
  const lanternX = -L.frameX - 0.15 * S;
  const lanternTopY = barY - L.rCrossbar * 0.6;
  makeStrutBetween(
    'lantern_chain',
    [lanternX, barY + L.rCrossbar * 0.7, 0],
    [lanternX, lanternTopY - 0.10 * S, 0],
    [0.007 * S, 0.007 * S],
    matIron,
    { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
  );
  const lanternCapGeo = makeLatheProfile(
    [[0, 0], [0.068 * S, 0.006 * S], [0.052 * S, 0.032 * S], [0.024 * S, 0.056 * S], [0, 0.062 * S]],
    10
  );
  const lanternCap = markNamedPart(makeMesh('camp_lantern_cap', lanternCapGeo, matBrass));
  lanternCap.position.set(lanternX, lanternTopY - 0.14 * S, 0);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternGlassGeo = makeLatheProfile(
    [[0, -0.065 * S], [0.044 * S, -0.060 * S], [0.054 * S, 0], [0.044 * S, 0.060 * S], [0, 0.065 * S]],
    10
  );
  const lanternGlass = makeMesh('camp_lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(lanternX, lanternTopY - 0.20 * S, 0);
  animGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const lanternBaseGeo = makeLatheProfile(
    [[0, 0], [0.054 * S, 0.008 * S], [0.062 * S, 0.028 * S], [0.048 * S, 0.042 * S], [0, 0.044 * S]],
    10
  );
  const lanternBase = makeMesh('camp_lantern_base', lanternBaseGeo, matBrass);
  lanternBase.position.set(lanternX, lanternTopY - 0.29 * S, 0);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const flameGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.5, scaleX: 0.85, scaleY: 1.55, scaleZ: 0.85, seed: 3 });
  const lanternFlame = makeMesh('camp_lantern_flame', flameGeo, matEmber, false);
  lanternFlame.position.set(lanternX, lanternTopY - 0.205 * S, 0);
  animGroup.add(lanternFlame);
  flameGeo.dispose();

  // Dried herb bundle hanging on right overhang (+X)
  const herbX = L.frameX + 0.14 * S;
  makeStrutBetween(
    'herb_bundle_cord',
    [herbX, barY + L.rCrossbar * 0.7, 0],
    [herbX, barY - 0.12 * S, 0],
    [0.006 * S, 0.006 * S],
    matRope,
    { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
  );
  const herbGeo = makeLatheProfile(
    [[0, -0.18 * S], [0.055 * S, -0.15 * S], [0.048 * S, -0.05 * S], [0.024 * S, 0.04 * S], [0.032 * S, 0.09 * S], [0, 0.10 * S]],
    10
  );
  const herbBundle = markNamedPart(makeMesh('dried_herb_bundle', herbGeo, matHerb));
  herbBundle.position.set(herbX, barY - 0.20 * S, 0);
  animGroup.add(herbBundle);
  herbGeo.dispose();

  // Wooden Smokehouse Plaque mounted on front-right A-frame leg with Canvas Decal
  const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.11 * S, 0.022 * S, 0.008 * S, 1, 2.8));
  const signBoard = markNamedPart(makeMesh('camp_smoke_sign', signBoardGeo, matWoodDark));
  const signY = L.spreaderY + 0.34 * S;
  const signZ = legZAtY(1, signY) + 0.046 * S;
  signBoard.position.set(L.frameX - 0.02 * S, signY, signZ);
  signBoard.rotation.set(-0.24, -0.14, 0.04);
  animGroup.add(signBoard);
  signBoardGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_smoke_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A2E1A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF2D6';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SMOKED', w * 0.5, h * 0.52, w - 48);
  }, { width: 256, height: 128, roughness: 0.65, metalness: 0.04 });
  mountSurfaceDecal('camp_smoke_sign_text', signBoard, matSignDecal, [0.21 * S, 0.088 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Optional Stone-Ringed Smoking Ember Brazier & Salt Spice Box
  if (L.hasEmberBrazier) {
    const ashGeo = makeSmoothBlob(L.hearthRx * 0.88, {
      wSeg: 12, hSeg: 8, amp: 0.08, freq: 3.0, scaleX: 1.0, scaleY: 0.18, scaleZ: L.hearthRz / L.hearthRx, seed: 19
    });
    const ashBed = markNamedPart(makeMesh('smoking_ash_bed', ashGeo, matWoodDark));
    ashBed.position.set(0, 0.036 * S, 0);
    animGroup.add(ashBed);
    ashGeo.dispose();

    const stoneCount = 10;
    const hearthStoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.082 * S, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.8, scaleX: 1.18, scaleY: 0.72, scaleZ: 0.96, seed: 23
    })));
    for (let si = 0; si < stoneCount; si++) {
      const ang = (si / stoneCount) * Math.PI * 2;
      const sxPos = Math.cos(ang) * L.hearthRx;
      const szPos = Math.sin(ang) * L.hearthRz;
      const st = makeMesh(`hearth_stone_${si + 1}`, hearthStoneGeo, matStone);
      st.position.set(sxPos, 0.048 * S, szPos);
      st.rotation.set((rand() - 0.5) * 0.12, -ang + (rand() - 0.5) * 0.3, (rand() - 0.5) * 0.10);
      animGroup.add(st);
    }
    hearthStoneGeo.dispose();

    // 3 Crossed charred smoking logs
    const logConfigs = [
      [[-0.24 * S, 0.055 * S, -0.08 * S], [0.24 * S, 0.075 * S, 0.09 * S]],
      [[-0.20 * S, 0.072 * S, 0.10 * S], [0.22 * S, 0.055 * S, -0.09 * S]],
      [[-0.14 * S, 0.092 * S, -0.02 * S], [0.16 * S, 0.098 * S, 0.03 * S]]
    ];
    for (let li = 0; li < logConfigs.length; li++) {
      makeStrutBetween(
        `smoking_log_${li + 1}`,
        logConfigs[li][0],
        logConfigs[li][1],
        [0.034 * S, 0.030 * S],
        matWoodDark,
        { embed: 0.01 * S, radialSeg: 7, parent: animGroup }
      );
    }

    // Glowing charcoal ember chunks
    const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0));
    const emberPts = [[-0.09, 0.068, 0.04], [0.08, 0.072, -0.03], [0.0, 0.088, 0.01], [-0.04, 0.064, -0.06], [0.11, 0.062, 0.05]];
    for (let ei = 0; ei < emberPts.length; ei++) {
      const em = makeMesh(`smoking_ember_${ei + 1}`, emberGeo, matEmber, false);
      em.position.set(emberPts[ei][0] * S, emberPts[ei][1] * S, emberPts[ei][2] * S);
      em.rotation.set(0.5 * ei, 0.9 * ei, 0.3 * ei);
      animGroup.add(em);
    }
    emberGeo.dispose();

    // Grounded Wooden Salt & Cure Box beside right A-frame (spaced clear of hearth stones & legs)
    const boxW = 0.26 * S;
    const boxH = 0.14 * S;
    const boxD = 0.20 * S;
    const boxX = L.frameX + 0.26 * S;
    const boxZ = 0.10 * S;
    const saltBoxGeo = makeRecessedPanel(boxW, boxH, boxD, 0.026 * S, boxH * 0.65, 0.008 * S, { upAxis: '+y' });
    const saltBox = markNamedPart(makeMesh('salt_cure_box', saltBoxGeo, matWood));
    saltBox.position.set(boxX, boxH * 0.5, boxZ);
    saltBox.rotation.y = -0.22;
    animGroup.add(saltBox);
    saltBoxGeo.dispose();

    const saltGeo = makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 6, amp: 0.08, freq: 3.0, scaleX: 1.05, scaleY: 0.42, scaleZ: 0.78, seed: 31 });
    const saltMound = makeMesh('rock_salt_mound', saltGeo, matFat);
    saltMound.position.set(boxX, boxH * 0.78, boxZ);
    saltMound.rotation.y = -0.22;
    animGroup.add(saltMound);
    saltGeo.dispose();
  }

  // 5. Sockets & Analytical Colliders
  const slotSpan = Math.max(0.28 * S, innerSpan * 0.38);
  addSocket('slot_1', animGroup, [-slotSpan, barY - L.rCrossbar, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
  addSocket('slot_2', animGroup, [0, barY - L.rCrossbar, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
  addSocket('slot_3', animGroup, [slotSpan, barY - L.rCrossbar, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
  addSocket('top_stack', animGroup, [0, barY + L.rCrossbar * 1.1, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

  addAutoCollider(animGroup, {
    name: 'col_drying_rack_body',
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