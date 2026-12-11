// Asset: glowing_floor_message_rune | Pack: world_signifier_pack | OpenPoly3D V1.0 Recipe
// Ground message signifier: carved dark-backing seal + 512px runic script decal + counter-rotating MASK glyph rings + bobbing crystal core.
// Zero-flicker glTF 2.0 hybrid (MASK cutouts + single volumetric BLEND halo cap) with rotary_mechanism idleMotion & materialEffects.

export const meta = {
    id: 'glowing_floor_message_rune',
    name: 'Glowing Floor Message Rune',
    pack: 'world_signifier_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'world_message', 'night_beacon'],
    sceneTags: ['vfx', 'rune', 'message', 'signifier', 'floor', 'fantasy', 'rpg'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ember_gold', options: ['ember_gold', 'phantom_cyan', 'blood_warning'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        stoneCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasWhisperSpiral: { type: 'boolean', group: 'structure', default: true },
        hasSignifierCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Ember Message Seal',
            values: { colorway: 'ember_gold', accentColor: '', radius: 1.0, stoneCount: 6, hasWhisperSpiral: true, hasSignifierCrest: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Whisper Script',
            values: { colorway: 'phantom_cyan', accentColor: '', radius: 0.75, stoneCount: 4, hasWhisperSpiral: false, hasSignifierCrest: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Blood Warning',
            values: { colorway: 'blood_warning', accentColor: '', radius: 1.35, stoneCount: 8, hasWhisperSpiral: true, hasSignifierCrest: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Guidance Beacon',
            values: { colorway: 'ember_gold', accentColor: '#FF9E2C', radius: 1.05, stoneCount: 6, hasWhisperSpiral: true, hasSignifierCrest: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Phantom Crest Marker',
            values: { colorway: 'phantom_cyan', accentColor: '#00E5FF', radius: 1.20, stoneCount: 8, hasWhisperSpiral: false, hasSignifierCrest: true, nightMode: false }
        }
    },
    relatedAssets: ['quest_beacon_obelisk', 'summoning_portal_seal', 'waypoint_lantern_marker', 'arcane_barrier_ward'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeErodedVortexGeo,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ember_gold', 'phantom_cyan', 'blood_warning'], 'ember_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const stoneCount = clampInt(options.stoneCount, 4, 8, 6);
    const hasWhisperSpiral = options.hasWhisperSpiral !== undefined ? Boolean(options.hasWhisperSpiral) : true;
    const hasSignifierCrest = options.hasSignifierCrest !== undefined ? Boolean(options.hasSignifierCrest) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, stoneCount, hasWhisperSpiral, hasSignifierCrest, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        ember_gold: {
            ramp: ['#FFFFFF', '#FFF0A8', '#FF9E2C', '#5C2C06'],
            glow: '#FF9E2C',
            script: '#FFE499',
            stone: '#3E3A36',
            backing: '#1A1817',
            brass: '#C99742'
        },
        phantom_cyan: {
            ramp: ['#FFFFFF', '#A8F9FF', '#00B8FF', '#12224A'],
            glow: '#00E5FF',
            script: '#B8FAFF',
            stone: '#333C4A',
            backing: '#141922',
            brass: '#8EA2B5'
        },
        blood_warning: {
            ramp: ['#FFF0E6', '#FF7A59', '#D92332', '#380810'],
            glow: '#FF3B5C',
            script: '#FFB3BA',
            stone: '#3B2C30',
            backing: '#1B1316',
            brass: '#B06A4B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ember_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rScale: radius,
        rBacking: radius * 1.02,
        rFlatCap: radius * 0.76,
        rOuter: radius * 0.94,
        rInner: radius * 0.56,
        slabH: 0.024 * radius,
        outerRingY: 0.032 * radius,
        innerRingY: 0.14 * radius,
        coreY: 0.64 * radius,
        spiralH: 1.05 * radius,
        rCore: 0.14 * radius,
        rMote: 0.038 * radius,
        stoneCount,
        hasWhisperSpiral,
        hasSignifierCrest
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texDissolve = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_rune_backing', 'stone_mineral', {
        color: pal.backing, roughness: 0.90, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matStone = makeMat('mat_rune_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.05, microTexture: true, microKind: 'stone'
    });
    const matBrass = makeMat('mat_rune_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86, microTexture: true, microKind: 'metal'
    });
    const matRuneMask = makeMat('mat_rune_outer_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_rune_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matSpiralMask = makeMat('mat_rune_spiral_mask', 'emissive_core', {
        color: '#FFFFFF', map: texDissolve, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.68,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.68, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_rune_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.92,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.92, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_rune_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.60,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.60, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matScriptDecal = makeCanvasDecal('mat_floor_message_script', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;

        ctx.fillStyle = pal.backing;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.92, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.script;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.83, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            const r0 = rad * (i % 3 === 0 ? 0.83 : 0.86);
            const r1 = rad * 0.92;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx.stroke();
        }

        const rowYs = [cy - rad * 0.30, cy - rad * 0.04, cy + rad * 0.22];
        const rowLens = [0.56, 0.66, 0.44];
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (let r = 0; r < rowYs.length; r++) {
            const ry = rowYs[r];
            const halfSpan = rad * rowLens[r];
            ctx.strokeStyle = glowHex;
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.moveTo(cx - halfSpan, ry + 14);
            ctx.lineTo(cx + halfSpan, ry + 14);
            ctx.stroke();

            const glyphCount = r === 1 ? 7 : r === 0 ? 6 : 5;
            const step = (halfSpan * 1.85) / glyphCount;
            ctx.strokeStyle = '#FFFFFF';
            ctx.lineWidth = 5.5;
            for (let g = 0; g < glyphCount; g++) {
                const gx = cx - halfSpan * 0.92 + step * (g + 0.5);
                const gh = 22;
                const gw = step * 0.34;
                ctx.beginPath();
                ctx.moveTo(gx, ry - gh);
                ctx.lineTo(gx, ry + gh * 0.45);
                const pattern = (g + r * 2) % 4;
                if (pattern === 0) {
                    ctx.moveTo(gx - gw, ry - gh * 0.5);
                    ctx.lineTo(gx + gw, ry - gh * 0.1);
                    ctx.lineTo(gx - gw * 0.4, ry + gh * 0.35);
                } else if (pattern === 1) {
                    ctx.moveTo(gx - gw, ry - gh * 0.85);
                    ctx.lineTo(gx, ry - gh * 0.2);
                    ctx.lineTo(gx + gw, ry - gh * 0.85);
                } else if (pattern === 2) {
                    ctx.moveTo(gx - gw, ry - gh * 0.35);
                    ctx.lineTo(gx + gw, ry - gh * 0.35);
                    ctx.moveTo(gx, ry - gh * 0.85);
                    ctx.lineTo(gx + gw, ry + gh * 0.25);
                } else {
                    ctx.moveTo(gx - gw, ry - gh * 0.7);
                    ctx.lineTo(gx + gw, ry - gh * 0.7);
                    ctx.lineTo(gx - gw, ry + gh * 0.25);
                }
                ctx.stroke();
            }
        }

        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy + rad * 0.42);
        ctx.lineTo(cx + 16, cy + rad * 0.56);
        ctx.lineTo(cx, cy + rad * 0.70);
        ctx.lineTo(cx - 16, cy + rad * 0.56);
        ctx.closePath();
        ctx.fill();
    }, {
        size: 512,
        clipCircle: true,
        alphaTest: 0.35,
        transparent: false,
        roughness: 0.35,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.78,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.78,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const fxPreset = roleProfile.materialEffects || { scrollUV: [0.32, 0], pulseHz: 1.35, pulseAmpRange: [0.75, 1.30] };
    registerMaterialEffect(matGlyphMask, {
        scrollUV: [0.34, 0],
        pulseHz: fxPreset.pulseHz || 1.35,
        pulseAmpRange: fxPreset.pulseAmpRange || [0.75, 1.30]
    });
    registerMaterialEffect(matSpiralMask, {
        scrollUV: [0, -0.95],
        pulseHz: 1.65,
        pulseAmpRange: [0.70, 1.32]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ember_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rune_backing) matByName.mat_rune_backing.color.set(p.backing);
        if (matByName.mat_rune_stone) matByName.mat_rune_stone.color.set(p.stone);
        if (matByName.mat_rune_brass) matByName.mat_rune_brass.color.set(p.brass);
        for (const [mName, dInt, nInt] of [
            ['mat_rune_outer_mask', 0.85, 1.55],
            ['mat_rune_glyph_mask', 0.78, 1.45],
            ['mat_rune_spiral_mask', 0.68, 1.35],
            ['mat_rune_core_solid', 0.92, 1.75],
            ['mat_rune_halo_blend', 0.60, 1.25],
            ['mat_floor_message_script', 0.78, 1.45]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // Primary ground backing plinth (dark daylight contrast base with beveled rim)
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rBacking, 0],
        [L.rBacking, L.slabH * 0.55],
        [L.rBacking * 0.95, L.slabH],
        [L.rFlatCap * 1.04, L.slabH],
        [L.rFlatCap, L.slabH * 0.86],
        [0, L.slabH * 0.86]
    ], 32);
    const backingMesh = markNamedPart(makeMesh('rune_daylight_backing', backingGeo, matBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    // Recessed inner stone tablet cap (clean flat surface for 512px message script decal)
    const capGeo = makeLatheProfile([
        [0, L.slabH * 0.60],
        [L.rFlatCap * 0.98, L.slabH * 0.60],
        [L.rFlatCap * 0.96, L.slabH * 0.96],
        [0, L.slabH * 0.96]
    ], 32);
    const capMesh = markNamedPart(makeMesh('rune_script_tablet_cap', capGeo, matStone));
    animGroup.add(capMesh);
    capGeo.dispose();

    const decalDiam = L.rFlatCap * 0.96 * 2 * 0.90;
    const scriptDecal = mountSurfaceDecal('rune_script_decal', capMesh, matScriptDecal, [decalDiam, decalDiam], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        parent: animGroup
    });
    if (scriptDecal) markNamedPart(scriptDecal);

    // Secondary: 4 cardinal carved stone-and-brass anchor brackets + chunky rivets
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * L.rScale, 0.042 * L.rScale, 0.12 * L.rScale, 0.014 * L.rScale, 2, 2.3));
    const studGeo = makeLatheProfile([
        [0, 0],
        [0.026 * L.rScale, 0],
        [0.026 * L.rScale, 0.012 * L.rScale],
        [0.016 * L.rScale, 0.024 * L.rScale],
        [0, 0.026 * L.rScale]
    ], 10);
    for (let c = 0; c < 4; c++) {
        const ang = c * Math.PI * 0.5 + Math.PI * 0.25;
        const rPos = L.rBacking * 0.94;
        const bx = Math.cos(ang) * rPos;
        const bz = Math.sin(ang) * rPos;
        const br = makeMesh(`rune_anchor_bracket_${c + 1}`, bracketGeo, matStone);
        br.position.set(bx, L.slabH * 0.75, bz);
        br.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(br);

        const stud = makeMesh(`rune_anchor_stud_${c + 1}`, studGeo, matBrass);
        stud.position.set(bx, L.slabH * 0.75 + 0.016 * L.rScale, bz);
        animGroup.add(stud);
    }
    bracketGeo.dispose();
    studGeo.dispose();

    // Asymmetric focal story prop: tilted carved waystone marker anchored into outer rim
    const stelePts = [
        [-0.065 * L.rScale, 0],
        [0.065 * L.rScale, 0],
        [0.052 * L.rScale, 0.19 * L.rScale],
        [0.0, 0.25 * L.rScale],
        [-0.052 * L.rScale, 0.19 * L.rScale]
    ];
    const steleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stelePts, 0.042 * L.rScale, 0.010 * L.rScale, { bevelSegments: 2 }));
    const steleMesh = markNamedPart(makeMesh('rune_waystone_stele', steleGeo, matStone));
    const steleAng = 0.42;
    steleMesh.position.set(Math.cos(steleAng) * L.rBacking * 0.92, L.slabH * 0.40, Math.sin(steleAng) * L.rBacking * 0.92);
    steleMesh.rotation.set(0.10, -steleAng + Math.PI * 0.5, -0.08);
    animGroup.add(steleMesh);
    steleGeo.dispose();

    // Counter-rotating outer rune pivot (MASK ring + orbiting sculpted runestone tablets)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.outerRingY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerDiscGeo = new THREE.RingGeometry(L.rInner * 1.18, L.rOuter, 32);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = markNamedPart(makeMesh('rune_outer_glyph_ring', outerDiscGeo, matRuneMask, false));
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    const tabletPts = [
        [-0.048 * L.rScale, -0.095 * L.rScale],
        [0.048 * L.rScale, -0.095 * L.rScale],
        [0.062 * L.rScale, 0.045 * L.rScale],
        [0.0, 0.115 * L.rScale],
        [-0.062 * L.rScale, 0.045 * L.rScale]
    ];
    const tabletGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tabletPts, 0.032 * L.rScale, 0.008 * L.rScale, { bevelSegments: 2 }));
    const claspGeo = makeRoundedBox(0.082 * L.rScale, 0.020 * L.rScale, 0.044 * L.rScale, 0.006 * L.rScale, 2, 2.2);
    for (let i = 0; i < L.stoneCount; i++) {
        const ang = (i / L.stoneCount) * Math.PI * 2;
        const rOrb = L.rOuter * 0.89;
        const yLev = (0.19 + (i % 2) * 0.13) * L.rScale;
        const tiltX = (rand() - 0.5) * 0.14;
        const tiltZ = (rand() - 0.5) * 0.14;

        const tab = makeMesh(`rune_tablet_${i + 1}`, tabletGeo, matStone);
        tab.position.set(Math.cos(ang) * rOrb, yLev, Math.sin(ang) * rOrb);
        tab.rotation.set(tiltX, -ang + Math.PI * 0.5, tiltZ);
        tab.userData.allowFloat = true;
        ringOuterPivot.add(tab);

        const clasp = makeMesh(`rune_tablet_clasp_${i + 1}`, claspGeo, matBrass);
        clasp.position.set(0, -0.055 * L.rScale, 0);
        clasp.userData.allowFloat = true;
        tab.add(clasp);
    }
    tabletGeo.dispose();
    claspGeo.dispose();

    // Counter-rotating inner glyph arc pivot (3 sector-split MASK arcs + optional whisper spiral)
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.innerRingY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: -18, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.75 }
    }));

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rInner * 0.80, L.rInner * 1.06, 0.11 * L.rScale, {
            arcDeg: 102,
            startDeg: a * 120,
            waveCount: 3
        });
        const arcMesh = makeMesh(`rune_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcMesh.userData.allowFloat = true;
        ringInnerPivot.add(arcMesh);
        arcGeo.dispose();
    }

    if (L.hasWhisperSpiral) {
        const spiralGeo = makeErodedVortexGeo(0.20 * L.rScale, 0.58 * L.rScale, L.spiralH, {
            radialSeg: 20,
            heightSeg: 8,
            twistTurns: 1.15,
            waistPinch: 0.22
        });
        const spiralMesh = markNamedPart(makeMesh('rune_whisper_spiral', spiralGeo, matSpiralMask, false));
        spiralMesh.position.set(0, 0.02 * L.rScale, 0);
        spiralMesh.userData.allowFloat = true;
        ringInnerPivot.add(spiralMesh);
        spiralGeo.dispose();
    }

    // Y-bobbing hovering message signifier core (1 volumetric BLEND halo cap + optional dark-bezel crest)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-0.07, 0.07] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.05, bobHz: 0.85 }
    }));

    const coreGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0));
    coreGeo.scale(0.78, 1.48, 0.78);
    const corePair = makeVolumetricShellPair('vfx_message_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    floatPivot.add(corePair.group);
    coreGeo.dispose();

    if (L.hasSignifierCrest) {
        const outerDiamond = [
            [0, 0.29 * L.rScale],
            [0.21 * L.rScale, 0],
            [0, -0.29 * L.rScale],
            [-0.21 * L.rScale, 0]
        ];
        const innerHole = [
            [0, 0.21 * L.rScale],
            [-0.14 * L.rScale, 0],
            [0, -0.21 * L.rScale],
            [0.14 * L.rScale, 0]
        ];
        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerDiamond, 0.026 * L.rScale, 0.007 * L.rScale, {
            bevelSegments: 2,
            holes: [innerHole]
        }));
        const crestMesh = markNamedPart(makeMesh('rune_signifier_crest', crestGeo, matBrass));
        crestMesh.userData.allowFloat = true;
        floatPivot.add(crestMesh);
        crestGeo.dispose();

        const wingPts = [
            [0, -0.04 * L.rScale],
            [0.11 * L.rScale, 0.02 * L.rScale],
            [0.15 * L.rScale, 0.08 * L.rScale],
            [0.02 * L.rScale, 0.04 * L.rScale]
        ];
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.018 * L.rScale, 0.005 * L.rScale, { bevelSegments: 2 }));
        for (const [idx, sgn] of [-1, 1].entries()) {
            const wing = makeMesh(`rune_crest_wing_${idx === 0 ? 'r' : 'l'}`, wingGeo, matBrass);
            wing.position.set(sgn * 0.20 * L.rScale, 0.04 * L.rScale, 0);
            if (sgn < 0) wing.rotation.y = Math.PI;
            wing.userData.allowFloat = true;
            floatPivot.add(wing);
        }
        wingGeo.dispose();
    }

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(L.rMote, 0));
    const moteTotal = L.hasWhisperSpiral ? 6 : 4;
    for (let m = 0; m < moteTotal; m++) {
        const ma = (m / moteTotal) * Math.PI * 2 + 0.4;
        const rOrbit = (0.30 + (m % 2) * 0.08) * L.rScale;
        const my = ((m % 3) - 1) * 0.14 * L.rScale;
        const mote = makeMesh(`rune_ember_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * rOrbit, my, Math.sin(ma) * rOrbit);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_rune_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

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