// Asset: shaker_pair | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Salt & Pepper Shaker Pair (Culinary Tabletop Pickup · Optional Wood Caddy)
export const meta = {
  id: 'shaker_pair',
  name: 'Salt & Pepper Shaker Pair',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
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
  affordances: ['collectible_pickup', 'tabletop_prop', 'customizable_colorway'],
  sceneTags: ['salt', 'pepper', 'shaker', 'condiment', 'tableware', 'kitchen', 'food', 'diner', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup anchor for carrying or placing the shaker pair on tables and counters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_diner',
      options: ['classic_diner', 'brass_bistro', 'pastel_cafe']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shakerHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.32,
      step: 0.02
    },
    fillRatio: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.35,
      max: 0.90,
      step: 0.05
    },
    hasCaddyTray: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Diner Pair',
      values: { colorway: 'classic_diner', accentColor: '', shakerHeight: 0.24, fillRatio: 0.72, hasCaddyTray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cafe Shakers',
      values: { colorway: 'pastel_cafe', accentColor: '', shakerHeight: 0.18, fillRatio: 0.40, hasCaddyTray: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Brass Bistro Set',
      values: { colorway: 'brass_bistro', accentColor: '', shakerHeight: 0.32, fillRatio: 0.88, hasCaddyTray: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Late-Night Diner Glow',
      values: { colorway: 'classic_diner', accentColor: '#FF9E2C', shakerHeight: 0.26, fillRatio: 0.75, hasCaddyTray: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Freestanding Pair',
      values: { colorway: 'brass_bistro', accentColor: '#00E5FF', shakerHeight: 0.28, fillRatio: 0.55, hasCaddyTray: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'diner_ketchup_mustard_set',
    'wooden_spice_rack',
    'ceramic_butter_dish',
    'bistro_napkin_dispenser'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeRecessedPanel,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_diner', 'brass_bistro', 'pastel_cafe'], 'classic_diner');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shakerHeight = clamp(options.shakerHeight, 0.18, 0.32, 0.24);
  const fillRatio = clamp(options.fillRatio, 0.35, 0.90, 0.72);
  const hasCaddyTray = options.hasCaddyTray !== undefined ? Boolean(options.hasCaddyTray) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, shakerHeight, fillRatio, hasCaddyTray, nightMode, scale: scaleVal
  });

  inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    classic_diner: {
      wood: '#9C6B3F', cap: '#C4CFD9', trim: '#D4A24C', glass: '#E2F5FF',
      salt: '#F7F3EA', pepper: '#3E332B', badgeS: '#2F6FD6', badgeP: '#C93B4B', accent: '#FF9E2C'
    },
    brass_bistro: {
      wood: '#6E4726', cap: '#D4A24C', trim: '#E5BC68', glass: '#EEF7FA',
      salt: '#FAF5EB', pepper: '#2E251F', badgeS: '#3B6E52', badgeP: '#7A2E2E', accent: '#FFCA3A'
    },
    pastel_cafe: {
      wood: '#C79B6E', cap: '#DDE4EC', trim: '#E0A86E', glass: '#EDF8FF',
      salt: '#FFFBF2', pepper: '#4B3D34', badgeS: '#5AA9E6', badgeP: '#F27D72', accent: '#FF8A80'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_diner;
  const glowHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const bodyH = shakerHeight * S;
  const rBelly = 0.068 * S;
  const rBase = 0.056 * S;
  const rNeck = 0.036 * S;
  const neckH = 0.022 * S;
  const capH = 0.048 * S;
  const rMedallion = 0.025 * S;
  const shakerOffsetX = rBelly + 0.034 * S;
  const trayFootH = hasCaddyTray ? 0.016 * S : 0;
  const trayH = hasCaddyTray ? 0.044 * S : 0;
  const trayRecessDepth = hasCaddyTray ? trayH * 0.52 : 0;
  const trayBorder = 0.022 * S;
  const trayInnerW = (shakerOffsetX + rBelly + 0.020 * S) * 2;
  const trayInnerD = (rBelly + 0.020 * S) * 2;
  const trayW = trayInnerW + trayBorder * 2;
  const trayD = trayInnerD + trayBorder * 2;
  const shakerBaseY = hasCaddyTray ? (trayFootH + trayH - trayRecessDepth - 0.002 * S) : 0;
  const handleTopY = shakerBaseY + bodyH + neckH + capH + 0.065 * S;

  const L = strictLayout({
    S, bodyH, rBelly, rBase, rNeck, neckH, capH, rMedallion,
    shakerOffsetX, trayFootH, trayH, trayRecessDepth, trayBorder,
    trayInnerW, trayInnerD, trayW, trayD, shakerBaseY, handleTopY
  });

  const matWood = makeMat('mat_caddy_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood'
  });
  const matRubber = makeMat('mat_caddy_foot', 'secondary_trim', {
    color: '#343A42', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matCap = makeMat('mat_shaker_cap', 'metal_hardware', {
    color: pal.cap, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matTrim = makeMat('mat_shaker_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_shaker_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.40, side: THREE.FrontSide, depthWrite: false
  });
  const matSalt = makeMat('mat_salt_fill', 'stone_mineral', {
    color: pal.salt, roughness: 0.86, metalness: 0.0
  });
  const matPepper = makeMat('mat_pepper_fill', 'organic_skin', {
    color: pal.pepper, roughness: 0.82, metalness: 0.0
  });
  const matHole = makeMat('mat_cap_hole', 'secondary_trim', {
    color: '#232830', roughness: 0.78, metalness: 0.10
  });
  const matGlow = makeMat('mat_shaker_accent', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_diner;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_caddy_wood) matByName.mat_caddy_wood.color.set(p.wood);
    if (matByName.mat_shaker_cap) matByName.mat_shaker_cap.color.set(p.cap);
    if (matByName.mat_shaker_trim) matByName.mat_shaker_trim.color.set(p.trim);
    if (matByName.mat_shaker_glass) matByName.mat_shaker_glass.color.set(p.glass);
    if (matByName.mat_salt_fill) matByName.mat_salt_fill.color.set(p.salt);
    if (matByName.mat_pepper_fill) matByName.mat_pepper_fill.color.set(p.pepper);
    if (matByName.mat_shaker_accent) {
      matByName.mat_shaker_accent.color.set(gHex);
      setDayEmissive(matByName.mat_shaker_accent, gHex, 0.08);
      setNightEmissive(matByName.mat_shaker_accent, gHex, 1.25);
    }
  });

  const makeLetterDecal = (name, letter, bgHex) => makeCanvasDecal(name, (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = bgHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = w * 0.06;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = `bold ${Math.round(h * 0.54)}px sans-serif`;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(letter, cx, cy + h * 0.03, w * 0.62);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.36, metalness: 0.12 });

  const matDecalS = makeLetterDecal('mat_badge_salt', 'S', pal.badgeS);
  const matDecalP = makeLetterDecal('mat_badge_pepper', 'P', pal.badgeP);

  const evalBodyR = (yLocal) => {
    const u = Math.max(0, Math.min(1, yLocal / L.bodyH));
    if (u < 0.12) return L.rBase + (L.rBelly - L.rBase) * (u / 0.12);
    if (u < 0.72) return L.rBelly * (1.0 - 0.12 * ((u - 0.12) / 0.60));
    const t = (u - 0.72) / 0.28;
    return L.rBelly * 0.88 + (L.rNeck - L.rBelly * 0.88) * (t * t * (3 - 2 * t));
  };

  const glassGeo = makeLatheProfile([
    [0, 0],
    [L.rBase, 0],
    [L.rBase * 1.04, L.bodyH * 0.05],
    [L.rBelly, L.bodyH * 0.16],
    [L.rBelly * 0.96, L.bodyH * 0.46],
    [L.rBelly * 0.88, L.bodyH * 0.72],
    [L.rNeck * 1.10, L.bodyH * 0.90],
    [L.rNeck, L.bodyH],
    [L.rNeck, L.bodyH + L.neckH],
    [0, L.bodyH + L.neckH]
  ], 18);

  const fillTopY = 0.015 * S + (L.bodyH * 0.84 - 0.015 * S) * fillRatio;
  const fillGeo = makeLatheProfile([
    [0, 0.014 * S],
    [L.rBase * 0.82, 0.014 * S],
    [evalBodyR(fillTopY * 0.45) * 0.85, fillTopY * 0.45],
    [evalBodyR(fillTopY) * 0.84, fillTopY],
    [evalBodyR(fillTopY) * 0.36, fillTopY + 0.008 * S],
    [0, fillTopY + 0.010 * S]
  ], 16);

  const baseRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBase * 1.05, 0],
    [L.rBase * 1.07, 0.014 * S],
    [L.rBase * 0.96, 0.018 * S],
    [0, 0.008 * S]
  ], 16));

  const waistY = L.bodyH * 0.46;
  const rWaist = evalBodyR(waistY);
  const waistBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [rWaist * 0.99, waistY - 0.012 * S],
    [rWaist + 0.006 * S, waistY - 0.010 * S],
    [rWaist + 0.006 * S, waistY + 0.010 * S],
    [rWaist * 0.99, waistY + 0.012 * S]
  ], 18));

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rNeck * 0.95, L.bodyH - 0.004 * S],
    [L.rNeck * 1.24, L.bodyH],
    [L.rNeck * 1.24, L.bodyH + L.neckH * 0.78],
    [L.rNeck * 1.14, L.bodyH + L.neckH],
    [L.rNeck * 0.95, L.bodyH + L.neckH]
  ], 16));

  const capBaseY = L.bodyH + L.neckH * 0.72;
  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, capBaseY],
    [L.rNeck * 1.28, capBaseY],
    [L.rNeck * 1.28, capBaseY + L.capH * 0.36],
    [L.rNeck * 1.16, capBaseY + L.capH * 0.64],
    [L.rNeck * 0.86, capBaseY + L.capH * 0.86],
    [L.rNeck * 0.44, capBaseY + L.capH * 0.97],
    [0, capBaseY + L.capH]
  ], 18));

  const medallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.006 * S],
    [L.rMedallion, -0.006 * S],
    [L.rMedallion * 1.04, 0.002 * S],
    [L.rMedallion * 0.92, 0.006 * S],
    [0, 0.006 * S]
  ], 16));
  medallionGeo.rotateX(Math.PI * 0.5);

  const granuleGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.0, scaleY: 0.65, seed: 11 });
  const holeGeo = new THREE.CylinderGeometry(0.0034 * S, 0.0034 * S, 0.005 * S, 8);
  const rearStudGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

  const evalCapDomeY = (rDist) => {
    const rMax = L.rNeck * 1.16;
    const t = Math.min(1, rDist / rMax);
    return capBaseY + L.capH * (1.0 - 0.36 * t * t);
  };

  const SHAKERS = [
    { key: 'salt', x: -L.shakerOffsetX, yaw: 0.05, matFill: matSalt, matDecal: matDecalS, holes: [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]] },
    { key: 'pepper', x: L.shakerOffsetX, yaw: -0.06, matFill: matPepper, matDecal: matDecalP, holes: [[0, 0], [1, 0], [-1, 0], [0.5, 0.866], [-0.5, 0.866], [0.5, -0.866], [-0.5, -0.866]] }
  ];

  for (const cfg of SHAKERS) {
    const grp = new THREE.Group();
    grp.name = `${cfg.key}_shaker_group`;
    grp.position.set(cfg.x, L.shakerBaseY, 0);
    grp.rotation.y = cfg.yaw;
    animGroup.add(grp);

    grp.add(markNamedPart(makeMesh(`${cfg.key}_glass_body`, glassGeo, matGlass, false)));
    grp.add(markNamedPart(makeMesh(`${cfg.key}_spice_fill`, fillGeo, cfg.matFill, false)));
    grp.add(makeMesh(`${cfg.key}_base_ring`, baseRingGeo, matTrim));
    grp.add(makeMesh(`${cfg.key}_waist_band`, waistBandGeo, matTrim));
    grp.add(makeMesh(`${cfg.key}_neck_collar`, collarGeo, matTrim));
    grp.add(markNamedPart(makeMesh(`${cfg.key}_metal_cap`, capGeo, matCap)));

    const medallion = makeMesh(`${cfg.key}_front_medallion`, medallionGeo, matTrim);
    medallion.position.set(0, waistY, rWaist + 0.007 * S);
    grp.add(medallion);
    mountSurfaceDecal(`${cfg.key}_label_decal`, medallion, cfg.matDecal, [L.rMedallion * 1.68, L.rMedallion * 1.68], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0025 * S,
      parent: grp
    });

    const rearStud = makeMesh(`${cfg.key}_rear_stud`, rearStudGeo, matGlow, false);
    rearStud.position.set(0, waistY, -(rWaist + 0.005 * S));
    grp.add(rearStud);

    for (const [gi, gx, gz, gs] of [[1, -0.016, 0.012, 1.0], [2, 0.018, -0.010, 0.88], [3, 0.002, 0.018, 0.78]]) {
      const gran = makeMesh(`${cfg.key}_granule_${gi}`, granuleGeo, cfg.matFill, false);
      gran.position.set(gx * S, fillTopY + 0.006 * S, gz * S);
      gran.scale.setScalar(gs);
      grp.add(gran);
    }

    const rHoleRing = L.rNeck * 0.54;
    for (let hi = 0; hi < cfg.holes.length; hi++) {
      const [hx, hz] = cfg.holes[hi];
      const px = hx * rHoleRing;
      const pz = hz * rHoleRing;
      const rDist = Math.hypot(px, pz);
      const hole = makeMesh(`${cfg.key}_cap_hole_${hi + 1}`, holeGeo, matHole, false);
      hole.position.set(px, evalCapDomeY(rDist) - 0.001 * S, pz);
      grp.add(hole);
    }
  }

  glassGeo.dispose(); fillGeo.dispose(); baseRingGeo.dispose();
  waistBandGeo.dispose(); collarGeo.dispose(); capGeo.dispose();
  medallionGeo.dispose(); granuleGeo.dispose(); holeGeo.dispose(); rearStudGeo.dispose();

  if (hasCaddyTray) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayBorder, L.trayRecessDepth, 0.009 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('caddy_wood_tray', trayGeo, matWood));
    trayMesh.position.set(0, L.trayFootH + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const footGeo = makeLatheProfile([
      [0, 0], [0.016 * S, 0], [0.019 * S, L.trayFootH], [0, L.trayFootH]
    ], 10);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`caddy_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(sx * (L.trayW * 0.5 - 0.030 * S), 0, sz * (L.trayD * 0.5 - 0.028 * S));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.012 * S, L.trayD - 0.024 * S, 0.003 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const rail = makeMesh(`caddy_side_trim_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matTrim);
      rail.position.set(sx * (L.trayW * 0.5 + 0.002 * S), L.trayFootH + L.trayH * 0.52, 0);
      animGroup.add(rail);
    }
    sideRailGeo.dispose();

    const postZ = L.trayInnerD * 0.5 + L.trayBorder * 0.35;
    const handlePts = [
      [0, L.trayFootH + L.trayH * 0.65, -postZ],
      [0, L.handleTopY - 0.055 * S, -postZ * 0.92],
      [0, L.handleTopY, -postZ * 0.38],
      [0, L.handleTopY, postZ * 0.38],
      [0, L.handleTopY - 0.055 * S, postZ * 0.92],
      [0, L.trayFootH + L.trayH * 0.65, postZ]
    ];
    const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(handlePts, 0.0095 * S, 20, 10, { profile: 'round' }));
    animGroup.add(markNamedPart(makeMesh('caddy_carry_handle', handleGeo, matTrim)));
    handleGeo.dispose();

    const gripGeo = makeRoundedBox(0.028 * S, 0.026 * S, postZ * 0.72, 0.010 * S, 2, 2.3);
    const grip = markNamedPart(makeMesh('caddy_handle_grip', gripGeo, matWood));
    grip.position.set(0, L.handleTopY, 0);
    animGroup.add(grip);
    gripGeo.dispose();

    const mountCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.017 * S, 0], [0.015 * S, 0.016 * S], [0, 0.016 * S]
    ], 12));
    for (const sz of [-1, 1]) {
      const col = makeMesh(`caddy_handle_mount_${sz > 0 ? 'f' : 'b'}`, mountCollarGeo, matCap);
      col.position.set(0, L.trayFootH + L.trayH - 0.004 * S, sz * postZ);
      animGroup.add(col);
    }
    mountCollarGeo.dispose();

    const finialGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
    const finial = makeMesh('caddy_handle_finial', finialGeo, matGlow, false);
    finial.position.set(0, L.handleTopY + 0.016 * S, 0);
    animGroup.add(finial);
    finialGeo.dispose();

    const matPlateDecal = makeCanvasDecal('mat_caddy_plate_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3A281A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SALT & PEPPER', w * 0.5, h * 0.52, w - 28);
    }, { width: 256, height: 64, roughness: 0.34, metalness: 0.22 });

    mountSurfaceDecal('caddy_front_plate', trayMesh, matPlateDecal, [0.125 * S, 0.028 * S], {
      face: '+z',
      surfaceOffset: 0.0035 * S,
      parent: animGroup
    });
  }

  addSocket('pickup_center', animGroup, [0, L.shakerBaseY + L.bodyH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_shaker_pair_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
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