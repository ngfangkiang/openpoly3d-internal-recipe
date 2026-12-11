// Asset: japanese_sake_barrel | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Traditional Japanese Komodaru (straw-wrapped ceremonial sake barrel) on cedar tarudai stand
// Includes braided hemp bindings, painted brewery crest, wooden spigot, and optional kagami-biraki ceremony kit

export const meta = {
  id: 'japanese_sake_barrel',
  name: 'Japanese Sake Barrel',
  pack: 'feudal_japan',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'decorative_diorama', 'stackable_top', 'customizable_colorway'],
  sceneTags: ['feudal_japan', 'japan', 'barrel', 'sake', 'komodaru', 'shrine', 'festival', 'prop'],
  region: ['east_asia', 'japan'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of barrel lid for stacking sake cups, lanterns, or small festival props',
    slot_1: 'Front-right lid deck slot for a ceremonial masu cup or offering item'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'festival_red',
      options: ['festival_red', 'indigo_brewery', 'imperial_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.58,
      max: 0.88,
      step: 0.05
    },
    ropeCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 2,
      max: 5,
      step: 1
    },
    hasCeremonyKit: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Festival Komodaru Barrel',
      values: { colorway: 'festival_red', accentColor: '', barrelHeight: 0.72, ropeCount: 4, hasCeremonyKit: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Brewery Cask',
      values: { colorway: 'indigo_brewery', accentColor: '', barrelHeight: 0.58, ropeCount: 2, hasCeremonyKit: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Imperial Sake Barrel',
      values: { colorway: 'imperial_gold', accentColor: '', barrelHeight: 0.88, ropeCount: 5, hasCeremonyKit: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Shrine Lantern Barrel',
      values: { colorway: 'festival_red', accentColor: '#FF9E2C', barrelHeight: 0.76, ropeCount: 4, hasCeremonyKit: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Indigo Storage Barrel',
      values: { colorway: 'indigo_brewery', accentColor: '#3B8C5A', barrelHeight: 0.82, ropeCount: 3, hasCeremonyKit: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'japanese_stone_lantern',
    'wooden_torii_gate',
    'sake_serving_table',
    'festival_lantern_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['festival_red', 'indigo_brewery', 'imperial_gold'], 'festival_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelHeight = clamp(options.barrelHeight, 0.58, 0.88, 0.72);
  const ropeCount = clampInt(options.ropeCount, 2, 5, 4);
  const hasCeremonyKit = options.hasCeremonyKit !== undefined ? Boolean(options.hasCeremonyKit) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelHeight, ropeCount, hasCeremonyKit, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    festival_red:   { straw: '#DFC48E', cedar: '#B8834E', darkWood: '#5E3A20', lacquer: '#C93B4B', rope: '#C9A86A', brass: '#D4A24C', glow: '#FF9E2C', crestBg: '#FFF6E5' },
    indigo_brewery: { straw: '#D8C294', cedar: '#A67546', darkWood: '#4B3222', lacquer: '#2B4C7E', rope: '#BFA26E', brass: '#C8A658', glow: '#FFAD42', crestBg: '#F4EFE2' },
    imperial_gold:  { straw: '#E5CE9A', cedar: '#C28A4C', darkWood: '#52341C', lacquer: '#A82E3A', rope: '#D8B464', brass: '#E8B84B', glow: '#FFB83C', crestBg: '#FFF8E8' }
  };
  const pal = PALETTES[colorway] || PALETTES.festival_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const hBarrel = barrelHeight * S;
  const standH = 0.086 * S;
  const barrelBaseY = 0.076 * S;
  const barrelTopY = barrelBaseY + hBarrel;
  const lidTopY = barrelTopY - 0.026 * S;
  const rRim = 0.285 * S;
  const rBelly = 0.332 * S;
  const strawThick = 0.015 * S;
  const rRope = 0.015 * S;
  const rMallet = 0.044 * S;
  const rLantern = 0.068 * S;
  const lanternH = 0.148 * S;
  const postX = -(rBelly + 0.088 * S);
  const lanternX = -(rBelly + 0.195 * S);

  const L = strictLayout({
    S, hBarrel, standH, barrelBaseY, barrelTopY, lidTopY,
    rRim, rBelly, strawThick, rRope, rMallet, rLantern, lanternH, postX, lanternX
  });

  const evalCoreRadius = (u) => {
    const t = Math.max(0, Math.min(1, u));
    const bulge = Math.sin(t * Math.PI);
    return L.rRim + (L.rBelly - L.rRim) * Math.pow(bulge, 0.85);
  };
  const evalStrawRadius = (u) => evalCoreRadius(u) + L.strawThick;

  const matStraw = makeMat('mat_barrel_straw', 'primary_surface', {
    color: pal.straw, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.85,
    weathering: roleProfile.weatheringPreset
  });
  const matCedar = makeMat('mat_barrel_cedar', 'wood_natural', {
    color: pal.cedar, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood', normalScale: 0.65
  });
  const matDarkWood = makeMat('mat_stand_wood', 'secondary_trim', {
    color: pal.darkWood, roughness: 0.68, metalness: 0.04,
    microTexture: true, microKind: 'wood', normalScale: 0.55
  });
  const matRope = makeMat('mat_hemp_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.7
  });
  const matLacquer = makeMat('mat_lacquer_accent', 'secondary_trim', {
    color: pal.lacquer, roughness: 0.36, metalness: 0.06
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSake = makeMat('mat_sake_liquid', 'glass_clear', {
    color: '#F5E8C4', roughness: 0.12, metalness: 0.08
  });
  const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: '#FFF4DF', roughness: 0.42, metalness: 0.02,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.festival_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_barrel_straw) matByName.mat_barrel_straw.color.set(p.straw);
    if (matByName.mat_barrel_cedar) matByName.mat_barrel_cedar.color.set(p.cedar);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.darkWood);
    if (matByName.mat_hemp_rope) matByName.mat_hemp_rope.color.set(p.rope);
    if (matByName.mat_lacquer_accent) matByName.mat_lacquer_accent.color.set(p.lacquer);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_lantern_glow) {
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.35);
    }
  });

  // 1. Cedar Tarudai Stand (Lower sleepers + upper saddle rails + brass corner brackets)
  const sleeperLen = L.rRim * 1.98;
  const sleeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.048 * S, sleeperLen, 0.010 * S, 2, 2.4));
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(sleeperLen * 0.96, 0.048 * S, 0.068 * S, 0.010 * S, 2, 2.4));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.032 * S, 0.082 * S, 0.008 * S, 1, 2.6));
  const studGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const [idx, sx] of [-1, 1].entries()) {
    const sleeper = markNamedPart(makeMesh(`stand_sleeper_${idx === 0 ? 'r' : 'l'}`, sleeperGeo, matDarkWood));
    sleeper.position.set(sx * L.rRim * 0.56, 0.024 * S, 0);
    animGroup.add(sleeper);

    const rail = markNamedPart(makeMesh(`stand_rail_${idx === 0 ? 'b' : 'f'}`, railGeo, matDarkWood));
    rail.position.set(0, 0.062 * S, sx * L.rRim * 0.54);
    animGroup.add(rail);
  }

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const brk = makeMesh(`stand_bracket_${tag}`, bracketGeo, matBrass);
      brk.position.set(sx * L.rRim * 0.56, 0.044 * S, sz * L.rRim * 0.54);
      animGroup.add(brk);

      const stud = makeMesh(`stand_stud_${tag}`, studGeo, matBrass);
      stud.position.set(sx * (L.rRim * 0.56 + 0.036 * S), 0.046 * S, sz * (L.rRim * 0.54 + 0.036 * S));
      animGroup.add(stud);
    }
  }
  sleeperGeo.dispose(); railGeo.dispose(); bracketGeo.dispose(); studGeo.dispose();

  // 2. Primary Cedar Barrel Core (Watertight lathe with recessed top rim)
  const corePts = [[0, 0]];
  const coreSteps = 12;
  for (let i = 0; i <= coreSteps; i++) {
    const u = i / coreSteps;
    corePts.push([evalCoreRadius(u), u * L.hBarrel]);
  }
  corePts.push([L.rRim * 0.90, L.hBarrel]);
  corePts.push([L.rRim * 0.87, L.hBarrel - 0.028 * S]);
  corePts.push([0, L.hBarrel - 0.028 * S]);

  const coreGeo = makeLatheProfile(corePts, lodSeg(26, 16), null, 42);
  const coreMesh = markNamedPart(makeMesh('barrel_cedar_core', coreGeo, matCedar));
  coreMesh.position.set(0, L.barrelBaseY, 0);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  // 3. Woven Straw Komo Mat Jacket (Wraps barrel belly with tapered top/bottom edges)
  const strawPts = [
    [0, L.hBarrel * 0.06],
    [evalCoreRadius(0.06) + 0.002 * S, L.hBarrel * 0.06],
    [evalStrawRadius(0.09), L.hBarrel * 0.09]
  ];
  for (let i = 2; i <= 10; i++) {
    const u = 0.09 + ((i - 2) / 8) * 0.82;
    strawPts.push([evalStrawRadius(u), u * L.hBarrel]);
  }
  strawPts.push([evalCoreRadius(0.93) + 0.002 * S, L.hBarrel * 0.93]);
  strawPts.push([0, L.hBarrel * 0.93]);

  const strawGeo = makeLatheProfile(strawPts, lodSeg(28, 16), null, 38);
  const strawMesh = markNamedPart(makeMesh('barrel_straw_jacket', strawGeo, matStraw));
  strawMesh.position.set(0, L.barrelBaseY, 0);
  animGroup.add(strawMesh);
  strawGeo.dispose();

  // 4. Top Cedar Lid Disk (Kagami) + Wooden Rim Hoops + Rear Bung Plug
  const lidPts = [
    [0, 0],
    [L.rRim * 0.86, 0],
    [L.rRim * 0.86, 0.016 * S],
    [L.rRim * 0.83, 0.022 * S],
    [0, 0.022 * S]
  ];
  const lidGeo = makeLatheProfile(lidPts, lodSeg(24, 14), null, 36);
  const lidMesh = markNamedPart(makeMesh('barrel_lid_kagami', lidGeo, matCedar));
  lidMesh.position.set(0, L.lidTopY - 0.018 * S, 0);
  animGroup.add(lidMesh);
  lidGeo.dispose();

  for (const [hIdx, uHoop] of [0.045, 0.955].entries()) {
    const rHoop = evalCoreRadius(uHoop) + 0.006 * S;
    const hoopRing = makeMesh(
      `barrel_rim_hoop_${hIdx === 0 ? 'bot' : 'top'}`,
      new THREE.TorusGeometry(rHoop, 0.011 * S, lodSeg(8, 6), lodSeg(24, 14)),
      matDarkWood
    );
    hoopRing.rotation.x = Math.PI / 2;
    hoopRing.position.set(0, L.barrelBaseY + uHoop * L.hBarrel, 0);
    animGroup.add(hoopRing);
  }

  const bungPts = [
    [0, 0],
    [0.032 * S, 0],
    [0.036 * S, 0.016 * S],
    [0.026 * S, 0.024 * S],
    [0, 0.024 * S]
  ];
  const bungGeo = makeLatheProfile(bungPts, lodSeg(14, 10), null, 34);
  const bungMesh = markNamedPart(makeMesh('barrel_lid_bung', bungGeo, matDarkWood));
  bungMesh.position.set(0, L.lidTopY - 0.004 * S, -L.rRim * 0.44);
  animGroup.add(bungMesh);
  bungGeo.dispose();

  // 5. Braided Hemp Rope Hoops (Structure knob: ropeCount = 2..5, framing central crest band)
  const ROPE_LAYOUTS = {
    2: [0.22, 0.78],
    3: [0.18, 0.72, 0.84],
    4: [0.16, 0.27, 0.73, 0.84],
    5: [0.14, 0.24, 0.34, 0.73, 0.84]
  };
  const ropeUs = ROPE_LAYOUTS[ropeCount] || ROPE_LAYOUTS[4];
  const ropeSegs = lodSeg(26, 16);

  ropeUs.forEach((u, idx) => {
    const rAtU = evalStrawRadius(u) + L.rRope * 0.55;
    const yAtU = L.barrelBaseY + u * L.hBarrel;
    const pts = [];
    for (let k = 0; k < ropeSegs; k++) {
      const ang = (k / ropeSegs) * Math.PI * 2;
      pts.push([Math.cos(ang) * rAtU, yAtU, Math.sin(ang) * rAtU]);
    }
    const ropeGeo = makeTaperedTube(pts, L.rRope, ropeSegs, lodSeg(8, 6), { closed: true, profile: 'round' });
    const ropeMesh = markNamedPart(makeMesh(`barrel_hemp_rope_${idx + 1}`, ropeGeo, matRope));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();
  });

  // 6. Vertical Side Lashing Cords + Front & Rear Decorative Knots
  for (const [sIdx, sideX] of [-1, 1].entries()) {
    const lashPts = [];
    for (let k = 0; k <= 8; k++) {
      const u = 0.12 + (k / 8) * 0.76;
      const rLat = evalStrawRadius(u) + 0.011 * S;
      lashPts.push([sideX * rLat, L.barrelBaseY + u * L.hBarrel, 0]);
    }
    const lashGeo = makeTaperedTube(lashPts, 0.011 * S, lodSeg(14, 10), lodSeg(6, 5), { capEnds: true });
    const lashMesh = makeMesh(`barrel_side_lashing_${sIdx === 0 ? 'r' : 'l'}`, lashGeo, matRope);
    animGroup.add(lashMesh);
    lashGeo.dispose();
  }

  // Front decorative Mizuhiki knot + twin cord tassels on upper rope
  const knotY = L.barrelBaseY + ropeUs[ropeUs.length - 1] * L.hBarrel;
  const knotZ = evalStrawRadius(ropeUs[ropeUs.length - 1]) + L.rRope * 1.1;
  const knotCenterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.032 * S, 0.012 * S, 2, 2.4));
  const frontKnot = markNamedPart(makeMesh('barrel_front_knot', knotCenterGeo, matLacquer));
  frontKnot.position.set(0, knotY, knotZ);
  animGroup.add(frontKnot);

  for (const [tIdx, sx] of [-1, 1].entries()) {
    const loopMesh = makeMesh(`barrel_knot_loop_${tIdx === 0 ? 'r' : 'l'}`, new THREE.TorusGeometry(0.026 * S, 0.008 * S, 6, 12), matLacquer);
    loopMesh.position.set(sx * 0.038 * S, knotY + 0.006 * S, knotZ - 0.004 * S);
    loopMesh.rotation.set(0.15, sx * 0.28, sx * 0.35);
    animGroup.add(loopMesh);

    const tasselPts = [
      [sx * 0.018 * S, knotY - 0.010 * S, knotZ + 0.004 * S],
      [sx * 0.036 * S, knotY - 0.052 * S, knotZ + 0.010 * S],
      [sx * 0.044 * S, knotY - 0.092 * S, knotZ + 0.006 * S]
    ];
    const tasselGeo = makeTaperedTube(tasselPts, [0.007 * S, 0.009 * S, 0.013 * S], 8, 6, { capEnds: true });
    const tassel = makeMesh(`barrel_knot_tassel_${tIdx === 0 ? 'r' : 'l'}`, tasselGeo, matRope);
    animGroup.add(tassel);
    tasselGeo.dispose();
  }

  // Rear binding knot + hanging wooden brewery tag (Back-3/4 storytelling detail)
  const rearKnot = makeMesh('barrel_rear_knot', knotCenterGeo, matRope);
  rearKnot.position.set(0, knotY, -knotZ);
  animGroup.add(rearKnot);
  knotCenterGeo.dispose();

  const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.132 * S, 0.014 * S, 0.005 * S, 1, 2.5));
  const rearTag = markNamedPart(makeMesh('barrel_rear_kifuda_tag', tagGeo, matCedar));
  rearTag.position.set(0, knotY - 0.088 * S, -(evalStrawRadius(0.72) + 0.018 * S));
  rearTag.rotation.x = 0.08;
  animGroup.add(rearTag);
  tagGeo.dispose();

  // 7. Traditional Wooden Pouring Spigot (Kuchi) & Brass Tap Valve on Lower Front
  const spigotY = L.barrelBaseY + L.hBarrel * 0.095;
  const spigotBaseZ = evalCoreRadius(0.095) - 0.015 * S;
  const spigotPts = [
    [0, 0],
    [0.024 * S, 0],
    [0.022 * S, 0.055 * S],
    [0.018 * S, 0.088 * S],
    [0.015 * S, 0.098 * S],
    [0, 0.098 * S]
  ];
  const spigotGeo = makeLatheProfile(spigotPts, lodSeg(14, 10), null, 36);
  const spigotMesh = markNamedPart(makeMesh('barrel_wooden_spigot', spigotGeo, matDarkWood));
  spigotMesh.rotation.x = Math.PI / 2;
  spigotMesh.position.set(0, spigotY, spigotBaseZ);
  animGroup.add(spigotMesh);
  spigotGeo.dispose();

  const valveGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const valveHandle = makeMesh('barrel_spigot_valve', valveGeo, matBrass);
  valveHandle.position.set(0, spigotY + 0.024 * S, spigotBaseZ + 0.064 * S);
  animGroup.add(valveHandle);
  valveGeo.dispose();

  const spoutTipGeo = new THREE.CylinderGeometry(0.010 * S, 0.008 * S, 0.028 * S, 8);
  const spoutTip = makeMesh('barrel_spigot_spout', spoutTipGeo, matBrass);
  spoutTip.position.set(0, spigotY - 0.014 * S, spigotBaseZ + 0.084 * S);
  animGroup.add(spoutTip);
  spoutTipGeo.dispose();

  // 8. 512px Painted Japanese Brewery Crest Decal (Front Belly)
  const matCrestDecal = makeCanvasDecal('mat_brewery_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.45;
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: pal.crestBg,
      primaryColor: pal.lacquer,
      accentColor: pal.brass,
      transparentBg: false
    });
    ctx2d.strokeStyle = pal.darkWood;
    ctx2d.lineWidth = w * 0.032;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.lacquer;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.56, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = pal.crestBg;
    ctx2d.font = `bold ${Math.round(w * 0.24)}px serif`;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('酒', cx, cy + w * 0.015, rad * 0.95);
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.62, metalness: 0.04 });

  const crestDiam = Math.min(L.hBarrel * 0.34, L.rBelly * 0.98);
  mountSurfaceDecal('barrel_front_crest', strawMesh, matCrestDecal, [crestDiam, crestDiam], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.008 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 9. Optional Kagami-Biraki Ceremony Kit (Mallet + Masu Sake Cup + Side Chochin Paper Lantern)
  if (hasCeremonyKit) {
    // 9a. Wooden Mallet (Kizuchi) resting diagonally on lidTopY
    const malletHeadPts = [
      [0, -0.068 * S],
      [L.rMallet * 0.92, -0.068 * S],
      [L.rMallet, -0.056 * S],
      [L.rMallet, 0.056 * S],
      [L.rMallet * 0.92, 0.068 * S],
      [0, 0.068 * S]
    ];
    const malletHeadGeo = makeLatheProfile(malletHeadPts, lodSeg(16, 12), null, 38);
    const malletHead = markNamedPart(makeMesh('ceremony_mallet_head', malletHeadGeo, matCedar));
    malletHead.position.set(-0.075 * S, L.lidTopY + L.rMallet - 0.004 * S, 0.018 * S);
    malletHead.rotation.set(Math.PI / 2, 0, 0.45);
    animGroup.add(malletHead);
    malletHeadGeo.dispose();

    const handlePts = [
      [0, 0],
      [0.014 * S, 0],
      [0.015 * S, 0.14 * S],
      [0.019 * S, 0.25 * S],
      [0.016 * S, 0.268 * S],
      [0, 0.268 * S]
    ];
    const handleGeo = makeLatheProfile(handlePts, lodSeg(12, 8), null, 36);
    const malletHandle = markNamedPart(makeMesh('ceremony_mallet_handle', handleGeo, matDarkWood));
    malletHandle.position.set(-0.075 * S, L.lidTopY + L.rMallet - 0.004 * S, 0.018 * S);
    malletHandle.rotation.set(0, -0.45, -Math.PI / 2);
    animGroup.add(malletHandle);
    handleGeo.dispose();

    // 9b. Hollow Square Cedar Masu Sake Cup + Glossy Sake Surface
    const masuW = 0.092 * S;
    const masuH = 0.056 * S;
    const masuGeo = makeRecessedPanel(masuW, masuH, masuW, 0.012 * S, masuH * 0.72, 0.004 * S, { upAxis: '+y' });
    const masuCup = markNamedPart(makeMesh('ceremony_masu_cup', masuGeo, matCedar));
    masuCup.position.set(L.rRim * 0.36, L.lidTopY + masuH * 0.5 - 0.003 * S, L.rRim * 0.28);
    masuCup.rotation.y = 0.24 + (rand() - 0.5) * 0.06;
    animGroup.add(masuCup);
    masuGeo.dispose();

    const sakeGeo = makeRoundedBox(masuW - 0.026 * S, 0.012 * S, masuW - 0.026 * S, 0.003 * S, 1, 2.2);
    const sakeFill = makeMesh('ceremony_masu_sake', sakeGeo, matSake);
    sakeFill.position.set(masuCup.position.x, L.lidTopY + masuH * 0.74, masuCup.position.z);
    sakeFill.rotation.y = masuCup.rotation.y;
    animGroup.add(sakeFill);
    sakeGeo.dispose();

    // 9c. Asymmetric Side Mini Paper Lantern (Chochin) on Braced Cedar Stand Post
    const postBotY = 0.036 * S;
    const postTopY = L.barrelTopY + 0.145 * S;
    const lanternPost = markNamedPart(makeStrutBetween(
      'lantern_stand_post',
      [L.postX, postBotY, 0],
      [L.postX, postTopY, 0],
      [0.019 * S, 0.016 * S],
      matDarkWood,
      { embedA: 0.014 * S, embedB: 0.010 * S, radialSeg: 10, parent: animGroup }
    ));
    void lanternPost;

    // Lower brace connecting post into cedar stand rail (zero floating)
    makeStrutBetween(
      'lantern_stand_brace_low',
      [L.postX, 0.062 * S, 0],
      [-L.rRim * 0.56, 0.062 * S, 0],
      0.016 * S,
      matDarkWood,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );

    // Mid-height iron tie collar connecting post to barrel rim area
    makeStrutBetween(
      'lantern_stand_brace_mid',
      [L.postX, L.barrelBaseY + L.hBarrel * 0.78, 0],
      [-(evalStrawRadius(0.78) - 0.008 * S), L.barrelBaseY + L.hBarrel * 0.78, 0],
      0.010 * S,
      matBrass,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );

    // Top horizontal hanger arm + hanging hook
    makeStrutBetween(
      'lantern_hanger_arm',
      [L.postX + 0.025 * S, postTopY - 0.014 * S, 0],
      [L.lanternX - 0.015 * S, postTopY - 0.014 * S, 0],
      0.013 * S,
      matDarkWood,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );

    const lanternTopY = postTopY - 0.056 * S;
    makeStrutBetween(
      'lantern_hook_cord',
      [L.lanternX, postTopY - 0.014 * S, 0],
      [L.lanternX, lanternTopY, 0],
      0.005 * S,
      matBrass,
      { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
    );

    // Sculpted ribbed Chochin paper lantern body
    const lantPts = [[0, 0]];
    const lantSteps = 10;
    for (let i = 0; i <= lantSteps; i++) {
      const u = i / lantSteps;
      const rib = 1.0 + 0.045 * Math.sin(u * Math.PI * 6);
      const rL = (0.028 * S + (L.rLantern - 0.028 * S) * Math.sin(u * Math.PI)) * rib;
      lantPts.push([rL, u * L.lanternH]);
    }
    lantPts.push([0, L.lanternH]);
    const lantGeo = makeLatheProfile(lantPts, lodSeg(18, 12), null, 34);
    const lanternBody = markNamedPart(makeMesh('ceremony_chochin_lantern', lantGeo, matLanternGlow));
    lanternBody.position.set(L.lanternX, lanternTopY - L.lanternH, 0);
    animGroup.add(lanternBody);
    lantGeo.dispose();

    const capGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.016 * S], [0, 0.016 * S]], 14);
    const capTop = makeMesh('lantern_cap_top', capGeo, matLacquer);
    capTop.position.set(L.lanternX, lanternTopY - 0.008 * S, 0);
    animGroup.add(capTop);

    const capBot = makeMesh('lantern_cap_bot', capGeo, matLacquer);
    capBot.position.set(L.lanternX, lanternTopY - L.lanternH - 0.008 * S, 0);
    animGroup.add(capBot);
    capGeo.dispose();
  }

  // 10. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.lidTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rRim * 0.36, L.lidTopY, L.rRim * 0.28], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_japanese_barrel_body',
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