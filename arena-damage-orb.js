// Asset: arena_damage_orb | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Sub-Category: powerup_relic
// Blueprint: Grounded octagonal arena emitter plinth + faceted spinning damage core + dual gyroscopic containment rings

export const meta = {
    id: 'arena_damage_orb',
    name: 'Arena Damage Orb',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'damage_boost_powerup'],
    sceneTags: ['arena', 'damage', 'orb', 'powerup', 'pickup', 'buff', 'relic', 'scifi_arena', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        tier: { type: 'select', group: 'style', default: 'berserk', options: ['overdrive', 'berserk', 'plasma', 'void'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        orbRadius: { type: 'number', group: 'proportion', default: 0.155, min: 0.125, max: 0.195, step: 0.01 },
        hasGyroRings: { type: 'boolean', group: 'structure', default: true },
        hasCrownSpikes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Berserk Damage Orb', values: { tier: 'berserk', accentColor: '', orbRadius: 0.155, hasGyroRings: true, hasCrownSpikes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Core Cell', values: { tier: 'overdrive', accentColor: '', orbRadius: 0.125, hasGyroRings: false, hasCrownSpikes: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Quad-Damage Relic', values: { tier: 'void', accentColor: '', orbRadius: 0.195, hasGyroRings: true, hasCrownSpikes: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Overcharged Night Orb', values: { tier: 'plasma', accentColor: '#00E5FF', orbRadius: 0.165, hasGyroRings: true, hasCrownSpikes: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Stripped Ringed Sphere', values: { tier: 'overdrive', accentColor: '#FF6A00', orbRadius: 0.175, hasGyroRings: true, hasCrownSpikes: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arena_shield_orb', 'arena_speed_boost_pad', 'arena_health_canister', 'arena_jump_pad'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const tier = pick(options.tier, ['overdrive', 'berserk', 'plasma', 'void'], 'berserk');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const orbRadiusRaw = clamp(options.orbRadius, 0.125, 0.195, 0.155);
    const hasGyroRings = options.hasGyroRings !== undefined ? Boolean(options.hasGyroRings) : true;
    const hasCrownSpikes = options.hasCrownSpikes !== undefined ? Boolean(options.hasCrownSpikes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ tier, accentColor, orbRadius: orbRadiusRaw, hasGyroRings, hasCrownSpikes, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: tier === 'void' ? 'legendary' : tier === 'plasma' ? 'epic' : 'rare'
    });

    const PALETTES = {
        overdrive: { core: '#FF8A1E', metal: '#B8C4D0', base: '#3A424E', glass: '#FFF0DC' },
        berserk: { core: '#FF3B4E', metal: '#D4A24C', base: '#363C47', glass: '#FFE4E8' },
        plasma: { core: '#00E5FF', metal: '#92A0B2', base: '#303947', glass: '#DCF7FF' },
        void: { core: '#C83BFF', metal: '#CFA044', base: '#342F42', glass: '#F3DEFF' }
    };
    const pal = PALETTES[tier] || PALETTES.berserk;
    const coreHex = resolveHex(accentColor, pal.core);

    const rOrb = orbRadiusRaw * S;
    const rCore = rOrb * 0.56;
    const plinthH = 0.092 * S;
    const rPlinth = Math.max(0.152 * S, rOrb * 1.04);
    const coreY = plinthH + rOrb + 0.064 * S;
    const rClaw = rOrb + 0.026 * S;
    const rRing1 = rOrb + 0.052 * S;
    const rRing2 = rOrb + 0.074 * S;

    const L = strictLayout({
        S, rOrb, rCore, plinthH, rPlinth, coreY, rClaw, rRing1, rRing2,
        footH: 0.018 * S,
        badgeSize: 0.062 * S,
        ringTube: 0.0085 * S,
        hasGyroRings,
        hasCrownSpikes
    });

    const matBase = makeMat('mat_orb_plinth', 'primary_surface', {
        color: pal.base, roughness: 0.72, metalness: 0.14, microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_orb_rubber', 'secondary_trim', {
        color: '#232830', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_orb_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRing = makeMat('mat_orb_gyro_ring', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matCore = makeMat('mat_orb_energy_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.08,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.55,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.55,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matGlass = makeMat('mat_orb_shell_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });

    const matBadgeDecal = makeCanvasDecal('mat_orb_badge_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E232B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.47, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.16);
        ctx.lineTo(w * 0.66, h * 0.46);
        ctx.lineTo(w * 0.50, h * 0.58);
        ctx.lineTo(w * 0.34, h * 0.46);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.22)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('2X', w * 0.5, h * 0.74, w * 0.62);
    }, {
        size: 256, clipCircle: true, roughness: 0.30, metalness: 0.12,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.18,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.tier] || PALETTES.berserk;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_orb_plinth) matByName.mat_orb_plinth.color.set(p.base);
        if (matByName.mat_orb_hardware) matByName.mat_orb_hardware.color.set(p.metal);
        if (matByName.mat_orb_gyro_ring) matByName.mat_orb_gyro_ring.color.set(p.metal);
        if (matByName.mat_orb_shell_glass) matByName.mat_orb_shell_glass.color.set(p.glass);
        if (matByName.mat_orb_energy_core) {
            matByName.mat_orb_energy_core.color.set(g);
            setDayEmissive(matByName.mat_orb_energy_core, g, 0.55);
            setNightEmissive(matByName.mat_orb_energy_core, g, 1.55);
        }
        if (matByName.mat_orb_badge_decal) {
            setDayEmissive(matByName.mat_orb_badge_decal, g, 0.18);
            setNightEmissive(matByName.mat_orb_badge_decal, g, 0.85);
        }
    });

    // ---- 1. Grounded Arena Containment Plinth ----
    const plinthBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlinth * 0.96, 0], [L.rPlinth, L.plinthH * 0.18],
        [L.rPlinth * 0.94, L.plinthH * 0.52], [L.rPlinth * 0.78, L.plinthH * 0.62],
        [0, L.plinthH * 0.62]
    ], 8));
    animGroup.add(markNamedPart(makeMesh('orb_plinth_base', plinthBaseGeo, matBase)));
    plinthBaseGeo.dispose();

    const plinthMidGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH * 0.56], [L.rPlinth * 0.72, L.plinthH * 0.56],
        [L.rPlinth * 0.66, L.plinthH * 0.94], [L.rPlinth * 0.56, L.plinthH],
        [0, L.plinthH]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('orb_plinth_mid_tier', plinthMidGeo, matBase)));
    plinthMidGeo.dispose();

    const trimRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlinth * 0.74, L.plinthH * 0.50], [L.rPlinth * 0.84, L.plinthH * 0.54],
        [L.rPlinth * 0.84, L.plinthH * 0.66], [L.rPlinth * 0.70, L.plinthH * 0.68],
        [L.rPlinth * 0.68, L.plinthH * 0.54]
    ], 12));
    animGroup.add(makeMesh('orb_plinth_trim_ring', trimRingGeo, matMetal));
    trimRingGeo.dispose();

    const emitterDishGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH - 0.004 * S], [L.rPlinth * 0.52, L.plinthH - 0.004 * S],
        [L.rPlinth * 0.54, L.plinthH + 0.012 * S], [L.rPlinth * 0.42, L.plinthH + 0.016 * S],
        [L.rPlinth * 0.34, L.plinthH + 0.004 * S], [0, L.plinthH + 0.004 * S]
    ], 16));
    animGroup.add(makeMesh('orb_emitter_dish', emitterDishGeo, matMetal));
    emitterDishGeo.dispose();

    const emitterLensGeo = makeLatheProfile([
        [0, L.plinthH + 0.003 * S], [L.rPlinth * 0.32, L.plinthH + 0.003 * S],
        [L.rPlinth * 0.28, L.plinthH + 0.014 * S], [0, L.plinthH + 0.017 * S]
    ], 16);
    animGroup.add(makeMesh('orb_emitter_lens', emitterLensGeo, matCore, false));
    emitterLensGeo.dispose();

    const footGeo = makeRoundedBox(0.056 * S, L.footH, 0.044 * S, 0.006 * S, 2, 2.4);
    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const foot = makeMesh(`orb_plinth_foot_${i + 1}`, footGeo, matRubber);
        foot.position.set(c * L.rPlinth * 0.88, L.footH * 0.5, s * L.rPlinth * 0.88);
        foot.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(foot);

        const riv = makeMesh(`orb_plinth_rivet_${i + 1}`, rivetGeo, matMetal);
        riv.position.set(c * L.rPlinth * 0.84, L.plinthH * 0.60, s * L.rPlinth * 0.84);
        animGroup.add(riv);
    }
    footGeo.dispose();
    rivetGeo.dispose();

    const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.badgeSize, L.badgeSize * 0.84, 0.016 * S, 0.005 * S, 2, 2.4));
    const badgePlate = makeMesh('orb_front_badge_plate', badgePlateGeo, matMetal);
    badgePlate.position.set(0, L.plinthH * 0.38, L.rPlinth * 0.94);
    animGroup.add(badgePlate);
    badgePlateGeo.dispose();
    mountSurfaceDecal('orb_front_badge_decal', badgePlate, matBadgeDecal, [L.badgeSize * 0.78, L.badgeSize * 0.78], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const rearVentGeo = makeRoundedBox(L.badgeSize * 1.12, L.plinthH * 0.42, 0.020 * S, 0.005 * S, 2, 2.3);
    const rearVent = makeMesh('orb_rear_vent_plate', rearVentGeo, matRubber);
    rearVent.position.set(0, L.plinthH * 0.36, -L.rPlinth * 0.92);
    animGroup.add(rearVent);
    rearVentGeo.dispose();

    // ---- 2. Floating Spin Core (core_pivot) ----
    const spinRpmBase = (roleProfile && roleProfile.idleMotion && roleProfile.idleMotion.spinRpm) ? roleProfile.idleMotion.spinRpm : 22;
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: spinRpmBase, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 1.05 }
    });
    markNamedPart(corePivot);

    const rawCoreGeo = new THREE.OctahedronGeometry(L.rCore, 1);
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(rawCoreGeo, true), 0.16, 0.25);
    const coreMesh = markNamedPart(makeMesh('orb_inner_core', coreGeo, matCore, false));
    coreMesh.userData.allowFloat = true;
    corePivot.add(coreMesh);
    coreGeo.dispose();

    const bladePts = [
        [0, 0],
        [L.rOrb * 0.24, L.rOrb * 0.18],
        [L.rOrb * 0.34, L.rOrb * 0.62],
        [0, L.rOrb * 0.80],
        [-L.rOrb * 0.10, L.rOrb * 0.32]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }));
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const blade = makeMesh(`orb_core_blade_${i + 1}`, bladeGeo, matCore, false);
        blade.position.set(0, -L.rOrb * 0.40, 0);
        blade.rotation.y = ang;
        blade.userData.allowFloat = true;
        corePivot.add(blade);
    }
    bladeGeo.dispose();

    const glassGeo = new THREE.IcosahedronGeometry(L.rOrb, 2);
    const glassMesh = markNamedPart(makeMesh('orb_outer_glass', glassGeo, matGlass, false));
    glassMesh.userData.allowFloat = true;
    corePivot.add(glassMesh);
    glassGeo.dispose();

    const poleCapTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.rOrb * 0.88], [L.rOrb * 0.42, L.rOrb * 0.88],
        [L.rOrb * 0.38, L.rOrb * 1.01], [L.rOrb * 0.18, L.rOrb * 1.08],
        [0, L.rOrb * 1.09]
    ], 12));
    const poleCapTop = makeMesh('orb_pole_cap_top', poleCapTopGeo, matMetal);
    poleCapTop.userData.allowFloat = true;
    corePivot.add(poleCapTop);
    poleCapTopGeo.dispose();

    const poleCapBotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.rOrb * 1.08], [L.rOrb * 0.18, -L.rOrb * 1.06],
        [L.rOrb * 0.38, -L.rOrb * 0.99], [L.rOrb * 0.42, -L.rOrb * 0.88],
        [0, -L.rOrb * 0.88]
    ], 12));
    const poleCapBot = makeMesh('orb_pole_cap_bot', poleCapBotGeo, matMetal);
    poleCapBot.userData.allowFloat = true;
    corePivot.add(poleCapBot);
    poleCapBotGeo.dispose();

    const eqPts = [];
    const eqSegs = 20;
    for (let i = 0; i < eqSegs; i++) {
        const a = (i / eqSegs) * Math.PI * 2;
        eqPts.push([Math.cos(a) * (L.rOrb + 0.005 * S), 0, Math.sin(a) * (L.rOrb + 0.005 * S)]);
    }
    const eqBandGeo = bakeConvexEdgeHighlight(makeTaperedTube(eqPts, 0.0065 * S, 24, 6, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] }));
    const eqBand = makeMesh('orb_equator_band', eqBandGeo, matMetal);
    eqBand.userData.allowFloat = true;
    corePivot.add(eqBand);
    eqBandGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.044 * S, 0.022 * S, 0.005 * S, 2, 2.4));
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const clasp = makeMesh(`orb_equator_clasp_${i + 1}`, claspGeo, matMetal);
        clasp.position.set(Math.cos(a) * (L.rOrb + 0.004 * S), 0, Math.sin(a) * (L.rOrb + 0.004 * S));
        clasp.rotation.y = -a + Math.PI * 0.5;
        clasp.userData.allowFloat = true;
        corePivot.add(clasp);
    }
    claspGeo.dispose();

    // ---- 3. Optional Containment Claw Pylons & Apex Crown ----
    if (L.hasCrownSpikes) {
        const tipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.010 * S, 0.026 * S], [0, 0.044 * S]
        ], 6));
        const braceGeo = makeRoundedBox(0.022 * S, 0.036 * S, 0.034 * S, 0.004 * S, 2, 2.3);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const rBaseClaw = L.rPlinth * 0.72;
            const clawPts = [
                [c * rBaseClaw, L.plinthH * 0.58, s * rBaseClaw],
                [c * (L.rClaw + 0.012 * S), L.plinthH + 0.048 * S, s * (L.rClaw + 0.012 * S)],
                [c * L.rClaw, L.coreY - L.rOrb * 0.18, s * L.rClaw],
                [c * (L.rClaw - 0.004 * S), L.coreY + L.rOrb * 0.28, s * (L.rClaw - 0.004 * S)]
            ];
            const clawGeo = bakeConvexEdgeHighlight(makeTaperedTube(
                clawPts, [0.015 * S, 0.013 * S, 0.011 * S, 0.007 * S], 14, 6, { profile: 'strap' }
            ));
            animGroup.add(makeMesh(`orb_claw_pylon_${i + 1}`, clawGeo, matMetal));
            clawGeo.dispose();

            const tip = makeMesh(`orb_claw_tip_${i + 1}`, tipGeo, matBase);
            tip.position.set(c * (L.rClaw - 0.004 * S), L.coreY + L.rOrb * 0.27, s * (L.rClaw - 0.004 * S));
            tip.rotation.set(s * 0.22, 0, -c * 0.22);
            animGroup.add(tip);

            const brace = makeMesh(`orb_claw_brace_${i + 1}`, braceGeo, matBase);
            brace.position.set(c * (L.rPlinth * 0.76), L.plinthH * 0.74, s * (L.rPlinth * 0.76));
            brace.rotation.y = -ang + Math.PI * 0.5;
            animGroup.add(brace);
        }
        tipGeo.dispose();
        braceGeo.dispose();

        const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.rOrb * 1.04], [L.rOrb * 0.22, L.rOrb * 1.05],
            [L.rOrb * 0.12, L.rOrb * 1.24], [0, L.rOrb * 1.38]
        ], 6));
        const crownMesh = makeMesh('orb_apex_crown_finial', crownGeo, matMetal);
        crownMesh.userData.allowFloat = true;
        corePivot.add(crownMesh);
        crownGeo.dispose();
    }

    // ---- 4. Optional Counter-Rotating Gyroscopic Rings (ring_1_pivot / ring_2_pivot) ----
    if (L.hasGyroRings) {
        const buildGyroRing = (pivotName, idx, radius, tiltRot, rpm, axis) => {
            const rPivot = mountPivotAtLocal(pivotName, animGroup, [0, L.coreY, 0], {
                role: 'vfx_spinner',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: [axis],
                limitsDeg: { [axis]: [-360, 360] },
                idleMotion: { spinRpm: rpm, spinAxis: axis }
            });
            markNamedPart(rPivot);
            const rOffset = makeOffsetGroup(rPivot, `ring_${idx}_offset`, { rot: tiltRot });

            const pts = [];
            const nSeg = 24;
            for (let k = 0; k < nSeg; k++) {
                const a = (k / nSeg) * Math.PI * 2;
                pts.push([Math.cos(a) * radius, 0, Math.sin(a) * radius]);
            }
            const ringGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, L.ringTube, 28, 6, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] }));
            const ringMesh = makeMesh(`orb_gyro_ring_${idx}`, ringGeo, matRing);
            ringMesh.userData.allowFloat = true;
            rOffset.add(ringMesh);
            ringGeo.dispose();

            const nodeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, 0.028 * S, 0.004 * S, 2, 2.3));
            const pipGeo = new THREE.OctahedronGeometry(0.0085 * S, 0);
            for (let j = 0; j < 4; j++) {
                const a = j * Math.PI * 0.5 + (idx === 2 ? Math.PI * 0.25 : 0);
                const c = Math.cos(a), s = Math.sin(a);
                const node = makeMesh(`orb_ring${idx}_node_${j + 1}`, nodeGeo, matBase);
                node.position.set(c * radius, 0, s * radius);
                node.rotation.y = -a + Math.PI * 0.5;
                node.userData.allowFloat = true;
                rOffset.add(node);

                const pip = makeMesh(`orb_ring${idx}_pip_${j + 1}`, pipGeo, matCore, false);
                pip.position.set(c * (radius + 0.014 * S), 0, s * (radius + 0.014 * S));
                pip.userData.allowFloat = true;
                rOffset.add(pip);
            }
            nodeGeo.dispose();
            pipGeo.dispose();
        };

        buildGyroRing('ring_1_pivot', 1, L.rRing1, [0.42, 0, 0.22], 26, 'y');
        buildGyroRing('ring_2_pivot', 2, L.rRing2, [-0.36, 0, -0.30], -18, 'y');
    }

    addSocket('pickup_center', animGroup, [0, L.coreY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_damage_orb_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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