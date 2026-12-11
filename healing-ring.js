// Asset: healing_ring | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Ground-anchored counter-rotating healing aura ring with gilded stone plinths,
// sculpted 3D healing crosses, zero-flicker MASK rune curtains, and volumetric heart.

export const meta = {
    id: 'healing_ring',
    name: 'Healing Ring',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'healing_aura', 'night_beacon'],
    sceneTags: ['vfx', 'healing', 'ring', 'aura', 'rune', 'magic', 'support', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 40, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_vitality', options: ['emerald_vitality', 'holy_sunlight', 'celestial_lotus'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.05, min: 0.75, max: 1.40, step: 0.15 },
        ringTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        pillarCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasAuraCanopy: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Emerald Sanctuary Ring', values: { colorway: 'emerald_vitality', accentColor: '', radius: 1.05, ringTiers: 2, pillarCount: 6, hasAuraCanopy: true, nightMode: false } },
        compact_min: { label: 'Compact Field Mend', values: { colorway: 'emerald_vitality', accentColor: '', radius: 0.75, ringTiers: 1, pillarCount: 4, hasAuraCanopy: false, nightMode: false } },
        grand_max: { label: 'Grand Solar Revival', values: { colorway: 'holy_sunlight', accentColor: '', radius: 1.40, ringTiers: 3, pillarCount: 8, hasAuraCanopy: true, nightMode: false } },
        night_or_state: { label: 'Night Vitality Surge', values: { colorway: 'emerald_vitality', accentColor: '#3EFFA8', radius: 1.15, ringTiers: 2, pillarCount: 6, hasAuraCanopy: true, nightMode: true } },
        alt_silhouette: { label: 'Celestial Lotus Halo', values: { colorway: 'celestial_lotus', accentColor: '#FF80C8', radius: 1.20, ringTiers: 3, pillarCount: 6, hasAuraCanopy: false, nightMode: false } }
    },
    relatedAssets: ['holy_blessing_beam', 'mana_regen_circle', 'sanctuary_ward_dome', 'potion_health_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeCurvedPatch,
        makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo,
        makeCanvasDecal, mountSurfaceDecal, inferPropVfxRoleProfile,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_vitality', 'holy_sunlight', 'celestial_lotus'], 'emerald_vitality');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.40, 1.05);
    const ringTiers = clampInt(options.ringTiers, 1, 3, 2);
    const pillarCount = clampInt(options.pillarCount, 4, 8, 6);
    const hasAuraCanopy = options.hasAuraCanopy !== undefined ? Boolean(options.hasAuraCanopy) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, ringTiers, pillarCount, hasAuraCanopy, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        emerald_vitality: {
            ramp: ['#FFFFFF', '#B8FFD8', '#22D97A', '#0A4D34'],
            glow: '#2EF28A',
            subGlow: '#C8FFE0',
            stone: '#2C3D38',
            trim: '#D4A24C',
            backing: '#131E1B'
        },
        holy_sunlight: {
            ramp: ['#FFFFFF', '#FFF4B3', '#F5B038', '#6B3E08'],
            glow: '#FFB838',
            subGlow: '#FFF3B8',
            stone: '#473E32',
            trim: '#E0B85A',
            backing: '#1D1812'
        },
        celestial_lotus: {
            ramp: ['#FFFFFF', '#FFD1EC', '#F25CA8', '#4F1240'],
            glow: '#FF6EC4',
            subGlow: '#FFE0F5',
            stone: '#3B2D3E',
            trim: '#D8C2A8',
            backing: '#1B141E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_vitality;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        scaleVal: radius,
        rOuter: radius * 0.96,
        rMid: radius * 0.72,
        rInner: radius * 0.48,
        rBacking: radius * 1.03,
        rCore: radius * 0.19,
        rGimbal: radius * 0.27,
        backingH: 0.018,
        ringY: 0.026,
        midRingY: 0.16 * radius,
        coreY: 0.64 * radius,
        auraH: 1.28 * radius
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texStream = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texSwirl = makeVfxFlipbookTexture('magic_swirl', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_ring_backing', 'stone_mineral', {
        color: pal.backing, roughness: 0.90, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matStone = makeMat('mat_ring_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.06, microTexture: true, microKind: 'stone'
    });
    const matTrim = makeMat('mat_ring_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matRuneMask = makeMat('mat_ring_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_ring_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.75,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.75, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matStreamMask = makeMat('mat_ring_stream_mask', 'emissive_core', {
        color: '#FFFFFF', map: texStream, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matSwirlFlipbook = makeMat('mat_ring_swirl_flipbook', 'emissive_core', {
        color: '#FFFFFF', map: texSwirl, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_ring_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.92,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.92, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_ring_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.62,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.62, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matSealDecal = makeCanvasDecal('mat_healing_seal_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.46;
        ctx.clearRect(0, 0, w, h);

        const grad = ctx.createRadialGradient(cx, cy, rMax * 0.06, cx, cy, rMax);
        grad.addColorStop(0.0, 'rgba(255,255,255,0.92)');
        grad.addColorStop(0.35, pal.subGlow);
        grad.addColorStop(0.75, pal.glow);
        grad.addColorStop(1.0, 'rgba(0,0,0,0.0)');
        ctx.fillStyle = grad;
        ctx.globalAlpha = 0.24;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1.0;

        ctx.strokeStyle = pal.glow;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.92, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.subGlow;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.78, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.42, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            const r0 = i % 2 === 0 ? rMax * 0.78 : rMax * 0.82;
            const r1 = rMax * 0.91;
            ctx.strokeStyle = i % 2 === 0 ? '#FFFFFF' : pal.glow;
            ctx.lineWidth = i % 2 === 0 ? 5 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx.stroke();
        }

        for (let p = 0; p < 8; p++) {
            const a = (p / 8) * Math.PI * 2;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(a);
            ctx.strokeStyle = p % 2 === 0 ? '#FFFFFF' : pal.subGlow;
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(0, -rMax * 0.42);
            ctx.quadraticCurveTo(rMax * 0.14, -rMax * 0.60, 0, -rMax * 0.76);
            ctx.quadraticCurveTo(-rMax * 0.14, -rMax * 0.60, 0, -rMax * 0.42);
            ctx.stroke();
            ctx.restore();
        }

        const armL = rMax * 0.28;
        const armW = rMax * 0.10;
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.roundRect(cx - armW * 0.5, cy - armL, armW, armL * 2, 10);
        ctx.roundRect(cx - armL, cy - armW * 0.5, armL * 2, armW, 10);
        ctx.fill();
    }, {
        size: 512,
        clipCircle: true,
        roughness: 0.25,
        metalness: 0.0,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.72,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const fxPreset = roleProfile.materialEffects || { scrollUV: [0.3, -1.1], pulseHz: 1.3, pulseAmpRange: [0.75, 1.3], flipbookFps: 16 };
    registerMaterialEffect(matGlyphMask, { scrollUV: [0.30, 0], pulseHz: fxPreset.pulseHz || 1.3, pulseAmpRange: [0.78, 1.28] });
    registerMaterialEffect(matStreamMask, { scrollUV: [0, -1.15], pulseHz: 1.5, pulseAmpRange: [0.74, 1.32] });
    registerMaterialEffect(matSwirlFlipbook, { flipbookGrid: [4, 4], flipbookFps: fxPreset.flipbookFps || 16, pulseHz: 1.5, pulseAmpRange: [0.80, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_vitality;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ring_backing) matByName.mat_ring_backing.color.set(p.backing);
        if (matByName.mat_ring_stone) matByName.mat_ring_stone.color.set(p.stone);
        if (matByName.mat_ring_trim) matByName.mat_ring_trim.color.set(p.trim);
        for (const [mName, dInt, nInt] of [
            ['mat_ring_rune_mask', 0.80, 1.55],
            ['mat_ring_glyph_mask', 0.75, 1.50],
            ['mat_ring_stream_mask', 0.72, 1.45],
            ['mat_ring_swirl_flipbook', 0.78, 1.55],
            ['mat_ring_core_solid', 0.92, 1.75],
            ['mat_ring_halo_blend', 0.62, 1.30],
            ['mat_healing_seal_decal', 0.72, 1.45]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rBacking, 0],
        [L.rBacking, L.backingH * 0.65],
        [L.rOuter * 1.01, L.backingH],
        [0, L.backingH]
    ], 32);
    const backingMesh = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    const bezelPts = [];
    for (let i = 0; i < 32; i++) {
        const a = (i / 32) * Math.PI * 2;
        bezelPts.push([Math.cos(a) * L.rOuter * 1.01, L.backingH * 0.92, Math.sin(a) * L.rOuter * 1.01]);
    }
    const bezelGeo = makeTaperedTube(bezelPts, 0.022 * L.scaleVal, 32, 8, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] });
    const bezelMesh = markNamedPart(makeMesh('vfx_outer_bezel', bezelGeo, matTrim));
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * L.scaleVal, 0)));
    for (let s = 0; s < 8; s++) {
        const a = (s / 8) * Math.PI * 2;
        const stud = makeMesh(`vfx_bezel_stud_${s + 1}`, studGeo, matTrim);
        stud.position.set(Math.cos(a) * L.rOuter * 1.01, L.backingH * 1.12, Math.sin(a) * L.rOuter * 1.01);
        stud.scale.set(1.0, 0.72, 1.0);
        stud.rotation.y = -a;
        animGroup.add(stud);
    }
    studGeo.dispose();

    const decalSpan = L.rOuter * 1.80;
    mountSurfaceDecal('vfx_healing_seal_decal', backingMesh, matSealDecal, [decalSpan, decalSpan], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.ringY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const outerDiscGeo = new THREE.RingGeometry(L.rMid * 0.84, L.rOuter * 0.97, 32);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('vfx_outer_rune_disc', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    const plusA = 0.072 * L.scaleVal;
    const plusW = 0.024 * L.scaleVal;
    const plusPts = [
        [-plusW, plusA], [plusW, plusA], [plusW, plusW], [plusA, plusW],
        [plusA, -plusW], [plusW, -plusW], [plusW, -plusA], [-plusW, -plusA],
        [-plusW, -plusW], [-plusA, -plusW], [-plusA, plusW], [-plusW, plusW]
    ];
    const plusGeo = makeBeveledExtrude(plusPts, 0.026 * L.scaleVal, 0.005 * L.scaleVal, {
        axis: 'z', bevelSegments: 2, cornerRadius: 0.004 * L.scaleVal
    });

    const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.11 * L.scaleVal],
        [0.068 * L.scaleVal, -0.02 * L.scaleVal],
        [0.082 * L.scaleVal, 0.05 * L.scaleVal],
        [0.044 * L.scaleVal, 0.13 * L.scaleVal],
        [0, 0.16 * L.scaleVal]
    ], 6)));
    const collarGeo = makeLatheProfile([
        [0.068 * L.scaleVal, -0.015 * L.scaleVal],
        [0.090 * L.scaleVal, -0.015 * L.scaleVal],
        [0.090 * L.scaleVal, 0.022 * L.scaleVal],
        [0.068 * L.scaleVal, 0.022 * L.scaleVal]
    ], 6);

    for (let i = 0; i < pillarCount; i++) {
        const ang = (i / pillarCount) * Math.PI * 2;
        const liftY = (0.20 + (i % 2) * 0.14) * L.scaleVal;
        const rStone = L.rOuter * 0.87;
        const tiltX = (rand() - 0.5) * 0.12;
        const tiltZ = (rand() - 0.5) * 0.12;

        const st = makeMesh(`vfx_rune_stone_${i + 1}`, stoneGeo, matStone);
        st.position.set(Math.cos(ang) * rStone, liftY, Math.sin(ang) * rStone);
        st.rotation.set(tiltX, -ang, tiltZ);
        st.userData.allowFloat = true;
        ringOuterPivot.add(st);

        const col = makeMesh(`vfx_stone_collar_${i + 1}`, collarGeo, matTrim);
        col.position.set(Math.cos(ang) * rStone, liftY + 0.02 * L.scaleVal, Math.sin(ang) * rStone);
        col.rotation.set(tiltX, -ang, tiltZ);
        col.userData.allowFloat = true;
        ringOuterPivot.add(col);

        const plusAng = ang + Math.PI / pillarCount;
        const rPlus = L.rMid * 0.96;
        const plusM = makeMesh(`vfx_heal_plus_${i + 1}`, plusGeo, matCoreSolid, false);
        plusM.position.set(Math.cos(plusAng) * rPlus, (0.34 + (i % 2) * 0.18) * L.scaleVal, Math.sin(plusAng) * rPlus);
        plusM.rotation.y = -plusAng + Math.PI * 0.5;
        plusM.userData.allowFloat = true;
        ringOuterPivot.add(plusM);
    }
    stoneGeo.dispose();
    collarGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.midRingY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -18, spinAxis: 'y', bobAmpMeters: 0.04, bobHz: 0.80 }
    }));

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rInner * 0.88, L.rInner * 1.12, 0.16 * L.scaleVal, {
            arcDeg: 102, startDeg: a * 120, waveCount: 4
        });
        const arcM = makeMesh(`vfx_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcM.userData.allowFloat = true;
        ringInnerPivot.add(arcM);
        arcGeo.dispose();
    }

    if (ringTiers >= 2) {
        for (let b = 0; b < 3; b++) {
            const midArcGeo = makeShockwaveRingGeo(L.rMid * 0.84, L.rMid * 1.04, 0.22 * L.scaleVal, {
                arcDeg: 96, startDeg: b * 120 + 60, waveCount: 3
            });
            const midArcM = makeMesh(`vfx_mid_ribbon_${b + 1}`, midArcGeo, matStreamMask, false);
            midArcM.position.y = 0.20 * L.scaleVal;
            midArcM.userData.allowFloat = true;
            ringInnerPivot.add(midArcM);
            midArcGeo.dispose();
        }
    }

    if (ringTiers >= 3) {
        for (let c = 0; c < 3; c++) {
            const topArcGeo = makeShockwaveRingGeo(L.rInner * 0.64, L.rInner * 0.86, 0.14 * L.scaleVal, {
                arcDeg: 100, startDeg: c * 120 + 30, waveCount: 5
            });
            const topArcM = makeMesh(`vfx_upper_halo_${c + 1}`, topArcGeo, matGlyphMask, false);
            topArcM.position.y = 0.56 * L.scaleVal;
            topArcM.userData.allowFloat = true;
            ringInnerPivot.add(topArcM);
            topArcGeo.dispose();
        }
    }

    if (hasAuraCanopy) {
        const vortexGeo = makeErodedVortexGeo(L.rInner * 0.54, L.rOuter * 0.80, L.auraH, {
            radialSeg: 22, heightSeg: 8, twistTurns: 0.95, waistPinch: 0.82
        });
        const vortexMesh = markNamedPart(makeMesh('vfx_aura_canopy', vortexGeo, matStreamMask, false));
        vortexMesh.position.y = -0.08 * L.scaleVal;
        vortexMesh.userData.allowFloat = true;
        ringInnerPivot.add(vortexMesh);
        vortexGeo.dispose();

        const petalGeo = makeCurvedPatch(0.26 * L.scaleVal, 0.34 * L.scaleVal, 0.008 * L.scaleVal, 0.85, 0.25, { segX: 6, segY: 6, oval: 0.4 });
        for (let p = 0; p < 4; p++) {
            const pa = (p / 4) * Math.PI * 2 + 0.4;
            const petal = makeMesh(`vfx_swirl_petal_${p + 1}`, petalGeo, matSwirlFlipbook, false);
            petal.position.set(Math.cos(pa) * L.rMid * 0.78, (0.36 + (p % 2) * 0.18) * L.scaleVal, Math.sin(pa) * L.rMid * 0.78);
            petal.rotation.y = -pa + Math.PI * 0.5;
            petal.userData.allowFloat = true;
            ringInnerPivot.add(petal);
        }
        petalGeo.dispose();
    }

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.055, bobHz: 0.85 }
    }));

    const coreGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1));
    const corePair = makeVolumetricShellPair('vfx_healing_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    floatPivot.add(corePair.group);
    coreGeo.dispose();

    const gimbalPts = [];
    for (let g = 0; g < 24; g++) {
        const ga = (g / 24) * Math.PI * 2;
        gimbalPts.push([Math.cos(ga) * L.rGimbal, Math.sin(ga) * L.rGimbal * 0.32, Math.sin(ga) * L.rGimbal]);
    }
    const gimbalGeo = makeTaperedTube(gimbalPts, 0.014 * L.scaleVal, 24, 8, { closed: true, profile: 'round' });
    const gimbalMesh = markNamedPart(makeMesh('vfx_core_gimbal', gimbalGeo, matTrim));
    gimbalMesh.userData.allowFloat = true;
    floatPivot.add(gimbalMesh);
    gimbalGeo.dispose();

    const heroPlus = markNamedPart(makeMesh('vfx_hero_plus', plusGeo, matCoreSolid, false));
    heroPlus.position.set(0, L.rCore * 1.55, 0);
    heroPlus.scale.setScalar(1.35);
    heroPlus.userData.allowFloat = true;
    floatPivot.add(heroPlus);
    plusGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.042 * L.scaleVal, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.38;
        const mote = makeMesh(`vfx_heal_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * 0.34 * L.scaleVal, (m % 2 === 0 ? 0.12 : -0.12) * L.scaleVal, Math.sin(ma) * 0.34 * L.scaleVal);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_healing_ring_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}