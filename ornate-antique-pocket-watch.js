// Asset: ornate_antique_pocket_watch | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Blueprint: Hunter-case horological pocket watch with hinged filigree lid, Roman dial, blued hands, optional tourbillon & chain fob.

export const meta = {
  id: 'ornate_antique_pocket_watch',
  name: 'Ornate Antique Pocket Watch',
  pack: 'retro_tech',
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
  affordances: ['placeable_floor', 'openable_container', 'inspectable_dial', 'customizable_colorway'],
  sceneTags: ['antique', 'pocket_watch', 'horology', 'brass', 'victorian', 'retro_tech', 'prop', 'heirloom'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the watch dial face for status VFX or miniature horological charms',
    top_stack: 'Top center of the hunter lid for stacking small curios when closed',
    slot_1: 'Outer bow ring anchor for attaching pocket chains, fobs, or lanyards'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gilded_brass',
      options: ['gilded_brass', 'sterling_heirloom', 'obsidian_clockwork']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.90,
      step: 0.04
    },
    hasChainFob: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasExposedTourbillon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.65,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Gilded Hunter Watch',
      values: { colorway: 'gilded_brass', accentColor: '', caseDiameter: 0.72, hasChainFob: true, hasExposedTourbillon: true, openAmount: 0.65, nightMode: false }
    },
    compact_min: {
      label: 'Closed Sterling Heirloom',
      values: { colorway: 'sterling_heirloom', accentColor: '', caseDiameter: 0.56, hasChainFob: false, hasExposedTourbillon: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Master Chronometer',
      values: { colorway: 'gilded_brass', accentColor: '#FF3B6B', caseDiameter: 0.90, hasChainFob: true, hasExposedTourbillon: true, openAmount: 0.85, nightMode: false }
    },
    night_or_state: {
      label: 'Luminous Midnight Clockwork',
      values: { colorway: 'obsidian_clockwork', accentColor: '#00E5FF', caseDiameter: 0.76, hasChainFob: true, hasExposedTourbillon: true, openAmount: 0.75, nightMode: true }
    },
    alt_silhouette: {
      label: 'Desk Chronometer (No Chain)',
      values: { colorway: 'sterling_heirloom', accentColor: '#FF9E2C', caseDiameter: 0.80, hasChainFob: false, hasExposedTourbillon: true, openAmount: 0.50, nightMode: false }
    }
  },
  relatedAssets: [
    'antique_brass_compass',
    'victorian_magnifying_glass',
    'wax_seal_letter_kit',
    'clockwork_desk_astrolabe'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gilded_brass', 'sterling_heirloom', 'obsidian_clockwork'], 'gilded_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseDiameter = clamp(options.caseDiameter, 0.56, 0.90, 0.72);
  const hasChainFob = options.hasChainFob !== undefined ? Boolean(options.hasChainFob) : true;
  const hasExposedTourbillon = options.hasExposedTourbillon !== undefined ? Boolean(options.hasExposedTourbillon) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, caseDiameter, hasChainFob, hasExposedTourbillon, openAmount, nightMode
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
    gilded_brass:       { metal: '#D4A24C', trim: '#E8BE68', steel: '#3A414A', blued: '#244A7A', enamel: '#FFF6E5', leather: '#5A2A2E', jewel: '#FF3B6B', ink: '#2B2218' },
    sterling_heirloom:  { metal: '#B8C4D0', trim: '#D8B05C', steel: '#454E5A', blued: '#1F3F72', enamel: '#F4F7FA', leather: '#28364A', jewel: '#2F6FD6', ink: '#1E2530' },
    obsidian_clockwork: { metal: '#434A54', trim: '#C99646', steel: '#2C313A', blued: '#D8A248', enamel: '#252A33', leather: '#3B2822', jewel: '#00E5FF', ink: '#E8D5A8' }
  };
  const pal = PALETTES[colorway] || PALETTES.gilded_brass;
  const jewelHex = resolveHex(accentColor, pal.jewel);

  const S = caseDiameter / 0.72;
  const rCase = caseDiameter * 0.5;
  const caseH = 0.135 * S;
  const padH = 0.014 * S;
  const dialTopY = padH + caseH * 0.84;
  const rDial = rCase * 0.84;
  const bezelH = 0.022 * S;
  const crystalArchH = 0.028 * S;
  const lidHingeY = padH + caseH;
  const lidHingeZ = -rCase;
  const lidInnerH = 0.044 * S;
  const lidOuterH = 0.068 * S;
  const pendantLen = 0.088 * S;
  const rCrown = 0.048 * S;
  const rGear = rDial * 0.22;
  const tourbZ = rDial * 0.42;
  const rFob = 0.064 * S;

  const L = strictLayout({
    S, rCase, caseH, padH, dialTopY, rDial, bezelH, crystalArchH,
    lidHingeY, lidHingeZ, lidInnerH, lidOuterH, pendantLen, rCrown, rGear, tourbZ, rFob,
    hasChainFob, hasExposedTourbillon
  });

  const matCase = makeMat('mat_watch_case', 'primary_surface', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_watch_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_watch_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84
  });
  const matBlued = makeMat('mat_watch_hands', 'metal_hardware', {
    color: pal.blued, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
  });
  const matEnamel = makeMat('mat_watch_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.44, metalness: 0.04
  });
  const matLeather = makeMat('mat_watch_cushion', 'cloth_accent', {
    color: pal.leather, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'leather'
  });
  const matCrystal = makeMat('mat_watch_crystal', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.22, side: THREE.FrontSide, depthWrite: false, renderOrder: 6
  });
  const matJewel = makeMat('mat_watch_jewel', 'emissive_core', {
    color: jewelHex, roughness: 0.12, metalness: 0.14,
    emissive: jewelHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: jewelHex, dayEmissiveIntensity: 0.22,
    nightEmissive: jewelHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_watch_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.47;
    const grad = ctx2d.createRadialGradient(cx, cy, r * 0.08, cx, cy, r);
    grad.addColorStop(0, pal.enamel);
    grad.addColorStop(0.86, pal.enamel);
    grad.addColorStop(1, colorway === 'obsidian_clockwork' ? '#171B22' : '#E7D8BE');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.96, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.83, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
      const isMajor = i % 5 === 0;
      const r0 = r * (isMajor ? 0.81 : 0.84);
      const r1 = r * 0.90;
      ctx2d.strokeStyle = isMajor ? pal.ink : pal.trim;
      ctx2d.lineWidth = isMajor ? 5 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.stroke();
    }

    const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let i = 0; i < 12; i++) {
      if (hasExposedTourbillon && i === 6) continue;
      const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
      const nx = cx + Math.cos(a) * r * 0.67;
      const ny = cy + Math.sin(a) * r * 0.67;
      ctx2d.fillText(numerals[i], nx, ny, 64);
    }

    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.50, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 18px Georgia, serif';
    ctx2d.fillText('CHRONOMETRE', cx, cy - r * 0.24, 170);
    ctx2d.font = 'italic 15px Georgia, serif';
    ctx2d.fillText('GENEVE 1889', cx, cy - r * 0.14, 130);
  }, {
    width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.10,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: jewelHex, nightEmissiveIntensity: 0.32, nightUseAccent: true
  });

  const matLidOuterDecal = makeCanvasDecal('mat_watch_lid_outer_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = pal.metal;
    ctx2d.fillRect(0, 0, w, h);

    for (let k = 0; k < 24; k++) {
      const a = (k / 24) * Math.PI * 2;
      ctx2d.strokeStyle = pal.trim;
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.25, cy + Math.sin(a) * r * 0.25);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.92, cy + Math.sin(a) * r * 0.92);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#3A2A14';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.52, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.trim;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.44, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#3A2A14';
    ctx2d.font = 'bold 58px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('A·M', cx, cy + 2, 130);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.48 });

  const matLidInnerDecal = makeCanvasDecal('mat_watch_lid_inner_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = pal.trim;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#523C1E';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * Math.PI * 2;
      ctx2d.strokeStyle = '#8C6B32';
      ctx2d.lineWidth = 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.16, cy + Math.sin(a) * r * 0.16);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.78, cy + Math.sin(a) * r * 0.78);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#4A3519';
    ctx2d.font = 'italic 22px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TEMPUS FUGIT', cx, cy, 180);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.46 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gilded_brass;
    const jHex = rHex(applied.accentColor, p.jewel);
    if (matByName.mat_watch_case) matByName.mat_watch_case.color.set(p.metal);
    if (matByName.mat_watch_trim) matByName.mat_watch_trim.color.set(p.trim);
    if (matByName.mat_watch_steel) matByName.mat_watch_steel.color.set(p.steel);
    if (matByName.mat_watch_hands) matByName.mat_watch_hands.color.set(p.blued);
    if (matByName.mat_watch_enamel) matByName.mat_watch_enamel.color.set(p.enamel);
    if (matByName.mat_watch_cushion) matByName.mat_watch_cushion.color.set(p.leather);
    if (matByName.mat_watch_jewel) {
      matByName.mat_watch_jewel.color.set(jHex);
      setDayEmissive(matByName.mat_watch_jewel, jHex, 0.22);
      setNightEmissive(matByName.mat_watch_jewel, jHex, 1.45);
    }
    if (matByName.mat_watch_dial_decal) {
      setDayEmissive(matByName.mat_watch_dial_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_watch_dial_decal, jHex, 0.32);
    }
  });

  // Base leather-velvet resting ring under caseback for matte PBR contrast & stable floor seat
  const padGeo = makeLatheProfile([
    [0, 0], [L.rCase * 0.72, 0], [L.rCase * 0.76, L.padH * 0.55],
    [L.rCase * 0.70, L.padH + 0.008 * S], [0, L.padH + 0.008 * S]
  ], 28);
  const padMesh = markNamedPart(makeMesh('watch_resting_pad', padGeo, matLeather));
  animGroup.add(padMesh);
  padGeo.dispose();

  // Main sculpted hunter case body (watertight stepped caseback + recessed dial cavity)
  const caseGeo = makeLatheProfile([
    [0, L.padH],
    [L.rCase * 0.74, L.padH],
    [L.rCase * 0.92, L.padH + L.caseH * 0.16],
    [L.rCase * 1.00, L.padH + L.caseH * 0.36],
    [L.rCase * 1.01, L.padH + L.caseH * 0.68],
    [L.rCase * 0.96, L.padH + L.caseH * 0.94],
    [L.rCase * 0.91, L.padH + L.caseH],
    [L.rDial * 1.01, L.padH + L.caseH],
    [L.rDial * 1.01, L.dialTopY - 0.012 * S],
    [0, L.dialTopY - 0.012 * S]
  ], 36);
  const caseMesh = markNamedPart(makeMesh('watch_case_body', caseGeo, matCase));
  animGroup.add(caseMesh);
  caseGeo.dispose();

  // Coin-edge reeded decorative band around the middle of the case
  const coinPts = makeCogPoints(36, L.rCase * 1.024, L.rCase * 0.992, 0.48);
  const coinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(coinPts, L.caseH * 0.34, 0.004 * S, {
    axis: 'y', bevelSegments: 1
  }));
  const coinRing = markNamedPart(makeMesh('watch_coin_edge_band', coinGeo, matTrim));
  coinRing.position.set(0, L.padH + L.caseH * 0.52, 0);
  animGroup.add(coinRing);
  coinGeo.dispose();

  // Enamel dial disk & 512px circular Roman numeral decal
  const dialGeo = makeLatheProfile([
    [0, L.dialTopY - 0.018 * S],
    [L.rDial, L.dialTopY - 0.018 * S],
    [L.rDial, L.dialTopY],
    [0, L.dialTopY]
  ], 32);
  const dialMesh = markNamedPart(makeMesh('watch_enamel_dial', dialGeo, matEnamel));
  animGroup.add(dialMesh);
  dialGeo.dispose();

  mountSurfaceDecal('watch_dial_face_decal', dialMesh, matDialDecal, [L.rDial * 1.82, L.rDial * 1.82], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4 cardinal gilded hour cabochon pips (12, 3, 9, and 6 when no tourbillon)
  const pipGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const cardinalAngles = hasExposedTourbillon ? [-Math.PI * 0.5, 0, Math.PI] : [-Math.PI * 0.5, 0, Math.PI * 0.5, Math.PI];
  for (const [idx, ang] of cardinalAngles.entries()) {
    const pip = makeMesh(`watch_dial_pip_${idx + 1}`, pipGeo, matJewel, false);
    pip.scale.set(1, 0.55, 1);
    pip.position.set(Math.cos(ang) * L.rDial * 0.87, L.dialTopY + 0.005 * S, Math.sin(ang) * L.rDial * 0.87);
    animGroup.add(pip);
  }
  pipGeo.dispose();

  // Optional open-heart exposed tourbillon at 6 o'clock (+Z)
  if (L.hasExposedTourbillon) {
    const wellGeo = makeLatheProfile([
      [0, L.dialTopY - 0.002 * S],
      [L.rGear * 1.24, L.dialTopY - 0.002 * S],
      [L.rGear * 1.24, L.dialTopY + 0.009 * S],
      [0, L.dialTopY + 0.009 * S]
    ], 24);
    const wellMesh = markNamedPart(makeMesh('watch_tourbillon_well', wellGeo, matSteel));
    wellMesh.position.set(0, 0, L.tourbZ);
    animGroup.add(wellMesh);
    wellGeo.dispose();

    const wellRim = makeMesh('watch_tourbillon_rim', new THREE.TorusGeometry(L.rGear * 1.24, 0.008 * S, 8, 24), matTrim);
    wellRim.rotation.x = Math.PI * 0.5;
    wellRim.position.set(0, L.dialTopY + 0.010 * S, L.tourbZ);
    animGroup.add(wellRim);

    const tourbPivot = markNamedPart(mountPivotAtLocal('tourbillon_pivot', animGroup, [0, L.dialTopY + 0.015 * S, L.tourbZ], {
      role: 'clockwork_gear',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 12, spinAxis: 'y' }
    }));

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.72, 0.45), 0.008 * S, 0.002 * S, {
      axis: 'y', bevelSegments: 1
    }));
    const cogMesh = markNamedPart(makeMesh('watch_tourbillon_cog', cogGeo, matTrim));
    tourbPivot.add(cogMesh);
    cogGeo.dispose();

    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rGear * 2.65, 0.008 * S, 0.020 * S, 0.003 * S, 1, 2.8));
    const bridgeMesh = markNamedPart(makeMesh('watch_tourbillon_bridge', bridgeGeo, matCase));
    bridgeMesh.position.set(0, L.dialTopY + 0.024 * S, L.tourbZ);
    animGroup.add(bridgeMesh);
    bridgeGeo.dispose();

    const jewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
    const tourbJewel = makeMesh('watch_tourbillon_jewel', jewelGeo, matJewel, false);
    tourbJewel.scale.set(1, 0.55, 1);
    tourbJewel.position.set(0, L.dialTopY + 0.029 * S, L.tourbZ);
    animGroup.add(tourbJewel);
    jewelGeo.dispose();

    const screwGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.006 * S, 8);
    for (const sx of [-1, 1]) {
      const scr = makeMesh(`watch_tourb_screw_${sx > 0 ? 'l' : 'r'}`, screwGeo, matBlued);
      scr.position.set(sx * L.rGear * 1.15, L.dialTopY + 0.029 * S, L.tourbZ);
      animGroup.add(scr);
    }
    screwGeo.dispose();
  }

  // Sculpted blued-steel Hour & Minute Hands on zeroed rotary pivots
  const hourPivot = markNamedPart(mountPivotAtLocal('hour_hand_pivot', animGroup, [0, L.dialTopY + 0.014 * S, 0], {
    role: 'clock_hand',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const hourOffset = makeOffsetGroup(hourPivot, 'hour_hand_offset', { rot: [0, 0.92, 0] });
  const hourLen = L.rDial * 0.50;
  const hourPts = [
    [-0.011 * S, -0.028 * S], [0.011 * S, -0.028 * S],
    [0.009 * S, hourLen * 0.62], [0.022 * S, hourLen * 0.74],
    [0, hourLen], [-0.022 * S, hourLen * 0.74], [-0.009 * S, hourLen * 0.62]
  ];
  const hourGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hourPts, 0.006 * S, 0.0018 * S, { axis: 'y', bevelSegments: 1 }));
  const hourMesh = markNamedPart(makeMesh('watch_hour_hand', hourGeo, matBlued));
  hourOffset.add(hourMesh);
  hourGeo.dispose();

  const minutePivot = markNamedPart(mountPivotAtLocal('minute_hand_pivot', animGroup, [0, L.dialTopY + 0.022 * S, 0], {
    role: 'clock_hand',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const minuteOffset = makeOffsetGroup(minutePivot, 'minute_hand_offset', { rot: [0, -0.98, 0] });
  const minLen = L.rDial * 0.76;
  const minPts = [
    [-0.008 * S, -0.036 * S], [0.008 * S, -0.036 * S],
    [0.006 * S, minLen * 0.72], [0.014 * S, minLen * 0.82],
    [0, minLen], [-0.014 * S, minLen * 0.82], [-0.006 * S, minLen * 0.72]
  ];
  const minGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(minPts, 0.005 * S, 0.0015 * S, { axis: 'y', bevelSegments: 1 }));
  const minMesh = markNamedPart(makeMesh('watch_minute_hand', minGeo, matBlued));
  minuteOffset.add(minMesh);
  minGeo.dispose();

  const pinionGeo = makeLatheProfile([
    [0, L.dialTopY], [0.020 * S, L.dialTopY], [0.016 * S, L.dialTopY + 0.028 * S],
    [0.008 * S, L.dialTopY + 0.033 * S], [0, L.dialTopY + 0.034 * S]
  ], 16);
  const pinionMesh = markNamedPart(makeMesh('watch_center_pinion', pinionGeo, matTrim));
  animGroup.add(pinionMesh);
  pinionGeo.dispose();

  // Inner crystal bezel ring & domed crystal glass
  const bezelRing = markNamedPart(makeMesh('watch_crystal_bezel', new THREE.TorusGeometry(L.rDial * 1.03, 0.016 * S, 10, 36), matTrim));
  bezelRing.rotation.x = Math.PI * 0.5;
  bezelRing.position.set(0, L.lidHingeY - 0.002 * S, 0);
  animGroup.add(bezelRing);

  const crystalGeo = makeLatheProfile([
    [L.rDial * 0.99, L.lidHingeY - 0.002 * S],
    [L.rDial * 0.92, L.lidHingeY + L.crystalArchH * 0.42],
    [L.rDial * 0.65, L.lidHingeY + L.crystalArchH * 0.84],
    [L.rDial * 0.30, L.lidHingeY + L.crystalArchH * 0.97],
    [0, L.lidHingeY + L.crystalArchH]
  ], 32);
  const crystalMesh = markNamedPart(makeMesh('watch_crystal_dome', crystalGeo, matCrystal, false));
  animGroup.add(crystalMesh);
  crystalGeo.dispose();

  // Rear multi-knuckle hinge barrel at -Z (Z <= baseCenter.z)
  const hingePinGeo = makeLatheProfile([
    [0, -0.095 * S], [0.014 * S, -0.095 * S], [0.019 * S, -0.082 * S],
    [0.015 * S, -0.072 * S], [0.015 * S, 0.072 * S],
    [0.019 * S, 0.082 * S], [0.014 * S, 0.095 * S], [0, 0.095 * S]
  ], 14);
  const hingePin = markNamedPart(makeMesh('watch_hinge_barrel', hingePinGeo, matTrim));
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ - 0.006 * S);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.036 * S, 12);
  for (const [kIdx, kx] of [-0.048 * S, 0, 0.048 * S].entries()) {
    const kn = makeMesh(`watch_hinge_knuckle_${kIdx + 1}`, knuckleGeo, kIdx === 1 ? matCase : matTrim);
    kn.rotation.z = Math.PI * 0.5;
    kn.position.set(kx, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  // Front (+Z) ornate clasp escutcheon & glowing cabochon release button (focal affordance)
  const claspPts = [
    [-0.048 * S, 0.032 * S], [0.048 * S, 0.032 * S],
    [0.036 * S, -0.032 * S], [0, -0.044 * S], [-0.036 * S, -0.032 * S]
  ];
  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(claspPts, 0.022 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const claspMesh = markNamedPart(makeMesh('watch_front_clasp', claspGeo, matTrim));
  claspMesh.position.set(0, L.padH + L.caseH * 0.56, L.rCase + 0.004 * S);
  animGroup.add(claspMesh);
  claspGeo.dispose();

  const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  const claspGem = markNamedPart(makeMesh('watch_clasp_jewel', claspGemGeo, matJewel, false));
  claspGem.position.set(0, L.padH + L.caseH * 0.58, L.rCase + 0.020 * S);
  animGroup.add(claspGem);
  claspGemGeo.dispose();

  // 3 o'clock (+X) Pendant neck, Fluted Onion Crown & Articulated Bow Ring
  const pendY = L.padH + L.caseH * 0.54;
  const neckGeo = makeLatheProfile([
    [0, -0.024 * S], [0.044 * S, -0.024 * S], [0.038 * S, 0.012 * S],
    [0.028 * S, L.pendantLen * 0.52], [0.036 * S, L.pendantLen * 0.78],
    [0.026 * S, L.pendantLen], [0, L.pendantLen]
  ], 18);
  const neckMesh = markNamedPart(makeMesh('watch_pendant_neck', neckGeo, matCase));
  neckMesh.rotation.z = -Math.PI * 0.5;
  neckMesh.position.set(L.rCase, pendY, 0);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const crownPivot = markNamedPart(mountPivotAtLocal('crown_pivot', animGroup, [L.rCase + L.pendantLen + 0.012 * S, pendY, 0], {
    role: 'winding_crown',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(16, L.rCrown, L.rCrown * 0.84, 0.5), 0.044 * S, 0.008 * S, {
    axis: 'x', bevelSegments: 2
  }));
  const crownMesh = markNamedPart(makeMesh('watch_winding_crown', crownGeo, matTrim));
  crownPivot.add(crownMesh);
  crownGeo.dispose();

  const crownCapGeo = makeLatheProfile([
    [0, 0], [L.rCrown * 0.74, 0], [L.rCrown * 0.52, 0.018 * S], [0, 0.024 * S]
  ], 16);
  const crownCap = makeMesh('watch_crown_cap', crownCapGeo, matCase);
  crownCap.rotation.z = -Math.PI * 0.5;
  crownCap.position.set(0.020 * S, 0, 0);
  crownPivot.add(crownCap);
  crownCapGeo.dispose();

  const crownGem = makeMesh('watch_crown_jewel', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0))), matJewel, false);
  crownGem.position.set(0.044 * S, 0, 0);
  crownPivot.add(crownGem);

  // Articulated oval bow ring straddling the pendant neck
  const bowPivot = markNamedPart(mountPivotAtLocal('bow_pivot', animGroup, [L.rCase + L.pendantLen * 0.56, pendY, 0], {
    role: 'bow_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-40, 40] }
  }));
  const bowPts = [];
  const bowRx = 0.095 * S;
  const bowRz = 0.088 * S;
  const bowSegs = 22;
  for (let i = 0; i < bowSegs; i++) {
    const t = (i / bowSegs) * Math.PI * 2;
    bowPts.push([bowRx * (0.85 - Math.cos(t)), 0, bowRz * Math.sin(t)]);
  }
  const bowGeo = makeTaperedTube(bowPts, 0.012 * S, 28, 10, { closed: true, profile: 'round' });
  const bowMesh = markNamedPart(makeMesh('watch_bow_ring', bowGeo, matTrim));
  bowPivot.add(bowMesh);
  bowGeo.dispose();

  // Hinged Hunter-Case Lid (`lid_pivot` at upper-rear rim `-Z`, zeroed rest pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  // Hollow domed hunter lid shell (clears crystal dome by >= 0.012*S when closed)
  const lidShellGeo = makeLatheProfile([
    [L.rCase * 0.90, 0],
    [L.rCase * 0.99, 0],
    [L.rCase * 1.00, 0.016 * S],
    [L.rCase * 0.94, 0.036 * S],
    [L.rCase * 0.72, L.lidOuterH * 0.82],
    [L.rCase * 0.38, L.lidOuterH * 0.96],
    [0, L.lidOuterH],
    [0, L.lidInnerH],
    [L.rCase * 0.48, L.lidInnerH * 0.95],
    [L.rCase * 0.78, L.lidInnerH * 0.74],
    [L.rCase * 0.90, 0.012 * S],
    [L.rCase * 0.90, 0]
  ], 36);
  const lidMesh = markNamedPart(makeMesh('watch_hunter_lid', lidShellGeo, matCase));
  lidMesh.position.set(0, 0, L.rCase);
  lidOffset.add(lidMesh);
  lidShellGeo.dispose();

  // Outer lid beaded rim & 8 radial sculpted filigree petals
  const lidRim = makeMesh('watch_lid_outer_rim', new THREE.TorusGeometry(L.rCase * 0.94, 0.013 * S, 8, 36), matTrim);
  lidRim.rotation.x = Math.PI * 0.5;
  lidRim.position.set(0, 0.026 * S, L.rCase);
  lidOffset.add(lidRim);

  const petalPts = [
    [-0.022 * S, 0], [0.022 * S, 0], [0.030 * S, L.rCase * 0.24],
    [0, L.rCase * 0.34], [-0.030 * S, L.rCase * 0.24]
  ];
  const petalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(petalPts, 0.010 * S, 0.003 * S, {
    axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1
  }));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const petal = makeMesh(`watch_lid_filigree_${i + 1}`, petalGeo, matTrim);
    petal.position.set(Math.sin(a) * L.rCase * 0.44, L.lidOuterH * 0.74, L.rCase + Math.cos(a) * L.rCase * 0.44);
    petal.rotation.set(Math.cos(a) * 0.16, a, -Math.sin(a) * 0.16);
    lidOffset.add(petal);
  }
  petalGeo.dispose();

  // Outer central crest medallion + circular engraved decal
  const outerMedGeo = makeLatheProfile([
    [0, L.lidOuterH - 0.006 * S],
    [L.rCase * 0.42, L.lidOuterH - 0.006 * S],
    [L.rCase * 0.40, L.lidOuterH + 0.010 * S],
    [0, L.lidOuterH + 0.010 * S]
  ], 28);
  const outerMed = markNamedPart(makeMesh('watch_lid_medallion', outerMedGeo, matTrim));
  outerMed.position.set(0, 0, L.rCase);
  lidOffset.add(outerMed);
  outerMedGeo.dispose();

  mountSurfaceDecal('watch_lid_outer_decal', outerMed, matLidOuterDecal, [L.rCase * 0.72, L.rCase * 0.72], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: lidOffset
  });

  // Inner lid engraving plate + circular sunburst decal (visible when open!)
  const innerPlateGeo = makeLatheProfile([
    [0, L.lidInnerH - 0.006 * S],
    [L.rCase * 0.62, L.lidInnerH - 0.006 * S],
    [L.rCase * 0.62, L.lidInnerH + 0.004 * S],
    [0, L.lidInnerH + 0.004 * S]
  ], 28);
  const innerPlate = markNamedPart(makeMesh('watch_lid_inner_plate', innerPlateGeo, matTrim));
  innerPlate.position.set(0, 0, L.rCase);
  lidOffset.add(innerPlate);
  innerPlateGeo.dispose();

  mountSurfaceDecal('watch_lid_inner_decal', innerPlate, matLidInnerDecal, [L.rCase * 1.12, L.rCase * 1.12], {
    face: '-y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: lidOffset
  });

  // Front lid thumb-catch lip
  const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.016 * S, 0.032 * S, 0.005 * S, 1, 2.8));
  const lidLip = makeMesh('watch_lid_thumb_lip', lipGeo, matTrim);
  lidLip.position.set(0, 0.010 * S, L.rCase * 2.0 + 0.012 * S);
  lidOffset.add(lidLip);
  lipGeo.dispose();

  // Optional draped antique brass chain & wax-seal fob resting cleanly on y >= 0
  let fobGroup = null;
  if (L.hasChainFob) {
    const chainGroup = makeGroup('watch_chain_assembly');
    const linkGeo = new THREE.TorusGeometry(0.022 * S, 0.0065 * S, 8, 14);
    const bowTipX = L.rCase + L.pendantLen * 0.56 + bowRx * 1.85;
    const linkCount = 15;
    const pts = [];
    for (let i = 0; i <= linkCount; i++) {
      const t = i / linkCount;
      const x = bowTipX + Math.sin(t * Math.PI * 0.85) * 0.14 * S - t * t * 0.24 * S;
      const z = t * (L.rCase + 0.16 * S) + Math.sin(t * Math.PI) * 0.04 * S;
      const y = i < 4
        ? pendY * (1 - i / 4) + (0.024 * S) * (i / 4)
        : 0.024 * S;
      pts.push([x, y, z]);
    }
    for (let i = 0; i < linkCount; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const mx = (p0[0] + p1[0]) * 0.5;
      const my = (p0[1] + p1[1]) * 0.5;
      const mz = (p0[2] + p1[2]) * 0.5;
      const yaw = Math.atan2(p1[0] - p0[0], p1[2] - p0[2]);
      const link = makeMesh(`watch_chain_link_${i + 1}`, linkGeo, i % 2 === 0 ? matTrim : matCase);
      link.position.set(mx, my, mz);
      link.rotation.set(i % 2 === 0 ? Math.PI * 0.5 : 0.28, yaw, 0);
      chainGroup.add(link);
    }
    linkGeo.dispose();

    const endPt = pts[linkCount];
    fobGroup = makeGroup('watch_seal_fob');
    fobGroup.position.set(endPt[0] - 0.04 * S, 0, endPt[2] + 0.03 * S);

    const fobBodyGeo = makeLatheProfile([
      [0, 0], [L.rFob, 0], [L.rFob * 1.04, 0.016 * S],
      [L.rFob * 0.78, 0.040 * S], [L.rFob * 0.52, 0.082 * S],
      [L.rFob * 0.62, 0.106 * S], [L.rFob * 0.34, 0.128 * S], [0, 0.132 * S]
    ], 8);
    const fobBody = markNamedPart(makeMesh('watch_fob_body', fobBodyGeo, matCase));
    fobGroup.add(fobBody);
    fobBodyGeo.dispose();

    const fobRing = makeMesh('watch_fob_ring', new THREE.TorusGeometry(0.024 * S, 0.006 * S, 8, 14), matTrim);
    fobRing.position.set(0, 0.144 * S, 0);
    fobGroup.add(fobRing);

    const fobGem = makeMesh('watch_fob_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0))), matJewel, false);
    fobGem.scale.set(1.1, 0.6, 1.1);
    fobGem.position.set(0, 0.062 * S, L.rFob * 0.56);
    fobGroup.add(fobGem);

    const fobTbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.8));
    const fobTbar = makeMesh('watch_fob_tbar', fobTbarGeo, matTrim);
    fobTbar.position.set(0.04 * S, 0.014 * S, -L.rFob * 1.35);
    fobTbar.rotation.y = 0.55;
    fobGroup.add(fobTbar);
    fobTbarGeo.dispose();

    chainGroup.add(fobGroup);
    animGroup.add(chainGroup);
  }

  // Strongly-bound Sockets
  addSocket('interior_socket', animGroup, [0, L.dialTopY + 0.036 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidOuterH + 0.012 * S, L.rCase], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', bowPivot, [bowRx * 1.85, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  // Low-poly analytical colliders
  addAutoCollider([caseMesh, lidMesh, neckMesh], {
    name: 'col_pocket_watch_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (fobGroup) {
    addAutoCollider(fobGroup, {
      name: 'col_pocket_watch_fob',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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