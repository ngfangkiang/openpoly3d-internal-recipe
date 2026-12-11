// Asset: giant_crimped_bottle_cap | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Oversized stylized vinyl-chibi crimped crown bottle cap prop with fluted skirt, cork liner & vintage graphic decal
// Archetype: interactive_prop | Rig: static_diorama | Align: auto-bottom

export const meta = {
  id: 'giant_crimped_bottle_cap',
  name: 'Giant Crimped Bottle Cap',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stackable_platform', 'customizable_colorway', 'night_accent_glow'],
  sceneTags: ['minigame', 'bottle_cap', 'oversized', 'retro', 'soda', 'prop', 'platform'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Flat top crown medallion center for stacking miniature props, pickups, or players',
    front_entry: 'Front outer rim anchor for bumper triggers or directional status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cherry_cola',
      options: ['cherry_cola', 'citrus_lime', 'cobalt_fizz', 'ginger_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    capDiameter: {
      type: 'number',
      group: 'proportion',
      default: 1.30,
      min: 0.95,
      max: 1.65,
      step: 0.05
    },
    crimpCount: {
      type: 'number',
      group: 'structure',
      default: 21,
      min: 15,
      max: 27,
      step: 3
    },
    hasBadgeAndRimClips: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Cherry Soda Crown',
      values: { colorway: 'cherry_cola', accentColor: '', capDiameter: 1.30, crimpCount: 21, hasBadgeAndRimClips: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Vintage Lime Cap',
      values: { colorway: 'citrus_lime', accentColor: '', capDiameter: 0.95, crimpCount: 18, hasBadgeAndRimClips: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Jumbo Arcade Cobalt Cap',
      values: { colorway: 'cobalt_fizz', accentColor: '', capDiameter: 1.65, crimpCount: 27, hasBadgeAndRimClips: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Arcade Crown',
      values: { colorway: 'cobalt_fizz', accentColor: '#00E5FF', capDiameter: 1.35, crimpCount: 21, hasBadgeAndRimClips: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Clean Ginger Tin Cap',
      values: { colorway: 'ginger_gold', accentColor: '#FF9E2C', capDiameter: 1.50, crimpCount: 15, hasBadgeAndRimClips: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'giant_striped_drinking_straw',
    'oversized_soda_can_platform',
    'vintage_bottle_opener_bridge',
    'fizzy_bubble_bounce_pad'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cherry_cola', 'citrus_lime', 'cobalt_fizz', 'ginger_gold'], 'cherry_cola');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const capDiameter = clamp(options.capDiameter, 0.95, 1.65, 1.30);
  const crimpCount = clampInt(options.crimpCount, 15, 27, 21);
  const hasBadgeAndRimClips = options.hasBadgeAndRimClips !== undefined ? Boolean(options.hasBadgeAndRimClips) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, capDiameter, crimpCount, hasBadgeAndRimClips, nightMode, scale: scaleVal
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
    cherry_cola: { enamel: '#C93B4B', trim: '#FFF6E5', tin: '#B8C4D0', cork: '#B88958', rubber: '#3A414A', glow: '#FF9E2C', decalBg: '#B82E3E', label: 'FIZZ' },
    citrus_lime: { enamel: '#3B8C5A', trim: '#FFF6E5', tin: '#C2CDD8', cork: '#BE9260', rubber: '#363E46', glow: '#A8FF3E', decalBg: '#2E7448', label: 'ZEST' },
    cobalt_fizz: { enamel: '#2F6FD6', trim: '#EEF5FB', tin: '#B8C4D0', cork: '#B58555', rubber: '#2E333B', glow: '#00E5FF', decalBg: '#2458B0', label: 'POP!' },
    ginger_gold: { enamel: '#D4A24C', trim: '#FFF6E5', tin: '#C4CCD4', cork: '#A67848', rubber: '#4A3A2E', glow: '#FF9E2C', decalBg: '#B88430', label: 'BREW' }
  };
  const pal = PALETTES[colorway] || PALETTES.cherry_cola;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rCap = (capDiameter * 0.5) * S;
  const capHeight = Math.max(0.22 * S, rCap * 0.40);
  const rCrownTop = rCap * 0.80;
  const rCrownShoulder = rCap * 0.87;
  const rCrownBase = rCap * 0.91;
  const rCrimpOuter = rCap * 1.03;
  const rCrimpInner = rCap * 0.90;
  const rPlate = rCap * 0.71;
  const rCork = rCap * 0.78;
  const topPlateY = capHeight - 0.008 * S;
  const topPlateH = 0.022 * S;
  const topPlateTopY = topPlateY + topPlateH * 0.5;
  const rolledRimY = 0.018 * S;
  const rRolledTube = 0.018 * S;
  const smoothVal = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, rCap, capHeight, rCrownTop, rCrownShoulder, rCrownBase,
    rCrimpOuter, rCrimpInner, rPlate, rCork,
    topPlateY, topPlateH, topPlateTopY, rolledRimY, rRolledTube,
    crimpCount, hasBadgeAndRimClips, smoothVal
  });

  const matEnamel = makeMat('mat_cap_enamel', 'primary_surface', {
    color: pal.enamel,
    roughness: 0.26,
    metalness: 0.16,
    hdrMetalness: 0.36,
    clearcoat: 0.55,
    clearcoatRoughness: 0.18,
    weathering: 'subtle'
  });
  const matTin = makeMat('mat_cap_tinplate', 'metal_hardware', {
    color: pal.tin,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_cap_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.42,
    metalness: 0.14,
    hdrMetalness: 0.38
  });
  const matCork = makeMat('mat_cap_cork', 'wood_natural', {
    color: pal.cork,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork',
    normalScale: 0.7
  });
  const matRubber = makeMat('mat_cap_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.5
  });
  const matGlow = makeMat('mat_cap_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cherry_cola;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cap_enamel) matByName.mat_cap_enamel.color.set(p.enamel);
    if (matByName.mat_cap_tinplate) matByName.mat_cap_tinplate.color.set(p.tin);
    if (matByName.mat_cap_trim) matByName.mat_cap_trim.color.set(p.trim);
    if (matByName.mat_cap_cork) matByName.mat_cap_cork.color.set(p.cork);
    if (matByName.mat_cap_rubber) matByName.mat_cap_rubber.color.set(p.rubber);
    if (matByName.mat_cap_glow) {
      matByName.mat_cap_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cap_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_cap_glow, gHex, 1.45);
    }
  });

  const makeScallopPoints = (count, rMid, amp, stepsPerTooth) => {
    const pts = [];
    const total = count * stepsPerTooth;
    for (let i = 0; i < total; i++) {
      const theta = (i / total) * Math.PI * 2;
      const wave = Math.cos(count * theta);
      const shaped = wave >= 0 ? Math.pow(wave, 0.85) : -Math.pow(-wave, 0.85);
      const r = rMid + amp * shaped;
      pts.push([Math.cos(theta) * r, Math.sin(theta) * r]);
    }
    return pts;
  };

  // Primary 1: Domed Crown Body (watertight Lathe)
  const crownPairs = [
    [0, 0.052 * S],
    [L.rCork * 0.94, 0.052 * S],
    [L.rCrownBase * 0.98, 0.022 * S],
    [L.rCrownBase, 0.055 * S],
    [L.rCrownShoulder, L.capHeight * 0.72],
    [L.rCrownTop * 1.03, L.capHeight * 0.91],
    [L.rCrownTop, L.capHeight],
    [L.rPlate + 0.025 * S, L.capHeight - 0.010 * S],
    [L.rPlate * 0.96, L.capHeight - 0.015 * S],
    [0, L.capHeight - 0.015 * S]
  ];
  const crownGeo = makeLatheProfile(crownPairs, lodSeg(42, 24), null, 38);
  const crownMesh = markNamedPart(makeMesh('cap_crown_shell', crownGeo, matEnamel));
  animGroup.add(crownMesh);
  crownGeo.dispose();

  // Primary 2: Flared Lower Crimped Skirt Flange & Mid-Skirt Scallop Tier
  const rFlangeMid = (L.rCrimpOuter + L.rCrimpInner) * 0.5;
  const flangeAmp = (L.rCrimpOuter - L.rCrimpInner) * 0.5;
  const lowerCrimpPts = makeScallopPoints(L.crimpCount, rFlangeMid, flangeAmp, 4);
  const lowerFlangeH = L.capHeight * 0.32;
  const lowerFlangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    lowerCrimpPts,
    lowerFlangeH,
    0.010 * S,
    { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 2, creaseDeg: 40 }
  ));
  const lowerFlangeMesh = markNamedPart(makeMesh('cap_crimp_flange', lowerFlangeGeo, matEnamel));
  lowerFlangeMesh.position.set(0, 0.014 * S + lowerFlangeH * 0.5, 0);
  animGroup.add(lowerFlangeMesh);
  lowerFlangeGeo.dispose();

  const upperCrimpPts = makeScallopPoints(L.crimpCount, rFlangeMid * 0.962, flangeAmp * 0.62, 4);
  const upperFlangeH = L.capHeight * 0.30;
  const upperFlangeGeo = makeBeveledExtrude(
    upperCrimpPts,
    upperFlangeH,
    0.009 * S,
    { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 2, creaseDeg: 40 }
  );
  const upperFlangeMesh = markNamedPart(makeMesh('cap_crimp_shoulder', upperFlangeGeo, matEnamel));
  upperFlangeMesh.position.set(0, 0.014 * S + lowerFlangeH + upperFlangeH * 0.44, 0);
  animGroup.add(upperFlangeMesh);
  upperFlangeGeo.dispose();

  // Primary 3: Individual Sculpted Fluted Crimp Ribs (tilted outward to sell stamped steel pleats)
  const ribW = Math.min(0.068 * S, (2 * Math.PI * L.rCrimpOuter / L.crimpCount) * 0.42);
  const ribH = L.capHeight * 0.72;
  const ribD = 0.056 * S;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(ribW, ribH, ribD, 0.012 * S, {
    segments: 2, smoothness: L.smoothVal, taper: 0.86
  }));
  const ribFootGeo = new THREE.SphereGeometry(ribW * 0.54, 8, 6);
  for (let i = 0; i < L.crimpCount; i++) {
    const theta = (i / L.crimpCount) * Math.PI * 2;
    const radialDist = rFlangeMid + flangeAmp * 0.48;
    const rib = makeMesh(`cap_crimp_rib_${i}`, ribGeo, matEnamel);
    rib.position.set(Math.cos(theta) * radialDist, 0.022 * S + ribH * 0.48, Math.sin(theta) * radialDist);
    rib.rotation.order = 'YXZ';
    rib.rotation.y = Math.atan2(Math.cos(theta), Math.sin(theta));
    rib.rotation.x = -0.17;
    animGroup.add(rib);

    if (i % 3 === 0) {
      const bead = makeMesh(`cap_crimp_bead_${i}`, ribFootGeo, matTin);
      const rBeadPos = L.rCrimpOuter - 0.008 * S;
      bead.scale.set(1.0, 0.72, 1.0);
      bead.position.set(Math.cos(theta) * rBeadPos, 0.020 * S, Math.sin(theta) * rBeadPos);
      animGroup.add(bead);
    }
  }
  ribGeo.dispose();
  ribFootGeo.dispose();

  // Secondary 1: Brushed Raw-Tin Rolled Bottom Rim & Shoulder Bead
  const rolledRimGeo = new THREE.TorusGeometry(rFlangeMid * 0.99, L.rRolledTube, lodSeg(10, 8), lodSeg(40, 24));
  const rolledRimMesh = markNamedPart(makeMesh('cap_rolled_rim', rolledRimGeo, matTin));
  rolledRimMesh.rotation.x = Math.PI / 2;
  rolledRimMesh.position.set(0, L.rolledRimY, 0);
  animGroup.add(rolledRimMesh);
  rolledRimGeo.dispose();

  const shoulderBeadGeo = new THREE.TorusGeometry(L.rCrownTop, 0.015 * S, lodSeg(10, 8), lodSeg(40, 24));
  const shoulderBeadMesh = markNamedPart(makeMesh('cap_shoulder_bead', shoulderBeadGeo, matTrim));
  shoulderBeadMesh.rotation.x = Math.PI / 2;
  shoulderBeadMesh.position.set(0, L.capHeight + 0.002 * S, 0);
  animGroup.add(shoulderBeadMesh);
  shoulderBeadGeo.dispose();

  // Secondary 2: Matte Cork Underside Sealing Liner (high roughness contrast)
  const corkPairs = [
    [0, 0.010 * S],
    [L.rCork, 0.010 * S],
    [L.rCork * 1.02, 0.026 * S],
    [L.rCork * 0.98, 0.068 * S],
    [0, 0.068 * S]
  ];
  const corkGeo = makeLatheProfile(corkPairs, lodSeg(32, 20), null, 35);
  const corkMesh = markNamedPart(makeMesh('cap_cork_liner', corkGeo, matCork));
  animGroup.add(corkMesh);
  corkGeo.dispose();

  // Secondary 3: Raised Flat Top Medallion Plate & Vintage Graphic Decal
  const platePairs = [
    [0, L.topPlateY - L.topPlateH * 0.5],
    [L.rPlate * 1.01, L.topPlateY - L.topPlateH * 0.5],
    [L.rPlate, L.topPlateTopY - 0.005 * S],
    [L.rPlate * 0.97, L.topPlateTopY],
    [0, L.topPlateTopY]
  ];
  const plateGeo = makeLatheProfile(platePairs, lodSeg(36, 22), null, 36);
  const topPlateMesh = markNamedPart(makeMesh('cap_top_plate', plateGeo, matEnamel));
  animGroup.add(topPlateMesh);
  plateGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_cap_top_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.48;
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    // Sunburst rays
    ctx2d.save();
    ctx2d.translate(cx, cy);
    ctx2d.fillStyle = 'rgba(255, 246, 229, 0.14)';
    for (let i = 0; i < 12; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(0, 0);
      ctx2d.arc(0, 0, r * 0.92, (i * 2 * Math.PI) / 12, ((i + 0.45) * 2 * Math.PI) / 12);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.restore();

    // Concentric cream vintage borders
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = pal.glow;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.80, 0, Math.PI * 2);
    ctx2d.stroke();

    // Ribbon banner across center
    ctx2d.fillStyle = pal.trim;
    ctx2d.fillRect(cx - r * 0.72, cy - r * 0.24, r * 1.44, r * 0.48);
    ctx2d.strokeStyle = '#2E333B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(cx - r * 0.72, cy - r * 0.24, r * 1.44, r * 0.48);

    // Bold retro title text
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.font = 'bold 94px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.label, cx, cy + 4, r * 1.28);

    // Sub-arc stars & fizz bubbles
    ctx2d.fillStyle = pal.trim;
    for (const [bx, by, br] of [[-0.36, -0.48, 12], [0, -0.56, 16], [0.36, -0.48, 12], [-0.28, 0.48, 11], [0.28, 0.48, 11], [0, 0.56, 14]]) {
      ctx2d.beginPath();
      ctx2d.arc(cx + bx * r, cy + by * r, br, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.30, metalness: 0.12 });

  const decalDia = (L.rPlate * 2) * 0.88;
  mountSurfaceDecal('cap_top_emblem_decal', topPlateMesh, matTopDecal, [decalDia, decalDia], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Cardinal Night-Glow Studs (always present for valid NIGHT_ROUNDTRIP across all 5 presets)
  const studCollarGeo = new THREE.CylinderGeometry(0.024 * S, 0.028 * S, 0.018 * S, 8);
  const studGemGeo = new THREE.SphereGeometry(0.017 * S, 8, 6);
  const rStudRing = (L.rCrownTop + L.rPlate) * 0.51;
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5;
    const sx = Math.sin(ang) * rStudRing;
    const sz = Math.cos(ang) * rStudRing;
    const collar = makeMesh(`cap_cardinal_collar_${i}`, studCollarGeo, matTin);
    collar.position.set(sx, L.capHeight + 0.002 * S, sz);
    animGroup.add(collar);

    const gem = makeMesh(`cap_cardinal_glow_${i}`, studGemGeo, matGlow, false);
    gem.position.set(sx, L.capHeight + 0.012 * S, sz);
    animGroup.add(gem);
  }
  studCollarGeo.dispose();
  studGemGeo.dispose();

  // Tertiary & Structure Toggle: Raised Medallion Bezel, 4 Bumper Rim Clips, Rivets & Asymmetric Opener Pry-Tab
  if (L.hasBadgeAndRimClips) {
    const bezelGeo = new THREE.TorusGeometry(L.rPlate + 0.014 * S, 0.016 * S, lodSeg(10, 8), lodSeg(36, 22));
    const bezelMesh = markNamedPart(makeMesh('cap_badge_bezel', bezelGeo, matTin));
    bezelMesh.rotation.x = Math.PI / 2;
    bezelMesh.position.set(0, L.topPlateTopY - 0.002 * S, 0);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
    const pipGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI * 0.25) + Math.PI * 0.125;
      const rx = Math.sin(ang) * (L.rPlate + 0.014 * S);
      const rz = Math.cos(ang) * (L.rPlate + 0.014 * S);
      const rivet = makeMesh(`cap_bezel_rivet_${i}`, rivetGeo, matTrim);
      rivet.position.set(rx, L.topPlateTopY + 0.012 * S, rz);
      animGroup.add(rivet);

      const px = Math.sin(ang) * (L.rCrownShoulder * 0.99);
      const pz = Math.cos(ang) * (L.rCrownShoulder * 0.99);
      const pip = makeMesh(`cap_shoulder_pip_${i}`, pipGeo, matGlow, false);
      pip.position.set(px, L.capHeight * 0.78, pz);
      animGroup.add(pip);
    }
    rivetGeo.dispose();
    pipGeo.dispose();

    // 4 Chunky Rubber-Padded Bumper Rim Clips (diagonal corners for minigame platform grip)
    const clipBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.capHeight * 0.68, 0.075 * S, 0.014 * S, {
      segments: 2, smoothness: L.smoothVal
    }));
    const clipPadGeo = makeRoundedBox(0.088 * S, L.capHeight * 0.44, 0.032 * S, 0.008 * S, {
      segments: 1, smoothness: 2.2
    });
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const rClipPos = L.rCrimpOuter - 0.004 * S;
      const clip = makeMesh(`cap_rim_clip_${i}`, clipBodyGeo, matTin);
      clip.position.set(Math.sin(ang) * rClipPos, L.capHeight * 0.42, Math.cos(ang) * rClipPos);
      clip.rotation.y = ang;
      animGroup.add(clip);

      const rPadPos = L.rCrimpOuter + 0.028 * S;
      const pad = makeMesh(`cap_rim_pad_${i}`, clipPadGeo, matRubber);
      pad.position.set(Math.sin(ang) * rPadPos, L.capHeight * 0.42, Math.cos(ang) * rPadPos);
      pad.rotation.y = ang;
      animGroup.add(pad);
    }
    clipBodyGeo.dispose();
    clipPadGeo.dispose();

    // Asymmetric Hero Accent: Vintage Bottle-Opener Pry-Notch Tab & Keyring Loop on front-right rim
    const pryAng = -0.32;
    const pryTabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.075 * S, -0.055 * S], [0.075 * S, -0.055 * S], [0.052 * S, 0.075 * S], [-0.052 * S, 0.075 * S]],
      0.024 * S,
      0.006 * S,
      { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2 }
    ));
    const pryTab = markNamedPart(makeMesh('cap_pry_notch_tab', pryTabGeo, matTin));
    const rPryPos = L.rCrimpOuter + 0.018 * S;
    pryTab.position.set(Math.sin(pryAng) * rPryPos, L.capHeight * 0.52, Math.cos(pryAng) * rPryPos);
    pryTab.rotation.order = 'YXZ';
    pryTab.rotation.y = pryAng;
    pryTab.rotation.x = 0.26;
    animGroup.add(pryTab);
    pryTabGeo.dispose();

    const pryRingGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 16);
    const pryRing = makeMesh('cap_pry_ring', pryRingGeo, matTrim);
    const rRingPos = L.rCrimpOuter + 0.068 * S;
    pryRing.position.set(Math.sin(pryAng) * rRingPos, L.capHeight * 0.48, Math.cos(pryAng) * rRingPos);
    pryRing.rotation.order = 'YXZ';
    pryRing.rotation.y = pryAng;
    pryRing.rotation.x = Math.PI * 0.5 + 0.26;
    animGroup.add(pryRing);
    pryRingGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.topPlateTopY + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, L.capHeight * 0.5, L.rCrimpOuter + 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_bottle_cap_body',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}