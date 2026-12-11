// Asset: giant_soda_bottle_cap | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Oversized vintage crown soda bottle cap with sculpted fluted crimps, cork liner, retro emblem decal, and condensation droplets.

export const meta = {
  id: 'giant_soda_bottle_cap',
  name: 'Giant Soda Bottle Cap',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stepping_platform', 'customizable_colorway', 'stackable_top'],
  sceneTags: ['soda', 'bottle_cap', 'giant', 'minigame', 'retro', 'prop', 'platform'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the bottle cap crown for stacking characters, pickups, or small props',
    slot_1: 'Front-right shoulder mount for small props or effervescent status effects',
    slot_2: 'Rear-left shoulder mount for small props or effervescent status effects'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cola_crimson',
      options: ['cola_crimson', 'citrus_lime', 'grape_fizz', 'cream_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    capDiameter: {
      type: 'number',
      group: 'proportion',
      default: 1.50,
      min: 1.00,
      max: 2.00,
      step: 0.05
    },
    crimpCount: {
      type: 'integer',
      group: 'structure',
      default: 21,
      min: 15,
      max: 24,
      step: 3
    },
    hasFizzDrops: {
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
      label: 'Classic Cola Crown',
      values: { colorway: 'cola_crimson', accentColor: '', capDiameter: 1.50, crimpCount: 21, hasFizzDrops: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Citrus Cap',
      values: { colorway: 'citrus_lime', accentColor: '', capDiameter: 1.05, crimpCount: 15, hasFizzDrops: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Jumbo Cream Soda Cap',
      values: { colorway: 'cream_gold', accentColor: '', capDiameter: 1.95, crimpCount: 24, hasFizzDrops: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Neon Grape Fizz Cap',
      values: { colorway: 'grape_fizz', accentColor: '#00E5FF', capDiameter: 1.60, crimpCount: 21, hasFizzDrops: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Dry Lime Cap',
      values: { colorway: 'citrus_lime', accentColor: '#FF9E2C', capDiameter: 1.75, crimpCount: 18, hasFizzDrops: false, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'giant_bendy_straw',
    'giant_soda_can_platform',
    'giant_ice_cube_block',
    'vintage_bottle_opener_ramp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
    makeSmoothBlob, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cola_crimson', 'citrus_lime', 'grape_fizz', 'cream_gold'], 'cola_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const capDiameter = clamp(options.capDiameter, 1.00, 2.00, 1.50);
  const crimpCount = clampInt(options.crimpCount, 15, 24, 21);
  const hasFizzDrops = options.hasFizzDrops !== undefined ? Boolean(options.hasFizzDrops) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, capDiameter, crimpCount, hasFizzDrops, nightMode, scale: scaleVal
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
    cola_crimson: { enamel: '#C93B4B', trim: '#FFF6E5', chrome: '#C2CDD8', cork: '#B88A58', glow: '#FF9E2C', drop: '#D8F3FF' },
    citrus_lime:  { enamel: '#46A348', trim: '#F6F7D4', chrome: '#C0CCD6', cork: '#B48854', glow: '#FFE14D', drop: '#E2FFD8' },
    grape_fizz:   { enamel: '#6B3FA0', trim: '#F4E8FF', chrome: '#BEC8D6', cork: '#A87D52', glow: '#00E5FF', drop: '#E6DCFF' },
    cream_gold:   { enamel: '#D89A3C', trim: '#FFF6E5', chrome: '#CBD3DC', cork: '#9E7144', glow: '#FF5A79', drop: '#FFF2D6' }
  };
  const pal = PALETTES[colorway] || PALETTES.cola_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rCap = (capDiameter * 0.5) * S;
  const capH = rCap * 0.36;
  const rSkirtBot = rCap * 0.96;
  const rShoulder = rCap * 0.84;
  const rDish = rCap * 0.73;
  const rBead = rCap * 0.026;
  const rGlow = rCap * 0.785;
  const skirtH = capH * 0.74;
  const dishY = capH * 0.96;
  const crimpAmp = rCap * 0.048;
  const crimpW = (2 * Math.PI * rSkirtBot / crimpCount) * 0.52;
  const crimpD = rCap * 0.095;
  const crimpH = skirtH * 0.94;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, rCap, capH, rSkirtBot, rShoulder, rDish, rBead, rGlow,
    skirtH, dishY, crimpAmp, crimpW, crimpD, crimpH, crimpCount, smoothVal
  });

  const matEnamel = makeMat('mat_cap_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.38, metalness: 0.24, hdrMetalness: 0.44,
    clearcoat: 0.35, clearcoatRoughness: 0.22
  });
  const matTrim = makeMat('mat_cap_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.12, hdrMetalness: 0.22
  });
  const matChrome = makeMat('mat_cap_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCork = makeMat('mat_cap_cork', 'wood_natural', {
    color: pal.cork, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'cork', normalScale: 0.55
  });
  const matGlow = makeMat('mat_cap_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matDrop = makeMat('mat_fizz_drop', 'glass_clear', {
    color: pal.drop, roughness: 0.09, metalness: 0.10,
    transparent: true, opacity: 0.72, depthWrite: false, side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cola_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cap_enamel) matByName.mat_cap_enamel.color.set(p.enamel);
    if (matByName.mat_cap_trim) matByName.mat_cap_trim.color.set(p.trim);
    if (matByName.mat_cap_chrome) matByName.mat_cap_chrome.color.set(p.chrome);
    if (matByName.mat_cap_cork) matByName.mat_cap_cork.color.set(p.cork);
    if (matByName.mat_fizz_drop) matByName.mat_fizz_drop.color.set(p.drop);
    if (matByName.mat_cap_glow) {
      matByName.mat_cap_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cap_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_cap_glow, gHex, 1.45);
    }
  });

  // 1. Primary Crown Shell (watertight closed lathe with subtle top recess)
  const crownProfile = [
    [0, 0.022 * S],
    [L.rSkirtBot * 0.86, 0.022 * S],
    [L.rSkirtBot * 0.92, 0.004 * S],
    [L.rSkirtBot * 0.99, 0.012 * S],
    [L.rSkirtBot * 0.96, L.skirtH * 0.35],
    [L.rShoulder * 1.03, L.skirtH * 0.92],
    [L.rShoulder, L.capH * 0.92],
    [L.rShoulder * 0.95, L.capH],
    [L.rDish * 1.03, L.capH],
    [L.rDish, L.dishY],
    [0, L.dishY]
  ];
  const crownGeo = makeLatheProfile(crownProfile, 42, null, 38);
  const crownMesh = markNamedPart(makeMesh('cap_crown_shell', crownGeo, matEnamel));
  animGroup.add(crownMesh);
  crownGeo.dispose();

  // 2. Underside Cork Seal Liner (visible matte cork base ring)
  const corkProfile = [
    [0, 0.002 * S],
    [L.rSkirtBot * 0.84, 0.002 * S],
    [L.rSkirtBot * 0.85, 0.020 * S],
    [0, 0.020 * S]
  ];
  const corkGeo = makeLatheProfile(corkProfile, 32, null, 40);
  const corkMesh = markNamedPart(makeMesh('cap_cork_liner', corkGeo, matCork));
  animGroup.add(corkMesh);
  corkGeo.dispose();

  // 3. Secondary Brushed Chrome Shoulder Bezel & Inner Embossed Trim Ring
  const bezelProfile = [
    [L.rShoulder * 0.935, L.capH - 0.008 * S],
    [L.rShoulder * 0.995, L.capH - 0.008 * S],
    [L.rShoulder * 1.015, L.capH + 0.006 * S],
    [L.rShoulder * 0.965, L.capH + 0.014 * S],
    [L.rShoulder * 0.925, L.capH + 0.008 * S],
    [L.rShoulder * 0.935, L.capH - 0.008 * S]
  ];
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile(bezelProfile, 38, null, 32));
  const bezelMesh = markNamedPart(makeMesh('cap_shoulder_bezel', bezelGeo, matChrome));
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const dishProfile = [
    [0, L.dishY - 0.006 * S],
    [L.rDish * 0.99, L.dishY - 0.006 * S],
    [L.rDish * 0.985, L.dishY + 0.010 * S],
    [L.rDish * 0.935, L.dishY + 0.012 * S],
    [L.rDish * 0.92, L.dishY + 0.007 * S],
    [0, L.dishY + 0.007 * S]
  ];
  const dishGeo = makeLatheProfile(dishProfile, 36, null, 35);
  const dishMesh = markNamedPart(makeMesh('cap_crown_dish', dishGeo, matTrim));
  animGroup.add(dishMesh);
  dishGeo.dispose();

  // 4. Sculpted Scalloped Bottom Rim Bead (continuous sinusoidal stamped lip)
  const rimPts = [];
  const rimSamples = L.crimpCount * 4;
  for (let i = 0; i < rimSamples; i++) {
    const theta = (i / rimSamples) * Math.PI * 2;
    const wave = Math.cos(L.crimpCount * theta);
    const rNow = L.rSkirtBot + L.crimpAmp * wave;
    const yNow = L.rBead + 0.004 * S * (1 - wave);
    rimPts.push([Math.cos(theta) * rNow, yNow, Math.sin(theta) * rNow]);
  }
  const rimBeadGeo = bakeConvexEdgeHighlight(
    makeTaperedTube(rimPts, L.rBead, rimSamples, 8, { closed: true, profile: 'round' })
  );
  const rimBeadMesh = markNamedPart(makeMesh('cap_rim_bead', rimBeadGeo, matChrome));
  animGroup.add(rimBeadMesh);
  rimBeadGeo.dispose();

  // 5. Radial Fluted Crimp Ribs (structure knob: crimpCount)
  const crimpGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.crimpW, L.crimpH, L.crimpD, L.crimpW * 0.28, {
      segments: 1,
      smoothness: L.smoothVal,
      taper: 0.72,
      taperAnchor: 'bottom'
    })
  );
  const crimpTiltRad = 0.22;
  const crimpRadial = (L.rSkirtBot + L.rShoulder) * 0.495 + L.crimpAmp * 0.35;
  const crimpY = L.rBead + L.crimpH * 0.47;

  for (let i = 0; i < L.crimpCount; i++) {
    const theta = (i / L.crimpCount) * Math.PI * 2;
    const isPryZone = i === Math.floor(L.crimpCount * 0.68);
    const crimpMesh = makeMesh(`cap_crimp_${i}`, crimpGeo, matEnamel);
    const radialOut = isPryZone ? crimpRadial + 0.014 * S : crimpRadial;
    crimpMesh.position.set(
      Math.cos(theta) * radialOut,
      isPryZone ? crimpY + 0.012 * S : crimpY,
      Math.sin(theta) * radialOut
    );
    crimpMesh.rotation.order = 'YXZ';
    crimpMesh.rotation.y = Math.PI * 0.5 - theta;
    crimpMesh.rotation.x = isPryZone ? -crimpTiltRad - 0.16 : -crimpTiltRad;
    animGroup.add(crimpMesh);
  }
  crimpGeo.dispose();

  // 6. Localized Neon Accent Ring (<= 10% surface area, day/night decoupled)
  const glowRingPts = [];
  const glowSegs = 36;
  for (let i = 0; i < glowSegs; i++) {
    const a = (i / glowSegs) * Math.PI * 2;
    glowRingPts.push([Math.cos(a) * L.rGlow, L.capH + 0.008 * S, Math.sin(a) * L.rGlow]);
  }
  const glowRingGeo = makeTaperedTube(glowRingPts, 0.014 * S, glowSegs, 8, { closed: true, profile: 'round' });
  const glowRingMesh = markNamedPart(makeMesh('cap_glow_ring', glowRingGeo, matGlow, false));
  animGroup.add(glowRingMesh);
  glowRingGeo.dispose();

  // 7. Asymmetric Hero Details: "Freshly Popped" Pry Tab + Rear Batch Stamp Plate
  const pryTheta = (Math.floor(L.crimpCount * 0.68) / L.crimpCount) * Math.PI * 2;
  const pryTabGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.crimpW * 1.45, 0.022 * S, 0.068 * S, 0.007 * S, { segments: 1, smoothness: 2.3 })
  );
  const pryTab = markNamedPart(makeMesh('cap_pry_tab', pryTabGeo, matChrome));
  pryTab.position.set(
    Math.cos(pryTheta) * (L.rSkirtBot + L.crimpAmp * 0.65),
    L.rBead + 0.016 * S,
    Math.sin(pryTheta) * (L.rSkirtBot + L.crimpAmp * 0.65)
  );
  pryTab.rotation.order = 'YXZ';
  pryTab.rotation.y = Math.PI * 0.5 - pryTheta;
  pryTab.rotation.x = -0.32;
  animGroup.add(pryTab);
  pryTabGeo.dispose();

  const stampTheta = -Math.PI * 0.62;
  const stampGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.18 * S, 0.064 * S, 0.022 * S, 0.006 * S, { segments: 1, smoothness: 2.3 })
  );
  const stampMesh = markNamedPart(makeMesh('cap_rear_stamp', stampGeo, matChrome));
  const rStamp = L.rShoulder * 1.035;
  stampMesh.position.set(Math.cos(stampTheta) * rStamp, L.skirtH * 0.56, Math.sin(stampTheta) * rStamp);
  stampMesh.rotation.order = 'YXZ';
  stampMesh.rotation.y = Math.PI * 0.5 - stampTheta;
  stampMesh.rotation.x = -crimpTiltRad * 0.85;
  animGroup.add(stampMesh);
  stampGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const [ri, sx] of [-1, 1].entries()) {
    const rivet = makeMesh(`cap_stamp_rivet_${ri}`, rivetGeo, matTrim);
    const localOff = sx * 0.068 * S;
    const tx = -Math.sin(stampTheta);
    const tz = Math.cos(stampTheta);
    rivet.position.set(
      Math.cos(stampTheta) * (rStamp + 0.010 * S) + tx * localOff,
      L.skirtH * 0.56,
      Math.sin(stampTheta) * (rStamp + 0.010 * S) + tz * localOff
    );
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // 8. Top Circular Vintage Soda Brand Emblem Decal (512x512, clipCircle)
  const matLogoDecal = makeCanvasDecal('mat_cap_logo_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.48;

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    // Retro sunburst rays
    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.92, 0, Math.PI * 2);
    ctx2d.clip();
    const rayCount = 16;
    for (let r = 0; r < rayCount; r++) {
      if (r % 2 !== 0) continue;
      const a0 = (r / rayCount) * Math.PI * 2;
      const a1 = ((r + 0.85) / rayCount) * Math.PI * 2;
      ctx2d.fillStyle = 'rgba(212, 162, 76, 0.22)';
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.arc(cx, cy, rad, a0, a1);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.restore();

    // Double vintage border rings
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#2B2F3A';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.80, 0, Math.PI * 2);
    ctx2d.stroke();

    // Center ribbon banner
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(cx - rad * 0.72, cy - 52, rad * 1.44, 104);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(cx - rad * 0.70, cy - 48, rad * 1.40, 96);

    // Vintage typography with explicit maxWidth
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 68px sans-serif';
    ctx2d.fillText('FIZZ POP', cx, cy + 2, rad * 1.28);

    ctx2d.fillStyle = '#2B2F3A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('ICE COLD SODA', cx, cy - 92, rad * 1.10);

    ctx2d.fillStyle = '#8C4A22';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('EST. 1958 · CROWN', cx, cy + 92, rad * 1.10);

    // Corner decorative stars
    ctx2d.fillStyle = '#D4A24C';
    for (const sy of [-138, 138]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy + sy, 9, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.14 });

  const logoSize = L.rDish * 1.72;
  mountSurfaceDecal('cap_top_logo_decal', dishMesh, matLogoDecal, [logoSize, logoSize], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 9. Tertiary Condensation & Fizz Droplets (structure knob: hasFizzDrops)
  if (hasFizzDrops) {
    const dropSpecs = [
      [0.42, 0.76, 0.038],
      [0.68, 0.82, 0.024],
      [1.95, 0.78, 0.032],
      [2.18, 0.85, 0.020],
      [-1.12, 0.75, 0.035],
      [-1.36, 0.83, 0.022],
      [-2.55, 0.79, 0.028],
      [0.12, 0.88, 0.019]
    ];
    for (let di = 0; di < dropSpecs.length; di++) {
      const [ang, rFrac, rDropBase] = dropSpecs[di];
      const rDrop = rDropBase * S;
      const dropGeo = makeSmoothBlob(rDrop, {
        wSeg: 10, hSeg: 7, amp: 0.06, freq: 2.2,
        scaleX: 1.05, scaleY: 0.58, scaleZ: 0.96, seed: 31 + di * 7
      });
      const dropMesh = makeMesh(`cap_fizz_drop_${di}`, dropGeo, matDrop, false);
      const radPos = L.rCap * rFrac;
      const onBezel = rFrac > 0.81;
      dropMesh.position.set(
        Math.cos(ang) * radPos,
        (onBezel ? L.capH + 0.008 * S : L.dishY + 0.008 * S) + rDrop * 0.24,
        Math.sin(ang) * radPos
      );
      dropMesh.rotation.y = (rand() - 0.5) * 0.5;
      animGroup.add(dropMesh);
      dropGeo.dispose();
    }
  }

  // 10. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.dishY + 0.014 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rShoulder * 0.62, L.capH + 0.012 * S, L.rShoulder * 0.62], [0, Math.PI * 0.25, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-L.rShoulder * 0.62, L.capH + 0.012 * S, -L.rShoulder * 0.62], [0, -Math.PI * 0.75, 0], {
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