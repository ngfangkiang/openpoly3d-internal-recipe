// Asset: barrel_mimic | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Stylized vinyl-chibi dungeon barrel mimic with hinged jaw lid, interlocked fangs, skinned tongue, and clawed feet.
export const meta = {
  id: 'barrel_mimic',
  name: 'Barrel Mimic',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'ambush_monster', 'customizable_colorway'],
  sceneTags: ['dungeon', 'mimic', 'barrel', 'monster', 'prop', 'fantasy', 'trap'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower barrel maw cavity for hidden loot drops or status effects',
    mouth_fx: 'Front maw aperture for breath, drool, or ambush particle VFX',
    top_stack: 'Top recessed barrel head for stacking mugs, candles, or small dungeon props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tavern_oak',
      options: ['tavern_oak', 'abyssal_bilge', 'cursed_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.30,
      max: 0.46,
      step: 0.02
    },
    hasMimicClaws: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.55,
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
      label: 'Tavern Oak Mimic',
      values: { colorway: 'tavern_oak', accentColor: '', barrelRadius: 0.38, hasMimicClaws: true, openAmount: 0.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Disguised Cellar Keg',
      values: { colorway: 'tavern_oak', accentColor: '', barrelRadius: 0.30, hasMimicClaws: false, openAmount: 0.08, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Ravenous Boss Barrel',
      values: { colorway: 'cursed_crimson', accentColor: '', barrelRadius: 0.46, hasMimicClaws: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cursed Night Ambush',
      values: { colorway: 'abyssal_bilge', accentColor: '#FF3B6B', barrelRadius: 0.40, hasMimicClaws: true, openAmount: 0.65, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Squat Bilge Trap',
      values: { colorway: 'abyssal_bilge', accentColor: '#00E5FF', barrelRadius: 0.44, hasMimicClaws: false, openAmount: 0.45, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'stylized_treasure_chest',
    'wooden_dungeon_crate',
    'wall_mounted_torch',
    'iron_dungeon_shackle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeSmoothBlob, bakeConvexEdgeHighlight, makeSkinnedTube,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tavern_oak', 'abyssal_bilge', 'cursed_crimson'], 'tavern_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelRadius = clamp(options.barrelRadius, 0.30, 0.46, 0.38);
  const hasMimicClaws = options.hasMimicClaws !== undefined ? Boolean(options.hasMimicClaws) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelRadius, hasMimicClaws, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    tavern_oak:     { wood: '#8F5D34', woodDark: '#633D1F', iron: '#3A414A', brass: '#D4A24C', flesh: '#8B2643', tongue: '#D94B6A', claw: '#54354B', bone: '#F3E7CF', eye: '#FF9E2C' },
    abyssal_bilge:  { wood: '#4E5B56', woodDark: '#333D3A', iron: '#2D343E', brass: '#9E9368', flesh: '#4D235C', tongue: '#A8488E', claw: '#313F4A', bone: '#E2E8DA', eye: '#00E5FF' },
    cursed_crimson: { wood: '#6B2F2B', woodDark: '#471C1A', iron: '#2A2D36', brass: '#E0AC48', flesh: '#6E142D', tongue: '#E63956', claw: '#3D1E2E', bone: '#F5E4C8', eye: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.tavern_oak;
  const eyeHex = resolveHex(accentColor, pal.eye);

  const S = scaleVal;
  const rBelly = barrelRadius * S;
  const rBase = rBelly * 0.83;
  const rTop = rBelly * 0.82;
  const rSplit = rBelly * 0.99;
  const totalH = 0.86 * S;
  const footLift = hasMimicClaws ? 0.056 * S : 0.0;
  const lowerH = totalH * 0.56;
  const upperH = totalH * 0.44;
  const wallT = 0.048 * S;
  const floorT = 0.055 * S;
  const lidHingeY = footLift + lowerH;
  const lidHingeZ = -rSplit;
  const openRad = openAmount * 1.15;
  const L = strictLayout({
    S, rBelly, rBase, rTop, rSplit, totalH, footLift, lowerH, upperH, wallT, floorT,
    lidHingeY, lidHingeZ, openRad
  });

  const matWood = makeMat('mat_barrel_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_wood_trim', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.72, metalness: 0.04, microKind: 'wood'
  });
  const matIron = makeMat('mat_iron_hoop', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_brass_rivet', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matFlesh = makeMat('mat_maw_flesh', 'organic_skin', {
    color: pal.flesh, roughness: 0.44, metalness: 0.04, microKind: 'hide_wrinkle'
  });
  const matTongue = makeMat('mat_tongue', 'organic_skin', {
    color: pal.tongue, roughness: 0.28, metalness: 0.04, microKind: 'hide_wrinkle'
  });
  const matClawSkin = makeMat('mat_claw_skin', 'organic_skin', {
    color: pal.claw, roughness: 0.58, metalness: 0.03, microKind: 'scales'
  });
  const matBone = makeMat('mat_teeth_bone', 'organic_skin', {
    color: pal.bone, roughness: 0.36, metalness: 0.04, microKind: 'horn_bone'
  });
  const matPupil = makeMat('mat_eye_pupil', 'glass_clear', {
    color: '#11131A', roughness: 0.08, metalness: 0.20
  });
  const matEye = makeMat('mat_mimic_eye', 'emissive_core', {
    color: eyeHex, roughness: 0.12, metalness: 0.15,
    emissive: eyeHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
    dayEmissive: eyeHex, dayEmissiveIntensity: 0.35,
    nightEmissive: eyeHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tavern_oak;
    const eHex = rHex(applied.accentColor, p.eye);
    if (matByName.mat_barrel_wood) matByName.mat_barrel_wood.color.set(p.wood);
    if (matByName.mat_wood_trim) matByName.mat_wood_trim.color.set(p.woodDark);
    if (matByName.mat_iron_hoop) matByName.mat_iron_hoop.color.set(p.iron);
    if (matByName.mat_brass_rivet) matByName.mat_brass_rivet.color.set(p.brass);
    if (matByName.mat_maw_flesh) matByName.mat_maw_flesh.color.set(p.flesh);
    if (matByName.mat_tongue) matByName.mat_tongue.color.set(p.tongue);
    if (matByName.mat_claw_skin) matByName.mat_claw_skin.color.set(p.claw);
    if (matByName.mat_teeth_bone) matByName.mat_teeth_bone.color.set(p.bone);
    if (matByName.mat_mimic_eye) {
      matByName.mat_mimic_eye.color.set(eHex);
      setDayEmissive(matByName.mat_mimic_eye, eHex, 0.35);
      setNightEmissive(matByName.mat_mimic_eye, eHex, 1.65);
    }
  });

  const lowerProfile = [
    [0, 0],
    [L.rBase - 0.014 * S, 0],
    [L.rBase, 0.018 * S],
    [L.rBase + (L.rBelly - L.rBase) * 0.42, L.lowerH * 0.28],
    [L.rBelly, L.lowerH * 0.66],
    [L.rSplit, L.lowerH - 0.014 * S],
    [L.rSplit - 0.008 * S, L.lowerH],
    [L.rSplit - L.wallT, L.lowerH],
    [L.rBelly - L.wallT, L.lowerH * 0.64],
    [L.rBase - L.wallT, L.floorT + 0.02 * S],
    [L.rBase - L.wallT - 0.02 * S, L.floorT],
    [0, L.floorT]
  ];
  const lowerGeo = makeLatheProfile(lowerProfile, 24);
  const lowerMesh = markNamedPart(makeMesh('barrel_lower_body', lowerGeo, matWood));
  lowerMesh.position.set(0, L.footLift, 0);
  lowerMesh.userData.aoOccluder = false;
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  const lowerFleshPadGeo = makeSmoothBlob(L.rBase - L.wallT * 0.85, {
    wSeg: 14, hSeg: 10, amp: 0.06, freq: 3.2, scaleX: 1.0, scaleY: 0.28, scaleZ: 1.0, seed: 11
  });
  const lowerFleshPad = makeMesh('maw_floor_flesh', lowerFleshPadGeo, matFlesh);
  lowerFleshPad.position.set(0, L.footLift + L.floorT + 0.03 * S, 0);
  animGroup.add(lowerFleshPad);
  lowerFleshPadGeo.dispose();

  const lowerGumGeo = new THREE.TorusGeometry(L.rSplit - L.wallT * 0.72, 0.028 * S, 10, 24);
  const lowerGum = markNamedPart(makeMesh('lower_gum_ring', lowerGumGeo, matFlesh));
  lowerGum.rotation.x = Math.PI * 0.5;
  lowerGum.position.set(0, L.lidHingeY - 0.018 * S, 0);
  animGroup.add(lowerGum);
  lowerGumGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const lowerHoops = [
    { name: 'hoop_lower_bot', y: L.footLift + L.lowerH * 0.16, r: L.rBase + (L.rBelly - L.rBase) * 0.24, h: 0.052 * S },
    { name: 'hoop_lower_mid', y: L.footLift + L.lowerH * 0.72, r: L.rBelly * 0.996, h: 0.056 * S }
  ];
  for (const hp of lowerHoops) {
    const t = 0.014 * S;
    const hh = hp.h * 0.5;
    const hGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -hh],
      [hp.r - 0.008 * S, -hh],
      [hp.r + t, -hh + 0.006 * S],
      [hp.r + t, hh - 0.006 * S],
      [hp.r - 0.008 * S, hh],
      [0, hh]
    ], 24));
    const hMesh = makeMesh(hp.name, hGeo, matIron);
    hMesh.position.set(0, hp.y, 0);
    animGroup.add(hMesh);
    hGeo.dispose();

    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2 + 0.2;
      const rv = makeMesh(`${hp.name}_rivet_${i + 1}`, rivetGeo, matBrass);
      rv.position.set(Math.sin(ang) * (hp.r + t + 0.004 * S), hp.y, Math.cos(ang) * (hp.r + t + 0.004 * S));
      animGroup.add(rv);
    }
  }

  const fangGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0.004 * S],
    [0.022 * S, 0.026 * S],
    [0.013 * S, 0.068 * S],
    [0.004 * S, 0.095 * S],
    [0, 0.104 * S]
  ], 10);
  const lowerToothCount = 9;
  for (let i = 0; i < lowerToothCount; i++) {
    const frac = i / (lowerToothCount - 1);
    const az = (-1.92 + frac * 3.84);
    const rTooth = L.rSplit - L.wallT * 0.65;
    const hScale = (0.78 + Math.cos(az * 0.55) * 0.35 + (rand() - 0.5) * 0.16);
    const tooth = makeMesh(`tooth_lower_${i + 1}`, fangGeo, matBone);
    tooth.scale.set(0.85 + rand() * 0.25, hScale, 0.85 + rand() * 0.25);
    tooth.position.set(Math.sin(az) * rTooth, L.lidHingeY - 0.022 * S, Math.cos(az) * rTooth);
    tooth.rotation.set(-Math.cos(az) * 0.16, az, Math.sin(az) * 0.16);
    animGroup.add(tooth);
  }

  const tonguePivot = markNamedPart(mountPivotAtLocal('tongue_pivot', animGroup, [0, L.footLift + L.lowerH * 0.42, -0.04 * S], {
    role: 'tongue_chain',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y'],
    limitsDeg: { x: [-25, 35], y: [-35, 35] }
  }));
  const tongueOut = openAmount > 0.22 ? (0.35 + openAmount * 0.65) : 0.12;
  const tonguePts = [
    [0, 0, 0],
    [0.01 * S, 0.14 * S * (0.6 + 0.4 * tongueOut), 0.14 * S * tongueOut],
    [-0.02 * S, 0.19 * S * (0.5 + 0.5 * tongueOut), 0.34 * S * tongueOut],
    [0.03 * S, 0.11 * S * tongueOut, 0.48 * S * tongueOut],
    [0.06 * S, -0.02 * S * tongueOut, 0.54 * S * tongueOut]
  ];
  const tongueRadii = [0.072 * S, 0.064 * S, 0.056 * S, 0.042 * S, 0.018 * S];
  makeSkinnedTube('mimic_tongue', tonguePts, tongueRadii, matTongue, {
    boneCount: 4,
    bonePrefix: 'tongue',
    parent: tonguePivot,
    profile: 'ribbon',
    aspect: 0.46,
    normalHint: [0, 1, 0],
    tubularSeg: 18,
    radialSeg: 10
  });

  const spigotGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.032 * S, 0.045 * S],
    [0.024 * S, 0.088 * S],
    [0.028 * S, 0.105 * S],
    [0, 0.110 * S]
  ], 12);
  const spigotBody = markNamedPart(makeMesh('barrel_spigot', spigotGeo, matWoodDark));
  spigotBody.rotation.z = -Math.PI * 0.5;
  spigotBody.position.set(L.rBelly * 0.92, L.footLift + L.lowerH * 0.46, 0.04 * S);
  animGroup.add(spigotBody);
  spigotGeo.dispose();

  const spigotKeyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.075 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const spigotKey = makeMesh('barrel_spigot_key', spigotKeyGeo, matBrass);
  spigotKey.position.set(L.rBelly * 0.92 + 0.078 * S, L.footLift + L.lowerH * 0.46 + 0.035 * S, 0.04 * S);
  spigotKey.rotation.y = 0.25;
  animGroup.add(spigotKey);
  spigotKeyGeo.dispose();

  const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.068 * S, 0.068 * S, 0.008 * S, 1, 2.6));
  const handleRingGeo = new THREE.TorusGeometry(0.052 * S, 0.012 * S, 8, 16);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const hMount = makeMesh(`handle_mount_${sideTag}`, handleMountGeo, matIron);
    hMount.position.set(sx * (L.rBelly * 0.97), L.footLift + L.lowerH * 0.44, -0.08 * S);
    animGroup.add(hMount);

    const hRing = makeMesh(`handle_ring_${sideTag}`, handleRingGeo, matIron);
    hRing.rotation.y = Math.PI * 0.5;
    hRing.position.set(sx * (L.rBelly * 0.97 + 0.024 * S), L.footLift + L.lowerH * 0.40, -0.08 * S);
    animGroup.add(hRing);
  }
  handleMountGeo.dispose();
  handleRingGeo.dispose();

  const hingePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.028 * S, 0.008 * S, 1, 2.6));
  const hingeLower = markNamedPart(makeMesh('hinge_lower_plate', hingePlateGeo, matIron));
  hingeLower.position.set(0, L.lidHingeY - 0.068 * S, L.lidHingeZ - 0.004 * S);
  animGroup.add(hingeLower);

  const knuckleGeo = makeLatheProfile([
    [0, -0.068 * S],
    [0.026 * S, -0.068 * S],
    [0.026 * S, 0.068 * S],
    [0, 0.068 * S]
  ], 12);
  const hingeKnuckle = makeMesh('hinge_knuckle', knuckleGeo, matBrass);
  hingeKnuckle.rotation.z = Math.PI * 0.5;
  hingeKnuckle.position.set(0, L.lidHingeY, L.lidHingeZ - 0.008 * S);
  animGroup.add(hingeKnuckle);
  knuckleGeo.dispose();

  if (hasMimicClaws) {
    const footPadGeo = makeSmoothBlob(0.068 * S, {
      wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.5, scaleX: 1.08, scaleY: 0.62, scaleZ: 1.25, seed: 23
    });
    const clawGeo = makeLatheProfile([
      [0, 0],
      [0.017 * S, 0.005 * S],
      [0.013 * S, 0.032 * S],
      [0.004 * S, 0.062 * S],
      [0, 0.068 * S]
    ], 8);
    const footSpecs = [
      { tag: 'fl', az: 0.62, yaw: 0.52 },
      { tag: 'fr', az: -0.62, yaw: -0.52 },
      { tag: 'bl', az: 2.42, yaw: 2.38 },
      { tag: 'br', az: -2.42, yaw: -2.38 }
    ];
    for (const fs of footSpecs) {
      const fx = Math.sin(fs.az) * (L.rBase * 0.86);
      const fz = Math.cos(fs.az) * (L.rBase * 0.86);
      const pad = markNamedPart(makeMesh(`mimic_foot_${fs.tag}`, footPadGeo, matClawSkin));
      pad.position.set(fx, 0.042 * S, fz);
      pad.rotation.y = fs.yaw;
      animGroup.add(pad);

      for (let tIdx = -1; tIdx <= 1; tIdx++) {
        const toeAz = fs.yaw + tIdx * 0.34;
        const claw = makeMesh(`mimic_claw_${fs.tag}_${tIdx + 2}`, clawGeo, matBone);
        claw.position.set(
          fx + Math.sin(toeAz) * 0.058 * S,
          0.020 * S,
          fz + Math.cos(toeAz) * 0.058 * S
        );
        claw.rotation.set(Math.PI * 0.44, toeAz, 0);
        animGroup.add(claw);
      }
    }
    footPadGeo.dispose();
    clawGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-80, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.openRad, 0, 0] });

  const upperProfile = [
    [0, L.upperH - 0.055 * S],
    [L.rTop - L.wallT, L.upperH - 0.055 * S],
    [L.rBelly - L.wallT, L.upperH * 0.45],
    [L.rSplit - L.wallT, 0],
    [L.rSplit - 0.008 * S, 0],
    [L.rSplit, 0.014 * S],
    [L.rBelly * 0.96, L.upperH * 0.48],
    [L.rTop, L.upperH - 0.014 * S],
    [L.rTop - 0.010 * S, L.upperH],
    [L.rTop - L.wallT * 0.85, L.upperH],
    [L.rTop - L.wallT * 0.90, L.upperH - 0.024 * S],
    [0, L.upperH - 0.024 * S]
  ];
  const upperGeo = makeLatheProfile(upperProfile, 24);
  const upperMesh = markNamedPart(makeMesh('barrel_upper_lid', upperGeo, matWood));
  upperMesh.position.set(0, 0, L.rSplit);
  upperMesh.userData.aoOccluder = false;
  lidOffset.add(upperMesh);
  upperGeo.dispose();

  const hingeUpper = makeMesh('hinge_upper_plate', hingePlateGeo, matIron);
  hingeUpper.position.set(0, 0.068 * S, -0.004 * S);
  lidOffset.add(hingeUpper);
  hingePlateGeo.dispose();

  const upperHoops = [
    { name: 'hoop_upper_mid', y: L.upperH * 0.28, r: L.rBelly * 0.968, h: 0.052 * S },
    { name: 'hoop_upper_top', y: L.upperH * 0.82, r: L.rTop + (L.rBelly - L.rTop) * 0.20, h: 0.050 * S }
  ];
  for (const hp of upperHoops) {
    const t = 0.014 * S;
    const hh = hp.h * 0.5;
    const hGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -hh],
      [hp.r - 0.008 * S, -hh],
      [hp.r + t, -hh + 0.006 * S],
      [hp.r + t, hh - 0.006 * S],
      [hp.r - 0.008 * S, hh],
      [0, hh]
    ], 24));
    const hMesh = makeMesh(hp.name, hGeo, matIron);
    hMesh.position.set(0, hp.y, L.rSplit);
    lidOffset.add(hMesh);
    hGeo.dispose();

    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2 + 0.35;
      const rv = makeMesh(`${hp.name}_rivet_${i + 1}`, rivetGeo, matBrass);
      rv.position.set(Math.sin(ang) * (hp.r + t + 0.004 * S), hp.y, L.rSplit + Math.cos(ang) * (hp.r + t + 0.004 * S));
      lidOffset.add(rv);
    }
  }
  rivetGeo.dispose();

  const upperGumGeo = new THREE.TorusGeometry(L.rSplit - L.wallT * 0.72, 0.028 * S, 10, 24);
  const upperGum = markNamedPart(makeMesh('upper_gum_ring', upperGumGeo, matFlesh));
  upperGum.rotation.x = Math.PI * 0.5;
  upperGum.position.set(0, 0.018 * S, L.rSplit);
  lidOffset.add(upperGum);
  upperGumGeo.dispose();

  const upperToothCount = 8;
  for (let i = 0; i < upperToothCount; i++) {
    const frac = (i + 0.5) / upperToothCount;
    const az = (-1.78 + frac * 3.56);
    const rTooth = L.rSplit - L.wallT * 0.65;
    const hScale = (0.82 + Math.cos(az * 0.6) * 0.36 + (rand() - 0.5) * 0.15);
    const tooth = makeMesh(`tooth_upper_${i + 1}`, fangGeo, matBone);
    tooth.scale.set(0.88 + rand() * 0.22, hScale, 0.88 + rand() * 0.22);
    tooth.position.set(Math.sin(az) * rTooth, 0.022 * S, L.rSplit + Math.cos(az) * rTooth);
    tooth.rotation.set(Math.PI + Math.cos(az) * 0.16, az, -Math.sin(az) * 0.16);
    lidOffset.add(tooth);
  }
  fangGeo.dispose();

  const eyeSpecs = [
    { id: 1, x: -0.055 * S, y: 0.068 * S, z: L.rSplit + L.rSplit * 0.68, rEye: 0.056 * S, yaw: -0.14 },
    { id: 2, x: 0.072 * S, y: 0.058 * S, z: L.rSplit + L.rSplit * 0.66, rEye: 0.044 * S, yaw: 0.20 },
    { id: 3, x: -0.145 * S, y: 0.046 * S, z: L.rSplit + L.rSplit * 0.58, rEye: 0.032 * S, yaw: -0.38 }
  ];
  for (const es of eyeSpecs) {
    const lidCupGeo = new THREE.SphereGeometry(es.rEye * 1.18, 12, 10);
    const lidCup = makeMesh(`mimic_eyelid_${es.id}`, lidCupGeo, matFlesh);
    lidCup.scale.set(1.06, 0.92, 0.85);
    lidCup.position.set(es.x, es.y + es.rEye * 0.16, es.z - es.rEye * 0.18);
    lidCup.rotation.y = es.yaw;
    lidOffset.add(lidCup);
    lidCupGeo.dispose();

    const orbGeo = new THREE.SphereGeometry(es.rEye, 14, 12);
    const orb = markNamedPart(makeMesh(`mimic_eye_${es.id}`, orbGeo, matEye, false));
    orb.position.set(es.x, es.y, es.z);
    orb.rotation.y = es.yaw;
    lidOffset.add(orb);
    orbGeo.dispose();

    const pupilGeo = new THREE.SphereGeometry(es.rEye * 0.42, 10, 8);
    const pupil = makeMesh(`mimic_pupil_${es.id}`, pupilGeo, matPupil, false);
    pupil.scale.set(0.38, 1.15, 0.45);
    pupil.position.set(es.x + Math.sin(es.yaw) * es.rEye * 0.84, es.y, es.z + Math.cos(es.yaw) * es.rEye * 0.84);
    pupil.rotation.y = es.yaw;
    lidOffset.add(pupil);
    pupilGeo.dispose();
  }

  const haspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.042 * S, 0.055 * S], [0.042 * S, 0.055 * S], [0.034 * S, -0.038 * S], [0, -0.058 * S], [-0.034 * S, -0.038 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const frontHasp = markNamedPart(makeMesh('lid_front_hasp', haspGeo, matBrass));
  frontHasp.position.set(0, 0.028 * S, L.rSplit * 2.0 + 0.010 * S);
  lidOffset.add(frontHasp);
  haspGeo.dispose();

  const matTopBrand = makeCanvasDecal('mat_barrel_brand_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#3B2314';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F3E7CF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('XXX', w * 0.5, h * 0.44, w * 0.62);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('RESERVE', w * 0.5, h * 0.68, w * 0.64);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.56, metalness: 0.10 });
  const brandDiam = (L.rTop - L.wallT) * 1.48;
  mountSurfaceDecal('barrel_top_brand', upperMesh, matTopBrand, [brandDiam, brandDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    offsetUV: [0, 0],
    insideRecess: true,
    recessDepth: 0.024 * S,
    parent: lidOffset
  });

  addSocket('interior_socket', animGroup, [0, L.footLift + L.lowerH * 0.52, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('mouth_fx', animGroup, [0, L.lidHingeY, L.rSplit * 0.52], [0, 0, 0], {
    accepts: ['vfx_breath', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.upperH - 0.022 * S, L.rSplit], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(lowerMesh, {
    name: 'col_mimic_lower',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(upperMesh, {
    name: 'col_mimic_lid',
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