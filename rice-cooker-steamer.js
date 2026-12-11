// Asset: rice_cooker_steamer | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'rice_cooker_steamer',
  name: 'Rice Cooker Steamer',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'cooking_appliance', 'customizable_colorway'],
  sceneTags: ['kitchen', 'appliance', 'rice_cooker', 'steamer', 'retro_tech', 'interactive', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside inner pot or steamer basket cavity for food props or rising steam VFX',
    top_stack: 'Top center of closed lid for stacking bowls, mittens, or small kitchen props',
    slot_1: 'Side utensil holster clip for rice paddle or measuring scoop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sakura_cream',
      options: ['sakura_cream', 'matcha_retro', 'midnight_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.175,
      min: 0.14,
      max: 0.22,
      step: 0.005
    },
    steamerMode: {
      type: 'select',
      group: 'structure',
      default: 'steamer_basket',
      options: ['rice_only', 'steamer_basket', 'double_steamer']
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      label: 'Sakura Cream Steamer',
      values: { colorway: 'sakura_cream', accentColor: '', bodyRadius: 0.175, steamerMode: 'steamer_basket', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Matcha Cooker',
      values: { colorway: 'matcha_retro', accentColor: '', bodyRadius: 0.145, steamerMode: 'rice_only', openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Double-Tier Family Steamer',
      values: { colorway: 'midnight_steel', accentColor: '', bodyRadius: 0.215, steamerMode: 'double_steamer', openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Warm-Keep Night Mode',
      values: { colorway: 'midnight_steel', accentColor: '#00E5FF', bodyRadius: 0.18, steamerMode: 'steamer_basket', openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Retro Double Steamer',
      values: { colorway: 'matcha_retro', accentColor: '#FF9E2C', bodyRadius: 0.165, steamerMode: 'double_steamer', openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'bamboo_dimsum_steamer',
    'electric_gooseneck_kettle',
    'ceramic_rice_bowl_set',
    'retro_pop_up_toaster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sakura_cream', 'matcha_retro', 'midnight_steel'], 'sakura_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyRadius = clamp(options.bodyRadius, 0.14, 0.22, 0.175);
  const steamerMode = pick(options.steamerMode, ['rice_only', 'steamer_basket', 'double_steamer'], 'steamer_basket');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyRadius, steamerMode, openAmount, nightMode, scale: scaleVal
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
    sakura_cream:   { body: '#F7EFE4', lidAccent: '#E8B8B0', trim: '#463E3A', metal: '#C8D1DA', pot: '#34383F', led: '#FF9E2C', screenGlow: '#00E5FF' },
    matcha_retro:   { body: '#9BB894', lidAccent: '#DCE6D3', trim: '#3D443B', metal: '#D4B678', pot: '#2F343A', led: '#FF9E2C', screenGlow: '#7CFF9B' },
    midnight_steel: { body: '#3B4350', lidAccent: '#586274', trim: '#252930', metal: '#C2CCD6', pot: '#262A30', led: '#00E5FF', screenGlow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.sakura_cream;
  const ledHex = resolveHex(accentColor, pal.led);
  const screenGlowHex = resolveHex(accentColor, pal.screenGlow);

  const S = scaleVal;
  const rBody = bodyRadius * S;
  const footH = 0.022 * S;
  const plinthH = 0.036 * S;
  const bodyH = 0.195 * S;
  const rInnerPot = rBody * 0.79;
  const rimY = footH + plinthH + bodyH;
  const innerFloorY = footH + plinthH + 0.032 * S;
  const hasBasket = steamerMode === 'steamer_basket' || steamerMode === 'double_steamer';
  const hasDoubleTier = steamerMode === 'double_steamer';
  const tierH = hasDoubleTier ? 0.088 * S : 0;
  const lidHingeY = rimY + tierH;
  const lidHingeZ = -(rBody * 0.96);
  const lidH = 0.068 * S;
  const rLidTop = rBody * 0.62;
  const rFootRing = rBody * 0.68;

  const L = strictLayout({
    S, rBody, footH, plinthH, bodyH, rInnerPot, rimY, innerFloorY,
    hasBasket, hasDoubleTier, tierH, lidHingeY, lidHingeZ, lidH, rLidTop, rFootRing
  });

  const radialSeg = lodSeg(28, 14);
  const smoothK = roleProfile.smoothness || 2.35;

  const matBody = makeMat('mat_cooker_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.05, clearcoat: 0.32, clearcoatRoughness: 0.28,
    aoMode: 'warm'
  });
  const matLidAccent = makeMat('mat_cooker_lid_accent', 'cloth_accent', {
    color: pal.lidAccent, roughness: 0.42, metalness: 0.04, aoMode: 'warm'
  });
  const matTrim = makeMat('mat_cooker_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.74, metalness: 0.03, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_cooker_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matPot = makeMat('mat_cooker_pot', 'stone_mineral', {
    color: pal.pot, roughness: 0.80, metalness: 0.08
  });
  const matFood = makeMat('mat_cooker_food', 'organic_skin', {
    color: '#FFF6E6', roughness: 0.86, metalness: 0.0, microKind: 'cork', aoMode: 'warm'
  });
  const matGlass = makeMat('mat_cooker_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_cooker_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_cooker_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#334658';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#5CE1E6';
    ctx2d.font = 'bold 76px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('00:24', w * 0.5, h * 0.44, w - 48);
    ctx2d.fillStyle = '#FFB84D';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('STEAM  •  COOK  •  WARM', w * 0.5, h * 0.78, w - 40);
  }, {
    width: 512, height: 256, roughness: 0.18, metalness: 0.12, transparent: false,
    dayEmissive: screenGlowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: screenGlowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matVentDecal = makeCanvasDecal('mat_cooker_vent_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C8D1DA';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#14181E';
    for (let i = -1; i <= 1; i++) {
      ctx2d.fillRect(w * 0.28, h * (0.38 + i * 0.12) - 8, w * 0.44, 14);
    }
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STEAM', w * 0.5, h * 0.80, w * 0.56);
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.35, clipCircle: true });

  const matTrayDecal = makeCanvasDecal('mat_cooker_tray_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#B8C2CC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#232830';
    const cx = w * 0.5;
    const cy = h * 0.5;
    for (const [ringR, count] of [[0.14, 6], [0.27, 12], [0.39, 18]]) {
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2;
        ctx2d.beginPath();
        ctx2d.arc(cx + Math.cos(ang) * w * ringR, cy + Math.sin(ang) * h * ringR, 6.5, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }
  }, { width: 256, height: 256, roughness: 0.28, metalness: 0.52, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sakura_cream;
    const lHex = rHex(applied.accentColor, p.led);
    const sHex = rHex(applied.accentColor, p.screenGlow);
    if (matByName.mat_cooker_body) matByName.mat_cooker_body.color.set(p.body);
    if (matByName.mat_cooker_lid_accent) matByName.mat_cooker_lid_accent.color.set(p.lidAccent);
    if (matByName.mat_cooker_trim) matByName.mat_cooker_trim.color.set(p.trim);
    if (matByName.mat_cooker_metal) matByName.mat_cooker_metal.color.set(p.metal);
    if (matByName.mat_cooker_pot) matByName.mat_cooker_pot.color.set(p.pot);
    if (matByName.mat_cooker_led) {
      matByName.mat_cooker_led.color.set(lHex);
      setDayEmissive(matByName.mat_cooker_led, lHex, 0.24);
      setNightEmissive(matByName.mat_cooker_led, lHex, 1.45);
    }
    if (matByName.mat_cooker_screen_decal) {
      setDayEmissive(matByName.mat_cooker_screen_decal, sHex, 0.22);
      setNightEmissive(matByName.mat_cooker_screen_decal, sHex, 1.15);
    }
  });

  // 1. Rubberized Feet & Lower Plinth
  const footGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.024 * S, L.footH * 0.35],
    [0.020 * S, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 12);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const foot = makeMesh(`cooker_foot_${i + 1}`, footGeo, matTrim);
    foot.position.set(Math.cos(ang) * L.rFootRing, 0, Math.sin(ang) * L.rFootRing);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const plinthGeo = makeLatheProfile([
    [0, L.footH],
    [L.rBody * 0.88, L.footH],
    [L.rBody * 0.94, L.footH + L.plinthH * 0.32],
    [L.rBody * 0.97, L.footH + L.plinthH + 0.010 * S],
    [0, L.footH + L.plinthH + 0.010 * S]
  ], radialSeg);
  const plinthMesh = markNamedPart(makeMesh('cooker_plinth', plinthGeo, matTrim));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Main Double-Walled Hollow Drum Housing
  const yBodyBot = L.footH + L.plinthH;
  const rCavity = L.rInnerPot + 0.008 * S;
  const bodyGeo = makeLatheProfile([
    [0, yBodyBot],
    [L.rBody * 0.96, yBodyBot],
    [L.rBody * 1.02, yBodyBot + L.bodyH * 0.35],
    [L.rBody * 1.025, yBodyBot + L.bodyH * 0.65],
    [L.rBody * 0.99, L.rimY - 0.014 * S],
    [L.rBody * 0.95, L.rimY],
    [rCavity, L.rimY],
    [rCavity, L.innerFloorY],
    [0, L.innerFloorY]
  ], radialSeg);
  const bodyMesh = markNamedPart(makeMesh('cooker_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Metallic Upper Rim Collar
  const rimCollarGeo = makeLatheProfile([
    [rCavity - 0.003 * S, L.rimY - 0.006 * S],
    [L.rBody * 1.005, L.rimY - 0.006 * S],
    [L.rBody * 1.012, L.rimY + 0.002 * S],
    [L.rBody * 0.96, L.rimY + 0.008 * S],
    [rCavity - 0.003 * S, L.rimY + 0.006 * S],
    [rCavity - 0.003 * S, L.rimY - 0.006 * S]
  ], radialSeg);
  const rimCollarMesh = markNamedPart(makeMesh('cooker_rim_collar', rimCollarGeo, matMetal));
  animGroup.add(rimCollarMesh);
  rimCollarGeo.dispose();

  // 3. Removable Non-Stick Inner Pot (Hollow Double-Walled)
  const potWall = 0.009 * S;
  const potBotY = L.innerFloorY + 0.005 * S;
  const potTopY = L.rimY - 0.002 * S;
  const potGeo = makeLatheProfile([
    [0, potBotY],
    [L.rInnerPot * 0.88, potBotY],
    [L.rInnerPot, potBotY + 0.024 * S],
    [L.rInnerPot, potTopY - 0.010 * S],
    [L.rInnerPot + 0.010 * S, potTopY + 0.004 * S],
    [L.rInnerPot - potWall, potTopY + 0.004 * S],
    [L.rInnerPot - potWall, potBotY + 0.022 * S],
    [L.rInnerPot * 0.82, potBotY + potWall],
    [0, potBotY + potWall]
  ], radialSeg);
  const potMesh = markNamedPart(makeMesh('cooker_inner_pot', potGeo, matPot));
  animGroup.add(potMesh);
  potGeo.dispose();

  // 4. Interior Contents & Optional Steamer Tier
  if (!L.hasBasket) {
    const riceGeo = makeSmoothBlob(L.rInnerPot * 0.84, {
      wSeg: 14, hSeg: 10, amp: 0.05, freq: 4.5, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 11
    });
    const riceMesh = markNamedPart(makeMesh('cooked_rice_mound', riceGeo, matFood));
    riceMesh.position.set(0, potBotY + 0.068 * S, 0);
    animGroup.add(riceMesh);
    riceGeo.dispose();
  } else {
    if (L.hasDoubleTier) {
      const tierGlassGeo = makeLatheProfile([
        [L.rBody * 0.90, L.rimY - 0.004 * S],
        [L.rBody * 0.97, L.rimY - 0.004 * S],
        [L.rBody * 0.96, L.lidHingeY + 0.004 * S],
        [L.rBody * 0.90, L.lidHingeY + 0.004 * S],
        [L.rBody * 0.90, L.rimY - 0.004 * S]
      ], radialSeg);
      const tierGlass = markNamedPart(makeMesh('steamer_tier_glass', tierGlassGeo, matGlass, false));
      animGroup.add(tierGlass);
      tierGlassGeo.dispose();

      const tierRimGeo = makeLatheProfile([
        [L.rBody * 0.89, L.lidHingeY - 0.010 * S],
        [L.rBody * 0.995, L.lidHingeY - 0.010 * S],
        [L.rBody * 0.995, L.lidHingeY + 0.006 * S],
        [L.rBody * 0.89, L.lidHingeY + 0.006 * S],
        [L.rBody * 0.89, L.lidHingeY - 0.010 * S]
      ], radialSeg);
      const tierRim = makeMesh('steamer_tier_rim', tierRimGeo, matMetal);
      animGroup.add(tierRim);
      tierRimGeo.dispose();

      for (const sx of [-1, 1]) {
        const tierHandleGeo = makeTaperedTube([
          [sx * (L.rBody * 0.92), L.rimY + L.tierH * 0.52, -0.032 * S],
          [sx * (L.rBody * 1.10), L.rimY + L.tierH * 0.52, -0.020 * S],
          [sx * (L.rBody * 1.10), L.rimY + L.tierH * 0.52, 0.020 * S],
          [sx * (L.rBody * 0.92), L.rimY + L.tierH * 0.52, 0.032 * S]
        ], 0.010 * S, 12, 8);
        animGroup.add(makeMesh(`steamer_tier_handle_${sx > 0 ? 'l' : 'r'}`, tierHandleGeo, matTrim));
        tierHandleGeo.dispose();
      }
    }

    const trayTopY = L.hasDoubleTier ? L.lidHingeY - 0.006 * S : L.rimY + 0.004 * S;
    const trayBotY = trayTopY - 0.048 * S;
    const rTray = L.rInnerPot * 0.96;
    const trayGeo = makeLatheProfile([
      [0, trayBotY],
      [rTray * 0.90, trayBotY],
      [rTray, trayTopY - 0.006 * S],
      [rTray + 0.014 * S, trayTopY + 0.002 * S],
      [rTray - 0.007 * S, trayTopY + 0.002 * S],
      [rTray * 0.88 - 0.006 * S, trayBotY + 0.008 * S],
      [0, trayBotY + 0.008 * S]
    ], radialSeg);
    const trayMesh = markNamedPart(makeMesh('steamer_basket', trayGeo, matMetal));
    animGroup.add(trayMesh);
    trayGeo.dispose();

    mountSurfaceDecal('steamer_tray_vents', trayMesh, matTrayDecal, [rTray * 1.56, rTray * 1.56], {
      face: '+y', shape: 'circle', insideRecess: true, recessDepth: 0.040 * S,
      surfaceOffset: 0.0025 * S, parent: animGroup
    });

    const rBun = Math.min(0.035 * S, rTray * 0.31);
    const rBunRing = rTray * 0.44;
    const bunGeo = makeSmoothBlob(rBun, {
      wSeg: 12, hSeg: 8, amp: 0.06, freq: 3.5, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.05, seed: 23
    });
    const pleatGeo = new THREE.SphereGeometry(rBun * 0.24, 8, 6);
    for (let i = 0; i < 3; i++) {
      const ang = (i / 3) * Math.PI * 2 + Math.PI * 0.16;
      const bx = Math.cos(ang) * rBunRing;
      const bz = Math.sin(ang) * rBunRing;
      const bunY = trayBotY + 0.008 * S + rBun * 0.62;
      const bun = makeMesh(`steamed_bun_${i + 1}`, bunGeo, matFood);
      bun.position.set(bx, bunY, bz);
      animGroup.add(bun);

      const pleat = makeMesh(`steamed_bun_pleat_${i + 1}`, pleatGeo, matFood);
      pleat.position.set(bx, bunY + rBun * 0.68, bz);
      animGroup.add(pleat);
    }
    bunGeo.dispose();
    pleatGeo.dispose();
  }

  // 5. Front Control Console, Digital Display, Tactile Buttons & Latch
  const consoleW = L.rBody * 1.10;
  const consoleH = L.bodyH * 0.56;
  const consoleD = 0.044 * S;
  const consoleY = yBodyBot + L.bodyH * 0.44;
  const consoleZ = L.rBody * 0.94;
  const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(consoleW, consoleH, consoleD, 0.012 * S, {
    segments: 2, smoothness: smoothK, taper: 0.92
  }));
  const consoleMesh = markNamedPart(makeMesh('control_console', consoleGeo, matTrim));
  consoleMesh.position.set(0, consoleY, consoleZ);
  consoleMesh.rotation.x = -0.14;
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const screenFrameGeo = makeRecessedPanel(consoleW * 0.72, consoleH * 0.42, 0.016 * S, 0.007 * S, 0.007 * S, 0.004 * S, { face: '+z' });
  const screenFrame = makeMesh('control_screen_frame', screenFrameGeo, matMetal);
  screenFrame.position.set(0, consoleY + consoleH * 0.18, consoleZ + consoleD * 0.46);
  screenFrame.rotation.x = -0.14;
  animGroup.add(screenFrame);
  screenFrameGeo.dispose();

  mountSurfaceDecal('control_screen_display', screenFrame, matScreenDecal, [consoleW * 0.62, consoleH * 0.30], {
    face: '+z', insideRecess: true, recessDepth: 0.006 * S, surfaceOffset: 0.002 * S, parent: animGroup
  });

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.016 * S, 0.014 * S, 0.005 * S, 1, 2.5));
  const ledGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const bx = (i - 1.5) * (consoleW * 0.20);
    const btn = makeMesh(`control_btn_${i + 1}`, btnGeo, i === 0 ? matLidAccent : matMetal);
    btn.position.set(bx, consoleY - consoleH * 0.24, consoleZ + consoleD * 0.52);
    btn.rotation.x = -0.14;
    animGroup.add(btn);

    if (i === 0 || i === 1) {
      const led = makeMesh(`status_led_${i + 1}`, ledGeo, matLed, false);
      led.position.set(bx, consoleY - consoleH * 0.08, consoleZ + consoleD * 0.51);
      animGroup.add(led);
    }
  }
  btnGeo.dispose();
  ledGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.028 * S, 0.007 * S, 1, 2.6));
  const latchBtn = markNamedPart(makeMesh('lid_release_latch', latchGeo, matMetal));
  latchBtn.position.set(0, L.lidHingeY - 0.020 * S, L.rBody * 0.98);
  animGroup.add(latchBtn);
  latchGeo.dispose();

  // 6. Side Handles, Asymmetric Rice Paddle Holster & Rear Hardware (360° Polish)
  for (const sx of [-1, 1]) {
    const sideHandleGeo = makeTaperedTube([
      [sx * (L.rBody * 0.94), yBodyBot + L.bodyH * 0.68, -0.042 * S],
      [sx * (L.rBody * 1.12), yBodyBot + L.bodyH * 0.68, -0.026 * S],
      [sx * (L.rBody * 1.12), yBodyBot + L.bodyH * 0.68, 0.026 * S],
      [sx * (L.rBody * 0.94), yBodyBot + L.bodyH * 0.68, 0.042 * S]
    ], 0.011 * S, 14, 8);
    animGroup.add(markNamedPart(makeMesh(`side_handle_${sx > 0 ? 'l' : 'r'}`, sideHandleGeo, matTrim)));
    sideHandleGeo.dispose();
  }

  if (L.hasBasket) {
    const holsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.044 * S, 0.008 * S, 1, 2.4));
    const holster = markNamedPart(makeMesh('paddle_holster', holsterGeo, matGlass, false));
    holster.position.set(L.rBody * 1.03, yBodyBot + L.bodyH * 0.36, 0.028 * S);
    animGroup.add(holster);
    holsterGeo.dispose();

    const paddleBladeGeo = makeBeveledExtrude([
      [-0.024 * S, 0], [0.024 * S, 0], [0.030 * S, 0.042 * S],
      [0.020 * S, 0.072 * S], [0, 0.080 * S], [-0.020 * S, 0.072 * S], [-0.030 * S, 0.042 * S]
    ], 0.007 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 });
    const paddleBlade = markNamedPart(makeMesh('rice_paddle_scoop', paddleBladeGeo, matFood));
    paddleBlade.position.set(L.rBody * 1.06, yBodyBot + L.bodyH * 0.44, 0.028 * S);
    paddleBlade.rotation.z = -0.12;
    animGroup.add(paddleBlade);
    paddleBladeGeo.dispose();

    const paddleStemGeo = makeTaperedTube([
      [L.rBody * 1.055, yBodyBot + L.bodyH * 0.24, 0.028 * S],
      [L.rBody * 1.060, yBodyBot + L.bodyH * 0.46, 0.028 * S]
    ], [0.008 * S, 0.006 * S], 8, 8);
    animGroup.add(makeMesh('rice_paddle_handle', paddleStemGeo, matFood));
    paddleStemGeo.dispose();
  }

  // Rear Hinge Housing, Condensation Drip Cup & Power Inlet
  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.056 * S, 0.048 * S, 0.010 * S, 1, 2.5));
  const hingeBase = markNamedPart(makeMesh('rear_hinge_housing', hingeBaseGeo, matTrim));
  hingeBase.position.set(0, L.lidHingeY - 0.020 * S, L.lidHingeZ - 0.010 * S);
  animGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  const dripCupGeo = makeRoundedBox(0.042 * S, 0.068 * S, 0.036 * S, 0.009 * S, { segments: 2, smoothness: 2.3, taper: 0.88 });
  const dripCup = markNamedPart(makeMesh('condensation_drip_cup', dripCupGeo, matGlass, false));
  dripCup.position.set(-L.rBody * 0.56, yBodyBot + L.bodyH * 0.56, -L.rBody * 0.84);
  dripCup.rotation.y = Math.atan2(-L.rBody * 0.56, -L.rBody * 0.84);
  animGroup.add(dripCup);
  dripCupGeo.dispose();

  const powerInletGeo = makeRecessedPanel(0.052 * S, 0.036 * S, 0.024 * S, 0.007 * S, 0.010 * S, 0.004 * S, { face: '-z' });
  const powerInlet = markNamedPart(makeMesh('rear_power_inlet', powerInletGeo, matTrim));
  powerInlet.position.set(0, yBodyBot + 0.036 * S, -L.rBody * 0.96);
  animGroup.add(powerInlet);
  powerInletGeo.dispose();

  // 7. Articulated Hinged Dome Lid (Zeroed Rest Pose + Offset Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-92, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  // Hollow Double-Walled Domed Lid Shell
  const lidShellGeo = makeLatheProfile([
    [L.rInnerPot * 0.88, 0.006 * S],
    [L.rBody * 0.995, 0],
    [L.rBody * 1.005, L.lidH * 0.22],
    [L.rBody * 0.92, L.lidH * 0.62],
    [L.rLidTop, L.lidH * 0.94],
    [L.rLidTop * 0.88, L.lidH],
    [0, L.lidH],
    [0, L.lidH * 0.52],
    [L.rInnerPot * 0.84, L.lidH * 0.42],
    [L.rInnerPot * 0.88, 0.006 * S]
  ], radialSeg);
  const lidMesh = markNamedPart(makeMesh('cooker_lid', lidShellGeo, matBody));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidShellGeo.dispose();

  // Lid Top Decorative Accent Crown Ring
  const lidCrownGeo = makeLatheProfile([
    [0, L.lidH - 0.002 * S],
    [L.rLidTop * 0.90, L.lidH - 0.002 * S],
    [L.rLidTop * 0.86, L.lidH + 0.006 * S],
    [0, L.lidH + 0.006 * S]
  ], radialSeg);
  const lidCrown = makeMesh('cooker_lid_crown', lidCrownGeo, matLidAccent);
  lidCrown.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidCrown);
  lidCrownGeo.dispose();

  // Inner Aluminum Steam Plate & Gasket Ring (Visible When Open)
  const steamPlateGeo = makeLatheProfile([
    [0, 0.008 * S],
    [L.rInnerPot * 0.82, 0.008 * S],
    [L.rInnerPot * 0.86, 0.018 * S],
    [0, 0.018 * S]
  ], radialSeg);
  const steamPlate = markNamedPart(makeMesh('lid_inner_steam_plate', steamPlateGeo, matMetal));
  steamPlate.position.set(0, 0, lidCenterZ);
  lidOffset.add(steamPlate);
  steamPlateGeo.dispose();

  const gasketGeo = new THREE.TorusGeometry(L.rInnerPot * 0.90, 0.006 * S, 8, radialSeg);
  const gasketMesh = makeMesh('lid_silicone_gasket', gasketGeo, matTrim);
  gasketMesh.rotation.x = Math.PI * 0.5;
  gasketMesh.position.set(0, 0.008 * S, lidCenterZ);
  lidOffset.add(gasketMesh);
  gasketGeo.dispose();

  // Steam Exhaust Vent Cap + Circular Decal
  const rVent = 0.036 * S;
  const ventGeo = makeLatheProfile([
    [0, 0],
    [rVent * 1.12, 0],
    [rVent * 1.06, 0.018 * S],
    [rVent * 0.94, 0.022 * S],
    [0, 0.022 * S]
  ], 18);
  const ventMesh = markNamedPart(makeMesh('lid_steam_vent', ventGeo, matMetal));
  ventMesh.position.set(0, L.lidH + 0.002 * S, lidCenterZ - L.rBody * 0.24);
  lidOffset.add(ventMesh);
  ventGeo.dispose();

  mountSurfaceDecal('lid_steam_vent_cap', ventMesh, matVentDecal, [rVent * 1.72, rVent * 1.72], {
    face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: lidOffset
  });

  // Top Arch Carry Handle + Twin Pivot Bosses
  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.024 * S, 0.030 * S, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const boss = makeMesh(`lid_handle_boss_${sx > 0 ? 'l' : 'r'}`, bossGeo, matMetal);
    boss.position.set(sx * (L.rBody * 0.72), L.lidH * 0.62, lidCenterZ + 0.012 * S);
    lidOffset.add(boss);
  }
  bossGeo.dispose();

  const archHandleGeo = makeTaperedTube([
    [-L.rBody * 0.72, L.lidH * 0.64, lidCenterZ + 0.012 * S],
    [-L.rBody * 0.64, L.lidH + 0.044 * S, lidCenterZ + 0.026 * S],
    [0, L.lidH + 0.056 * S, lidCenterZ + 0.034 * S],
    [L.rBody * 0.64, L.lidH + 0.044 * S, lidCenterZ + 0.026 * S],
    [L.rBody * 0.72, L.lidH * 0.64, lidCenterZ + 0.012 * S]
  ], 0.012 * S, 18, 10);
  const archHandle = markNamedPart(makeMesh('lid_carry_handle', archHandleGeo, matTrim));
  lidOffset.add(archHandle);
  archHandleGeo.dispose();

  // Rear Hinge Knuckle Joining Lid to Hinge Housing
  const knuckleGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.068 * S, 10);
  const knuckle = makeMesh('lid_hinge_knuckle', knuckleGeo, matMetal);
  knuckle.rotation.z = Math.PI * 0.5;
  knuckle.position.set(0, 0, 0);
  lidOffset.add(knuckle);
  knuckleGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  const interiorY = L.hasBasket
    ? (L.hasDoubleTier ? L.lidHingeY - 0.032 * S : L.rimY - 0.024 * S)
    : (potBotY + 0.085 * S);
  addSocket('interior_socket', animGroup, [0, interiorY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.008 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rBody * 1.06, yBodyBot + L.bodyH * 0.44, 0.028 * S], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_rice_cooker_body',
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