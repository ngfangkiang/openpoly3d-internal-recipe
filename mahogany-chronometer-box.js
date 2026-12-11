// Asset: mahogany_chronometer_box | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Marine chronometer in a hinged hollow mahogany box with brass gimbals, horological dial, and brass fittings.
// Rig: hinge_mechanism (lid_pivot at upper-rear rim) | Alignment: bottom-only | Forward: +Z

export const meta = {
  id: 'mahogany_chronometer_box',
  name: 'Mahogany Chronometer Box',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway', 'inspectable_dial'],
  sceneTags: ['chronometer', 'mahogany', 'nautical', 'brass', 'horology', 'retro_tech', 'box', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside chronometer cavity for compasses, sextant tokens, or small relics',
    top_stack: 'Top center of closed mahogany lid for stacking charts, magnifying glass, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_mahogany',
      options: ['royal_mahogany', 'ebony_admiralty', 'walnut_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.62,
      step: 0.02
    },
    hasWindingKeyAndPlaque: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.65,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Mahogany Open',
      values: { colorway: 'royal_mahogany', accentColor: '', boxWidth: 0.48, hasWindingKeyAndPlaque: true, openAmount: 0.65, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Closed Admiralty',
      values: { colorway: 'ebony_admiralty', accentColor: '', boxWidth: 0.38, hasWindingKeyAndPlaque: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Walnut Showcase',
      values: { colorway: 'walnut_brass', accentColor: '', boxWidth: 0.62, hasWindingKeyAndPlaque: true, openAmount: 0.85, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Night Watch Illuminated',
      values: { colorway: 'ebony_admiralty', accentColor: '#00E5FF', boxWidth: 0.50, hasWindingKeyAndPlaque: true, openAmount: 0.75, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Field Chronometer',
      values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', boxWidth: 0.56, hasWindingKeyAndPlaque: false, openAmount: 0.35, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'brass_marine_sextant',
    'antique_pocket_compass',
    'nautical_chart_scroll',
    'captains_oil_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_mahogany', 'ebony_admiralty', 'walnut_brass'], 'royal_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.38, 0.62, 0.48);
  const hasWindingKeyAndPlaque = options.hasWindingKeyAndPlaque !== undefined ? Boolean(options.hasWindingKeyAndPlaque) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasWindingKeyAndPlaque, openAmount, nightMode, scale: scaleVal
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
    royal_mahogany: {
      wood: '#7A3522',
      woodDark: '#4D1F14',
      velvet: '#1E5238',
      brass: '#D8A648',
      steel: '#2C425C',
      ivory: '#F5EBD6',
      lume: '#FF9E2C'
    },
    ebony_admiralty: {
      wood: '#332C2A',
      woodDark: '#211C1B',
      velvet: '#6E1E2B',
      brass: '#E2B857',
      steel: '#3A5372',
      ivory: '#EFE6D5',
      lume: '#00E5FF'
    },
    walnut_brass: {
      wood: '#8C5B36',
      woodDark: '#5C3920',
      velvet: '#1F3A56',
      brass: '#CFA049',
      steel: '#304354',
      ivory: '#F6EEDC',
      lume: '#52E5A8'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_mahogany;
  const lumeHex = resolveHex(accentColor, pal.lume);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const boxD = boxWidth * 0.94 * S;
  const wallT = 0.036 * S;
  const footH = 0.018 * S;
  const plinthH = 0.024 * S;
  const baseH = 0.22 * S;
  const baseBottomY = footH + plinthH;
  const baseTopY = baseBottomY + baseH;
  const recessDepth = baseH * 0.78;
  const cavityFloorY = baseTopY - recessDepth;
  const innerW = boxW - wallT * 2 - 0.008 * S;
  const innerD = boxD - wallT * 2 - 0.008 * S;
  const lidH = 0.096 * S;
  const lidCapH = 0.016 * S;
  const lidHingeY = baseTopY;
  const lidHingeZ = -boxD * 0.5;
  const rBowl = Math.min(innerW, innerD) * 0.345;
  const rGimbalRing = rBowl + 0.024 * S;
  const rBezel = rBowl * 0.96;
  const gimbalY = baseTopY - 0.032 * S;
  const bowlTopY = gimbalY + 0.036 * S;
  const dialY = bowlTopY + 0.003 * S;
  const smooth = clamp(roleProfile.smoothness, 2.15, 2.65, 2.35);

  const L = strictLayout({
    S, boxW, boxD, wallT, footH, plinthH, baseH, baseBottomY, baseTopY,
    recessDepth, cavityFloorY, innerW, innerD, lidH, lidCapH, lidHingeY, lidHingeZ,
    rBowl, rGimbalRing, rBezel, gimbalY, bowlTopY, dialY, smooth
  });

  const matWood = makeMat('mat_mahogany_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.62, metalness: 0.03, microTexture: true, microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_mahogany_trim', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.68, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matVelvet = makeMat('mat_baize_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_chronometer_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, microTexture: true, microKind: 'metal'
  });
  const matSteel = makeMat('mat_blued_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matIvory = makeMat('mat_ivory_inlay', 'primary_surface', {
    color: pal.ivory, roughness: 0.44, metalness: 0.02
  });
  const matGlass = makeMat('mat_crystal_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.26,
    depthWrite: false, side: THREE.FrontSide
  });
  const matLume = makeMat('mat_lume_accent', 'emissive_core', {
    color: lumeHex, roughness: 0.14, metalness: 0.12,
    emissive: lumeHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: lumeHex, dayEmissiveIntensity: 0.14,
    nightEmissive: lumeHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_mahogany;
    const lHex = rHex(applied.accentColor, p.lume);
    if (matByName.mat_mahogany_wood) matByName.mat_mahogany_wood.color.set(p.wood);
    if (matByName.mat_mahogany_trim) matByName.mat_mahogany_trim.color.set(p.woodDark);
    if (matByName.mat_baize_velvet) matByName.mat_baize_velvet.color.set(p.velvet);
    if (matByName.mat_chronometer_brass) matByName.mat_chronometer_brass.color.set(p.brass);
    if (matByName.mat_blued_steel) matByName.mat_blued_steel.color.set(p.steel);
    if (matByName.mat_ivory_inlay) matByName.mat_ivory_inlay.color.set(p.ivory);
    if (matByName.mat_lume_accent) {
      matByName.mat_lume_accent.color.set(lHex);
      setDayEmissive(matByName.mat_lume_accent, lHex, 0.14);
      setNightEmissive(matByName.mat_lume_accent, lHex, 1.35);
    }
  });

  // 1. Primary Base: Brass bun feet, stepped plinth molding, and hollow mahogany base shell
  const footGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.022 * S, L.footH * 0.45],
    [0.018 * S, L.footH],
    [0, L.footH]
  ], lodSeg(14, 10));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`box_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.boxW * 0.5 - 0.042 * S), 0, sz * (L.boxD * 0.5 - 0.042 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.boxW + 0.024 * S, L.plinthH, L.boxD + 0.024 * S, 0.008 * S, 2, L.smooth
  ));
  const plinthMesh = markNamedPart(makeMesh('box_plinth', plinthGeo, matWoodDark));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const baseGeo = makeRecessedPanel(
    L.boxW, L.baseH, L.boxD, L.wallT, L.recessDepth, 0.010 * S, { upAxis: '+y' }
  );
  const baseMesh = markNamedPart(makeMesh('chronometer_base', baseGeo, matWood));
  baseMesh.position.set(0, L.baseBottomY + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Interior baize velvet cushion liner (inset from cavity walls to prevent Z-fighting)
  const velvetPadH = 0.016 * S;
  const velvetGeo = makeRoundedBox(L.innerW, velvetPadH, L.innerD, 0.006 * S, 1, 2.2);
  const velvetMesh = markNamedPart(makeMesh('interior_velvet_liner', velvetGeo, matVelvet));
  velvetMesh.position.set(0, L.cavityFloorY + velvetPadH * 0.5 + 0.002 * S, 0);
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  const wellRingGeo = new THREE.TorusGeometry(L.rGimbalRing + 0.016 * S, 0.008 * S, lodSeg(8, 6), lodSeg(24, 16));
  const wellRing = makeMesh('interior_well_trim', wellRingGeo, matBrass);
  wellRing.rotation.x = Math.PI * 0.5;
  wellRing.position.set(0, L.cavityFloorY + velvetPadH + 0.004 * S, 0);
  animGroup.add(wellRing);
  wellRingGeo.dispose();

  // 2. Gimbal Mechanism & Brass Chronometer Bowl
  const gimbalRingGeo = bakeConvexEdgeHighlight(
    new THREE.TorusGeometry(L.rGimbalRing, 0.010 * S, lodSeg(10, 8), lodSeg(28, 18))
  );
  const gimbalRing = markNamedPart(makeMesh('brass_gimbal_ring', gimbalRingGeo, matBrass));
  gimbalRing.rotation.x = Math.PI * 0.5;
  gimbalRing.position.set(0, L.gimbalY, 0);
  animGroup.add(gimbalRing);
  gimbalRingGeo.dispose();

  const trunnionBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, 0.028 * S, 0.005 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const wallX = sx * (L.innerW * 0.5 + 0.004 * S);
    const block = makeMesh(`gimbal_mount_${sx > 0 ? 'l' : 'r'}`, trunnionBlockGeo, matBrass);
    block.position.set(sx * (L.innerW * 0.5 - 0.008 * S), L.gimbalY, 0);
    animGroup.add(block);

    makeStrutBetween(
      `gimbal_axis_x_${sx > 0 ? 'l' : 'r'}`,
      [wallX, L.gimbalY, 0],
      [sx * L.rGimbalRing, L.gimbalY, 0],
      0.0055 * S, matBrass, { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
    );
  }
  trunnionBlockGeo.dispose();

  for (const sz of [-1, 1]) {
    makeStrutBetween(
      `gimbal_axis_z_${sz > 0 ? 'f' : 'b'}`,
      [0, L.gimbalY, sz * L.rGimbalRing],
      [0, L.gimbalY, sz * L.rBowl],
      0.005 * S, matBrass, { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // Watertight brass chronometer bowl (closed lathe with [0, y0] & [0, y1] endpoints)
  const bowlH = 0.115 * S;
  const bowlBotY = L.bowlTopY - bowlH;
  const bowlGeo = makeLatheProfile([
    [0, 0],
    [L.rBowl * 0.52, 0],
    [L.rBowl * 0.88, bowlH * 0.24],
    [L.rBowl, bowlH * 0.55],
    [L.rBowl * 1.03, bowlH * 0.84],
    [L.rBezel, bowlH * 0.94],
    [L.rBezel * 0.92, bowlH],
    [0, bowlH]
  ], lodSeg(28, 18));
  const bowlMesh = markNamedPart(makeMesh('chronometer_bowl', bowlGeo, matBrass));
  bowlMesh.position.set(0, bowlBotY, 0);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  // Beveled brass bezel ring
  const bezelGeo = bakeConvexEdgeHighlight(
    new THREE.TorusGeometry(L.rBezel * 0.95, 0.011 * S, lodSeg(10, 8), lodSeg(28, 18))
  );
  const bezelMesh = markNamedPart(makeMesh('chronometer_bezel', bezelGeo, matBrass));
  bezelMesh.rotation.x = Math.PI * 0.5;
  bezelMesh.position.set(0, L.bowlTopY + 0.005 * S, 0);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  // 512px Circular Horological Chronometer Dial Decal
  const matDialDecal = makeCanvasDecal('mat_chronometer_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.48;

    const grad = ctx2d.createRadialGradient(cx, cy, rad * 0.08, cx, cy, rad);
    grad.addColorStop(0, '#FBF7EB');
    grad.addColorStop(0.84, '#EAE0C8');
    grad.addColorStop(1, '#CBB992');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    // Outer railway minute track
    ctx2d.strokeStyle = '#1E242B';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.94, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.87, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
      const isHour = i % 5 === 0;
      const r0 = rad * (isHour ? 0.84 : 0.875);
      const r1 = rad * 0.94;
      ctx2d.strokeStyle = '#1C222A';
      ctx2d.lineWidth = isHour ? 4.5 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.stroke();
    }

    // Roman numerals
    const romans = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    ctx2d.fillStyle = '#1A2028';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
      const rx = cx + Math.cos(a) * rad * 0.72;
      const ry = cy + Math.sin(a) * rad * 0.72;
      ctx2d.fillText(romans[i], rx, ry, 54);
    }

    // Upper Power Reserve (UP / DOWN 56h) sub-dial
    const subUpY = cy - rad * 0.34;
    const subR = rad * 0.19;
    ctx2d.fillStyle = '#F2EAD6';
    ctx2d.beginPath();
    ctx2d.arc(cx, subUpY, subR, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#333A44';
    ctx2d.lineWidth = 2.5;
    ctx2d.stroke();
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('UP', cx - subR * 0.48, subUpY, 32);
    ctx2d.fillText('DN', cx + subR * 0.48, subUpY, 32);
    ctx2d.strokeStyle = '#244A75';
    ctx2d.lineWidth = 3.5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, subUpY);
    ctx2d.lineTo(cx - subR * 0.55, subUpY - subR * 0.42);
    ctx2d.stroke();

    // Lower Seconds sub-dial
    const subDnY = cy + rad * 0.35;
    ctx2d.fillStyle = '#F2EAD6';
    ctx2d.beginPath();
    ctx2d.arc(cx, subDnY, subR * 1.08, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#333A44';
    ctx2d.lineWidth = 2.5;
    ctx2d.stroke();
    for (let s = 0; s < 12; s++) {
      const a = (s / 12) * Math.PI * 2 - Math.PI * 0.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * subR * 0.85, subDnY + Math.sin(a) * subR * 0.85);
      ctx2d.lineTo(cx + Math.cos(a) * subR * 1.06, subDnY + Math.sin(a) * subR * 1.06);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#A82626';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, subDnY);
    ctx2d.lineTo(cx + subR * 0.62, subDnY - subR * 0.38);
    ctx2d.stroke();

    // Center inscription
    ctx2d.fillStyle = '#262C34';
    ctx2d.font = 'bold 16px Georgia, serif';
    ctx2d.fillText('MARINE CHRONOMETER', cx, cy - rad * 0.08, rad * 1.1);
    ctx2d.font = '13px Georgia, serif';
    ctx2d.fillText('NO. 1842 · LONDON', cx, cy + rad * 0.08, rad * 0.95);
  }, {
    width: 512, height: 512, roughness: 0.34, metalness: 0.14, clipCircle: true
  });

  const dialDiam = L.rBezel * 1.72;
  mountSurfaceDecal('chronometer_dial_face', bowlMesh, matDialDecal, [dialDiam, dialDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // 3D Blued-steel clock hands & luminous quarter pips
  const handHourLen = L.rBezel * 0.48;
  const handMinLen = L.rBezel * 0.72;
  const handHourGeo = makeRoundedBox(0.008 * S, 0.003 * S, handHourLen, 0.0012 * S, 1, 2.2);
  const handHour = markNamedPart(makeMesh('clock_hand_hour', handHourGeo, matSteel, false));
  handHour.position.set(-handHourLen * 0.28, L.dialY + 0.005 * S, -handHourLen * 0.24);
  handHour.rotation.y = 0.78;
  animGroup.add(handHour);
  handHourGeo.dispose();

  const handMinGeo = makeRoundedBox(0.006 * S, 0.003 * S, handMinLen, 0.001 * S, 1, 2.2);
  const handMin = markNamedPart(makeMesh('clock_hand_minute', handMinGeo, matSteel, false));
  handMin.position.set(handMinLen * 0.30, L.dialY + 0.008 * S, -handMinLen * 0.22);
  handMin.rotation.y = -0.92;
  animGroup.add(handMin);
  handMinGeo.dispose();

  const centerCapGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.007 * S, 0.009 * S], [0, 0.011 * S]
  ], 10);
  const centerCap = makeMesh('clock_hand_cap', centerCapGeo, matBrass, false);
  centerCap.position.set(0, L.dialY + 0.002 * S, 0);
  animGroup.add(centerCap);
  centerCapGeo.dispose();

  // 4 tiny luminous cardinal pips on bezel rim (localized night accent <= 10%)
  const pipGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI * 0.5;
    const pip = makeMesh(`bezel_lume_pip_${i + 1}`, pipGeo, matLume, false);
    pip.position.set(Math.sin(ang) * L.rBezel * 0.88, L.bowlTopY + 0.010 * S, Math.cos(ang) * L.rBezel * 0.88);
    animGroup.add(pip);
  }
  pipGeo.dispose();

  // Domed glass crystal seated cleanly inside brass bezel
  const crystalGeo = makeLatheProfile([
    [0, 0.022 * S],
    [L.rBezel * 0.35, 0.020 * S],
    [L.rBezel * 0.72, 0.014 * S],
    [L.rBezel * 0.90, 0.005 * S],
    [L.rBezel * 0.90, 0],
    [0, 0]
  ], lodSeg(24, 16));
  const crystalMesh = markNamedPart(makeMesh('chronometer_crystal', crystalGeo, matGlass, false));
  crystalMesh.position.set(0, L.bowlTopY + 0.007 * S, 0);
  animGroup.add(crystalMesh);
  crystalGeo.dispose();

  // Brass gimbal lock thumb-screw at front-right corner of interior cavity
  const lockPostX = L.innerW * 0.39;
  const lockPostZ = L.innerD * 0.39;
  const lockKnobGeo = makeLatheProfile([
    [0, 0], [0.006 * S, 0], [0.006 * S, 0.028 * S], [0.014 * S, 0.032 * S], [0.014 * S, 0.042 * S], [0, 0.044 * S]
  ], 12);
  const lockKnob = makeMesh('gimbal_lock_screw', lockKnobGeo, matBrass);
  lockKnob.position.set(lockPostX, L.cavityFloorY + velvetPadH, lockPostZ);
  animGroup.add(lockKnob);
  lockKnobGeo.dispose();

  // 3. Exterior Brass Corner Brackets, Rivets, Side Carrying Handles, Front Escutcheon & Rear Hinges
  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.042 * S, 0.038 * S, 0.006 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cBot = makeMesh(`base_corner_bot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerCapGeo, matBrass);
      cBot.position.set(sx * (L.boxW * 0.5 - 0.013 * S), L.baseBottomY + 0.024 * S, sz * (L.boxD * 0.5 - 0.013 * S));
      animGroup.add(cBot);

      const cTop = makeMesh(`base_corner_top_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerCapGeo, matBrass);
      cTop.position.set(sx * (L.boxW * 0.5 - 0.013 * S), L.baseTopY - 0.024 * S, sz * (L.boxD * 0.5 - 0.013 * S));
      animGroup.add(cTop);

      const riv = makeMesh(`base_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.boxW * 0.5 - 0.010 * S), L.baseTopY - 0.024 * S, sz * (L.boxD * 0.5 + 0.007 * S));
      animGroup.add(riv);
    }

    // Sculpted side brass carrying handle (escutcheon plate + knuckle mounts + U-bail)
    const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.068 * S, 0.135 * S, 0.003 * S, 1, 2.4));
    const sidePlate = makeMesh(`side_handle_plate_${sx > 0 ? 'l' : 'r'}`, sidePlateGeo, matBrass);
    sidePlate.position.set(sx * (L.boxW * 0.5 + 0.004 * S), L.baseBottomY + L.baseH * 0.52, 0);
    animGroup.add(sidePlate);
    sidePlateGeo.dispose();

    const bailPts = [
      [sx * (L.boxW * 0.5 + 0.006 * S), L.baseBottomY + L.baseH * 0.58, -0.044 * S],
      [sx * (L.boxW * 0.5 + 0.024 * S), L.baseBottomY + L.baseH * 0.56, -0.042 * S],
      [sx * (L.boxW * 0.5 + 0.026 * S), L.baseBottomY + L.baseH * 0.42, -0.036 * S],
      [sx * (L.boxW * 0.5 + 0.026 * S), L.baseBottomY + L.baseH * 0.42, 0.036 * S],
      [sx * (L.boxW * 0.5 + 0.024 * S), L.baseBottomY + L.baseH * 0.56, 0.042 * S],
      [sx * (L.boxW * 0.5 + 0.006 * S), L.baseBottomY + L.baseH * 0.58, 0.044 * S]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.0065 * S, 16, 8);
    const bail = makeMesh(`side_handle_bail_${sx > 0 ? 'l' : 'r'}`, bailGeo, matBrass);
    animGroup.add(bail);
    bailGeo.dispose();
  }
  cornerCapGeo.dispose();

  // Front keyhole escutcheon, ivory diamond inlay & luminous lock jewel
  const escGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, 0.026 * S], [0.036 * S, 0.026 * S], [0.028 * S, -0.032 * S], [0, -0.046 * S], [-0.028 * S, -0.032 * S]],
    0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const escMesh = markNamedPart(makeMesh('front_lock_escutcheon', escGeo, matBrass));
  escMesh.position.set(0, L.baseTopY - 0.044 * S, L.boxD * 0.5 + 0.005 * S);
  animGroup.add(escMesh);
  escGeo.dispose();

  const ivoryDiamondGeo = makeBeveledExtrude(
    [[0, 0.016 * S], [0.011 * S, 0], [0, -0.018 * S], [-0.011 * S, 0]],
    0.006 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }
  );
  const ivoryDiamond = makeMesh('keyhole_ivory_inlay', ivoryDiamondGeo, matIvory);
  ivoryDiamond.position.set(0, L.baseTopY - 0.048 * S, L.boxD * 0.5 + 0.012 * S);
  animGroup.add(ivoryDiamond);
  ivoryDiamondGeo.dispose();

  const lockGem = makeMesh('front_lock_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0095 * S, 0))), matLume, false);
  lockGem.position.set(0, L.baseTopY - 0.026 * S, L.boxD * 0.5 + 0.016 * S);
  animGroup.add(lockGem);

  // Front brass nameplate decal
  const matFrontPlaque = makeCanvasDecal('mat_front_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#C9963A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4A3110';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#24180A';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHRONOMETER', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 64, roughness: 0.28, metalness: 0.45 });
  mountSurfaceDecal('front_brass_plaque', baseMesh, matFrontPlaque, [0.16 * S, 0.040 * S], {
    face: '+z',
    offsetUV: [0, -0.045 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back-3/4 detail: twin rear brass butt hinges (lower leaf + knuckle on animGroup) & serial plate
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.028 * S, 0.008 * S, 0.002 * S, 1, 2.4));
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.058 * S, 10);
  for (const sx of [-1, 1]) {
    const hx = sx * L.boxW * 0.30;
    const leafBot = makeMesh(`rear_hinge_bot_${sx > 0 ? 'l' : 'r'}`, hingeLeafGeo, matBrass);
    leafBot.position.set(hx, L.lidHingeY - 0.016 * S, L.lidHingeZ - 0.004 * S);
    animGroup.add(leafBot);

    const barrel = makeMesh(`rear_hinge_pin_${sx > 0 ? 'l' : 'r'}`, hingeBarrelGeo, matBrass);
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(barrel);
  }
  hingeBarrelGeo.dispose();

  const backBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.036 * S, 0.008 * S, 0.003 * S, 1, 2.4));
  const backBadge = makeMesh('rear_serial_plate', backBadgeGeo, matBrass);
  backBadge.position.set(0, L.baseBottomY + L.baseH * 0.48, -L.boxD * 0.5 - 0.004 * S);
  animGroup.add(backBadge);
  backBadgeGeo.dispose();

  // Optional structural toggle: Interior brass winding key + clip & corner strap bands
  if (hasWindingKeyAndPlaque) {
    const keyX = -L.innerW * 0.38;
    const keyZ = -L.innerD * 0.34;
    const keyShaftGeo = makeLatheProfile([
      [0, 0], [0.006 * S, 0], [0.005 * S, 0.048 * S], [0.009 * S, 0.054 * S], [0, 0.056 * S]
    ], 10);
    const keyShaft = markNamedPart(makeMesh('winding_key_shaft', keyShaftGeo, matBrass));
    keyShaft.position.set(keyX, L.cavityFloorY + velvetPadH + 0.004 * S, keyZ);
    animGroup.add(keyShaft);
    keyShaftGeo.dispose();

    const keyBowGeo = new THREE.TorusGeometry(0.013 * S, 0.004 * S, 8, 14);
    const keyBow = makeMesh('winding_key_bow', keyBowGeo, matBrass);
    keyBow.position.set(keyX, L.cavityFloorY + velvetPadH + 0.068 * S, keyZ);
    keyBow.rotation.y = 0.55;
    animGroup.add(keyBow);
    keyBowGeo.dispose();

    const keyClipGeo = makeRoundedBox(0.024 * S, 0.012 * S, 0.024 * S, 0.003 * S, 1, 2.2);
    const keyClip = makeMesh('winding_key_holder', keyClipGeo, matWoodDark);
    keyClip.position.set(keyX, L.cavityFloorY + velvetPadH + 0.006 * S, keyZ);
    animGroup.add(keyClip);
    keyClipGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.010 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.4));
    for (const sz of [-1, 1]) {
      const strap = makeMesh(`base_brass_band_${sz > 0 ? 'f' : 'b'}`, strapGeo, matBrass);
      strap.position.set(0, L.baseBottomY + 0.024 * S, sz * (L.boxD * 0.5 - 0.002 * S));
      animGroup.add(strap);
    }
    strapGeo.dispose();
  }

  // 4. Hinged Hollow Mahogany Lid (Zeroed Rest Pose on lid_pivot; openAmount sunk into lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidGeo = makeRecessedPanel(
    L.boxW, L.lidH, L.boxD, L.wallT, L.lidH * 0.72, 0.010 * S, { upAxis: '-y' }
  );
  const lidMesh = markNamedPart(makeMesh('chronometer_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.boxD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Stepped top crown molding (top-down silhouette polish, inset cleanly from lid perimeter)
  const lidCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.boxW - 0.044 * S, L.lidCapH, L.boxD - 0.044 * S, 0.007 * S, 2, L.smooth
  ));
  const lidCap = markNamedPart(makeMesh('lid_crown_cap', lidCapGeo, matWoodDark));
  lidCap.position.set(0, L.lidH + L.lidCapH * 0.5 - 0.002 * S, L.boxD * 0.5);
  lidOffset.add(lidCap);
  lidCapGeo.dispose();

  // Lid brass corner protectors, upper rear hinge leaves & front catch lip
  const lidCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.036 * S, 0.005 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lc = makeMesh(`lid_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lidCornerGeo, matBrass);
      lc.position.set(
        sx * (L.boxW * 0.5 - 0.012 * S),
        L.lidH - 0.014 * S,
        L.boxD * 0.5 + sz * (L.boxD * 0.5 - 0.012 * S)
      );
      lidOffset.add(lc);
    }

    const leafTop = makeMesh(`rear_hinge_top_${sx > 0 ? 'l' : 'r'}`, hingeLeafGeo, matBrass);
    leafTop.position.set(sx * L.boxW * 0.30, 0.016 * S, -0.004 * S);
    lidOffset.add(leafTop);
  }
  lidCornerGeo.dispose();
  hingeLeafGeo.dispose();
  rivetGeo.dispose();

  const lidHaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.4));
  const lidHasp = makeMesh('lid_front_catch', lidHaspGeo, matBrass);
  lidHasp.position.set(0, 0.010 * S, L.boxD + 0.006 * S);
  lidOffset.add(lidHasp);
  lidHaspGeo.dispose();

  // Interior lid velvet lining & Admiralty brass certificate plaque (visible when lid is open!)
  const lidLinerGeo = makeRoundedBox(L.innerW, 0.010 * S, L.innerD, 0.004 * S, 1, 2.2);
  const lidLiner = makeMesh('lid_interior_velvet', lidLinerGeo, matVelvet);
  lidLiner.position.set(0, L.lidH * 0.72, L.boxD * 0.5);
  lidOffset.add(lidLiner);
  lidLinerGeo.dispose();

  const matLidPlaque = makeCanvasDecal('mat_lid_certificate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D9AA4E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3E280D';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#1E1408';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ADMIRALTY PATTERN', w * 0.5, h * 0.36, w - 40);
    ctx2d.font = '18px Georgia, serif';
    ctx2d.fillText('CHRONOMETER · MK IV', w * 0.5, h * 0.68, w - 40);
  }, { width: 256, height: 128, roughness: 0.28, metalness: 0.42 });
  mountSurfaceDecal('lid_inner_plaque', lidLiner, matLidPlaque, [L.innerW * 0.56, L.innerD * 0.28], {
    face: '-y',
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  if (hasWindingKeyAndPlaque) {
    const topShieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.068 * S, 0.036 * S], [0.068 * S, 0.036 * S], [0.068 * S, -0.036 * S], [-0.068 * S, -0.036 * S]],
      0.008 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 1 }
    ));
    const topShield = markNamedPart(makeMesh('lid_top_cartouche', topShieldGeo, matBrass));
    topShield.position.set(0, L.lidH + L.lidCapH + 0.001 * S, L.boxD * 0.5);
    lidOffset.add(topShield);
    topShieldGeo.dispose();
  }

  // 5. Standard Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, L.baseTopY - 0.018 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidCapH, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_chronometer_box',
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