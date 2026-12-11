// Asset: padlock_heavy | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Primary: tapered cast-iron body + forged U-shackle; Secondary: armored shroud, bands, side latch; Tertiary: escutcheon, rivets, decals

export const meta = {
  id: 'padlock_heavy',
  name: 'Heavy Padlock',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'lockable_prop', 'interactive_mechanism', 'customizable_colorway'],
  sceneTags: ['dungeon', 'padlock', 'lock', 'security', 'heavy', 'iron', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the shackle arch for hanging tags, chains, or small props',
    interior_socket: 'Front keyhole interface for dungeon keys or unlock VFX',
    slot_1: 'Rear forged staple ring for mounting chains or security tethers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'brass_vault', 'arcane_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.24,
      max: 0.38,
      step: 0.02
    },
    hasShackleGuard: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Forged Iron Padlock',
      values: { colorway: 'forged_iron', accentColor: '', bodyWidth: 0.30, hasShackleGuard: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Brass Lock',
      values: { colorway: 'brass_vault', accentColor: '', bodyWidth: 0.24, hasShackleGuard: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Unlocked Fortress Lock',
      values: { colorway: 'forged_iron', accentColor: '', bodyWidth: 0.38, hasShackleGuard: true, openAmount: 0.8, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Arcane Vault Lock',
      values: { colorway: 'arcane_obsidian', accentColor: '#00E5FF', bodyWidth: 0.32, hasShackleGuard: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Brass Lock',
      values: { colorway: 'brass_vault', accentColor: '#FF9E2C', bodyWidth: 0.34, hasShackleGuard: false, openAmount: 0.4, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'dungeon_iron_key',
    'heavy_iron_chain',
    'fortified_vault_door',
    'stylized_treasure_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'brass_vault', 'arcane_obsidian'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.24, 0.38, 0.30);
  const hasShackleGuard = options.hasShackleGuard !== undefined ? Boolean(options.hasShackleGuard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasShackleGuard, openAmount, nightMode, scale: scaleVal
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
    forged_iron:     { body: '#3F4752', trim: '#D4A24C', shackle: '#B8C4D0', bumper: '#282D34', rune: '#FF9E2C', plaqueBg: '#2A2F38', plaqueFg: '#E6B84C' },
    brass_vault:     { body: '#8A6434', trim: '#E5B852', shackle: '#C4CDD6', bumper: '#3A2A1E', rune: '#3FB950', plaqueBg: '#3D2A18', plaqueFg: '#F5D076' },
    arcane_obsidian: { body: '#2C303D', trim: '#8F9BB0', shackle: '#A8B6C8', bumper: '#1B1E26', rune: '#00E5FF', plaqueBg: '#1D2230', plaqueFg: '#7CE8FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const bodyH = 0.28 * S;
  const bodyD = 0.135 * S;
  const bumperH = 0.028 * S;
  const bodyCenterY = bumperH + bodyH * 0.5;
  const bodyTopY = bumperH + bodyH;
  const collarH = 0.018 * S;
  const shackleSpanX = bodyW * 0.29;
  const rShackle = 0.023 * S;
  const shackleLegH = 0.095 * S;
  const shackleArchH = shackleLegH + shackleSpanX;
  const shackleLift = 0.058 * S;
  const guardH = 0.068 * S;
  const frontFaceZ = bodyD * 0.5 * 1.035;
  const rRivet = 0.0085 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, bumperH, bodyCenterY, bodyTopY,
    collarH, shackleSpanX, rShackle, shackleLegH, shackleArchH,
    shackleLift, guardH, frontFaceZ, rRivet
  });

  const matBody = makeMat('mat_padlock_body', 'primary_surface', {
    color: pal.body, roughness: 0.56, metalness: 0.48, hdrMetalness: 0.78,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_padlock_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal', weathering: 'subtle'
  });
  const matShackle = makeMat('mat_padlock_shackle', 'metal_hardware', {
    color: pal.shackle, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBumper = makeMat('mat_padlock_bumper', 'secondary_trim', {
    color: pal.bumper, roughness: 0.82, metalness: 0.04, microKind: 'rubber'
  });
  const matDarkBore = makeMat('mat_padlock_bore', 'secondary_trim', {
    color: '#14171C', roughness: 0.90, metalness: 0.02
  });
  const matRune = makeMat('mat_padlock_rune', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.18,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_padlock_body) matByName.mat_padlock_body.color.set(p.body);
    if (matByName.mat_padlock_trim) matByName.mat_padlock_trim.color.set(p.trim);
    if (matByName.mat_padlock_shackle) matByName.mat_padlock_shackle.color.set(p.shackle);
    if (matByName.mat_padlock_bumper) matByName.mat_padlock_bumper.color.set(p.bumper);
    if (matByName.mat_padlock_rune) {
      matByName.mat_padlock_rune.color.set(gHex);
      setDayEmissive(matByName.mat_padlock_rune, gHex, 0.18);
      setNightEmissive(matByName.mat_padlock_rune, gHex, 1.35);
    }
  });

  // Primary: Tapered heavy padlock body + bottom armor bumper + top shoulder collar
  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW, L.bodyH, L.bodyD, 0.022 * S,
    { segments: 3, smoothness: 2.45, taper: 1.07, taperAnchor: 'bottom' }
  ));
  const bodyMesh = markNamedPart(makeMesh('padlock_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW * 1.02, L.bumperH + 0.008 * S, L.bodyD * 1.04, 0.010 * S,
    { segments: 2, smoothness: 2.6, taper: 0.96, taperAnchor: 'top' }
  ));
  const bumperMesh = markNamedPart(makeMesh('padlock_bottom_bumper', bumperGeo, matBumper));
  bumperMesh.position.set(0, (L.bumperH + 0.008 * S) * 0.5, 0);
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW * 1.05, 0.022 * S, L.bodyD * 1.04, 0.009 * S,
    { segments: 2, smoothness: 2.5 }
  ));
  const topCap = markNamedPart(makeMesh('padlock_top_collar', topCapGeo, matTrim));
  topCap.position.set(0, L.bodyTopY - 0.004 * S, 0);
  animGroup.add(topCap);
  topCapGeo.dispose();

  // Sculpted watertight shackle port collars on top shoulder
  const rCollarOut = L.rShackle + 0.014 * S;
  const collarProfile = [
    [0, -0.008 * S],
    [rCollarOut * 1.08, -0.008 * S],
    [rCollarOut * 1.04, L.collarH * 0.45],
    [rCollarOut * 0.90, L.collarH],
    [0, L.collarH]
  ];
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile(collarProfile, 16));
  const boreCapGeo = new THREE.CylinderGeometry(L.rShackle * 1.04, L.rShackle * 1.04, 0.006 * S, 12);
  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const col = makeMesh(`padlock_shackle_collar_${sideTag}`, collarGeo, matTrim);
    col.position.set(sx * L.shackleSpanX, L.bodyTopY, 0);
    animGroup.add(col);

    const bore = makeMesh(`padlock_shackle_bore_${sideTag}`, boreCapGeo, matDarkBore, false);
    bore.position.set(sx * L.shackleSpanX, L.bodyTopY + L.collarH - 0.001 * S, 0);
    animGroup.add(bore);
  }
  collarGeo.dispose();
  boreCapGeo.dispose();

  // Secondary: Wrap-around armor bands, corner brackets, and 1.5x domed rivets
  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW * 1.09, 0.026 * S, L.bodyD * 1.11, 0.007 * S, { segments: 2, smoothness: 2.6 }
  ));
  for (const [bTag, by] of [['top', L.bumperH + L.bodyH * 0.78], ['bot', L.bumperH + L.bodyH * 0.20]]) {
    const band = makeMesh(`padlock_band_${bTag}`, bandGeo, matTrim);
    band.position.set(0, by, 0);
    animGroup.add(band);
  }
  bandGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.028 * S, L.bodyH * 0.76, 0.028 * S, 0.007 * S, { segments: 2, smoothness: 2.6 }
  ));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cName = `padlock_corner_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`;
      const corner = makeMesh(cName, cornerGeo, matBumper);
      corner.position.set(sx * (L.bodyW * 0.51), L.bodyCenterY, sz * (L.bodyD * 0.50));
      animGroup.add(corner);

      for (const [ryTag, ry] of [['t', L.bumperH + L.bodyH * 0.78], ['b', L.bumperH + L.bodyH * 0.20]]) {
        const rivet = makeMesh(`padlock_rivet_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}_${ryTag}`, rivetGeo, matShackle);
        rivet.position.set(sx * (L.bodyW * 0.42), ry, sz * (L.bodyD * 0.555));
        animGroup.add(rivet);
      }
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Front recessed keyhole housing, beveled escutcheon, keyhole cavity, glowing rune gem & brand plaque
  const frontRecessGeo = makeRecessedPanel(
    L.bodyW * 0.58, L.bodyH * 0.46, 0.024 * S, 0.016 * S, 0.014 * S, 0.005 * S, { face: '+z' }
  );
  const frontRecess = markNamedPart(makeMesh('padlock_front_recess', frontRecessGeo, matBumper));
  frontRecess.position.set(0, L.bumperH + L.bodyH * 0.52, L.frontFaceZ + 0.008 * S);
  animGroup.add(frontRecess);
  frontRecessGeo.dispose();

  const escPts = [
    [-0.044 * S, 0.046 * S], [0.044 * S, 0.046 * S],
    [0.052 * S, 0.008 * S], [0.036 * S, -0.048 * S],
    [0, -0.062 * S], [-0.036 * S, -0.048 * S],
    [-0.052 * S, 0.008 * S]
  ];
  const escGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    escPts, 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }
  ));
  const escMesh = markNamedPart(makeMesh('padlock_escutcheon', escGeo, matTrim));
  escMesh.position.set(0, L.bumperH + L.bodyH * 0.52, L.frontFaceZ + 0.013 * S);
  animGroup.add(escMesh);
  escGeo.dispose();

  const keyBoreGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.010 * S, 12);
  const keyBore = makeMesh('padlock_keyhole_bore', keyBoreGeo, matDarkBore, false);
  keyBore.rotation.x = Math.PI * 0.5;
  keyBore.position.set(0, L.bumperH + L.bodyH * 0.545, L.frontFaceZ + 0.020 * S);
  animGroup.add(keyBore);
  keyBoreGeo.dispose();

  const keySlotPts = [
    [-0.007 * S, 0.004 * S], [0.007 * S, 0.004 * S],
    [0.012 * S, -0.034 * S], [-0.012 * S, -0.034 * S]
  ];
  const keySlotGeo = makeBeveledExtrude(keySlotPts, 0.008 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 });
  const keySlot = makeMesh('padlock_keyhole_slot', keySlotGeo, matDarkBore, false);
  keySlot.position.set(0, L.bumperH + L.bodyH * 0.535, L.frontFaceZ + 0.020 * S);
  animGroup.add(keySlot);
  keySlotGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
  const statusGem = markNamedPart(makeMesh('padlock_status_gem', gemGeo, matRune, false));
  statusGem.position.set(0, L.bumperH + L.bodyH * 0.78, L.bodyD * 0.555 + 0.010 * S);
  animGroup.add(statusGem);
  gemGeo.dispose();

  const matFrontPlaque = makeCanvasDecal('mat_padlock_front_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plaqueBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.plaqueFg;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.plaqueFg;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FORTRESS', w * 0.5, h * 0.38, w - 32);
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('GRADE-8 HEAVY', w * 0.5, h * 0.72, w - 32);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25 });

  mountSurfaceDecal('padlock_front_plaque', bodyMesh, matFrontPlaque, [L.bodyW * 0.56, 0.044 * S], {
    face: '+z',
    offsetUV: [0, -L.bodyH * 0.30],
    surfaceOffset: 0.012 * S,
    parent: animGroup
  });

  // Back-3/4 polish: recessed serial plate + forged rear chain staple
  const rearRecessGeo = makeRecessedPanel(
    L.bodyW * 0.58, L.bodyH * 0.32, 0.022 * S, 0.014 * S, 0.012 * S, 0.004 * S, { face: '-z' }
  );
  const rearRecess = makeMesh('padlock_rear_recess', rearRecessGeo, matBumper);
  rearRecess.position.set(0, L.bumperH + L.bodyH * 0.50, -(L.frontFaceZ + 0.007 * S));
  animGroup.add(rearRecess);
  rearRecessGeo.dispose();

  const matRearSerial = makeCanvasDecal('mat_padlock_rear_serial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22262E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA6B8';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D8E0EB';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SER #884-HV', w * 0.5, h * 0.5, w - 28);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.22 });

  mountSurfaceDecal('padlock_rear_plaque', rearRecess, matRearSerial, [L.bodyW * 0.46, L.bodyH * 0.22], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.012 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const staplePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.058 * S, 0.018 * S, 0.005 * S, 2, 2.5));
  const staplePlate = makeMesh('padlock_rear_staple_plate', staplePlateGeo, matTrim);
  staplePlate.position.set(0, L.bumperH + L.bodyH * 0.20, -(L.bodyD * 0.555));
  animGroup.add(staplePlate);
  staplePlateGeo.dispose();

  const stapleRingGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 8, 14);
  const stapleRing = makeMesh('padlock_rear_staple', stapleRingGeo, matShackle);
  stapleRing.rotation.y = Math.PI * 0.5;
  stapleRing.position.set(0, L.bumperH + L.bodyH * 0.20, -(L.bodyD * 0.555 + 0.018 * S));
  animGroup.add(stapleRing);
  stapleRingGeo.dispose();

  // Structure knob: Armored side shackle shrouds + hex bolts
  if (hasShackleGuard) {
    const guardPts = [
      [-0.018 * S, -0.012 * S],
      [0.028 * S, -0.012 * S],
      [0.024 * S, L.guardH * 0.72],
      [0.006 * S, L.guardH],
      [-0.018 * S, L.guardH * 0.92]
    ];
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      guardPts, L.bodyD * 0.88, 0.007 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }
    ));
    const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.016 * S, 6);
    for (const [gTag, sx] of [['l', -1], ['r', 1]]) {
      const guard = markNamedPart(makeMesh(`padlock_guard_${gTag}`, guardGeo, matBody));
      guard.position.set(sx * (L.bodyW * 0.44), L.bodyTopY, 0);
      if (sx < 0) guard.rotation.y = Math.PI;
      animGroup.add(guard);

      const bolt = makeMesh(`padlock_guard_bolt_${gTag}`, boltGeo, matTrim);
      bolt.rotation.z = Math.PI * 0.5;
      bolt.position.set(sx * (L.bodyW * 0.44 + 0.026 * S), L.bodyTopY + L.guardH * 0.45, 0);
      animGroup.add(bolt);
    }
    guardGeo.dispose();
    boltGeo.dispose();
  }

  // Hinge mechanism baseline joint: side security release lever (lever_pivot)
  const leverBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.056 * S, 0.044 * S, 0.006 * S, 2, 2.6));
  const leverBase = makeMesh('padlock_lever_base', leverBaseGeo, matTrim);
  leverBase.position.set(L.bodyW * 0.52, L.bodyCenterY, 0);
  animGroup.add(leverBase);
  leverBaseGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.bodyW * 0.535, L.bodyCenterY, 0], {
    role: 'release_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 0.78, 0, 0] });

  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.054 * S, 0.018 * S, 0.005 * S, 2, 2.5));
  const leverArm = makeMesh('padlock_lever_arm', leverArmGeo, matShackle);
  leverArm.position.set(0.010 * S, 0.022 * S, 0);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverKnobGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
  const leverKnob = makeMesh('padlock_lever_knob', leverKnobGeo, matRune, false);
  leverKnob.position.set(0.012 * S, 0.050 * S, 0);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // Articulated popping & swinging forged shackle (prismatic lift -> yaw swing)
  const shackleLiftPivot = markNamedPart(mountPivotAtLocal('shackle_lift_pivot', animGroup, [-L.shackleSpanX, L.bodyTopY, 0], {
    role: 'shackle_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.shackleLift] },
    slideAxis: [0, 1, 0],
    defaultOpenRatio: openAmount
  }));
  const shackleLiftOffset = makeOffsetGroup(shackleLiftPivot, 'shackle_lift_offset', { pos: [0, openAmount * L.shackleLift, 0] });

  const shackleSwingPivot = markNamedPart(mountPivotAtLocal('shackle_swing_pivot', shackleLiftOffset, [0, 0, 0], {
    role: 'shackle_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 115] },
    defaultOpenRatio: openAmount
  }));
  const shackleSwingOffset = makeOffsetGroup(shackleSwingPivot, 'shackle_swing_offset', { rot: [0, openAmount * 1.45, 0] });

  const shacklePts = [
    [0, -0.088 * S, 0],
    [0, 0, 0],
    [0, L.shackleLegH, 0]
  ];
  const archSteps = 12;
  for (let i = 1; i <= archSteps; i++) {
    const ang = Math.PI - (i / archSteps) * Math.PI;
    shacklePts.push([
      L.shackleSpanX + Math.cos(ang) * L.shackleSpanX,
      L.shackleLegH + Math.sin(ang) * L.shackleSpanX,
      0
    ]);
  }
  shacklePts.push([L.shackleSpanX * 2, 0.010 * S, 0]);
  shacklePts.push([L.shackleSpanX * 2, -0.030 * S, 0]);

  const shackleGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    shacklePts, L.rShackle, 28, 12, { profile: 'round', capEnds: true }
  ));
  const shackleMesh = markNamedPart(makeMesh('padlock_shackle', shackleGeo, matShackle));
  shackleSwingOffset.add(shackleMesh);
  shackleGeo.dispose();

  const notchRingGeo = new THREE.TorusGeometry(L.rShackle * 0.96, 0.004 * S, 6, 12);
  const notchRing = makeMesh('padlock_shackle_notch', notchRingGeo, matDarkBore, false);
  notchRing.rotation.x = Math.PI * 0.5;
  notchRing.position.set(L.shackleSpanX * 2, -0.012 * S, 0);
  shackleSwingOffset.add(notchRing);
  notchRingGeo.dispose();

  // Strongly-bound sockets & analytical colliders
  addSocket('top_stack', shackleSwingOffset, [L.shackleSpanX, L.shackleArchH + L.rShackle, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.bumperH + L.bodyH * 0.52, L.frontFaceZ + 0.024 * S], [0, 0, 0], {
    accepts: ['pickup', 'tool', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.bumperH + L.bodyH * 0.20, -(L.bodyD * 0.555 + 0.038 * S)], [0, Math.PI, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(bodyMesh, {
    name: 'col_padlock_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(shackleMesh, {
    name: 'col_padlock_shackle',
    type: 'box',
    parentNode: shackleSwingOffset,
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