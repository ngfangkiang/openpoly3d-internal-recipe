// Asset: beach_net_posts | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Dual beach volleyball net posts with vinyl safety pads, tension winch, braided net,
// optional flip scoreboard, boundary antennas, wind pennants, guy stakes, and solar night lamps.

export const meta = {
  id: 'beach_net_posts',
  name: 'Beach Net Posts',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.2,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'sports_barrier', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['beach', 'volleyball', 'net', 'posts', 'sports', 'summer', 'outdoor', 'minigame'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of left post solar finial for small perched props or court markers',
    slot_1: 'Side utility hook on left post for hanging towels, whistles, or water bottles',
    slot_2: 'Center-front court sand spot for placing a beach volleyball or pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunset_coral',
      options: ['sunset_coral', 'ocean_breeze', 'pro_tournament']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    netSpan: {
      type: 'number',
      group: 'proportion',
      default: 3.6,
      min: 2.8,
      max: 4.6,
      step: 0.2
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.35,
      min: 2.05,
      max: 2.65,
      step: 0.05
    },
    hasScoreboard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasAntennasAndGuys: {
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
      label: 'Sunset Beach Court',
      values: {
        colorway: 'sunset_coral',
        accentColor: '',
        netSpan: 3.6,
        postHeight: 2.35,
        hasScoreboard: true,
        hasAntennasAndGuys: true,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Backyard Net',
      values: {
        colorway: 'ocean_breeze',
        accentColor: '',
        netSpan: 2.8,
        postHeight: 2.05,
        hasScoreboard: false,
        hasAntennasAndGuys: false,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Pro Championship Court',
      values: {
        colorway: 'pro_tournament',
        accentColor: '',
        netSpan: 4.6,
        postHeight: 2.65,
        hasScoreboard: true,
        hasAntennasAndGuys: true,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Twilight Solar Court',
      values: {
        colorway: 'ocean_breeze',
        accentColor: '#00E5FF',
        netSpan: 3.8,
        postHeight: 2.40,
        hasScoreboard: true,
        hasAntennasAndGuys: true,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Minimalist Training Posts',
      values: {
        colorway: 'pro_tournament',
        accentColor: '#FF9E2C',
        netSpan: 3.2,
        postHeight: 2.25,
        hasScoreboard: false,
        hasAntennasAndGuys: true,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'beach_volleyball',
    'beach_umpire_chair',
    'beach_court_boundary_lines',
    'beach_umbrella_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeCogPoints,
    makeSubdividedSheet, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis,
    inferSpatialPropRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunset_coral', 'ocean_breeze', 'pro_tournament'], 'sunset_coral');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const netSpan = clamp(options.netSpan, 2.8, 4.6, 3.6);
  const postHeight = clamp(options.postHeight, 2.05, 2.65, 2.35);
  const hasScoreboard = options.hasScoreboard !== undefined ? Boolean(options.hasScoreboard) : true;
  const hasAntennasAndGuys = options.hasAntennasAndGuys !== undefined ? Boolean(options.hasAntennasAndGuys) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, netSpan, postHeight, hasScoreboard, hasAntennasAndGuys, nightMode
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
    sunset_coral: {
      pad: '#E85D4A',
      band: '#FFF4DC',
      strap: '#2E4057',
      post: '#C2CDD8',
      hardware: '#3A434E',
      brass: '#D9A648',
      flag: '#FFB703',
      lamp: '#FF9E2C',
      sand: '#E2C285',
      wood: '#9C6B3F'
    },
    ocean_breeze: {
      pad: '#2A9D8F',
      band: '#F4F9FC',
      strap: '#1F3A52',
      post: '#CAD4DE',
      hardware: '#36414D',
      brass: '#D4A24C',
      flag: '#FF6B6B',
      lamp: '#00E5FF',
      sand: '#E5CAA0',
      wood: '#8F623B'
    },
    pro_tournament: {
      pad: '#2653A8',
      band: '#F5C430',
      strap: '#222831',
      post: '#B8C4D0',
      hardware: '#2F3640',
      brass: '#E0B24F',
      flag: '#E63946',
      lamp: '#FF9E2C',
      sand: '#DEC08A',
      wood: '#7A5230'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sunset_coral;
  const lampHex = resolveHex(accentColor, pal.lamp);
  const flagHex = resolveHex(accentColor, pal.flag);

  const S = postHeight / 2.35;
  const halfSpan = netSpan * 0.5;
  const rPost = 0.044 * S;
  const rPad = 0.082 * S;
  const rBase = 0.145 * S;
  const padBotY = 0.14 * S;
  const padTopY = 1.48 * S;
  const netTopY = postHeight - 0.12 * S;
  const netH = 0.86 * S;
  const netBotY = netTopY - netH;
  const netInnerHalfW = halfSpan - rPost - 0.10 * S;
  const netSag = 0.032 * S;
  const guyOutX = 0.62 * S;
  const guyOutZ = 0.44 * S;

  const L = strictLayout({
    S,
    netSpan,
    postHeight,
    halfSpan,
    rPost,
    rPad,
    rBase,
    padBotY,
    padTopY,
    netTopY,
    netH,
    netBotY,
    netInnerHalfW,
    netSag,
    guyOutX,
    guyOutZ,
    hasScoreboard,
    hasAntennasAndGuys
  });

  const matPad = makeMat('mat_post_pad', 'primary_surface', {
    color: pal.pad,
    roughness: 0.44,
    metalness: 0.04,
    microTexture: true,
    microKind: 'leather',
    weathering: roleProfile.weatheringPreset
  });
  const matBand = makeMat('mat_net_band', 'secondary_trim', {
    color: pal.band,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matStrap = makeMat('mat_pad_strap', 'cloth_accent', {
    color: pal.strap,
    roughness: 0.82,
    metalness: 0.03,
    microTexture: true,
    microKind: 'cloth'
  });
  const matPost = makeMat('mat_post_metal', 'metal_hardware', {
    color: pal.post,
    roughness: 0.26,
    metalness: 0.55,
    hdrMetalness: 0.88
  });
  const matHardware = makeMat('mat_winch_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_brass_fittings', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matSand = makeMat('mat_sand_mound', 'stone_mineral', {
    color: pal.sand,
    roughness: 0.90,
    metalness: 0.01
  });
  const matWood = makeMat('mat_wood_stakes', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02
  });
  const matRope = makeMat('mat_guy_rope', 'cloth_accent', {
    color: '#D8CCB8',
    roughness: 0.86,
    metalness: 0.01
  });
  const matFlag = makeMat('mat_wind_flag', 'cloth_accent', {
    color: flagHex,
    roughness: 0.76,
    metalness: 0.02,
    side: THREE.DoubleSide
  });
  const matAntRed = makeMat('mat_antenna_red', 'secondary_trim', {
    color: '#D93B3B',
    roughness: 0.38,
    metalness: 0.05
  });
  const matAntWhite = makeMat('mat_antenna_white', 'secondary_trim', {
    color: '#F5F7FA',
    roughness: 0.38,
    metalness: 0.05
  });
  const matLens = makeMat('mat_solar_lens', 'glass_clear', {
    color: '#DCEEF8',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matLampCore = makeMat('mat_lamp_core', 'emissive_core', {
    color: lampHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: lampHex,
    emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: lampHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: lampHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunset_coral;
    const lHex = rHex(applied.accentColor, p.lamp);
    const fHex = rHex(applied.accentColor, p.flag);
    if (matByName.mat_post_pad) matByName.mat_post_pad.color.set(p.pad);
    if (matByName.mat_net_band) matByName.mat_net_band.color.set(p.band);
    if (matByName.mat_pad_strap) matByName.mat_pad_strap.color.set(p.strap);
    if (matByName.mat_post_metal) matByName.mat_post_metal.color.set(p.post);
    if (matByName.mat_winch_hardware) matByName.mat_winch_hardware.color.set(p.hardware);
    if (matByName.mat_brass_fittings) matByName.mat_brass_fittings.color.set(p.brass);
    if (matByName.mat_sand_mound) matByName.mat_sand_mound.color.set(p.sand);
    if (matByName.mat_wood_stakes) matByName.mat_wood_stakes.color.set(p.wood);
    if (matByName.mat_wind_flag) matByName.mat_wind_flag.color.set(fHex);
    if (matByName.mat_lamp_core) {
      matByName.mat_lamp_core.color.set(lHex);
      setDayEmissive(matByName.mat_lamp_core, lHex, 0.14);
      setNightEmissive(matByName.mat_lamp_core, lHex, 1.45);
    }
  });

  const latheSeg = lodSeg(16, 10);

  // Shared watertight Lathe geometries for both posts
  const sandMoundGeo = makeSmoothBlob(0.28 * L.S, {
    wSeg: 12, hSeg: 8, amp: 0.08, freq: 2.6, scaleX: 1.15, scaleY: 0.24, scaleZ: 1.05, seed: 19
  });
  const baseFlangeGeo = makeLatheProfile([
    [0, 0],
    [L.rBase, 0],
    [L.rBase, 0.026 * L.S],
    [L.rBase * 0.86, 0.044 * L.S],
    [L.rPost * 1.48, 0.068 * L.S],
    [L.rPost * 1.38, 0.145 * L.S],
    [L.rPost * 1.12, 0.165 * L.S],
    [0, 0.165 * L.S]
  ], latheSeg);
  const postShaftGeo = makeLatheProfile([
    [0, 0.06 * L.S],
    [L.rPost, 0.06 * L.S],
    [L.rPost, L.postHeight - 0.18 * L.S],
    [L.rPost * 1.18, L.postHeight - 0.16 * L.S],
    [L.rPost * 1.18, L.postHeight - 0.05 * L.S],
    [L.rPost * 0.96, L.postHeight - 0.02 * L.S],
    [0, L.postHeight - 0.02 * L.S]
  ], latheSeg);
  const padGeo = makeLatheProfile([
    [0, L.padBotY],
    [L.rPost * 1.05, L.padBotY],
    [L.rPad * 0.94, L.padBotY + 0.035 * L.S],
    [L.rPad, L.padBotY + 0.14 * L.S],
    [L.rPad * 1.02, (L.padBotY + L.padTopY) * 0.5],
    [L.rPad, L.padTopY - 0.14 * L.S],
    [L.rPad * 0.94, L.padTopY - 0.035 * L.S],
    [L.rPost * 1.05, L.padTopY],
    [0, L.padTopY]
  ], latheSeg);
  const strapGeo = makeLatheProfile([
    [0, -0.024 * L.S],
    [L.rPad + 0.008 * L.S, -0.024 * L.S],
    [L.rPad + 0.011 * L.S, -0.014 * L.S],
    [L.rPad + 0.011 * L.S, 0.014 * L.S],
    [L.rPad + 0.008 * L.S, 0.024 * L.S],
    [0, 0.024 * L.S]
  ], latheSeg);
  const capBaseGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 1.32, 0],
    [L.rPost * 1.38, 0.024 * L.S],
    [L.rPost * 1.24, 0.038 * L.S],
    [0, 0.038 * L.S]
  ], latheSeg);
  const lampCoreGeo = makeLatheProfile([
    [0, 0.034 * L.S],
    [L.rPost * 0.84, 0.034 * L.S],
    [L.rPost * 0.88, 0.078 * L.S],
    [L.rPost * 0.72, 0.095 * L.S],
    [0, 0.095 * L.S]
  ], lodSeg(12, 8));
  const lampLensGeo = makeLatheProfile([
    [0, 0.032 * L.S],
    [L.rPost * 1.12, 0.032 * L.S],
    [L.rPost * 1.16, 0.088 * L.S],
    [L.rPost * 0.98, 0.112 * L.S],
    [0, 0.112 * L.S]
  ], lodSeg(14, 10));
  const solarHatGeo = makeLatheProfile([
    [0, 0.104 * L.S],
    [L.rPost * 1.46, 0.104 * L.S],
    [L.rPost * 1.42, 0.128 * L.S],
    [L.rPost * 0.92, 0.146 * L.S],
    [0, 0.148 * L.S]
  ], latheSeg);
  const boltGeo = new THREE.SphereGeometry(0.012 * L.S, 8, 6);
  const eyeRingGeo = new THREE.TorusGeometry(0.018 * L.S, 0.005 * L.S, 6, 12);
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * L.S, 0.044 * L.S, 0.034 * L.S, 0.005 * L.S, 1, 2.5));

  const matPadBadge = makeCanvasDecal('mat_pad_club_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.roundRect(14, 20, w - 28, h - 40, 26);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2E4057';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.36, 44, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#2A9D8F';
    ctx2d.beginPath();
    ctx2d.moveTo(36, h * 0.52);
    ctx2d.quadraticCurveTo(w * 0.5, h * 0.42, w - 36, h * 0.52);
    ctx2d.lineTo(w - 36, h * 0.62);
    ctx2d.quadraticCurveTo(w * 0.5, h * 0.54, 36, h * 0.62);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#2E4057';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SUN CLUB', w * 0.5, h * 0.76, w - 64);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.04 });

  // Build Left (+X) and Right (-X) Posts
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const px = sx * L.halfSpan;

    const sand = makeMesh(`post_sand_mound_${sideTag}`, sandMoundGeo, matSand);
    sand.position.set(px, 0.048 * L.S, 0);
    animGroup.add(sand);

    const flange = makeMesh(`post_base_flange_${sideTag}`, baseFlangeGeo, matHardware);
    flange.position.set(px, 0.012 * L.S, 0);
    animGroup.add(flange);

    for (let bi = 0; bi < 4; bi++) {
      const ang = (bi * Math.PI) * 0.5 + Math.PI * 0.25;
      const bolt = makeMesh(`post_base_bolt_${sideTag}_${bi + 1}`, boltGeo, matBrass);
      bolt.position.set(px + Math.cos(ang) * L.rBase * 0.72, 0.042 * L.S, Math.sin(ang) * L.rBase * 0.72);
      animGroup.add(bolt);
    }

    const shaft = markNamedPart(makeMesh(`post_shaft_${sideTag}`, postShaftGeo, matPost));
    shaft.position.set(px, 0, 0);
    animGroup.add(shaft);

    const pad = markNamedPart(makeMesh(`post_pad_${sideTag}`, padGeo, matPad));
    pad.position.set(px, 0, 0);
    animGroup.add(pad);

    for (const face of ['+z', '-z']) {
      mountSurfaceDecal(`post_pad_badge_${sideTag}_${face === '+z' ? 'f' : 'b'}`, pad, matPadBadge, [0.135 * L.S, 0.135 * L.S], {
        face,
        offsetUV: [0, 0.14 * L.S],
        surfaceOffset: 0.0045 * L.S,
        conformToSurface: 'auto',
        parent: animGroup
      });
    }

    const strapYs = [L.padBotY + 0.18 * L.S, (L.padBotY + L.padTopY) * 0.5, L.padTopY - 0.18 * L.S];
    for (const [si, sy] of strapYs.entries()) {
      const strap = makeMesh(`post_strap_${sideTag}_${si + 1}`, strapGeo, matStrap);
      strap.position.set(px, sy, 0);
      animGroup.add(strap);

      const buckle = makeMesh(`post_strap_buckle_${sideTag}_${si + 1}`, buckleGeo, matBrass);
      buckle.position.set(px + sx * (L.rPad + 0.012 * L.S), sy, 0);
      animGroup.add(buckle);
    }

    // Inner lacing eye-rings for net ties
    for (let ti = 0; ti < 4; ti++) {
      const ty = L.netBotY + (ti / 3) * L.netH;
      const ring = makeMesh(`post_tie_ring_${sideTag}_${ti + 1}`, eyeRingGeo, matBrass);
      ring.position.set(px - sx * (L.rPost + 0.012 * L.S), ty, 0);
      animGroup.add(ring);
    }

    // Top solar lantern cap assembly
    const capBase = makeMesh(`post_cap_base_${sideTag}`, capBaseGeo, matHardware);
    capBase.position.set(px, L.postHeight - 0.025 * L.S, 0);
    animGroup.add(capBase);

    const lampCore = markNamedPart(makeMesh(`post_lamp_core_${sideTag}`, lampCoreGeo, matLampCore, false));
    lampCore.position.set(px, L.postHeight - 0.025 * L.S, 0);
    animGroup.add(lampCore);

    const lampLens = makeMesh(`post_lamp_lens_${sideTag}`, lampLensGeo, matLens, false);
    lampLens.position.set(px, L.postHeight - 0.025 * L.S, 0);
    animGroup.add(lampLens);

    const solarHat = makeMesh(`post_solar_hat_${sideTag}`, solarHatGeo, matHardware);
    solarHat.position.set(px, L.postHeight - 0.025 * L.S, 0);
    animGroup.add(solarHat);
  }

  sandMoundGeo.dispose();
  baseFlangeGeo.dispose();
  postShaftGeo.dispose();
  padGeo.dispose();
  strapGeo.dispose();
  capBaseGeo.dispose();
  lampCoreGeo.dispose();
  lampLensGeo.dispose();
  solarHatGeo.dispose();
  boltGeo.dispose();
  eyeRingGeo.dispose();
  buckleGeo.dispose();

  // Right Post (-X) Hero Asymmetry: Ratchet Tension Winch, Crank & Top Pulley Sheave
  const winchY = L.padTopY + 0.22 * L.S;
  const winchX = -L.halfSpan - L.rPost - 0.055 * L.S;
  const winchBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * L.S, 0.14 * L.S, 0.105 * L.S, 0.016 * L.S, 2, 2.4));
  const winchBox = markNamedPart(makeMesh('tension_winch_housing', winchBoxGeo, matHardware));
  winchBox.position.set(winchX, winchY, 0);
  animGroup.add(winchBox);
  winchBoxGeo.dispose();

  const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(12, 0.052 * L.S, 0.036 * L.S, 0.45),
    0.018 * L.S, 0.004 * L.S, { axis: 'z', bevelSegments: 1 }
  ));
  const winchGear = makeMesh('tension_winch_gear', gearGeo, matBrass);
  winchGear.position.set(winchX - 0.01 * L.S, winchY, 0.058 * L.S);
  animGroup.add(winchGear);
  gearGeo.dispose();

  const crankShaftP1 = [winchX - 0.01 * L.S, winchY, 0.055 * L.S];
  const crankShaftP2 = [winchX - 0.01 * L.S, winchY, 0.125 * L.S];
  const crankArmEnd = [winchX - 0.01 * L.S, winchY - 0.14 * L.S, 0.125 * L.S];
  const crankGripEnd = [winchX - 0.01 * L.S, winchY - 0.14 * L.S, 0.215 * L.S];
  makeStrutBetween('winch_crank_axle', crankShaftP1, crankShaftP2, 0.012 * L.S, matPost, { embed: 0.01 * L.S, parent: animGroup });
  makeStrutBetween('winch_crank_arm', crankShaftP2, crankArmEnd, 0.011 * L.S, matPost, { embed: 0.008 * L.S, parent: animGroup });
  makeStrutBetween('winch_crank_grip', crankArmEnd, crankGripEnd, [0.015 * L.S, 0.017 * L.S], matStrap, { embed: 0.006 * L.S, parent: animGroup });

  // Top pulley wheel on right post & tension cable down to winch
  const pulleyGeo = makeLatheProfile([
    [0, -0.016 * L.S],
    [0.038 * L.S, -0.016 * L.S],
    [0.030 * L.S, 0],
    [0.038 * L.S, 0.016 * L.S],
    [0, 0.016 * L.S]
  ], lodSeg(14, 10));
  const pulley = makeMesh('top_pulley_sheave', pulleyGeo, matBrass);
  pulley.rotation.x = Math.PI * 0.5;
  pulley.position.set(-L.halfSpan - L.rPost - 0.022 * L.S, L.netTopY + 0.025 * L.S, 0);
  animGroup.add(pulley);
  pulleyGeo.dispose();

  makeStrutBetween(
    'winch_tension_cable',
    [winchX, winchY + 0.06 * L.S, 0],
    [-L.halfSpan - L.rPost - 0.035 * L.S, L.netTopY + 0.025 * L.S, 0],
    0.0045 * L.S,
    matHardware,
    { embed: 0.01 * L.S, parent: animGroup }
  );

  // Left Post (+X) Fixed Cleat & Utility Hook
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * L.S, 0.12 * L.S, 0.048 * L.S, 0.008 * L.S, 1, 2.4));
  const cleat = makeMesh('post_l_cleat', cleatGeo, matHardware);
  cleat.position.set(L.halfSpan + L.rPost + 0.014 * L.S, L.padTopY + 0.16 * L.S, 0);
  animGroup.add(cleat);
  cleatGeo.dispose();

  makeStrutBetween(
    'post_l_towel_hook',
    [L.halfSpan + L.rPad - 0.01 * L.S, L.postHeight * 0.42, 0],
    [L.halfSpan + L.rPad + 0.065 * L.S, L.postHeight * 0.44, 0],
    [0.009 * L.S, 0.007 * L.S],
    matBrass,
    { embed: 0.01 * L.S, parent: animGroup }
  );

  // Optional Flip-Card Scoreboard on Left Post (+X)
  if (L.hasScoreboard) {
    const sbY = L.padTopY + 0.36 * L.S;
    const sbX = L.halfSpan + L.rPost + 0.22 * L.S;
    const sbW = 0.34 * L.S;
    const sbH = 0.22 * L.S;
    const sbD = 0.048 * L.S;

    makeStrutBetween(
      'scoreboard_arm_top',
      [L.halfSpan + L.rPost - 0.01 * L.S, sbY + 0.055 * L.S, 0],
      [sbX - sbW * 0.42, sbY + 0.055 * L.S, 0],
      0.010 * L.S,
      matHardware,
      { embed: 0.012 * L.S, parent: animGroup }
    );
    makeStrutBetween(
      'scoreboard_arm_bot',
      [L.halfSpan + L.rPost - 0.01 * L.S, sbY - 0.055 * L.S, 0],
      [sbX - sbW * 0.42, sbY - 0.055 * L.S, 0],
      0.010 * L.S,
      matHardware,
      { embed: 0.012 * L.S, parent: animGroup }
    );

    const sbFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(sbW, sbH, sbD, 0.014 * L.S, 2, 2.4));
    const sbFrame = markNamedPart(makeMesh('beach_scoreboard_frame', sbFrameGeo, matWood));
    sbFrame.position.set(sbX, sbY, 0);
    animGroup.add(sbFrame);
    sbFrameGeo.dispose();

    const sbRingGeo = new THREE.TorusGeometry(0.018 * L.S, 0.0045 * L.S, 6, 12);
    for (const [ri, rx] of [-0.11, -0.03, 0.03, 0.11].entries()) {
      const ring = makeMesh(`scoreboard_ring_${ri + 1}`, sbRingGeo, matBrass);
      ring.rotation.y = Math.PI * 0.5;
      ring.position.set(sbX + rx * L.S, sbY + sbH * 0.5 + 0.006 * L.S, 0);
      animGroup.add(ring);
    }
    sbRingGeo.dispose();

    const matScoreDecal = makeCanvasDecal('mat_scoreboard_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#222831';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#E85D4A';
      ctx2d.fillRect(14, 16, w * 0.44, h - 32);
      ctx2d.fillStyle = '#2A9D8F';
      ctx2d.fillRect(w * 0.56 - 14, 16, w * 0.44, h - 32);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 78px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('18', w * 0.26, h * 0.54, w * 0.36);
      ctx2d.fillText('15', w * 0.74, h * 0.54, w * 0.36);
    }, {
      width: 256,
      height: 128,
      transparent: false,
      roughness: 0.36,
      metalness: 0.04,
      dayEmissive: '#000000',
      dayEmissiveIntensity: 0.0,
      nightEmissive: '#FFF6E5',
      nightEmissiveIntensity: 0.28
    });

    for (const face of ['+z', '-z']) {
      mountSurfaceDecal(`scoreboard_face_${face === '+z' ? 'f' : 'b'}`, sbFrame, matScoreDecal, [sbW * 0.88, sbH * 0.80], {
        face,
        surfaceOffset: 0.0045 * L.S,
        parent: animGroup
      });
    }
  }

  // Beach Volleyball Net Assembly: Catenary Top/Bottom Bands, Side Tapes, Tie-Cords & Braided Net Panel
  const topCurvePts = [];
  const botCurvePts = [];
  const curveSegs = 6;
  for (let i = 0; i <= curveSegs; i++) {
    const u = i / curveSegs;
    const x = -L.netInnerHalfW + u * (L.netInnerHalfW * 2);
    const sag = 4 * u * (1 - u) * L.netSag;
    topCurvePts.push([x, L.netTopY - sag, 0]);
    botCurvePts.push([x, L.netBotY - sag * 0.45, 0]);
  }

  const topBandGeo = makeTaperedTube(topCurvePts, 0.034 * L.S, lodSeg(18, 12), 8, {
    profile: 'strap',
    aspect: 0.34,
    normalHint: [0, 0, 1]
  });
  const topBand = markNamedPart(makeMesh('net_top_headband', topBandGeo, matBand));
  animGroup.add(topBand);
  topBandGeo.dispose();

  const botBandGeo = makeTaperedTube(botCurvePts, 0.022 * L.S, lodSeg(18, 12), 8, {
    profile: 'strap',
    aspect: 0.38,
    normalHint: [0, 0, 1]
  });
  const botBand = markNamedPart(makeMesh('net_bottom_band', botBandGeo, matBand));
  animGroup.add(botBand);
  botBandGeo.dispose();

  const sideTapeGeo = makeRoundedBox(0.042 * L.S, L.netH + 0.04 * L.S, 0.018 * L.S, 0.005 * L.S, 1, 2.2);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const sideTape = makeMesh(`net_side_tape_${sideTag}`, sideTapeGeo, matBand);
    sideTape.position.set(sx * L.netInnerHalfW, (L.netTopY + L.netBotY) * 0.5, 0);
    animGroup.add(sideTape);

    // 4 tension tie-cords lacing each side tape to post eye-rings
    for (let ti = 0; ti < 4; ti++) {
      const ty = L.netBotY + (ti / 3) * L.netH;
      makeStrutBetween(
        `net_tie_cord_${sideTag}_${ti + 1}`,
        [sx * L.netInnerHalfW, ty, 0],
        [sx * (L.halfSpan - L.rPost - 0.01 * L.S), ty, 0],
        0.0055 * L.S,
        matRope,
        { embed: 0.008 * L.S, parent: animGroup }
      );
    }
  }
  sideTapeGeo.dispose();

  // Top steel tension cable spanning post-to-post through headband
  makeStrutBetween(
    'net_top_steel_cable',
    [-L.halfSpan + L.rPost * 0.5, L.netTopY, 0],
    [L.halfSpan - L.rPost * 0.5, L.netTopY, 0],
    0.0045 * L.S,
    matHardware,
    { embed: 0.012 * L.S, parent: animGroup }
  );

  // Alpha-cutout braided cord netting panel
  const matNetMesh = makeCanvasDecal('mat_volleyball_net_mesh', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cols = 28;
    const rows = 8;
    ctx2d.strokeStyle = '#333A42';
    ctx2d.lineWidth = 4;
    for (let c = 0; c <= cols; c++) {
      const x = (c / cols) * w;
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x, h);
      ctx2d.stroke();
    }
    for (let r = 0; r <= rows; r++) {
      const y = (r / rows) * h;
      ctx2d.beginPath();
      ctx2d.moveTo(0, y);
      ctx2d.lineTo(w, y);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#4B5563';
    for (let c = 1; c < cols; c++) {
      for (let r = 1; r < rows; r++) {
        ctx2d.beginPath();
        ctx2d.arc((c / cols) * w, (r / rows) * h, 3.2, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }
  }, {
    width: 512,
    height: 160,
    alphaTest: 0.35,
    transparent: false,
    doubleSide: true,
    roughness: 0.86,
    metalness: 0.02
  });

  const netPanelGeo = makeSubdividedSheet(L.netInnerHalfW * 2, L.netH - 0.04 * L.S, 0.004 * L.S, {
    segX: 12,
    segY: 4,
    centered: true
  });
  const netPos = netPanelGeo.attributes.position;
  for (let vi = 0; vi < netPos.count; vi++) {
    const vx = netPos.getX(vi);
    const u = (vx / (L.netInnerHalfW * 2)) + 0.5;
    const sag = 4 * u * (1 - u) * L.netSag * 0.72;
    netPos.setY(vi, netPos.getY(vi) - sag);
  }
  netPos.needsUpdate = true;
  const netPanel = markNamedPart(makeMesh('volleyball_net_mesh', netPanelGeo, matNetMesh, false));
  netPanel.position.set(0, (L.netTopY + L.netBotY) * 0.5, 0);
  netPanel.receiveShadow = false;
  animGroup.add(netPanel);
  netPanelGeo.dispose();

  // Optional Boundary Antennas, Skinned Breeze Pennants & Outward Guy-Rope Sand Stakes
  if (L.hasAntennasAndGuys) {
    const antSegH = 0.11 * L.S;
    const antSegGeo = makeLatheProfile([
      [0, 0],
      [0.0085 * L.S, 0],
      [0.0082 * L.S, antSegH],
      [0, antSegH]
    ], 8);
    const stakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * L.S, 0.24 * L.S, 0.032 * L.S, 0.007 * L.S, 1, 2.2, 0.72));
    const turnbuckleGeo = makeLatheProfile([
      [0, -0.042 * L.S],
      [0.011 * L.S, -0.042 * L.S],
      [0.015 * L.S, 0],
      [0.011 * L.S, 0.042 * L.S],
      [0, 0.042 * L.S]
    ], 8);

    const flagLen = 0.26 * L.S;
    const flagH = 0.11 * L.S;

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const antX = sx * (L.netInnerHalfW - 0.05 * L.S);
      const antBotY = L.netBotY + 0.06 * L.S;
      const segCount = 12;
      for (let ai = 0; ai < segCount; ai++) {
        const seg = makeMesh(
          `boundary_antenna_${sideTag}_${ai + 1}`,
          antSegGeo,
          ai % 2 === 0 ? matAntRed : matAntWhite
        );
        seg.position.set(antX, antBotY + ai * antSegH, 0.012 * L.S);
        animGroup.add(seg);
      }

      // Skinned wind pennant flag blowing toward -Z
      const flagGeo = makeSubdividedSheet(flagLen, flagH, 0.005 * L.S, {
        segX: 6,
        segY: 2,
        topWidthRatio: 1.0,
        bottomWidthRatio: 0.72,
        pleatAmp: 0.008 * L.S,
        pleatCount: 2,
        centered: true
      });
      flagGeo.translate(flagLen * 0.5, 0, 0);
      flagGeo.rotateY(Math.PI * 0.5);
      const flagRig = bindAutoSkinByAxis(`wind_flag_${sideTag}`, flagGeo, matFlag, {
        boneCount: 2,
        bonePrefix: `flag_${sideTag}`,
        axis: 'z',
        invert: true,
        pinRoot: true,
        parent: animGroup,
        shadow: true
      });
      flagRig.group.position.set(sx * L.halfSpan, L.postHeight - 0.085 * L.S, -L.rPost * 0.9);
      flagRig.mesh.receiveShadow = false;
      flagGeo.dispose();

      // Twin guy ropes + angled wooden sand stakes (front +Z and back -Z)
      for (const [zTag, sz] of [['f', 1], ['b', -1]]) {
        const stakeX = sx * (L.halfSpan + L.guyOutX);
        const stakeZ = sz * L.guyOutZ;
        const stake = makeMesh(`guy_stake_${sideTag}_${zTag}`, stakeGeo, matWood);
        stake.position.set(stakeX, 0.095 * L.S, stakeZ);
        stake.rotation.set(sz * 0.24, 0, -sx * 0.30);
        animGroup.add(stake);

        const pTop = [sx * (L.halfSpan + L.rPost * 0.85), L.netTopY + 0.03 * L.S, sz * L.rPost * 0.5];
        const pStake = [stakeX - sx * 0.015 * L.S, 0.145 * L.S, stakeZ - sz * 0.012 * L.S];
        makeStrutBetween(`guy_rope_${sideTag}_${zTag}`, pTop, pStake, 0.005 * L.S, matRope, {
          embed: 0.008 * L.S,
          parent: animGroup
        });

        const midX = (pTop[0] + pStake[0]) * 0.5;
        const midY = (pTop[1] + pStake[1]) * 0.5;
        const midZ = (pTop[2] + pStake[2]) * 0.5;
        const tb = makeMesh(`guy_turnbuckle_${sideTag}_${zTag}`, turnbuckleGeo, matBrass);
        tb.position.set(midX, midY, midZ);
        const dir = new THREE.Vector3(pTop[0] - pStake[0], pTop[1] - pStake[1], pTop[2] - pStake[2]).normalize();
        tb.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
        animGroup.add(tb);
      }
    }

    antSegGeo.dispose();
    stakeGeo.dispose();
    turnbuckleGeo.dispose();
  }

  // Standard sockets & analytical physics colliders
  addSocket('top_stack', animGroup, [L.halfSpan, L.postHeight + 0.125 * L.S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.halfSpan + L.rPad + 0.065 * L.S, L.postHeight * 0.44, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [0, 0.02 * L.S, 0.36 * L.S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addCollider({
    name: 'col_post_l',
    type: 'box',
    parentNode: animGroup,
    center: [L.halfSpan, L.postHeight * 0.5, 0],
    halfExtents: [L.rBase, L.postHeight * 0.5, L.rBase],
    layer: 'prop'
  });
  addCollider({
    name: 'col_post_r',
    type: 'box',
    parentNode: animGroup,
    center: [-L.halfSpan, L.postHeight * 0.5, 0],
    halfExtents: [L.rBase + 0.04 * L.S, L.postHeight * 0.5, L.rBase],
    layer: 'prop'
  });
  addCollider({
    name: 'col_net_barrier',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.netTopY + L.netBotY) * 0.5, 0],
    halfExtents: [L.netInnerHalfW, L.netH * 0.5 + 0.04 * L.S, 0.045 * L.S],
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