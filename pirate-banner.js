// Asset: pirate_banner | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi weathered pirate cove banner with skinned Jolly Roger cloth, skull finial, stone plinth, and asymmetric ship lantern.
// Rig: static_diorama with skinned flag_1..4_bone cloth chain and optional swaying lantern_pivot.

export const meta = {
  id: 'pirate_banner',
  name: 'Pirate Cove Skull Banner',
  pack: 'pirate_cove',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'faction_banner', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['pirate', 'banner', 'flag', 'cove', 'nautical', 'skull', 'lantern', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Dockside ground anchor in front of the banner plinth (+Z) for nearby props or guards',
    top_stack: 'Top skull-finial perch for a parrot familiar, glowing beacon, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'jolly_crimson',
      options: ['jolly_crimson', 'obsidian_corsair', 'emerald_kraken']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bannerHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.85,
      min: 2.20,
      max: 3.50,
      step: 0.15
    },
    hasLanternAndCrate: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Jolly Roger',
      values: { colorway: 'jolly_crimson', accentColor: '', bannerHeight: 2.85, hasLanternAndCrate: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Corsair Standard',
      values: { colorway: 'obsidian_corsair', accentColor: '', bannerHeight: 2.20, hasLanternAndCrate: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Kraken War Banner',
      values: { colorway: 'emerald_kraken', accentColor: '', bannerHeight: 3.50, hasLanternAndCrate: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Midnight Harbor Beacon',
      values: { colorway: 'obsidian_corsair', accentColor: '#FF9E2C', bannerHeight: 2.95, hasLanternAndCrate: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Bare Watch Pennant',
      values: { colorway: 'jolly_crimson', accentColor: '#00E5FF', bannerHeight: 3.20, hasLanternAndCrate: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'pirate_dock_tavern',
    'pirate_rum_barrel_cluster',
    'pirate_harbor_cannon',
    'pirate_treasure_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
    makeBonePivot, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeSmoothBlob, makeFaceted, makeStrutBetween,
    bakeConvexEdgeHighlight, wrapRibbonOnSurface, makeCanvasDecal, drawCivilizationMotif,
    bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['jolly_crimson', 'obsidian_corsair', 'emerald_kraken'], 'jolly_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bannerHeight = clamp(options.bannerHeight, 2.20, 3.50, 2.85);
  const hasLanternAndCrate = options.hasLanternAndCrate !== undefined ? Boolean(options.hasLanternAndCrate) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bannerHeight, hasLanternAndCrate, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    jolly_crimson:    { cloth: '#A82A36', clothDark: '#6A1620', wood: '#8A5B36', woodDark: '#593920', brass: '#D4A24C', stone: '#737B86', glow: '#FF9E2C' },
    obsidian_corsair: { cloth: '#2B303A', clothDark: '#171A21', wood: '#704B30', woodDark: '#472E1C', brass: '#DFB056', stone: '#68707A', glow: '#FF9E2C' },
    emerald_kraken:   { cloth: '#256B54', clothDark: '#144234', wood: '#7E5634', woodDark: '#4E341E', brass: '#E0B24C', stone: '#6B7775', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.jolly_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const poleH = bannerHeight * S;
  const plinthH = 0.18 * S;
  const collarH = 0.14 * S;
  const poleTopY = plinthH + poleH;
  const crossY = poleTopY - 0.28 * S;
  const crossZ = 0.062 * S;
  const crossW = 1.22 * S;
  const bannerW = 0.86 * S;
  const bannerH = Math.min(1.52 * S, poleH * 0.56);
  const finialTopY = poleTopY + 0.34 * S;

  const L = strictLayout({
    S, poleH, plinthH, collarH, poleTopY, crossY, crossZ, crossW, bannerW, bannerH, finialTopY,
    rPlinthBase: 0.56 * S,
    rPlinthTop: 0.48 * S,
    rPoleBase: 0.072 * S,
    rPoleTop: 0.044 * S,
    rCross: 0.036 * S,
    rLantern: 0.078 * S,
    rBarrel: 0.115 * S,
    rCoil: 0.105 * S,
    collarW: 0.46 * S,
    hasLanternAndCrate
  });

  const matStone = makeMat('mat_banner_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_banner_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_banner_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02
  });
  const matRope = makeMat('mat_banner_rope', 'cloth_accent', {
    color: '#C9A878', roughness: 0.84, metalness: 0.01, microKind: 'woven_basket'
  });
  const matBannerTrim = makeMat('mat_banner_trim', 'cloth_accent', {
    color: pal.cloth, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_banner_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_banner_iron', 'metal_hardware', {
    color: '#383F48', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBone = makeMat('mat_banner_bone', 'organic_skin', {
    color: '#F2EAD9', roughness: 0.46, metalness: 0.02, microKind: 'horn_bone'
  });
  const matGlass = makeMat('mat_banner_glass', 'glass_clear', {
    color: '#CBEAF8', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matFlame = makeMat('mat_banner_flame', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.26,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matBannerCloth = makeCanvasDecal('mat_pirate_banner_cloth', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, pal.cloth);
    grad.addColorStop(0.75, pal.cloth);
    grad.addColorStop(1, pal.clothDark);
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = 'rgba(0,0,0,0.08)';
    for (let x = 0; x < w; x += 16) ctx2d.fillRect(x, 0, 5, h);

    ctx2d.save();
    ctx2d.globalAlpha = 0.22;
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: pal.cloth, primaryColor: pal.brass, accentColor: pal.clothDark, transparentBg: true
    });
    ctx2d.restore();

    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(40, 40, w - 80, h - 80);

    const cx = w * 0.5;
    const cy = h * 0.45;
    ctx2d.save();
    ctx2d.strokeStyle = '#1B1E24';
    ctx2d.fillStyle = '#F5EFE2';
    ctx2d.lineWidth = 9;
    ctx2d.lineCap = 'round';
    for (const ang of [-0.62, 0.62]) {
      ctx2d.save();
      ctx2d.translate(cx, cy + 44);
      ctx2d.rotate(ang);
      ctx2d.beginPath();
      ctx2d.roundRect(-135, -15, 270, 30, 14);
      ctx2d.fill();
      ctx2d.stroke();
      for (const sx of [-135, 135]) {
        for (const sy of [-12, 12]) {
          ctx2d.beginPath();
          ctx2d.arc(sx, sy, 18, 0, Math.PI * 2);
          ctx2d.fill();
          ctx2d.stroke();
        }
      }
      ctx2d.restore();
    }

    ctx2d.beginPath();
    ctx2d.ellipse(cx, cy - 18, 96, 86, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.roundRect(cx - 56, cy + 36, 112, 54, 18);
    ctx2d.fill();
    ctx2d.stroke();

    ctx2d.fillStyle = '#1B1E24';
    for (const sx of [-38, 38]) {
      ctx2d.beginPath();
      ctx2d.ellipse(cx + sx, cy - 10, 24, 26, 0, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy + 12);
    ctx2d.lineTo(cx - 14, cy + 34);
    ctx2d.lineTo(cx + 14, cy + 34);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.strokeStyle = '#1B1E24';
    ctx2d.lineWidth = 6;
    for (const tx of [-30, 0, 30]) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx + tx, cy + 56);
      ctx2d.lineTo(cx + tx, cy + 88);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = pal.brass;
    ctx2d.fillRect(cx + 3, cy + 60, 24, 24);
    ctx2d.restore();

    ctx2d.fillStyle = pal.brass;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 84, h - 78);
    ctx2d.lineTo(cx, h - 54);
    ctx2d.lineTo(cx + 84, h - 78);
    ctx2d.lineTo(cx, h - 68);
    ctx2d.closePath();
    ctx2d.fill();
  }, {
    width: 512, height: 512, transparent: false, doubleSide: true, roughness: 0.76, metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.jolly_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_banner_wood) matByName.mat_banner_wood.color.set(p.wood);
    if (matByName.mat_banner_wood_dark) matByName.mat_banner_wood_dark.color.set(p.woodDark);
    if (matByName.mat_banner_brass) matByName.mat_banner_brass.color.set(p.brass);
    if (matByName.mat_banner_stone) matByName.mat_banner_stone.color.set(p.stone);
    if (matByName.mat_banner_trim) matByName.mat_banner_trim.color.set(p.cloth);
    if (matByName.mat_banner_flame) {
      matByName.mat_banner_flame.color.set(gHex);
      setDayEmissive(matByName.mat_banner_flame, gHex, 0.26);
      setNightEmissive(matByName.mat_banner_flame, gHex, 1.65);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPlinthBase, 0], [L.rPlinthBase * 1.01, L.plinthH * 0.28],
    [L.rPlinthTop * 1.04, L.plinthH * 0.82], [L.rPlinthTop, L.plinthH], [0, L.plinthH]
  ], 10));
  const plinthMesh = markNamedPart(makeMesh('banner_plinth_base', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarW, 0.026 * S, 2, 2.45, 0.88));
  const collarMesh = markNamedPart(makeMesh('banner_timber_collar', collarGeo, matWoodDark));
  collarMesh.position.set(0, L.plinthH - 0.015 * S + L.collarH * 0.5, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (const [bi, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
    makeStrutBetween(
      `banner_base_brace_${bi}`,
      [sx * (L.collarW * 0.42), L.plinthH + L.collarH * 0.82, sz * (L.collarW * 0.42)],
      [sx * (L.rPoleBase * 0.85), L.plinthH + L.collarH + 0.22 * S, sz * (L.rPoleBase * 0.85)],
      [0.018 * S, 0.015 * S], matIron, { parent: animGroup, embed: 0.02 * S }
    );
    const rv = makeMesh(`banner_collar_rivet_${bi}`, rivetGeo, matBrass);
    rv.position.set(sx * (L.collarW * 0.44), L.plinthH + L.collarH * 0.55, sz * (L.collarW * 0.44));
    animGroup.add(rv);
  }

  const poleGeo = makeLatheProfile([
    [0, L.plinthH * 0.5],
    [L.rPoleBase * 1.12, L.plinthH * 0.5],
    [L.rPoleBase, L.plinthH + L.collarH],
    [L.rPoleBase * 0.86, L.plinthH + L.poleH * 0.45],
    [L.rPoleTop * 1.06, L.crossY],
    [L.rPoleTop, L.poleTopY],
    [0, L.poleTopY]
  ], 12);
  const poleMesh = markNamedPart(makeMesh('banner_mast_pole', poleGeo, matWood));
  animGroup.add(poleMesh);
  poleGeo.dispose();

  const bandGeo = new THREE.TorusGeometry(L.rPoleBase * 0.96, 0.014 * S, 8, 16);
  for (const [bi, frac, sc] of [[1, 0.26, 1.0], [2, 0.56, 0.88], [3, 0.82, 0.76]]) {
    const band = makeMesh(`banner_mast_band_${bi}`, bandGeo, matIron);
    band.rotation.x = Math.PI * 0.5;
    band.scale.set(sc, sc, 1);
    band.position.set(0, L.plinthH + L.poleH * frac, 0);
    animGroup.add(band);
  }
  bandGeo.dispose();

  const crossGeo = makeLatheProfile([
    [0, -L.crossW * 0.5],
    [L.rCross * 0.82, -L.crossW * 0.5],
    [L.rCross * 1.05, -L.crossW * 0.36],
    [L.rCross, 0],
    [L.rCross * 1.05, L.crossW * 0.36],
    [L.rCross * 0.82, L.crossW * 0.5],
    [0, L.crossW * 0.5]
  ], 10);
  const crossMesh = markNamedPart(makeMesh('banner_crossbar', crossGeo, matWood));
  crossMesh.rotation.z = Math.PI * 0.5;
  crossMesh.position.set(0, L.crossY, L.crossZ);
  animGroup.add(crossMesh);
  crossGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rCross * 1.25, 0], [L.rCross * 1.32, 0.03 * S], [L.rCross * 0.72, 0.08 * S], [0, 0.11 * S]
  ], 10));
  for (const sgn of [-1, 1]) {
    const cap = makeMesh(`banner_crossbar_cap_${sgn > 0 ? 'l' : 'r'}`, endCapGeo, matBrass);
    cap.rotation.z = -sgn * Math.PI * 0.5;
    cap.position.set(sgn * (L.crossW * 0.5 - 0.015 * S), L.crossY, L.crossZ);
    animGroup.add(cap);

    makeStrutBetween(
      `banner_cross_brace_${sgn > 0 ? 'l' : 'r'}`,
      [0, L.crossY - 0.25 * S, 0],
      [sgn * 0.28 * S, L.crossY, L.crossZ],
      0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S }
    );
  }
  endCapGeo.dispose();

  const lashGeo = wrapRibbonOnSurface(L.rPoleTop * 1.15, L.crossY - 0.065 * S, L.crossY + 0.065 * S, {
    turns: 3.5, samples: 36, thickness: 0.014 * S, width: 0.024 * S, embed: 0.004 * S, profile: 'round'
  });
  const lashMesh = makeMesh('banner_crossbar_lashing', lashGeo, matRope);
  animGroup.add(lashMesh);
  lashGeo.dispose();

  const finialBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPoleTop * 1.38, 0], [L.rPoleTop * 1.52, 0.04 * S],
    [L.rPoleTop * 0.92, 0.09 * S], [L.rPoleTop * 1.18, 0.13 * S], [0, 0.14 * S]
  ], 12));
  const finialBase = markNamedPart(makeMesh('banner_finial_collar', finialBaseGeo, matBrass));
  finialBase.position.set(0, L.poleTopY - 0.02 * S, 0);
  animGroup.add(finialBase);
  finialBaseGeo.dispose();

  const skullCraniumGeo = makeSmoothBlob(0.095 * S, {
    wSeg: 14, hSeg: 10, amp: 0.04, freq: 2.2, scaleX: 1.06, scaleY: 0.98, scaleZ: 1.08, seed: 11
  });
  const skullY = L.poleTopY + 0.18 * S;
  const skullMesh = markNamedPart(makeMesh('banner_finial_skull', skullCraniumGeo, matBone));
  skullMesh.position.set(0, skullY, 0.01 * S);
  animGroup.add(skullMesh);
  skullCraniumGeo.dispose();

  const skullJawGeo = makeRoundedBox(0.115 * S, 0.065 * S, 0.105 * S, 0.018 * S, 2, 2.4);
  const skullJaw = makeMesh('banner_finial_jaw', skullJawGeo, matBone);
  skullJaw.position.set(0, skullY - 0.065 * S, 0.028 * S);
  animGroup.add(skullJaw);
  skullJawGeo.dispose();

  const eyeSocketGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
  const eyeGlowGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sgn of [-1, 1]) {
    const sock = makeMesh(`banner_skull_socket_${sgn > 0 ? 'l' : 'r'}`, eyeSocketGeo, matIron);
    sock.position.set(sgn * 0.038 * S, skullY - 0.005 * S, 0.092 * S);
    const glow = makeMesh(`banner_skull_eye_${sgn > 0 ? 'l' : 'r'}`, eyeGlowGeo, matFlame, false);
    glow.position.set(sgn * 0.038 * S, skullY - 0.005 * S, 0.104 * S);
    animGroup.add(sock, glow);

    makeStrutBetween(
      `banner_finial_bone_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * -0.15 * S, skullY - 0.09 * S, -0.06 * S],
      [sgn * 0.15 * S, skullY + 0.09 * S, -0.06 * S],
      0.016 * S, matBrass, { parent: animGroup, embed: 0.01 * S }
    );
  }
  eyeSocketGeo.dispose(); eyeGlowGeo.dispose();

  const flagPivot = markNamedPart(makeBonePivot('flag_pivot', animGroup, [0, L.crossY - 0.024 * S, L.crossZ + 0.016 * S], {
    role: 'cloth_root',
    kind: 'skinned_bone',
    order: 'XYZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-18, 28], y: [-14, 14], z: [-14, 14] }
  }));

  const bannerGeo = makeSubdividedSheet(L.bannerW, L.bannerH, 0.012 * S, {
    segX: 12, segY: 16, topWidthRatio: 1.0, bottomWidthRatio: 0.90,
    curveZ: 0.075 * S, slopeZ: 0.025 * S, wrapCurvX: 0.28,
    pleatAmp: 0.022 * S, pleatCount: 3, centered: false
  });
  const flagRig = bindAutoSkinByAxis('banner_cloth', bannerGeo, matBannerCloth, {
    boneCount: 4, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: flagPivot
  });
  flagRig.mesh.receiveShadow = false;
  markNamedPart(flagRig.mesh);
  bannerGeo.dispose();

  const loopGeo = new THREE.TorusGeometry(L.rCross * 1.18, 0.011 * S, 8, 14);
  for (const [li, lx] of [[1, -0.34 * S], [2, -0.12 * S], [3, 0.12 * S], [4, 0.34 * S]]) {
    const loop = makeMesh(`banner_hang_loop_${li}`, loopGeo, matBannerTrim);
    loop.rotation.y = Math.PI * 0.5;
    loop.position.set(lx, L.crossY, L.crossZ);
    animGroup.add(loop);
  }
  loopGeo.dispose();

  const tasselGeo = makeLatheProfile([
    [0, -0.11 * S], [0.024 * S, -0.105 * S], [0.016 * S, -0.045 * S], [0.022 * S, -0.02 * S], [0, 0]
  ], 8);
  for (const [ti, tx] of [[1, -0.34 * S], [2, 0], [3, 0.34 * S]]) {
    const tas = makeMesh(`banner_hem_tassel_${ti}`, tasselGeo, matBrass);
    tas.position.set(tx, flagRig.tipLocalPos[1] + 0.01 * S, flagRig.tipLocalPos[2]);
    flagRig.tipBone.add(tas);
  }
  tasselGeo.dispose();

  if (L.hasLanternAndCrate) {
    const hookX = L.crossW * 0.48;
    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', animGroup, [hookX, L.crossY - L.rCross, L.crossZ], {
      role: 'lantern_sway',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-20, 20], z: [-20, 20] }
    }));

    const chainDrop = 0.20 * S;
    makeStrutBetween('lantern_hang_chain', [0, 0.01 * S, 0], [0, -chainDrop, 0], 0.010 * S, matIron, {
      parent: lanternPivot, embed: 0.012 * S
    });

    const lTopY = -chainDrop;
    const lBodyH = 0.21 * S;
    const lRoofGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rLantern * 1.28, 0], [L.rLantern * 1.18, 0.025 * S], [L.rLantern * 0.55, 0.075 * S], [0, 0.095 * S]
    ], 10));
    const lRoof = markNamedPart(makeMesh('lantern_brass_cap', lRoofGeo, matBrass));
    lRoof.position.set(0, lTopY - 0.08 * S, 0);
    lanternPivot.add(lRoof);
    lRoofGeo.dispose();

    const lGlassGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 0.78, 0], [L.rLantern * 0.88, lBodyH * 0.5], [L.rLantern * 0.80, lBodyH], [0, lBodyH]
    ], 10);
    const lGlass = makeMesh('lantern_glass_globe', lGlassGeo, matGlass, false);
    lGlass.position.set(0, lTopY - 0.075 * S - lBodyH, 0);
    lanternPivot.add(lGlass);
    lGlassGeo.dispose();

    const lFlameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    const lFlame = markNamedPart(makeMesh('lantern_flame_core', lFlameGeo, matFlame, false));
    lFlame.scale.set(0.85, 1.45, 0.85);
    lFlame.position.set(0, lTopY - 0.075 * S - lBodyH * 0.48, 0);
    lanternPivot.add(lFlame);
    lFlameGeo.dispose();

    const lBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rLantern * 0.62, 0], [L.rLantern * 1.15, 0.045 * S], [L.rLantern * 1.05, 0.065 * S], [0, 0.065 * S]
    ], 10));
    const lBase = makeMesh('lantern_brass_base', lBaseGeo, matBrass);
    lBase.position.set(0, lTopY - 0.075 * S - lBodyH - 0.055 * S, 0);
    lanternPivot.add(lBase);
    lBaseGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const ang = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
      const cx = Math.cos(ang) * L.rLantern * 1.02;
      const cz = Math.sin(ang) * L.rLantern * 1.02;
      makeStrutBetween(
        `lantern_cage_bar_${ci + 1}`,
        [cx, lTopY - 0.075 * S, cz],
        [cx, lTopY - 0.075 * S - lBodyH, cz],
        0.008 * S, matIron, { parent: lanternPivot, embed: 0.012 * S }
      );
    }

    const barrelH = 0.30 * S;
    const barrelGeo = makeLatheProfile([
      [0, 0], [L.rBarrel * 0.86, 0], [L.rBarrel, barrelH * 0.35],
      [L.rBarrel, barrelH * 0.65], [L.rBarrel * 0.86, barrelH], [0, barrelH]
    ], 12);
    const barrelX = -0.26 * S;
    const barrelZ = 0.16 * S;
    const barrelMesh = markNamedPart(makeMesh('banner_rum_barrel', barrelGeo, matWood));
    barrelMesh.position.set(barrelX, L.plinthH - 0.008 * S, barrelZ);
    barrelMesh.rotation.y = (rand() - 0.5) * 0.4;
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    const hoopGeo = new THREE.TorusGeometry(L.rBarrel * 0.96, 0.010 * S, 6, 16);
    for (const [hi, hy] of [[1, 0.08 * S], [2, 0.22 * S]]) {
      const hoop = makeMesh(`banner_barrel_hoop_${hi}`, hoopGeo, matIron);
      hoop.rotation.x = Math.PI * 0.5;
      hoop.position.set(barrelX, L.plinthH - 0.008 * S + hy, barrelZ);
      animGroup.add(hoop);
    }
    hoopGeo.dispose();

    const coilGeo = new THREE.TorusGeometry(L.rCoil * 0.72, 0.026 * S, 8, 16);
    const coilX = 0.25 * S;
    const coilZ = 0.17 * S;
    for (const [ci, cy] of [[1, 0.018 * S], [2, 0.056 * S]]) {
      const coil = makeMesh(`banner_rope_coil_${ci}`, coilGeo, matRope);
      coil.rotation.x = Math.PI * 0.5;
      coil.position.set(coilX, L.plinthH + cy, coilZ);
      animGroup.add(coil);
    }
    coilGeo.dispose();

    const anchorStem = makeTaperedTube(
      [[-0.18 * S, L.plinthH + 0.02 * S, -0.26 * S], [-0.12 * S, L.plinthH + 0.26 * S, -0.18 * S]],
      [0.022 * S, 0.018 * S], 8, 8
    );
    const anchorFluke = makeTaperedTube(
      [[-0.28 * S, L.plinthH + 0.11 * S, -0.26 * S], [-0.18 * S, L.plinthH + 0.03 * S, -0.26 * S], [-0.08 * S, L.plinthH + 0.11 * S, -0.26 * S]],
      [0.014 * S, 0.022 * S, 0.014 * S], 10, 8
    );
    const anchorMesh = markNamedPart(makeMesh('banner_rear_anchor', anchorStem, matIron));
    const flukeMesh = makeMesh('banner_rear_anchor_fluke', anchorFluke, matIron);
    animGroup.add(anchorMesh, flukeMesh);
    anchorStem.dispose(); anchorFluke.dispose();
  }
  rivetGeo.dispose();

  addSocket('front_entry', animGroup, [0, 0, L.rPlinthBase + 0.25 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.finialTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_pirate_banner',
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