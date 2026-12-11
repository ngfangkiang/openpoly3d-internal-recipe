// Asset: arcane_crystal_ball | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase | License: MIT

export const meta = {
    id: 'arcane_crystal_ball',
    name: 'Arcane Crystal Ball',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'arcane_relic', 'fortune_orb'],
    sceneTags: ['crystal_ball', 'orb', 'relic', 'magic', 'fortune', 'divination', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        orbSizeRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasAstrolabeRing: { type: 'boolean', group: 'structure', default: true },
        clawCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 4, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Astral Seer Orb', values: { rarity: 'epic', accentColor: '', orbSizeRatio: 1.0, hasAstrolabeRing: true, clawCount: 4, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Pocket Scryer', values: { rarity: 'rare', accentColor: '', orbSizeRatio: 0.86, hasAstrolabeRing: false, clawCount: 3, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Grand Archmage Oracle', values: { rarity: 'legendary', accentColor: '', orbSizeRatio: 1.16, hasAstrolabeRing: true, clawCount: 4, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Midnight Prophecy', values: { rarity: 'epic', accentColor: '#00E5FF', orbSizeRatio: 1.02, hasAstrolabeRing: true, clawCount: 4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tri-Talon Crimson Eye', values: { rarity: 'legendary', accentColor: '#FF3B6B', orbSizeRatio: 1.08, hasAstrolabeRing: false, clawCount: 3, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['golden_elixir_flask', 'stylized_treasure_chest', 'golden_arcane_vortex_rune', 'celestial_tarot_deck_tray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        inferPropVfxRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const orbSizeRatio = clamp(options.orbSizeRatio, 0.85, 1.18, 1.0);
    const hasAstrolabeRing = options.hasAstrolabeRing !== undefined ? Boolean(options.hasAstrolabeRing) : true;
    const clawCount = clampInt(options.clawCount, 3, 4, 4);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, orbSizeRatio, hasAstrolabeRing, clawCount, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { core: '#00E5FF', swirl: '#2F6FD6', brass: '#B8C4D0', wood: '#6E4726', stone: '#525964', cushion: '#2F6FD6', glass: '#D8F3FF' },
        epic: { core: '#A371F7', swirl: '#FF3B6B', brass: '#D4A24C', wood: '#6E4726', stone: '#3A414A', cushion: '#C93B4B', glass: '#E6D8FF' },
        legendary: { core: '#FF9E2C', swirl: '#FF3B6B', brass: '#E6B84C', wood: '#5A3A22', stone: '#2E333B', cushion: '#7A2848', glass: '#FFF0D4' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);

    const rOrb = 0.145 * orbSizeRatio * S;
    const plinthH = 0.125 * S;
    const rPlinthBot = 0.150 * S;
    const rPlinthTop = 0.112 * S;
    const cupTopY = plinthH + 0.032 * S;
    const orbCenterY = cupTopY + rOrb * 0.82;
    const rRingInner = rOrb + 0.032 * S;
    const rRingOuter = rRingInner + 0.018 * S;

    const L = strictLayout({
        S,
        orbSizeRatio,
        hasAstrolabeRing,
        clawCount,
        rOrb,
        plinthH,
        rPlinthBot,
        rPlinthTop,
        cupTopY,
        orbCenterY,
        rCore: rOrb * 0.44,
        rSwirl: rOrb * 0.68,
        rRingInner,
        rRingOuter,
        plaqueW: 0.068 * S,
        plaqueH: 0.044 * S,
        plaqueD: 0.014 * S
    });

    const matWood = makeMat('mat_orb_plinth_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_orb_plinth_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.04, microKind: 'stone'
    });
    const matCushion = makeMat('mat_orb_velvet_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_orb_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_orb_outer_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.38,
        side: THREE.FrontSide, depthWrite: false, clearcoat: 0.85, clearcoatRoughness: 0.06
    });
    const matCore = makeMat('mat_orb_inner_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.18,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.48,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.48,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matSwirl = makeMat('mat_orb_nebula_swirl', 'secondary_trim', {
        color: pal.swirl, roughness: 0.18, metalness: 0.15,
        emissive: pal.swirl, emissiveIntensity: nightMode ? 1.10 : 0.28,
        dayEmissive: pal.swirl, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.swirl, nightEmissiveIntensity: 1.10
    });

    const matRuneDecal = makeCanvasDecal('mat_orb_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E222A';
        ctx.beginPath();
        ctx.roundRect(16, 16, w - 32, h - 32, 24);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.stroke();

        ctx.strokeStyle = coreHex;
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, h * 0.26, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('✦', w * 0.5, h * 0.52, w * 0.5);
    }, {
        width: 256, height: 256, roughness: 0.34, metalness: 0.22,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.25,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_orb_plinth_wood) matByName.mat_orb_plinth_wood.color.set(p.wood);
        if (matByName.mat_orb_plinth_stone) matByName.mat_orb_plinth_stone.color.set(p.stone);
        if (matByName.mat_orb_velvet_cushion) matByName.mat_orb_velvet_cushion.color.set(p.cushion);
        if (matByName.mat_orb_brass_hardware) matByName.mat_orb_brass_hardware.color.set(p.brass);
        if (matByName.mat_orb_outer_glass) matByName.mat_orb_outer_glass.color.set(p.glass);
        if (matByName.mat_orb_inner_core) {
            matByName.mat_orb_inner_core.color.set(cHex);
            setDayEmissive(matByName.mat_orb_inner_core, cHex, 0.48);
            setNightEmissive(matByName.mat_orb_inner_core, cHex, 1.55);
        }
        if (matByName.mat_orb_nebula_swirl) {
            matByName.mat_orb_nebula_swirl.color.set(p.swirl);
            setDayEmissive(matByName.mat_orb_nebula_swirl, p.swirl, 0.28);
            setNightEmissive(matByName.mat_orb_nebula_swirl, p.swirl, 1.10);
        }
        if (matByName.mat_orb_rune_decal) {
            setDayEmissive(matByName.mat_orb_rune_decal, cHex, 0.25);
            setNightEmissive(matByName.mat_orb_rune_decal, cHex, 1.15);
        }
    });

    // 1. Primary Pedestal Base & Velvet Cushion Seat
    const plinthStoneGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinthBot, 0],
        [L.rPlinthBot * 1.02, 0.022 * S],
        [L.rPlinthBot * 0.90, 0.038 * S],
        [0, 0.038 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('orb_plinth_stone_base', plinthStoneGeo, matStone)));
    plinthStoneGeo.dispose();

    const plinthWoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.028 * S],
        [L.rPlinthBot * 0.88, 0.028 * S],
        [L.rPlinthTop * 0.84, L.plinthH * 0.58],
        [L.rPlinthTop, L.plinthH],
        [0, L.plinthH]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('orb_plinth_wood_body', plinthWoodGeo, matWood)));
    plinthWoodGeo.dispose();

    const brassCradleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH - 0.010 * S],
        [L.rPlinthTop * 1.05, L.plinthH - 0.005 * S],
        [L.rPlinthTop * 1.10, L.cupTopY],
        [L.rPlinthTop * 0.86, L.cupTopY],
        [0, L.plinthH + 0.008 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('orb_brass_cradle_rim', brassCradleGeo, matBrass)));
    brassCradleGeo.dispose();

    const cushionGeo = makeLatheProfile([
        [0, L.plinthH + 0.004 * S],
        [L.rPlinthTop * 0.84, L.plinthH + 0.010 * S],
        [L.rPlinthTop * 0.72, L.cupTopY + 0.010 * S],
        [0, L.cupTopY + 0.004 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('orb_velvet_cushion', cushionGeo, matCushion)));
    cushionGeo.dispose();

    // 2. Stepped Base Feet & Front Rune Plaque with Surface Decal
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.028 * S, 0.056 * S, 0.008 * S, { smoothness: 2.35 }));
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const foot = makeMesh(`orb_pedestal_foot_${i + 1}`, footGeo, matBrass);
        foot.position.set(
            Math.cos(ang) * (L.rPlinthBot * 0.88),
            0.014 * S,
            Math.sin(ang) * (L.rPlinthBot * 0.88)
        );
        foot.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(foot);
    }
    footGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueD, 0.004 * S, { smoothness: 2.4 }));
    const frontPlaque = markNamedPart(makeMesh('orb_front_plaque', plaqueGeo, matBrass));
    frontPlaque.position.set(0, L.plinthH * 0.56, L.rPlinthBot * 0.84);
    frontPlaque.rotation.x = -0.14;
    animGroup.add(frontPlaque);
    plaqueGeo.dispose();

    mountSurfaceDecal('orb_front_rune_decal', frontPlaque, matRuneDecal, [L.plaqueW * 0.76, L.plaqueH * 0.76], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // 3. Articulated Energy Core (`core_pivot`) — Opaque Faceted Heart, Swirl Ribbons & Star Motes
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.orbCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.85 }
    });

    const coreHeartGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rCore, {
        wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.4, scaleX: 0.86, scaleY: 1.18, scaleZ: 0.86, seed: 17
    })));
    corePivot.add(markNamedPart(makeMesh('orb_arcane_heart_gem', coreHeartGeo, matCore, false)));
    coreHeartGeo.dispose();

    for (let s = 0; s < 2; s++) {
        const sgn = s === 0 ? 1 : -1;
        const swirlPts = [];
        for (let k = 0; k <= 8; k++) {
            const u = k / 8;
            const theta = u * Math.PI * 1.65 + (s * Math.PI);
            const y = (u - 0.5) * L.rSwirl * 1.25;
            const r = Math.sin(u * Math.PI) * L.rSwirl * 0.88 + 0.012 * S;
            swirlPts.push([Math.cos(theta) * r * sgn, y, Math.sin(theta) * r]);
        }
        const swirlGeo = makeTaperedTube(swirlPts, [0.004 * S, 0.015 * S, 0.004 * S], 14, 6, {
            profile: 'ribbon',
            aspect: 1.65,
            normalHint: [0, 1, 0]
        });
        corePivot.add(markNamedPart(makeMesh(`orb_nebula_ribbon_${s + 1}`, swirlGeo, matSwirl, false)));
        swirlGeo.dispose();
    }

    const moteGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
    for (const [mi, mx, my, mz, ms] of [
        [1, 0.46, 0.34, 0.26, 1.0],
        [2, -0.44, -0.28, 0.32, 0.88],
        [3, 0.22, -0.42, -0.40, 0.82],
        [4, -0.30, 0.44, -0.34, 0.92]
    ]) {
        const mote = makeMesh(`orb_star_mote_${mi}`, moteGeo, matCore, false);
        mote.position.set(mx * L.rOrb, my * L.rOrb, mz * L.rOrb);
        mote.scale.setScalar(ms);
        corePivot.add(mote);
    }
    moteGeo.dispose();

    // 4. Outer Crystal Sphere (`FrontSide, depthWrite: false` for zero-flicker glTF 2.0 parity)
    const evalOrbOuterR = (y) => {
        const dy = y - L.orbCenterY;
        if (Math.abs(dy) >= L.rOrb) return 0;
        return Math.sqrt(Math.max(0, L.rOrb * L.rOrb - dy * dy));
    };

    const glassProfile = [];
    const glassSteps = 16;
    for (let i = 0; i <= glassSteps; i++) {
        const phi = -Math.PI * 0.5 + (i / glassSteps) * Math.PI;
        glassProfile.push([
            Math.max(0, Math.cos(phi) * L.rOrb),
            L.orbCenterY + Math.sin(phi) * L.rOrb
        ]);
    }
    glassProfile[0][0] = 0;
    glassProfile[glassSteps][0] = 0;
    const outerGlassGeo = makeLatheProfile(glassProfile, 24);
    animGroup.add(markNamedPart(makeMesh('orb_crystal_sphere_glass', outerGlassGeo, matGlass, false)));
    outerGlassGeo.dispose();

    // 5. Curved Dragon-Talon Claws & Rivets (Strictly outside evalOrbOuterR(y) + 0.006 * S)
    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let c = 0; c < clawCount; c++) {
        const baseAz = clawCount === 4
            ? ((c * 0.5 + 0.25) * Math.PI)
            : ((c / clawCount) * Math.PI * 2 + Math.PI * 0.3333);
        const ca = Math.cos(baseAz);
        const sa = Math.sin(baseAz);

        const clawPts = [];
        const yStart = L.plinthH - 0.008 * S;
        const yEnd = L.orbCenterY + L.rOrb * 0.22;
        const samples = 7;
        for (let k = 0; k <= samples; k++) {
            const u = k / samples;
            const y = yStart + u * (yEnd - yStart);
            const sphereR = evalOrbOuterR(y);
            const cradleR = (1 - u) * (L.rPlinthTop * 1.04) + u * (L.rOrb * 0.96);
            const safeR = Math.max(cradleR, sphereR + 0.011 * S);
            clawPts.push([ca * safeR, y, sa * safeR]);
        }
        const clawGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            clawPts,
            [0.016 * S, 0.013 * S, 0.005 * S],
            12,
            6,
            { profile: 'd_trim', normalHint: [ca, 0, sa] }
        ));
        animGroup.add(markNamedPart(makeMesh(`orb_talon_claw_${c + 1}`, clawGeo, matBrass)));
        clawGeo.dispose();

        const riv = makeMesh(`orb_talon_rivet_${c + 1}`, rivetGeo, matBrass);
        riv.position.set(ca * (L.rPlinthTop * 1.07), L.plinthH + 0.010 * S, sa * (L.rPlinthTop * 1.07));
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // 6. Optional Orbiting Celestial Astrolabe Ring (`ring_1_pivot`, ringInnerR >= rOrb + 0.025 * S)
    if (hasAstrolabeRing) {
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.orbCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: -12, spinAxis: 'y' }
        });
        const ringTiltOffset = makeOffsetGroup(ringPivot, 'ring_1_tilt_offset', [0.32, 0, -0.24], [0, 0, 0]);

        const ringHalfH = 0.009 * S;
        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRingInner, -ringHalfH],
            [L.rRingOuter, -ringHalfH * 0.75],
            [L.rRingOuter + 0.003 * S, 0],
            [L.rRingOuter, ringHalfH * 0.75],
            [L.rRingInner, ringHalfH],
            [L.rRingInner, -ringHalfH]
        ], 28));
        ringTiltOffset.add(markNamedPart(makeMesh('orb_astrolabe_ring', ringGeo, matBrass)));
        ringGeo.dispose();

        const nodeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
        for (let n = 0; n < 4; n++) {
            const na = n * Math.PI * 0.5;
            const nodeGem = makeMesh(`orb_astrolabe_gem_${n + 1}`, nodeGemGeo, matCore);
            nodeGem.position.set(Math.cos(na) * (L.rRingOuter + 0.006 * S), 0, Math.sin(na) * (L.rRingOuter + 0.006 * S));
            ringTiltOffset.add(nodeGem);
        }
        nodeGemGeo.dispose();
    }

    // 7. Sockets & Analytical Physics Collider
    addSocket('pickup_center', animGroup, [0, L.orbCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_crystal_ball_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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