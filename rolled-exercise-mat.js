// Asset: rolled_exercise_mat | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Rolled dual-tone TPE exercise mat with spiral end-coils, cinch harness, smart LED clip & optional floor cradle.
export const meta = {
  id: 'rolled_exercise_mat',
  name: 'Rolled Exercise Mat',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'gym_equipment', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'yoga', 'exercise', 'mat', 'wellness', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the rolled mat for resting small towels, blocks, or studio accessories',
    carry_grip: 'Carry handle apex or top harness anchor for character grip or rack hanging'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sage_cork',
      options: ['sage_cork', 'cobalt_studio', 'coral_zen']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    matLength: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.56,
      max: 0.84,
      step: 0.04
    },
    hasCarryStrap: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCradleStand: {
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
      label: 'Studio Sage Mat',
      values: { colorway: 'sage_cork', accentColor: '', matLength: 0.68, hasCarryStrap: true, hasCradleStand: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Travel Roll Mat',
      values: { colorway: 'cobalt_studio', accentColor: '', matLength: 0.56, hasCarryStrap: false, hasCradleStand: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Pro Studio Mat',
      values: { colorway: 'coral_zen', accentColor: '', matLength: 0.84, hasCarryStrap: true, hasCradleStand: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Evening Recovery Mat',
      values: { colorway: 'cobalt_studio', accentColor: '#00E5FF', matLength: 0.72, hasCarryStrap: true, hasCradleStand: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Cradled Bare Mat',
      values: { colorway: 'coral_zen', accentColor: '#FF9E2C', matLength: 0.76, hasCarryStrap: false, hasCradleStand: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'hex_rubber_dumbbell_pair',
    'cork_yoga_block_set',
    'adjustable_weight_bench',
    'insulated_gym_water_bottle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sage_cork', 'cobalt_studio', 'coral_zen'], 'sage_cork');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const matLength = clamp(options.matLength, 0.56, 0.84, 0.68);
  const hasCarryStrap = options.hasCarryStrap !== undefined ? Boolean(options.hasCarryStrap) : true;
  const hasCradleStand = options.hasCradleStand !== undefined ? Boolean(options.hasCradleStand) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, matLength, hasCarryStrap, hasCradleStand, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    sage_cork:     { foam: '#5B8A72', inner: '#DCE5D5', strap: '#35403B', cork: '#B8895A', metal: '#D4A24C', dark: '#2E343B', glow: '#52F2B8' },
    cobalt_studio: { foam: '#2F6FD6', inner: '#D8E6FA', strap: '#2A313D', cork: '#9A6F46', metal: '#B8C4D0', dark: '#242933', glow: '#00E5FF' },
    coral_zen:     { foam: '#D6645B', inner: '#F7E3D4', strap: '#4A3936', cork: '#C49464', metal: '#E0B25A', dark: '#362D2E', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.sage_cork;
  const glowHex = resolveHex(accentColor, pal.glow);

  const lenX = matLength * S;
  const halfLen = lenX * 0.5;
  const rRoll = 0.088 * S;
  const rCore = 0.024 * S;
  const cradleLift = hasCradleStand ? 0.024 * S : 0;
  const matCenterY = rRoll + cradleLift;
  const strapX = lenX * 0.27;
  const strapArchH = 0.145 * S;
  const footH = 0.014 * S;

  const L = strictLayout({
    S, lenX, halfLen, rRoll, rCore, cradleLift, matCenterY, strapX, strapArchH, footH,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matFoam = makeMat('mat_mat_foam', 'primary_surface', {
    color: pal.foam, roughness: 0.84, metalness: 0.02, microKind: 'rubber', weathering: 'subtle'
  });
  const matInner = makeMat('mat_mat_inner', 'secondary_trim', {
    color: pal.inner, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matStrap = makeMat('mat_strap_web', 'cloth_accent', {
    color: pal.strap, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matCork = makeMat('mat_grip_cork', 'wood_natural', {
    color: pal.cork, roughness: 0.72, metalness: 0.02, microKind: 'cork'
  });
  const matMetal = makeMat('mat_hardware', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_dark_trim', 'metal_hardware', {
    color: pal.dark, roughness: 0.42, metalness: 0.36, hdrMetalness: 0.70
  });
  const matGlow = makeMat('mat_status_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sage_cork;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_mat_foam) matByName.mat_mat_foam.color.set(p.foam);
    if (matByName.mat_mat_inner) matByName.mat_mat_inner.color.set(p.inner);
    if (matByName.mat_strap_web) matByName.mat_strap_web.color.set(p.strap);
    if (matByName.mat_grip_cork) matByName.mat_grip_cork.color.set(p.cork);
    if (matByName.mat_hardware) matByName.mat_hardware.color.set(p.metal);
    if (matByName.mat_dark_trim) matByName.mat_dark_trim.color.set(p.dark);
    if (matByName.mat_status_glow) {
      matByName.mat_status_glow.color.set(g);
      setDayEmissive(matByName.mat_status_glow, g, 0.22);
      setNightEmissive(matByName.mat_status_glow, g, 1.45);
    }
  });

  // 1. Primary Rolled Foam Mat Body (watertight lathe oriented along X)
  const rollGeo = makeLatheProfile([
    [0, -L.halfLen],
    [L.rRoll - 0.008 * S, -L.halfLen],
    [L.rRoll, -L.halfLen + 0.008 * S],
    [L.rRoll * 1.006, 0],
    [L.rRoll, L.halfLen - 0.008 * S],
    [L.rRoll - 0.008 * S, L.halfLen],
    [0, L.halfLen]
  ], 24);
  const matOuter = markNamedPart(makeMesh('mat_roll_outer', rollGeo, matFoam));
  matOuter.rotation.z = -Math.PI * 0.5;
  matOuter.position.set(0, L.matCenterY, 0);
  animGroup.add(matOuter);
  rollGeo.dispose();

  const coreGeo = makeLatheProfile([
    [0, -L.halfLen - 0.001 * S],
    [L.rCore, -L.halfLen - 0.001 * S],
    [L.rCore, L.halfLen + 0.001 * S],
    [0, L.halfLen + 0.001 * S]
  ], 14);
  const matCore = markNamedPart(makeMesh('mat_roll_core', coreGeo, matInner));
  matCore.rotation.z = -Math.PI * 0.5;
  matCore.position.set(0, L.matCenterY, 0);
  animGroup.add(matCore);
  coreGeo.dispose();

  // Tucked outer mat overlap lip along front-lower +Z
  const lipAng = -0.36;
  const lipGeo = makeRoundedBox(L.lenX - 0.008 * S, 0.016 * S, 0.010 * S, 0.004 * S, 2, L.smoothness);
  const matLip = markNamedPart(makeMesh('mat_outer_lip', lipGeo, matFoam));
  matLip.position.set(0, L.matCenterY + Math.sin(lipAng) * (L.rRoll + 0.002 * S), Math.cos(lipAng) * (L.rRoll + 0.002 * S));
  matLip.rotation.x = -lipAng;
  animGroup.add(matLip);
  lipGeo.dispose();

  // Spiral end-cap foam coils & end-edge bevel rings on +X and -X
  const endRingGeo = new THREE.TorusGeometry(L.rRoll - 0.006 * S, 0.0045 * S, 8, 24);
  const guideBandGeo = new THREE.TorusGeometry(L.rRoll + 0.0012 * S, 0.0024 * S, 6, 24);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const xFace = sgn * (L.halfLen + 0.0012 * S);

    const outerPts = [];
    const innerPts = [];
    const steps = 28;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const th = 0.55 * Math.PI + t * 4.35 * Math.PI;
      const rO = L.rCore + 0.008 * S + t * (L.rRoll - 0.015 * S - L.rCore);
      const rI = Math.max(L.rCore * 0.65, rO - 0.0055 * S);
      outerPts.push([xFace, L.matCenterY + Math.sin(th) * rO, Math.cos(th) * rO]);
      innerPts.push([xFace - sgn * 0.0008 * S, L.matCenterY + Math.sin(th) * rI, Math.cos(th) * rI]);
    }
    const spiralOuterGeo = makeTaperedTube(outerPts, 0.0042 * S, 30, 6);
    const spiralInnerGeo = makeTaperedTube(innerPts, 0.0036 * S, 30, 6);
    animGroup.add(
      markNamedPart(makeMesh(`mat_spiral_coil_${tag}`, spiralOuterGeo, matFoam)),
      makeMesh(`mat_spiral_inner_${tag}`, spiralInnerGeo, matInner)
    );
    spiralOuterGeo.dispose();
    spiralInnerGeo.dispose();

    const endRing = makeMesh(`mat_end_bevel_${tag}`, endRingGeo, matInner);
    endRing.rotation.y = Math.PI * 0.5;
    endRing.position.set(sgn * (L.halfLen - 0.002 * S), L.matCenterY, 0);
    animGroup.add(endRing);

    const guideBand = makeMesh(`mat_grip_band_${tag}`, guideBandGeo, matInner);
    guideBand.rotation.y = Math.PI * 0.5;
    guideBand.position.set(sgn * (L.halfLen * 0.72), L.matCenterY, 0);
    animGroup.add(guideBand);
  }
  endRingGeo.dispose();
  guideBandGeo.dispose();

  // 2. Twin Cinch Straps, Buckles, D-Rings, Rivets & Rear Keepers
  const strapSegs = 28;
  const rStrap = L.rRoll + 0.0035 * S;
  const buckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.022 * S, -0.018 * S], [0.022 * S, -0.018 * S], [0.026 * S, 0.018 * S], [-0.026 * S, 0.018 * S]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.6));
  const dringGeo = new THREE.TorusGeometry(0.016 * S, 0.0042 * S, 8, 16);
  const tabGeo = makeRoundedBox(0.034 * S, 0.009 * S, 0.032 * S, 0.003 * S, 1, 2.5);
  const rivetGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);
  const keeperGeo = makeRoundedBox(0.032 * S, 0.026 * S, 0.010 * S, 0.003 * S, 1, 2.6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sx = sgn * L.strapX;

    const loopPts = [];
    for (let i = 0; i < strapSegs; i++) {
      const a = (i / strapSegs) * Math.PI * 2;
      loopPts.push([sx, L.matCenterY + Math.sin(a) * rStrap, Math.cos(a) * rStrap]);
    }
    const loopGeo = makeTaperedTube(loopPts, 0.0044 * S, strapSegs, 8, {
      closed: true, profile: 'strap', aspect: 3.1, normalHint: [1, 0, 0]
    });
    animGroup.add(markNamedPart(makeMesh(`cinch_strap_${tag}`, loopGeo, matStrap)));
    loopGeo.dispose();

    const buckle = markNamedPart(makeMesh(`cinch_buckle_${tag}`, buckleGeo, matDark));
    buckle.position.set(sx, L.matCenterY + 0.012 * S, L.rRoll + 0.008 * S);
    const latch = makeMesh(`cinch_latch_${tag}`, latchGeo, matMetal);
    latch.position.set(sx, L.matCenterY + 0.012 * S, L.rRoll + 0.012 * S);

    const tab = makeMesh(`cinch_tab_${tag}`, tabGeo, matCork);
    tab.position.set(sx, L.matCenterY + L.rRoll + 0.006 * S, 0);
    const dring = markNamedPart(makeMesh(`cinch_dring_${tag}`, dringGeo, matMetal));
    dring.position.set(sx, L.matCenterY + L.rRoll + 0.020 * S, 0);

    const rF = makeMesh(`cinch_rivet_${tag}_f`, rivetGeo, matMetal);
    rF.position.set(sx, L.matCenterY + L.rRoll + 0.010 * S, 0.010 * S);
    const rB = makeMesh(`cinch_rivet_${tag}_b`, rivetGeo, matMetal);
    rB.position.set(sx, L.matCenterY + L.rRoll + 0.010 * S, -0.010 * S);

    const keeper = makeMesh(`rear_keeper_${tag}`, keeperGeo, matCork);
    keeper.position.set(sx, L.matCenterY + 0.006 * S, -(L.rRoll + 0.007 * S));

    animGroup.add(buckle, latch, tab, dring, rF, rB, keeper);
  }
  buckleGeo.dispose(); latchGeo.dispose(); dringGeo.dispose();
  tabGeo.dispose(); rivetGeo.dispose(); keeperGeo.dispose();

  // Smart Posture/Timer LED Clip on front-right strap (asymmetric focal accent + nightMode)
  const puckGeo = makeLatheProfile([
    [0, 0], [0.019 * S, 0], [0.021 * S, 0.005 * S], [0.017 * S, 0.012 * S], [0, 0.012 * S]
  ], 16);
  const puck = markNamedPart(makeMesh('smart_puck_housing', puckGeo, matDark));
  puck.rotation.x = Math.PI * 0.5;
  puck.position.set(-L.strapX, L.matCenterY + 0.050 * S, L.rRoll * 0.84 + 0.006 * S);
  const puckLedGeo = new THREE.TorusGeometry(0.012 * S, 0.0026 * S, 8, 18);
  const puckLed = markNamedPart(makeMesh('smart_puck_led', puckLedGeo, matGlow, false));
  puckLed.position.set(-L.strapX, L.matCenterY + 0.050 * S, L.rRoll * 0.84 + 0.017 * S);
  animGroup.add(puck, puckLed);
  puckGeo.dispose();
  puckLedGeo.dispose();

  // Rear Stitched Care Tag & Canvas Decals (front brand badge + rear care label)
  const rearTagGeo = makeRoundedBox(0.072 * S, 0.036 * S, 0.008 * S, 0.002 * S, 1, 2.5);
  const rearTag = markNamedPart(makeMesh('rear_care_tag', rearTagGeo, matCork));
  rearTag.position.set(0, L.matCenterY + 0.005 * S, -(L.rRoll + 0.003 * S));
  animGroup.add(rearTag);
  rearTagGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_brand_badge_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.42, 22, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ZENFLOW PRO', w * 0.5, h * 0.80, w - 36);
  }, { width: 256, height: 128, roughness: 0.62, metalness: 0.04 });

  mountSurfaceDecal('mat_brand_decal', matOuter, matBrandDecal, [0.16 * S, 0.072 * S], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matCareDecal = makeCanvasDecal('mat_care_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EFE6D5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E5339';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#3B2D20';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TPE 6MM · NON-SLIP', w * 0.5, h * 0.45, w - 24);
    ctx2d.font = '14px sans-serif';
    ctx2d.fillText('WIPE CLEAN · AIR DRY', w * 0.5, h * 0.76, w - 24);
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.02 });

  mountSurfaceDecal('rear_tag_decal', rearTag, matCareDecal, [0.062 * S, 0.028 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Optional Overhead Carry Strap & Padded Cork Handle (structure knob #1)
  if (hasCarryStrap) {
    const yBase = L.matCenterY + L.rRoll + 0.022 * S;
    const yApex = yBase + L.strapArchH;
    const archPts = [];
    const archSegs = 22;
    for (let i = 0; i <= archSegs; i++) {
      const t = i / archSegs;
      const x = -L.strapX + t * (L.strapX * 2);
      const lift = Math.sin(t * Math.PI);
      const y = yBase + Math.pow(lift, 0.78) * L.strapArchH;
      archPts.push([x, y, 0]);
    }
    const archGeo = makeTaperedTube(archPts, 0.0042 * S, 24, 8, {
      profile: 'strap', aspect: 3.0, normalHint: [0, 0, 1]
    });
    animGroup.add(markNamedPart(makeMesh('carry_strap_arch', archGeo, matStrap)));
    archGeo.dispose();

    const padGeo = makeRoundedBox(0.13 * S, 0.022 * S, 0.036 * S, 0.008 * S, 2, L.smoothness);
    const pad = markNamedPart(makeMesh('carry_pad_sleeve', padGeo, matCork));
    pad.position.set(0, yApex, 0);
    animGroup.add(pad);
    padGeo.dispose();

    const collarGeo = makeRoundedBox(0.016 * S, 0.026 * S, 0.040 * S, 0.005 * S, 1, 2.6);
    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.028 * S, 0.014 * S, 0.004 * S, 1, 2.6));
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const col = makeMesh(`carry_pad_collar_${tag}`, collarGeo, matDark);
      col.position.set(sgn * 0.062 * S, yApex - 0.003 * S, 0);
      const clip = makeMesh(`carry_clip_${tag}`, clipGeo, matMetal);
      clip.position.set(sgn * L.strapX, yBase + 0.006 * S, 0);
      animGroup.add(col, clip);
    }
    collarGeo.dispose();
    clipGeo.dispose();

    // Asymmetric length-adjuster slider on +X leg of strap
    const sliderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.014 * S, 0.034 * S, 0.004 * S, 1, 2.6));
    const slider = makeMesh('carry_adjuster_slider', sliderGeo, matMetal);
    slider.position.set(L.strapX * 0.72, yBase + L.strapArchH * 0.62, 0);
    slider.rotation.z = -0.62;
    animGroup.add(slider);
    sliderGeo.dispose();
  }

  // 4. Optional Anti-Roll Floor Cradle Stand (structure knob #2)
  if (hasCradleStand) {
    const halfD = L.rRoll * 1.18;
    const rCup = L.rRoll - 0.002 * S;
    const vBot = L.footH * 0.7;
    const vTop = L.matCenterY - rCup * 0.22;
    const cupPts = [];
    const arcN = 10;
    const aStart = -0.22;
    const aEnd = -(Math.PI - 0.22);
    for (let i = 0; i <= arcN; i++) {
      const a = aStart + (i / arcN) * (aEnd - aStart);
      cupPts.push([Math.cos(a) * rCup, L.matCenterY + Math.sin(a) * rCup]);
    }
    const saddle2D = [
      [-halfD, vBot],
      [halfD, vBot],
      [halfD, vTop],
      ...cupPts,
      [-halfD, vTop]
    ];
    const saddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(saddle2D, 0.032 * S, 0.005 * S, {
      axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    const saddleX = L.lenX * 0.36;
    const footGeo = makeRoundedBox(0.044 * S, L.footH, 0.036 * S, 0.004 * S, 1, 2.6);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const saddle = markNamedPart(makeMesh(`cradle_saddle_${tag}`, saddleGeo, matCork));
      saddle.position.set(sgn * saddleX, 0, 0);
      animGroup.add(saddle);

      for (const sz of [-1, 1]) {
        const foot = makeMesh(`cradle_foot_${tag}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
        foot.position.set(sgn * saddleX, L.footH * 0.5, sz * (halfD - 0.018 * S));
        animGroup.add(foot);
      }
    }
    saddleGeo.dispose();
    footGeo.dispose();

    for (const sz of [-1, 1]) {
      const tz = sz * (halfD - 0.022 * S);
      makeStrutBetween(
        `cradle_tie_${sz > 0 ? 'f' : 'b'}`,
        [-saddleX, vBot + 0.016 * S, tz],
        [saddleX, vBot + 0.016 * S, tz],
        0.0075 * S,
        matMetal,
        { parent: animGroup, embed: 0.014 * S }
      );
    }
  }

  // 5. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.matCenterY + L.rRoll, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket(
    'carry_grip',
    animGroup,
    [0, L.matCenterY + L.rRoll + (hasCarryStrap ? L.strapArchH + 0.022 * S : 0.022 * S), 0],
    [0, 0, 0],
    { accepts: ['prop_small'], provides: 'pickup' }
  );
  addAutoCollider(animGroup, {
    name: 'col_exercise_mat',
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