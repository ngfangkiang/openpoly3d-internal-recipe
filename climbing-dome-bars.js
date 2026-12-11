// Asset: climbing_dome_bars | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Geodesic 2V-style playground climbing dome bars with molded rock grips, anchor flanges, optional safety pad & suspended cargo net.
export const meta = {
  id: 'climbing_dome_bars',
  name: 'Climbing Dome Bars',
  pack: 'school_campus',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'climbable_structure', 'playground_fixture', 'customizable_colorway'],
  sceneTags: ['playground', 'climbing', 'dome', 'bars', 'school', 'campus', 'geodesic', 'park'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    dome_crown: 'Top apex hub of the climbing dome for finials, flags, or perched props',
    interior_center: 'Center ground space inside the dome for seating or play props',
    front_entry: 'Front crawl-in arch entrance facing +Z at ground level'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_primary',
      options: ['classic_primary', 'forest_park', 'pastel_vinyl']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    domeRadius: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.20,
      max: 1.95,
      step: 0.15
    },
    hasSafetyPad: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCenterNet: {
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
      label: 'Classic Playground Dome',
      values: { colorway: 'classic_primary', accentColor: '', domeRadius: 1.55, hasSafetyPad: true, hasCenterNet: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Backyard Dome',
      values: { colorway: 'pastel_vinyl', accentColor: '', domeRadius: 1.20, hasSafetyPad: false, hasCenterNet: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Schoolyard Dome',
      values: { colorway: 'forest_park', accentColor: '', domeRadius: 1.95, hasSafetyPad: true, hasCenterNet: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Twilight Solar Dome',
      values: { colorway: 'classic_primary', accentColor: '#FF9E2C', domeRadius: 1.65, hasSafetyPad: true, hasCenterNet: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Turf Net Dome',
      values: { colorway: 'forest_park', accentColor: '#00E5FF', domeRadius: 1.50, hasSafetyPad: false, hasCenterNet: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'campus_playground_slide',
    'park_wooden_bench',
    'schoolyard_swing_set',
    'playground_spring_rider'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_primary', 'forest_park', 'pastel_vinyl'], 'classic_primary');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const domeRadius = clamp(options.domeRadius, 1.20, 1.95, 1.55);
  const hasSafetyPad = options.hasSafetyPad !== undefined ? Boolean(options.hasSafetyPad) : true;
  const hasCenterNet = options.hasCenterNet !== undefined ? Boolean(options.hasCenterNet) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, domeRadius, hasSafetyPad, hasCenterNet, nightMode, scale: scaleVal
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
    classic_primary: {
      barA: '#D64545', barB: '#2F6FD6', grip: '#F2B83B',
      hub: '#B8C4D0', pad: '#C46348', curb: '#8E959E',
      rope: '#E2C285', post: '#3A414A', glow: '#FF9E2C'
    },
    forest_park: {
      barA: '#3B8C5A', barB: '#9C6B3F', grip: '#E89B3C',
      hub: '#A6B2BE', pad: '#6E8B5B', curb: '#7A828E',
      rope: '#D8C29D', post: '#3E4A42', glow: '#FFF0A0'
    },
    pastel_vinyl: {
      barA: '#F26B7A', barB: '#49A6E8', grip: '#52C49B',
      hub: '#DDE4EC', pad: '#6C7A96', curb: '#B4BCC8',
      rope: '#FFF6E5', post: '#525964', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_primary;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const R = domeRadius * S;
  const domeH = domeRadius * 0.94 * S;
  const padH = hasSafetyPad ? 0.055 * S : 0.0;
  const footingH = hasSafetyPad ? 0.0 : 0.045 * S;
  const yBase = hasSafetyPad ? padH : footingH;
  const padR = R + 0.34 * S;
  const rBar = 0.024 * S;
  const rHub = 0.048 * S;
  const rGrip = 0.062 * S;
  const rRope = 0.014 * S;
  const L = strictLayout({
    S, R, domeH, padH, footingH, yBase, padR, rBar, rHub, rGrip, rRope,
    hasSafetyPad, hasCenterNet
  });

  const matBarA = makeMat('mat_dome_bar_a', 'primary_surface', {
    color: pal.barA, roughness: 0.36, metalness: 0.28, hdrMetalness: 0.56,
    weathering: roleProfile.weatheringPreset
  });
  const matBarB = makeMat('mat_dome_bar_b', 'secondary_trim', {
    color: pal.barB, roughness: 0.36, metalness: 0.28, hdrMetalness: 0.56,
    weathering: roleProfile.weatheringPreset
  });
  const matGrip = makeMat('mat_dome_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.62, metalness: 0.02, microKind: 'rubber'
  });
  const matHub = makeMat('mat_dome_hub', 'metal_hardware', {
    color: pal.hub, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
  });
  const matPad = makeMat('mat_dome_pad', 'stone_mineral', {
    color: pal.pad, roughness: 0.88, metalness: 0.0, microKind: 'rubber'
  });
  const matCurb = makeMat('mat_dome_curb', 'stone_mineral', {
    color: pal.curb, roughness: 0.90, metalness: 0.02, microKind: 'stone'
  });
  const matRope = makeMat('mat_dome_rope', 'wood_natural', {
    color: pal.rope, roughness: 0.82, metalness: 0.0, microKind: 'woven_basket'
  });
  const matPost = makeMat('mat_dome_post', 'metal_hardware', {
    color: pal.post, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82
  });
  const matGlow = makeMat('mat_dome_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_primary;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_dome_bar_a) matByName.mat_dome_bar_a.color.set(p.barA);
    if (matByName.mat_dome_bar_b) matByName.mat_dome_bar_b.color.set(p.barB);
    if (matByName.mat_dome_grip) matByName.mat_dome_grip.color.set(p.grip);
    if (matByName.mat_dome_hub) matByName.mat_dome_hub.color.set(p.hub);
    if (matByName.mat_dome_pad) matByName.mat_dome_pad.color.set(p.pad);
    if (matByName.mat_dome_curb) matByName.mat_dome_curb.color.set(p.curb);
    if (matByName.mat_dome_rope) matByName.mat_dome_rope.color.set(p.rope);
    if (matByName.mat_dome_post) matByName.mat_dome_post.color.set(p.post);
    if (matByName.mat_dome_glow) {
      matByName.mat_dome_glow.color.set(gHex);
      setDayEmissive(matByName.mat_dome_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_dome_glow, gHex, 1.45);
    }
  });

  const padGroup = makeGroup('dome_base_group');
  const domeGroup = makeGroup('dome_structure_group');
  animGroup.add(padGroup, domeGroup);

  const ring0 = [];
  const ring1 = [];
  const ring2 = [];
  const deg = Math.PI / 180;
  const rMid = L.R * Math.cos(34 * deg);
  const yMid = L.yBase + L.domeH * Math.sin(34 * deg);
  const rUp = L.R * Math.cos(64 * deg);
  const yUp = L.yBase + L.domeH * Math.sin(64 * deg);
  const apexPt = [0, L.yBase + L.domeH, 0];

  for (let i = 0; i < 10; i++) {
    const a0 = (i * 36 + 18) * deg;
    ring0.push([Math.sin(a0) * L.R, L.yBase + 0.032 * S, Math.cos(a0) * L.R]);
    const a1 = (i * 36) * deg;
    ring1.push([Math.sin(a1) * rMid, yMid, Math.cos(a1) * rMid]);
  }
  for (let k = 0; k < 5; k++) {
    const a2 = (k * 72 + 36) * deg;
    ring2.push([Math.sin(a2) * rUp, yUp, Math.cos(a2) * rUp]);
  }

  if (L.hasSafetyPad) {
    const padGeo = makeLatheProfile([
      [0, 0],
      [L.padR - 0.08 * S, 0],
      [L.padR - 0.06 * S, L.padH * 0.65],
      [L.padR - 0.09 * S, L.padH],
      [0, L.padH]
    ], lodSeg(28, 18));
    const padMesh = markNamedPart(makeMesh('dome_safety_pad', padGeo, matPad));
    padGroup.add(padMesh);
    padGeo.dispose();

    const curbGeo = makeLatheProfile([
      [L.padR - 0.085 * S, 0],
      [L.padR + 0.035 * S, 0],
      [L.padR + 0.035 * S, L.padH * 1.12],
      [L.padR - 0.005 * S, L.padH * 1.24],
      [L.padR - 0.075 * S, L.padH * 1.24],
      [L.padR - 0.085 * S, L.padH * 0.95],
      [L.padR - 0.085 * S, 0]
    ], lodSeg(28, 18));
    const curbMesh = markNamedPart(makeMesh('dome_safety_curb', curbGeo, matCurb));
    padGroup.add(curbMesh);
    curbGeo.dispose();

    const matPlayDecal = makeCanvasDecal('mat_dome_pad_decal', (ctx2d, w, h) => {
      const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
      ctx2d.fillStyle = '#E8A849';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#3B6EA8';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.72, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#FFF6E5';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.beginPath();
      for (let p = 0; p < 10; p++) {
        const ang = (p * Math.PI) / 5 - Math.PI * 0.5;
        const rr = p % 2 === 0 ? rad * 0.48 : rad * 0.22;
        const px = cx + Math.cos(ang) * rr;
        const py = cy + Math.sin(ang) * rr;
        if (p === 0) ctx2d.moveTo(px, py);
        else ctx2d.lineTo(px, py);
      }
      ctx2d.closePath();
      ctx2d.fill();
    }, { size: 256, clipCircle: true, roughness: 0.84, metalness: 0.0 });
    const decalDiam = Math.min(L.R * 0.92, (L.padR - 0.14 * S) * 1.45);
    mountSurfaceDecal('dome_pad_compass', padMesh, matPlayDecal, [decalDiam, decalDiam], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.005 * S,
      parent: padGroup
    });

    const signAng = 34 * deg;
    const sx = Math.sin(signAng) * (L.padR - 0.16 * S);
    const sz = Math.cos(signAng) * (L.padR - 0.16 * S);
    const postH = 0.72 * S;
    const postGeo = makeLatheProfile([
      [0, 0], [0.055 * S, 0], [0.055 * S, 0.025 * S],
      [0.024 * S, 0.035 * S], [0.022 * S, postH], [0, postH]
    ], lodSeg(10, 8));
    const signPost = markNamedPart(makeMesh('dome_sign_post', postGeo, matPost));
    signPost.position.set(sx, L.padH - 0.01 * S, sz);
    padGroup.add(signPost);
    postGeo.dispose();

    const plaqueW = 0.34 * S, plaqueH = 0.22 * S, plaqueD = 0.032 * S;
    const plaqueFrame = markNamedPart(makeMesh(
      'dome_sign_plaque',
      bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.012 * S, 2, 2.5)),
      matPost
    ));
    plaqueFrame.position.set(sx, L.padH + postH - 0.08 * S, sz);
    plaqueFrame.rotation.y = signAng;
    padGroup.add(plaqueFrame);

    const matSignDecal = makeCanvasDecal('mat_dome_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#2F6FD6';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#D64545';
      ctx2d.fillRect(16, 16, w - 32, 46);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CLIMBING DOME', w * 0.5, 40, w - 44);
      ctx2d.fillStyle = '#2E343E';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText('AGES 5 - 12', w * 0.5, 96, w - 44);
      ctx2d.font = '18px sans-serif';
      ctx2d.fillText('HOLD TWO HANDS', w * 0.5, 130, w - 44);
    }, { width: 256, height: 160, roughness: 0.42, metalness: 0.05 });
    mountSurfaceDecal('dome_sign_face', plaqueFrame, matSignDecal, [plaqueW * 0.88, plaqueH * 0.84], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: padGroup
    });

    const lampLensGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);
    const signLamp = makeMesh('dome_sign_solar_lamp', lampLensGeo, matGlow, false);
    signLamp.position.set(sx, L.padH + postH + 0.036 * S, sz);
    padGroup.add(signLamp);
    lampLensGeo.dispose();
  } else {
    const footPadGeo = makeLatheProfile([
      [0, 0], [0.11 * S, 0], [0.105 * S, L.footingH * 0.82],
      [0.088 * S, L.footingH], [0, L.footingH]
    ], lodSeg(10, 8));
    for (let i = 0; i < 10; i++) {
      const fMesh = makeMesh(`dome_footing_${i + 1}`, footPadGeo, matCurb);
      fMesh.position.set(ring0[i][0], 0, ring0[i][2]);
      padGroup.add(fMesh);
    }
    footPadGeo.dispose();
  }

  const flangeGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.068 * S, 0.018 * S],
    [0.044 * S, 0.024 * S], [0.040 * S, 0.052 * S], [0, 0.052 * S]
  ], lodSeg(10, 8));
  for (let i = 0; i < 10; i++) {
    const fl = makeMesh(`dome_anchor_flange_${i + 1}`, flangeGeo, matHub);
    fl.position.set(ring0[i][0], L.yBase - 0.006 * S, ring0[i][2]);
    domeGroup.add(fl);
  }
  flangeGeo.dispose();

  const barSeg = lodSeg(8, 6);
  const addStrut = (name, pA, pB, mat) => {
    makeStrutBetween(name, pA, pB, L.rBar, mat, {
      embed: 0.018 * S,
      radialSeg: barSeg,
      parent: domeGroup
    });
  };

  for (let i = 0; i < 10; i++) {
    const next = (i + 1) % 10;
    if (i !== 9) {
      addStrut(`dome_bar_base_${i + 1}`, ring0[i], ring0[next], i % 2 === 0 ? matBarA : matBarB);
    }
    addStrut(`dome_bar_mid_${i + 1}`, ring1[i], ring1[next], i % 2 === 0 ? matBarB : matBarA);
    const prev0 = (i + 9) % 10;
    addStrut(`dome_bar_diag_a_${i + 1}`, ring0[prev0], ring1[i], i % 2 === 0 ? matBarA : matBarB);
    addStrut(`dome_bar_diag_b_${i + 1}`, ring0[i], ring1[i], i % 2 === 0 ? matBarB : matBarA);
  }

  for (let k = 0; k < 5; k++) {
    const nextK = (k + 1) % 5;
    const iA = (2 * k) % 10;
    const iB = (2 * k + 1) % 10;
    const iC = (2 * k + 2) % 10;
    addStrut(`dome_bar_up_l_${k + 1}`, ring1[iA], ring2[k], matBarA);
    addStrut(`dome_bar_up_m_${k + 1}`, ring1[iB], ring2[k], matBarB);
    addStrut(`dome_bar_up_r_${k + 1}`, ring1[iC], ring2[k], matBarA);
    addStrut(`dome_bar_pent_${k + 1}`, ring2[k], ring2[nextK], matBarB);
    addStrut(`dome_bar_apex_${k + 1}`, ring2[k], apexPt, k % 2 === 0 ? matBarA : matBarB);
  }

  const hubGeo = new THREE.SphereGeometry(L.rHub, lodSeg(10, 8), lodSeg(8, 6));
  const gripGeoA = makeSmoothBlob(L.rGrip, { wSeg: 10, hSeg: 7, amp: 0.14, freq: 2.6, scaleX: 1.15, scaleY: 0.82, scaleZ: 0.65, seed: 11 });
  const gripGeoB = makeSmoothBlob(L.rGrip * 0.94, { wSeg: 10, hSeg: 7, amp: 0.16, freq: 2.9, scaleX: 0.92, scaleY: 1.08, scaleZ: 0.62, seed: 23 });

  const mountHubWithGrip = (prefix, pt, idx) => {
    const hub = makeMesh(`${prefix}_hub_${idx}`, hubGeo, matHub);
    hub.position.set(pt[0], pt[1], pt[2]);
    domeGroup.add(hub);

    const len = Math.hypot(pt[0], pt[1] - L.yBase, pt[2]) || 1;
    const nx = pt[0] / len;
    const ny = (pt[1] - L.yBase) / len;
    const nz = pt[2] / len;
    const grip = makeMesh(`${prefix}_grip_${idx}`, idx % 2 === 0 ? gripGeoA : gripGeoB, matGrip);
    grip.position.set(pt[0] + nx * (L.rHub * 0.72), pt[1] + ny * (L.rHub * 0.72), pt[2] + nz * (L.rHub * 0.72));
    grip.lookAt(pt[0] + nx * 2, pt[1] + ny * 2, pt[2] + nz * 2);
    grip.rotation.z += (idx % 3 - 1) * 0.35;
    domeGroup.add(grip);
  };

  for (let i = 0; i < 10; i++) mountHubWithGrip('dome_mid', ring1[i], i + 1);
  for (let k = 0; k < 5; k++) mountHubWithGrip('dome_up', ring2[k], k + 1);
  hubGeo.dispose(); gripGeoA.dispose(); gripGeoB.dispose();

  const apexCapGeo = makeLatheProfile([
    [0, -0.025 * S], [0.088 * S, -0.025 * S], [0.095 * S, 0.012 * S],
    [0.072 * S, 0.048 * S], [0.036 * S, 0.068 * S], [0, 0.072 * S]
  ], lodSeg(14, 10));
  const apexCap = markNamedPart(makeMesh('dome_apex_hub', apexCapGeo, matHub));
  apexCap.position.set(apexPt[0], apexPt[1], apexPt[2]);
  domeGroup.add(apexCap);
  apexCapGeo.dispose();

  const beaconRingGeo = new THREE.TorusGeometry(0.068 * S, 0.014 * S, 8, lodSeg(16, 12));
  const beaconRing = markNamedPart(makeMesh('dome_apex_beacon', beaconRingGeo, matGlow, false));
  beaconRing.rotation.x = Math.PI * 0.5;
  beaconRing.position.set(apexPt[0], apexPt[1] + 0.036 * S, apexPt[2]);
  domeGroup.add(beaconRing);
  beaconRingGeo.dispose();

  if (L.hasCenterNet) {
    const netY = yMid - 0.16 * S;
    const netCenterR = L.R * 0.24;
    const netMidR = L.R * 0.52;
    const centerRingGeo = new THREE.TorusGeometry(netCenterR, L.rRope * 1.15, 8, lodSeg(16, 12));
    const centerRing = markNamedPart(makeMesh('dome_net_center_ring', centerRingGeo, matRope));
    centerRing.rotation.x = Math.PI * 0.5;
    centerRing.position.set(0, netY - 0.06 * S, 0);
    domeGroup.add(centerRing);
    centerRingGeo.dispose();

    const outerPts = [];
    for (let k = 0; k < 5; k++) {
      const anchor = ring1[2 * k + 1];
      const ang = ((2 * k + 1) * 36) * deg;
      const midPt = [Math.sin(ang) * netMidR, netY - 0.02 * S, Math.cos(ang) * netMidR];
      const inPt = [Math.sin(ang) * netCenterR, netY - 0.06 * S, Math.cos(ang) * netCenterR];
      outerPts.push(midPt);
      const cableGeo = makeTaperedTube([anchor, midPt, inPt], L.rRope, lodSeg(10, 6), 6);
      const cable = makeMesh(`dome_net_cable_${k + 1}`, cableGeo, matRope);
      domeGroup.add(cable);
      cableGeo.dispose();
    }
    const webRingGeo = makeTaperedTube(outerPts, L.rRope * 0.92, lodSeg(18, 12), 6, { closed: true });
    const webRing = markNamedPart(makeMesh('dome_net_outer_ring', webRingGeo, matRope));
    domeGroup.add(webRing);
    webRingGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, 0], [0.028 * S, 0], [0.020 * S, 0.05 * S],
      [0.036 * S, 0.085 * S], [0.024 * S, 0.115 * S], [0, 0.125 * S]
    ], lodSeg(12, 8));
    const finial = markNamedPart(makeMesh('dome_crown_finial', finialGeo, matBarA));
    finial.position.set(apexPt[0], apexPt[1] + 0.056 * S, apexPt[2]);
    domeGroup.add(finial);
    finialGeo.dispose();
  }

  addSocket('dome_crown', animGroup, [0, apexPt[1] + (L.hasCenterNet ? 0.18 * S : 0.072 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_center', animGroup, [0, L.yBase, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'character_rider']
  });
  addSocket('front_entry', animGroup, [0, L.yBase, L.R + 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(domeGroup, {
    name: 'col_dome_bars',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (L.hasSafetyPad) {
    addAutoCollider(padGroup, {
      name: 'col_safety_pad',
      type: 'box',
      parentNode: animGroup,
      layer: 'terrain'
    });
  }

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