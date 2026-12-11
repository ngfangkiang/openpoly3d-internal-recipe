// Asset: cafe_cup_stack | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Culinary Vinyl Chibi Stack
// Features: Hollow nested cups, corrugated sleeves, barista logo decal, optional counter tray & sip-lid stack

export const meta = {
  id: 'cafe_cup_stack',
  name: 'Cafe Cup Stack',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'placeable_counter', 'customizable_colorway'],
  sceneTags: ['cafe', 'coffee', 'cup', 'stack', 'food', 'drink', 'barista', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup anchor for carrying or counter placement',
    top_stack: 'Top rim center of the uppermost cafe cup for stacking a lid or small prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'espresso_kraft',
      options: ['espresso_kraft', 'matcha_ceramic', 'berry_bistro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cupCount: {
      type: 'number',
      group: 'proportion',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasBaristaTray: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Espresso Kraft Stack',
      values: { colorway: 'espresso_kraft', accentColor: '', cupCount: 4, hasBaristaTray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Matcha Pair',
      values: { colorway: 'matcha_ceramic', accentColor: '', cupCount: 2, hasBaristaTray: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Bistro Tower',
      values: { colorway: 'berry_bistro', accentColor: '', cupCount: 6, hasBaristaTray: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Late-Night Espresso Bar',
      values: { colorway: 'espresso_kraft', accentColor: '#FF9E2C', cupCount: 5, hasBaristaTray: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Matcha Counter Stack',
      values: { colorway: 'matcha_ceramic', accentColor: '#3FB950', cupCount: 4, hasBaristaTray: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cafe_espresso_cup',
    'artisan_croissant_plate',
    'iced_latte_tumbler',
    'wooden_cafe_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['espresso_kraft', 'matcha_ceramic', 'berry_bistro'], 'espresso_kraft');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cupCount = clampInt(options.cupCount, 2, 6, 4);
  const hasBaristaTray = options.hasBaristaTray !== undefined ? Boolean(options.hasBaristaTray) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({ colorway, accentColor, cupCount, hasBaristaTray, nightMode, scale: S });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    espresso_kraft: {
      cup: '#FFF6E5',
      rim: '#F2E5CF',
      sleeve: '#B07D4F',
      band: '#5A3A22',
      tray: '#8B5A32',
      lid: '#3A414A',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    },
    matcha_ceramic: {
      cup: '#EAF3E2',
      rim: '#FFF8EC',
      sleeve: '#4D8B55',
      band: '#2E5936',
      tray: '#9C6B3F',
      lid: '#FFF6E5',
      brass: '#D9AE5F',
      glow: '#7CE88B'
    },
    berry_bistro: {
      cup: '#FFF2F4',
      rim: '#FCE4E8',
      sleeve: '#C93B4B',
      band: '#6E2230',
      tray: '#6E4726',
      lid: '#333842',
      brass: '#E2B659',
      glow: '#FF6B8B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.espresso_kraft;
  const glowHex = resolveHex(accentColor, pal.glow);

  const footH = 0.010 * S;
  const trayW = 0.39 * S;
  const trayH = 0.032 * S;
  const trayD = 0.29 * S;
  const trayRecess = 0.016 * S;
  const coasterH = 0.016 * S;
  const rCoaster = 0.092 * S;
  const stackBaseY = hasBaristaTray ? (footH + trayH - trayRecess) : (footH + coasterH);
  const stackX = hasBaristaTray ? -0.070 * S : 0;
  const stackZ = 0;

  const rCupBot = 0.064 * S;
  const rCupTop = 0.088 * S;
  const rCupRim = 0.094 * S;
  const cupH = 0.165 * S;
  const cupWall = 0.008 * S;
  const stackStepY = 0.056 * S;
  const topCupRimY = stackBaseY + (cupCount - 1) * stackStepY + cupH;

  const lidStackX = 0.102 * S;
  const lidStackZ = -0.052 * S;
  const rLid = 0.062 * S;
  const holderX = 0.114 * S;
  const holderZ = 0.068 * S;
  const rHolder = 0.036 * S;

  const L = strictLayout({
    S, cupCount, hasBaristaTray,
    footH, trayW, trayH, trayD, trayRecess, coasterH, rCoaster,
    stackBaseY, stackX, stackZ,
    rCupBot, rCupTop, rCupRim, cupH, cupWall, stackStepY, topCupRimY,
    lidStackX, lidStackZ, rLid, holderX, holderZ, rHolder
  });

  const matCup = makeMat('mat_cup_body', 'primary_surface', {
    color: pal.cup, roughness: 0.42, metalness: 0.04, aoMode: 'warm', aoBottom: 0.78, aoTop: 1.04
  });
  const matRim = makeMat('mat_cup_rim', 'secondary_trim', {
    color: pal.rim, roughness: 0.34, metalness: 0.04, aoMode: 'warm'
  });
  const matSleeve = makeMat('mat_cup_sleeve', 'cloth_accent', {
    color: pal.sleeve, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matBand = makeMat('mat_cup_band', 'secondary_trim', {
    color: pal.band, roughness: 0.72, metalness: 0.04
  });
  const matWood = makeMat('mat_tray_wood', 'wood_natural', {
    color: pal.tray, roughness: 0.74, metalness: 0.02, aoMode: 'warm'
  });
  const matStirWood = makeMat('mat_stirrer_wood', 'wood_natural', {
    color: '#D8B184', roughness: 0.78, metalness: 0.0
  });
  const matLid = makeMat('mat_cup_lid', 'secondary_trim', {
    color: pal.lid, roughness: 0.28, metalness: 0.06
  });
  const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_rubber_foot', 'secondary_trim', {
    color: '#2E333B', roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_cafe_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.espresso_kraft;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cup_body) matByName.mat_cup_body.color.set(p.cup);
    if (matByName.mat_cup_rim) matByName.mat_cup_rim.color.set(p.rim);
    if (matByName.mat_cup_sleeve) matByName.mat_cup_sleeve.color.set(p.sleeve);
    if (matByName.mat_cup_band) matByName.mat_cup_band.color.set(p.band);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.tray);
    if (matByName.mat_cup_lid) matByName.mat_cup_lid.color.set(p.lid);
    if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
    if (matByName.mat_cafe_glow) {
      matByName.mat_cafe_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cafe_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_cafe_glow, gHex, 1.30);
    }
  });

  const evalCupOuterR = (y) => {
    const u = Math.max(0, Math.min(1, y / L.cupH));
    return L.rCupBot + (L.rCupTop - L.rCupBot) * u;
  };

  if (hasBaristaTray) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.020 * S, L.trayRecess, 0.008 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('cafe_barista_tray', trayGeo, matWood));
    trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const footGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0], [0.021 * S, L.footH], [0, L.footH]
    ], 10);
    for (const [fxIdx, sx] of [-1, 1].entries()) {
      for (const [fzIdx, sz] of [-1, 1].entries()) {
        const foot = makeMesh(`tray_foot_${fxIdx}_${fzIdx}`, footGeo, matRubber);
        foot.position.set(sx * (L.trayW * 0.5 - 0.036 * S), 0, sz * (L.trayD * 0.5 - 0.036 * S));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const mountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.016 * S, 0.020 * S, 0.003 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const handlePts = [
        [sx * (L.trayW * 0.5 - 0.006 * S), L.footH + L.trayH * 0.55, -0.055 * S],
        [sx * (L.trayW * 0.5 + 0.022 * S), L.footH + L.trayH * 0.62, -0.042 * S],
        [sx * (L.trayW * 0.5 + 0.026 * S), L.footH + L.trayH * 0.64, 0],
        [sx * (L.trayW * 0.5 + 0.022 * S), L.footH + L.trayH * 0.62, 0.042 * S],
        [sx * (L.trayW * 0.5 - 0.006 * S), L.footH + L.trayH * 0.55, 0.055 * S]
      ];
      const handleGeo = makeTaperedTube(handlePts, 0.0065 * S, 12, 8, { profile: 'round' });
      animGroup.add(markNamedPart(makeMesh(`tray_handle_${sideTag}`, handleGeo, matBrass)));
      handleGeo.dispose();

      for (const sz of [-1, 1]) {
        const mnt = makeMesh(`tray_handle_mount_${sideTag}_${sz > 0 ? 'f' : 'b'}`, mountGeo, matBrass);
        mnt.position.set(sx * (L.trayW * 0.5 + 0.002 * S), L.footH + L.trayH * 0.55, sz * 0.055 * S);
        animGroup.add(mnt);
      }
    }
    mountGeo.dispose();

    const coasterRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rCupBot * 1.06, 0], [L.rCupBot * 1.24, 0],
      [L.rCupBot * 1.24, 0.006 * S], [L.rCupBot * 1.06, 0.006 * S]
    ], 20));
    const coasterRing = markNamedPart(makeMesh('tray_cup_glow_ring', coasterRingGeo, matGlow, false));
    coasterRing.position.set(L.stackX, L.stackBaseY - 0.001 * S, L.stackZ);
    animGroup.add(coasterRing);
    coasterRingGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.016 * S, 0.008 * S, 0.002 * S, 1, 2.5));
    const frontPlaque = makeMesh('tray_front_plaque', plaqueGeo, matBrass);
    frontPlaque.position.set(0, L.footH + L.trayH * 0.52, L.trayD * 0.5 + 0.002 * S);
    animGroup.add(frontPlaque);

    const backPlaque = makeMesh('tray_back_plaque', plaqueGeo, matBrass);
    backPlaque.position.set(0, L.footH + L.trayH * 0.52, -L.trayD * 0.5 - 0.002 * S);
    animGroup.add(backPlaque);
    plaqueGeo.dispose();

    const lidGeo = makeLatheProfile([
      [0, 0.018 * S], [L.rLid * 0.78, 0.018 * S], [L.rLid * 0.88, 0.009 * S],
      [L.rLid, 0.008 * S], [L.rLid, 0], [L.rLid * 0.90, 0],
      [L.rLid * 0.88, 0.005 * S], [L.rLid * 0.74, 0.013 * S], [0, 0.013 * S]
    ], 18);
    const spoutGeo = makeRoundedBox(0.018 * S, 0.009 * S, 0.014 * S, 0.003 * S, 1, 2.4);
    for (let li = 0; li < 3; li++) {
      const ly = L.stackBaseY + li * 0.014 * S;
      const lYaw = (li - 1) * 0.42 + (rand() - 0.5) * 0.15;
      const lidMesh = makeMesh(`cafe_sip_lid_${li + 1}`, lidGeo, matLid);
      lidMesh.position.set(L.lidStackX, ly, L.lidStackZ);
      lidMesh.rotation.y = lYaw;
      animGroup.add(lidMesh);

      const spout = makeMesh(`cafe_lid_spout_${li + 1}`, spoutGeo, matLid);
      spout.position.set(
        L.lidStackX + Math.sin(lYaw) * L.rLid * 0.62,
        ly + 0.020 * S,
        L.lidStackZ + Math.cos(lYaw) * L.rLid * 0.62
      );
      spout.rotation.y = lYaw;
      animGroup.add(spout);
    }
    lidGeo.dispose();
    spoutGeo.dispose();

    const caddyH = 0.088 * S;
    const caddyGeo = makeLatheProfile([
      [0, 0], [L.rHolder * 0.90, 0], [L.rHolder, caddyH],
      [L.rHolder * 0.80, caddyH], [L.rHolder * 0.74, 0.010 * S], [0, 0.010 * S]
    ], 16);
    const caddyMesh = markNamedPart(makeMesh('cafe_stirrer_caddy', caddyGeo, matBand));
    caddyMesh.position.set(L.holderX, L.stackBaseY, L.holderZ);
    animGroup.add(caddyMesh);
    caddyGeo.dispose();

    const caddyRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rHolder * 0.96, caddyH - 0.014 * S], [L.rHolder * 1.06, caddyH - 0.012 * S],
      [L.rHolder * 1.06, caddyH - 0.002 * S], [L.rHolder * 0.96, caddyH]
    ], 16));
    const caddyRing = makeMesh('cafe_caddy_brass_ring', caddyRingGeo, matBrass);
    caddyRing.position.set(L.holderX, L.stackBaseY, L.holderZ);
    animGroup.add(caddyRing);
    caddyRingGeo.dispose();

    const stickGeo = makeRoundedBox(0.007 * S, 0.138 * S, 0.0028 * S, 0.001 * S, 1, 2.2);
    const stickConfigs = [
      [-0.008, -0.006, 0.09, -0.08, 0.3],
      [0.007, -0.005, -0.08, -0.10, -0.5],
      [-0.006, 0.008, 0.06, 0.11, 0.9],
      [0.008, 0.006, -0.10, 0.07, -1.1]
    ];
    for (let si = 0; si < stickConfigs.length; si++) {
      const [ox, oz, rx, rz, ry] = stickConfigs[si];
      const stick = makeMesh(`cafe_stirrer_stick_${si + 1}`, stickGeo, matStirWood);
      stick.position.set(L.holderX + ox * S, L.stackBaseY + 0.078 * S, L.holderZ + oz * S);
      stick.rotation.set(rx, ry, rz);
      animGroup.add(stick);
    }
    stickGeo.dispose();
  } else {
    const coasterGeo = makeLatheProfile([
      [0, L.footH], [L.rCoaster * 0.92, L.footH], [L.rCoaster, L.footH + L.coasterH * 0.45],
      [L.rCoaster * 0.96, L.footH + L.coasterH], [0, L.footH + L.coasterH]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('cup_base_coaster', coasterGeo, matWood)));
    coasterGeo.dispose();

    const glowRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rCoaster * 0.94, L.footH + L.coasterH * 0.35], [L.rCoaster * 1.03, L.footH + L.coasterH * 0.38],
      [L.rCoaster * 1.03, L.footH + L.coasterH * 0.72], [L.rCoaster * 0.94, L.footH + L.coasterH * 0.75]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('cup_base_glow_ring', glowRingGeo, matGlow, false)));
    glowRingGeo.dispose();

    const padGeo = makeLatheProfile([
      [0, 0], [0.015 * S, 0], [0.017 * S, L.footH + 0.002 * S], [0, L.footH + 0.002 * S]
    ], 10);
    for (let fi = 0; fi < 4; fi++) {
      const a = (fi + 0.5) * Math.PI * 0.5;
      const pad = makeMesh(`cup_coaster_foot_${fi + 1}`, padGeo, matRubber);
      pad.position.set(Math.cos(a) * L.rCoaster * 0.68, 0, Math.sin(a) * L.rCoaster * 0.68);
      animGroup.add(pad);
    }
    padGeo.dispose();

    const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.012 * S, 0.008 * S, 0.002 * S, 1, 2.5));
    const badge = makeMesh('cup_coaster_badge', badgeGeo, matBrass);
    badge.position.set(0, L.footH + L.coasterH * 0.54, L.rCoaster + 0.002 * S);
    animGroup.add(badge);
    badgeGeo.dispose();
  }

  const cupBodyGeo = makeLatheProfile([
    [0, 0], [L.rCupBot * 0.92, 0], [L.rCupBot, 0.008 * S],
    [L.rCupTop, L.cupH - 0.010 * S], [L.rCupTop + 0.003 * S, L.cupH],
    [L.rCupTop - L.cupWall, L.cupH], [L.rCupBot - L.cupWall, 0.014 * S], [0, 0.014 * S]
  ], 22);

  const cupRimGeo = makeLatheProfile([
    [L.rCupTop - L.cupWall, L.cupH - 0.008 * S], [L.rCupRim, L.cupH - 0.009 * S],
    [L.rCupRim, L.cupH + 0.007 * S], [L.rCupTop - L.cupWall * 0.5, L.cupH + 0.009 * S],
    [L.rCupTop - L.cupWall, L.cupH + 0.002 * S]
  ], 22);

  const slvBotY = L.cupH * 0.28;
  const slvTopY = L.cupH * 0.78;
  const rSlvBot = evalCupOuterR(slvBotY);
  const rSlvTop = evalCupOuterR(slvTopY);
  const sleeveGeo = makeLatheProfile([
    [rSlvBot, slvBotY], [rSlvBot + 0.0045 * S, slvBotY + 0.003 * S],
    [rSlvTop + 0.0045 * S, slvTopY - 0.003 * S], [rSlvTop, slvTopY]
  ], 22);

  const bandBotY = L.cupH * 0.79;
  const bandTopY = L.cupH * 0.85;
  const rBandBot = evalCupOuterR(bandBotY);
  const rBandTop = evalCupOuterR(bandTopY);
  const bandGeo = makeLatheProfile([
    [rBandBot, bandBotY], [rBandBot + 0.003 * S, bandBotY + 0.002 * S],
    [rBandTop + 0.003 * S, bandTopY - 0.002 * S], [rBandTop, bandTopY]
  ], 22);

  const seamGeo = makeRoundedBox(0.012 * S, (slvTopY - slvBotY) * 0.92, 0.005 * S, 0.0018 * S, 1, 2.4);
  const rSlvMid = evalCupOuterR((slvBotY + slvTopY) * 0.5) + 0.0045 * S;

  for (let i = 0; i < L.cupCount; i++) {
    const cy = L.stackBaseY + i * L.stackStepY;
    const yaw = i === 0 ? 0 : ((i % 2 === 0 ? 1 : -1) * 0.22 + (rand() - 0.5) * 0.14);

    const cupBody = makeMesh(`cafe_cup_body_${i + 1}`, cupBodyGeo, matCup);
    cupBody.position.set(L.stackX, cy, L.stackZ);
    cupBody.rotation.y = yaw;
    if (i === 0) markNamedPart(cupBody);
    animGroup.add(cupBody);

    const cupRim = makeMesh(`cafe_cup_rim_${i + 1}`, cupRimGeo, matRim);
    cupRim.position.set(L.stackX, cy, L.stackZ);
    cupRim.rotation.y = yaw;
    animGroup.add(cupRim);

    const cupSleeve = makeMesh(`cafe_cup_sleeve_${i + 1}`, sleeveGeo, matSleeve);
    cupSleeve.position.set(L.stackX, cy, L.stackZ);
    cupSleeve.rotation.y = yaw;
    if (i === 0) markNamedPart(cupSleeve);
    animGroup.add(cupSleeve);

    const cupBand = makeMesh(`cafe_cup_band_${i + 1}`, bandGeo, matBand);
    cupBand.position.set(L.stackX, cy, L.stackZ);
    cupBand.rotation.y = yaw;
    animGroup.add(cupBand);

    const seam = makeMesh(`cafe_cup_seam_${i + 1}`, seamGeo, matBand);
    seam.position.set(
      L.stackX - Math.sin(yaw) * rSlvMid,
      cy + (slvBotY + slvTopY) * 0.5,
      L.stackZ - Math.cos(yaw) * rSlvMid
    );
    seam.rotation.y = yaw;
    animGroup.add(seam);
  }
  cupBodyGeo.dispose();
  cupRimGeo.dispose();
  sleeveGeo.dispose();
  bandGeo.dispose();
  seamGeo.dispose();

  const innerRingY = L.stackBaseY + (L.cupCount - 1) * L.stackStepY + L.cupH * 0.78;
  const rInnerRing = evalCupOuterR(L.cupH * 0.78) - L.cupWall;
  const innerRingGeo = makeLatheProfile([
    [rInnerRing - 0.0025 * S, 0], [rInnerRing + 0.0005 * S, 0],
    [rInnerRing + 0.0005 * S, 0.008 * S], [rInnerRing - 0.0025 * S, 0.008 * S]
  ], 20);
  const innerRing = makeMesh('cafe_cup_top_inner_ring', innerRingGeo, matBand);
  innerRing.position.set(L.stackX, innerRingY, L.stackZ);
  animGroup.add(innerRing);
  innerRingGeo.dispose();

  const rEmblem = 0.028 * S;
  const emblemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [rEmblem, 0], [rEmblem * 0.96, 0.006 * S], [0, 0.006 * S]
  ], 18));
  const emblemBezel = markNamedPart(makeMesh('cafe_cup_emblem_bezel', emblemGeo, matBrass));
  const emblemY = L.stackBaseY + (slvBotY + slvTopY) * 0.5;
  emblemBezel.rotation.x = Math.PI * 0.5;
  emblemBezel.position.set(L.stackX, emblemY, L.stackZ + rSlvMid - 0.001 * S);
  animGroup.add(emblemBezel);
  emblemGeo.dispose();

  const matLogoDecal = makeCanvasDecal('mat_cafe_logo_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#5A3A22';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#6E4726';
    ctx2d.beginPath();
    ctx2d.ellipse(cx, cy - 12, 34, 44, -0.35, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 8, cy - 46);
    ctx2d.quadraticCurveTo(cx + 10, cy - 12, cx - 6, cy + 22);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3A2414';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAFE', cx, cy + 56, w * 0.64);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.08 });

  mountSurfaceDecal('cafe_cup_logo_decal', emblemBezel, matLogoDecal, [rEmblem * 1.72, rEmblem * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  addSocket('pickup_center', animGroup, [0, L.topCupRimY * 0.45, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [L.stackX, L.topCupRimY, L.stackZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_cafe_cup_stack',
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