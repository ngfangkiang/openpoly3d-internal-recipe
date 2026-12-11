// Asset: hovering_angelic_mechanical_ring | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | Pivot: center (locked)
// Concentric counter-rotating seraphic mechanical halo with Ophanim ocular pods, clockwork winglets, and volumetric core.

export const meta = {
    id: 'hovering_angelic_mechanical_ring',
    name: 'Hovering Angelic Mechanical Ring',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['aerial_vfx', 'rotary_halo', 'night_beacon'],
    sceneTags: ['vfx', 'angelic', 'mechanical', 'halo', 'ring', 'clockwork', 'paladin', 'holy', 'celestial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'seraphic_gold', options: ['seraphic_gold', 'celestial_ivory', 'astral_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 0.95, min: 0.70, max: 1.25, step: 0.15 },
        wingletCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasInnerGimbal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Seraphic Clockwork Halo', values: { colorway: 'seraphic_gold', accentColor: '', radius: 0.95, wingletCount: 6, hasInnerGimbal: true, nightMode: false } },
        compact_min: { label: 'Compact Ivory Halo', values: { colorway: 'celestial_ivory', accentColor: '', radius: 0.70, wingletCount: 4, hasInnerGimbal: false, nightMode: false } },
        grand_max: { label: 'Grand Ophanim Crown', values: { colorway: 'seraphic_gold', accentColor: '', radius: 1.25, wingletCount: 8, hasInnerGimbal: true, nightMode: false } },
        night_or_state: { label: 'Astral Vigil Surge', values: { colorway: 'astral_obsidian', accentColor: '#00E5FF', radius: 1.00, wingletCount: 6, hasInnerGimbal: true, nightMode: true } },
        alt_silhouette: { label: 'Radiant Ivory Pinion', values: { colorway: 'celestial_ivory', accentColor: '#FF9E2C', radius: 1.10, wingletCount: 8, hasInnerGimbal: false, nightMode: false } }
    },
    relatedAssets: ['seraphic_clockwork_wings', 'celestial_astrolabe_staff', 'ophanim_sanctum_altar', 'angelic_aegis_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeBeveledExtrude, makeCogPoints, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeFeatherGeo, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferPropVfxRoleProfile, registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['seraphic_gold', 'celestial_ivory', 'astral_obsidian'], 'seraphic_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.70, 1.25, 0.95);
    const wingletCount = clampInt(options.wingletCount, 4, 8, 6);
    const hasInnerGimbal = options.hasInnerGimbal !== undefined ? Boolean(options.hasInnerGimbal) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, wingletCount, hasInnerGimbal, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, hostRoleTrack: 'paladin_knight'
    });

    const PALETTES = {
        seraphic_gold: {
            primary: '#F3EBDC',
            brass: '#D4A24C',
            chassis: '#2A303C',
            featherTip: '#D4A24C',
            lens: '#7CE4FF',
            glow: '#FFB732',
            ramp: roleProfile.colorRamp4 || ['#FFFFFF', '#FFF2A6', '#F2A93B', '#5C3808']
        },
        celestial_ivory: {
            primary: '#FAF6EE',
            brass: '#C9B07A',
            chassis: '#353C4A',
            featherTip: '#76B5E8',
            lens: '#90E0FF',
            glow: '#FFCA66',
            ramp: ['#FFFFFF', '#FFF6D1', '#F5BA4B', '#5E4212']
        },
        astral_obsidian: {
            primary: '#3A4150',
            brass: '#C8A86B',
            chassis: '#1B202A',
            featherTip: '#4ECDF2',
            lens: '#44E5FF',
            glow: '#00E5FF',
            ramp: ['#FFFFFF', '#99F6FF', '#0077FF', '#141B38']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.seraphic_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        R: radius,
        rOuter: radius * 0.92,
        rOuterInner: radius * 0.73,
        rBezelOuter: radius * 0.85,
        rBezelInner: radius * 0.71,
        outerDepth: radius * 0.11,
        bezelDepth: radius * 0.135,
        clampDepth: radius * 0.165,
        rGimbalOuter: radius * 0.61,
        rGimbalInner: radius * 0.52,
        gimbalDepth: radius * 0.068,
        rCore: radius * 0.21,
        rCoreCage: radius * 0.28,
        rCog: radius * 0.145,
        rEye: radius * 0.072,
        wingletLen: radius * 0.56,
        wingletW: radius * 0.145,
        wingletCount,
        hasInnerGimbal: hasInnerGimbal ? 1 : 0
    });

    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matPrimary = makeMat('mat_halo_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.44, metalness: 0.08, weathering: 'subtle',
        microTexture: true, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_halo_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matChassis = makeMat('mat_halo_chassis', 'secondary_trim', {
        color: pal.chassis, roughness: 0.56, metalness: 0.40, hdrMetalness: 0.72,
        microTexture: true, microKind: 'panel_lines'
    });
    const matFeatherTip = makeMat('mat_halo_feather_tip', 'cloth_accent', {
        color: pal.featherTip, roughness: 0.34, metalness: 0.36, hdrMetalness: 0.68
    });
    const matLens = makeMat('mat_halo_lens', 'glass_clear', {
        color: pal.lens, roughness: 0.10, metalness: 0.22,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_halo_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matRuneMask = makeMat('mat_halo_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_halo_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_halo_aura_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.60,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.60, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matSealDecal = makeCanvasDecal('mat_halo_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: '#1E2430', primaryColor: pal.brass, accentColor: glowHex, transparentBg: false
        });
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = Math.max(3, w * 0.024);
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF7D6';
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const rTip = (i % 2 === 0 ? 0.28 : 0.18) * w;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rTip, cy + Math.sin(a) * rTip);
            ctx.lineTo(cx + Math.cos(a + 0.28) * w * 0.07, cy + Math.sin(a + 0.28) * w * 0.07);
            ctx.lineTo(cx + Math.cos(a - 0.28) * w * 0.07, cy + Math.sin(a - 0.28) * w * 0.07);
            ctx.closePath();
            ctx.fill();
        }
    }, {
        size: 256, clipCircle: true, roughness: 0.24, metalness: 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerMaterialEffect(matGlyphMask, {
        scrollUV: roleProfile.materialEffects ? roleProfile.materialEffects.scrollUV : [0.35, 0],
        pulseHz: roleProfile.materialEffects ? roleProfile.materialEffects.pulseHz : 1.35,
        pulseAmpRange: [0.75, 1.30]
    });
    registerMaterialEffect(matRuneMask, {
        scrollUV: [-0.28, 0], pulseHz: 1.6, pulseAmpRange: [0.72, 1.28]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.seraphic_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_halo_primary) matByName.mat_halo_primary.color.set(p.primary);
        if (matByName.mat_halo_brass) matByName.mat_halo_brass.color.set(p.brass);
        if (matByName.mat_halo_chassis) matByName.mat_halo_chassis.color.set(p.chassis);
        if (matByName.mat_halo_feather_tip) matByName.mat_halo_feather_tip.color.set(p.featherTip);
        if (matByName.mat_halo_lens) {
            matByName.mat_halo_lens.color.set(p.lens);
            setDayEmissive(matByName.mat_halo_lens, g, 0.30);
            setNightEmissive(matByName.mat_halo_lens, g, 0.85);
        }
        for (const [mName, dInt, nInt] of [
            ['mat_halo_glyph_mask', 0.78, 1.55],
            ['mat_halo_rune_mask', 0.72, 1.45],
            ['mat_halo_core_solid', 0.95, 1.85],
            ['mat_halo_aura_blend', 0.60, 1.30],
            ['mat_halo_crest_decal', 0.35, 1.15]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const makeCirclePts = (r, segs, cw = false, notchAmp = 0, notchFreq = 0) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const t = i / segs;
            const ang = (cw ? -1 : 1) * t * Math.PI * 2;
            const rad = notchAmp ? r + Math.cos(ang * notchFreq) * notchAmp : r;
            pts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
        return pts;
    };

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, 0, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.85 }
    }));

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', floatPivot, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerPts = makeCirclePts(L.rOuter, 32, false, 0.022 * L.R, 8);
    const outerHole = makeCirclePts(L.rOuterInner, 28, true);
    const outerArmorGeo = makeBeveledExtrude(outerPts, L.outerDepth, 0.015 * L.R, {
        holes: [outerHole], bevelSegments: 2, bevelHighlight: 0.14
    });
    const outerArmorMesh = markNamedPart(makeMesh('halo_outer_armor_ring', outerArmorGeo, matPrimary));
    outerArmorMesh.userData.allowFloat = true;
    ringOuterPivot.add(outerArmorMesh);
    outerArmorGeo.dispose();

    const bezelPts = makeCirclePts(L.rBezelOuter, 28, false);
    const bezelHole = makeCirclePts(L.rBezelInner, 24, true);
    const bezelGeo = makeBeveledExtrude(bezelPts, L.bezelDepth, 0.010 * L.R, {
        holes: [bezelHole], bevelSegments: 2
    });
    const bezelMesh = markNamedPart(makeMesh('halo_inner_chassis_bezel', bezelGeo, matChassis));
    bezelMesh.userData.allowFloat = true;
    ringOuterPivot.add(bezelMesh);
    bezelGeo.dispose();

    const clampGeo = makeRoundedBox(0.068 * L.R, 0.215 * L.R, L.clampDepth, 0.016 * L.R, 2);
    const rivetGeo = makeLatheProfile([
        [0, 0], [0.018 * L.R, 0], [0.020 * L.R, 0.012 * L.R], [0.010 * L.R, 0.020 * L.R], [0, 0.022 * L.R]
    ], 10);
    const rMidRing = (L.rOuter + L.rOuterInner) * 0.5;
    for (let c = 0; c < 8; c++) {
        const ang = (c / 8) * Math.PI * 2 + Math.PI / 8;
        const clampM = makeMesh(`halo_brass_clamp_${c + 1}`, clampGeo, matBrass);
        clampM.position.set(Math.cos(ang) * rMidRing, Math.sin(ang) * rMidRing, 0);
        clampM.rotation.z = ang - Math.PI * 0.5;
        clampM.userData.allowFloat = true;
        ringOuterPivot.add(clampM);

        for (const zSign of [1, -1]) {
            const riv = makeMesh(`halo_clamp_rivet_${c + 1}_${zSign > 0 ? 'f' : 'b'}`, rivetGeo, matChassis);
            riv.position.set(
                Math.cos(ang) * (rMidRing + 0.03 * L.R),
                Math.sin(ang) * (rMidRing + 0.03 * L.R),
                zSign * (L.clampDepth * 0.46)
            );
            riv.rotation.x = zSign > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            riv.userData.allowFloat = true;
            ringOuterPivot.add(riv);
        }
    }
    clampGeo.dispose();
    rivetGeo.dispose();

    const cogGeo = makeBeveledExtrude(makeCogPoints(10, L.rCog, L.rCog * 0.72, 0.46), 0.052 * L.R, 0.008 * L.R, {
        holes: [makeCirclePts(L.rCog * 0.34, 12, true)], bevelSegments: 2
    });
    const axleGeo = makeLatheProfile([
        [0, -0.055 * L.R], [0.042 * L.R, -0.055 * L.R], [0.048 * L.R, -0.040 * L.R],
        [0.036 * L.R, 0], [0.048 * L.R, 0.040 * L.R], [0.042 * L.R, 0.055 * L.R], [0, 0.055 * L.R]
    ], 12);
    const crestPlateGeo = makeLatheProfile([
        [0, -0.016 * L.R], [0.102 * L.R, -0.016 * L.R], [0.108 * L.R, 0], [0.102 * L.R, 0.016 * L.R], [0, 0.016 * L.R]
    ], 18);
    crestPlateGeo.rotateX(Math.PI * 0.5);

    for (let k = 0; k < 4; k++) {
        const ang = (k / 4) * Math.PI * 2;
        const gx = Math.cos(ang) * (L.rOuter + 0.01 * L.R);
        const gy = Math.sin(ang) * (L.rOuter + 0.01 * L.R);
        const cogM = makeMesh(`halo_cardinal_cog_${k + 1}`, cogGeo, matBrass);
        cogM.position.set(gx, gy, 0);
        cogM.userData.allowFloat = true;
        ringOuterPivot.add(cogM);

        const axM = makeMesh(`halo_cardinal_axle_${k + 1}`, axleGeo, matChassis);
        axM.position.set(gx, gy, 0);
        axM.rotation.x = Math.PI * 0.5;
        axM.userData.allowFloat = true;
        ringOuterPivot.add(axM);

        if (k === 1) {
            const crest = markNamedPart(makeMesh('halo_crown_medallion', crestPlateGeo, matBrass));
            crest.position.set(gx, gy + 0.015 * L.R, L.clampDepth * 0.52);
            crest.userData.allowFloat = true;
            ringOuterPivot.add(crest);
            const decalFront = mountSurfaceDecal('halo_crest_seal_front', crest, matSealDecal, [0.17 * L.R, 0.17 * L.R], {
                face: '+z', shape: 'circle', surfaceOffset: 0.0045
            });
            if (decalFront) decalFront.userData.allowFloat = true;

            const crestBack = makeMesh('halo_crown_medallion_back', crestPlateGeo, matBrass);
            crestBack.position.set(gx, gy + 0.015 * L.R, -L.clampDepth * 0.52);
            crestBack.userData.allowFloat = true;
            ringOuterPivot.add(crestBack);
            const decalBack = mountSurfaceDecal('halo_crest_seal_back', crestBack, matSealDecal, [0.17 * L.R, 0.17 * L.R], {
                face: '-z', shape: 'circle', surfaceOffset: 0.0045
            });
            if (decalBack) decalBack.userData.allowFloat = true;
        }
    }
    cogGeo.dispose();
    axleGeo.dispose();
    crestPlateGeo.dispose();

    const eyeBezelGeo = makeLatheProfile([
        [0, 0], [L.rEye * 1.18, 0], [L.rEye * 1.24, 0.022 * L.R], [L.rEye * 0.94, 0.036 * L.R], [0, 0.028 * L.R]
    ], 14);
    const eyeLensGeo = makeLatheProfile([
        [0, 0], [L.rEye * 0.84, 0], [L.rEye * 0.78, 0.024 * L.R], [L.rEye * 0.42, 0.042 * L.R], [0, 0.048 * L.R]
    ], 14);
    for (let e = 0; e < 4; e++) {
        const ang = (e / 4) * Math.PI * 2 + Math.PI * 0.25;
        const ex = Math.cos(ang) * rMidRing;
        const ey = Math.sin(ang) * rMidRing;
        for (const zSign of [1, -1]) {
            const podZ = zSign * (L.outerDepth * 0.46);
            const eBezel = makeMesh(`ophanim_eye_bezel_${e + 1}_${zSign > 0 ? 'f' : 'b'}`, eyeBezelGeo, matChassis);
            eBezel.position.set(ex, ey, podZ);
            eBezel.rotation.x = zSign > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            eBezel.userData.allowFloat = true;
            ringOuterPivot.add(eBezel);

            const eLens = makeMesh(`ophanim_eye_lens_${e + 1}_${zSign > 0 ? 'f' : 'b'}`, eyeLensGeo, matLens);
            eLens.position.set(ex, ey, podZ + zSign * 0.016 * L.R);
            eLens.rotation.x = zSign > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            eLens.userData.allowFloat = true;
            ringOuterPivot.add(eLens);
        }
    }
    eyeBezelGeo.dispose();
    eyeLensGeo.dispose();

    const bracketGeo = makeRoundedBox(0.095 * L.R, 0.072 * L.R, 0.076 * L.R, 0.014 * L.R, 2);
    const primFeatherGeo = makeFeatherGeo(L.wingletLen, L.wingletW, 0.024 * L.R, {
        segL: 5, ringPts: 6, droop: 0.05, curveX: 0.06, side: 'l', style: 'seraphim_mecha'
    });
    const covFeatherGeo = makeFeatherGeo(L.wingletLen * 0.62, L.wingletW * 0.84, 0.020 * L.R, {
        segL: 4, ringPts: 6, droop: 0.03, curveX: 0.04, side: 'l', style: 'seraphim_mecha'
    });
    for (let w = 0; w < L.wingletCount; w++) {
        const ang = (w / L.wingletCount) * Math.PI * 2 + Math.PI / L.wingletCount;
        const wAnchor = new THREE.Group();
        wAnchor.name = `halo_winglet_anchor_${w + 1}`;
        wAnchor.position.set(Math.cos(ang) * (L.rOuter - 0.025 * L.R), Math.sin(ang) * (L.rOuter - 0.025 * L.R), 0);
        wAnchor.rotation.z = ang - 0.34;
        ringOuterPivot.add(wAnchor);

        const brk = makeMesh(`halo_winglet_bracket_${w + 1}`, bracketGeo, matBrass);
        brk.position.set(0.025 * L.R, 0, 0);
        brk.userData.allowFloat = true;
        wAnchor.add(brk);

        const pFeath = makeMesh(`halo_winglet_primary_${w + 1}`, primFeatherGeo, matPrimary);
        pFeath.position.set(0.032 * L.R, 0, 0);
        pFeath.rotation.set(0, Math.PI * 0.5, Math.PI * 0.5);
        pFeath.userData.allowFloat = true;
        wAnchor.add(pFeath);

        const cFeath = makeMesh(`halo_winglet_covert_${w + 1}`, covFeatherGeo, matFeatherTip);
        cFeath.position.set(0.040 * L.R, 0.035 * L.R, 0.026 * L.R);
        cFeath.rotation.set(0, Math.PI * 0.5, Math.PI * 0.5 + 0.14);
        cFeath.userData.allowFloat = true;
        wAnchor.add(cFeath);
    }
    bracketGeo.dispose();
    primFeatherGeo.dispose();
    covFeatherGeo.dispose();

    for (let a = 0; a < 2; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rOuter * 1.04, L.rOuter * 1.17, 0.08 * L.R, {
            arcDeg: 112, startDeg: a * 180 + 20, waveCount: 3
        });
        arcGeo.rotateX(Math.PI * 0.5);
        const arcM = makeMesh(`halo_outer_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcM.userData.allowFloat = true;
        ringOuterPivot.add(arcM);
        arcGeo.dispose();
    }

    if (hasInnerGimbal) {
        const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', floatPivot, [0, 0, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -20, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const innerOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_offset', { rot: [0.24, 0, -0.20] });

        const gOuterPts = makeCirclePts(L.rGimbalOuter, 26, false);
        const gHolePts = makeCirclePts(L.rGimbalInner, 22, true);
        const gimbalGeo = makeBeveledExtrude(gOuterPts, L.gimbalDepth, 0.009 * L.R, {
            holes: [gHolePts], bevelSegments: 2, bevelHighlight: 0.12
        });
        const gimbalMesh = markNamedPart(makeMesh('halo_inner_gimbal_ring', gimbalGeo, matBrass));
        gimbalMesh.userData.allowFloat = true;
        innerOffset.add(gimbalMesh);
        gimbalGeo.dispose();

        const trunnionGeo = makeLatheProfile([
            [0, 0], [0.026 * L.R, 0], [0.022 * L.R, 0.14 * L.R], [0, 0.15 * L.R]
        ], 10);
        for (const sgn of [1, -1]) {
            const trun = makeMesh(`halo_gimbal_trunnion_${sgn > 0 ? 'top' : 'bot'}`, trunnionGeo, matChassis);
            trun.position.set(0, sgn * (L.rGimbalOuter - 0.015 * L.R), 0);
            trun.rotation.z = sgn > 0 ? 0 : Math.PI;
            trun.userData.allowFloat = true;
            innerOffset.add(trun);
        }
        trunnionGeo.dispose();

        const smCogGeo = makeBeveledExtrude(makeCogPoints(8, 0.088 * L.R, 0.060 * L.R, 0.45), 0.044 * L.R, 0.006 * L.R, {
            holes: [makeCirclePts(0.028 * L.R, 10, true)], bevelSegments: 1
        });
        for (const sgn of [1, -1]) {
            const sCog = makeMesh(`halo_gimbal_cog_${sgn > 0 ? 'l' : 'r'}`, smCogGeo, matChassis);
            sCog.position.set(sgn * (L.rGimbalOuter - 0.01 * L.R), 0, 0);
            sCog.userData.allowFloat = true;
            innerOffset.add(sCog);
        }
        smCogGeo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * L.R, 0)));
        const rGimbalMid = (L.rGimbalOuter + L.rGimbalInner) * 0.5;
        for (let n = 0; n < 4; n++) {
            const na = (n / 4) * Math.PI * 2 + Math.PI * 0.25;
            const nodeM = makeMesh(`halo_gimbal_prism_${n + 1}`, nodeGeo, matLens);
            nodeM.position.set(Math.cos(na) * rGimbalMid, Math.sin(na) * rGimbalMid, 0);
            nodeM.rotation.set(0.3, na, 0.2);
            nodeM.userData.allowFloat = true;
            innerOffset.add(nodeM);
        }
        nodeGeo.dispose();

        for (let b = 0; b < 2; b++) {
            const rArcGeo = makeShockwaveRingGeo(L.rGimbalInner * 0.84, L.rGimbalInner * 0.98, 0.055 * L.R, {
                arcDeg: 100, startDeg: b * 180 + 40, waveCount: 2
            });
            rArcGeo.rotateX(Math.PI * 0.5);
            const rArc = makeMesh(`halo_inner_rune_arc_${b + 1}`, rArcGeo, matRuneMask, false);
            rArc.userData.allowFloat = true;
            innerOffset.add(rArc);
            rArcGeo.dispose();
        }
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 26, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cagePts = makeCirclePts(L.rCoreCage, 16, false, 0.025 * L.R, 4);
    const cageHole = makeCirclePts(L.rCoreCage * 0.72, 16, true);
    const cageGeo = makeBeveledExtrude(cagePts, 0.056 * L.R, 0.008 * L.R, {
        holes: [cageHole], bevelSegments: 2
    });
    const cageMesh = markNamedPart(makeMesh('halo_core_bezel_cage', cageGeo, matChassis));
    cageMesh.userData.allowFloat = true;
    corePivot.add(cageMesh);
    cageGeo.dispose();

    const meridianPts = [];
    for (let i = 0; i <= 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        meridianPts.push([0, Math.cos(a) * L.rCoreCage * 0.94, Math.sin(a) * L.rCoreCage * 0.94]);
    }
    const meridianGeo = makeTaperedTube(meridianPts, 0.016 * L.R, 20, 8, { closed: true });
    const meridianMesh = makeMesh('halo_core_meridian_arc', meridianGeo, matBrass);
    meridianMesh.userData.allowFloat = true;
    corePivot.add(meridianMesh);
    meridianGeo.dispose();

    const spikePts = [
        [0, 0.16 * L.R], [0.036 * L.R, 0.03 * L.R], [0, -0.02 * L.R], [-0.036 * L.R, 0.03 * L.R]
    ];
    const spikeGeo = makeBeveledExtrude(spikePts, 0.026 * L.R, 0.006 * L.R, { bevelSegments: 1 });
    for (let s = 0; s < 4; s++) {
        const sa = (s / 4) * Math.PI * 2;
        const sp = makeMesh(`halo_core_star_spike_${s + 1}`, spikeGeo, matBrass);
        sp.position.set(Math.cos(sa) * (L.rCoreCage - 0.01 * L.R), Math.sin(sa) * (L.rCoreCage - 0.01 * L.R), 0);
        sp.rotation.z = sa - Math.PI * 0.5;
        sp.userData.allowFloat = true;
        corePivot.add(sp);
    }
    spikeGeo.dispose();

    const coreOrbGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1));
    const coreShell = makeVolumetricShellPair('angelic_core_orb', coreOrbGeo, matCoreSolid, matHaloBlend, { coreScale: 0.70 });
    coreShell.coreMesh.userData.allowFloat = true;
    coreShell.haloMesh.userData.allowFloat = true;
    corePivot.add(coreShell.group);
    coreOrbGeo.dispose();

    const moteGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * L.R, 0)));
    for (let m = 0; m < 2; m++) {
        const ma = m * Math.PI + 0.55;
        const mote = makeMesh(`halo_core_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * L.rCoreCage * 1.32, (m === 0 ? 0.14 : -0.14) * L.R, Math.sin(ma) * 0.14 * L.R);
        mote.userData.allowFloat = true;
        corePivot.add(mote);
    }
    moteGeo.dispose();

    addSocket('vfx_origin', floatPivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'], provides: 'vfx_status' });
    addSocket('core_mount', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_impact'] });
    addAutoCollider(floatPivot, { name: 'col_angelic_ring', type: 'box', parentNode: floatPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}