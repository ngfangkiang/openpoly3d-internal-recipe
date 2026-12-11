// Asset: giant_bottle_cap | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Oversized stylized crimped soda bottle cap platform/prop with 512px circular retro emblem, radial flutes, cork liner, bumpers & dew drops.
export const meta = {
  id: 'giant_bottle_cap',
  name: 'Giant Bottle Cap',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.92,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'jump_platform', 'obstacle_prop', 'customizable_colorway'],
  sceneTags: ['minigame', 'bottle_cap', 'soda', 'giant', 'platform', 'retro', 'casual', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the bottle cap crown for stacking collectibles, trophies, or miniature props',
    slot_1: 'Off-center upper crown deck slot for secondary pickups or hazard signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_cola',
      options: ['classic_cola', 'citrus_fizz', 'berry_pop', 'retro_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    capDiameter: {
      type: 'number',
      group: 'proportion',
      default: 1.60,
      min: 1.10,
      max: 2.20,
      step: 0.10
    },
    crimpCount: {
      type: 'integer',
      group: 'structure',
      default: 21,
      min: 14,
      max: 24,
      step: 1
    },
    hasSideBumper: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDewDrops: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Cola Cap',
      values: { colorway: 'classic_cola', accentColor: '', capDiameter: 1.60, crimpCount: 21, hasSideBumper: true, hasDewDrops: true, nightMode: false }
    },
    compact_min: {
      label: 'Compact Retro Mint',
      values: { colorway: 'retro_mint', accentColor: '', capDiameter: 1.10, crimpCount: 16, hasSideBumper: false, hasDewDrops: false, nightMode: false }
    },
    grand_max: {
      label: 'Grand Citrus Arena Cap',
      values: { colorway: 'citrus_fizz', accentColor: '', capDiameter: 2.20, crimpCount: 24, hasSideBumper: true, hasDewDrops: true, nightMode: false }
    },
    night_or_state: {
      label: 'Neon Berry Arcade Cap',
      values: { colorway: 'berry_pop', accentColor: '#00E5FF', capDiameter: 1.60, crimpCount: 20, hasSideBumper: true, hasDewDrops: false, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Clean Citrus Cap',
      values: { colorway: 'citrus_fizz', accentColor: '#FF3B6B', capDiameter: 1.80, crimpCount: 18, hasSideBumper: false, hasDewDrops: true, nightMode: false }
    }
  },
  relatedAssets: [
    'giant_soda_can',
    'giant_drinking_straw',
    'giant_ice_cube_block',
    'mini_arcade_bumper_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_cola', 'citrus_fizz', 'berry_pop', 'retro_mint'], 'classic_cola');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const capDiameter = clamp(options.capDiameter, 1.10, 2.20, 1.60);
  const crimpCount = clampInt(options.crimpCount, 14, 24, 21);
  const hasSideBumper = options.hasSideBumper !== undefined ? Boolean(options.hasSideBumper) : true;
  const hasDewDrops = options.hasDewDrops !== undefined ? Boolean(options.hasDewDrops) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, capDiameter, crimpCount, hasSideBumper, hasDewDrops, nightMode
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
    classic_cola: { enamel: '#C93B4B', cream: '#FFF6E5', steel: '#B8C4D0', brass: '#D4A24C', rubber: '#323842', cork: '#B58452', glow: '#FF9E2C', badgeText: 'FIZZ POP', subText: 'EST. 1984' },
    citrus_fizz:  { enamel: '#E87A24', cream: '#FFF6E5', steel: '#C2CBD4', brass: '#D4A24C', rubber: '#363B45', cork: '#B58452', glow: '#00E5FF', badgeText: 'SUN FIZZ', subText: 'CITRUS POP' },
    berry_pop:    { enamel: '#2F6FD6', cream: '#FFF6E5', steel: '#B8C4D0', brass: '#D4A24C', rubber: '#2C323D', cork: '#A87948', glow: '#FF3B6B', badgeText: 'BERRY ZAP', subText: 'SUPER SODA' },
    retro_mint:   { enamel: '#3B8C5A', cream: '#FFF6E5', steel: '#BCC7D1', brass: '#D4A24C', rubber: '#303740', cork: '#B0804E', glow: '#FF9E2C', badgeText: 'MINT COOL', subText: 'CRAFT SODA' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_cola;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = capDiameter / 1.60;
  const rOuter = capDiameter * 0.5;
  const rSkirtBot = rOuter * 0.96;
  const rSkirtTop = rOuter * 0.85;
  const rFlat = rOuter * 0.74;
  const rEmboss = rOuter * 0.77;
  const rCork = rOuter * 0.78;
  const rBead = 0.024 * S;
  const capH = 0.34 * S;
  const shoulderY = capH * 0.82;
  const fluteH = capH * 0.84;
  const fluteW = (2 * Math.PI * rSkirtBot / crimpCount) * 0.56;
  const fluteD = 0.088 * S;
  const decalDia = rFlat * 1.72;
  const L = strictLayout({
    S, capDiameter, crimpCount, hasSideBumper, hasDewDrops,
    rOuter, rSkirtBot, rSkirtTop, rFlat, rEmboss, rCork, rBead,
    capH, shoulderY, fluteH, fluteW, fluteD, decalDia
  });

  const matEnamel = makeMat('mat_cap_enamel', 'primary_surface', {
    color: pal.enamel,
    roughness: 0.36,
    metalness: 0.38,
    hdrMetalness: 0.68,
    clearcoat: 0.35,
    clearcoatRoughness: 0.22,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matSteel = makeMat('mat_cap_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_cap_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_cap_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.78,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matCork = makeMat('mat_cap_cork', 'wood_natural', {
    color: pal.cork,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork'
  });
  const matDew = makeMat('mat_cap_dew', 'glass_clear', {
    color: '#DDF4FF',
    roughness: 0.08,
    metalness: 0.10,
    transparent: true,
    opacity: 0.78,
    depthWrite: false,
    clearcoat: 0.85,
    clearcoatRoughness: 0.08
  });
  const matGlow = makeMat('mat_cap_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_cola;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cap_enamel) matByName.mat_cap_enamel.color.set(p.enamel);
    if (matByName.mat_cap_steel) matByName.mat_cap_steel.color.set(p.steel);
    if (matByName.mat_cap_brass) matByName.mat_cap_brass.color.set(p.brass);
    if (matByName.mat_cap_rubber) matByName.mat_cap_rubber.color.set(p.rubber);
    if (matByName.mat_cap_cork) matByName.mat_cap_cork.color.set(p.cork);
    if (matByName.mat_cap_glow) {
      matByName.mat_cap_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cap_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_cap_glow, gHex, 1.45);
    }
  });

  const radialSeg = lodSeg(36, 20);
  const crownGeo = makeLatheProfile([
    [0, 0.028 * S],
    [L.rCork, 0.028 * S],
    [L.rSkirtBot - 0.03 * S, 0.028 * S],
    [L.rSkirtBot - 0.012 * S, 0.012 * S],
    [L.rSkirtBot, 0.028 * S],
    [L.rSkirtTop + 0.03 * S, L.shoulderY * 0.72],
    [L.rSkirtTop, L.shoulderY],
    [L.rEmboss + 0.03 * S, L.capH * 0.94],
    [L.rEmboss, L.capH * 0.985],
    [L.rFlat, L.capH],
    [0, L.capH]
  ], radialSeg, null, 38);
  const crownMesh = markNamedPart(makeMesh('cap_crown_shell', crownGeo, matEnamel));
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const corkGeo = makeLatheProfile([
    [0, 0.010 * S],
    [L.rCork * 0.96, 0.010 * S],
    [L.rCork * 0.98, 0.026 * S],
    [L.rCork * 0.94, 0.044 * S],
    [0, 0.044 * S]
  ], lodSeg(24, 16), null, 35);
  const corkMesh = markNamedPart(makeMesh('cap_cork_liner', corkGeo, matCork));
  animGroup.add(corkMesh);
  corkGeo.dispose();

  const bottomBeadGeo = new THREE.TorusGeometry(L.rSkirtBot - 0.006 * S, L.rBead, lodSeg(10, 6), radialSeg);
  bottomBeadGeo.rotateX(Math.PI / 2);
  const bottomBead = markNamedPart(makeMesh('cap_bottom_bead', bottomBeadGeo, matSteel));
  bottomBead.position.set(0, L.rBead, 0);
  animGroup.add(bottomBead);
  bottomBeadGeo.dispose();

  const embossRingGeo = new THREE.TorusGeometry(L.rEmboss, 0.016 * S, lodSeg(10, 6), radialSeg);
  embossRingGeo.rotateX(Math.PI / 2);
  const embossRing = markNamedPart(makeMesh('cap_emboss_ring', embossRingGeo, matSteel));
  embossRing.position.set(0, L.capH - 0.006 * S, 0);
  animGroup.add(embossRing);
  embossRingGeo.dispose();

  const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.fluteW, L.fluteH, L.fluteD,
    Math.min(L.fluteW, L.fluteD) * 0.38,
    1,
    roleProfile.smoothness || 2.35,
    0.72
  ));
  const fluteMidR = (L.rSkirtBot + L.rSkirtTop) * 0.5 - 0.012 * S;
  const fluteTilt = Math.atan2(L.rSkirtBot - L.rSkirtTop, L.fluteH) * 0.85;
  const fluteTipGeo = new THREE.SphereGeometry(L.fluteW * 0.36, 8, 6);

  for (let i = 0; i < L.crimpCount; i++) {
    const ang = (i / L.crimpCount) * Math.PI * 2;
    const fx = Math.sin(ang) * fluteMidR;
    const fz = Math.cos(ang) * fluteMidR;
    const flute = makeMesh(`cap_crimp_flute_${i + 1}`, fluteGeo, i % 2 === 0 ? matEnamel : matSteel);
    flute.position.set(fx, L.rBead + L.fluteH * 0.48, fz);
    flute.rotation.order = 'YXZ';
    flute.rotation.y = ang;
    flute.rotation.x = -fluteTilt;
    animGroup.add(flute);

    if (i % 3 === 0) {
      const tip = makeMesh(`cap_crimp_bead_${i + 1}`, fluteTipGeo, matSteel);
      tip.position.set(Math.sin(ang) * (L.rSkirtBot + 0.008 * S), L.rBead * 1.15, Math.cos(ang) * (L.rSkirtBot + 0.008 * S));
      tip.scale.set(1.0, 0.65, 0.85);
      animGroup.add(tip);
    }
  }
  fluteGeo.dispose();
  fluteTipGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_cap_brand_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.48;

    ctx2d.fillStyle = pal.enamel;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.save();
    ctx2d.translate(cx, cy);
    ctx2d.fillStyle = 'rgba(255, 246, 229, 0.14)';
    for (let s = 0; s < 16; s++) {
      const a0 = (s / 16) * Math.PI * 2;
      const a1 = a0 + (Math.PI / 16) * 0.72;
      ctx2d.beginPath();
      ctx2d.moveTo(0, 0);
      ctx2d.arc(0, 0, r * 0.92, a0, a1);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.restore();

    ctx2d.strokeStyle = pal.cream;
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.setLineDash([14, 10]);
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    ctx2d.fillStyle = pal.cream;
    ctx2d.beginPath();
    ctx2d.roundRect(cx - r * 0.76, cy - 58, r * 1.52, 116, 28);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.roundRect(cx - r * 0.72, cy - 50, r * 1.44, 100, 22);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.enamel;
    ctx2d.font = '900 72px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.badgeText, cx, cy + 4, r * 1.32);

    ctx2d.fillStyle = pal.cream;
    ctx2d.font = '700 28px sans-serif';
    ctx2d.fillText(pal.subText, cx, cy - 110, r * 0.95);
    ctx2d.fillText('SPARKLING SODA', cx, cy + 112, r * 1.05);

    for (const sx of [-1, 1]) {
      ctx2d.fillStyle = pal.brass;
      ctx2d.beginPath();
      ctx2d.arc(cx + sx * 135, cy - 110, 9, 0, Math.PI * 2);
      ctx2d.arc(cx + sx * 145, cy + 112, 9, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, {
    width: 512,
    height: 512,
    clipCircle: true,
    roughness: 0.34,
    metalness: 0.16
  });

  mountSurfaceDecal('cap_top_brand_decal', crownMesh, matTopDecal, [L.decalDia, L.decalDia], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  if (L.hasSideBumper) {
    const neonRingGeo = new THREE.TorusGeometry(L.rSkirtTop + 0.012 * S, 0.015 * S, lodSeg(8, 6), radialSeg);
    neonRingGeo.rotateX(Math.PI / 2);
    const neonRing = markNamedPart(makeMesh('cap_neon_shoulder_ring', neonRingGeo, matGlow, false));
    neonRing.position.set(0, L.shoulderY + 0.012 * S, 0);
    animGroup.add(neonRing);
    neonRingGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.11 * S, 0.085 * S, 0.022 * S, 1, 2.4));
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.125 * S, 0.095 * S, 0.010 * S, 1, 2.6));
    const lensGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
    const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

    for (let q = 0; q < 4; q++) {
      const qAng = (q * Math.PI * 0.5) + Math.PI * 0.25;
      const bR = L.rSkirtTop + 0.016 * S;
      const bx = Math.sin(qAng) * bR;
      const bz = Math.cos(qAng) * bR;

      const pad = makeMesh(`cap_bumper_pad_${q + 1}`, bumperGeo, matRubber);
      pad.position.set(bx, L.shoulderY - 0.025 * S, bz);
      pad.rotation.y = qAng;
      animGroup.add(pad);

      const lens = makeMesh(`cap_bumper_lens_${q + 1}`, lensGeo, matGlow, false);
      lens.position.set(Math.sin(qAng) * (bR + 0.036 * S), L.shoulderY - 0.025 * S, Math.cos(qAng) * (bR + 0.036 * S));
      lens.scale.set(1.35, 0.65, 0.55);
      lens.rotation.y = qAng;
      animGroup.add(lens);

      for (const side of [-1, 1]) {
        const cAng = qAng + side * (0.095 * S / bR);
        const strap = makeMesh(`cap_bumper_clamp_${q + 1}_${side > 0 ? 'l' : 'r'}`, clampGeo, matBrass);
        strap.position.set(Math.sin(cAng) * (bR - 0.002 * S), L.shoulderY - 0.025 * S, Math.cos(cAng) * (bR - 0.002 * S));
        strap.rotation.y = cAng;
        animGroup.add(strap);

        const riv = makeMesh(`cap_bumper_rivet_${q + 1}_${side > 0 ? 'l' : 'r'}`, rivetGeo, matSteel);
        riv.position.set(Math.sin(cAng) * (bR + 0.044 * S), L.shoulderY - 0.025 * S, Math.cos(cAng) * (bR + 0.044 * S));
        animGroup.add(riv);
      }
    }
    bumperGeo.dispose();
    clampGeo.dispose();
    lensGeo.dispose();
    rivetGeo.dispose();
  }

  if (L.hasDewDrops) {
    const dewSpecs = [
      { ang: 0.42, radFrac: 0.68, r: 0.046 * S, sy: 0.56, seed: 11 },
      { ang: 0.58, radFrac: 0.72, r: 0.030 * S, sy: 0.62, seed: 17 },
      { ang: 0.28, radFrac: 0.71, r: 0.024 * S, sy: 0.65, seed: 23 },
      { ang: -2.15, radFrac: 0.69, r: 0.040 * S, sy: 0.58, seed: 31 },
      { ang: -1.96, radFrac: 0.73, r: 0.022 * S, sy: 0.64, seed: 41 },
      { ang: 2.38, radFrac: 0.67, r: 0.034 * S, sy: 0.60, seed: 53 }
    ];
    for (let d = 0; d < dewSpecs.length; d++) {
      const ds = dewSpecs[d];
      const dGeo = makeSmoothBlob(ds.r, {
        wSeg: lodSeg(10, 6),
        hSeg: lodSeg(7, 5),
        amp: 0.06,
        freq: 2.4,
        scaleX: 1.08,
        scaleY: ds.sy,
        scaleZ: 0.96,
        seed: ds.seed
      });
      const drop = makeMesh(`cap_dew_drop_${d + 1}`, dGeo, matDew, false);
      const dr = L.rOuter * ds.radFrac;
      drop.position.set(Math.sin(ds.ang) * dr, L.capH + ds.r * ds.sy * 0.45, Math.cos(ds.ang) * dr);
      drop.rotation.y = rand() * Math.PI * 2;
      animGroup.add(drop);
      dGeo.dispose();
    }
  }

  addSocket('top_stack', animGroup, [0, L.capH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.rFlat * 0.42, L.capH, L.rFlat * 0.32], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_giant_bottle_cap',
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