// Asset: floating_mask_wisp | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Ceremonial floating spirit mask with counter-rotating arcane halo, orbiting talismans & zero-flicker MASK flame trail.

export const meta = {
    id: 'floating_mask_wisp',
    name: 'Floating Mask Wisp',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['floating_wisp', 'rotary_rune', 'night_beacon'],
    sceneTags: ['vfx', 'wisp', 'mask', 'spirit', 'arcane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'spirit_jade', options: ['spirit_jade', 'kitsune_ember', 'abyss_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 0.62, min: 0.48, max: 0.80, step: 0.08 },
        talismanCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        crownStyle: { type: 'select', group: 'structure', default: 'horned_crest', options: ['horned_crest', 'fox_ears', 'halo_antler'] },
        hasVortexTrail: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Jade Spirit Wisp',
            values: { colorway: 'spirit_jade', accentColor: '', radius: 0.62, talismanCount: 4, crownStyle: 'horned_crest', hasVortexTrail: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Kitsune Mask',
            values: { colorway: 'kitsune_ember', accentColor: '', radius: 0.48, talismanCount: 3, crownStyle: 'fox_ears', hasVortexTrail: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Abyssal Sovereign',
            values: { colorway: 'abyss_violet', accentColor: '', radius: 0.80, talismanCount: 6, crownStyle: 'halo_antler', hasVortexTrail: true, nightMode: false }
        },
        night_or_state: {
            label: 'Midnight Spirit Surge',
            values: { colorway: 'spirit_jade', accentColor: '#00E5FF', radius: 0.66, talismanCount: 5, crownStyle: 'horned_crest', hasVortexTrail: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Ember Fox Wisp',
            values: { colorway: 'kitsune_ember', accentColor: '#FF9E2C', radius: 0.56, talismanCount: 4, crownStyle: 'fox_ears', hasVortexTrail: true, nightMode: false }
        }
    },
    relatedAssets: ['spirit_lantern_shrine', 'arcane_talisman_seal', 'kitsune_spirit_bell', 'ethereal_wisp_orb'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeErodedVortexGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['spirit_jade', 'kitsune_ember', 'abyss_violet'], 'spirit_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.48, 0.80, 0.62);
    const talismanCount = clampInt(options.talismanCount, 3, 6, 4);
    const crownStyle = pick(options.crownStyle, ['horned_crest', 'fox_ears', 'halo_antler'], 'horned_crest');
    const hasVortexTrail = options.hasVortexTrail !== undefined ? Boolean(options.hasVortexTrail) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, talismanCount, crownStyle, hasVortexTrail, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        spirit_jade: {
            mask: '#EDE6D6', backing: '#1C242B', trim: '#2A7B6F', metal: '#D4A24C', cloth: '#3B8C5A',
            glow: '#00E5FF', ramp: ['#FFFFFF', '#99FFE8', '#00C8A8', '#0B3A3D']
        },
        kitsune_ember: {
            mask: '#FFF6E5', backing: '#241B1E', trim: '#C93B4B', metal: '#D4A24C', cloth: '#A82838',
            glow: '#FF9E2C', ramp: ['#FFFFFF', '#FFE066', '#FF6B00', '#660D12']
        },
        abyss_violet: {
            mask: '#D8D2E8', backing: '#181526', trim: '#5B3FA6', metal: '#B8C4D0', cloth: '#3E2A6E',
            glow: '#FF3B6B', ramp: ['#FFFFFF', '#FFB3D9', '#C82BFF', '#240A47']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.spirit_jade;
    const glowHex = resolveHex(accentColor, pal.glow);
    const S = radius / 0.62;

    const L = strictLayout({
        S,
        rOrbit: radius,
        rHalo: radius * 0.64,
        rCore: 0.125 * S,
        rEye: 0.036 * S,
        maskW: 0.42 * S,
        maskH: 0.50 * S,
        maskD: 0.11 * S,
        coreZ: -0.115 * S,
        tailH: 0.52 * S,
        talismanCount,
        hasVortexTrail
    });

    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texFlame = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matMask = makeMat('mat_wisp_mask', 'primary_surface', {
        color: pal.mask, roughness: 0.44, metalness: 0.04, weathering: 'subtle'
    });
    const matBacking = makeMat('mat_wisp_backing', 'stone_mineral', {
        color: pal.backing, roughness: 0.86, metalness: 0.06, microKind: 'stone'
    });
    const matTrim = makeMat('mat_wisp_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.38, metalness: 0.08, weathering: 'subtle'
    });
    const matMetal = makeMat('mat_wisp_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCloth = makeMat('mat_wisp_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlyphMask = makeMat('mat_wisp_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matRuneMask = makeMat('mat_wisp_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_wisp_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texFlame, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.70,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.70, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_wisp_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_wisp_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.60,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.60, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matMaskDecal = makeCanvasDecal('mat_wisp_mask_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.trim;
        ctx.fillStyle = pal.trim;
        ctx.lineWidth = w * 0.055;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.44, w * 0.24, Math.PI * 0.15, Math.PI * 0.85, false);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.14);
        ctx.lineTo(w * 0.60, h * 0.34);
        ctx.lineTo(w * 0.5, h * 0.52);
        ctx.lineTo(w * 0.40, h * 0.34);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.metal;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.34, w * 0.055, 0, Math.PI * 2);
        ctx.fill();
        for (const sgn of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(w * (0.5 + sgn * 0.22), h * 0.26);
            ctx.quadraticCurveTo(w * (0.5 + sgn * 0.38), h * 0.38, w * (0.5 + sgn * 0.30), h * 0.58);
            ctx.stroke();
        }
    }, { size: 256, roughness: 0.34, metalness: 0.12 });

    registerMaterialEffect(matGlyphMask, {
        scrollUV: [0.32, 0],
        pulseHz: roleProfile.materialEffects?.pulseHz || 1.4,
        pulseAmpRange: [0.78, 1.28]
    });
    registerMaterialEffect(matVortexMask, {
        scrollUV: [0, -1.35],
        pulseHz: 1.75,
        pulseAmpRange: [0.72, 1.35]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.spirit_jade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wisp_mask) matByName.mat_wisp_mask.color.set(p.mask);
        if (matByName.mat_wisp_backing) matByName.mat_wisp_backing.color.set(p.backing);
        if (matByName.mat_wisp_trim) matByName.mat_wisp_trim.color.set(p.trim);
        if (matByName.mat_wisp_metal) matByName.mat_wisp_metal.color.set(p.metal);
        if (matByName.mat_wisp_cloth) matByName.mat_wisp_cloth.color.set(p.cloth);
        for (const [mName, dInt, nInt] of [
            ['mat_wisp_glyph_mask', 0.72, 1.55],
            ['mat_wisp_rune_mask', 0.65, 1.45],
            ['mat_wisp_vortex_mask', 0.70, 1.50],
            ['mat_wisp_core_solid', 0.90, 1.75],
            ['mat_wisp_halo_blend', 0.60, 1.30]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, 0.08 * S, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.85 }
    }));

    // Primary Mask Faceplate
    const hw = L.maskW * 0.5;
    const hh = L.maskH * 0.5;
    const maskPts = [
        [0, hh],
        [hw * 0.74, hh * 0.86],
        [hw, hh * 0.24],
        [hw * 0.88, -hh * 0.36],
        [hw * 0.44, -hh * 0.86],
        [0, -hh],
        [-hw * 0.44, -hh * 0.86],
        [-hw * 0.88, -hh * 0.36],
        [-hw, hh * 0.24],
        [-hw * 0.74, hh * 0.86]
    ];
    const faceGeo = makeBeveledExtrude(maskPts, L.maskD * 0.58, 0.020 * S, {
        cornerRadius: 0.036 * S, cornerSegments: 3, bevelSegments: 3, smoothBevel: true
    });
    const faceMesh = markNamedPart(makeMesh('wisp_mask_face', faceGeo, matMask));
    faceMesh.position.set(0, 0, 0.024 * S);
    floatPivot.add(faceMesh);
    faceGeo.dispose();

    // Dark Obsidian Backing Shell (Daylight Contrast & Rear Volume)
    const backPts = maskPts.map(([x, y]) => [x * 0.94, y * 0.94]);
    const backGeo = makeBeveledExtrude(backPts, L.maskD * 0.72, 0.018 * S, {
        cornerRadius: 0.032 * S, cornerSegments: 3, bevelSegments: 2, smoothBevel: true
    });
    const backMesh = markNamedPart(makeMesh('wisp_mask_backing', backGeo, matBacking));
    backMesh.position.set(0, 0, -0.024 * S);
    floatPivot.add(backMesh);
    backGeo.dispose();

    // Recessed Dark Eye Sockets & Glowing Spirit Eyes
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sockGeo = makeRoundedBox(0.115 * S, 0.068 * S, 0.034 * S, 0.018 * S, { segments: 3, smoothness: 2.3 });
        const sockMesh = makeMesh(`wisp_eye_socket_${tag}`, sockGeo, matBacking);
        sockMesh.position.set(sgn * 0.092 * S, 0.018 * S, 0.056 * S);
        sockMesh.rotation.set(0, sgn * 0.14, sgn * 0.18);
        floatPivot.add(sockMesh);
        sockGeo.dispose();

        const eyeGeo = makeFaceted(new THREE.OctahedronGeometry(L.rEye, 1));
        eyeGeo.scale(1.22, 0.72, 0.55);
        const eyeMesh = markNamedPart(makeMesh(`wisp_eye_glow_${tag}`, eyeGeo, matCoreSolid, false));
        eyeMesh.position.set(sgn * 0.092 * S, 0.018 * S, 0.068 * S);
        eyeMesh.rotation.set(0, sgn * 0.14, sgn * 0.18);
        floatPivot.add(eyeMesh);
        eyeGeo.dispose();

        const browGeo = makeTaperedTube([
            [sgn * 0.024 * S, 0.064 * S, 0.066 * S],
            [sgn * 0.096 * S, 0.092 * S, 0.070 * S],
            [sgn * 0.168 * S, 0.062 * S, 0.052 * S]
        ], [0.016 * S, 0.022 * S, 0.012 * S], 10, 6);
        floatPivot.add(makeMesh(`wisp_brow_ridge_${tag}`, browGeo, matTrim));
        browGeo.dispose();

        const cheekGeo = makeRoundedBox(0.088 * S, 0.054 * S, 0.030 * S, 0.014 * S, { segments: 3, smoothness: 2.3 });
        const cheekMesh = makeMesh(`wisp_cheek_plate_${tag}`, cheekGeo, matTrim);
        cheekMesh.position.set(sgn * 0.122 * S, -0.072 * S, 0.052 * S);
        cheekMesh.rotation.set(0.08, sgn * 0.22, -sgn * 0.20 + idx * 0.01);
        floatPivot.add(cheekMesh);
        cheekGeo.dispose();
    }

    // Sculpted Nose Bridge, Chin Finial & Brass Crest Medallion
    const noseGeo = makeRoundedBox(0.044 * S, 0.115 * S, 0.040 * S, 0.014 * S, { segments: 3, smoothness: 2.4, taper: 0.72 });
    const noseMesh = makeMesh('wisp_nose_bridge', noseGeo, matMask);
    noseMesh.position.set(0, -0.028 * S, 0.064 * S);
    floatPivot.add(noseMesh);
    noseGeo.dispose();

    const chinGeo = makeRoundedBox(0.115 * S, 0.072 * S, 0.042 * S, 0.016 * S, { segments: 3, smoothness: 2.3, taper: 1.25 });
    const chinMesh = makeMesh('wisp_chin_finial', chinGeo, matMetal);
    chinMesh.position.set(0, -0.172 * S, 0.050 * S);
    floatPivot.add(chinMesh);
    chinGeo.dispose();

    const mouthGeo = makeTaperedTube([
        [-0.068 * S, -0.105 * S, 0.064 * S],
        [0, -0.122 * S, 0.072 * S],
        [0.068 * S, -0.105 * S, 0.064 * S]
    ], [0.008 * S, 0.013 * S, 0.008 * S], 10, 6);
    floatPivot.add(makeMesh('wisp_mouth_trim', mouthGeo, matBacking));
    mouthGeo.dispose();

    const gemFrameGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.046 * S, 0.012 * S], [0.032 * S, 0.022 * S], [0, 0.022 * S]], 16);
    gemFrameGeo.rotateX(Math.PI * 0.5);
    const gemFrame = makeMesh('wisp_crest_bezel', gemFrameGeo, matMetal);
    gemFrame.position.set(0, 0.195 * S, 0.052 * S);
    floatPivot.add(gemFrame);
    gemFrameGeo.dispose();

    const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0));
    const gemMesh = makeMesh('wisp_crest_gem', gemGeo, matCoreSolid, false);
    gemMesh.position.set(0, 0.195 * S, 0.072 * S);
    floatPivot.add(gemMesh);
    gemGeo.dispose();

    mountSurfaceDecal('wisp_mask_forehead_decal', faceMesh, matMaskDecal, [0.16 * S, 0.12 * S], {
        face: '+z', offsetUV: [0, 0.118 * S], surfaceOffset: 0.005, conformToSurface: 'auto', parent: floatPivot
    });

    // Rear Brass Spirit Brazier Cage (Back-3/4 Hero Polish)
    for (let b = 0; b < 3; b++) {
        const ang = (b / 3) * Math.PI;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const rCage = L.rCore * 1.42;
        const cageGeo = makeTaperedTube([
            [cosA * rCage * 0.55, sinA * rCage * 0.55, -0.020 * S],
            [cosA * rCage, sinA * rCage, L.coreZ],
            [cosA * rCage * 0.55, sinA * rCage * 0.55, L.coreZ - 0.115 * S],
            [0, 0, L.coreZ - 0.155 * S]
        ], [0.012 * S, 0.014 * S, 0.012 * S, 0.010 * S], 12, 6);
        floatPivot.add(makeMesh(`wisp_rear_cage_arc_${b + 1}`, cageGeo, matMetal));
        cageGeo.dispose();
    }
    const rearCapGeo = makeLatheProfile([[0, 0], [0.054 * S, 0], [0.044 * S, 0.026 * S], [0.016 * S, 0.058 * S], [0, 0.064 * S]], 14);
    rearCapGeo.rotateX(-Math.PI * 0.5);
    const rearCap = makeMesh('wisp_rear_brazier_cap', rearCapGeo, matMetal);
    rearCap.position.set(0, 0, L.coreZ - 0.140 * S);
    floatPivot.add(rearCap);
    rearCapGeo.dispose();

    // Crown / Horns Structure Knob
    if (crownStyle === 'horned_crest') {
        const leftHornGeo = makeTaperedTube([
            [0.105 * S, 0.185 * S, 0.010 * S],
            [0.185 * S, 0.295 * S, -0.010 * S],
            [0.215 * S, 0.415 * S, -0.055 * S],
            [0.165 * S, 0.485 * S, -0.045 * S]
        ], [0.042 * S, 0.032 * S, 0.018 * S, 0.005 * S], 14, 8);
        floatPivot.add(markNamedPart(makeMesh('wisp_horn_l', leftHornGeo, matTrim)));
        leftHornGeo.dispose();

        // Asymmetric shorter notched right horn with brass band
        const rightHornGeo = makeTaperedTube([
            [-0.105 * S, 0.185 * S, 0.010 * S],
            [-0.182 * S, 0.285 * S, -0.012 * S],
            [-0.205 * S, 0.375 * S, -0.045 * S]
        ], [0.042 * S, 0.030 * S, 0.014 * S], 12, 8);
        floatPivot.add(markNamedPart(makeMesh('wisp_horn_r', rightHornGeo, matTrim)));
        rightHornGeo.dispose();

        const bandGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.040 * S, 0.028 * S], [0, 0.028 * S]], 12);
        const bandMesh = makeMesh('wisp_horn_r_band', bandGeo, matMetal);
        bandMesh.position.set(-0.172 * S, 0.275 * S, -0.010 * S);
        bandMesh.rotation.set(-0.15, 0, 0.38);
        floatPivot.add(bandMesh);
        bandGeo.dispose();
    } else if (crownStyle === 'fox_ears') {
        const earPts = [[0, 0], [0.072 * S, 0.020 * S], [0.048 * S, 0.165 * S], [0, 0.255 * S], [-0.048 * S, 0.165 * S], [-0.072 * S, 0.020 * S]];
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const earGeo = makeBeveledExtrude(earPts, 0.044 * S, 0.012 * S, { cornerRadius: 0.016 * S, bevelSegments: 2 });
            const earMesh = markNamedPart(makeMesh(`wisp_fox_ear_${tag}`, earGeo, matMask));
            earMesh.position.set(sgn * 0.125 * S, 0.185 * S, 0.006 * S);
            earMesh.rotation.set(-0.12, sgn * 0.16, -sgn * (sgn > 0 ? 0.28 : 0.18));
            floatPivot.add(earMesh);
            earGeo.dispose();

            const innerPts = earPts.map(([x, y]) => [x * 0.56, y * 0.64 + 0.025 * S]);
            const innerGeo = makeBeveledExtrude(innerPts, 0.022 * S, 0.006 * S, { cornerRadius: 0.008 * S });
            const innerMesh = makeMesh(`wisp_fox_ear_inner_${tag}`, innerGeo, matTrim);
            innerMesh.position.set(sgn * 0.128 * S, 0.192 * S, 0.024 * S);
            innerMesh.rotation.set(-0.12, sgn * 0.16, -sgn * (sgn > 0 ? 0.28 : 0.18));
            floatPivot.add(innerMesh);
            innerGeo.dispose();
        }
        const ringGeo = makeTaperedTube([
            [0.195 * S, 0.315 * S, 0.012 * S],
            [0.232 * S, 0.305 * S, 0.016 * S],
            [0.218 * S, 0.268 * S, 0.014 * S],
            [0.184 * S, 0.282 * S, 0.010 * S]
        ], 0.009 * S, 12, 6, { closed: true });
        floatPivot.add(makeMesh('wisp_ear_brass_ring', ringGeo, matMetal));
        ringGeo.dispose();
    } else {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const beamGeo = makeTaperedTube([
                [sgn * 0.095 * S, 0.190 * S, 0.008 * S],
                [sgn * 0.195 * S, 0.305 * S, -0.020 * S],
                [sgn * 0.275 * S, 0.435 * S, -0.048 * S]
            ], [0.030 * S, 0.020 * S, 0.008 * S], 12, 6);
            floatPivot.add(markNamedPart(makeMesh(`wisp_antler_main_${tag}`, beamGeo, matMetal)));
            beamGeo.dispose();

            const tineGeo = makeTaperedTube([
                [sgn * 0.185 * S, 0.295 * S, -0.018 * S],
                [sgn * 0.155 * S, 0.395 * S, 0.012 * S],
                [sgn * 0.132 * S, 0.465 * S, 0.018 * S]
            ], [0.018 * S, 0.012 * S, 0.005 * S], 8, 6);
            floatPivot.add(makeMesh(`wisp_antler_tine_${tag}`, tineGeo, matMetal));
            tineGeo.dispose();
        }
        const crownArcGeo = makeTaperedTube([
            [-0.115 * S, 0.355 * S, 0.012 * S],
            [0, 0.315 * S, 0.024 * S],
            [0.115 * S, 0.355 * S, 0.012 * S]
        ], [0.010 * S, 0.020 * S, 0.010 * S], 12, 6);
        const crownArc = makeMesh('wisp_crown_crescent', crownArcGeo, matTrim);
        crownArc.userData.allowFloat = true;
        floatPivot.add(crownArc);
        crownArcGeo.dispose();
    }

    // Hero Asymmetric Hanging Side Tassel & Ofuda Charm (+X Cheek)
    const cordGeo = makeTaperedTube([
        [0.175 * S, -0.075 * S, 0.018 * S],
        [0.205 * S, -0.155 * S, 0.012 * S],
        [0.215 * S, -0.255 * S, 0.004 * S]
    ], [0.011 * S, 0.009 * S, 0.009 * S], 10, 6);
    floatPivot.add(makeMesh('wisp_tassel_cord', cordGeo, matCloth));
    cordGeo.dispose();

    const beadGeo = makeLatheProfile([[0, 0], [0.022 * S, 0.012 * S], [0.022 * S, 0.028 * S], [0, 0.040 * S]], 12);
    const beadMesh = makeMesh('wisp_tassel_bead', beadGeo, matMetal);
    beadMesh.position.set(0.212 * S, -0.268 * S, 0.004 * S);
    floatPivot.add(beadMesh);
    beadGeo.dispose();

    const tasselGeo = makeLatheProfile([
        [0, 0], [0.030 * S, 0.008 * S], [0.022 * S, 0.078 * S], [0.012 * S, 0.112 * S], [0, 0.118 * S]
    ], 12);
    const tasselMesh = markNamedPart(makeMesh('wisp_tassel_fringe', tasselGeo, matCloth));
    tasselMesh.position.set(0.215 * S, -0.376 * S, 0.004 * S);
    floatPivot.add(tasselMesh);
    tasselGeo.dispose();

    const charmGeo = makeRoundedBox(0.068 * S, 0.135 * S, 0.012 * S, 0.004 * S, { segments: 2 });
    const charmMesh = makeMesh('wisp_side_charm', charmGeo, matMask);
    charmMesh.position.set(0.188 * S, -0.205 * S, 0.028 * S);
    charmMesh.rotation.set(0.08, -0.22, -0.16);
    floatPivot.add(charmMesh);
    charmGeo.dispose();

    // Standard Energy Core Pivot with Single BLEND Halo (Zero VFX_GLTF_SORT_POP)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0.01 * S, L.coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1));
    const corePair = makeVolumetricShellPair('wisp_spirit_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(corePair.group);
    coreGeo.dispose();

    // Vertical Counter-Rotating Arcane Halo Behind Mask (ring_inner_pivot)
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.08 * S, L.coreZ - 0.055 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: -18, spinAxis: 'z', bobAmpMeters: 0.03, bobHz: 0.80 }
    }));
    const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rHalo * 0.78, L.rHalo, 0.062 * S, { arcDeg: 96, startDeg: a * 120, waveCount: 3 });
        arcGeo.rotateX(Math.PI * 0.5);
        const arcMesh = makeMesh(`wisp_halo_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcMesh.userData.allowFloat = true;
        ringInnerPivot.add(arcMesh);
        arcGeo.dispose();

        const ang = ((a * 120 + 48) * Math.PI) / 180;
        const stud = makeMesh(`wisp_halo_stud_${a + 1}`, studGeo, matMetal);
        stud.position.set(Math.cos(ang) * L.rHalo * 0.90, Math.sin(ang) * L.rHalo * 0.90, 0);
        stud.rotation.set(0.3, 0.2, ang);
        stud.userData.allowFloat = true;
        ringInnerPivot.add(stud);
    }
    studGeo.dispose();

    // Horizontal Orbiting Talisman Tablets & Rune Arcs (ring_outer_pivot)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, -0.04 * S, -0.02 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.02, bobHz: 0.65 }
    }));
    for (let r = 0; r < 3; r++) {
        const rArcGeo = makeShockwaveRingGeo(L.rOrbit * 0.76, L.rOrbit * 0.96, 0.048 * S, { arcDeg: 92, startDeg: r * 120 + 18, waveCount: 2 });
        const rArcMesh = makeMesh(`wisp_orbit_rune_arc_${r + 1}`, rArcGeo, matRuneMask, false);
        rArcMesh.position.set(0, -0.18 * S, 0);
        rArcMesh.userData.allowFloat = true;
        ringOuterPivot.add(rArcMesh);
        rArcGeo.dispose();
    }

    const tabGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.092 * S, 0.165 * S, 0.032 * S, 0.008 * S, { segments: 2 })));
    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0));
    for (let i = 0; i < L.talismanCount; i++) {
        const ang = (i / L.talismanCount) * Math.PI * 2 + 0.35;
        const px = Math.cos(ang) * L.rOrbit;
        const py = (i % 2 === 0 ? 0.10 : -0.12) * S;
        const pz = Math.sin(ang) * L.rOrbit;

        const tab = makeMesh(`wisp_talisman_stone_${i + 1}`, tabGeo, matBacking);
        tab.position.set(px, py, pz);
        tab.rotation.set(0.16, -ang + Math.PI * 0.5, 0.10 * (i % 2 === 0 ? 1 : -1));
        tab.userData.allowFloat = true;
        ringOuterPivot.add(tab);

        const mote = makeMesh(`wisp_talisman_core_${i + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(px * 0.94, py + 0.015 * S, pz * 0.94);
        mote.userData.allowFloat = true;
        ringOuterPivot.add(mote);
    }
    tabGeo.dispose();
    moteGeo.dispose();

    // Optional Spiraling Ethereal Flame Vortex Tail (hasVortexTrail)
    if (L.hasVortexTrail) {
        const vortexGeo = makeErodedVortexGeo(0.045 * S, 0.215 * S, L.tailH, { radialSeg: 18, heightSeg: 8, twistTurns: 1.15, waistPinch: 0.72 });
        const vortexMesh = markNamedPart(makeMesh('wisp_flame_vortex_tail', vortexGeo, matVortexMask, false));
        vortexMesh.position.set(0, -0.16 * S - L.tailH, L.coreZ * 0.75);
        vortexMesh.userData.allowFloat = true;
        floatPivot.add(vortexMesh);
        vortexGeo.dispose();

        for (const sgn of [-1, 1]) {
            const ribbonGeo = makeTaperedTube([
                [sgn * 0.11 * S, -0.14 * S, L.coreZ],
                [sgn * 0.18 * S, -0.34 * S, L.coreZ - 0.09 * S],
                [sgn * 0.08 * S, -0.56 * S, L.coreZ - 0.16 * S],
                [0, -0.72 * S, L.coreZ - 0.10 * S]
            ], [0.036 * S, 0.042 * S, 0.024 * S, 0.006 * S], 14, 6, { profile: 'ribbon', aspect: 0.45, vfxFadeEnds: true });
            const ribMesh = makeMesh(`wisp_flame_ribbon_${sgn > 0 ? 'l' : 'r'}`, ribbonGeo, matVortexMask, false);
            ribMesh.userData.allowFloat = true;
            floatPivot.add(ribMesh);
            ribbonGeo.dispose();
        }
    }

    addSocket('vfx_origin', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('head_top', floatPivot, [0, L.maskH * 0.56, 0.01 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_wisp_bounds', type: 'sphere', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}