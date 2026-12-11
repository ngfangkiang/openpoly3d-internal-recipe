// Asset: velvet_stanchion_rope | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'velvet_stanchion_rope',
  name: 'Velvet Stanchion Rope',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crowd_barrier', 'modular_chain', 'customizable_colorway'],
  sceneTags: ['museum', 'gallery', 'vip', 'stanchion', 'velvet_rope', 'red_carpet', 'barrier'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    snap_left: 'Outer left eyelet ring for chaining an adjacent velvet stanchion rope',
    snap_right: 'Outer right eyelet ring for chaining an adjacent velvet stanchion rope',
    front_entry: 'Floor-level front entry point centered before the velvet barrier'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_crimson',
      options: ['royal_crimson', 'museum_sapphire', 'opera_emerald']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spanWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.50,
      min: 1.10,
      max: 1.90,
      step: 0.10
    },
    hasSignTopper: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDoubleRope: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Crimson VIP Barrier',
      values: { colorway: 'royal_crimson', accentColor: '', spanWidth: 1.50, hasSignTopper: true, hasDoubleRope: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Gallery Rope',
      values: { colorway: 'museum_sapphire', accentColor: '', spanWidth: 1.10, hasSignTopper: false, hasDoubleRope: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Double Opera Barrier',
      values: { colorway: 'opera_emerald', accentColor: '', spanWidth: 1.90, hasSignTopper: true, hasDoubleRope: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Evening Gala Uplight',
      values: { colorway: 'royal_crimson', accentColor: '#FF9E2C', spanWidth: 1.50, hasSignTopper: true, hasDoubleRope: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Double Sapphire Span',
      values: { colorway: 'museum_sapphire', accentColor: '#00E5FF', spanWidth: 1.70, hasSignTopper: false, hasDoubleRope: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'museum_glass_vitrine',
    'red_carpet_runner',
    'gallery_wall_frame',
    'marble_exhibit_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeLatheProfile, makeTaperedTube,
    makeRoundedBox, makeRecessedPanel, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_crimson', 'museum_sapphire', 'opera_emerald'], 'royal_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spanWidth = clamp(options.spanWidth, 1.10, 1.90, 1.50);
  const hasSignTopper = options.hasSignTopper !== undefined ? Boolean(options.hasSignTopper) : true;
  const hasDoubleRope = Boolean(options.hasDoubleRope);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, spanWidth, hasSignTopper, hasDoubleRope, nightMode, scale: S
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
    royal_crimson:   { velvet: '#9E1B32', metal: '#D4A24C', dark: '#2E2628', rubber: '#222024', glow: '#FF9E2C' },
    museum_sapphire: { velvet: '#1F4280', metal: '#C4CFD9', dark: '#27303D', rubber: '#23272E', glow: '#7DD3FC' },
    opera_emerald:   { velvet: '#1D5E44', metal: '#DFB968', dark: '#24302B', rubber: '#202422', glow: '#FFD166' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);
  const velvetHex = resolveHex(accentColor, pal.velvet);

  const halfSpan = spanWidth * 0.5 * S;
  const postH = 0.94 * S;
  const baseH = 0.088 * S;
  const rBase = 0.165 * S;
  const rPole = 0.027 * S;
  const rCollar = 0.044 * S;
  const rEyelet = 0.022 * S;
  const rFinial = 0.046 * S;
  const rRope = 0.024 * S;
  const rFerrule = 0.029 * S;
  const ropeAttachY = 0.805 * S;
  const ropeLowY = 0.485 * S;
  const ropeSag = clamp(spanWidth * 0.18, 0.18, 0.34, 0.27) * S;
  const ropeLowSag = ropeSag * 0.72;
  const signW = 0.30 * S;
  const signH = 0.21 * S;
  const signD = 0.028 * S;

  const L = strictLayout({
    S, halfSpan, postH, baseH, rBase, rPole, rCollar, rEyelet, rFinial,
    rRope, rFerrule, ropeAttachY, ropeLowY, ropeSag, ropeLowSag,
    signW, signH, signD, hasSignTopper, hasDoubleRope
  });

  const matVelvet = makeMat('mat_stanchion_velvet', 'cloth_accent', {
    color: velvetHex,
    roughness: Math.max(0.84, roleProfile.roughnessLadder.fabricOrWood || 0.86),
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matMetal = makeMat('mat_stanchion_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matDarkTrim = makeMat('mat_stanchion_dark', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.48,
    metalness: 0.18
  });
  const matRubber = makeMat('mat_stanchion_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matGlow = makeMat('mat_stanchion_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.40 : 0.12,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
    const vHex = rHex(applied.accentColor, p.velvet);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stanchion_velvet) matByName.mat_stanchion_velvet.color.set(vHex);
    if (matByName.mat_stanchion_metal) matByName.mat_stanchion_metal.color.set(p.metal);
    if (matByName.mat_stanchion_dark) matByName.mat_stanchion_dark.color.set(p.dark);
    if (matByName.mat_stanchion_rubber) matByName.mat_stanchion_rubber.color.set(p.rubber);
    if (matByName.mat_stanchion_glow) {
      matByName.mat_stanchion_glow.color.set(gHex);
      setDayEmissive(matByName.mat_stanchion_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_stanchion_glow, gHex, 1.40);
    }
  });

  // Shared sculpted lathe geometries for stanchion posts
  const bumperGeo = makeLatheProfile([
    [0, 0],
    [L.rBase + 0.008 * S, 0],
    [L.rBase + 0.010 * S, 0.010 * S],
    [L.rBase + 0.004 * S, 0.020 * S],
    [0, 0.020 * S]
  ], 18);

  const baseDomeGeo = makeLatheProfile([
    [0, 0.014 * S],
    [L.rBase, 0.014 * S],
    [L.rBase, 0.028 * S],
    [L.rBase * 0.91, 0.044 * S],
    [L.rBase * 0.72, 0.066 * S],
    [L.rBase * 0.44, L.baseH - 0.008 * S],
    [L.rBase * 0.34, L.baseH],
    [0, L.baseH]
  ], 20);

  const baseLedGeo = makeLatheProfile([
    [0, 0.023 * S],
    [L.rBase + 0.003 * S, 0.023 * S],
    [L.rBase + 0.003 * S, 0.031 * S],
    [0, 0.031 * S]
  ], 18);

  const plinthCollarGeo = makeLatheProfile([
    [0, L.baseH - 0.008 * S],
    [L.rBase * 0.36, L.baseH - 0.008 * S],
    [L.rBase * 0.32, L.baseH + 0.018 * S],
    [L.rPole * 1.45, L.baseH + 0.042 * S],
    [L.rPole * 1.18, L.baseH + 0.060 * S],
    [0, L.baseH + 0.060 * S]
  ], 16);

  const poleGeo = makeLatheProfile([
    [0, L.baseH + 0.048 * S],
    [L.rPole * 1.06, L.baseH + 0.048 * S],
    [L.rPole, L.baseH + 0.14 * S],
    [L.rPole * 0.96, L.postH - 0.095 * S],
    [L.rPole * 1.12, L.postH - 0.075 * S],
    [0, L.postH - 0.075 * S]
  ], 14);

  const midBandGeo = makeLatheProfile([
    [0, 0],
    [L.rPole * 1.32, 0],
    [L.rPole * 1.44, 0.014 * S],
    [L.rPole * 1.44, 0.030 * S],
    [L.rPole * 1.32, 0.044 * S],
    [0, 0.044 * S]
  ], 14);

  const collarGeo = makeLatheProfile([
    [0, -0.026 * S],
    [L.rPole * 1.25, -0.026 * S],
    [L.rCollar, -0.016 * S],
    [L.rCollar, 0.016 * S],
    [L.rPole * 1.25, 0.026 * S],
    [0, 0.026 * S]
  ], 16);

  const finialGeo = makeLatheProfile([
    [0, L.postH - 0.085 * S],
    [L.rPole * 1.28, L.postH - 0.085 * S],
    [L.rPole * 0.95, L.postH - 0.065 * S],
    [L.rFinial * 0.86, L.postH - 0.045 * S],
    [L.rFinial, L.postH - 0.022 * S],
    [L.rFinial * 0.88, L.postH + 0.004 * S],
    [L.rFinial * 0.45, L.postH + 0.022 * S],
    [0, L.postH + 0.028 * S]
  ], 18);

  const eyeletGeo = new THREE.TorusGeometry(L.rEyelet, 0.0055 * S, 8, 16);

  const postGroups = {};
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pg = makeGroup(`stanchion_post_${tag}`);
    pg.position.set(sgn * L.halfSpan, 0, 0);
    animGroup.add(pg);
    postGroups[tag] = pg;

    const bumper = makeMesh(`stanchion_bumper_${tag}`, bumperGeo, matRubber);
    const baseDome = markNamedPart(makeMesh(`stanchion_base_${tag}`, baseDomeGeo, matMetal));
    const baseLed = makeMesh(`stanchion_base_led_${tag}`, baseLedGeo, matGlow, false);
    const plinthCollar = makeMesh(`stanchion_plinth_collar_${tag}`, plinthCollarGeo, matDarkTrim);
    const pole = markNamedPart(makeMesh(`stanchion_pole_${tag}`, poleGeo, matMetal));
    const midBand = makeMesh(`stanchion_mid_band_${tag}`, midBandGeo, matDarkTrim);
    midBand.position.set(0, L.postH * 0.46, 0);

    const upperCollar = markNamedPart(makeMesh(`stanchion_collar_${tag}`, collarGeo, matMetal));
    upperCollar.position.set(0, L.ropeAttachY, 0);

    // Inner and outer eyelets at upper collar
    const eyeIn = makeMesh(`stanchion_eyelet_in_${tag}`, eyeletGeo, matMetal);
    eyeIn.position.set(-sgn * (L.rCollar + L.rEyelet * 0.48), L.ropeAttachY, 0);
    const eyeOut = makeMesh(`stanchion_eyelet_out_${tag}`, eyeletGeo, matMetal);
    eyeOut.position.set(sgn * (L.rCollar + L.rEyelet * 0.48), L.ropeAttachY, 0);

    pg.add(bumper, baseDome, baseLed, plinthCollar, pole, midBand, upperCollar, eyeIn, eyeOut);

    // Sign topper replaces finial on viewer-left (-X) post when active
    if (L.hasSignTopper && sgn < 0) {
      const stemGeo = makeLatheProfile([
        [0, L.postH - 0.085 * S],
        [L.rPole * 1.32, L.postH - 0.085 * S],
        [L.rPole * 1.05, L.postH - 0.055 * S],
        [L.rPole * 0.72, L.postH + 0.032 * S],
        [L.rPole * 1.15, L.postH + 0.044 * S],
        [0, L.postH + 0.044 * S]
      ], 14);
      const stemMesh = makeMesh('sign_topper_stem', stemGeo, matMetal);
      pg.add(stemMesh);
      stemGeo.dispose();

      const signY = L.postH + 0.038 * S + L.signH * 0.5;
      const signFrameGeo = bakeConvexEdgeHighlight(
        makeRecessedPanel(L.signW, L.signH, L.signD, 0.020 * S, 0.010 * S, 0.007 * S, { upAxis: '+z' })
      );
      const signFrame = markNamedPart(makeMesh('vip_sign_frame', signFrameGeo, matMetal));
      signFrame.position.set(0, signY, 0);
      pg.add(signFrame);
      signFrameGeo.dispose();

      // Rear decorative backing plate & corner studs for back_34 polish
      const rearPlateGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.signW - 0.024 * S, L.signH - 0.024 * S, 0.008 * S, 0.004 * S, 1, 2.5)
      );
      const rearPlate = makeMesh('vip_sign_rear_plate', rearPlateGeo, matDarkTrim);
      rearPlate.position.set(0, signY, -L.signD * 0.5 - 0.002 * S);
      pg.add(rearPlate);
      rearPlateGeo.dispose();

      const studGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
      for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
          const stud = makeMesh(`vip_sign_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, studGeo, matMetal);
          stud.position.set(sx * (L.signW * 0.5 - 0.028 * S), signY + sy * (L.signH * 0.5 - 0.028 * S), -L.signD * 0.5 - 0.005 * S);
          pg.add(stud);
        }
      }
      studGeo.dispose();

      // Subtle night-mode top bezel light bar on sign frame
      const signLightGeo = makeRoundedBox(L.signW * 0.68, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.4);
      const signLight = makeMesh('vip_sign_uplight', signLightGeo, matGlow, false);
      signLight.position.set(0, signY + L.signH * 0.5 - 0.012 * S, L.signD * 0.5 + 0.001 * S);
      pg.add(signLight);
      signLightGeo.dispose();

      const matSignDecal = makeCanvasDecal('mat_vip_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B181C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = '#9E7834';
        ctx2d.lineWidth = 2;
        ctx2d.strokeRect(26, 26, w - 52, h - 52);

        ctx2d.fillStyle = '#F5E6C4';
        ctx2d.font = 'bold 74px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('V.I.P.', w * 0.5, h * 0.40, w - 96);

        ctx2d.fillStyle = '#D4A24C';
        ctx2d.fillRect(w * 0.28, h * 0.58, w * 0.44, 3);

        ctx2d.fillStyle = '#E6D4B0';
        ctx2d.font = '600 28px Arial, sans-serif';
        ctx2d.fillText('GALLERY ACCESS', w * 0.5, h * 0.74, w - 96);
      }, {
        width: 512,
        height: 256,
        roughness: 0.32,
        metalness: 0.15,
        dayEmissive: '#3A3224',
        dayEmissiveIntensity: 0.08,
        nightEmissive: '#FFDF9E',
        nightEmissiveIntensity: 0.42
      });

      mountSurfaceDecal('vip_sign_front_plaque', signFrame, matSignDecal, [L.signW - 0.044 * S, L.signH - 0.044 * S], {
        face: '+z',
        insideRecess: true,
        recessDepth: 0.010 * S,
        surfaceOffset: 0.0045 * S,
        parent: pg
      });
    } else {
      const finial = markNamedPart(makeMesh(`stanchion_finial_${tag}`, finialGeo, matMetal));
      pg.add(finial);
    }

    if (L.hasDoubleRope) {
      const lowCollar = makeMesh(`stanchion_low_collar_${tag}`, collarGeo, matMetal);
      lowCollar.position.set(0, L.ropeLowY, 0);
      const lowEyeIn = makeMesh(`stanchion_low_eyelet_in_${tag}`, eyeletGeo, matMetal);
      lowEyeIn.position.set(-sgn * (L.rCollar + L.rEyelet * 0.48), L.ropeLowY, 0);
      pg.add(lowCollar, lowEyeIn);
    }
  }

  bumperGeo.dispose();
  baseDomeGeo.dispose();
  baseLedGeo.dispose();
  plinthCollarGeo.dispose();
  poleGeo.dispose();
  midBandGeo.dispose();
  collarGeo.dispose();
  finialGeo.dispose();
  eyeletGeo.dispose();

  // Shared ferrule & clasp builder for primary and optional lower velvet rope
  const ropeGroup = makeGroup('velvet_rope_assembly');
  animGroup.add(ropeGroup);

  const ferruleGeo = makeLatheProfile([
    [0, 0],
    [L.rFerrule * 0.48, 0],
    [L.rFerrule * 0.72, 0.016 * S],
    [L.rFerrule * 0.94, 0.036 * S],
    [L.rFerrule * 1.06, 0.068 * S],
    [L.rFerrule * 1.02, 0.082 * S],
    [0, 0.082 * S]
  ], 14);

  const crimpRingGeo = new THREE.TorusGeometry(L.rFerrule * 1.03, 0.0045 * S, 8, 16);
  const claspRingGeo = new THREE.TorusGeometry(0.014 * S, 0.0042 * S, 8, 14);
  const medallionGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rRope * 1.24, -0.020 * S],
    [L.rRope * 1.36, -0.008 * S],
    [L.rRope * 1.36, 0.008 * S],
    [L.rRope * 1.24, 0.020 * S],
    [0, 0.022 * S]
  ], 14);

  const upAxis = new THREE.Vector3(0, 1, 0);
  const eyeAttachX = L.halfSpan - L.rCollar - L.rEyelet * 0.95;

  const ropeSpecs = [
    { key: 'main', attachY: L.ropeAttachY, sag: L.ropeSag, radius: L.rRope, hasMedallion: true }
  ];
  if (L.hasDoubleRope) {
    ropeSpecs.push({ key: 'lower', attachY: L.ropeLowY, sag: L.ropeLowSag, radius: L.rRope * 0.88, hasMedallion: false });
  }

  for (const spec of ropeSpecs) {
    const pts = [];
    const radii = [];
    const segCount = 20;
    const ropeSpanX = eyeAttachX - 0.048 * S;
    for (let i = 0; i <= segCount; i++) {
      const u = i / segCount;
      const s = u * 2 - 1;
      const rx = s * ropeSpanX;
      const ry = spec.attachY - spec.sag * (1 - s * s);
      // Subtle organic plush swell toward the hanging center
      const swell = 1.0 + 0.08 * (1 - s * s);
      pts.push([rx, ry, 0]);
      radii.push(spec.radius * swell);
    }

    const ropeGeo = makeTaperedTube(pts, radii, 26, 12, { profile: 'round', capEnds: true });
    const ropeMesh = markNamedPart(makeMesh(`velvet_rope_${spec.key}`, ropeGeo, matVelvet));
    ropeGroup.add(ropeMesh);
    ropeGeo.dispose();

    // End ferrules, crimp collars & snap-hook clasps aligned along exact catenary tangent
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const slopeDy = -2 * spec.sag / Math.max(0.1, eyeAttachX);
      const dirIn = new THREE.Vector3(-sgn, slopeDy, 0).normalize();
      const quat = new THREE.Quaternion().setFromUnitVectors(upAxis, dirIn);

      const claspPos = new THREE.Vector3(sgn * eyeAttachX, spec.attachY, 0);
      const ferruleStart = claspPos.clone().addScaledVector(dirIn, 0.008 * S);

      const ferrule = makeMesh(`rope_ferrule_${spec.key}_${tag}`, ferruleGeo, matMetal);
      ferrule.position.copy(ferruleStart);
      ferrule.quaternion.copy(quat);

      const crimp = makeMesh(`rope_crimp_${spec.key}_${tag}`, crimpRingGeo, matDarkTrim);
      crimp.position.copy(ferruleStart).addScaledVector(dirIn, 0.072 * S);
      crimp.quaternion.copy(quat);
      crimp.rotateX(Math.PI * 0.5);

      const clasp = makeMesh(`rope_clasp_${spec.key}_${tag}`, claspRingGeo, matMetal);
      clasp.position.copy(claspPos);
      clasp.rotation.y = Math.PI * 0.5;

      ropeGroup.add(ferrule, crimp, clasp);
    }

    if (spec.hasMedallion) {
      const med = makeMesh(`rope_center_band_${spec.key}`, medallionGeo, matMetal);
      med.position.set(0, spec.attachY - spec.sag, 0);
      med.rotation.z = Math.PI * 0.5;
      ropeGroup.add(med);
    }
  }

  ferruleGeo.dispose();
  crimpRingGeo.dispose();
  claspRingGeo.dispose();
  medallionGeo.dispose();

  addSocket('snap_left', animGroup, [L.halfSpan + L.rCollar + L.rEyelet, L.ropeAttachY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });
  addSocket('snap_right', animGroup, [-L.halfSpan - L.rCollar - L.rEyelet, L.ropeAttachY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rBase + 0.18 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(postGroups.l, { name: 'col_stanchion_l', type: 'capsule', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(postGroups.r, { name: 'col_stanchion_r', type: 'capsule', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(ropeGroup, { name: 'col_velvet_rope', type: 'box', parentNode: animGroup, layer: 'prop' });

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