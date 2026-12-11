// Asset: oversized_jacks_toy | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Sculpted 6-pronged oversized vinyl-chrome jack in tripod stance with optional bouncy superball and retro play mat.
// Zero-floating analytical tripod grounding, sum-of-radii companion spacing, and day/night localized emissives.

export const meta = {
  id: 'oversized_jacks_toy',
  name: 'Oversized Jacks Toy',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'playroom_prop', 'minigame_obstacle', 'customizable_colorway'],
  sceneTags: ['toy', 'jacks', 'playroom', 'casual', 'minigame', 'retro', 'oversized'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Upper crown anchor above the oversized jack for small props or floating signifiers',
    slot_1: 'Side floor anchor beside the jack for companion toys, dice, or mini pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_chrome',
      options: ['classic_chrome', 'pastel_vinyl', 'retro_arcade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    prongLength: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.54,
      step: 0.02
    },
    hasBouncyBall: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPlayMat: {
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
      label: 'Classic Chrome Jacks Set',
      values: { colorway: 'classic_chrome', accentColor: '', prongLength: 0.42, hasBouncyBall: true, hasPlayMat: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Standalone Compact Jack',
      values: { colorway: 'pastel_vinyl', accentColor: '', prongLength: 0.34, hasBouncyBall: false, hasPlayMat: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Jumbo Playground Set',
      values: { colorway: 'retro_arcade', accentColor: '', prongLength: 0.52, hasBouncyBall: true, hasPlayMat: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Glow Arcade Jack',
      values: { colorway: 'retro_arcade', accentColor: '#00E5FF', prongLength: 0.44, hasBouncyBall: true, hasPlayMat: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Solo Display Trophy Jack',
      values: { colorway: 'pastel_vinyl', accentColor: '#FF9E2C', prongLength: 0.48, hasBouncyBall: false, hasPlayMat: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'giant_wooden_top',
    'oversized_marbles_jar',
    'chunky_alphabet_blocks',
    'retro_spring_jack_in_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeLatheProfile, makeSmoothBlob,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_chrome', 'pastel_vinyl', 'retro_arcade'], 'classic_chrome');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const prongLength = clamp(options.prongLength, 0.32, 0.54, 0.42);
  const hasBouncyBall = options.hasBouncyBall !== undefined ? Boolean(options.hasBouncyBall) : true;
  const hasPlayMat = options.hasPlayMat !== undefined ? Boolean(options.hasPlayMat) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, prongLength, hasBouncyBall, hasPlayMat, nightMode, scale: scaleVal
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
    classic_chrome: {
      body: '#C6D2DF',
      trim: '#D4A24C',
      grip: '#3A414A',
      ball: '#D93848',
      stripe: '#FFF6E5',
      matBase: '#4B6B8A',
      matRim: '#9C6B3F',
      glow: '#FF9E2C'
    },
    pastel_vinyl: {
      body: '#FF8FA3',
      trim: '#FFD166',
      grip: '#5C5470',
      ball: '#4EA8DE',
      stripe: '#FFF6E5',
      matBase: '#66C2A5',
      matRim: '#E2C285',
      glow: '#FF3B6B'
    },
    retro_arcade: {
      body: '#E8B038',
      trim: '#2F6FD6',
      grip: '#2B303A',
      ball: '#E63946',
      stripe: '#FFDE59',
      matBase: '#3A4A6B',
      matRim: '#C93B4B',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_chrome;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const armLen = prongLength * S;
  const rHub = 0.105 * S;
  const rArmBase = 0.056 * S;
  const rArmWaist = 0.036 * S;
  const rArmNeck = 0.048 * S;
  const rTip = 0.092 * S;
  const rMed = rHub * 0.62;
  const rBall = 0.165 * S;
  const padH = hasPlayMat ? 0.028 * S : 0;
  const yBase = padH;
  const hubCenterY = yBase + armLen / Math.sqrt(3) + rTip;

  const rJackFoot = armLen * Math.sqrt(2 / 3) + rTip;
  const ballAz = Math.PI / 6;
  const ballDist = rJackFoot + rBall + 0.045 * S;
  const jackOffX = hasBouncyBall && hasPlayMat ? -0.14 * S : 0;
  const jackOffZ = hasBouncyBall && hasPlayMat ? -0.075 * S : 0;
  const ballX = jackOffX + Math.cos(ballAz) * ballDist;
  const ballZ = jackOffZ + Math.sin(ballAz) * ballDist;
  const maxJackReach = Math.hypot(jackOffX, jackOffZ) + rJackFoot;
  const maxBallReach = hasBouncyBall ? Math.hypot(ballX, ballZ) + rBall : 0;
  const rPad = Math.max(maxJackReach, maxBallReach) + 0.095 * S;

  const L = strictLayout({
    S, armLen, rHub, rArmBase, rArmWaist, rArmNeck, rTip, rMed,
    rBall, padH, yBase, hubCenterY, rJackFoot, ballAz, ballDist,
    jackOffX, jackOffZ, ballX, ballZ, rPad,
    hasBouncyBall, hasPlayMat, nightMode
  });

  const bodyMetalness = colorway === 'pastel_vinyl' ? 0.14 : 0.56;
  const bodyHdrMetalness = colorway === 'pastel_vinyl' ? 0.24 : 0.90;
  const bodyRoughness = colorway === 'pastel_vinyl' ? 0.36 : 0.24;

  const matJackBody = makeMat('mat_jack_body', 'metal_hardware', {
    color: pal.body,
    roughness: bodyRoughness,
    metalness: bodyMetalness,
    hdrMetalness: bodyHdrMetalness,
    weathering: roleProfile.weatheringPreset
  });
  const matJackTrim = makeMat('mat_jack_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.30,
    metalness: 0.50,
    hdrMetalness: 0.84
  });
  const matJackGrip = makeMat('mat_jack_grip', 'primary_surface', {
    color: pal.grip,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matBallRubber = makeMat('mat_ball_rubber', 'primary_surface', {
    color: pal.ball,
    roughness: 0.16,
    metalness: 0.04,
    clearcoat: 0.48,
    clearcoatRoughness: 0.14
  });
  const matBallStripe = makeMat('mat_ball_stripe', 'cloth_accent', {
    color: pal.stripe,
    roughness: 0.42,
    metalness: 0.02
  });
  const matPlayBase = makeMat('mat_play_base', 'primary_surface', {
    color: pal.matBase,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matPlayRim = makeMat('mat_play_rim', 'wood_natural', {
    color: pal.matRim,
    roughness: 0.72,
    metalness: 0.03
  });
  const matGlowCore = makeMat('mat_jack_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_chrome;
    const gHex = rHex(applied.accentColor, p.glow);
    const isPastel = applied.colorway === 'pastel_vinyl';
    if (matByName.mat_jack_body) {
      matByName.mat_jack_body.color.set(p.body);
      setBasePbr(matByName.mat_jack_body, {
        roughness: isPastel ? 0.36 : 0.24,
        metalness: isPastel ? 0.14 : 0.56,
        hdrMetalness: isPastel ? 0.24 : 0.90
      });
    }
    if (matByName.mat_jack_trim) matByName.mat_jack_trim.color.set(p.trim);
    if (matByName.mat_jack_grip) matByName.mat_jack_grip.color.set(p.grip);
    if (matByName.mat_ball_rubber) matByName.mat_ball_rubber.color.set(p.ball);
    if (matByName.mat_ball_stripe) matByName.mat_ball_stripe.color.set(p.stripe);
    if (matByName.mat_play_base) matByName.mat_play_base.color.set(p.matBase);
    if (matByName.mat_play_rim) matByName.mat_play_rim.color.set(p.matRim);
    if (matByName.mat_jack_glow) {
      matByName.mat_jack_glow.color.set(gHex);
      setDayEmissive(matByName.mat_jack_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_jack_glow, gHex, 1.35);
    }
  });

  const jackGroup = markNamedPart(makeGroup('oversized_jack_group'));
  jackGroup.position.set(L.jackOffX, 0, L.jackOffZ);
  animGroup.add(jackGroup);

  const segLathe = lodSeg(18, 12);
  const segRing = lodSeg(20, 12);

  const hubGeo = makeSmoothBlob(L.rHub, {
    wSeg: lodSeg(16, 10), hSeg: lodSeg(12, 8),
    amp: 0.04, freq: 2.2, scaleX: 1.04, scaleY: 0.96, scaleZ: 1.04, seed: 11
  });
  const hubMesh = markNamedPart(makeMesh('jack_core_hub', hubGeo, matJackBody));
  hubMesh.position.set(0, L.hubCenterY, 0);
  jackGroup.add(hubMesh);
  hubGeo.dispose();

  const eqRingGeo = new THREE.TorusGeometry(L.rHub * 0.96, 0.016 * S, 8, segRing);
  const eqRing = markNamedPart(makeMesh('jack_hub_equator_ring', eqRingGeo, matJackTrim));
  eqRing.rotation.x = Math.PI / 2;
  eqRing.position.set(0, L.hubCenterY, 0);
  jackGroup.add(eqRing);
  eqRingGeo.dispose();

  const medCapGeo = makeLatheProfile([
    [0, 0],
    [L.rMed * 1.08, 0],
    [L.rMed * 1.08, 0.014 * S],
    [L.rMed * 0.96, 0.026 * S],
    [0, 0.026 * S]
  ], segLathe);
  const medCapMesh = markNamedPart(makeMesh('jack_hub_medallion_cap', medCapGeo, matJackTrim));
  medCapMesh.position.set(0, L.hubCenterY + L.rHub * 0.84, 0);
  jackGroup.add(medCapMesh);
  medCapGeo.dispose();

  const glowRingGeo = new THREE.TorusGeometry(L.rMed * 0.98, 0.0085 * S, 8, segRing);
  const glowRing = markNamedPart(makeMesh('jack_hub_glow_ring', glowRingGeo, matGlowCore, false));
  glowRing.rotation.x = Math.PI / 2;
  glowRing.position.set(0, L.hubCenterY + L.rHub * 0.84 + 0.024 * S, 0);
  jackGroup.add(glowRing);
  glowRingGeo.dispose();

  const matHubBadge = makeCanvasDecal('mat_jack_hub_badge', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#2B303A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFD166';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 10, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO.1', cx, cy - 16, w * 0.64);
    ctx2d.fillStyle = '#FFD166';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('JACKS', cx, cy + 40, w * 0.58);
  }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.18 });
  mountSurfaceDecal('jack_hub_badge_decal', medCapMesh, matHubBadge, [L.rMed * 1.66, L.rMed * 1.66], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: jackGroup
  });

  const armGeo = makeLatheProfile([
    [0, 0],
    [L.rArmBase * 1.18, 0.015 * S],
    [L.rArmBase * 0.96, L.armLen * 0.20],
    [L.rArmWaist, L.armLen * 0.48],
    [L.rArmNeck * 0.94, L.armLen * 0.70],
    [L.rArmNeck * 1.26, L.armLen * 0.79],
    [L.rArmNeck * 0.94, L.armLen * 0.87],
    [0, L.armLen * 0.92]
  ], segLathe);

  const rootCollarGeo = makeLatheProfile([
    [0, L.rHub * 0.62],
    [L.rArmBase * 1.32, L.rHub * 0.68],
    [L.rArmBase * 1.32, L.rHub * 0.94],
    [L.rArmBase * 1.05, L.rHub * 1.08],
    [0, L.rHub * 1.08]
  ], segLathe);

  const neckRingGeo = new THREE.TorusGeometry(L.rArmNeck * 1.10, 0.012 * S, 8, segRing);

  const tipBallGeo = makeLatheProfile([
    [0, -L.rTip],
    [L.rTip * 0.54, -L.rTip * 0.84],
    [L.rTip * 0.92, -L.rTip * 0.40],
    [L.rTip, 0],
    [L.rTip * 0.92, L.rTip * 0.40],
    [L.rTip * 0.54, L.rTip * 0.84],
    [0, L.rTip]
  ], segLathe);

  const upperStarCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rTip * 0.34, 0)));
  const lowerFootPadGeo = new THREE.TorusGeometry(L.rTip * 0.64, 0.014 * S, 8, segRing);

  const sinEl = 1 / Math.sqrt(3);
  const cosEl = Math.sqrt(2 / 3);
  const upVec = new THREE.Vector3(0, 1, 0);
  const yaw0 = Math.PI / 6;

  const prongDirs = [];
  for (let k = 0; k < 3; k++) {
    const az = yaw0 + (k * Math.PI * 2) / 3;
    prongDirs.push(new THREE.Vector3(Math.cos(az) * cosEl, sinEl, Math.sin(az) * cosEl));
  }
  for (let k = 0; k < 3; k++) {
    prongDirs.push(prongDirs[k].clone().negate());
  }

  for (let i = 0; i < prongDirs.length; i++) {
    const dir = prongDirs[i];
    const isUpper = i < 3;
    const tag = isUpper ? `up_${i + 1}` : `lo_${i - 2}`;
    const q = new THREE.Quaternion().setFromUnitVectors(upVec, dir);

    const arm = markNamedPart(makeMesh(`jack_arm_${tag}`, armGeo, matJackBody));
    arm.position.set(0, L.hubCenterY, 0);
    arm.quaternion.copy(q);
    jackGroup.add(arm);

    const rootCollar = makeMesh(`jack_root_collar_${tag}`, rootCollarGeo, matJackTrim);
    rootCollar.position.set(0, L.hubCenterY, 0);
    rootCollar.quaternion.copy(q);
    jackGroup.add(rootCollar);

    const neckRing = makeMesh(`jack_neck_ring_${tag}`, neckRingGeo, matJackTrim);
    neckRing.position.set(
      dir.x * (L.armLen * 0.78),
      L.hubCenterY + dir.y * (L.armLen * 0.78),
      dir.z * (L.armLen * 0.78)
    );
    neckRing.quaternion.copy(q);
    neckRing.rotateX(Math.PI / 2);
    jackGroup.add(neckRing);

    const tipPosX = dir.x * L.armLen;
    const tipPosY = L.hubCenterY + dir.y * L.armLen;
    const tipPosZ = dir.z * L.armLen;

    const tip = markNamedPart(makeMesh(`jack_tip_${tag}`, tipBallGeo, matJackBody));
    tip.position.set(tipPosX, tipPosY, tipPosZ);
    tip.quaternion.copy(q);
    jackGroup.add(tip);

    if (isUpper) {
      const starCap = makeMesh(`jack_tip_cap_${tag}`, upperStarCapGeo, i === 0 ? matGlowCore : matJackTrim, i !== 0);
      starCap.position.set(
        tipPosX + dir.x * (L.rTip * 0.88),
        tipPosY + dir.y * (L.rTip * 0.88),
        tipPosZ + dir.z * (L.rTip * 0.88)
      );
      starCap.quaternion.copy(q);
      jackGroup.add(starCap);
    } else {
      const footPad = makeMesh(`jack_tip_pad_${tag}`, lowerFootPadGeo, matJackGrip);
      footPad.position.set(tipPosX, tipPosY - L.rTip * 0.62, tipPosZ);
      footPad.rotation.x = Math.PI / 2;
      jackGroup.add(footPad);
    }
  }
  armGeo.dispose();
  rootCollarGeo.dispose();
  neckRingGeo.dispose();
  tipBallGeo.dispose();
  upperStarCapGeo.dispose();
  lowerFootPadGeo.dispose();

  if (L.hasBouncyBall) {
    const ballGroup = markNamedPart(makeGroup('bouncy_ball_group'));
    ballGroup.position.set(L.ballX, L.yBase + L.rBall, L.ballZ);
    animGroup.add(ballGroup);

    const ballGeo = makeLatheProfile([
      [0, -L.rBall],
      [L.rBall * 0.45, -L.rBall * 0.89],
      [L.rBall * 0.80, -L.rBall * 0.60],
      [L.rBall * 0.97, -L.rBall * 0.24],
      [L.rBall, 0],
      [L.rBall * 0.97, L.rBall * 0.24],
      [L.rBall * 0.80, L.rBall * 0.60],
      [L.rBall * 0.45, L.rBall * 0.89],
      [0, L.rBall]
    ], lodSeg(24, 16));
    const ballMesh = markNamedPart(makeMesh('bouncy_ball_body', ballGeo, matBallRubber));
    ballGroup.add(ballMesh);
    ballGeo.dispose();

    const eqPts = [];
    const stripeSegs = 24;
    for (let k = 0; k < stripeSegs; k++) {
      const a = (k / stripeSegs) * Math.PI * 2;
      eqPts.push([Math.cos(a) * (L.rBall * 0.985), Math.sin(a * 2) * (L.rBall * 0.14), Math.sin(a) * (L.rBall * 0.985)]);
    }
    const swirlBandGeo = makeTaperedTube(eqPts, 0.014 * S, lodSeg(28, 16), 8, {
      closed: true,
      profile: 'strap',
      aspect: 1.8
    });
    const swirlBand = markNamedPart(makeMesh('bouncy_ball_swirl_band', swirlBandGeo, matBallStripe));
    swirlBand.rotation.set(0.28, 0.4, -0.18);
    ballGroup.add(swirlBand);
    swirlBandGeo.dispose();

    const seamRingGeo = new THREE.TorusGeometry(L.rBall * 0.992, 0.0065 * S, 6, segRing);
    const seamRing = makeMesh('bouncy_ball_mold_seam', seamRingGeo, matJackTrim);
    seamRing.rotation.set(Math.PI / 2 - 0.32, 0.25, 0.22);
    ballGroup.add(seamRing);
    seamRingGeo.dispose();

    const starCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
    const starCore = makeMesh('bouncy_ball_star_core', starCoreGeo, matGlowCore, false);
    starCore.position.set(0, L.rBall * 0.94, 0);
    ballGroup.add(starCore);
    starCoreGeo.dispose();

    const matBallDecal = makeCanvasDecal('mat_bouncy_ball_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#D93848';
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SUPER', cx, cy - 14, w * 0.68);
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.fillText('BOUNCE', cx, cy + 34, w * 0.68);
    }, { size: 256, clipCircle: true, roughness: 0.22, metalness: 0.04 });
    mountSurfaceDecal('bouncy_ball_front_decal', ballMesh, matBallDecal, [L.rBall * 0.84, L.rBall * 0.84], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: ballGroup
    });

    addAutoCollider(ballGroup, {
      name: 'col_bouncy_ball',
      type: 'sphere',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  if (L.hasPlayMat) {
    const matGroup = markNamedPart(makeGroup('play_mat_group'));
    animGroup.add(matGroup);

    const padGeo = makeLatheProfile([
      [0, 0],
      [L.rPad * 0.99, 0],
      [L.rPad, L.padH * 0.35],
      [L.rPad * 0.985, L.padH],
      [0, L.padH]
    ], lodSeg(32, 20));
    const padMesh = markNamedPart(makeMesh('play_mat_base', padGeo, matPlayBase));
    matGroup.add(padMesh);
    padGeo.dispose();

    const outerRimGeo = new THREE.TorusGeometry(L.rPad * 0.985, 0.016 * S, 8, lodSeg(32, 20));
    const outerRim = markNamedPart(makeMesh('play_mat_outer_rim', outerRimGeo, matPlayRim));
    outerRim.rotation.x = Math.PI / 2;
    outerRim.position.set(0, L.padH, 0);
    matGroup.add(outerRim);
    outerRimGeo.dispose();

    const innerRingGeo = new THREE.TorusGeometry(L.rPad * 0.72, 0.008 * S, 6, lodSeg(28, 18));
    const innerRing = makeMesh('play_mat_inner_ring', innerRingGeo, matJackTrim);
    innerRing.rotation.x = Math.PI / 2;
    innerRing.position.set(0, L.padH + 0.004 * S, 0);
    matGroup.add(innerRing);
    innerRingGeo.dispose();

    const studGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.026 * S, 0],
      [0.022 * S, 0.014 * S],
      [0, 0.018 * S]
    ], 10));
    for (let sIdx = 0; sIdx < 4; sIdx++) {
      const ang = (sIdx * Math.PI) / 2 + Math.PI / 4;
      const stud = makeMesh(`play_mat_stud_${sIdx + 1}`, studGeo, matJackTrim);
      stud.position.set(Math.cos(ang) * (L.rPad * 0.88), L.padH, Math.sin(ang) * (L.rPad * 0.88));
      matGroup.add(stud);
    }
    studGeo.dispose();

    const matRingDecal = makeCanvasDecal('mat_play_mat_ring_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = 'rgba(255, 246, 229, 0.85)';
      ctx2d.lineWidth = 10;
      ctx2d.setLineDash([24, 16]);
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.setLineDash([]);
      ctx2d.strokeStyle = 'rgba(255, 209, 102, 0.75)';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.24, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = 'rgba(255, 246, 229, 0.9)';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PLAY ZONE', cx, cy + w * 0.34, w * 0.54);
    }, { size: 512, clipCircle: true, roughness: 0.76, metalness: 0.02 });
    mountSurfaceDecal('play_mat_ring_decal', padMesh, matRingDecal, [L.rPad * 1.72, L.rPad * 1.72], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: matGroup
    });

    addAutoCollider(matGroup, {
      name: 'col_play_mat',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  addSocket('top_stack', animGroup, [L.jackOffX, L.hubCenterY + L.armLen * sinEl + L.rTip, L.jackOffZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.ballX, L.yBase, L.ballZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(jackGroup, {
    name: 'col_jack_body',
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