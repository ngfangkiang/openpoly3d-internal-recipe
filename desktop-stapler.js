// Asset: desktop_stapler | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'desktop_stapler',
  name: 'Classic Desktop Stapler',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'hinged_mechanism', 'customizable_colorway'],
  sceneTags: ['office', 'desk', 'stapler', 'stationery', 'retro', 'prop', 'mechanical'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the open staple magazine channel for spare staple strip pickups',
    top_stack: 'Top striking pad of the hinged stapler arm for small props or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_swing',
      options: ['crimson_swing', 'mint_vintage', 'matte_charcoal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyLength: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.48,
      step: 0.02
    },
    hasStapleStrip: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Desk Stapler',
      values: { colorway: 'crimson_swing', accentColor: '', bodyLength: 0.36, hasStapleStrip: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Empty Stapler',
      values: { colorway: 'mint_vintage', accentColor: '', bodyLength: 0.28, hasStapleStrip: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy-Duty Loaded Stapler',
      values: { colorway: 'matte_charcoal', accentColor: '', bodyLength: 0.48, hasStapleStrip: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Open Reload Mode',
      values: { colorway: 'crimson_swing', accentColor: '#00E5FF', bodyLength: 0.38, hasStapleStrip: true, openAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long Vintage Empty',
      values: { colorway: 'mint_vintage', accentColor: '#FF9E2C', bodyLength: 0.44, hasStapleStrip: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'desk_tape_dispenser',
    'mechanical_pencil_cup',
    'retro_desk_lamp',
    'stack_of_office_folders'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_swing', 'mint_vintage', 'matte_charcoal'], 'crimson_swing');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyLength = clamp(options.bodyLength, 0.28, 0.48, 0.36);
  const hasStapleStrip = options.hasStapleStrip !== undefined ? Boolean(options.hasStapleStrip) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyLength, hasStapleStrip, openAmount, nightMode, scale: scaleVal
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
    crimson_swing:  { body: '#C93B4B', rubber: '#2E333B', steel: '#B8C4D0', brass: '#D4A24C', darkMetal: '#3A414A', jewel: '#FF9E2C' },
    mint_vintage:   { body: '#5BB5A2', rubber: '#343B44', steel: '#C8D2DC', brass: '#D9A74A', darkMetal: '#434C56', jewel: '#FF3B6B' },
    matte_charcoal: { body: '#3D434D', rubber: '#23272E', steel: '#A6B2BE', brass: '#D4A24C', darkMetal: '#2E343D', jewel: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_swing;
  const jewelHex = resolveHex(accentColor, pal.jewel);

  const S = scaleVal;
  const baseL = bodyLength * S;
  const baseW = 0.094 * S;
  const padH = 0.014 * S;
  const baseDeckH = 0.028 * S;
  const baseTopY = padH + baseDeckH - 0.003 * S;
  const anvilW = baseW * 0.62;
  const anvilH = 0.008 * S;
  const anvilL = 0.072 * S;
  const anvilZ = baseL * 0.34;
  const hingeZ = -baseL * 0.41;
  const hingeY = baseTopY + 0.064 * S;
  const magW = baseW * 0.68;
  const magH = 0.030 * S;
  const magL = baseL * 0.75;
  const magY = baseTopY + 0.022 * S + magH * 0.5;
  const magZ = hingeZ + 0.016 * S + magL * 0.5;
  const armLen = baseL * 0.85;
  const armW = baseW * 0.82;
  const earThick = 0.012 * S;
  const rHingePin = 0.0075 * S;
  const rRivet = 0.0055 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, baseL, baseW, padH, baseDeckH, baseTopY,
    anvilW, anvilH, anvilL, anvilZ,
    hingeZ, hingeY, magW, magH, magL, magY, magZ,
    armLen, armW, earThick, rHingePin, rRivet, smoothness,
    hasStapleStrip
  });

  const matBody = makeMat('mat_stapler_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.08,
    clearcoat: 0.22, clearcoatRoughness: 0.28,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matRubber = makeMat('mat_stapler_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_stapler_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_stapler_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
  });
  const matDarkMetal = makeMat('mat_stapler_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matJewel = makeMat('mat_stapler_jewel', 'emissive_core', {
    color: jewelHex, roughness: 0.12, metalness: 0.15,
    emissive: jewelHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: jewelHex, dayEmissiveIntensity: 0.16,
    nightEmissive: jewelHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_swing;
    const jHex = rHex(applied.accentColor, p.jewel);
    if (matByName.mat_stapler_body) matByName.mat_stapler_body.color.set(p.body);
    if (matByName.mat_stapler_rubber) matByName.mat_stapler_rubber.color.set(p.rubber);
    if (matByName.mat_stapler_steel) matByName.mat_stapler_steel.color.set(p.steel);
    if (matByName.mat_stapler_brass) matByName.mat_stapler_brass.color.set(p.brass);
    if (matByName.mat_stapler_dark_metal) matByName.mat_stapler_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_stapler_jewel) {
      matByName.mat_stapler_jewel.color.set(jHex);
      setDayEmissive(matByName.mat_stapler_jewel, jHex, 0.16);
      setNightEmissive(matByName.mat_stapler_jewel, jHex, 1.35);
    }
  });

  // 1. Non-slip rubber base pad + side grip ribs
  const padGeo = makeRoundedBox(L.baseW * 1.04, L.padH, L.baseL * 1.02, 0.005 * S, 2, L.smoothness);
  const padMesh = markNamedPart(makeMesh('stapler_rubber_pad', padGeo, matRubber));
  padMesh.position.set(0, L.padH * 0.5, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  const gripRibGeo = makeRoundedBox(0.006 * S, L.padH * 0.62, L.baseL * 0.24, 0.002 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const [ri, rz] of [[1, -L.baseL * 0.22], [2, L.baseL * 0.22]]) {
      const rib = makeMesh(`stapler_pad_rib_${sx > 0 ? 'l' : 'r'}_${ri}`, gripRibGeo, matRubber);
      rib.position.set(sx * (L.baseW * 0.52 + 0.001 * S), L.padH * 0.46, rz);
      animGroup.add(rib);
    }
  }
  gripRibGeo.dispose();

  // 2. Sculpted cast-metal lower base chassis + front nose taper
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseDeckH, L.baseL, 0.009 * S, 2, L.smoothness, 0.94));
  const baseMesh = markNamedPart(makeMesh('stapler_base_chassis', baseGeo, matBody));
  baseMesh.position.set(0, L.padH + L.baseDeckH * 0.5 - 0.003 * S, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const noseLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.84, L.baseDeckH * 0.56, 0.032 * S, 0.006 * S, 2, 2.4));
  const noseLip = makeMesh('stapler_base_nose', noseLipGeo, matBody);
  noseLip.position.set(0, L.padH + L.baseDeckH * 0.34, L.baseL * 0.5 + 0.004 * S);
  animGroup.add(noseLip);
  noseLipGeo.dispose();

  // 3. Brushed steel anvil plate + twin crimping grooves + selector pin
  const anvilGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.anvilW, L.anvilH, L.anvilL, 0.003 * S, 2, 2.6));
  const anvilMesh = markNamedPart(makeMesh('stapler_anvil_plate', anvilGeo, matSteel));
  anvilMesh.position.set(0, L.baseTopY + L.anvilH * 0.5 - 0.002 * S, L.anvilZ);
  animGroup.add(anvilMesh);
  anvilGeo.dispose();

  const grooveGeo = makeRoundedBox(0.011 * S, 0.003 * S, 0.022 * S, 0.001 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const groove = makeMesh(`stapler_anvil_groove_${sx > 0 ? 'l' : 'r'}`, grooveGeo, matDarkMetal);
    groove.position.set(sx * 0.013 * S, L.baseTopY + L.anvilH - 0.0015 * S, L.anvilZ + 0.006 * S);
    animGroup.add(groove);
  }
  grooveGeo.dispose();

  const anvilPinGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.004 * S, 10);
  const anvilPin = makeMesh('stapler_anvil_selector', anvilPinGeo, matBrass);
  anvilPin.position.set(0, L.baseTopY + L.anvilH - 0.001 * S, L.anvilZ - 0.018 * S);
  animGroup.add(anvilPin);
  anvilPinGeo.dispose();

  // 4. Rear hinge clevis ears, buttress, brass axle pin & built-in staple remover tail
  const earH = (L.hingeY - L.baseTopY) + 0.026 * S;
  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.earThick, earH, 0.044 * S, 0.005 * S, 2, 2.4));
  const earX = L.armW * 0.5 + L.earThick * 0.5 + 0.003 * S;
  for (const sx of [-1, 1]) {
    const ear = makeMesh(`stapler_hinge_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matBody);
    ear.position.set(sx * earX, L.baseTopY - 0.006 * S + earH * 0.5, L.hingeZ);
    animGroup.add(ear);
  }
  earGeo.dispose();

  const buttressH = (L.hingeY - L.baseTopY) - 0.026 * S;
  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(earX * 2 - L.earThick * 0.4, buttressH, 0.032 * S, 0.005 * S, 2, 2.4));
  const buttress = makeMesh('stapler_rear_buttress', buttressGeo, matDarkMetal);
  buttress.position.set(0, L.baseTopY - 0.004 * S + buttressH * 0.5, L.hingeZ - 0.006 * S);
  animGroup.add(buttress);
  buttressGeo.dispose();

  const tailGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.026 * S, 0], [0.026 * S, 0], [0.020 * S, 0.036 * S], [-0.020 * S, 0.036 * S]],
    0.007 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const tailLip = markNamedPart(makeMesh('stapler_rear_tail_lip', tailGeo, matSteel));
  tailLip.rotation.x = -Math.PI * 0.44;
  tailLip.position.set(0, L.baseTopY - 0.010 * S, -L.baseL * 0.46);
  animGroup.add(tailLip);
  tailGeo.dispose();

  const pinLen = earX * 2 + L.earThick + 0.012 * S;
  const pinGeo = new THREE.CylinderGeometry(L.rHingePin, L.rHingePin, pinLen, 12);
  const hingePin = markNamedPart(makeMesh('stapler_hinge_pin', pinGeo, matBrass));
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(hingePin);
  pinGeo.dispose();

  const capGeo = new THREE.SphereGeometry(L.rHingePin * 1.18, 10, 8);
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`stapler_hinge_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
    cap.position.set(sx * (pinLen * 0.5), L.hingeY, L.hingeZ);
    animGroup.add(cap);
  }
  capGeo.dispose();

  // 5. Hollow steel staple magazine channel + leaf spring + internal pusher & staple strip
  const magGeo = makeRecessedPanel(L.magW, L.magH, L.magL, 0.008 * S, L.magH * 0.72, 0.003 * S, { upAxis: '+y' });
  const magMesh = markNamedPart(makeMesh('stapler_magazine_channel', magGeo, matSteel));
  magMesh.position.set(0, L.magY, L.magZ);
  animGroup.add(magMesh);
  magGeo.dispose();

  const leafSpring = makeStrutBetween(
    'stapler_leaf_spring',
    [0, L.baseTopY - 0.004 * S, -L.baseL * 0.16],
    [0, L.magY - L.magH * 0.5 + 0.004 * S, L.baseL * 0.08],
    [0.007 * S, 0.005 * S],
    matDarkMetal,
    { embed: 0.004 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(leafSpring);

  const guideRodGeo = new THREE.CylinderGeometry(0.0035 * S, 0.0035 * S, L.magL * 0.86, 8);
  const guideRod = makeMesh('stapler_guide_rod', guideRodGeo, matDarkMetal);
  guideRod.rotation.x = Math.PI * 0.5;
  guideRod.position.set(0, L.magY - L.magH * 0.10, L.magZ);
  animGroup.add(guideRod);
  guideRodGeo.dispose();

  const pusherGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.magW - 0.022 * S, L.magH * 0.52, 0.024 * S, 0.003 * S, 1, 2.4));
  const pusherMesh = markNamedPart(makeMesh('stapler_pusher_block', pusherGeo, matBrass));
  pusherMesh.position.set(0, L.magY + 0.001 * S, L.hasStapleStrip ? (L.magZ - L.magL * 0.24) : (L.magZ + L.magL * 0.30));
  animGroup.add(pusherMesh);
  pusherGeo.dispose();

  if (L.hasStapleStrip) {
    const stripL = L.magL * 0.56;
    const stripW = L.magW - 0.024 * S;
    const stripH = L.magH * 0.48;
    const stripZ = L.magZ + L.magL * 0.14;
    const stripGeo = bakeConvexEdgeHighlight(makeRoundedBox(stripW, stripH, stripL, 0.002 * S, 1, 2.8));
    const stripMesh = markNamedPart(makeMesh('stapler_staple_strip', stripGeo, matSteel));
    stripMesh.position.set(0, L.magY + 0.001 * S, stripZ);
    animGroup.add(stripMesh);
    stripGeo.dispose();

    const ribGeo = makeRoundedBox(stripW + 0.002 * S, 0.0025 * S, 0.004 * S, 0.0008 * S, 1, 2.4);
    for (let i = 0; i < 6; i++) {
      const t = (i / 5) - 0.5;
      const rib = makeMesh(`stapler_staple_rib_${i + 1}`, ribGeo, matDarkMetal);
      rib.position.set(0, L.magY + stripH * 0.5 + 0.0015 * S, stripZ + t * stripL * 0.82);
      animGroup.add(rib);
    }
    ribGeo.dispose();
  }

  // 6. Hinged upper pressing arm (Zeroed Rest Pose on lid_pivot; preview openAmount in lidOffset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const armPts = [
    [-0.014 * S, -0.009 * S],
    [L.armLen * 0.72, -0.009 * S],
    [L.armLen * 0.88, -0.014 * S],
    [L.armLen, -0.012 * S],
    [L.armLen, 0.026 * S],
    [L.armLen * 0.84, 0.044 * S],
    [L.armLen * 0.54, 0.040 * S],
    [L.armLen * 0.18, 0.028 * S],
    [-0.014 * S, 0.018 * S]
  ];
  const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPts, L.armW, 0.007 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const armMesh = markNamedPart(makeMesh('stapler_top_arm', armGeo, matBody));
  lidOffset.add(armMesh);
  armGeo.dispose();

  // Side cheek skirts flanking the magazine cleanly with zero interpenetration
  const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.006 * S, 0.024 * S, L.armLen * 0.78, 0.002 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const skirt = makeMesh(`stapler_arm_skirt_${sx > 0 ? 'l' : 'r'}`, skirtGeo, matBody);
    skirt.position.set(sx * (L.magW * 0.5 + 0.005 * S), -0.016 * S, L.armLen * 0.44);
    lidOffset.add(skirt);
  }
  skirtGeo.dispose();

  // Ergonomic rubberized thumb striking pad on top front head
  const pressPadGeo = makeRoundedBox(L.armW * 0.86, 0.012 * S, L.armLen * 0.34, 0.005 * S, 2, 2.25);
  const pressPad = markNamedPart(makeMesh('stapler_press_pad', pressPadGeo, matRubber));
  pressPad.position.set(0, 0.044 * S, L.armLen * 0.74);
  pressPad.rotation.x = 0.08;
  lidOffset.add(pressPad);
  pressPadGeo.dispose();

  // Brushed chrome flank trim strips & chunky rivets
  const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.005 * S, 0.010 * S, L.armLen * 0.62, 0.002 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    const trim = makeMesh(`stapler_side_trim_${sx > 0 ? 'l' : 'r'}`, trimGeo, matSteel);
    trim.position.set(sx * (L.armW * 0.5 + 0.0045 * S), 0.012 * S, L.armLen * 0.46);
    lidOffset.add(trim);

    const rivet = makeMesh(`stapler_arm_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    rivet.position.set(sx * (L.armW * 0.5 + 0.004 * S), 0.004 * S, 0.024 * S);
    lidOffset.add(rivet);
  }
  trimGeo.dispose();
  rivetGeo.dispose();

  // Front steel driver blade tucked under the striking nose
  const bladeGeo = makeRoundedBox(0.020 * S, 0.016 * S, 0.004 * S, 0.001 * S, 1, 2.6);
  const driverBlade = markNamedPart(makeMesh('stapler_driver_blade', bladeGeo, matSteel));
  driverBlade.position.set(0, -0.018 * S, L.armLen * 0.90);
  lidOffset.add(driverBlade);
  bladeGeo.dispose();

  // Localized status/reload indicator jewel on upper front brow
  const jewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0085 * S, 0)));
  const statusJewel = markNamedPart(makeMesh('stapler_status_jewel', jewelGeo, matJewel, false));
  statusJewel.position.set(0, 0.032 * S, L.armLen + 0.002 * S);
  statusJewel.scale.set(1.2, 0.75, 0.65);
  lidOffset.add(statusJewel);
  jewelGeo.dispose();

  // 7. Retro-modern model badge decals (upper spine + side base plate)
  const matBadgeDecal = makeCanvasDecal('mat_stapler_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#23272E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OP-10', w * 0.5, h * 0.42, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('HEAVY DUTY', w * 0.5, h * 0.74, w - 36);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.18 });

  mountSurfaceDecal('stapler_top_badge', armMesh, matBadgeDecal, [L.armW * 0.62, 0.044 * S], {
    face: '+y',
    offsetUV: [0, 0.045 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  // 8. Standard sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.magY + 0.004 * S, L.magZ + 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.052 * S, L.armLen * 0.74], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_stapler_body',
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