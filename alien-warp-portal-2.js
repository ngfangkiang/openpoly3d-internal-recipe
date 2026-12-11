// Asset: alien_warp_portal | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'alien_warp_portal',
    name: 'Alien Warp Portal',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_rings', 'energy_portal', 'night_glow', 'equippable_sockets'],
    sceneTags: ['alien', 'portal', 'stargate', 'exoplanet', 'monolith', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_cyan', options: ['obsidian_cyan', 'xeno_violet', 'solar_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ringRadius: { type: 'number', group: 'proportion', default: 1.85, min: 1.45, max: 2.25, step: 0.2 },
        hasRelayPylons: { type: 'boolean', group: 'structure', default: true },
        portalActive: { type: 'boolean', group: 'state', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Cyan Gate',
            values: { colorway: 'obsidian_cyan', accentColor: '', ringRadius: 1.85, hasRelayPylons: true, portalActive: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Waygate',
            values: { colorway: 'obsidian_cyan', accentColor: '', ringRadius: 1.45, hasRelayPylons: false, portalActive: true, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Xeno Nexus',
            values: { colorway: 'xeno_violet', accentColor: '', ringRadius: 2.25, hasRelayPylons: true, portalActive: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Overcharge',
            values: { colorway: 'xeno_violet', accentColor: '#00E5FF', ringRadius: 2.05, hasRelayPylons: true, portalActive: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Dormant Solar Arch',
            values: { colorway: 'solar_amber', accentColor: '#FF9E2C', ringRadius: 2.05, hasRelayPylons: false, portalActive: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['alien_crystal_cluster', 'exoplanet_spore_tree', 'alien_obelisk_beacon', 'xenobotanical_research_pod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeShockwaveRingGeo,
        makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_cyan', 'xeno_violet', 'solar_amber'], 'obsidian_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ringRadius = clamp(options.ringRadius, 1.45, 2.25, 1.85);
    const hasRelayPylons = options.hasRelayPylons !== undefined ? Boolean(options.hasRelayPylons) : true;
    const portalActive = options.portalActive !== undefined ? Boolean(options.portalActive) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, ringRadius, hasRelayPylons, portalActive, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_cyan: { basalt: '#3D4452', alloy: '#8DA2B5', trim: '#29313D', crystal: '#5CE1FF', moss: '#2E8B6E', glow: '#00E5FF' },
        xeno_violet: { basalt: '#433B54', alloy: '#A396BD', trim: '#2B243A', crystal: '#D27BFF', moss: '#4C7A68', glow: '#C84BFF' },
        solar_amber: { basalt: '#4A433C', alloy: '#C4A062', trim: '#322B24', crystal: '#FFC25C', moss: '#6A7B42', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rRingOuter = ringRadius * S;
    const rArch = rRingOuter + 0.38 * S;
    const rRingInner = rRingOuter - 0.28 * S;
    const rVortex = rRingInner - 0.12 * S;
    const plinthH1 = 0.24 * S;
    const plinthH2 = 0.22 * S;
    const daisTopY = plinthH1 + plinthH2;
    const ringCenterY = daisTopY + rRingOuter + 0.24 * S;
    const plinthW = Math.max(4.8 * S, rArch * 2.48);
    const plinthD = 3.55 * S;
    const daisW = plinthW - 0.56 * S;
    const daisD = plinthD - 0.52 * S;
    const pylonX = plinthW * 0.39;
    const pylonZ = -0.14 * S;
    const pylonH = (ringRadius * 1.18 + 0.65) * S;

    const L = strictLayout({
        S, rRingOuter, rArch, rRingInner, rVortex,
        plinthW, plinthD, plinthH1, plinthH2, daisW, daisD, daisTopY,
        ringCenterY,
        keystoneTopY: ringCenterY + rArch + 0.44 * S,
        pylonX, pylonZ, pylonH,
        pylonTopY: plinthH1 + pylonH,
        consoleX: -plinthW * 0.34,
        consoleZ: plinthD * 0.25,
        rTubeArch: 0.24 * S,
        rTubeOuter: 0.11 * S,
        rTubeInner: 0.068 * S
    });

    const matBasalt = makeMat('mat_portal_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.88, metalness: 0.04,
        microKind: 'stone', aoMode: 'cool', weathering: roleProfile.weatheringPreset
    });
    const matAlloy = makeMat('mat_portal_alloy', 'metal_hardware', {
        color: pal.alloy, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_portal_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.16,
        microKind: 'carbon_weave'
    });
    const matCrystal = makeMat('mat_portal_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.18,
        transparent: true, opacity: 0.78, depthWrite: false, side: THREE.FrontSide
    });
    const matMoss = makeMat('mat_portal_moss', 'organic_skin', {
        color: pal.moss, roughness: 0.82, metalness: 0.02, microKind: 'bark'
    });
    const dayCoreInt = portalActive ? 0.85 : 0.16;
    const nightCoreInt = portalActive ? 1.85 : 0.42;
    const matCore = makeMat('mat_portal_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? nightCoreInt : dayCoreInt,
        dayEmissive: glowHex, dayEmissiveIntensity: dayCoreInt,
        nightEmissive: glowHex, nightEmissiveIntensity: nightCoreInt, nightUseAccent: true
    });

    const vortexTex = makeVfxAlphaGradient('rune_ring', {
        size: 256, wrap: 'repeat', seed: 19,
        colorRamp: ['#FFFFFF', glowHex, pal.crystal, pal.trim]
    });
    const matVortex = makeMat('mat_portal_vortex', 'emissive_core', {
        color: glowHex, map: vortexTex, alphaTest: 0.35,
        roughness: 0.12, metalness: 0.04, side: THREE.DoubleSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    registerMaterialEffect(matVortex, { scrollUV: [0.0, 0.24], pulseHz: 0.85, pulseAmpRange: [0.78, 1.28] });

    const causticTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 256, wrap: 'repeat', seed: 47,
        colorRamp: ['#FFFFFF', pal.crystal, glowHex, '#182436']
    });
    const matVortexInner = makeMat('mat_portal_vortex_inner', 'emissive_core', {
        color: pal.crystal, map: causticTex, alphaTest: 0.35,
        roughness: 0.10, metalness: 0.04, side: THREE.DoubleSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.82,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.82,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matVortexInner, { scrollUV: [0.18, -0.16], pulseHz: 1.15, pulseAmpRange: [0.8, 1.3] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_cyan;
        const g = rHex(applied.accentColor, p.glow);
        const active = applied.portalActive !== undefined ? Boolean(applied.portalActive) : portalActive;
        if (matByName.mat_portal_basalt) matByName.mat_portal_basalt.color.set(p.basalt);
        if (matByName.mat_portal_alloy) matByName.mat_portal_alloy.color.set(p.alloy);
        if (matByName.mat_portal_trim) matByName.mat_portal_trim.color.set(p.trim);
        if (matByName.mat_portal_crystal) matByName.mat_portal_crystal.color.set(p.crystal);
        if (matByName.mat_portal_moss) matByName.mat_portal_moss.color.set(p.moss);
        if (matByName.mat_portal_core) {
            matByName.mat_portal_core.color.set(g);
            setDayEmissive(matByName.mat_portal_core, g, active ? 0.85 : 0.16);
            setNightEmissive(matByName.mat_portal_core, g, active ? 1.85 : 0.42);
        }
        if (matByName.mat_portal_vortex) {
            matByName.mat_portal_vortex.color.set(g);
            setDayEmissive(matByName.mat_portal_vortex, g, 0.95);
            setNightEmissive(matByName.mat_portal_vortex, g, 1.75);
        }
        if (matByName.mat_portal_vortex_inner) {
            matByName.mat_portal_vortex_inner.color.set(p.crystal);
            setDayEmissive(matByName.mat_portal_vortex_inner, g, 0.82);
            setNightEmissive(matByName.mat_portal_vortex_inner, g, 1.55);
        }
    });

    // ---- 1. Stepped Alien Plinth, Dais, Ramps & Conduit Deck ----
    const plinthBase = markNamedPart(makeMesh(
        'portal_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH1, L.plinthD, 0.08 * S, 2, 2.35, 0.96),
        matBasalt
    ));
    plinthBase.position.set(0, L.plinthH1 * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthDais = markNamedPart(makeMesh(
        'portal_upper_dais',
        makeRoundedBox(L.daisW, L.plinthH2, L.daisD, 0.07 * S, 2, 2.4, 0.95),
        matTrim
    ));
    plinthDais.position.set(0, L.plinthH1 + L.plinthH2 * 0.5 - 0.01 * S, 0);
    animGroup.add(plinthDais);

    const daisTrimRing = makeMesh(
        'portal_dais_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.daisW - 0.26 * S, 0.06 * S, L.daisD - 0.26 * S, 0.02 * S, 2, 2.5)),
        matAlloy
    );
    daisTrimRing.position.set(0, L.daisTopY + 0.015 * S, 0);
    animGroup.add(daisTrimRing);

    const stepW = Math.min(2.1 * S, L.daisW * 0.48);
    for (let i = 0; i < 3; i++) {
        const sw = stepW + (2 - i) * 0.16 * S;
        const sh = (L.daisTopY / 3) * (i + 1) - 0.008 * S;
        const sd = 0.28 * S;
        const sz = L.daisD * 0.5 + (2 - i) * 0.24 * S + 0.06 * S;
        const step = makeMesh(`portal_front_step_${i + 1}`, makeRoundedBox(sw, sh, sd, 0.025 * S, 2, 2.45), i === 1 ? matAlloy : matBasalt);
        step.position.set(0, sh * 0.5, sz);
        animGroup.add(step);
    }

    const rearStep = makeMesh('portal_rear_service_step', makeRoundedBox(stepW * 0.84, L.plinthH1 + 0.10 * S, 0.42 * S, 0.03 * S, 2, 2.4), matBasalt);
    rearStep.position.set(0, (L.plinthH1 + 0.10 * S) * 0.5, -(L.daisD * 0.5 + 0.18 * S));
    animGroup.add(rearStep);

    const deckChannel = makeMesh(
        'portal_deck_conduit',
        makeRecessedPanel(0.56 * S, 0.08 * S, L.daisD * 0.68, 0.08 * S, 0.04 * S, 0.015 * S, { upAxis: '+y' }),
        matAlloy
    );
    deckChannel.position.set(0, L.daisTopY + 0.032 * S, 0.18 * S);
    animGroup.add(deckChannel);

    const deckGlowStrip = makeMesh('portal_deck_glow', makeRoundedBox(0.18 * S, 0.024 * S, L.daisD * 0.56, 0.008 * S, 1, 2.5), matCore, false);
    deckGlowStrip.position.set(0, L.daisTopY + 0.046 * S, 0.18 * S);
    animGroup.add(deckGlowStrip);

    // ---- 2. Outer Monolith Archway & Rear Buttress Spine ----
    const archSegs = lodSeg(20, 12);
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const pts = [];
        const rads = [];
        for (let i = 0; i <= 10; i++) {
            const u = i / 10;
            const angDeg = -64 + u * 144;
            const ang = (angDeg * Math.PI) / 180;
            const px = sgn * Math.cos(ang) * L.rArch;
            const py = L.ringCenterY + Math.sin(ang) * L.rArch;
            const pz = -Math.sin(u * Math.PI) * 0.06 * S;
            pts.push([px, py, pz]);
            rads.push(L.rTubeArch * (1.28 - 0.34 * u));
        }
        const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, rads, archSegs, lodSeg(10, 6), {
            profile: 'd_trim', aspect: 1.35, normalHint: [0, 0, 1]
        }));
        const archMesh = markNamedPart(makeMesh(`portal_monolith_arch_${sideTag}`, archGeo, matBasalt));
        animGroup.add(archMesh);

        const clampBase = makeMesh(
            `portal_cradle_clamp_${sideTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.68 * S, 0.72 * S, 0.06 * S, 2, 2.35, 0.88)),
            matAlloy
        );
        clampBase.position.set(sgn * (L.rArch * 0.56), L.daisTopY + 0.28 * S, 0);
        animGroup.add(clampBase);

        const clampCollar = makeMesh(`portal_cradle_collar_${sideTag}`, makeRoundedBox(0.64 * S, 0.14 * S, 0.78 * S, 0.03 * S, 2, 2.4), matTrim);
        clampCollar.position.set(sgn * (L.rArch * 0.56), L.daisTopY + 0.06 * S, 0);
        animGroup.add(clampCollar);

        makeStrutBetween(
            `portal_rear_brace_${sideTag}`,
            [sgn * (L.rArch * 0.72), L.ringCenterY + L.rArch * 0.12, -0.12 * S],
            [sgn * (L.daisW * 0.34), L.daisTopY + 0.08 * S, -(L.daisD * 0.42)],
            [0.095 * S, 0.13 * S],
            matBasalt,
            { parent: animGroup, embed: 0.06 * S, radialSeg: 8 }
        );

        makeStrutBetween(
            `portal_brace_rib_${sideTag}`,
            [sgn * (L.rArch * 0.56), L.daisTopY + 0.46 * S, -0.22 * S],
            [sgn * (L.daisW * 0.34), L.daisTopY + 0.24 * S, -(L.daisD * 0.42)],
            0.048 * S,
            matAlloy,
            { parent: animGroup, embed: 0.04 * S, radialSeg: 8 }
        );
    }

    const keystone = markNamedPart(makeMesh(
        'portal_keystone_crown',
        bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.86 * S, 0.66 * S, 0.62 * S, 0.08 * S, 2, 2.3, 0.82))),
        matBasalt
    ));
    keystone.position.set(0, L.ringCenterY + L.rArch + 0.08 * S, 0);
    animGroup.add(keystone);

    const keystoneTrim = makeMesh(
        'portal_keystone_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.38 * S, 0.68 * S, 0.04 * S, 2, 2.4)),
        matAlloy
    );
    keystoneTrim.position.set(0, L.ringCenterY + L.rArch + 0.06 * S, 0);
    animGroup.add(keystoneTrim);

    const keystoneCore = makeMesh(
        'portal_keystone_chevron',
        makeRoundedBox(0.24 * S, 0.22 * S, 0.72 * S, 0.03 * S, 1, 2.5),
        matCore,
        false
    );
    keystoneCore.position.set(0, L.ringCenterY + L.rArch + 0.04 * S, 0);
    animGroup.add(keystoneCore);

    const rearSpineButtress = markNamedPart(makeMesh(
        'portal_rear_spine_buttress',
        makeRoundedBox(0.68 * S, 0.74 * S, 0.56 * S, 0.06 * S, 2, 2.35, 0.86),
        matBasalt
    ));
    rearSpineButtress.position.set(0, L.daisTopY + 0.32 * S, -(L.daisD * 0.38));
    animGroup.add(rearSpineButtress);

    makeStrutBetween(
        'portal_rear_spine_conduit',
        [0, L.ringCenterY + L.rArch - 0.08 * S, -0.22 * S],
        [0, L.daisTopY + 0.42 * S, -(L.daisD * 0.36)],
        [0.075 * S, 0.11 * S],
        matAlloy,
        { parent: animGroup, embed: 0.06 * S, radialSeg: 8 }
    );

    // ---- 3. Rotary Outer Glyph Ring (`ring_outer_pivot`) ----
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.ringCenterY, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: portalActive ? 6 : 0, spinAxis: 'z' }
    }));

    const loopSegs = lodSeg(32, 20);
    const outerLoopPts = [];
    for (let i = 0; i < loopSegs; i++) {
        const a = (i / loopSegs) * Math.PI * 2;
        outerLoopPts.push([Math.cos(a) * L.rRingOuter, Math.sin(a) * L.rRingOuter, 0]);
    }
    const outerRingMesh = markNamedPart(makeMesh(
        'portal_outer_ring',
        bakeConvexEdgeHighlight(makeTaperedTube(outerLoopPts, L.rTubeOuter, loopSegs, lodSeg(10, 6), {
            closed: true, profile: 'rect', aspect: 1.45, normalHint: [0, 0, 1]
        })),
        matAlloy
    ));
    ringOuterPivot.add(outerRingMesh);

    const chevronGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.24 * S, 0.34 * S, 0.03 * S, 2, 2.4));
    const chevronGlowGeo = makeRoundedBox(0.11 * S, 0.14 * S, 0.38 * S, 0.015 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI * 0.125;
        const cx = Math.cos(a) * (L.rRingOuter + 0.04 * S);
        const cy = Math.sin(a) * (L.rRingOuter + 0.04 * S);
        const housing = makeMesh(`portal_chevron_lock_${i + 1}`, chevronGeo, matTrim);
        housing.position.set(cx, cy, 0);
        housing.rotation.z = a - Math.PI * 0.5;
        const glow = makeMesh(`portal_chevron_glow_${i + 1}`, chevronGlowGeo, matCore, false);
        glow.position.set(cx, cy, 0);
        glow.rotation.z = a - Math.PI * 0.5;
        ringOuterPivot.add(housing, glow);
    }
    chevronGeo.dispose();
    chevronGlowGeo.dispose();

    // ---- 4. Counter-Rotating Inner Ring (`ring_inner_pivot`) ----
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.ringCenterY, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: portalActive ? -14 : 0, spinAxis: 'z' }
    }));

    const innerLoopPts = [];
    for (let i = 0; i < loopSegs; i++) {
        const a = (i / loopSegs) * Math.PI * 2;
        innerLoopPts.push([Math.cos(a) * L.rRingInner, Math.sin(a) * L.rRingInner, 0]);
    }
    const innerRingMesh = markNamedPart(makeMesh(
        'portal_inner_ring',
        bakeConvexEdgeHighlight(makeTaperedTube(innerLoopPts, L.rTubeInner, loopSegs, lodSeg(8, 6), {
            closed: true, profile: 'd_trim', aspect: 1.25, normalHint: [0, 0, 1]
        })),
        matTrim
    ));
    ringInnerPivot.add(innerRingMesh);

    const emitterCapGeo = makeRoundedBox(0.14 * S, 0.18 * S, 0.18 * S, 0.02 * S, 1, 2.5);
    const emitterCrystalGeo = makeFaceted(makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 0.72, scaleY: 1.55, scaleZ: 0.72, seed: 31 }));
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const cap = makeMesh(`portal_emitter_cap_${i + 1}`, emitterCapGeo, matAlloy);
        cap.position.set(Math.cos(a) * L.rRingInner, Math.sin(a) * L.rRingInner, 0);
        cap.rotation.z = a + Math.PI * 0.5;
        const crys = makeMesh(`portal_emitter_crystal_${i + 1}`, emitterCrystalGeo, matCrystal, false);
        crys.position.set(Math.cos(a) * (L.rRingInner - 0.14 * S), Math.sin(a) * (L.rRingInner - 0.14 * S), 0);
        crys.rotation.z = a + Math.PI * 0.5;
        ringInnerPivot.add(cap, crys);
    }
    emitterCapGeo.dispose();
    emitterCrystalGeo.dispose();

    // ---- 5. Portal Energy Core (`core_pivot`) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.ringCenterY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: portalActive ? 22 : 0, spinAxis: 'z' }
    }));

    if (portalActive) {
        const vortexOuterGeo = makeShockwaveRingGeo(0.08 * S, L.rVortex, 0.04 * S, {
            radialSeg: lodSeg(28, 18), ringSeg: 4, waveCount: 6, waveAmp: 0.016 * S
        });
        const vortexOuter = markNamedPart(makeMesh('portal_vortex_horizon', vortexOuterGeo, matVortex, false));
        vortexOuter.rotation.x = Math.PI * 0.5;
        vortexOuter.receiveShadow = false;
        corePivot.add(vortexOuter);

        const vortexInnerGeo = makeShockwaveRingGeo(0.04 * S, L.rVortex * 0.58, 0.05 * S, {
            radialSeg: lodSeg(24, 16), ringSeg: 3, waveCount: 5, waveAmp: 0.018 * S
        });
        const vortexInner = makeMesh('portal_vortex_caustic', vortexInnerGeo, matVortexInner, false);
        vortexInner.rotation.x = Math.PI * 0.5;
        vortexInner.position.z = 0.022 * S;
        vortexInner.receiveShadow = false;
        corePivot.add(vortexInner);

        const vortexBack = makeMesh('portal_vortex_caustic_back', makeShockwaveRingGeo(0.04 * S, L.rVortex * 0.54, 0.05 * S, {
            radialSeg: lodSeg(20, 14), ringSeg: 3, waveCount: 5, waveAmp: 0.015 * S
        }), matVortexInner, false);
        vortexBack.rotation.x = Math.PI * 0.5;
        vortexBack.position.z = -0.022 * S;
        vortexBack.receiveShadow = false;
        corePivot.add(vortexBack);

        const singularityCore = makeMesh(
            'portal_singularity_lens',
            makeSmoothBlob(0.24 * S, { wSeg: 12, hSeg: 10, amp: 0.06, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.32, seed: 7 }),
            matCore,
            false
        );
        corePivot.add(singularityCore);
    } else {
        const dormantCore = markNamedPart(makeMesh(
            'portal_dormant_lens',
            makeFaceted(makeSmoothBlob(0.26 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.45, seed: 11 })),
            matCrystal,
            false
        ));
        dormantCore.position.set(0, -(L.rRingInner - 0.16 * S), 0);
        corePivot.add(dormantCore);
    }

    // ---- 6. Asymmetric Alien Dialing Console + 512px Glyph Decal ----
    const consoleBase = markNamedPart(makeMesh(
        'portal_dialing_pedestal',
        makeRoundedBox(0.56 * S, 0.92 * S, 0.56 * S, 0.05 * S, 2, 2.35, 0.82),
        matBasalt
    ));
    consoleBase.position.set(L.consoleX, L.plinthH1 + 0.44 * S, L.consoleZ);
    consoleBase.rotation.y = 0.36;
    animGroup.add(consoleBase);

    const consoleHead = makeMesh(
        'portal_dialing_console',
        makeRecessedPanel(0.62 * S, 0.52 * S, 0.22 * S, 0.06 * S, 0.08 * S, 0.02 * S),
        matAlloy
    );
    consoleHead.position.set(L.consoleX, L.plinthH1 + 0.98 * S, L.consoleZ + 0.04 * S);
    consoleHead.rotation.set(-0.52, 0.36, 0);
    animGroup.add(consoleHead);

    const glyphDecalMat = makeCanvasDecal('mat_portal_glyph_ui', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: '#121A26', primaryColor: glowHex, accentColor: pal.crystal });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 40px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('XENO-07', w * 0.5, h * 0.54, w * 0.52);
    }, {
        width: 512, height: 512, roughness: 0.24, metalness: 0.12,
        transparent: false, emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('portal_console_screen', consoleHead, glyphDecalMat, [0.44 * S, 0.36 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.006 * S, parent: animGroup
    });

    makeStrutBetween(
        'portal_console_cable',
        [L.consoleX + 0.12 * S, L.plinthH1 + 0.22 * S, L.consoleZ - 0.12 * S],
        [-(L.rArch * 0.54), L.daisTopY + 0.18 * S, 0.16 * S],
        0.042 * S,
        matTrim,
        { parent: animGroup, embed: 0.04 * S, radialSeg: 8 }
    );

    // ---- 7. Conditional Relay Pylons & Levitating Crystal (`hasRelayPylons`) ----
    if (hasRelayPylons) {
        const pylonSpire = markNamedPart(makeMesh(
            'portal_relay_pylon_r',
            makeRoundedBox(0.58 * S, L.pylonH, 0.58 * S, 0.06 * S, 2, 2.3, 0.52),
            matBasalt
        ));
        pylonSpire.position.set(L.pylonX, L.plinthH1 + L.pylonH * 0.5 - 0.02 * S, L.pylonZ);
        pylonSpire.rotation.y = -0.22;
        animGroup.add(pylonSpire);

        for (let k = 0; k < 3; k++) {
            const frac = 0.24 + k * 0.26;
            const ribW = (0.58 * (1 - 0.44 * frac) + 0.10) * S;
            const rib = makeMesh(`portal_pylon_rib_${k + 1}`, makeRoundedBox(ribW, 0.11 * S, ribW, 0.025 * S, 2, 2.45), matAlloy);
            rib.position.set(L.pylonX, L.plinthH1 + L.pylonH * frac, L.pylonZ);
            rib.rotation.y = -0.22;
            animGroup.add(rib);
        }

        const pylonCrown = makeMesh('portal_pylon_emitter_ring', makeRoundedBox(0.38 * S, 0.14 * S, 0.38 * S, 0.03 * S, 2, 2.4), matTrim);
        pylonCrown.position.set(L.pylonX, L.pylonTopY - 0.04 * S, L.pylonZ);
        animGroup.add(pylonCrown);

        makeStrutBetween(
            'portal_pylon_conduit_bridge',
            [L.pylonX - 0.12 * S, L.plinthH1 + L.pylonH * 0.62, L.pylonZ + 0.06 * S],
            [L.rArch * 0.94, L.ringCenterY - 0.12 * S, 0],
            0.052 * S,
            matAlloy,
            { parent: animGroup, embed: 0.05 * S, radialSeg: 8 }
        );

        const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [L.pylonX, L.pylonTopY + 0.40 * S, L.pylonZ], {
            role: 'vfx_spinner', kind: 'prismatic_slide',
            axes: ['y'], limitsMeters: { y: [-0.08 * S, 0.08 * S] },
            idleMotion: { bobAmpMeters: 0.06 * S, bobHz: 0.75, spinRpm: 16, spinAxis: 'y' }
        }));
        const floatShard = markNamedPart(makeMesh(
            'portal_levitating_shard',
            makeFaceted(makeSmoothBlob(0.22 * S, { wSeg: 8, hSeg: 8, amp: 0.14, scaleX: 0.68, scaleY: 1.65, scaleZ: 0.68, seed: 53 })),
            matCrystal,
            false
        ));
        floatShard.userData.allowFloat = true;
        const floatCore = makeMesh(
            'portal_levitating_core',
            makeSmoothBlob(0.09 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.7, scaleY: 1.4, scaleZ: 0.7, seed: 59 }),
            matCore,
            false
        );
        floatCore.userData.allowFloat = true;
        floatPivot.add(floatShard, floatCore);

        const rearBeaconX = -L.plinthW * 0.36;
        const rearBeaconZ = -L.plinthD * 0.28;
        const rearBeacon = markNamedPart(makeMesh(
            'portal_stabilizer_beacon_l',
            makeRoundedBox(0.52 * S, 1.15 * S, 0.52 * S, 0.05 * S, 2, 2.35, 0.76),
            matBasalt
        ));
        rearBeacon.position.set(rearBeaconX, L.plinthH1 + 0.56 * S, rearBeaconZ);
        animGroup.add(rearBeacon);

        const beaconCrystal = makeMesh(
            'portal_beacon_crystal',
            makeFaceted(makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 0.75, scaleY: 1.5, scaleZ: 0.75, seed: 73 })),
            matCore,
            false
        );
        beaconCrystal.position.set(rearBeaconX, L.plinthH1 + 1.24 * S, rearBeaconZ);
        animGroup.add(beaconCrystal);

        makeStrutBetween(
            'portal_beacon_conduit',
            [rearBeaconX + 0.14 * S, L.plinthH1 + 0.66 * S, rearBeaconZ + 0.12 * S],
            [-(L.daisW * 0.34), L.daisTopY + 0.24 * S, -(L.daisD * 0.42)],
            0.044 * S,
            matAlloy,
            { parent: animGroup, embed: 0.04 * S, radialSeg: 8 }
        );
    }

    // ---- 8. Tertiary Exoplanet Basalt Outcrops & Bioluminescent Moss Pads ----
    const rockGeo = makeFaceted(makeSmoothBlob(0.28 * S, { wSeg: 9, hSeg: 7, amp: 0.16, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.05, seed: 83 }));
    const mossGeo = makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 7, amp: 0.12, scaleX: 1.35, scaleY: 0.48, scaleZ: 1.15, seed: 91 });
    const crystalSpireGeo = makeFaceted(makeSmoothBlob(0.11 * S, { wSeg: 7, hSeg: 6, amp: 0.10, scaleX: 0.65, scaleY: 1.85, scaleZ: 0.65, seed: 97 }));
    const scatterSpecs = [
        [1, L.plinthW * 0.34, L.plinthD * 0.31, 1.05],
        [2, -L.plinthW * 0.38, -L.plinthD * 0.04, 0.88],
        [3, L.plinthW * 0.32, -L.plinthD * 0.32, 0.96]
    ];
    for (const [idx, sx, sz, sc] of scatterSpecs) {
        const rock = makeMesh(`portal_xeno_rock_${idx}`, rockGeo, matBasalt);
        rock.position.set(sx, L.plinthH1 + 0.14 * S * sc, sz);
        rock.scale.set(sc, sc, sc);
        rock.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        const moss = makeMesh(`portal_xeno_moss_${idx}`, mossGeo, matMoss);
        moss.position.set(sx - 0.14 * S * sc, L.plinthH1 + 0.06 * S, sz + 0.12 * S * sc);
        moss.rotation.y = rand() * Math.PI * 2;
        const spire = makeMesh(`portal_xeno_crystal_${idx}`, crystalSpireGeo, matCrystal, false);
        spire.position.set(sx + 0.08 * S, L.plinthH1 + 0.28 * S * sc, sz - 0.06 * S);
        spire.rotation.set((rand() - 0.5) * 0.28, rand() * Math.PI, (rand() - 0.5) * 0.28);
        animGroup.add(rock, moss, spire);
    }
    rockGeo.dispose();
    mossGeo.dispose();
    crystalSpireGeo.dispose();

    // ---- 9. Sockets & Analytical Physics Colliders (Walk-Through Portal Aperture) ----
    addSocket('front_entry', animGroup, [0, L.daisTopY, L.plinthD * 0.46], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.keystoneTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_status'] });
    addSocket('port_a', animGroup, [-(L.daisW * 0.34), L.daisTopY + 0.26 * S, -(L.daisD * 0.48)], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.daisW * 0.34, L.daisTopY + 0.26 * S, -(L.daisD * 0.48)], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addCollider({
        name: 'col_portal_plinth', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, L.daisTopY * 0.5, 0], halfExtents: [L.plinthW * 0.5, L.daisTopY * 0.5, L.plinthD * 0.5]
    });
    for (const sgn of [-1, 1]) {
        addCollider({
            name: `col_portal_pillar_${sgn > 0 ? 'l' : 'r'}`, type: 'box', parentNode: animGroup, layer: 'architecture',
            center: [sgn * (L.rArch * 0.88), L.ringCenterY, 0],
            halfExtents: [0.36 * S, L.rArch * 0.85, 0.42 * S]
        });
    }
    addCollider({
        name: 'col_portal_crown', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, L.ringCenterY + L.rArch + 0.06 * S, 0],
        halfExtents: [L.rArch * 0.65, 0.38 * S, 0.42 * S]
    });
    addCollider({
        name: 'col_portal_console', type: 'box', parentNode: animGroup, layer: 'mechanism',
        center: [L.consoleX, L.plinthH1 + 0.56 * S, L.consoleZ],
        halfExtents: [0.34 * S, 0.56 * S, 0.34 * S]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}