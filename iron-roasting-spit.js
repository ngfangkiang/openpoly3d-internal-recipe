// Asset: iron_roasting_spit | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'iron_roasting_spit',
  name: 'Iron Roasting Spit',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  shading: 'hybrid',
  pivot: 'bottom-center',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'cooking_station', 'light_source', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'fire', 'cooking', 'spit', 'prop'],
  region: [],
  cameraPreset: { fov: 38, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
  socketDescriptions: {
    roasting_target: 'Socket mounted on the spit rod spit center for placing meat, fowl, or vegetables',
    coal_glow_vfx: 'Socket at the base center of the coal pit for fire, smoke, and heat wave particle effects'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'rust_cast', 'gilded_royal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spitHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.65,
      min: 0.45,
      max: 0.85,
      step: 0.05
    },
    spitLength: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.85,
      max: 1.45,
      step: 0.05
    },
    hasCoalPit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRoastingMeat: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    crankRotation: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 360.0,
      step: 10.0
    },
    isGlowing: {
      type: 'boolean',
      group: 'state',
      default: true
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Forged Camping Spit',
      values: { colorway: 'forged_iron', accentColor: '', spitHeight: 0.65, spitLength: 1.15, hasCoalPit: true, hasRoastingMeat: true, crankRotation: 0, isGlowing: true, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Minimalist Spit',
      values: { colorway: 'rust_cast', accentColor: '', spitHeight: 0.45, spitLength: 0.85, hasCoalPit: false, hasRoastingMeat: true, crankRotation: 45, isGlowing: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Feast Spit',
      values: { colorway: 'gilded_royal', accentColor: '#FFF6E5', spitHeight: 0.85, spitLength: 1.45, hasCoalPit: true, hasRoastingMeat: true, crankRotation: 180, isGlowing: true, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glowing Inferno Spit',
      values: { colorway: 'forged_iron', accentColor: '#FF9E2C', spitHeight: 0.70, spitLength: 1.20, hasCoalPit: true, hasRoastingMeat: true, crankRotation: 270, isGlowing: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Iron spit',
      values: { colorway: 'rust_cast', accentColor: '#C93B4B', spitHeight: 0.80, spitLength: 1.05, hasCoalPit: true, hasRoastingMeat: false, crankRotation: 90, isGlowing: true, scale: 1.0 }
    }
  },
  relatedAssets: [
    'camping_wooden_log',
    'outdoor_cooking_pot',
    'campfire_rustic_stones',
    'forged_iron_cleaver'
  ]
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset, makeStrutBetween
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'rust_cast', 'gilded_royal'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spitHeight = clamp(options.spitHeight, 0.45, 0.85, 0.65);
  const spitLength = clamp(options.spitLength, 0.85, 1.45, 1.15);
  const hasCoalPit = options.hasCoalPit !== undefined ? Boolean(options.hasCoalPit) : true;
  const hasRoastingMeat = options.hasRoastingMeat !== undefined ? Boolean(options.hasRoastingMeat) : true;
  const crankRotation = clamp(options.crankRotation, 0.0, 360.0, 0.0);
  const isGlowing = Boolean(options.isGlowing);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, spitHeight, spitLength, hasCoalPit, hasRoastingMeat, crankRotation, isGlowing, scale: scaleVal
  });

  // 60-30-10 Color Ratio Master Palette
  const PALETTES = {
    forged_iron:  { iron: '#2A2E33', trim: '#434A54', ember: '#FF5722', ash: '#525964', meat: '#8B2635' },
    rust_cast:    { iron: '#5A3D28', trim: '#704F38', ember: '#FF3D00', ash: '#423A34', meat: '#7A2C1B' },
    gilded_royal: { iron: '#363C42', trim: '#D4A24C', ember: '#FFA726', ash: '#606C78', meat: '#A63A50' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const glowHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const hSpit = spitHeight * S;
  const lSpit = spitLength * S;
  const wPit = 0.52 * S;
  const lPit = (spitLength * 0.74) * S;
  const dPit = 0.16 * S;

  const L = strictLayout({ S, hSpit, lSpit, wPit, lPit, dPit });

  // Material Slots
  const matIron = makeMat('mat_spit_iron', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.55, hdrMetalness: 0.88 });
  const matTrim = makeMat('mat_spit_trim', 'metal_hardware', { color: pal.trim, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92 });
  const matAsh = makeMat('mat_spit_ash', 'stone_mineral', { color: pal.ash, roughness: 0.90, metalness: 0.04 });
  const matMeat = makeMat('mat_spit_meat', 'organic_skin', { color: pal.meat, roughness: 0.68, metalness: 0.05 });
  const matEmber = makeMat('mat_spit_ember', 'emissive_core', {
    color: glowHex, roughness: 0.35, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: isGlowing ? 1.65 : 0.05,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const gHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_spit_iron) matByName.mat_spit_iron.color.set(p.iron);
    if (matByName.mat_spit_trim) matByName.mat_spit_trim.color.set(p.trim);
    if (matByName.mat_spit_ash) matByName.mat_spit_ash.color.set(p.ash);
    if (matByName.mat_spit_meat) matByName.mat_spit_meat.color.set(p.meat);
    if (matByName.mat_spit_ember) {
      matByName.mat_spit_ember.color.set(gHex);
      setDayEmissive(matByName.mat_spit_ember, gHex, 0.15);
      setNightEmissive(matByName.mat_spit_ember, gHex, 1.85);
    }
  });

  // 1. Structure: Optional Coal/Fire Pit
  let pitMesh = null;
  if (hasCoalPit) {
    const pitGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.wPit, L.dPit, L.lPit, 0.045 * S, L.dPit * 0.72, 0.012 * S, { upAxis: '+y' }));
    pitMesh = markNamedPart(makeMesh('spit_coal_pit', pitGeo, matIron));
    pitMesh.position.set(0, L.dPit * 0.5, 0);
    animGroup.add(pitMesh);
    pitGeo.dispose();

    // Coal ashes interior
    const ashGeo = makeSmoothBlob(L.wPit * 0.36, {
      wSeg: 10, hSeg: 8, amp: 0.03 * S, freq: 4.0, scaleX: 1.0, scaleY: 0.32, scaleZ: 1.85, seed: 15
    });
    const ashMesh = makeMesh('spit_pit_ashes', ashGeo, matAsh);
    ashMesh.position.set(0, L.dPit * 0.42, 0);
    animGroup.add(ashMesh);
    ashGeo.dispose();

    // Glowing Ember Coals (Interactive hot-spot)
    const emberGeo = makeSmoothBlob(L.wPit * 0.28, {
      wSeg: 8, hSeg: 6, amp: 0.02 * S, freq: 3.5, scaleX: 0.85, scaleY: 0.45, scaleZ: 1.55, seed: 42
    });
    const emberMesh = makeMesh('spit_pit_embers', emberGeo, matEmber);
    emberMesh.position.set(0, L.dPit * 0.46, 0);
    animGroup.add(emberMesh);
    emberGeo.dispose();

    // Firewood logs inside pit
    const woodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.045 * S, L.wPit * 0.85, 0.01 * S, 1, 3.0));
    for (let i = 0; i < 3; i++) {
      const log = makeMesh(`spit_firewood_${i}`, woodGeo, matAsh);
      log.position.set((i - 1) * 0.08 * S, L.dPit * 0.52, ((i % 2 === 0) ? 0.04 : -0.04) * S);
      log.rotation.set(0.12 * (i - 1), 0.72 * (i - 1), 0.22 * (i - 1));
      animGroup.add(log);
    }
    woodGeo.dispose();
  }

  // 2. Hardware: Forged Iron Tripod Side Supports (Cantilevered bottom-only)
  const standThick = 0.032 * S;
  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(standThick, L.hSpit, standThick, 0.008 * S, 1, 3.0));

  for (const sx of [-1, 1]) {
    const standZ = sx * (L.lSpit * 0.46);

    // Vertical Central Post
    const post = makeMesh(`spit_vertical_post_${sx > 0 ? 'l' : 'r'}`, legGeo, matIron);
    post.position.set(0, L.hSpit * 0.5, standZ);
    animGroup.add(post);

    // Angled Side Braces / Legs (Tripod support architecture)
    for (const sz of [-1, 1]) {
      const brace = makeMesh(`spit_brace_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, legGeo, matIron);
      brace.rotation.x = sz * 0.28;
      brace.position.set(0, L.hSpit * 0.46, standZ + sz * (L.hSpit * 0.12));
      animGroup.add(brace);
    }

    // Top loop mount ring
    const loopRing = makeMesh(`spit_post_loop_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.038 * S, 0.008 * S, 6, 12), matTrim);
    loopRing.rotation.y = Math.PI * 0.5;
    loopRing.position.set(0, L.hSpit + 0.015 * S, standZ);
    animGroup.add(loopRing);
  }
  legGeo.dispose();

  // 3. Kinetic/Pivot: Rotating Spit Spindle & Crank Assembly
  const spitPivot = markNamedPart(mountPivotAtLocal('spindle_pivot', animGroup, [0, L.hSpit, 0], {
    role: 'spit_rotation',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 360] },
    defaultOpenRatio: crankRotation / 360.0
  }));
  const spitOffset = makeOffsetGroup(spitPivot, 'spindle_spin_offset', { rot: [0, 0, (crankRotation * Math.PI) / 180.0] });

  // Horizontal central metal rod (Spit shaft)
  const rodW = 0.016 * S;
  const rodGeo = bakeConvexEdgeHighlight(makeRoundedBox(rodW, rodW, L.lSpit * 1.08, 0.003 * S, 1, 3.0));
  const mainRod = makeMesh('spit_rod_shaft', rodGeo, matIron);
  spitOffset.add(mainRod);
  rodGeo.dispose();

  // Roasting forks (Prongs that secure the meat)
  const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.008 * S, 0.12 * S, 0.002 * S, 1, 3.0));
  for (const fZ of [-L.lSpit * 0.22, L.lSpit * 0.22]) {
    for (const fAngle of [0, Math.PI]) {
      const prong = makeMesh(`spit_prong_${fZ > 0 ? 'f' : 'r'}_${fAngle === 0 ? '0' : '1'}`, prongGeo, matTrim);
      prong.position.set(0.06 * S * Math.cos(fAngle), 0.06 * S * Math.sin(fAngle), fZ);
      prong.rotation.z = fAngle + Math.PI * 0.5;
      spitOffset.add(prong);
    }
  }
  prongGeo.dispose();

  // Crank Handle on one end (For rotating the spit manual kinetic feedback)
  const handleZ = L.lSpit * 0.54;
  const armL = 0.14 * S;
  const crankArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, armL, 0.014 * S, 0.003 * S, 1, 3.0));
  const crankArm = makeMesh('spit_crank_arm', crankArmGeo, matTrim);
  crankArm.position.set(0, armL * 0.42, handleZ);
  spitOffset.add(crankArm);
  crankArmGeo.dispose();

  const handlePegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.014 * S, 0.095 * S, 0.003 * S, 1, 3.0));
  const handlePeg = makeMesh('spit_crank_peg', handlePegGeo, matIron);
  handlePeg.position.set(0, armL * 0.82, handleZ + 0.045 * S);
  spitOffset.add(handlePeg);
  handlePegGeo.dispose();

  // 4. Structure: Optional Stylized Roasting Meat (Pork or Whole Bird)
  if (hasRoastingMeat) {
    const meatGeo = makeSmoothBlob(0.13 * S, {
      wSeg: 12, hSeg: 10, amp: 0.018 * S, freq: 3.0, scaleX: 1.25, scaleY: 1.0, scaleZ: 2.15, seed: 9
    });
    const meatMesh = markNamedPart(makeMesh('spit_roast_meat', meatGeo, matMeat));
    meatMesh.position.set(0, 0, 0); // Mounted exactly on the rotating spindle
    spitOffset.add(meatMesh);
    meatGeo.dispose();

    // Scoring cuts across the meat (Big-Medium-Small detailing)
    const cutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.01 * S, 0.04 * S, 0.16 * S, 0.003 * S, 1, 3.0));
    for (let c = -2; c <= 2; c++) {
      if (c === 0) continue;
      const cut = makeMesh(`spit_meat_cut_${c}`, cutGeo, matTrim);
      cut.position.set(0.12 * S, 0.02 * S, c * 0.08 * S);
      cut.rotation.set(0.22, 0.15 * c, 0.12 * c);
      spitOffset.add(cut);
    }
    cutGeo.dispose();
  }

  // 5. Sockets & Colliders (Universal design compliance)
  addSocket('roasting_target', spitOffset, [0, 0, 0], [0, 0, 0], {
    accepts: ['food_item', 'cooking_utensil']
  });

  if (hasCoalPit) {
    addSocket('coal_glow_vfx', animGroup, [0, L.dPit * 0.48, 0], [0, 0, 0], {
      accepts: ['vfx_fire', 'vfx_smoke', 'light_source']
    });
  }

  addAutoCollider(animGroup, {
    name: 'col_spit_base',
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