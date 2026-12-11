// Asset: arena_crate_pile | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Tactical stacked arena crate barricade on heavy timber pallet with hazard gear & stencil decals.

export const meta = {
  id: 'arena_crate_pile',
  name: 'Arena Crate Pile',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'cover_obstacle', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['arena', 'crate', 'pile', 'cover', 'destructible', 'supply', 'industrial', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of highest crate for stacking beacons, loot drops, or small props',
    slot_1: 'Front-right pallet deck corner for placing ammo packs or small tactical pickups',
    slot_2: 'Upper right crate surface for mounting extra gear or status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_timber',
      options: ['hazard_timber', 'tactical_steel', 'arena_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateSpread: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.20,
      step: 0.05
    },
    stackTiers: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasHazardGear: {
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
      label: 'Hazard Timber Cover',
      values: { colorway: 'hazard_timber', accentColor: '', crateSpread: 1.0, stackTiers: 2, hasHazardGear: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Steel Cover Pair',
      values: { colorway: 'tactical_steel', accentColor: '', crateSpread: 0.85, stackTiers: 1, hasHazardGear: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Cobalt Barricade',
      values: { colorway: 'arena_cobalt', accentColor: '', crateSpread: 1.15, stackTiers: 3, hasHazardGear: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Arena Beacon Pile',
      values: { colorway: 'tactical_steel', accentColor: '#00E5FF', crateSpread: 1.05, stackTiers: 2, hasHazardGear: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Stripped Supply Stack',
      values: { colorway: 'hazard_timber', accentColor: '#FF9E2C', crateSpread: 1.10, stackTiers: 3, hasHazardGear: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'explosive_arena_barrel',
    'concrete_jersey_barrier',
    'tactical_ammo_crate',
    'broken_pallet_debris'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_timber', 'tactical_steel', 'arena_cobalt'], 'hazard_timber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateSpread = clamp(options.crateSpread, 0.85, 1.20, 1.0);
  const stackTiers = clampInt(options.stackTiers, 1, 3, 2);
  const hasHazardGear = options.hasHazardGear !== undefined ? Boolean(options.hasHazardGear) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateSpread, stackTiers, hasHazardGear, nightMode, scale: scaleVal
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
    hazard_timber:  { wood: '#9C6B3F', pallet: '#7A5230', panel: '#B57F4B', trim: '#E09F2D', iron: '#3A414A', strap: '#C93B4B', keg: '#C93B4B', beacon: '#FF9E2C' },
    tactical_steel: { wood: '#58626E', pallet: '#6E4C2E', panel: '#49525E', trim: '#D9A436', iron: '#2F3640', strap: '#3B8C5A', keg: '#D9822B', beacon: '#00E5FF' },
    arena_cobalt:   { wood: '#3560A8', pallet: '#755032', panel: '#2A4E8C', trim: '#E6A832', iron: '#343B45', strap: '#E06030', keg: '#2F6FD6', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_timber;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const runnerH = 0.085 * S;
  const deckH = 0.032 * S;
  const palletH = runnerH + deckH;

  const wA = 0.78 * S;
  const hA = 0.68 * S;
  const dA = 0.72 * S;
  const yawA = 0.05;

  const wB = 0.66 * S;
  const hB = 0.56 * S;
  const dB = 0.64 * S;
  const yawB = -0.07;

  const extXA = wA * 0.5 * Math.cos(yawA) + dA * 0.5 * Math.sin(yawA);
  const extXB = wB * 0.5 * Math.cos(Math.abs(yawB)) + dB * 0.5 * Math.sin(Math.abs(yawB));
  const gapX = (0.05 + 0.16 * (crateSpread - 0.85)) * S;
  const totalSpanX = extXA + gapX + extXB;

  const xA = -totalSpanX * 0.5 + extXA;
  const zA = -0.05 * S;
  const xB = totalSpanX * 0.5 - extXB;
  const zB = 0.06 * S;

  const palletW = totalSpanX + 0.22 * S;
  const palletD = Math.max(dA, dB) + 0.30 * S;

  const wC = 0.56 * S;
  const hC = 0.48 * S;
  const dC = 0.54 * S;
  const xC = xA + 0.03 * S;
  const yC = palletH + hA;
  const zC = zA + 0.02 * S;
  const yawC = -0.16;

  const wD = 0.44 * S;
  const hD = 0.25 * S;
  const dD = 0.30 * S;
  const yD = yC + hC;

  const wE = 0.42 * S;
  const hE = 0.32 * S;
  const dE = 0.38 * S;
  const yE = palletH + hB;

  const rKeg = 0.185 * S;
  const kegH = 0.58 * S;
  const xKeg = palletW * 0.5 + rKeg + 0.035 * S;
  const zKeg = 0.10 * S;

  const L = strictLayout({
    S, runnerH, deckH, palletH, palletW, palletD,
    wA, hA, dA, yawA, xA, zA,
    wB, hB, dB, yawB, xB, zB,
    wC, hC, dC, yawC, xC, yC, zC,
    wD, hD, dD, yD,
    wE, hE, dE, yE,
    rKeg, kegH, xKeg, zKeg
  });

  const smoothVal = Math.max(2.2, Math.min(2.6, roleProfile.smoothness || 2.45));

  const matWood = makeMat('mat_crate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matPanel = makeMat('mat_crate_panel', 'primary_surface', {
    color: pal.panel, roughness: 0.58, metalness: 0.06, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matPallet = makeMat('mat_pallet_timber', 'wood_natural', {
    color: pal.pallet, roughness: 0.85, metalness: 0.02, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_hazard_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.35, hdrMetalness: 0.65
  });
  const matIron = makeMat('mat_crate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matStrap = makeMat('mat_cargo_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.82, metalness: 0.02, microKind: 'cloth'
  });
  const matKeg = makeMat('mat_fuel_keg', 'primary_surface', {
    color: pal.keg, roughness: 0.42, metalness: 0.22, hdrMetalness: 0.48
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false
  });
  const matBeacon = makeMat('mat_arena_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_timber;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.wood);
    if (matByName.mat_crate_panel) matByName.mat_crate_panel.color.set(p.panel);
    if (matByName.mat_pallet_timber) matByName.mat_pallet_timber.color.set(p.pallet);
    if (matByName.mat_hazard_trim) matByName.mat_hazard_trim.color.set(p.trim);
    if (matByName.mat_crate_iron) matByName.mat_crate_iron.color.set(p.iron);
    if (matByName.mat_cargo_strap) matByName.mat_cargo_strap.color.set(p.strap);
    if (matByName.mat_fuel_keg) matByName.mat_fuel_keg.color.set(p.keg);
    if (matByName.mat_arena_beacon) {
      matByName.mat_arena_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_arena_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_arena_beacon, bHex, 1.65);
    }
  });

  const matHazardDecal = makeCanvasDecal('mat_arena_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let i = -h; i < w + h; i += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 22, 0);
      ctx2d.lineTo(i - 12, 46);
      ctx2d.lineTo(i - 34, 46);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#E6A82E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA-04', w * 0.5, h * 0.56, w - 48);
    ctx2d.fillStyle = '#E6A82E';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('SUPPLY SECTOR', w * 0.5, h * 0.80, w - 60);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.06 });

  const matIconDecal = makeCanvasDecal('mat_arena_icon_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E09F2D';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#E09F2D';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 38);
    ctx2d.lineTo(w * 0.78, h * 0.72);
    ctx2d.lineTo(w * 0.22, h * 0.72);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#262C34';
    ctx2d.font = 'bold 76px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('!', w * 0.5, h * 0.54, w * 0.35);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('FRAGILE', w * 0.5, h * 0.85, w - 48);
  }, { width: 256, height: 256, roughness: 0.45, metalness: 0.05 });

  // 1. Heavy Timber Skid Pallet Base
  const palletGroup = markNamedPart(makeGroup('arena_pallet_base'));
  animGroup.add(palletGroup);

  const runnerGeo = makeRoundedBox(0.105 * S, L.runnerH, L.palletD - 0.03 * S, 0.012 * S, { segments: 2, smoothness: smoothVal });
  for (const [rIdx, rx] of [-L.palletW * 0.42, 0, L.palletW * 0.42].entries()) {
    const runner = makeMesh(`pallet_runner_${rIdx + 1}`, runnerGeo, matPallet);
    runner.position.set(rx, L.runnerH * 0.5, 0);
    palletGroup.add(runner);
  }
  runnerGeo.dispose();

  const slatCount = 5;
  const slatD = (L.palletD / slatCount) * 0.76;
  const slatGeo = makeRoundedBox(L.palletW, L.deckH, slatD, 0.008 * S, { segments: 2, smoothness: smoothVal });
  for (let i = 0; i < slatCount; i++) {
    const t = i / (slatCount - 1) - 0.5;
    const slat = makeMesh(`pallet_slat_${i + 1}`, slatGeo, matPallet);
    slat.position.set(0, L.runnerH + L.deckH * 0.5 - 0.002 * S, t * (L.palletD - slatD));
    palletGroup.add(slat);
  }
  slatGeo.dispose();

  const scuffGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, L.palletH * 0.92, 0.08 * S, 0.010 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const scuff = makeMesh(`pallet_guard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, scuffGeo, matIron);
      scuff.position.set(sx * (L.palletW * 0.5 - 0.025 * S), L.palletH * 0.48, sz * (L.palletD * 0.5 - 0.025 * S));
      palletGroup.add(scuff);
    }
  }
  scuffGeo.dispose();

  // Reusable local crate builder inside buildAsset
  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  const buildArenaCrate = (prefix, w, h, d, opts = {}) => {
    const grp = markNamedPart(makeGroup(prefix));
    const coreW = w - 0.032 * S;
    const coreH = h - 0.028 * S;
    const coreD = d - 0.032 * S;

    const coreGeo = makeRoundedBox(coreW, coreH, coreD, 0.018 * S, {
      segments: 2, smoothness: smoothVal, taper: opts.taper || 0.98
    });
    const coreMesh = makeMesh(`${prefix}_core`, coreGeo, opts.useWoodCore ? matWood : matPanel);
    coreMesh.position.set(0, h * 0.5, 0);
    grp.add(coreMesh);
    coreGeo.dispose();

    const rimH = 0.068 * S;
    const rimGeo = bakeConvexEdgeHighlight(makeRoundedBox(w, rimH, d, 0.014 * S, { segments: 2, smoothness: smoothVal }));
    const botRim = makeMesh(`${prefix}_rim_bot`, rimGeo, matWood);
    botRim.position.set(0, rimH * 0.5, 0);
    grp.add(botRim);

    const topRim = makeMesh(`${prefix}_rim_top`, rimGeo, matWood);
    topRim.position.set(0, h - rimH * 0.5, 0);
    grp.add(topRim);
    rimGeo.dispose();

    const postW = 0.062 * S;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(postW, h + 0.008 * S, postW, 0.011 * S, 1, 3.0));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(postW + 0.014 * S, 0.072 * S, postW + 0.014 * S, 0.010 * S, 1, 3.0));

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const px = sx * (w * 0.5 - postW * 0.42);
        const pz = sz * (d * 0.5 - postW * 0.42);
        const post = makeMesh(`${prefix}_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, opts.accentPosts ? matTrim : matIron);
        post.position.set(px, h * 0.5, pz);
        grp.add(post);

        for (const [cIdx, cy] of [0.042 * S, h - 0.042 * S].entries()) {
          const cap = makeMesh(`${prefix}_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${cIdx + 1}`, capGeo, matIron);
          cap.position.set(px, cy, pz);
          grp.add(cap);

          const rv = makeMesh(`${prefix}_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${cIdx + 1}`, rivetGeo, matTrim);
          rv.position.set(px, cy, sz * (d * 0.5 + 0.012 * S));
          grp.add(rv);
        }
      }
    }
    postGeo.dispose();
    capGeo.dispose();

    // Diagonal cross-braces on front (+Z) and back (-Z) faces
    const braceLen = Math.hypot(coreW * 0.78, coreH * 0.74);
    const braceAng = Math.atan2(coreH * 0.74, coreW * 0.78);
    const braceGeo = makeRoundedBox(braceLen, 0.056 * S, 0.022 * S, 0.007 * S, 1, 2.8);
    for (const sz of [-1, 1]) {
      const brace = makeMesh(`${prefix}_brace_${sz > 0 ? 'f' : 'b'}`, braceGeo, matWood);
      brace.position.set(0, h * 0.5, sz * (coreD * 0.5 + 0.008 * S));
      brace.rotation.z = sz * braceAng;
      grp.add(brace);
    }
    braceGeo.dispose();

    // Side forged grab handles (+X / -X)
    const handlePts = [
      [-0.012 * S, 0, -0.075 * S],
      [0.028 * S, 0, -0.058 * S],
      [0.028 * S, 0, 0.058 * S],
      [-0.012 * S, 0, 0.075 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.012 * S, 10, 8, { profile: 'round' });
    for (const sx of [-1, 1]) {
      const hdl = makeMesh(`${prefix}_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matIron);
      hdl.position.set(sx * (coreW * 0.5), h * 0.54, 0);
      if (sx < 0) hdl.rotation.y = Math.PI;
      grp.add(hdl);
    }
    handleGeo.dispose();

    // Top recessed lid seam trim for top-down polish
    const lidSeamGeo = makeRoundedBox(coreW * 0.76, 0.016 * S, coreD * 0.76, 0.006 * S, 1, 2.8);
    const lidSeam = makeMesh(`${prefix}_top_inset`, lidSeamGeo, matTrim);
    lidSeam.position.set(0, h + 0.004 * S, 0);
    grp.add(lidSeam);
    lidSeamGeo.dispose();

    if (opts.frontDecal) {
      mountSurfaceDecal(`${prefix}_decal_f`, coreMesh, opts.frontDecal, [coreW * 0.56, coreH * 0.34], {
        face: '+z',
        offsetUV: [0, 0.02 * S],
        surfaceOffset: 0.019 * S,
        parent: grp
      });
    }
    if (opts.backDecal) {
      mountSurfaceDecal(`${prefix}_decal_b`, coreMesh, opts.backDecal, [coreW * 0.44, coreH * 0.44], {
        face: '-z',
        offsetUV: [0, 0],
        surfaceOffset: 0.019 * S,
        parent: grp
      });
    }

    return grp;
  };

  // 2. Tier 1 Base Crates (Crate A + Crate B)
  const crateA = buildArenaCrate('crate_primary_l', L.wA, L.hA, L.dA, {
    useWoodCore: true,
    accentPosts: false,
    frontDecal: matHazardDecal,
    backDecal: matIconDecal
  });
  crateA.position.set(L.xA, L.palletH - 0.002 * S, L.zA);
  crateA.rotation.y = L.yawA;
  animGroup.add(crateA);

  const crateB = buildArenaCrate('crate_secondary_r', L.wB, L.hB, L.dB, {
    useWoodCore: false,
    accentPosts: true,
    frontDecal: matIconDecal
  });
  crateB.position.set(L.xB, L.palletH - 0.002 * S, L.zB);
  crateB.rotation.y = L.yawB;
  animGroup.add(crateB);

  // 3. Tier 2 Upper Hero Crate (stackTiers >= 2)
  let topStackHost = crateA;
  let topStackY = L.hA + 0.012 * S;
  let rightStackHost = crateB;
  let rightStackY = L.hB + 0.012 * S;

  if (stackTiers >= 2) {
    const crateC = buildArenaCrate('crate_upper_hero', L.wC, L.hC, L.dC, {
      useWoodCore: false,
      accentPosts: true,
      frontDecal: matHazardDecal
    });
    crateC.position.set(L.xC, L.yC - 0.002 * S, L.zC);
    crateC.rotation.y = L.yawC;
    animGroup.add(crateC);
    topStackHost = crateC;
    topStackY = L.hC + 0.012 * S;
  }

  // 4. Tier 3 Top Tactical Ammo Case & Side Supply Box (stackTiers >= 3)
  if (stackTiers >= 3) {
    const ammoGroup = markNamedPart(makeGroup('tactical_ammo_case'));
    ammoGroup.position.set(L.xC - 0.01 * S, L.yD - 0.002 * S, L.zC + 0.01 * S);
    ammoGroup.rotation.y = L.yawC + 0.24;
    animGroup.add(ammoGroup);

    const ammoBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wD, L.hD * 0.78, L.dD, 0.016 * S, { segments: 2, smoothness: smoothVal }));
    const ammoBody = makeMesh('ammo_case_body', ammoBodyGeo, matIron);
    ammoBody.position.set(0, L.hD * 0.39, 0);
    ammoGroup.add(ammoBody);
    ammoBodyGeo.dispose();

    const ammoLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wD + 0.018 * S, L.hD * 0.28, L.dD + 0.018 * S, 0.014 * S, { segments: 2, smoothness: smoothVal }));
    const ammoLid = makeMesh('ammo_case_lid', ammoLidGeo, matTrim);
    ammoLid.position.set(0, L.hD * 0.86, 0);
    ammoGroup.add(ammoLid);
    ammoLidGeo.dispose();

    const claspGeo = makeRoundedBox(0.042 * S, 0.075 * S, 0.022 * S, 0.006 * S, 1, 2.8);
    for (const sx of [-1, 1]) {
      const clasp = makeMesh(`ammo_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matIron);
      clasp.position.set(sx * L.wD * 0.28, L.hD * 0.72, L.dD * 0.5 + 0.010 * S);
      ammoGroup.add(clasp);
    }
    claspGeo.dispose();

    const ledGeo = makeRoundedBox(0.08 * S, 0.018 * S, 0.016 * S, 0.005 * S, 1, 2.4);
    const ledStrip = makeMesh('ammo_status_led', ledGeo, matBeacon, false);
    ledStrip.position.set(0, L.hD * 0.74, L.dD * 0.5 + 0.012 * S);
    ammoGroup.add(ledStrip);
    ledGeo.dispose();

    const carryPts = [
      [-0.08 * S, L.hD - 0.006 * S, 0],
      [-0.065 * S, L.hD + 0.052 * S, 0],
      [0.065 * S, L.hD + 0.052 * S, 0],
      [0.08 * S, L.hD - 0.006 * S, 0]
    ];
    const carryGeo = makeTaperedTube(carryPts, 0.011 * S, 10, 8, { profile: 'round' });
    ammoGroup.add(makeMesh('ammo_carry_handle', carryGeo, matIron));
    carryGeo.dispose();

    topStackHost = ammoGroup;
    topStackY = L.hD + 0.056 * S;

    const crateE = buildArenaCrate('crate_side_supply', L.wE, L.hE, L.dE, {
      useWoodCore: true,
      accentPosts: false
    });
    crateE.position.set(L.xB - 0.02 * S, L.yE - 0.002 * S, L.zB - 0.01 * S);
    crateE.rotation.y = L.yawB + 0.18;
    animGroup.add(crateE);
    rightStackHost = crateE;
    rightStackY = L.hE + 0.012 * S;
  }

  // 5. Optional Tactical Hazard Gear (Beacon, Pressurized Fuel Keg, Cargo Strap, Crowbar)
  if (hasHazardGear) {
    // 5a. Glowing Arena Hazard Beacon on right stack top
    const beaconGroup = markNamedPart(makeGroup('arena_hazard_beacon'));
    beaconGroup.position.set(0.06 * S, rightStackY - 0.004 * S, 0.04 * S);
    rightStackHost.add(beaconGroup);

    const rBeaconBase = 0.095 * S;
    const beaconBaseGeo = makeLatheProfile([
      [0, 0], [rBeaconBase, 0], [rBeaconBase * 0.96, 0.036 * S], [rBeaconBase * 0.78, 0.052 * S], [0, 0.052 * S]
    ], 16);
    beaconGroup.add(makeMesh('beacon_base', beaconBaseGeo, matIron));
    beaconBaseGeo.dispose();

    const coreBulbGeo = makeLatheProfile([
      [0, 0.046 * S], [0.046 * S, 0.046 * S], [0.052 * S, 0.115 * S], [0.036 * S, 0.155 * S], [0, 0.165 * S]
    ], 14);
    beaconGroup.add(makeMesh('beacon_core', coreBulbGeo, matBeacon, false));
    coreBulbGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0.048 * S], [0.070 * S, 0.048 * S], [0.072 * S, 0.132 * S], [0.048 * S, 0.182 * S], [0, 0.194 * S]
    ], 16);
    beaconGroup.add(makeMesh('beacon_glass_dome', domeGeo, matGlass, false));
    domeGeo.dispose();

    const cagePts = [
      [0.078 * S, 0.042 * S, 0],
      [0.084 * S, 0.145 * S, 0],
      [0.048 * S, 0.204 * S, 0],
      [0, 0.214 * S, 0],
      [-0.048 * S, 0.204 * S, 0],
      [-0.084 * S, 0.145 * S, 0],
      [-0.078 * S, 0.042 * S, 0]
    ];
    const cageGeo = makeTaperedTube(cagePts, 0.008 * S, 12, 6, { profile: 'round' });
    for (let ci = 0; ci < 2; ci++) {
      const cage = makeMesh(`beacon_cage_${ci + 1}`, cageGeo, matTrim);
      cage.rotation.y = ci * Math.PI * 0.5 + 0.4;
      beaconGroup.add(cage);
    }
    cageGeo.dispose();

    // 5b. Floor-resting Pressurized Arena Fuel Keg beside pallet (+X side)
    const kegGroup = markNamedPart(makeGroup('arena_fuel_keg'));
    kegGroup.position.set(L.xKeg, 0, L.zKeg);
    animGroup.add(kegGroup);

    const kegGeo = makeLatheProfile([
      [0, 0], [L.rKeg * 0.88, 0], [L.rKeg * 0.96, 0.03 * S], [L.rKeg, L.kegH * 0.28],
      [L.rKeg * 1.04, L.kegH * 0.32], [L.rKeg, L.kegH * 0.36],
      [L.rKeg, L.kegH * 0.64], [L.rKeg * 1.04, L.kegH * 0.68], [L.rKeg, L.kegH * 0.72],
      [L.rKeg * 0.94, L.kegH - 0.03 * S], [L.rKeg * 0.88, L.kegH], [0, L.kegH]
    ], 18);
    kegGroup.add(makeMesh('fuel_keg_body', kegGeo, matKeg));
    kegGeo.dispose();

    const hoopGeo = new THREE.TorusGeometry(L.rKeg * 1.02, 0.015 * S, 8, 18);
    for (const [hIdx, hy] of [L.kegH * 0.32, L.kegH * 0.68].entries()) {
      const hoop = makeMesh(`fuel_keg_hoop_${hIdx + 1}`, hoopGeo, matIron);
      hoop.rotation.x = Math.PI * 0.5;
      hoop.position.y = hy;
      kegGroup.add(hoop);
    }
    hoopGeo.dispose();

    const capNeckGeo = makeLatheProfile([
      [0, 0], [0.042 * S, 0], [0.042 * S, 0.038 * S], [0.052 * S, 0.042 * S], [0.052 * S, 0.062 * S], [0, 0.062 * S]
    ], 12);
    const capNeck = makeMesh('fuel_keg_cap', capNeckGeo, matTrim);
    capNeck.position.set(0.05 * S, L.kegH - 0.004 * S, 0.03 * S);
    kegGroup.add(capNeck);
    capNeckGeo.dispose();

    addAutoCollider(kegGroup, {
      name: 'col_fuel_keg',
      type: 'capsule',
      parentNode: animGroup,
      axis: 'y',
      layer: 'prop'
    });

    // 5c. Ratchet Cargo Tie-Down Strap wrapping Crate A
    const padS = 0.016 * S;
    const strapPts = [
      [0, -0.004 * S, -(L.dA * 0.5 + padS)],
      [0, L.hA + padS, -(L.dA * 0.5 + padS)],
      [0, L.hA + padS, L.dA * 0.5 + padS],
      [0, -0.004 * S, L.dA * 0.5 + padS]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.022 * S, 24, 6, {
      closed: true, profile: 'strap', aspect: 0.32, normalHint: [1, 0, 0]
    });
    const strapMesh = makeMesh('crate_cargo_strap', strapGeo, matStrap);
    strapMesh.position.set(-L.wA * 0.22, 0, 0);
    crateA.add(strapMesh);
    strapGeo.dispose();

    const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.036 * S, -0.052 * S], [0.036 * S, -0.052 * S], [0.042 * S, 0.052 * S], [-0.042 * S, 0.052 * S]],
      0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    const ratchet = makeMesh('crate_ratchet_buckle', ratchetGeo, matTrim);
    ratchet.position.set(-L.wA * 0.22, L.hA * 0.42, L.dA * 0.5 + padS + 0.010 * S);
    crateA.add(ratchet);
    ratchetGeo.dispose();

    // 5d. Propped Tactical Crowbar leaning cleanly against Crate B front face
    const crowPts = [
      [0, 0.012 * S, 0.095 * S],
      [0, 0.52 * S, 0.018 * S],
      [0, 0.62 * S, 0.024 * S],
      [0, 0.65 * S, 0.068 * S],
      [0, 0.60 * S, 0.095 * S]
    ];
    const crowGeo = makeTaperedTube(crowPts, 0.015 * S, 16, 8, { profile: 'round' });
    const crowbar = markNamedPart(makeMesh('propped_crowbar', crowGeo, matStrap));
    crowbar.position.set(L.wB * 0.32, 0, L.dB * 0.5 + 0.016 * S);
    crowbar.rotation.z = 0.14;
    crateB.add(crowbar);
    crowGeo.dispose();
  }

  rivetGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', topStackHost, [0, topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.palletW * 0.36, L.palletH, L.palletD * 0.38], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', rightStackHost, [-0.08 * S, rightStackY, -0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([palletGroup, crateA, crateB], {
    name: 'col_crate_pile_base',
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