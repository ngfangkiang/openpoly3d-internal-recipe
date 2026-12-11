// Asset: urban_mail_box | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Urban street-corner postal collection box with recessed bays, hinged door & chute flap
export const meta = {
  id: 'urban_mail_box',
  name: 'Urban Mail Box',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_chute', 'customizable_colorway'],
  sceneTags: ['urban', 'city', 'street', 'mailbox', 'postbox', 'signage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower collection bay for mailbags, letters, or parcel pickups',
    top_stack: 'Crown of the vaulted rain hood for perched birds, coffee cups, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_blue',
      options: ['metro_blue', 'royal_red', 'postal_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.48,
      max: 0.68,
      step: 0.02
    },
    hasSideFlyerBox: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Blue Postbox',
      values: { colorway: 'metro_blue', accentColor: '', boxWidth: 0.56, hasSideFlyerBox: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Corner Box',
      values: { colorway: 'royal_red', accentColor: '', boxWidth: 0.48, hasSideFlyerBox: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Express Postbox',
      values: { colorway: 'postal_yellow', accentColor: '', boxWidth: 0.68, hasSideFlyerBox: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Street Postbox',
      values: { colorway: 'metro_blue', accentColor: '#00E5FF', boxWidth: 0.58, hasSideFlyerBox: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Slim Solo Pillar Box',
      values: { colorway: 'royal_red', accentColor: '#FF9E2C', boxWidth: 0.52, hasSideFlyerBox: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'street_fire_hydrant',
    'urban_trash_bin',
    'bus_stop_signpost',
    'sidewalk_newspaper_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_blue', 'royal_red', 'postal_yellow'], 'metro_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.48, 0.68, 0.56);
  const hasSideFlyerBox = options.hasSideFlyerBox !== undefined ? Boolean(options.hasSideFlyerBox) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasSideFlyerBox, openAmount, nightMode, scale: scaleVal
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
    metro_blue:    { body: '#24529E', trim: '#1B3A70', iron: '#353C46', chrome: '#C2CDD8', brass: '#D4A24C', glow: '#00E5FF', stripe: '#F4F7FA' },
    royal_red:     { body: '#C42E3B', trim: '#8A1F29', iron: '#2F353F', chrome: '#C5CFD9', brass: '#E0AE4E', glow: '#FF9E2C', stripe: '#FFF5E4' },
    postal_yellow: { body: '#E5AE24', trim: '#B37F12', iron: '#333A42', chrome: '#C0CBD6', brass: '#C9963B', glow: '#4CE0FF', stripe: '#2A323D' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_blue;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footH = 0.028 * S;
  const legH = 0.24 * S;
  const bodyW = boxWidth * S;
  const bodyD = 0.48 * S;
  const lowerH = 0.50 * S;
  const waistH = 0.026 * S;
  const upperH = 0.28 * S;
  const hoodH = 0.058 * S;
  const archH = 0.155 * S;

  const lowerCenterY = legH + lowerH * 0.5;
  const waistY = legH + lowerH + waistH * 0.5;
  const upperBotY = legH + lowerH + waistH;
  const upperCenterY = upperBotY + upperH * 0.5;
  const hoodBaseY = upperBotY + upperH;
  const roofTopY = hoodBaseY + hoodH + archH;

  const doorW = bodyW - 0.088 * S;
  const doorH = lowerH - 0.082 * S;
  const doorThick = 0.022 * S;
  const doorHingeX = -doorW * 0.5;
  const doorHingeZ = bodyD * 0.5 + 0.008 * S;

  const chuteW = bodyW - 0.115 * S;
  const chuteH = upperH - 0.095 * S;
  const chuteThick = 0.020 * S;
  const chuteHingeY = upperBotY + 0.048 * S;
  const chuteHingeZ = bodyD * 0.492 + 0.006 * S;

  const legInsetX = bodyW * 0.5 - 0.062 * S;
  const legInsetZ = bodyD * 0.5 - 0.062 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, footH, legH, bodyW, bodyD, lowerH, waistH, upperH, hoodH, archH,
    lowerCenterY, waistY, upperBotY, upperCenterY, hoodBaseY, roofTopY,
    doorW, doorH, doorThick, doorHingeX, doorHingeZ,
    chuteW, chuteH, chuteThick, chuteHingeY, chuteHingeZ,
    legInsetX, legInsetZ, smoothness
  });

  const matBody = makeMat('mat_mailbox_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.24, hdrMetalness: 0.52,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_mailbox_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.58, weathering: 'subtle'
  });
  const matIron = makeMat('mat_mailbox_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.78, metalness: 0.26, hdrMetalness: 0.55,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matChrome = makeMat('mat_mailbox_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_mailbox_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.90
  });
  const matPaper = makeMat('mat_mailbox_paper', 'cloth_accent', {
    color: '#F5EFE2', roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth'
  });
  const matKraft = makeMat('mat_mailbox_kraft', 'wood_natural', {
    color: '#C79B68', roughness: 0.84, metalness: 0.0
  });
  const matGlow = makeMat('mat_mailbox_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_blue;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_mailbox_body) matByName.mat_mailbox_body.color.set(p.body);
    if (matByName.mat_mailbox_trim) matByName.mat_mailbox_trim.color.set(p.trim);
    if (matByName.mat_mailbox_iron) matByName.mat_mailbox_iron.color.set(p.iron);
    if (matByName.mat_mailbox_chrome) matByName.mat_mailbox_chrome.color.set(p.chrome);
    if (matByName.mat_mailbox_brass) matByName.mat_mailbox_brass.color.set(p.brass);
    if (matByName.mat_mailbox_glow) {
      matByName.mat_mailbox_glow.color.set(gHex);
      setDayEmissive(matByName.mat_mailbox_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_mailbox_glow, gHex, 1.45);
    }
  });

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, L.footH, 0.105 * S, 0.010 * S, 2, 2.5));
  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.legH + 0.016 * S, 0.064 * S, 0.012 * S, 2, 2.4, 0.86));
  const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.014 * S, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`mailbox_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * L.legInsetX, L.footH * 0.5, sz * L.legInsetZ);
      animGroup.add(foot);

      const leg = makeMesh(`mailbox_leg_${tag}`, legGeo, matIron);
      leg.position.set(sx * L.legInsetX, L.footH + (L.legH - L.footH) * 0.5 + 0.008 * S, sz * L.legInsetZ);
      animGroup.add(leg);

      const bolt = makeMesh(`mailbox_bolt_${tag}`, boltGeo, matChrome);
      bolt.position.set(sx * (L.legInsetX + 0.028 * S), L.footH + 0.004 * S, sz * (L.legInsetZ + 0.028 * S));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose(); legGeo.dispose(); boltGeo.dispose();

  const braceXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legInsetX * 2 - 0.04 * S, 0.032 * S, 0.032 * S, 0.008 * S, 1, 2.6));
  for (const [bi, sz] of [[1, 1], [2, -1]]) {
    const brace = makeMesh(`mailbox_brace_${bi}`, braceXGeo, matIron);
    brace.position.set(0, L.legH * 0.46, sz * L.legInsetZ);
    animGroup.add(brace);
  }
  braceXGeo.dispose();

  const lowerCabGeo = makeRecessedPanel(L.bodyW, L.lowerH, L.bodyD, 0.048 * S, 0.16 * S, 0.016 * S, { face: '+z' });
  const lowerCab = markNamedPart(makeMesh('mailbox_lower_cabinet', lowerCabGeo, matBody));
  lowerCab.position.set(0, L.lowerCenterY, 0);
  animGroup.add(lowerCab);
  lowerCabGeo.dispose();

  const waistGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.024 * S, L.waistH, L.bodyD + 0.024 * S, 0.010 * S, 2, L.smoothness));
  const waistBand = markNamedPart(makeMesh('mailbox_waist_band', waistGeo, matTrim));
  waistBand.position.set(0, L.waistY, 0);
  animGroup.add(waistBand);
  waistGeo.dispose();

  const upperCabGeo = makeRecessedPanel(L.bodyW * 0.985, L.upperH, L.bodyD * 0.985, 0.046 * S, 0.12 * S, 0.014 * S, { face: '+z' });
  const upperCab = markNamedPart(makeMesh('mailbox_upper_cabinet', upperCabGeo, matBody));
  upperCab.position.set(0, L.upperCenterY, 0);
  animGroup.add(upperCab);
  upperCabGeo.dispose();

  const hoodGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    L.bodyW + 0.036 * S, L.bodyW + 0.044 * S, L.hoodH,
    L.bodyD + 0.046 * S, L.bodyD + 0.054 * S, L.archH,
    { hollow: false }
  ));
  const hoodMesh = markNamedPart(makeMesh('mailbox_vaulted_hood', hoodGeo, matBody));
  hoodMesh.position.set(0, L.hoodBaseY + L.hoodH * 0.5 - 0.008 * S, 0);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const crownRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.026 * S, L.bodyD + 0.068 * S, 0.010 * S, 2, 2.3));
  const crownRib = makeMesh('mailbox_crown_rib', crownRibGeo, matTrim);
  crownRib.position.set(0, L.roofTopY - 0.010 * S, 0);
  animGroup.add(crownRib);
  crownRibGeo.dispose();

  const visorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.048 * S, 0.028 * S, 0.072 * S, 0.010 * S, 2, 2.4));
  const visorMesh = markNamedPart(makeMesh('mailbox_rain_visor', visorGeo, matTrim));
  visorMesh.position.set(0, L.hoodBaseY + 0.012 * S, L.bodyD * 0.5 + 0.028 * S);
  visorMesh.rotation.x = 0.14;
  animGroup.add(visorMesh);
  visorGeo.dispose();

  const ledStripGeo = makeRoundedBox(L.chuteW * 0.72, 0.014 * S, 0.018 * S, 0.005 * S, 1, 2.2);
  const ledStrip = markNamedPart(makeMesh('mailbox_status_led_strip', ledStripGeo, matGlow, false));
  ledStrip.position.set(0, L.hoodBaseY - 0.008 * S, L.bodyD * 0.5 + 0.012 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.lowerH * 0.72, L.bodyD * 0.72, 0.007 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`mailbox_side_panel_${sx > 0 ? 'l' : 'r'}`, sideRibGeo, matTrim);
    rib.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.lowerCenterY, 0);
    animGroup.add(rib);

    for (const sz of [-1, 1]) {
      const rTop = makeMesh(`mailbox_rivet_top_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matChrome);
      rTop.position.set(sx * (L.bodyW * 0.5 + 0.006 * S), L.hoodBaseY + 0.022 * S, sz * (L.bodyD * 0.36));
      animGroup.add(rTop);

      const rLow = makeMesh(`mailbox_rivet_low_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matChrome);
      rLow.position.set(sx * (L.bodyW * 0.5 + 0.010 * S), L.legH + 0.055 * S, sz * (L.bodyD * 0.36));
      animGroup.add(rLow);
    }
  }
  sideRibGeo.dispose(); rivetGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.68, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5));
  for (const [li, ly] of [[1, 0.10], [2, 0.0], [3, -0.10]]) {
    const louver = makeMesh(`mailbox_rear_louver_${li}`, louverGeo, matIron);
    louver.position.set(0, L.lowerCenterY + ly * S, -L.bodyD * 0.5 - 0.006 * S);
    louver.rotation.x = -0.35;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const rearSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.upperH * 0.78, 0.022 * S, 0.008 * S, 1, 2.4));
  const rearSpine = makeMesh('mailbox_rear_spine', rearSpineGeo, matTrim);
  rearSpine.position.set(0, L.upperCenterY, -L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(rearSpine);
  rearSpineGeo.dispose();

  const matRearPlateDecal = makeCanvasDecal('mat_mailbox_serial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C2CDD8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('POSTAL UNIT #042', w * 0.5, 48, w - 36);
    ctx2d.fillStyle = '#9BA7B4';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('METRO SECTOR 07', w * 0.5, 82, w - 36);
    for (let i = 0; i < 16; i++) {
      ctx2d.fillStyle = i % 2 === 0 ? '#E6EDF3' : '#7D8996';
      ctx2d.fillRect(36 + i * 11, 96, i % 3 === 0 ? 7 : 4, 18);
    }
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('mailbox_rear_serial_plate', lowerCab, matRearPlateDecal, [0.22 * S, 0.11 * S], {
    face: '-z',
    offsetUV: [0, -0.155 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const shelfGeo = makeRoundedBox(L.bodyW - 0.12 * S, 0.018 * S, 0.13 * S, 0.005 * S, 1, 2.4);
  const innerShelf = makeMesh('mailbox_inner_shelf', shelfGeo, matIron);
  innerShelf.position.set(0, L.legH + 0.068 * S, L.bodyD * 0.5 - 0.085 * S);
  animGroup.add(innerShelf);
  shelfGeo.dispose();

  const mailStackGeo = makeRoundedBox(0.18 * S, 0.032 * S, 0.11 * S, 0.005 * S, 1, 2.2);
  for (const [mi, mx, my, mz, ry] of [
    [1, -0.055, 0.095, 0.00, 0.12],
    [2, 0.045, 0.128, -0.008, -0.18],
    [3, -0.010, 0.160, 0.005, 0.06]
  ]) {
    const mLetter = makeMesh(`mailbox_inner_mail_${mi}`, mailStackGeo, mi === 2 ? matKraft : matPaper);
    mLetter.position.set(mx * S, L.legH + my * S, L.bodyD * 0.5 - 0.082 * S + mz * S);
    mLetter.rotation.y = ry;
    animGroup.add(mLetter);
  }
  mailStackGeo.dispose();

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.lowerCenterY, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.48, 0] });

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.009 * S, 2, L.smoothness));
  const doorMesh = markNamedPart(makeMesh('mailbox_collection_door', doorGeo, matBody));
  doorMesh.position.set(L.doorW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(doorMesh);
  doorGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.052 * S, 10);
  for (const [hi, hy] of [[1, L.doorH * 0.30], [2, -L.doorH * 0.30]]) {
    const knuckle = makeMesh(`mailbox_door_hinge_${hi}`, hingeKnuckleGeo, matBrass);
    knuckle.position.set(-0.004 * S, hy, L.doorThick * 0.35);
    doorOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, 0.044 * S], [0.032 * S, 0.044 * S], [0.032 * S, -0.044 * S], [-0.032 * S, -0.044 * S]],
    0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('mailbox_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(L.doorW - 0.052 * S, 0.02 * S, L.doorThick + 0.004 * S);
  doorOffset.add(lockPlate);
  lockPlateGeo.dispose();

  const lockCylGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.014 * S, 10);
  const lockCyl = makeMesh('mailbox_lock_cylinder', lockCylGeo, matChrome);
  lockCyl.rotation.x = Math.PI / 2;
  lockCyl.position.set(L.doorW - 0.052 * S, 0.012 * S, L.doorThick + 0.012 * S);
  doorOffset.add(lockCyl);
  lockCylGeo.dispose();

  const statusJewelGeo = new THREE.SphereGeometry(0.010 * S, 10, 8);
  const statusJewel = makeMesh('mailbox_lock_status_jewel', statusJewelGeo, matGlow, false);
  statusJewel.position.set(L.doorW - 0.052 * S, 0.046 * S, L.doorThick + 0.012 * S);
  doorOffset.add(statusJewel);
  statusJewelGeo.dispose();

  const matScheduleDecal = makeCanvasDecal('mat_mailbox_schedule_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F4EC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A6E';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#1E3A6E';
    ctx2d.fillRect(10, 10, w - 20, 62);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('EXPRESS MAIL', w * 0.5, 50, w - 44);
    ctx2d.fillStyle = '#242C36';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('LAST COLLECTION', w * 0.5, 106, w - 48);
    ctx2d.fillStyle = '#C42E3B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('MON-SAT 17:30', w * 0.5, 152, w - 48);
    ctx2d.fillStyle = '#4A5564';
    ctx2d.font = '18px sans-serif';
    ctx2d.fillText('NEXT PICKUP: 09:00', w * 0.5, 194, w - 48);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(42, 214, w - 84, 10);
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.08 });
  mountSurfaceDecal('mailbox_schedule_plaque', doorMesh, matScheduleDecal, [L.doorW * 0.56, L.doorH * 0.56], {
    face: '+z',
    offsetUV: [-0.032 * S, 0.0],
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  const chutePivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.chuteHingeY, L.chuteHingeZ], {
    role: 'chute_flap',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 52] },
    defaultOpenRatio: openAmount
  }));
  const chuteOffset = makeOffsetGroup(chutePivot, 'chute_open_offset', { rot: [openAmount * 0.72, 0, 0] });

  const chuteFlapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chuteW, L.chuteH, L.chuteThick, 0.008 * S, 2, L.smoothness));
  const chuteFlap = markNamedPart(makeMesh('mailbox_chute_flap', chuteFlapGeo, matTrim));
  chuteFlap.position.set(0, L.chuteH * 0.5, L.chuteThick * 0.5);
  chuteOffset.add(chuteFlap);
  chuteFlapGeo.dispose();

  const handleBarGeo = makeTaperedTube(
    [
      [-L.chuteW * 0.32, L.chuteH * 0.76, L.chuteThick + 0.002 * S],
      [-L.chuteW * 0.30, L.chuteH * 0.76, L.chuteThick + 0.044 * S],
      [L.chuteW * 0.30, L.chuteH * 0.76, L.chuteThick + 0.044 * S],
      [L.chuteW * 0.32, L.chuteH * 0.76, L.chuteThick + 0.002 * S]
    ],
    0.011 * S, 16, 10, { profile: 'round' }
  );
  const chuteHandle = markNamedPart(makeMesh('mailbox_chute_handle', handleBarGeo, matChrome));
  chuteOffset.add(chuteHandle);
  handleBarGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_mailbox_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#18253A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0AE4E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MAIL DROP', w * 0.5, 68, w - 40);
    ctx2d.fillStyle = '#E0AE4E';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('PULL HANDLE DOWN', w * 0.5, 102, w - 40);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.20 });
  mountSurfaceDecal('mailbox_chute_label', chuteFlap, matCrestDecal, [L.chuteW * 0.74, L.chuteH * 0.42], {
    face: '+z',
    offsetUV: [0, -0.022 * S],
    surfaceOffset: 0.0045 * S,
    parent: chuteOffset
  });

  if (hasSideFlyerBox) {
    const pocketW = 0.072 * S;
    const pocketH = 0.24 * S;
    const pocketD = 0.22 * S;
    const pocketX = L.bodyW * 0.5 + pocketW * 0.5 + 0.006 * S;
    const pocketY = L.lowerCenterY + 0.04 * S;

    const pocketGeo = makeRecessedPanel(pocketW, pocketH, pocketD, 0.014 * S, pocketH * 0.72, 0.008 * S, { upAxis: '+y' });
    const sidePocket = markNamedPart(makeMesh('mailbox_side_flyer_box', pocketGeo, matTrim));
    sidePocket.position.set(pocketX, pocketY, 0.02 * S);
    animGroup.add(sidePocket);
    pocketGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, pocketD * 0.76, 0.005 * S, 1, 2.4));
    for (const [bki, by] of [[1, 0.075], [2, -0.075]]) {
      const brk = makeMesh(`mailbox_side_bracket_${bki}`, bracketGeo, matIron);
      brk.position.set(L.bodyW * 0.5 + 0.006 * S, pocketY + by * S, 0.02 * S);
      animGroup.add(brk);
    }
    bracketGeo.dispose();

    const envGeo = makeRoundedBox(0.012 * S, 0.13 * S, 0.15 * S, 0.003 * S, 1, 2.2);
    const env1 = makeMesh('mailbox_side_envelope_1', envGeo, matPaper);
    env1.position.set(pocketX - 0.006 * S, pocketY + 0.095 * S, 0.01 * S);
    env1.rotation.z = -0.10;
    env1.rotation.x = 0.08;
    animGroup.add(env1);

    const env2 = makeMesh('mailbox_side_envelope_2', envGeo, matKraft);
    env2.position.set(pocketX + 0.012 * S, pocketY + 0.085 * S, 0.035 * S);
    env2.rotation.z = -0.16;
    env2.rotation.x = -0.06;
    animGroup.add(env2);
    envGeo.dispose();

    const chuteEnvGeo = makeRoundedBox(0.14 * S, 0.012 * S, 0.11 * S, 0.003 * S, 1, 2.2);
    const chuteEnv = makeMesh('mailbox_chute_envelope', chuteEnvGeo, matPaper);
    chuteEnv.position.set(-0.04 * S, L.chuteHingeY + 0.035 * S, L.bodyD * 0.5 - 0.042 * S);
    chuteEnv.rotation.x = 0.24;
    chuteEnv.rotation.y = 0.14;
    animGroup.add(chuteEnv);
    chuteEnvGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.legH + 0.14 * S, L.bodyD * 0.5 - 0.08 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.roofTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_mailbox_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOffset, {
    name: 'col_mailbox_door',
    type: 'box',
    parentNode: doorOffset,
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