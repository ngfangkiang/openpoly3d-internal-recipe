// Asset: giant_soda_cap | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Oversized crimped metal soda bottle crown cap obstacle/platform with cork gasket,
// retro enamel brand decal, recessed neon rim groove, and optional condensation/fizz cluster.

export const meta = {
  id: 'giant_soda_cap',
  name: 'Giant Soda Cap',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'walkable_platform', 'customizable_colorway', 'night_glow'],
  sceneTags: ['minigame', 'soda', 'cap', 'giant', 'prop', 'platform', 'retro', 'casual'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the domed soda cap for stacking props or character landings',
    front_entry: 'Front ground approach anchor facing +Z',
    slot_1: 'Secondary off-center surface mount on the cap crown for collectibles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_cola',
      options: ['classic_cola', 'citrus_lime', 'berry_spark', 'retro_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    capDiameter: {
      type: 'number',
      group: 'proportion',
      default: 2.00,
      min: 1.50,
      max: 2.40,
      step: 0.10
    },
    crimpCount: {
      type: 'number',
      group: 'structure',
      default: 20,
      min: 14,
      max: 24,
      step: 2
    },
    hasFizzBubbles: {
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
      min: 0.70,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Cola Giant Cap',
      values: { colorway: 'classic_cola', accentColor: '', capDiameter: 2.00, crimpCount: 20, hasFizzBubbles: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Citrus Cap',
      values: { colorway: 'citrus_lime', accentColor: '', capDiameter: 1.50, crimpCount: 16, hasFizzBubbles: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Mega Berry Arena Cap',
      values: { colorway: 'berry_spark', accentColor: '', capDiameter: 2.40, crimpCount: 24, hasFizzBubbles: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Fizz Night Cap',
      values: { colorway: 'berry_spark', accentColor: '#00E5FF', capDiameter: 2.10, crimpCount: 20, hasFizzBubbles: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Retro Cream Cap',
      values: { colorway: 'retro_cream', accentColor: '#FF9E2C', capDiameter: 1.80, crimpCount: 18, hasFizzBubbles: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'giant_soda_can',
    'giant_boba_straw',
    'giant_ice_cube',
    'giant_bottle_opener'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeSmoothBlob, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_cola', 'citrus_lime', 'berry_spark', 'retro_cream'], 'classic_cola');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const capDiameter = clamp(options.capDiameter, 1.50, 2.40, 2.00);
  const crimpCount = clampInt(options.crimpCount, 14, 24, 20);
  const hasFizzBubbles = options.hasFizzBubbles !== undefined ? Boolean(options.hasFizzBubbles) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, capDiameter, crimpCount, hasFizzBubbles, nightMode, scale: scaleVal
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
    classic_cola: { enamel: '#C93B4B', trim: '#FFF6E5', steel: '#B8C4D0', cork: '#B88754', glow: '#FF9E2C', brand: 'FIZZ POP', sub: 'CLASSIC COLA', ray: '#A82A38' },
    citrus_lime:  { enamel: '#3B8C5A', trim: '#FFF6E5', steel: '#C2CDD8', cork: '#B68A58', glow: '#7CFF6B', brand: 'ZING LIME', sub: 'CITRUS SODA', ray: '#2B6E44' },
    berry_spark:  { enamel: '#2F6FD6', trim: '#FFF6E5', steel: '#BAC6D4', cork: '#AE8254', glow: '#00E5FF', brand: 'BERRY POP', sub: 'SPARKLING', ray: '#2153A8' },
    retro_cream:  { enamel: '#E2B45C', trim: '#6E3F24', steel: '#C6CED6', cork: '#A87948', glow: '#FF9E2C', brand: 'CREAM SODA', sub: 'EST. 1958', ray: '#C7963E' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_cola;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rOuter = capDiameter * 0.5 * S;
  const capH = 0.34 * S;
  const domeLift = 0.048 * S;
  const capTopY = capH + domeLift;
  const rTop = rOuter * 0.83;
  const rSkirtTop = rOuter * 0.87;
  const rSkirtBot = rOuter * 0.94;
  const rRing = rTop * 0.93;
  const rGroove = rSkirtTop - 0.008 * S;
  const decalDiam = rTop * 1.62;
  const L = strictLayout({
    S, rOuter, capH, domeLift, capTopY, rTop, rSkirtTop, rSkirtBot, rRing, rGroove, decalDiam, crimpCount
  });

  const matEnamel = makeMat('mat_cap_enamel', 'primary_surface', {
    color: pal.enamel,
    roughness: 0.34,
    metalness: 0.24,
    hdrMetalness: 0.48,
    clearcoat: 0.35,
    clearcoatRoughness: 0.18,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_cap_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.44,
    metalness: 0.14
  });
  const matSteel = makeMat('mat_cap_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCork = makeMat('mat_cap_cork', 'wood_natural', {
    color: pal.cork,
    roughness: 0.86,
    metalness: 0.0,
    microKind: 'cork'
  });
  const matDroplet = makeMat('mat_cap_droplet', 'glass_clear', {
    color: '#DDF6FF',
    roughness: 0.09,
    metalness: 0.10,
    transparent: true,
    opacity: 0.58,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_cap_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_cola;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cap_enamel) matByName.mat_cap_enamel.color.set(p.enamel);
    if (matByName.mat_cap_trim) matByName.mat_cap_trim.color.set(p.trim);
    if (matByName.mat_cap_steel) matByName.mat_cap_steel.color.set(p.steel);
    if (matByName.mat_cap_cork) matByName.mat_cap_cork.color.set(p.cork);
    if (matByName.mat_cap_glow) {
      matByName.mat_cap_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cap_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_cap_glow, gHex, 1.35);
    }
  });

  const crownGeo = makeLatheProfile([
    [0, 0.058 * S],
    [L.rSkirtBot - 0.065 * S, 0.058 * S],
    [L.rSkirtBot - 0.045 * S, 0.012 * S],
    [L.rSkirtBot - 0.022 * S, 0.0],
    [L.rSkirtBot, 0.016 * S],
    [L.rSkirtBot * 0.985, 0.068 * S],
    [L.rSkirtTop, L.capH - 0.055 * S],
    [L.rSkirtTop - 0.018 * S, L.capH - 0.032 * S],
    [L.rTop + 0.018 * S, L.capH - 0.010 * S],
    [L.rTop, L.capH + 0.008 * S],
    [L.rTop * 0.72, L.capH + L.domeLift * 0.62],
    [L.rTop * 0.38, L.capH + L.domeLift * 0.90],
    [0, L.capTopY]
  ], 40);
  const crownMesh = markNamedPart(makeMesh('cap_crown_shell', crownGeo, matEnamel));
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const corkGeo = makeLatheProfile([
    [0, 0.020 * S],
    [L.rSkirtBot * 0.42, 0.020 * S],
    [L.rSkirtBot * 0.48, 0.030 * S],
    [L.rSkirtBot * 0.56, 0.020 * S],
    [L.rSkirtBot * 0.78, 0.020 * S],
    [L.rSkirtBot - 0.072 * S, 0.036 * S],
    [L.rSkirtBot - 0.072 * S, 0.056 * S],
    [0, 0.056 * S]
  ], 28);
  const corkMesh = markNamedPart(makeMesh('cap_cork_gasket', corkGeo, matCork));
  animGroup.add(corkMesh);
  corkGeo.dispose();

  const trimRingGeo = new THREE.TorusGeometry(L.rRing, 0.018 * S, 10, 36);
  const trimRing = markNamedPart(makeMesh('cap_embossed_ring', trimRingGeo, matTrim));
  trimRing.rotation.x = Math.PI / 2;
  trimRing.position.set(0, L.capH + L.domeLift * 0.24, 0);
  animGroup.add(trimRing);
  trimRingGeo.dispose();

  const glowRingGeo = new THREE.TorusGeometry(L.rGroove, 0.012 * S, 8, 36);
  const glowRing = markNamedPart(makeMesh('cap_neon_groove', glowRingGeo, matGlow, false));
  glowRing.rotation.x = Math.PI / 2;
  glowRing.position.set(0, L.capH - 0.032 * S, 0);
  animGroup.add(glowRing);
  glowRingGeo.dispose();

  const bottomLipGeo = new THREE.TorusGeometry(L.rSkirtBot - 0.010 * S, 0.016 * S, 8, 36);
  const bottomLip = markNamedPart(makeMesh('cap_rolled_rim', bottomLipGeo, matSteel));
  bottomLip.rotation.x = Math.PI / 2;
  bottomLip.position.set(0, 0.016 * S, 0);
  animGroup.add(bottomLip);
  bottomLipGeo.dispose();

  const fluteArc = (Math.PI * 2 * L.rSkirtBot) / L.crimpCount;
  const fluteW = clamp(fluteArc * 0.54, 0.08 * S, 0.19 * S, 0.14 * S);
  const fluteH = L.capH - 0.068 * S;
  const fluteD = 0.092 * S;
  const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(fluteW, fluteH, fluteD, 0.022 * S, 1, 2.35, 0.72));
  const rFlute = (L.rSkirtTop + L.rSkirtBot) * 0.5 - 0.008 * S;
  for (let i = 0; i < L.crimpCount; i++) {
    const ang = (i / L.crimpCount) * Math.PI * 2;
    const flute = makeMesh(`cap_crimp_${i + 1}`, fluteGeo, i % 2 === 0 ? matSteel : matEnamel);
    flute.position.set(Math.sin(ang) * rFlute, fluteH * 0.5 + 0.018 * S, Math.cos(ang) * rFlute);
    flute.rotation.y = ang;
    flute.rotation.x = -0.14;
    animGroup.add(flute);
  }
  fluteGeo.dispose();

  const pryLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.042 * S, 0.085 * S, 0.012 * S, 1, 2.4));
  const pryLip = markNamedPart(makeMesh('cap_rear_pry_tab', pryLipGeo, matSteel));
  pryLip.position.set(0, 0.036 * S, -(L.rSkirtBot + 0.012 * S));
  pryLip.rotation.x = 0.18;
  animGroup.add(pryLip);
  pryLipGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (const [idx, rx] of [[1, -0.075 * S], [2, 0.075 * S]]) {
    const riv = makeMesh(`cap_rear_rivet_${idx}`, rivetGeo, matTrim);
    riv.position.set(rx, 0.048 * S, -(L.rSkirtBot + 0.032 * S));
    animGroup.add(riv);
  }
  rivetGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_cap_brand_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.48;
    ctx2d.fillStyle = pal.enamel;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.save();
    ctx2d.translate(cx, cy);
    for (let r = 0; r < 16; r++) {
      ctx2d.fillStyle = r % 2 === 0 ? pal.ray : pal.enamel;
      ctx2d.beginPath();
      ctx2d.moveTo(0, 0);
      ctx2d.arc(0, 0, rad, (r * Math.PI) / 8, ((r + 1) * Math.PI) / 8);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.restore();

    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.trim;
    ctx2d.fillRect(w * 0.12, h * 0.37, w * 0.76, h * 0.26);
    ctx2d.strokeStyle = pal.ray;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(w * 0.14, h * 0.39, w * 0.72, h * 0.22);

    ctx2d.fillStyle = pal.enamel;
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.brand, cx, cy - 2, w * 0.66);

    ctx2d.fillStyle = pal.trim;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText(pal.sub, cx, h * 0.73, w * 0.56);

    for (const [bx, by, br] of [[0.30, 0.25, 14], [0.70, 0.24, 18], [0.64, 0.30, 9], [0.36, 0.29, 8]]) {
      ctx2d.fillStyle = 'rgba(255,255,255,0.85)';
      ctx2d.beginPath();
      ctx2d.arc(w * bx, h * by, br, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 512, height: 512, roughness: 0.30, metalness: 0.14, clipCircle: true });

  mountSurfaceDecal('cap_top_emblem', crownMesh, matBrandDecal, [L.decalDiam, L.decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (hasFizzBubbles) {
    const dropSpecs = [
      [0.36, 0.34, 0.052, 11],
      [0.48, 0.20, 0.036, 17],
      [-0.28, 0.44, 0.044, 23],
      [-0.46, -0.22, 0.048, 29],
      [0.22, -0.46, 0.038, 37],
      [0.58, -0.14, 0.032, 43]
    ];
    for (let i = 0; i < dropSpecs.length; i++) {
      const [ux, uz, rDropBase, seedVal] = dropSpecs[i];
      const dx = ux * L.rTop;
      const dz = uz * L.rTop;
      const radialFrac = Math.min(1, Math.hypot(dx, dz) / L.rTop);
      const domeY = L.capH + L.domeLift * (1 - radialFrac * radialFrac * 0.82);
      const rDrop = rDropBase * S;
      const dropGeo = makeSmoothBlob(rDrop, {
        wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.5, scaleX: 1.15, scaleY: 0.62, scaleZ: 1.05, seed: seedVal
      });
      const drop = makeMesh(`cap_condensation_${i + 1}`, dropGeo, matDroplet, false);
      drop.position.set(dx, domeY + rDrop * 0.24, dz);
      drop.rotation.y = rand() * Math.PI * 2;
      animGroup.add(drop);
      dropGeo.dispose();
    }

    const fizzSpecs = [
      [0.74, 0.36, 0.072],
      [0.64, 0.48, 0.048],
      [0.80, 0.22, 0.040]
    ];
    for (let i = 0; i < fizzSpecs.length; i++) {
      const [ux, uz, rBubBase] = fizzSpecs[i];
      const bx = ux * L.rTop;
      const bz = uz * L.rTop;
      const rBub = rBubBase * S;
      const bubGeo = new THREE.SphereGeometry(rBub, 12, 10);
      const bub = markNamedPart(makeMesh(`cap_fizz_orb_${i + 1}`, bubGeo, matGlow, false));
      bub.position.set(bx, L.capH + rBub * 0.68, bz);
      animGroup.add(bub);
      bubGeo.dispose();
    }

    const puddleGeo = makeSmoothBlob(0.14 * S, {
      wSeg: 10, hSeg: 6, amp: 0.12, freq: 3.0, scaleX: 1.25, scaleY: 0.16, scaleZ: 1.15, seed: 53
    });
    const puddleX = -L.rOuter * 0.94;
    const puddleZ = L.rOuter * 0.32;
    const puddle = makeMesh('cap_soda_puddle', puddleGeo, matDroplet, false);
    puddle.position.set(puddleX, 0.018 * S, puddleZ);
    animGroup.add(puddle);
    puddleGeo.dispose();

    const strawGeo = makeTaperedTube([
      [puddleX, 0.022 * S, puddleZ],
      [-L.rTop * 0.86, L.capH + 0.10 * S, L.rTop * 0.26],
      [-L.rTop * 0.74, L.capH + 0.22 * S, L.rTop * 0.18],
      [-L.rTop * 0.46, L.capH + 0.25 * S, L.rTop * 0.08]
    ], [0.032 * S, 0.032 * S, 0.030 * S, 0.030 * S], 18, 10, { capEnds: true });
    const strawMesh = markNamedPart(makeMesh('cap_bendy_straw', strawGeo, matTrim));
    animGroup.add(strawMesh);
    strawGeo.dispose();

    const strawBandGeo = new THREE.TorusGeometry(0.034 * S, 0.008 * S, 8, 14);
    const strawBand = makeMesh('cap_straw_collar', strawBandGeo, matGlow, false);
    strawBand.position.set(-L.rTop * 0.74, L.capH + 0.22 * S, L.rTop * 0.18);
    strawBand.rotation.set(0.35, 0.4, 0.9);
    animGroup.add(strawBand);
    strawBandGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.capTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'character_foot_ik']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rOuter + 0.05 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_1', animGroup, [L.rTop * 0.42, L.capTopY - 0.012 * S, L.rTop * 0.22], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_soda_cap_body',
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