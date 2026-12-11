// Asset: petard_explosive_charge | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'petard_explosive_charge',
  name: 'Petard Explosive Charge',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'breaching_charge', 'customizable_colorway'],
  sceneTags: ['siege', 'medieval', 'petard', 'breaching', 'trigger', 'trap', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed brass primer cup for fuse igniter or glowing trigger rune',
    top_stack: 'Top center of hinged brass primer cap for status signifiers or small props',
    slot_1: 'Fuse ember tip anchor for spark, smoke, or combustion VFX emitters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'siege_bronze',
      options: ['siege_bronze', 'iron_citadel', 'alchemical_hazard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chargeWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.50,
      max: 0.78,
      step: 0.04
    },
    hasSideBoosters: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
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
      label: 'Siege Bronze Petard',
      values: { colorway: 'siege_bronze', accentColor: '', chargeWidth: 0.62, hasSideBoosters: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Gate Charge',
      values: { colorway: 'iron_citadel', accentColor: '', chargeWidth: 0.50, hasSideBoosters: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Breaching Petard',
      values: { colorway: 'siege_bronze', accentColor: '', chargeWidth: 0.78, hasSideBoosters: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lit Alchemical Charge',
      values: { colorway: 'alchemical_hazard', accentColor: '#FF9E2C', chargeWidth: 0.66, hasSideBoosters: true, openAmount: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Heavy Iron Breacher',
      values: { colorway: 'iron_citadel', accentColor: '#00E5FF', chargeWidth: 0.70, hasSideBoosters: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'medieval_gunpowder_keg',
    'siege_battering_ram',
    'castle_portcullis_gate',
    'brass_flint_igniter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['siege_bronze', 'iron_citadel', 'alchemical_hazard'], 'siege_bronze');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chargeWidth = clamp(options.chargeWidth, 0.50, 0.78, 0.62);
  const hasSideBoosters = options.hasSideBoosters !== undefined ? Boolean(options.hasSideBoosters) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chargeWidth, hasSideBoosters, openAmount, nightMode, scale: scaleVal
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
    siege_bronze: {
      wood: '#7E502B',
      bell: '#8D663D',
      brass: '#D9A74A',
      iron: '#3A414A',
      rope: '#C9AE7E',
      ember: '#FF9E2C'
    },
    iron_citadel: {
      wood: '#5B402D',
      bell: '#464F5B',
      brass: '#B69A64',
      iron: '#2E343D',
      rope: '#B8A689',
      ember: '#FF6B2B'
    },
    alchemical_hazard: {
      wood: '#68462A',
      bell: '#4E584B',
      brass: '#E2B34B',
      iron: '#323942',
      rope: '#D4B883',
      ember: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.siege_bronze;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const plankW = chargeWidth * S;
  const plankH = 0.64 * S;
  const plankD = 0.088 * S;
  const footH = 0.052 * S;
  const footLen = 0.48 * S;
  const footW = 0.072 * S;
  const plankBottomY = footH - 0.010 * S;
  const plankCenterY = plankBottomY + plankH * 0.5;
  const plankCenterZ = -0.10 * S;
  const plankFrontZ = plankCenterZ + plankD * 0.5;
  const plankBackZ = plankCenterZ - plankD * 0.5;

  const rBellBase = Math.min(plankW * 0.32, 0.195 * S);
  const rBellMid = rBellBase * 0.76;
  const rBellNose = rBellBase * 0.52;
  const bellLen = 0.34 * S;
  const bellCenterY = plankBottomY + plankH * 0.47;
  const bellStartZ = plankFrontZ - 0.015 * S;
  const bellNoseZ = bellStartZ + bellLen;

  const primerW = 0.118 * S;
  const primerH = 0.072 * S;
  const primerD = 0.118 * S;
  const primerCenterZ = bellStartZ + bellLen * 0.46;
  const primerCenterY = bellCenterY + rBellMid * 0.94 + primerH * 0.32;
  const capHingeY = primerCenterY + primerH * 0.5;
  const capHingeZ = primerCenterZ - primerD * 0.48;

  const rBooster = 0.044 * S;
  const boosterLen = 0.24 * S;
  const boosterX = Math.max(rBellBase + rBooster + 0.014 * S, plankW * 0.40);
  const boosterY = bellCenterY - 0.03 * S;
  const boosterZ = plankFrontZ + rBooster * 0.92;

  const rFuse = 0.011 * S;
  const rEmber = 0.024 * S;
  const emberX = rBellNose * 0.92 + 0.068 * S;
  const emberY = bellCenterY + rBellMid * 0.46;
  const emberZ = bellNoseZ + 0.078 * S;

  const L = strictLayout({
    S,
    plankW,
    plankH,
    plankD,
    footH,
    footLen,
    footW,
    plankBottomY,
    plankCenterY,
    plankCenterZ,
    plankFrontZ,
    plankBackZ,
    rBellBase,
    rBellMid,
    rBellNose,
    bellLen,
    bellCenterY,
    bellStartZ,
    bellNoseZ,
    primerW,
    primerH,
    primerD,
    primerCenterZ,
    primerCenterY,
    capHingeY,
    capHingeZ,
    rBooster,
    boosterLen,
    boosterX,
    boosterY,
    boosterZ,
    rFuse,
    rEmber,
    emberX,
    emberY,
    emberZ,
    hasSideBoosters
  });

  const dayEmissiveLevel = 0.28 + openAmount * 0.42;
  const matWood = makeMat('mat_petard_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matBell = makeMat('mat_petard_bell', 'primary_surface', {
    color: pal.bell,
    roughness: 0.29,
    metalness: 0.55,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_petard_brass', 'secondary_trim', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_petard_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal'
  });
  const matRope = makeMat('mat_petard_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matEmber = makeMat('mat_petard_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.45 : dayEmissiveLevel,
    dayEmissive: emberHex,
    dayEmissiveIntensity: dayEmissiveLevel,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.siege_bronze;
    const eHex = rHex(applied.accentColor, p.ember);
    const openVal = clamp(applied.openAmount, 0.0, 1.0, 0.2);
    if (matByName.mat_petard_wood) matByName.mat_petard_wood.color.set(p.wood);
    if (matByName.mat_petard_bell) matByName.mat_petard_bell.color.set(p.bell);
    if (matByName.mat_petard_brass) matByName.mat_petard_brass.color.set(p.brass);
    if (matByName.mat_petard_iron) matByName.mat_petard_iron.color.set(p.iron);
    if (matByName.mat_petard_rope) matByName.mat_petard_rope.color.set(p.rope);
    if (matByName.mat_petard_ember) {
      matByName.mat_petard_ember.color.set(eHex);
      setDayEmissive(matByName.mat_petard_ember, eHex, 0.28 + openVal * 0.42);
      setNightEmissive(matByName.mat_petard_ember, eHex, 1.45);
    }
  });

  // 1. Primary Oak Madrier (Breaching Plank) & Forged-Iron Sledge Feet
  const plankGeo = makeRoundedBox(L.plankW, L.plankH, L.plankD, 0.018 * S, {
    segments: 2,
    smoothness: 2.35,
    taper: 0.95,
    taperAnchor: 'bottom'
  });
  const plankMesh = markNamedPart(makeMesh('petard_madrier_plank', plankGeo, matWood));
  plankMesh.position.set(0, L.plankCenterY, L.plankCenterZ);
  animGroup.add(plankMesh);
  plankGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footLen, 0.012 * S, 2, 2.5));
  const cornerClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, L.plankD + 0.020 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const footX = L.plankW * 0.34;

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const foot = markNamedPart(makeMesh(`petard_sledge_foot_${tag}`, footGeo, matIron));
    foot.position.set(sx * footX, L.footH * 0.5, 0.02 * S);
    animGroup.add(foot);

    makeStrutBetween(
      `petard_front_gusset_${tag}`,
      [sx * footX, L.footH * 0.82, 0.17 * S],
      [sx * footX, L.plankBottomY + 0.17 * S, L.plankFrontZ - 0.012 * S],
      [0.016 * S, 0.014 * S],
      matIron,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `petard_rear_gusset_${tag}`,
      [sx * footX, L.footH * 0.82, -0.195 * S],
      [sx * footX, L.plankBottomY + 0.15 * S, L.plankBackZ + 0.012 * S],
      [0.015 * S, 0.013 * S],
      matIron,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );

    for (const [syIdx, syPos] of [[1, L.plankBottomY + 0.045 * S], [2, L.plankBottomY + L.plankH - 0.045 * S]]) {
      const clampBracket = makeMesh(`petard_plank_clamp_${tag}_${syIdx}`, cornerClampGeo, matIron);
      clampBracket.position.set(sx * (L.plankW * 0.47 - 0.014 * S), syPos, L.plankCenterZ);
      animGroup.add(clampBracket);

      const clampRivet = makeMesh(`petard_plank_rivet_${tag}_${syIdx}`, rivetGeo, matBrass);
      clampRivet.position.set(sx * (L.plankW * 0.47 - 0.014 * S), syPos, L.plankFrontZ + 0.011 * S);
      animGroup.add(clampRivet);
    }

    // Side forged carrying handles
    const handleMount = makeMesh(`petard_handle_mount_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.095 * S, 0.048 * S, 0.006 * S, 1, 2.6)), matIron);
    handleMount.position.set(sx * (L.plankW * 0.5 - 0.004 * S), L.plankCenterY + 0.04 * S, L.plankCenterZ);
    animGroup.add(handleMount);

    const handleRing = markNamedPart(makeMesh(`petard_carry_handle_${tag}`, new THREE.TorusGeometry(0.048 * S, 0.011 * S, 8, 16), matIron));
    handleRing.rotation.y = Math.PI * 0.5;
    handleRing.position.set(sx * (L.plankW * 0.5 + 0.022 * S), L.plankCenterY + 0.04 * S, L.plankCenterZ);
    animGroup.add(handleRing);
  }
  footGeo.dispose();
  cornerClampGeo.dispose();

  // 2. Hero Bell-Shaped Cast Petard Mortar Pot (Watertight Lathe Profile along +Z)
  const bellProfile = [
    [0, 0],
    [L.rBellBase * 1.06, 0],
    [L.rBellBase * 1.08, 0.028 * S],
    [L.rBellBase * 0.94, 0.048 * S],
    [L.rBellBase * 0.85, 0.11 * S],
    [L.rBellMid, 0.21 * S],
    [L.rBellNose * 1.15, 0.285 * S],
    [L.rBellNose, 0.322 * S],
    [L.rBellNose * 0.84, L.bellLen],
    [0, L.bellLen]
  ];
  const bellGeo = makeLatheProfile(bellProfile, 24, null, 38);
  const bellMesh = markNamedPart(makeMesh('petard_mortar_bell', bellGeo, matBell));
  bellMesh.rotation.x = Math.PI * 0.5;
  bellMesh.position.set(0, L.bellCenterY, L.bellStartZ);
  animGroup.add(bellMesh);
  bellGeo.dispose();

  // Brass reinforcement bands around the bell
  for (const [bIdx, bzFrac, rBand] of [
    [1, 0.26, L.rBellBase * 0.89],
    [2, 0.64, L.rBellMid * 1.03]
  ]) {
    const bandMesh = makeMesh(`petard_bell_band_${bIdx}`, new THREE.TorusGeometry(rBand, 0.014 * S, 10, 24), matBrass);
    bandMesh.position.set(0, L.bellCenterY, L.bellStartZ + L.bellLen * bzFrac);
    animGroup.add(bandMesh);
  }

  // 4 forged mounting lugs & hex rivets bolting the bell flange into the oak madrier
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.056 * S, 0.008 * S, 1, 2.8));
  for (const [lIdx, angDeg] of [[1, 45], [2, 135], [3, 225], [4, 315]]) {
    const ang = (angDeg * Math.PI) / 180;
    const lx = Math.cos(ang) * (L.rBellBase * 0.96);
    const ly = L.bellCenterY + Math.sin(ang) * (L.rBellBase * 0.96);
    const lug = makeMesh(`petard_flange_lug_${lIdx}`, lugGeo, matIron);
    lug.position.set(lx, ly, L.plankFrontZ + 0.018 * S);
    lug.rotation.z = ang;
    animGroup.add(lug);

    const bolt = makeMesh(`petard_flange_bolt_${lIdx}`, rivetGeo, matBrass);
    bolt.position.set(lx, ly, L.plankFrontZ + 0.048 * S);
    animGroup.add(bolt);
  }
  lugGeo.dispose();

  // Front circular brass nose medallion decal
  const matNoseDecal = makeCanvasDecal('mat_petard_nose_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#3B2A18';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B34B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - w * 0.24);
    ctx2d.lineTo(cx + w * 0.20, cy + w * 0.14);
    ctx2d.lineTo(cx - w * 0.20, cy + w * 0.14);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#E2B34B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('!', cx, cy + w * 0.03, w * 0.35);
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.32, clipCircle: true });

  mountSurfaceDecal('petard_nose_medallion', bellMesh, matNoseDecal, [L.rBellNose * 1.42, L.rBellNose * 1.42], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Upper oak plank front stencil decal
  const matPlankDecal = makeCanvasDecal('mat_petard_plank_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1F15';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D9A74A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF0CC';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BREACH IV', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 80, roughness: 0.52, metalness: 0.12 });

  mountSurfaceDecal('petard_front_stencil', plankMesh, matPlankDecal, [L.plankW * 0.56, 0.072 * S], {
    face: '+z',
    offsetUV: [0, L.plankH * 0.36],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Top Recessed Primer Cup & Hinged Brass Cap (lid_pivot)
  const primerCupGeo = makeRecessedPanel(L.primerW, L.primerH, L.primerD, 0.018 * S, L.primerH * 0.66, 0.008 * S, { upAxis: '+y' });
  const primerCup = markNamedPart(makeMesh('petard_primer_cup', primerCupGeo, matBrass));
  primerCup.position.set(0, L.primerCenterY, L.primerCenterZ);
  animGroup.add(primerCup);
  primerCupGeo.dispose();

  const primerGlowGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(L.primerW * 0.28, L.primerW * 0.32, 0.018 * S, 8)));
  const primerGlow = makeMesh('petard_primer_charge', primerGlowGeo, matEmber, false);
  primerGlow.position.set(0, L.primerCenterY + 0.006 * S, L.primerCenterZ);
  animGroup.add(primerGlow);
  primerGlowGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.capHingeY, L.capHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const hingePinGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, L.primerW * 0.82, 8);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  const hingePin = makeMesh('petard_lid_hinge_pin', hingePinGeo, matIron);
  lidOffset.add(hingePin);
  hingePinGeo.dispose();

  const capGeo = makeVaultedChestBox(L.primerW * 1.02, L.primerW * 0.96, 0.024 * S, L.primerD * 1.02, L.primerD * 0.96, 0.024 * S, {
    hollow: true,
    wallThickness: 0.014 * S
  });
  const capMesh = markNamedPart(makeMesh('petard_primer_lid', capGeo, matBrass));
  capMesh.position.set(0, 0.012 * S, L.primerD * 0.48);
  lidOffset.add(capMesh);
  capGeo.dispose();

  const capLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.036 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const capLatch = makeMesh('petard_lid_latch', capLatchGeo, matIron);
  capLatch.position.set(0, -0.004 * S, L.primerD * 0.98);
  lidOffset.add(capLatch);
  capLatchGeo.dispose();

  // 4. Braided Slow-Match Fuse & Glowing Ember Core (core_pivot)
  const grommetGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.024 * S, 0.016 * S], [0.018 * S, 0.028 * S], [0, 0.028 * S]
  ], 12);
  const grommet = makeMesh('petard_fuse_grommet', grommetGeo, matBrass);
  grommet.rotation.set(0.35, 0, -0.85);
  grommet.position.set(L.rBellNose * 0.78, L.bellCenterY + L.rBellNose * 0.56, L.bellNoseZ - 0.055 * S);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const fusePoints = [
    [L.rBellNose * 0.72, L.bellCenterY + L.rBellNose * 0.52, L.bellNoseZ - 0.055 * S],
    [L.rBellNose * 1.06, L.bellCenterY + L.rBellNose * 0.78, L.bellNoseZ - 0.01 * S],
    [L.rBellNose * 1.16 + 0.035 * S, L.bellCenterY + L.rBellMid * 0.36, L.bellNoseZ + 0.055 * S],
    [L.emberX - 0.022 * S, L.emberY - 0.025 * S, L.emberZ - 0.025 * S],
    [L.emberX, L.emberY, L.emberZ]
  ];
  const fuseGeo = makeTaperedTube(fusePoints, [L.rFuse * 1.15, L.rFuse, L.rFuse * 0.96, L.rFuse * 0.92, L.rFuse * 0.85], {
    tubularSeg: 20,
    radialSeg: 8,
    capEnds: true
  });
  const fuseMesh = markNamedPart(makeMesh('petard_braided_fuse', fuseGeo, matRope));
  animGroup.add(fuseMesh);
  fuseGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.emberX, L.emberY, L.emberZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.8 }
  }));
  const emberCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rEmber, 0)));
  const emberCore = markNamedPart(makeMesh('petard_fuse_ember', emberCoreGeo, matEmber, false));
  corePivot.add(emberCore);
  emberCoreGeo.dispose();

  const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rEmber * 0.42, 0)));
  for (const [spIdx, spx, spy, spz] of [
    [1, 0.018, 0.016, 0.010],
    [2, -0.014, 0.022, -0.008],
    [3, 0.008, -0.016, 0.018]
  ]) {
    const spark = makeMesh(`petard_ember_spark_${spIdx}`, sparkGeo, matEmber, false);
    spark.position.set(spx * S, spy * S, spz * S);
    spark.rotation.set(0.4 * spIdx, 0.8 * spIdx, 0.2 * spIdx);
    corePivot.add(spark);
  }
  sparkGeo.dispose();

  // 5. Optional Side Booster Canisters (Structure Knob: hasSideBoosters)
  if (L.hasSideBoosters) {
    const boosterProfile = [
      [0, 0],
      [L.rBooster * 0.92, 0],
      [L.rBooster, 0.018 * S],
      [L.rBooster, L.boosterLen - 0.018 * S],
      [L.rBooster * 0.92, L.boosterLen],
      [0, L.boosterLen]
    ];
    const boosterGeo = makeLatheProfile(boosterProfile, 14);
    const boosterStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBooster * 2.25, 0.024 * S, L.rBooster * 2.15, 0.005 * S, 1, 2.6));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const canister = markNamedPart(makeMesh(`petard_booster_canister_${tag}`, boosterGeo, matIron));
      canister.position.set(sx * L.boosterX, L.boosterY - L.boosterLen * 0.5, L.boosterZ);
      canister.rotation.z = (rand() - 0.5) * 0.04;
      animGroup.add(canister);

      for (const [stIdx, stY] of [[1, -0.065 * S], [2, 0.065 * S]]) {
        const strap = makeMesh(`petard_booster_strap_${tag}_${stIdx}`, boosterStrapGeo, matBrass);
        strap.position.set(sx * L.boosterX, L.boosterY + stY, L.boosterZ - 0.012 * S);
        animGroup.add(strap);
      }

      const jumperGeo = makeTaperedTube([
        [sx * L.boosterX, L.boosterY + L.boosterLen * 0.45, L.boosterZ],
        [sx * (L.boosterX * 0.72), L.boosterY + L.boosterLen * 0.62, L.boosterZ + 0.035 * S],
        [sx * (L.rBellBase * 0.78), L.bellCenterY + 0.04 * S, L.bellStartZ + 0.11 * S]
      ], 0.0075 * S, { tubularSeg: 10, radialSeg: 6, capEnds: true });
      const jumper = makeMesh(`petard_booster_jumper_${tag}`, jumperGeo, matRope);
      animGroup.add(jumper);
      jumperGeo.dispose();
    }
    boosterGeo.dispose();
    boosterStrapGeo.dispose();
  }

  // 6. Top Forged Gate-Hanging Hook & Lifting Shackle
  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.036 * S, L.plankD + 0.018 * S, 0.008 * S, 1, 2.8));
  const topCap = markNamedPart(makeMesh('petard_top_bolster', topCapGeo, matIron));
  topCap.position.set(0, L.plankBottomY + L.plankH + 0.006 * S, L.plankCenterZ);
  animGroup.add(topCap);
  topCapGeo.dispose();

  const hookGeo = makeTaperedTube([
    [0, L.plankBottomY + L.plankH + 0.005 * S, L.plankCenterZ],
    [0, L.plankBottomY + L.plankH + 0.105 * S, L.plankCenterZ - 0.015 * S],
    [0, L.plankBottomY + L.plankH + 0.125 * S, L.plankBackZ - 0.055 * S],
    [0, L.plankBottomY + L.plankH + 0.055 * S, L.plankBackZ - 0.095 * S]
  ], [0.018 * S, 0.016 * S, 0.014 * S, 0.009 * S], { tubularSeg: 14, radialSeg: 8, capEnds: true });
  const gateHook = markNamedPart(makeMesh('petard_gate_hook', hookGeo, matIron));
  animGroup.add(gateHook);
  hookGeo.dispose();

  const topRing = makeMesh('petard_lifting_ring', new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 16), matBrass);
  topRing.position.set(0, L.plankBottomY + L.plankH + 0.048 * S, L.plankCenterZ + 0.022 * S);
  animGroup.add(topRing);

  // 7. Back-3/4 Polish: Rear Forged X-Braces, Breaching Studs & Ordnance Plate
  const xSpan = L.plankW * 0.36;
  const ySpan = L.plankH * 0.34;
  makeStrutBetween(
    'petard_rear_xbrace_1',
    [-xSpan, L.plankCenterY - ySpan, L.plankBackZ - 0.008 * S],
    [xSpan, L.plankCenterY + ySpan, L.plankBackZ - 0.008 * S],
    0.014 * S,
    matIron,
    { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'petard_rear_xbrace_2',
    [xSpan, L.plankCenterY - ySpan, L.plankBackZ - 0.022 * S],
    [-xSpan, L.plankCenterY + ySpan, L.plankBackZ - 0.022 * S],
    0.014 * S,
    matIron,
    { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
  );

  const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.020 * S, 0.036 * S, 4)));
  studGeo.rotateX(-Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const stud = makeMesh(`petard_rear_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, studGeo, matIron);
      stud.position.set(sx * (L.plankW * 0.34), L.plankCenterY + sy * (L.plankH * 0.32), L.plankBackZ - 0.014 * S);
      animGroup.add(stud);
    }
  }
  studGeo.dispose();

  const rearPlateGeo = makeRecessedPanel(0.16 * S, 0.085 * S, 0.022 * S, 0.014 * S, 0.008 * S, 0.005 * S, { upAxis: '-z' });
  const rearPlate = markNamedPart(makeMesh('petard_rear_ordnance_plate', rearPlateGeo, matBrass));
  rearPlate.position.set(0, L.plankCenterY, L.plankBackZ - 0.026 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();
  rivetGeo.dispose();

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.primerCenterY + 0.018 * S, L.primerCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.048 * S, L.primerD * 0.48], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider(animGroup, {
    name: 'col_petard_body',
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