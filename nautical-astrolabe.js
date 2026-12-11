// Asset: nautical_astrolabe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Stylized mariner's brass astrolabe with rotating celestial rete, sighting alidade, and optional carved display cradle.
// Rig: handheld_showcase (ring_1_pivot rete, ring_2_pivot alidade, core_pivot celestial jewel) | Auto-bottom aligned.

export const meta = {
  id: 'nautical_astrolabe',
  name: 'Nautical Astrolabe',
  pack: 'loot_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'navigation_relic', 'customizable_colorway'],
  sceneTags: ['nautical', 'astrolabe', 'compass', 'pirate', 'navigation', 'loot', 'pickup', 'relic', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of astrolabe disc for character hand pickup or loot pedestal mounting',
    core_fx: 'Front celestial jewel hub for arcane shimmer or navigation glint VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_brass',
      options: ['royal_brass', 'oxidized_bronze', 'celestial_silver']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    discRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.15,
      min: 0.12,
      max: 0.18,
      step: 0.01
    },
    hasDisplayStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    alidadeAngleDeg: {
      type: 'number',
      group: 'state',
      default: 30,
      min: -60,
      max: 60,
      step: 15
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
      label: 'Royal Brass Astrolabe',
      values: { colorway: 'royal_brass', accentColor: '', discRadius: 0.15, hasDisplayStand: true, alidadeAngleDeg: 30, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Handheld Bronze Mariner',
      values: { colorway: 'oxidized_bronze', accentColor: '', discRadius: 0.12, hasDisplayStand: false, alidadeAngleDeg: 0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Admiral Chartmaster',
      values: { colorway: 'royal_brass', accentColor: '#FF9E2C', discRadius: 0.18, hasDisplayStand: true, alidadeAngleDeg: 45, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Starlit Celestial Astrolabe',
      values: { colorway: 'celestial_silver', accentColor: '#00E5FF', discRadius: 0.16, hasDisplayStand: true, alidadeAngleDeg: -30, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Silver Hanging Navigator',
      values: { colorway: 'celestial_silver', accentColor: '#FF3B6B', discRadius: 0.14, hasDisplayStand: false, alidadeAngleDeg: -45, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_spyglass_telescope',
    'captain_compass_rose',
    'rolled_nautical_star_chart',
    'mariner_oil_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_brass', 'oxidized_bronze', 'celestial_silver'], 'royal_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const discRadius = clamp(options.discRadius, 0.12, 0.18, 0.15);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const alidadeAngleDeg = clamp(options.alidadeAngleDeg, -60, 60, 30);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, discRadius, hasDisplayStand, alidadeAngleDeg, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    royal_brass:      { brass: '#D4A24C', trim: '#4A3A28', copper: '#D98548', wood: '#6E4226', velvet: '#243B55', gem: '#00E5FF' },
    oxidized_bronze:  { brass: '#9E8254', trim: '#3B4A45', copper: '#B57242', wood: '#5A3A24', velvet: '#2C423B', gem: '#FF9E2C' },
    celestial_silver: { brass: '#BCC7D4', trim: '#3E4756', copper: '#D4A24C', wood: '#4C362E', velvet: '#2F2B4D', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_brass;
  const gemHex = resolveHex(accentColor, pal.gem);

  const rDisc = discRadius * S;
  const rimW = 0.025 * S;
  const rInner = rDisc - rimW;
  const discThick = 0.026 * S;
  const discHalfZ = discThick * 0.5;
  const plateHalfZ = 0.006 * S;
  const reteZ = plateHalfZ + 0.009 * S;
  const alidadeZ = discHalfZ + 0.008 * S;
  const hubHalfZ = alidadeZ + 0.008 * S;
  const standW = rDisc * 1.65;
  const standD = 0.115 * S;
  const plinthH1 = 0.026 * S;
  const plinthH2 = 0.022 * S;
  const plinthTopY = plinthH1 + plinthH2;
  const plumbDrop = 0.056 * S;
  const discCenterY = hasDisplayStand ? (plinthTopY + rDisc + 0.042 * S) : (plumbDrop + rDisc + 0.012 * S);
  const rThumb = 0.032 * S;
  const rEcliptic = rInner * 0.56;
  const rPin = 0.014 * S;
  const rGem = 0.016 * S;

  const L = strictLayout({
    S, rDisc, rimW, rInner, discThick, discHalfZ, plateHalfZ,
    reteZ, alidadeZ, hubHalfZ, standW, standD, plinthH1, plinthH2, plinthTopY,
    plumbDrop, discCenterY, rThumb, rEcliptic, rPin, rGem
  });

  const matBrass = makeMat('mat_astrolabe_brass', 'primary_surface', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_astrolabe_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
  });
  const matCopper = makeMat('mat_astrolabe_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_astrolabe_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
  });
  const matVelvet = makeMat('mat_astrolabe_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_astrolabe_glass', 'glass_clear', {
    color: '#D8F3FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.30, side: THREE.FrontSide, depthWrite: false
  });
  const matGem = makeMat('mat_astrolabe_gem', 'emissive_core', {
    color: gemHex, roughness: 0.10, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDialFront = makeCanvasDecal('mat_astrolabe_front_dial', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.48;
    const grad = ctx2d.createRadialGradient(cx, cy, r * 0.06, cx, cy, r);
    grad.addColorStop(0, '#3C2D1B');
    grad.addColorStop(0.68, '#281E14');
    grad.addColorStop(1, '#1A140E');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    for (const frac of [0.96, 0.84, 0.62, 0.38]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r * frac, 0, Math.PI * 2);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = 'rgba(212, 162, 76, 0.55)';
    ctx2d.lineWidth = 2;
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      const r0 = i % 3 === 0 ? r * 0.84 : r * 0.90;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.96, cy + Math.sin(a) * r * 0.96);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = 'rgba(230, 184, 76, 0.45)';
    ctx2d.lineWidth = 2;
    for (const [oy, rad] of [[-0.22, 0.58], [-0.36, 0.42], [-0.48, 0.26]]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy + oy * r, rad * r, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.beginPath();
    ctx2d.moveTo(cx - r * 0.84, cy);
    ctx2d.lineTo(cx + r * 0.84, cy);
    ctx2d.moveTo(cx, cy - r * 0.84);
    ctx2d.lineTo(cx, cy + r * 0.84);
    ctx2d.stroke();

    ctx2d.fillStyle = '#F2D078';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('N', cx, cy - r * 0.72, 34);
    ctx2d.fillText('S', cx, cy + r * 0.74, 34);
    ctx2d.fillText('E', cx + r * 0.73, cy, 34);
    ctx2d.fillText('W', cx - r * 0.73, cy, 34);
  }, {
    size: 512, clipCircle: true, roughness: 0.34, metalness: 0.35,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: gemHex, nightEmissiveIntensity: 0.32, nightUseAccent: true
  });

  const matDialBack = makeCanvasDecal('mat_astrolabe_back_dial', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: '#231A12', primaryColor: '#D4A24C', accentColor: '#E6B84C', transparentBg: false
    });
  }, { size: 512, clipCircle: true, roughness: 0.36, metalness: 0.35 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_astrolabe_brass) matByName.mat_astrolabe_brass.color.set(p.brass);
    if (matByName.mat_astrolabe_trim) matByName.mat_astrolabe_trim.color.set(p.trim);
    if (matByName.mat_astrolabe_copper) matByName.mat_astrolabe_copper.color.set(p.copper);
    if (matByName.mat_astrolabe_wood) matByName.mat_astrolabe_wood.color.set(p.wood);
    if (matByName.mat_astrolabe_velvet) matByName.mat_astrolabe_velvet.color.set(p.velvet);
    if (matByName.mat_astrolabe_gem) {
      matByName.mat_astrolabe_gem.color.set(gHex);
      setDayEmissive(matByName.mat_astrolabe_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_astrolabe_gem, gHex, 1.45);
    }
    if (matByName.mat_astrolabe_front_dial) {
      setDayEmissive(matByName.mat_astrolabe_front_dial, '#000000', 0.0);
      setNightEmissive(matByName.mat_astrolabe_front_dial, gHex, 0.32);
    }
  });

  // 1. Primary Mater Plate & Chamfered Outer Limb Ring
  const plateGeo = makeLatheProfile([
    [0, -L.plateHalfZ], [L.rInner + 0.006 * S, -L.plateHalfZ],
    [L.rInner + 0.006 * S, L.plateHalfZ], [0, L.plateHalfZ]
  ], 28);
  const materPlate = markNamedPart(makeMesh('astrolabe_mater_plate', plateGeo, matTrim));
  materPlate.rotation.x = Math.PI * 0.5;
  materPlate.position.set(0, L.discCenterY, 0);
  animGroup.add(materPlate);
  plateGeo.dispose();

  const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rInner, -L.discHalfZ + 0.003 * S], [L.rInner + 0.003 * S, -L.discHalfZ],
    [L.rDisc - 0.004 * S, -L.discHalfZ], [L.rDisc, -L.discHalfZ + 0.004 * S],
    [L.rDisc, L.discHalfZ - 0.004 * S], [L.rDisc - 0.004 * S, L.discHalfZ],
    [L.rInner + 0.003 * S, L.discHalfZ], [L.rInner, L.discHalfZ - 0.003 * S],
    [L.rInner, -L.discHalfZ + 0.003 * S]
  ], 32));
  const materRim = markNamedPart(makeMesh('astrolabe_mater_rim', rimGeo, matBrass));
  materRim.rotation.x = Math.PI * 0.5;
  materRim.position.set(0, L.discCenterY, 0);
  animGroup.add(materRim);
  rimGeo.dispose();

  const dialDiam = L.rInner * 1.82;
  mountSurfaceDecal('astrolabe_front_tympan', materPlate, matDialFront, [dialDiam, dialDiam], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0032 * S, parent: animGroup
  });
  mountSurfaceDecal('astrolabe_back_compass', materPlate, matDialBack, [dialDiam, dialDiam], {
    face: '-z', shape: 'circle', surfaceOffset: 0.0032 * S, parent: animGroup
  });

  // 8 Cardinal & Intercardinal Rim Lugs & Rivets
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.018 * S, L.discThick + 0.006 * S, 0.004 * S, 1, 2.6));
  const studGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const isCard = i % 2 === 0;
    const rPos = isCard ? (L.rDisc - 0.002 * S) : (L.rDisc - L.rimW * 0.45);
    if (isCard) {
      const lug = makeMesh(`astrolabe_rim_lug_${i + 1}`, lugGeo, matCopper);
      lug.position.set(Math.cos(a) * rPos, L.discCenterY + Math.sin(a) * rPos, 0);
      lug.rotation.z = a;
      animGroup.add(lug);
    } else {
      for (const sz of [-1, 1]) {
        const stud = makeMesh(`astrolabe_rim_stud_${i}_${sz > 0 ? 'f' : 'b'}`, studGeo, matCopper);
        stud.position.set(Math.cos(a) * rPos, L.discCenterY + Math.sin(a) * rPos, sz * (L.discHalfZ + 0.002 * S));
        animGroup.add(stud);
      }
    }
  }
  lugGeo.dispose();
  studGeo.dispose();

  // 2. Top Suspension Throne (Kursi), Shackle & Thumb Ring
  const throneBaseY = L.discCenterY + L.rDisc - 0.010 * S;
  const throneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.048 * S, 0], [-0.036 * S, 0.022 * S], [-0.018 * S, 0.036 * S],
    [0, 0.050 * S], [0.018 * S, 0.036 * S], [0.036 * S, 0.022 * S], [0.048 * S, 0]
  ], 0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }));
  const throneMesh = markNamedPart(makeMesh('astrolabe_throne_kursi', throneGeo, matBrass));
  throneMesh.position.set(0, throneBaseY, 0);
  animGroup.add(throneMesh);
  throneGeo.dispose();

  const throneBossGeo = new THREE.SphereGeometry(0.009 * S, 10, 8);
  for (const sz of [-1, 1]) {
    const boss = makeMesh(`astrolabe_throne_boss_${sz > 0 ? 'f' : 'b'}`, throneBossGeo, matCopper);
    boss.position.set(0, throneBaseY + 0.022 * S, sz * 0.010 * S);
    animGroup.add(boss);
  }
  throneBossGeo.dispose();

  const shackleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.030 * S, 0.024 * S, 0.004 * S, 1, 2.5));
  const shackle = markNamedPart(makeMesh('astrolabe_shackle', shackleGeo, matTrim));
  shackle.position.set(0, throneBaseY + 0.056 * S, 0);
  animGroup.add(shackle);
  shackleGeo.dispose();

  const thumbRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rThumb, 0.0068 * S, 10, 24));
  const thumbRing = markNamedPart(makeMesh('astrolabe_thumb_ring', thumbRingGeo, matBrass));
  thumbRing.position.set(0, throneBaseY + 0.066 * S + L.rThumb, 0);
  animGroup.add(thumbRing);
  thumbRingGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0.0065 * S, -0.012 * S], [0.0105 * S, -0.008 * S],
    [0.0105 * S, 0.008 * S], [0.0065 * S, 0.012 * S]
  ], 12);
  const thumbGrip = makeMesh('astrolabe_thumb_collar', collarGeo, matWood);
  thumbGrip.rotation.z = Math.PI * 0.5;
  thumbGrip.position.set(0, throneBaseY + 0.066 * S + L.rThumb * 2.0, 0);
  animGroup.add(thumbGrip);
  collarGeo.dispose();

  // 3. Rotating Celestial Rete (ring_1_pivot)
  const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.discCenterY, L.reteZ], {
    role: 'celestial_rete',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 6, spinAxis: 'z' }
  }));

  const reteOuterGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rInner * 0.90, 0.0052 * S, 8, 28));
  ring1Pivot.add(markNamedPart(makeMesh('astrolabe_rete_outer_ring', reteOuterGeo, matBrass)));
  reteOuterGeo.dispose();

  const eclipticOffY = 0.018 * S;
  const eclipticGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rEcliptic, 0.0062 * S, 8, 24));
  const eclipticMesh = markNamedPart(makeMesh('astrolabe_ecliptic_ring', eclipticGeo, matCopper));
  eclipticMesh.position.set(0, eclipticOffY, 0.001 * S);
  ring1Pivot.add(eclipticMesh);
  eclipticGeo.dispose();

  const strutAngles = [0.25, 0.75, 1.25, 1.75];
  for (let i = 0; i < strutAngles.length; i++) {
    const a = strutAngles[i] * Math.PI;
    const pA = [Math.cos(a) * L.rInner * 0.89, Math.sin(a) * L.rInner * 0.89, 0];
    const pB = [Math.cos(a) * L.rEcliptic, eclipticOffY + Math.sin(a) * L.rEcliptic, 0.001 * S];
    makeStrutBetween(`astrolabe_rete_strut_${i + 1}`, pA, pB, 0.0042 * S, matBrass, {
      embed: 0.004 * S, radialSeg: 8, parent: ring1Pivot
    });
  }

  const pointerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.007 * S, 0], [0.007 * S, 0], [0.003 * S, 0.018 * S], [0, 0.032 * S], [-0.003 * S, 0.018 * S]
  ], 0.0045 * S, 0.0012 * S, { axis: 'z', bevelSegments: 1 }));
  const starPtrSpecs = [
    [0.12, L.rInner * 0.88, 0],
    [0.68, L.rInner * 0.88, 0],
    [1.18, L.rInner * 0.88, 0],
    [1.62, L.rInner * 0.88, 0],
    [0.92, L.rEcliptic, eclipticOffY]
  ];
  for (let i = 0; i < starPtrSpecs.length; i++) {
    const [angFrac, radBase, oy] = starPtrSpecs[i];
    const a = angFrac * Math.PI;
    const ptr = makeMesh(`astrolabe_star_pointer_${i + 1}`, pointerGeo, matCopper);
    ptr.position.set(Math.cos(a) * radBase, oy + Math.sin(a) * radBase, 0.0015 * S);
    ptr.rotation.z = a + Math.PI * 0.5;
    ring1Pivot.add(ptr);
  }
  pointerGeo.dispose();

  // 4. Rotating Alidade Sighting Rule (ring_2_pivot + preview angle offset)
  const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.discCenterY, L.alidadeZ], {
    role: 'alidade_rule',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const alidadeOffset = makeOffsetGroup(ring2Pivot, 'alidade_angle_offset', {
    rot: [0, 0, (alidadeAngleDeg * Math.PI) / 180]
  });

  const ruleHalfLen = L.rDisc * 0.96;
  const alidadeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-ruleHalfLen, 0], [-ruleHalfLen + 0.022 * S, 0.012 * S], [-0.022 * S, 0.015 * S],
    [0, 0.022 * S], [0.022 * S, 0.015 * S], [ruleHalfLen - 0.022 * S, 0.012 * S],
    [ruleHalfLen, 0], [ruleHalfLen - 0.022 * S, -0.012 * S], [0.022 * S, -0.015 * S],
    [0, -0.022 * S], [-0.022 * S, -0.015 * S], [-ruleHalfLen + 0.022 * S, -0.012 * S]
  ], 0.0075 * S, 0.0018 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }));
  alidadeOffset.add(markNamedPart(makeMesh('astrolabe_alidade_front', alidadeGeo, matBrass)));

  const rearRule = makeMesh('astrolabe_alidade_rear', alidadeGeo, matBrass);
  rearRule.position.set(0, 0, -L.alidadeZ * 2.0);
  alidadeOffset.add(rearRule);
  alidadeGeo.dispose();

  const vaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.026 * S, 0.026 * S, 0.002 * S, 1, 2.4));
  const sightCollarGeo = new THREE.TorusGeometry(0.0055 * S, 0.0018 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const vane = makeMesh(`astrolabe_sight_vane_${sx > 0 ? 'l' : 'r'}`, vaneGeo, matCopper);
    vane.position.set(sx * L.rInner * 0.62, 0, 0.014 * S);
    alidadeOffset.add(vane);

    const collar = makeMesh(`astrolabe_sight_pinhole_${sx > 0 ? 'l' : 'r'}`, sightCollarGeo, matTrim);
    collar.rotation.y = Math.PI * 0.5;
    collar.position.set(sx * L.rInner * 0.62, 0.004 * S, 0.017 * S);
    alidadeOffset.add(collar);
  }
  vaneGeo.dispose();
  sightCollarGeo.dispose();

  // 5. Central Celestial Hub & Glowing Core Jewel (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.discCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'z' }
  }));

  const pinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.hubHalfZ], [L.rPin * 1.15, -L.hubHalfZ], [L.rPin * 1.35, -L.alidadeZ],
    [L.rPin * 0.75, -L.alidadeZ + 0.004 * S], [L.rPin * 0.75, L.alidadeZ - 0.004 * S],
    [L.rPin * 1.35, L.alidadeZ], [L.rPin * 1.15, L.hubHalfZ], [0, L.hubHalfZ]
  ], 16));
  const pinMesh = markNamedPart(makeMesh('astrolabe_center_pin', pinGeo, matCopper));
  pinMesh.rotation.x = Math.PI * 0.5;
  corePivot.add(pinMesh);
  pinGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  const frontGem = markNamedPart(makeMesh('astrolabe_core_gem_front', gemGeo, matGem, false));
  frontGem.position.set(0, 0, L.hubHalfZ + 0.003 * S);
  frontGem.scale.set(1.0, 1.0, 0.65);
  corePivot.add(frontGem);

  const rearGem = makeMesh('astrolabe_core_gem_rear', gemGeo, matGem, false);
  rearGem.position.set(0, 0, -(L.hubHalfZ + 0.002 * S));
  rearGem.scale.set(0.75, 0.75, 0.50);
  corePivot.add(rearGem);
  gemGeo.dispose();

  const lensGeo = new THREE.SphereGeometry(L.rGem * 1.24, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.52);
  const lensMesh = makeMesh('astrolabe_core_crystal_lens', lensGeo, matGlass, false);
  lensMesh.rotation.x = Math.PI * 0.5;
  lensMesh.position.set(0, 0, L.hubHalfZ - 0.002 * S);
  corePivot.add(lensMesh);
  lensGeo.dispose();

  // 6. Structure Toggle: Carved Display Cradle vs Mariner's Plumb-Bob Finial
  if (hasDisplayStand) {
    const basePlinthGeo = makeRoundedBox(L.standW, L.plinthH1, L.standD, 0.008 * S, 2, 2.5, 0.94);
    const basePlinth = markNamedPart(makeMesh('astrolabe_stand_base', basePlinthGeo, matWood));
    basePlinth.position.set(0, L.plinthH1 * 0.5, 0);
    animGroup.add(basePlinth);
    basePlinthGeo.dispose();

    const deckGeo = makeRoundedBox(L.standW * 0.84, L.plinthH2, L.standD * 0.82, 0.006 * S, 2, 2.5, 0.92);
    const deckMesh = markNamedPart(makeMesh('astrolabe_stand_deck', deckGeo, matWood));
    deckMesh.position.set(0, L.plinthH1 + L.plinthH2 * 0.5, 0);
    animGroup.add(deckMesh);
    deckGeo.dispose();

    const padGeo = makeRoundedBox(L.standW * 0.68, 0.008 * S, L.standD * 0.62, 0.003 * S, 1, 2.4);
    const padMesh = makeMesh('astrolabe_stand_velvet_pad', padGeo, matVelvet);
    padMesh.position.set(0, L.plinthTopY + 0.002 * S, 0);
    animGroup.add(padMesh);
    padGeo.dispose();

    const collarBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.018 * S, 0], [0.015 * S, 0.014 * S], [0.010 * S, 0.020 * S], [0, 0.020 * S]
    ], 14));
    const claspAng = 0.58;
    for (const sx of [-1, 1]) {
      const footX = sx * L.standW * 0.30;
      const claspX = sx * Math.sin(claspAng) * (L.rDisc - 0.006 * S);
      const claspY = L.discCenterY - Math.cos(claspAng) * (L.rDisc - 0.006 * S);

      const collarBase = makeMesh(`astrolabe_cradle_socket_${sx > 0 ? 'l' : 'r'}`, collarBaseGeo, matBrass);
      collarBase.position.set(footX, L.plinthTopY - 0.004 * S, 0);
      animGroup.add(collarBase);

      const armPts = [
        [footX, L.plinthTopY - 0.008 * S, 0],
        [footX * 1.04, L.plinthTopY + (claspY - L.plinthTopY) * 0.48, 0],
        [claspX, claspY, 0]
      ];
      const armGeo = makeTaperedTube(armPts, [0.0085 * S, 0.0072 * S, 0.0082 * S], 12, 8);
      animGroup.add(makeMesh(`astrolabe_cradle_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matBrass));
      armGeo.dispose();
    }
    collarBaseGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW * 0.36, L.plinthH1 * 0.62, 0.008 * S, 0.002 * S, 1, 2.5));
    const plaque = makeMesh('astrolabe_stand_plaque', plaqueGeo, matCopper);
    plaque.position.set(0, L.plinthH1 * 0.52, L.standD * 0.5 + 0.001 * S);
    animGroup.add(plaque);
    plaqueGeo.dispose();
  } else {
    const plumbTopY = L.discCenterY - L.rDisc + 0.008 * S;
    const plumbGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, plumbTopY - L.plumbDrop], [0.006 * S, plumbTopY - L.plumbDrop + 0.012 * S],
      [0.018 * S, plumbTopY - L.plumbDrop * 0.42], [0.012 * S, plumbTopY - 0.012 * S],
      [0.007 * S, plumbTopY], [0, plumbTopY]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('astrolabe_plumb_bob', plumbGeo, matBrass)));
    plumbGeo.dispose();

    const plumbCollarGeo = makeLatheProfile([
      [0, plumbTopY - L.plumbDrop * 0.56], [0.020 * S, plumbTopY - L.plumbDrop * 0.56],
      [0.020 * S, plumbTopY - L.plumbDrop * 0.36], [0, plumbTopY - L.plumbDrop * 0.36]
    ], 14);
    animGroup.add(makeMesh('astrolabe_plumb_wood_band', plumbCollarGeo, matWood));
    plumbCollarGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.discCenterY, 0], [0, 0, 0], { provides: 'pickup' });
  addSocket('core_fx', corePivot, [0, 0, L.hubHalfZ + 0.014 * S], [0, 0, 0], { accepts: ['vfx_status'] });
  addAutoCollider(animGroup, {
    name: 'col_astrolabe_main',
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