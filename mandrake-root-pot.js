// Asset: mandrake_root_pot | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Vinyl-chibi alchemy terracotta pot with pullable mandrake root creature, layered leaf crown & optional runic brass cage.
// Rig: hinge_mechanism (prismatic_slide pull + leafy crown sway + glowing spore core_pivot).

export const meta = {
  id: 'mandrake_root_pot',
  name: 'Mandrake Root Pot',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_harvest', 'crafting_resource', 'customizable_colorway'],
  sceneTags: ['alchemy', 'herbology', 'mandrake', 'pot', 'plant', 'fantasy', 'crafting', 'magic'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Pot soil center for harvestable root pickups or magical aura effects',
    top_stack: 'Top of mandrake leafy crown for status icons or glowing spore effects',
    slot_1: 'Front pot rim charm mount for alchemical tags or hanging talismans'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terracotta_herb',
      options: ['terracotta_herb', 'arcane_cobalt', 'swamp_moss']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    potWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.56,
      step: 0.02
    },
    hasRunicCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pullAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      label: 'Terracotta Herbology Pot',
      values: { colorway: 'terracotta_herb', accentColor: '', potWidth: 0.44, hasRunicCage: true, pullAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Buried Swamp Pot',
      values: { colorway: 'swamp_moss', accentColor: '', potWidth: 0.36, hasRunicCage: false, pullAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Arcane Containment Pot',
      values: { colorway: 'arcane_cobalt', accentColor: '', potWidth: 0.56, hasRunicCage: true, pullAmount: 0.85, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Moonlit Bioluminescent Mandrake',
      values: { colorway: 'arcane_cobalt', accentColor: '#00E5FF', potWidth: 0.46, hasRunicCage: true, pullAmount: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Pulled Bare-Pot Mandrake',
      values: { colorway: 'terracotta_herb', accentColor: '#FF9E2C', potWidth: 0.50, hasRunicCage: false, pullAmount: 0.90, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'alchemy_mortar_pestle',
    'glowing_mana_vial',
    'herbology_watering_can',
    'wooden_potion_shelf'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeSmoothBlob, makeImplicitBlob, makeFaceted,
    bakeConvexEdgeHighlight, buildStylizedEye,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terracotta_herb', 'arcane_cobalt', 'swamp_moss'], 'terracotta_herb');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const potWidth = clamp(options.potWidth, 0.36, 0.56, 0.44);
  const hasRunicCage = options.hasRunicCage !== undefined ? Boolean(options.hasRunicCage) : true;
  const pullAmount = clamp(options.pullAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, potWidth, hasRunicCage, pullAmount, nightMode, scale: scaleVal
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
    terracotta_herb: {
      pot: '#C46842', potRim: '#D67B52', soil: '#453224', root: '#CFA374',
      rootDark: '#9A6E43', leaf: '#428F46', leafLight: '#76BF54',
      brass: '#D4A24C', wood: '#8B5A32', iris: '#4B2E1A', glow: '#FF9E2C'
    },
    arcane_cobalt: {
      pot: '#3B4F7A', potRim: '#556EA3', soil: '#2F2B3B', root: '#C9AD8E',
      rootDark: '#8E7358', leaf: '#2F8A7B', leafLight: '#5DC4A8',
      brass: '#E2BA63', wood: '#63493B', iris: '#2E1F4F', glow: '#00E5FF'
    },
    swamp_moss: {
      pot: '#6B6A58', potRim: '#7E8068', soil: '#383022', root: '#BA9B6A',
      rootDark: '#7F653C', leaf: '#3B7A3E', leafLight: '#78B348',
      brass: '#A6884E', wood: '#6E4C2E', iris: '#3A2815', glow: '#8CFF47'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.terracotta_herb;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rSaucer = potWidth * 0.50 * S;
  const saucerH = 0.042 * S;
  const potH = 0.34 * S;
  const rPotBot = potWidth * 0.36 * S;
  const rPotBelly = potWidth * 0.49 * S;
  const rPotRim = potWidth * 0.53 * S;
  const potTopY = saucerH * 0.65 + potH;
  const soilY = potTopY - 0.052 * S;
  const maxPullY = 0.145 * S;
  const rootH = 0.27 * S;
  const rRoot = potWidth * 0.25 * S;
  const rootBaseY = soilY - 0.075 * S;
  const rEye = 0.022 * S;
  const rRivet = 0.011 * S;
  const rSpore = 0.024 * S;

  const L = strictLayout({
    S, rSaucer, saucerH, potH, rPotBot, rPotBelly, rPotRim,
    potTopY, soilY, maxPullY, rootH, rRoot, rootBaseY, rEye, rRivet, rSpore,
    hasRunicCage
  });

  const wPreset = roleProfile.weatheringPreset || 'subtle';
  const matPot = makeMat('mat_pot_clay', 'primary_surface', {
    color: pal.pot, roughness: 0.78, metalness: 0.02, microKind: 'stone', weathering: wPreset
  });
  const matPotTrim = makeMat('mat_pot_rim', 'secondary_trim', {
    color: pal.potRim, roughness: 0.72, metalness: 0.02, microKind: 'stone'
  });
  const matSoil = makeMat('mat_pot_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.92, metalness: 0.0, microKind: 'stone'
  });
  const matRoot = makeMat('mat_mandrake_root', 'organic_skin', {
    color: pal.root, roughness: 0.52, metalness: 0.02, microKind: 'hide_wrinkle',
    aoMode: 'warm'
  });
  const matRootDark = makeMat('mat_mandrake_tendril', 'wood_natural', {
    color: pal.rootDark, roughness: 0.74, metalness: 0.02, microKind: 'bark'
  });
  const matLeaf = makeMat('mat_mandrake_leaf', 'cloth_accent', {
    color: pal.leaf, roughness: 0.46, metalness: 0.04, microKind: 'cloth_fold'
  });
  const matLeafLight = makeMat('mat_mandrake_sprout', 'secondary_trim', {
    color: pal.leafLight, roughness: 0.42, metalness: 0.04, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_runic_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matWood = makeMat('mat_garden_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood'
  });
  const matBlush = makeMat('mat_mandrake_blush', 'organic_skin', {
    color: '#FF8A80', roughness: 0.44, metalness: 0.02
  });
  const matMouth = makeMat('mat_mandrake_mouth', 'secondary_trim', {
    color: '#3B1E18', roughness: 0.84, metalness: 0.0
  });
  const matCore = makeMat('mat_spore_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.18,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terracotta_herb;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pot_clay) matByName.mat_pot_clay.color.set(p.pot);
    if (matByName.mat_pot_rim) matByName.mat_pot_rim.color.set(p.potRim);
    if (matByName.mat_pot_soil) matByName.mat_pot_soil.color.set(p.soil);
    if (matByName.mat_mandrake_root) matByName.mat_mandrake_root.color.set(p.root);
    if (matByName.mat_mandrake_tendril) matByName.mat_mandrake_tendril.color.set(p.rootDark);
    if (matByName.mat_mandrake_leaf) matByName.mat_mandrake_leaf.color.set(p.leaf);
    if (matByName.mat_mandrake_sprout) matByName.mat_mandrake_sprout.color.set(p.leafLight);
    if (matByName.mat_runic_brass) matByName.mat_runic_brass.color.set(p.brass);
    if (matByName.mat_garden_wood) matByName.mat_garden_wood.color.set(p.wood);
    if (matByName.mat_spore_core) {
      matByName.mat_spore_core.color.set(gHex);
      setDayEmissive(matByName.mat_spore_core, gHex, 0.22);
      setNightEmissive(matByName.mat_spore_core, gHex, 1.45);
    }
  });

  const radialSeg = lodSeg(24, 14);

  // 1. Terracotta saucer base (closed watertight lathe)
  const saucerGeo = makeLatheProfile([
    [0, 0],
    [L.rSaucer * 0.86, 0],
    [L.rSaucer * 0.96, L.saucerH * 0.30],
    [L.rSaucer * 1.02, L.saucerH * 0.85],
    [L.rSaucer * 0.96, L.saucerH],
    [L.rSaucer * 0.85, L.saucerH * 0.92],
    [L.rSaucer * 0.78, L.saucerH * 0.55],
    [0, L.saucerH * 0.55]
  ], radialSeg);
  const saucerMesh = markNamedPart(makeMesh('pot_saucer', saucerGeo, matPotTrim));
  animGroup.add(saucerMesh);
  saucerGeo.dispose();

  // 2. Hollow-rimmed alchemy pot body (watertight lathe with true recessed inner cavity)
  const yPot0 = L.saucerH * 0.52;
  const potGeo = makeLatheProfile([
    [0, yPot0],
    [L.rPotBot * 0.92, yPot0],
    [L.rPotBot, yPot0 + L.potH * 0.08],
    [L.rPotBelly * 0.96, yPot0 + L.potH * 0.42],
    [L.rPotBelly, yPot0 + L.potH * 0.68],
    [L.rPotBelly * 0.94, yPot0 + L.potH * 0.80],
    [L.rPotRim, yPot0 + L.potH * 0.84],
    [L.rPotRim * 1.02, yPot0 + L.potH * 0.94],
    [L.rPotRim * 0.97, L.potTopY],
    [L.rPotRim * 0.85, L.potTopY],
    [L.rPotRim * 0.82, L.soilY - 0.015 * S],
    [0, L.soilY - 0.015 * S]
  ], radialSeg);
  const potMesh = markNamedPart(makeMesh('pot_body', potGeo, matPot));
  animGroup.add(potMesh);
  potGeo.dispose();

  // Front botanical label plaque + canvas decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.082 * S, 0.022 * S, 0.009 * S, 2, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('pot_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, yPot0 + L.potH * 0.48, L.rPotBelly - 0.002 * S);
  plaqueMesh.rotation.x = -0.10;
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matLabelDecal = makeCanvasDecal('mat_pot_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF3D9';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8B5A32';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#4A2E19';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MANDRAGORA', w * 0.5, h * 0.42, w - 32);
    ctx2d.fillStyle = '#3B8C5A';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.74, 24, 7, 0, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 128, roughness: 0.62, metalness: 0.05 });

  mountSurfaceDecal('pot_plaque_decal', plaqueMesh, matLabelDecal, [0.132 * S, 0.062 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Soil mound, mossy pebbles & asymmetric rear garden stake
  const soilGeo = makeSmoothBlob(L.rPotRim * 0.80, {
    wSeg: lodSeg(16, 10), hSeg: lodSeg(10, 6), amp: 0.07, freq: 3.4,
    scaleX: 1.0, scaleY: 0.24, scaleZ: 1.0, seed: 11
  });
  const soilMesh = markNamedPart(makeMesh('pot_soil_mound', soilGeo, matSoil));
  soilMesh.position.set(0, L.soilY + 0.006 * S, 0);
  animGroup.add(soilMesh);
  soilGeo.dispose();

  const clodGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.8, seed: 23 });
  const clodCoords = [
    [-0.12, 0.012, 0.08, 1.15],
    [0.11, 0.010, 0.09, 0.95],
    [-0.09, 0.014, -0.10, 1.05],
    [0.10, 0.011, -0.07, 0.88],
    [0.02, 0.009, 0.12, 0.92]
  ];
  for (const [ci, [cx, cy, cz, cs]] of clodCoords.entries()) {
    const clod = makeMesh(`soil_clod_${ci + 1}`, clodGeo, ci % 2 === 0 ? matSoil : matLeaf);
    clod.position.set(cx * S, L.soilY + cy * S, cz * S);
    clod.scale.set(cs, cs * 0.65, cs);
    clod.rotation.y = rand() * Math.PI * 2;
    animGroup.add(clod);
  }
  clodGeo.dispose();

  // Rear-left moss cluster hugging pot wall (back_34 organic detail)
  const mossPatchGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.18, freq: 3.2, scaleX: 1.2, scaleY: 0.72, scaleZ: 0.55, seed: 31 });
  const mossPatch = markNamedPart(makeMesh('pot_rear_moss', mossPatchGeo, matLeaf));
  mossPatch.position.set(-L.rPotBelly * 0.64, yPot0 + L.potH * 0.54, -L.rPotBelly * 0.72);
  mossPatch.rotation.set(0.14, 0.72, -0.12);
  animGroup.add(mossPatch);
  mossPatchGeo.dispose();

  // Rear-right wooden herbology garden stake (asymmetric focal accent)
  const stakeGeo = makeRoundedBox(0.038 * S, 0.165 * S, 0.014 * S, 0.004 * S, 1, 2.6, 1.12);
  const stakeMesh = markNamedPart(makeMesh('pot_garden_stake', stakeGeo, matWood));
  stakeMesh.position.set(L.rPotRim * 0.50, L.soilY + 0.068 * S, -L.rPotRim * 0.42);
  stakeMesh.rotation.set(-0.14, -0.45, -0.16);
  animGroup.add(stakeMesh);
  stakeGeo.dispose();

  // 4. Optional Runic Brass Containment Cage (structure knob adds/removes meshes)
  if (hasRunicCage) {
    const buildRingPts = (radius, yVal, segs = 20) => {
      const pts = [];
      for (let i = 0; i < segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        pts.push([Math.cos(a) * radius, yVal, Math.sin(a) * radius]);
      }
      return pts;
    };

    const upperHoopGeo = makeTaperedTube(buildRingPts(L.rPotBelly * 0.96, yPot0 + L.potH * 0.78), 0.013 * S, 24, 8, {
      closed: true, profile: 'strap', aspect: 1.6, normalHint: [0, 1, 0]
    });
    const upperHoop = markNamedPart(makeMesh('cage_upper_hoop', upperHoopGeo, matBrass));
    animGroup.add(upperHoop);
    upperHoopGeo.dispose();

    const lowerHoopGeo = makeTaperedTube(buildRingPts(L.rPotBot * 1.08, yPot0 + L.potH * 0.16), 0.012 * S, 24, 8, {
      closed: true, profile: 'strap', aspect: 1.5, normalHint: [0, 1, 0]
    });
    const lowerHoop = markNamedPart(makeMesh('cage_lower_hoop', lowerHoopGeo, matBrass));
    animGroup.add(lowerHoop);
    lowerHoopGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const strapAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
    for (const [si, ang] of strapAngles.entries()) {
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const strapPts = [
        [ca * (L.rPotBot * 1.07), yPot0 + L.potH * 0.14, sa * (L.rPotBot * 1.07)],
        [ca * (L.rPotBelly * 0.99), yPot0 + L.potH * 0.44, sa * (L.rPotBelly * 0.99)],
        [ca * (L.rPotBelly * 1.01), yPot0 + L.potH * 0.68, sa * (L.rPotBelly * 1.01)],
        [ca * (L.rPotBelly * 0.97), yPot0 + L.potH * 0.79, sa * (L.rPotBelly * 0.97)]
      ];
      const strapGeo = makeTaperedTube(strapPts, 0.011 * S, 12, 8, { profile: 'strap', aspect: 1.4 });
      animGroup.add(makeMesh(`cage_strap_${si + 1}`, strapGeo, matBrass));
      strapGeo.dispose();

      const rivTop = makeMesh(`cage_rivet_top_${si + 1}`, rivetGeo, matBrass);
      rivTop.position.set(ca * (L.rPotBelly * 0.99), yPot0 + L.potH * 0.78, sa * (L.rPotBelly * 0.99));
      animGroup.add(rivTop);

      const rivBot = makeMesh(`cage_rivet_bot_${si + 1}`, rivetGeo, matBrass);
      rivBot.position.set(ca * (L.rPotBot * 1.11), yPot0 + L.potH * 0.16, sa * (L.rPotBot * 1.11));
      animGroup.add(rivBot);
    }
    rivetGeo.dispose();

    // Twin side carry handles
    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.044 * S, 0.044 * S, 0.008 * S, 1, 2.8));
    const ringGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 16);
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const boss = makeMesh(`cage_handle_boss_${sideTag}`, bossGeo, matBrass);
      boss.position.set(sx * (L.rPotBelly * 0.99), yPot0 + L.potH * 0.70, 0);
      animGroup.add(boss);

      const ring = markNamedPart(makeMesh(`cage_handle_ring_${sideTag}`, ringGeo, matBrass));
      ring.rotation.y = Math.PI * 0.5;
      ring.rotation.x = sx * 0.18;
      ring.position.set(sx * (L.rPotBelly * 1.06), yPot0 + L.potH * 0.65, 0);
      animGroup.add(ring);
    }
    bossGeo.dispose();
    ringGeo.dispose();

    // Front & rear glowing rune clasp medallions
    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.020 * S, 0.010 * S, 1, 2.8));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0)));
    for (const sz of [1, -1]) {
      const tag = sz > 0 ? 'front' : 'rear';
      const bezel = makeMesh(`cage_rune_bezel_${tag}`, bezelGeo, matBrass);
      bezel.position.set(0, yPot0 + L.potH * 0.78, sz * (L.rPotBelly * 0.97));
      bezel.rotation.z = Math.PI * 0.25;
      animGroup.add(bezel);

      const gem = markNamedPart(makeMesh(`cage_rune_gem_${tag}`, gemGeo, matCore, false));
      gem.position.set(0, yPot0 + L.potH * 0.78, sz * (L.rPotBelly * 1.02));
      animGroup.add(gem);
    }
    bezelGeo.dispose();
    gemGeo.dispose();
  }

  // 5. Pullable Mandrake Root Creature (Zeroed Rest Pose prismatic_slide)
  const mandrakePivot = markNamedPart(mountPivotAtLocal('drawer_mandrake_pivot', animGroup, [0, L.rootBaseY, 0], {
    role: 'mandrake_pull',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.maxPullY] },
    defaultOpenRatio: pullAmount
  }));
  const mandrakeOffset = makeOffsetGroup(mandrakePivot, 'mandrake_pull_offset', {
    rot: [0, 0, 0],
    pos: [0, pullAmount * L.maxPullY, 0]
  });

  // Sculpted vinyl-chibi pear-shaped mandrake root torso + head
  const bodyGeo = makeImplicitBlob([
    { pos: [0, L.rootH * 0.42, 0], r: [L.rRoot * 0.98, L.rootH * 0.42, L.rRoot * 0.92] },
    { pos: [0, L.rootH * 0.74, 0.008 * S], r: [L.rRoot * 0.84, L.rootH * 0.30, L.rRoot * 0.80] },
    { pos: [-L.rRoot * 0.36, L.rootH * 0.14, 0], r: [L.rRoot * 0.46, L.rootH * 0.24, L.rRoot * 0.44] },
    { pos: [L.rRoot * 0.36, L.rootH * 0.14, 0], r: [L.rRoot * 0.46, L.rootH * 0.24, L.rRoot * 0.44] },
    { pos: [0, L.rootH * 0.46, L.rRoot * 0.38], r: [L.rRoot * 0.66, L.rootH * 0.28, L.rRoot * 0.56] }
  ], { resolution: lodSeg(20, 14), blend: 0.042 * S, noiseAmp: 0.005 * S, noiseFreq: 8.0, seed: 42 });
  const mandrakeBody = markNamedPart(makeMesh('mandrake_body', bodyGeo, matRoot));
  mandrakeOffset.add(mandrakeBody);
  bodyGeo.dispose();

  // Expressive chibi face (eyes, blush, tiny nose, wailing 'O' mouth)
  const faceY = L.rootH * 0.68;
  const faceZ = L.rRoot * 0.78;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const eye = buildStylizedEye(`mandrake_eye_${tag}`, {
      radius: L.rEye,
      irisColor: pal.iris,
      pupilShape: 'round',
      highlightStyle: 'anime_dual',
      showLash: false,
      showEyelid: true,
      eyelidColor: pal.rootDark
    });
    eye.group.position.set(sx * L.rRoot * 0.38, faceY + 0.012 * S, faceZ);
    eye.group.rotation.y = sx * 0.24;
    mandrakeOffset.add(eye.group);

    const blushGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
    const blush = makeMesh(`mandrake_blush_${tag}`, blushGeo, matBlush, false);
    blush.scale.set(1.25, 0.68, 0.42);
    blush.position.set(sx * L.rRoot * 0.54, faceY - 0.016 * S, faceZ - 0.008 * S);
    blush.rotation.y = sx * 0.36;
    mandrakeOffset.add(blush);
    blushGeo.dispose();
  }

  const noseGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 0.82, scaleZ: 0.9, seed: 5 });
  const noseMesh = makeMesh('mandrake_nose', noseGeo, matRootDark);
  noseMesh.position.set(0, faceY - 0.004 * S, faceZ + 0.016 * S);
  mandrakeOffset.add(noseMesh);
  noseGeo.dispose();

  const mouthCavityGeo = new THREE.SphereGeometry(0.020 * S, 10, 8);
  const mouthCavity = makeMesh('mandrake_mouth_cavity', mouthCavityGeo, matMouth, false);
  mouthCavity.scale.set(0.88, 1.18, 0.55);
  mouthCavity.position.set(0, faceY - 0.036 * S, faceZ + 0.008 * S);
  mandrakeOffset.add(mouthCavity);
  mouthCavityGeo.dispose();

  const mouthRimGeo = new THREE.TorusGeometry(0.021 * S, 0.0055 * S, 8, 14);
  const mouthRim = makeMesh('mandrake_mouth_rim', mouthRimGeo, matRootDark);
  mouthRim.scale.set(0.92, 1.18, 0.85);
  mouthRim.position.set(0, faceY - 0.036 * S, faceZ + 0.014 * S);
  mandrakeOffset.add(mouthRim);
  mouthRimGeo.dispose();

  // Stubby asymmetric flailing root arms (left arm raised higher for hero asymmetry)
  const leftArmGeo = makeTaperedTube([
    [L.rRoot * 0.72, L.rootH * 0.48, 0.008 * S],
    [L.rRoot * 1.18, L.rootH * 0.56, 0.035 * S],
    [L.rRoot * 1.38, L.rootH * 0.72, 0.052 * S]
  ], [0.028 * S, 0.022 * S, 0.012 * S], 10, 8, { capEnds: true });
  const leftArm = markNamedPart(makeMesh('mandrake_arm_l', leftArmGeo, matRoot));
  mandrakeOffset.add(leftArm);
  leftArmGeo.dispose();

  const rightArmGeo = makeTaperedTube([
    [-L.rRoot * 0.72, L.rootH * 0.46, 0.008 * S],
    [-L.rRoot * 1.14, L.rootH * 0.42, 0.036 * S],
    [-L.rRoot * 1.32, L.rootH * 0.34, 0.056 * S]
  ], [0.028 * S, 0.022 * S, 0.012 * S], 10, 8, { capEnds: true });
  const rightArm = markNamedPart(makeMesh('mandrake_arm_r', rightArmGeo, matRoot));
  mandrakeOffset.add(rightArm);
  rightArmGeo.dispose();

  // Forked root legs + trailing fibrous tendrils extending into soil
  const legSpecs = [
    ['l', 1, 0.015],
    ['r', -1, -0.018]
  ];
  for (const [tag, sx, zOff] of legSpecs) {
    const legGeo = makeTaperedTube([
      [sx * L.rRoot * 0.34, L.rootH * 0.16, 0],
      [sx * L.rRoot * 0.46, -0.035 * S, zOff * S],
      [sx * L.rRoot * 0.32, -0.115 * S, zOff * 1.6 * S]
    ], [0.036 * S, 0.022 * S, 0.008 * S], 10, 8, { capEnds: true });
    mandrakeOffset.add(markNamedPart(makeMesh(`mandrake_leg_${tag}`, legGeo, matRoot)));
    legGeo.dispose();
  }

  const tendrilDefs = [
    [[0, L.rootH * 0.10, 0], [0.015, -0.06, 0.025], [-0.01, -0.145, 0.01]],
    [[-0.03, L.rootH * 0.12, -0.02], [-0.055, -0.05, -0.045], [-0.04, -0.135, -0.02]],
    [[0.032, L.rootH * 0.12, -0.018], [0.06, -0.045, -0.035], [0.045, -0.14, -0.01]]
  ];
  for (const [ti, rawPts] of tendrilDefs.entries()) {
    const pts = rawPts.map(([x, y, z]) => [x * S, y * S, z * S]);
    const tGeo = makeTaperedTube(pts, [0.015 * S, 0.009 * S, 0.004 * S], 8, 6, { capEnds: true });
    mandrakeOffset.add(makeMesh(`mandrake_tendril_${ti + 1}`, tGeo, matRootDark));
    tGeo.dispose();
  }

  // 6. Articulated Leafy Crown (Zeroed Rest Pose crown_pivot)
  const crownPivot = markNamedPart(mountPivotAtLocal('crown_pivot', mandrakeOffset, [0, L.rootH * 0.94, 0], {
    role: 'leaf_sway',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-20, 20], z: [-20, 20] },
    idleMotion: { swayAmpDeg: 6, swayHz: 1.1 }
  }));

  // Sculpted stem collar at crown base
  const collarGeo = makeLatheProfile([
    [0, -0.018 * S],
    [0.036 * S, -0.018 * S],
    [0.044 * S, 0.006 * S],
    [0.032 * S, 0.028 * S],
    [0, 0.028 * S]
  ], 12);
  crownPivot.add(makeMesh('mandrake_crown_collar', collarGeo, matLeaf));
  collarGeo.dispose();

  // 4 outer arched mandrake leaves + 3 inner upright sprout leaves
  const outerLeafGeo = makeSubdividedSheet(0.115 * S, 0.22 * S, 0.012 * S, {
    segX: 4, segY: 7, topWidthRatio: 0.18, bottomWidthRatio: 0.34,
    curveZ: 0.058 * S, wrapCurvX: 1.6, centered: false
  });
  const innerLeafGeo = makeSubdividedSheet(0.078 * S, 0.155 * S, 0.010 * S, {
    segX: 4, segY: 6, topWidthRatio: 0.20, bottomWidthRatio: 0.36,
    curveZ: 0.034 * S, wrapCurvX: 1.4, centered: false
  });
  const stemGeo = makeTaperedTube([[0, 0, 0], [0, 0.075 * S, 0.016 * S], [0, 0.15 * S, 0.046 * S]], [0.009 * S, 0.006 * S, 0.003 * S], 8, 6, { capEnds: true });

  for (let i = 0; i < 4; i++) {
    const yaw = (i * Math.PI * 0.5) + 0.36 + (rand() - 0.5) * 0.12;
    const leafHolder = makeOffsetGroup(crownPivot, `outer_leaf_holder_${i + 1}`, {
      rot: [0, yaw, 0],
      pos: [0, 0.008 * S, 0]
    });
    const leafMesh = markNamedPart(makeMesh(`mandrake_leaf_outer_${i + 1}`, outerLeafGeo, matLeaf));
    leafMesh.rotation.x = 0.44 + (i % 2) * 0.08;
    leafHolder.add(leafMesh);

    const midrib = makeMesh(`mandrake_midrib_${i + 1}`, stemGeo, matLeafLight);
    midrib.rotation.x = 0.44 + (i % 2) * 0.08;
    midrib.position.set(0, 0.004 * S, 0.004 * S);
    leafHolder.add(midrib);
  }

  for (let j = 0; j < 3; j++) {
    const yaw = (j * (Math.PI * 2 / 3)) + 0.12;
    const sproutHolder = makeOffsetGroup(crownPivot, `inner_sprout_holder_${j + 1}`, {
      rot: [0, yaw, 0],
      pos: [0, 0.016 * S, 0]
    });
    const sproutMesh = markNamedPart(makeMesh(`mandrake_leaf_inner_${j + 1}`, innerLeafGeo, matLeafLight));
    sproutMesh.rotation.x = 0.22 + (j % 2) * 0.06;
    sproutHolder.add(sproutMesh);
  }
  outerLeafGeo.dispose();
  innerLeafGeo.dispose();
  stemGeo.dispose();

  // 7. Central Glowing Spore Bud (Standard core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', crownPivot, [0, 0.046 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.9 }
  }));

  const sporeBudGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rSpore, 1)));
  const sporeBud = markNamedPart(makeMesh('mandrake_spore_bud', sporeBudGeo, matCore, false));
  sporeBud.scale.set(0.85, 1.30, 0.85);
  corePivot.add(sporeBud);
  sporeBudGeo.dispose();

  const dewGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (let d = 0; d < 3; d++) {
    const a = (d / 3) * Math.PI * 2;
    const dew = makeMesh(`mandrake_spore_dew_${d + 1}`, dewGeo, matCore, false);
    dew.position.set(Math.cos(a) * 0.036 * S, 0.022 * S + (d % 2) * 0.012 * S, Math.sin(a) * 0.036 * S);
    corePivot.add(dew);
  }
  dewGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.soilY + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', crownPivot, [0, 0.16 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, yPot0 + L.potH * 0.86, L.rPotRim + 0.008 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([saucerMesh, potMesh], {
    name: 'col_pot_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(mandrakeBody, {
    name: 'col_mandrake_body',
    type: 'capsule',
    parentNode: mandrakeOffset,
    axis: 'y',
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