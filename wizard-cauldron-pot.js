// Asset: wizard_cauldron_pot | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sculpted cast-iron wizard cauldron with hinged domed lid, bubbling arcane brew, cobblestone hearth & side alchemy gear.

export const meta = {
  id: 'wizard_cauldron_pot',
  name: 'Wizard Cauldron Pot',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['dungeon', 'wizard', 'cauldron', 'alchemy', 'magic', 'pot', 'crafting', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of bubbling brew inside the cauldron for spell VFX or ingredient drops',
    top_stack: 'Apex of the hinged cauldron lid for stacking small props when closed',
    slot_1: 'Front-right hearthstone ledge for placing spellbooks, pouches, or potion bottles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcane_emerald',
      options: ['arcane_emerald', 'crimson_hex', 'starlight_indigo']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 0.98,
      step: 0.04
    },
    hasHearthFire: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.75,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Arcane Emerald Cauldron',
      values: { colorway: 'arcane_emerald', accentColor: '', bellyWidth: 0.78, hasHearthFire: true, openAmount: 0.75, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sealed Kettle',
      values: { colorway: 'starlight_indigo', accentColor: '', bellyWidth: 0.62, hasHearthFire: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Crimson Brewpot',
      values: { colorway: 'crimson_hex', accentColor: '', bellyWidth: 0.98, hasHearthFire: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Starlight Ritual',
      values: { colorway: 'starlight_indigo', accentColor: '#00E5FF', bellyWidth: 0.82, hasHearthFire: true, openAmount: 0.80, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Hearthless Cauldron',
      values: { colorway: 'crimson_hex', accentColor: '#FF9E2C', bellyWidth: 0.90, hasHearthFire: false, openAmount: 0.45, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'alchemy_potion_rack',
    'wizard_spellbook_lectern',
    'bubbling_elixir_flask',
    'arcane_crystal_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcane_emerald', 'crimson_hex', 'starlight_indigo'], 'arcane_emerald');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellyWidth = clamp(options.bellyWidth, 0.62, 0.98, 0.78);
  const hasHearthFire = options.hasHearthFire !== undefined ? Boolean(options.hasHearthFire) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bellyWidth, hasHearthFire, openAmount, nightMode, scale: scaleVal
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
    arcane_emerald:   { iron: '#343B46', brass: '#D4A24C', stone: '#78808C', wood: '#6E4726', brew: '#38E87B', ember: '#FF7A21', leather: '#5A3A22' },
    crimson_hex:      { iron: '#3A323A', brass: '#E0A84B', stone: '#6E6A74', wood: '#5C3B24', brew: '#FF3B6B', ember: '#FF9E2C', leather: '#4D2C1E' },
    starlight_indigo: { iron: '#2E3648', brass: '#B8C4D0', stone: '#687488', wood: '#563D2B', brew: '#00E5FF', ember: '#A855F7', leather: '#47364A' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcane_emerald;
  const brewHex = resolveHex(accentColor, pal.brew);

  const S = scaleVal;
  const rBelly = bellyWidth * 0.5 * S;
  const rNeck = rBelly * 0.76;
  const rRim = rBelly * 0.87;
  const rInnerRim = rNeck * 0.88;
  const legClearH = 0.145 * S;
  const potH = 0.54 * S;
  const potBotY = legClearH;
  const rimTopY = potBotY + potH;
  const potionY = potBotY + potH * 0.79;
  const lidDomeH = 0.14 * S;
  const lidHingeY = rimTopY + 0.006 * S;
  const lidHingeZ = -rRim - 0.008 * S;
  const rHearth = rBelly + 0.135 * S;
  const L = strictLayout({
    S, rBelly, rNeck, rRim, rInnerRim, legClearH, potH, potBotY, rimTopY,
    potionY, lidDomeH, lidHingeY, lidHingeZ, rHearth, hasHearthFire
  });

  const matIron = makeMat('mat_cauldron_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_cauldron_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
  });
  const matStone = makeMat('mat_hearth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matWood = makeMat('mat_hearth_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'bark'
  });
  const matLeather = makeMat('mat_alchemy_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matBrew = makeMat('mat_potion_brew', 'emissive_core', {
    color: brewHex, roughness: 0.12, metalness: 0.14,
    emissive: brewHex, emissiveIntensity: nightMode ? 1.40 : 0.32,
    dayEmissive: brewHex, dayEmissiveIntensity: 0.32,
    nightEmissive: brewHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_hearth_ember', 'emissive_core', {
    color: pal.ember, roughness: 0.38, metalness: 0.04,
    emissive: pal.ember, emissiveIntensity: nightMode ? 1.30 : 0.42,
    dayEmissive: pal.ember, dayEmissiveIntensity: 0.42,
    nightEmissive: pal.ember, nightEmissiveIntensity: 1.30
  });
  const matGlass = makeMat('mat_vial_glass', 'glass_clear', {
    color: '#D4F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcane_emerald;
    const bHex = rHex(applied.accentColor, p.brew);
    if (matByName.mat_cauldron_iron) matByName.mat_cauldron_iron.color.set(p.iron);
    if (matByName.mat_cauldron_brass) matByName.mat_cauldron_brass.color.set(p.brass);
    if (matByName.mat_hearth_stone) matByName.mat_hearth_stone.color.set(p.stone);
    if (matByName.mat_hearth_wood) matByName.mat_hearth_wood.color.set(p.wood);
    if (matByName.mat_alchemy_leather) matByName.mat_alchemy_leather.color.set(p.leather);
    if (matByName.mat_potion_brew) {
      matByName.mat_potion_brew.color.set(bHex);
      setDayEmissive(matByName.mat_potion_brew, bHex, 0.32);
      setNightEmissive(matByName.mat_potion_brew, bHex, 1.40);
    }
    if (matByName.mat_hearth_ember) {
      matByName.mat_hearth_ember.color.set(p.ember);
      setDayEmissive(matByName.mat_hearth_ember, p.ember, 0.42);
      setNightEmissive(matByName.mat_hearth_ember, p.ember, 1.30);
    }
  });

  // 1. Primary Sculpted Double-Walled Hollow Cast-Iron Cauldron Vessel
  const potProfile = [
    [0, L.potBotY],
    [L.rBelly * 0.42, L.potBotY + 0.008 * S],
    [L.rBelly * 0.78, L.potBotY + L.potH * 0.14],
    [L.rBelly * 0.96, L.potBotY + L.potH * 0.32],
    [L.rBelly, L.potBotY + L.potH * 0.48],
    [L.rBelly * 0.92, L.potBotY + L.potH * 0.68],
    [L.rNeck, L.potBotY + L.potH * 0.85],
    [L.rRim * 0.97, L.potBotY + L.potH * 0.91],
    [L.rRim, L.potBotY + L.potH * 0.96],
    [L.rRim - 0.012 * S, L.rimTopY + 0.008 * S],
    [L.rInnerRim + 0.014 * S, L.rimTopY + 0.008 * S],
    [L.rInnerRim, L.rimTopY - 0.012 * S],
    [L.rInnerRim * 0.98, L.potBotY + L.potH * 0.80],
    [L.rBelly * 0.84, L.potBotY + L.potH * 0.48],
    [L.rBelly * 0.42, L.potBotY + L.potH * 0.18],
    [0, L.potBotY + L.potH * 0.15]
  ];
  const potGeo = makeLatheProfile(potProfile, 28, null, 38);
  const potMesh = markNamedPart(makeMesh('cauldron_body', potGeo, matIron));
  animGroup.add(potMesh);
  potGeo.dispose();

  // 2. Three Sculpted Cabriole Cast-Iron Legs + Grounded Claw Feet
  const pawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, 0.105 * S, 0.014 * S, 2, 2.4));
  const legAngles = [Math.PI / 3, Math.PI, -Math.PI / 3];
  for (let i = 0; i < legAngles.length; i++) {
    const ang = legAngles[i];
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const rTop = L.rBelly * 0.66;
    const rMid = L.rBelly * 0.84;
    const rFoot = L.rBelly * 0.78;
    const legPts = [
      [sa * rTop, L.potBotY + L.potH * 0.24, ca * rTop],
      [sa * rMid, L.potBotY + 0.03 * S, ca * rMid],
      [sa * (rFoot + 0.02 * S), L.legClearH * 0.52, ca * (rFoot + 0.02 * S)],
      [sa * rFoot, 0.024 * S, ca * rFoot]
    ];
    const legGeo = makeTaperedTube(legPts, [0.052 * S, 0.044 * S, 0.036 * S, 0.040 * S], 10, 10);
    const legMesh = markNamedPart(makeMesh(`cauldron_leg_${i + 1}`, legGeo, matIron));
    animGroup.add(legMesh);
    legGeo.dispose();

    const paw = makeMesh(`cauldron_paw_${i + 1}`, pawGeo, matBrass);
    paw.position.set(sa * rFoot, 0.022 * S, ca * rFoot);
    paw.rotation.y = ang;
    animGroup.add(paw);
  }
  pawGeo.dispose();

  // 3. Secondary Hardware: Equatorial Brass Band, Rivets, Neck Collar & Twin Forged Drop-Rings
  const bellyY = L.potBotY + L.potH * 0.48;
  const bandPts = [];
  const bandSegs = 24;
  for (let i = 0; i < bandSegs; i++) {
    const a = (i / bandSegs) * Math.PI * 2;
    bandPts.push([Math.sin(a) * (L.rBelly + 0.008 * S), bellyY, Math.cos(a) * (L.rBelly + 0.008 * S)]);
  }
  const bellyBandGeo = makeTaperedTube(bandPts, 0.020 * S, 24, 8, { closed: true, profile: 'strap', aspect: 1.65, normalHint: [0, 1, 0] });
  const bellyBand = markNamedPart(makeMesh('cauldron_belly_band', bellyBandGeo, matBrass));
  animGroup.add(bellyBand);
  bellyBandGeo.dispose();

  const neckCollarGeo = new THREE.TorusGeometry(L.rNeck + 0.008 * S, 0.015 * S, 8, 24);
  const neckCollar = makeMesh('cauldron_neck_collar', neckCollarGeo, matBrass);
  neckCollar.rotation.x = Math.PI / 2;
  neckCollar.position.set(0, L.potBotY + L.potH * 0.84, 0);
  animGroup.add(neckCollar);
  neckCollarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + Math.PI / 12;
    const rv = makeMesh(`cauldron_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(Math.sin(a) * (L.rBelly + 0.020 * S), bellyY, Math.cos(a) * (L.rBelly + 0.020 * S));
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.088 * S, 0.072 * S, 0.014 * S, 2, 2.4));
  const ringGeo = new THREE.TorusGeometry(0.064 * S, 0.014 * S, 8, 16);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const lugX = sx * (L.rBelly * 0.90 + 0.010 * S);
    const lugY = L.potBotY + L.potH * 0.72;
    const lug = markNamedPart(makeMesh(`cauldron_lug_${sideTag}`, lugGeo, matBrass));
    lug.position.set(lugX, lugY, 0);
    animGroup.add(lug);

    const ring = markNamedPart(makeMesh(`cauldron_handle_ring_${sideTag}`, ringGeo, matIron));
    ring.rotation.y = Math.PI / 2;
    ring.rotation.z = sx * 0.24;
    ring.position.set(lugX + sx * 0.036 * S, lugY - 0.048 * S, 0);
    animGroup.add(ring);
  }
  lugGeo.dispose();
  ringGeo.dispose();

  // 4. Front Arcane Medallion Plaque + Circular Runic Canvas Decal (+Z Hero Focal)
  const rPlaque = 0.082 * S;
  const plaqueProfile = [
    [0, -0.014 * S],
    [rPlaque, -0.014 * S],
    [rPlaque, 0.012 * S],
    [rPlaque * 0.88, 0.020 * S],
    [0, 0.020 * S]
  ];
  const plaqueGeo = bakeConvexEdgeHighlight(makeLatheProfile(plaqueProfile, 20, null, 36));
  plaqueGeo.rotateX(Math.PI / 2);
  const plaqueMesh = markNamedPart(makeMesh('cauldron_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, bellyY, L.rBelly + 0.010 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_cauldron_rune_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.44;
    ctx2d.fillStyle = '#1E2430';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 10, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#38E87B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(cx - 10, cy, rOuter * 0.48, 0.55, Math.PI * 2 - 0.55);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx + 28, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('IX', cx, cy + rOuter * 0.72, w * 0.45);
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.22,
    dayEmissive: brewHex, dayEmissiveIntensity: 0.14,
    nightEmissive: brewHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  mountSurfaceDecal('cauldron_front_rune_decal', plaqueMesh, matRuneDecal, [rPlaque * 1.66, rPlaque * 1.66], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear Cast-Iron Hinge Knuckle Bracket (Back-3/4 Polish)
  const rearBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.095 * S, 0.048 * S, 0.012 * S, 2, 2.4));
  const rearBracket = markNamedPart(makeMesh('cauldron_rear_hinge_bracket', rearBracketGeo, matBrass));
  rearBracket.position.set(0, L.lidHingeY - 0.036 * S, L.lidHingeZ + 0.012 * S);
  animGroup.add(rearBracket);
  rearBracketGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.135 * S, 10);
  hingePinGeo.rotateZ(Math.PI / 2);
  const hingePin = makeMesh('cauldron_hinge_pin', hingePinGeo, matIron);
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  // 5. Bubbling Arcane Brew Core Pivot (core_pivot Standard Energy Core)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.potionY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.85 }
  }));

  const brewProfile = [
    [0, -0.025 * S],
    [L.rInnerRim - 0.004 * S, -0.025 * S],
    [L.rInnerRim - 0.004 * S, 0.004 * S],
    [L.rInnerRim * 0.62, 0.016 * S],
    [0, 0.022 * S]
  ];
  const brewGeo = makeLatheProfile(brewProfile, 24);
  const brewMesh = markNamedPart(makeMesh('potion_brew_surface', brewGeo, matBrew, false));
  corePivot.add(brewMesh);
  brewGeo.dispose();

  const bubbleSpecs = [
    [0.08 * S, 0.028 * S, 0.06 * S, 0.046 * S],
    [-0.10 * S, 0.024 * S, 0.05 * S, 0.038 * S],
    [0.02 * S, 0.032 * S, -0.08 * S, 0.042 * S],
    [-0.05 * S, 0.020 * S, -0.07 * S, 0.028 * S],
    [0.12 * S, 0.018 * S, -0.03 * S, 0.026 * S],
    [-0.01 * S, 0.026 * S, 0.11 * S, 0.032 * S]
  ];
  for (let i = 0; i < bubbleSpecs.length; i++) {
    const [bx, by, bz, rBub] = bubbleSpecs[i];
    const bubGeo = makeSmoothBlob(rBub, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.5, scaleY: 0.88, seed: 20 + i });
    const bub = makeMesh(`potion_bubble_${i + 1}`, bubGeo, matBrew, false);
    bub.position.set(bx, by, bz);
    corePivot.add(bub);
    bubGeo.dispose();
  }

  const moteGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  for (const [mi, mx, my, mz] of [[1, 0.06, 0.11, 0.04], [2, -0.07, 0.15, -0.03], [3, 0.01, 0.19, 0.02]]) {
    const mote = makeMesh(`potion_arcane_mote_${mi}`, moteGeo, matBrew, false);
    mote.position.set(mx * S, my * S, mz * S);
    mote.rotation.set(0.4 * mi, 0.8 * mi, 0.2 * mi);
    mote.userData.allowFloat = true;
    corePivot.add(mote);
  }
  moteGeo.dispose();

  // 6. Hinged Domed Cast-Iron Lid (Zeroed Rest Pose + Offset Preview Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const rLid = L.rRim * 0.99;
  const lidCenterZ = -L.lidHingeZ;
  const lidProfile = [
    [0, L.lidDomeH - 0.024 * S],
    [rLid * 0.56, L.lidDomeH * 0.62],
    [rLid * 0.88, 0.018 * S],
    [rLid * 0.94, 0.002 * S],
    [rLid, 0.002 * S],
    [rLid, 0.026 * S],
    [rLid * 0.90, 0.044 * S],
    [rLid * 0.62, L.lidDomeH * 0.86],
    [rLid * 0.24, L.lidDomeH],
    [0, L.lidDomeH]
  ];
  const lidGeo = makeLatheProfile(lidProfile, 26, null, 38);
  const lidMesh = markNamedPart(makeMesh('cauldron_lid', lidGeo, matIron));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidTrimRingGeo = new THREE.TorusGeometry(rLid * 0.78, 0.012 * S, 8, 24);
  const lidTrimRing = makeMesh('cauldron_lid_trim_ring', lidTrimRingGeo, matBrass);
  lidTrimRing.rotation.x = Math.PI / 2;
  lidTrimRing.position.set(0, L.lidDomeH * 0.48, lidCenterZ);
  lidOffset.add(lidTrimRing);
  lidTrimRingGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.018 * S, 0.14 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`lid_hinge_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matBrass);
    strap.position.set(sx * 0.036 * S, 0.022 * S, 0.062 * S);
    strap.rotation.x = -0.18;
    lidOffset.add(strap);
  }
  strapGeo.dispose();

  const handlePts = [
    [-0.085 * S, L.lidDomeH - 0.014 * S, lidCenterZ],
    [-0.068 * S, L.lidDomeH + 0.056 * S, lidCenterZ],
    [0, L.lidDomeH + 0.072 * S, lidCenterZ],
    [0.068 * S, L.lidDomeH + 0.056 * S, lidCenterZ],
    [0.085 * S, L.lidDomeH - 0.014 * S, lidCenterZ]
  ];
  const lidHandleGeo = makeTaperedTube(handlePts, 0.015 * S, 12, 8);
  const lidHandle = markNamedPart(makeMesh('cauldron_lid_handle', lidHandleGeo, matBrass));
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const lidFinial = markNamedPart(makeMesh('cauldron_lid_finial', finialGeo, matBrew, false));
  lidFinial.position.set(0, L.lidDomeH + 0.084 * S, lidCenterZ);
  lidOffset.add(lidFinial);
  finialGeo.dispose();

  // 7. Hearth Fire Ring, Firewood, Glowing Embers & Asymmetric Alchemy Side Props
  if (L.hasHearthFire) {
    // 8 Chiseled Cobblestones around the hearth base
    const stoneCount = 8;
    for (let i = 0; i < stoneCount; i++) {
      const a = (i / stoneCount) * Math.PI * 2 + 0.20;
      const rStone = (0.072 + (i % 2) * 0.012) * S;
      const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rStone, {
        wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.8, scaleX: 1.25, scaleY: 0.62, scaleZ: 0.95, seed: 40 + i
      })));
      const stone = makeMesh(`hearth_stone_${i + 1}`, stoneGeo, matStone);
      stone.position.set(Math.sin(a) * L.rHearth, rStone * 0.56, Math.cos(a) * L.rHearth);
      stone.rotation.set((rand() - 0.5) * 0.06, a + (rand() - 0.5) * 0.25, (rand() - 0.5) * 0.06);
      animGroup.add(stone);
      stoneGeo.dispose();
    }

    // 4 Criss-Crossed Firewood Logs under the cauldron belly
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI + 0.35;
      const logHalf = L.rBelly * 0.72;
      const yLog = (0.030 + (i % 2) * 0.026) * S;
      const logGeo = makeTaperedTube(
        [[-Math.cos(a) * logHalf, yLog, -Math.sin(a) * logHalf], [Math.cos(a) * logHalf, yLog + 0.010 * S, Math.sin(a) * logHalf]],
        [0.032 * S, 0.026 * S], 8, 8
      );
      const logMesh = markNamedPart(makeMesh(`hearth_log_${i + 1}`, logGeo, matWood));
      animGroup.add(logMesh);
      logGeo.dispose();
    }

    // Glowing Ember Mound + Coal Chunks
    const emberMoundGeo = makeFaceted(makeSmoothBlob(L.rBelly * 0.44, {
      wSeg: 10, hSeg: 6, amp: 0.14, freq: 3.4, scaleX: 1.0, scaleY: 0.32, scaleZ: 1.0, seed: 88
    }));
    const emberMound = markNamedPart(makeMesh('hearth_ember_bed', emberMoundGeo, matEmber, false));
    emberMound.position.set(0, 0.048 * S, 0);
    animGroup.add(emberMound);
    emberMoundGeo.dispose();

    // Hero Asymmetry 1: Hanging Glass Potion Vial on the Right (-X) Ear Lug
    const vialX = -(L.rBelly * 0.90 + 0.068 * S);
    const vialTopY = L.potBotY + L.potH * 0.68;
    const strapPts = [
      [-(L.rBelly * 0.90 + 0.034 * S), L.potBotY + L.potH * 0.71, 0],
      [vialX, vialTopY - 0.02 * S, 0],
      [vialX, vialTopY - 0.072 * S, 0]
    ];
    const strapGeoVial = makeTaperedTube(strapPts, 0.008 * S, 8, 6);
    const vialStrap = makeMesh('alchemy_vial_strap', strapGeoVial, matLeather);
    animGroup.add(vialStrap);
    strapGeoVial.dispose();

    const vialY = vialTopY - 0.135 * S;
    const vialProfile = [
      [0, -0.052 * S],
      [0.038 * S, -0.046 * S],
      [0.044 * S, -0.012 * S],
      [0.020 * S, 0.032 * S],
      [0.022 * S, 0.056 * S],
      [0.028 * S, 0.062 * S],
      [0, 0.062 * S]
    ];
    const vialGeo = makeLatheProfile(vialProfile, 16);
    const vialGlass = markNamedPart(makeMesh('alchemy_vial_glass', vialGeo, matGlass, false));
    vialGlass.position.set(vialX, vialY, 0);
    animGroup.add(vialGlass);
    vialGeo.dispose();

    const vialLiqGeo = makeSmoothBlob(0.034 * S, { wSeg: 10, hSeg: 8, amp: 0.02, freq: 2.0, scaleY: 0.85, seed: 12 });
    const vialLiq = makeMesh('alchemy_vial_liquid', vialLiqGeo, matBrew, false);
    vialLiq.position.set(vialX, vialY - 0.016 * S, 0);
    animGroup.add(vialLiq);
    vialLiqGeo.dispose();

    const corkGeo = new THREE.CylinderGeometry(0.019 * S, 0.015 * S, 0.026 * S, 10);
    const vialCork = makeMesh('alchemy_vial_cork', corkGeo, matLeather);
    vialCork.position.set(vialX, vialY + 0.068 * S, 0);
    animGroup.add(vialCork);
    corkGeo.dispose();

    // Hero Asymmetry 2: Carved Wooden Stirring Ladle resting on the Left (+X) Hearth Side
    const ladleX = L.rHearth + 0.075 * S;
    const ladlePts = [
      [ladleX, 0.034 * S, -0.14 * S],
      [ladleX - 0.018 * S, 0.056 * S, 0.04 * S],
      [ladleX - 0.028 * S, 0.088 * S, 0.24 * S]
    ];
    const ladleShaftGeo = makeTaperedTube(ladlePts, [0.014 * S, 0.016 * S, 0.018 * S], 10, 8);
    const ladleShaft = markNamedPart(makeMesh('alchemy_ladle_shaft', ladleShaftGeo, matWood));
    animGroup.add(ladleShaft);
    ladleShaftGeo.dispose();

    const bowlProfile = [
      [0, 0],
      [0.046 * S, 0.008 * S],
      [0.058 * S, 0.038 * S],
      [0.046 * S, 0.042 * S],
      [0.036 * S, 0.016 * S],
      [0, 0.012 * S]
    ];
    const bowlGeo = makeLatheProfile(bowlProfile, 14);
    const ladleBowl = makeMesh('alchemy_ladle_bowl', bowlGeo, matWood);
    ladleBowl.position.set(ladleX, 0.006 * S, -0.175 * S);
    animGroup.add(ladleBowl);
    bowlGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.potionY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + 0.095 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-(L.rHearth + 0.06 * S), 0.05 * S, 0.16 * S], [0, 0.35, 0], {
    accepts: ['pickup', 'prop_small', 'tome']
  });

  addAutoCollider(animGroup, {
    name: 'col_cauldron_body',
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