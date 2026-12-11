// Asset: ruby_brooch | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'ruby_brooch',
    name: 'Ruby Brooch',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'treasure_relic', 'wearable_heirloom'],
    sceneTags: ['ruby', 'brooch', 'jewelry', 'gem', 'relic', 'loot', 'pickup', 'royal', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gemScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        hasCrownCrest: { type: 'boolean', group: 'structure', default: true },
        hasFiligreeHalo: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Ruby Brooch',
            values: { rarity: 'legendary', accentColor: '', gemScale: 1.0, hasCrownCrest: true, hasFiligreeHalo: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Silver Signet Pin',
            values: { rarity: 'rare', accentColor: '', gemScale: 0.80, hasCrownCrest: false, hasFiligreeHalo: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Imperial Sovereign Brooch',
            values: { rarity: 'legendary', accentColor: '', gemScale: 1.20, hasCrownCrest: true, hasFiligreeHalo: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Ember-Heart Night Relic',
            values: { rarity: 'epic', accentColor: '#FF3B6B', gemScale: 1.05, hasCrownCrest: true, hasFiligreeHalo: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Rose-Gold Filigree Medallion',
            values: { rarity: 'epic', accentColor: '#D92B6B', gemScale: 1.15, hasCrownCrest: false, hasFiligreeHalo: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['emerald_signet_ring', 'sapphire_pendant_amulet', 'gilded_velvet_jewelry_box', 'royal_cloak_clasp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gemScale = clamp(options.gemScale, 0.75, 1.25, 1.0);
    const hasCrownCrest = options.hasCrownCrest !== undefined ? Boolean(options.hasCrownCrest) : true;
    const hasFiligreeHalo = options.hasFiligreeHalo !== undefined ? Boolean(options.hasFiligreeHalo) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, gemScale, hasCrownCrest, hasFiligreeHalo, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { metal: '#C4CFD9', trim: '#8F9CAA', velvet: '#2E476B', ruby: '#D92B4B', pearl: '#F5F7FA' },
        epic: { metal: '#D99477', trim: '#A86852', velvet: '#54284B', ruby: '#E82E5E', pearl: '#FFF1E6' },
        legendary: { metal: '#DFAD4E', trim: '#B37E2C', velvet: '#7A1E2E', ruby: '#E01E42', pearl: '#FFF6E5' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const rubyHex = resolveHex(accentColor, pal.ruby);

    const ovalAspect = 1.28;
    const rGemBase = 0.082 * S * gemScale;
    const rBezel = rGemBase + 0.024 * S;
    const rHalo = rBezel + 0.036 * S;
    const footH = 0.044 * S;
    const centerY = footH + (hasFiligreeHalo ? rHalo : rBezel) * ovalAspect;

    const L = strictLayout({
        S,
        gemScale,
        ovalAspect,
        rGemBase,
        rBezel,
        rHalo,
        footH,
        centerY,
        bodyD: 0.046 * S,
        rubyZ: 0.022 * S,
        rBackMedallion: 0.050 * S,
        pinY: centerY + 0.068 * S,
        pinSpanX: rBezel * 0.86,
        hasCrownCrest,
        hasFiligreeHalo
    });

    const matGold = makeMat('mat_brooch_gold', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_brooch_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.34,
        metalness: 0.48,
        hdrMetalness: 0.78
    });
    const matVelvet = makeMat('mat_brooch_velvet', 'cloth_accent', {
        color: pal.velvet,
        roughness: 0.86,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matRubyShell = makeMat('mat_ruby_shell', 'glass_clear', {
        color: rubyHex,
        roughness: 0.08,
        metalness: 0.14,
        transparent: true,
        opacity: 0.56,
        side: THREE.FrontSide,
        depthWrite: false,
        clearcoat: 0.85,
        clearcoatRoughness: 0.08
    });
    const matRubyCore = makeMat('mat_ruby_core', 'emissive_core', {
        color: rubyHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: rubyHex,
        emissiveIntensity: nightMode ? 1.35 : 0.32,
        dayEmissive: rubyHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: rubyHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matPearl = makeMat('mat_brooch_pearl', 'primary_surface', {
        color: pal.pearl,
        roughness: 0.18,
        metalness: 0.06
    });

    const decalHallmark = makeCanvasDecal('decal_brooch_hallmark', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: '#3B2814',
            primaryColor: '#DFAD4E',
            accentColor: '#FFF2CC',
            transparentBg: false
        });
        ctx.strokeStyle = '#FFF2CC';
        ctx.lineWidth = Math.max(4, w * 0.03);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.14)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ROYAL', w * 0.5, h * 0.80, w * 0.62);
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const rCol = rHex(applied.accentColor, p.ruby);
        if (matByName.mat_brooch_gold) matByName.mat_brooch_gold.color.set(p.metal);
        if (matByName.mat_brooch_trim) matByName.mat_brooch_trim.color.set(p.trim);
        if (matByName.mat_brooch_velvet) matByName.mat_brooch_velvet.color.set(p.velvet);
        if (matByName.mat_brooch_pearl) matByName.mat_brooch_pearl.color.set(p.pearl);
        if (matByName.mat_ruby_shell) matByName.mat_ruby_shell.color.set(rCol);
        if (matByName.mat_ruby_core) {
            matByName.mat_ruby_core.color.set(rCol);
            setDayEmissive(matByName.mat_ruby_core, rCol, 0.32);
            setNightEmissive(matByName.mat_ruby_core, rCol, 1.35);
        }
    });

    // Primary Bezel Frame & Velvet Cushion Backing (oval oriented in XY, front +Z)
    const backPlateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.bodyD * 0.52],
        [L.rBezel * 0.90, -L.bodyD * 0.52],
        [L.rBezel * 1.02, -L.bodyD * 0.28],
        [L.rBezel * 1.02, L.bodyD * 0.10],
        [L.rBezel * 0.88, L.bodyD * 0.16],
        [0, L.bodyD * 0.16]
    ], 24, [1.0, 1.0, L.ovalAspect]));
    const backPlate = markNamedPart(makeMesh('brooch_back_plate', backPlateGeo, matTrim));
    backPlate.rotation.x = Math.PI * 0.5;
    backPlate.position.set(0, L.centerY, 0);
    animGroup.add(backPlate);
    backPlateGeo.dispose();

    const velvetGeo = makeLatheProfile([
        [0, -L.bodyD * 0.12],
        [L.rBezel * 1.12, -L.bodyD * 0.12],
        [L.rBezel * 1.16, L.bodyD * 0.08],
        [L.rBezel * 1.06, L.bodyD * 0.24],
        [0, L.bodyD * 0.24]
    ], 24, [1.0, 1.0, L.ovalAspect]);
    const velvetMesh = markNamedPart(makeMesh('brooch_velvet_cushion', velvetGeo, matVelvet));
    velvetMesh.rotation.x = Math.PI * 0.5;
    velvetMesh.position.set(0, L.centerY, 0);
    animGroup.add(velvetMesh);
    velvetGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bodyD * 0.04],
        [L.rBezel * 1.02, L.bodyD * 0.04],
        [L.rBezel * 1.06, L.bodyD * 0.28],
        [L.rBezel * 0.96, L.bodyD * 0.44],
        [L.rGemBase * 0.92, L.bodyD * 0.44],
        [L.rGemBase * 0.84, L.bodyD * 0.24],
        [0, L.bodyD * 0.22]
    ], 24, [1.0, 1.0, L.ovalAspect]));
    const bezelMesh = markNamedPart(makeMesh('brooch_bezel_frame', bezelGeo, matGold));
    bezelMesh.rotation.x = Math.PI * 0.5;
    bezelMesh.position.set(0, L.centerY, 0);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    // Hero Centerpiece Faceted Ruby under core_pivot (role: 'energy_core')
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.centerY, L.rubyZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    });

    const rubyCoreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.012 * S],
        [L.rGemBase * 0.68, 0.002 * S],
        [L.rGemBase * 0.78, 0.014 * S],
        [L.rGemBase * 0.50, 0.032 * S],
        [0, 0.032 * S]
    ], 8, [1.0, 1.0, L.ovalAspect])));
    const rubyCore = markNamedPart(makeMesh('ruby_inner_heart', rubyCoreGeo, matRubyCore, false));
    rubyCore.rotation.x = Math.PI * 0.5;
    corePivot.add(rubyCore);
    rubyCoreGeo.dispose();

    const rubyShellGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.016 * S],
        [L.rGemBase * 0.86, 0.004 * S],
        [L.rGemBase * 0.98, 0.018 * S],
        [L.rGemBase * 0.62, 0.044 * S],
        [0, 0.044 * S]
    ], 8, [1.0, 1.0, L.ovalAspect])));
    const rubyShell = markNamedPart(makeMesh('ruby_outer_faceted', rubyShellGeo, matRubyShell, false));
    rubyShell.rotation.x = Math.PI * 0.5;
    corePivot.add(rubyShell);
    rubyShellGeo.dispose();

    // 8 Chunky Sculpted Prong Claws + 12 Milgrain Bezel Beads
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const cx = Math.cos(ang);
        const sy = Math.sin(ang);
        const px0 = cx * L.rBezel * 0.96;
        const py0 = L.centerY + sy * L.rBezel * L.ovalAspect * 0.96;
        const px1 = cx * L.rGemBase * 0.96;
        const py1 = L.centerY + sy * L.rGemBase * L.ovalAspect * 0.96;
        const px2 = cx * L.rGemBase * 0.76;
        const py2 = L.centerY + sy * L.rGemBase * L.ovalAspect * 0.76;
        const prongGeo = makeTaperedTube(
            [
                [px0, py0, L.bodyD * 0.24],
                [px1, py1, L.rubyZ + 0.036 * S],
                [px2, py2, L.rubyZ + 0.046 * S]
            ],
            [0.011 * S, 0.009 * S, 0.006 * S],
            8,
            6,
            { profile: 'd_trim' }
        );
        animGroup.add(makeMesh(`brooch_prong_${i + 1}`, prongGeo, matGold));
        prongGeo.dispose();
    }

    const beadGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const bead = makeMesh(`brooch_milgrain_${i + 1}`, beadGeo, matGold);
        bead.position.set(
            Math.cos(ang) * L.rBezel * 1.03,
            L.centerY + Math.sin(ang) * L.rBezel * L.ovalAspect * 1.03,
            L.bodyD * 0.34
        );
        animGroup.add(bead);
    }
    beadGeo.dispose();

    // Sculpted Scrollwork Pedestal Foot (stable flat base at y = 0)
    const footPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, L.footH * 0.56, 0.088 * S, 0.012 * S, 2, 2.3));
    const footPlinth = markNamedPart(makeMesh('brooch_foot_plinth', footPlinthGeo, matTrim));
    footPlinth.position.set(0, L.footH * 0.28, 0);
    animGroup.add(footPlinth);
    footPlinthGeo.dispose();

    const footCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112 * S, L.footH * 0.65, 0.064 * S, 0.010 * S, 2, 2.2));
    const footCollar = makeMesh('brooch_foot_collar', footCollarGeo, matGold);
    footCollar.position.set(0, L.footH * 0.78, 0);
    animGroup.add(footCollar);
    footCollarGeo.dispose();

    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const scrollPts = [
            [sgn * 0.032 * S, L.footH * 0.92, 0.012 * S],
            [sgn * 0.072 * S, L.footH * 0.66, 0.016 * S],
            [sgn * 0.088 * S, L.footH * 0.36, 0.012 * S],
            [sgn * 0.068 * S, L.footH * 0.22, 0.008 * S]
        ];
        const scrollGeo = makeTaperedTube(scrollPts, [0.012 * S, 0.011 * S, 0.010 * S, 0.008 * S], 10, 6, { profile: 'round' });
        animGroup.add(makeMesh(`brooch_foot_scroll_${tag}`, scrollGeo, matGold));
        scrollGeo.dispose();
    }

    // Optional Outer Filigree Halo, Satellite Pearls & Asymmetric Ribbon Flourish
    if (hasFiligreeHalo) {
        for (let i = 0; i < 8; i++) {
            const a0 = (i / 8) * Math.PI * 2;
            const aMid = ((i + 0.5) / 8) * Math.PI * 2;
            const a1 = ((i + 1) / 8) * Math.PI * 2;
            const archPts = [
                [Math.cos(a0) * L.rBezel * 1.04, L.centerY + Math.sin(a0) * L.rBezel * L.ovalAspect * 1.04, 0.004 * S],
                [Math.cos(aMid) * L.rHalo * 1.04, L.centerY + Math.sin(aMid) * L.rHalo * L.ovalAspect * 1.04, 0.012 * S],
                [Math.cos(a1) * L.rBezel * 1.04, L.centerY + Math.sin(a1) * L.rBezel * L.ovalAspect * 1.04, 0.004 * S]
            ];
            const archGeo = makeTaperedTube(archPts, [0.010 * S, 0.013 * S, 0.010 * S], 10, 6, { profile: 'round' });
            animGroup.add(makeMesh(`brooch_filigree_arch_${i + 1}`, archGeo, matGold));
            archGeo.dispose();
        }

        const pearlGeo = new THREE.SphereGeometry(0.0145 * S, 10, 8);
        const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.008 * S], [0.016 * S, -0.006 * S], [0.018 * S, 0.004 * S], [0.012 * S, 0.006 * S], [0, 0.004 * S]
        ], 10));
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
            const px = Math.cos(ang) * (L.rBezel + 0.024 * S);
            const py = L.centerY + Math.sin(ang) * (L.rBezel + 0.024 * S) * L.ovalAspect;
            const cup = makeMesh(`brooch_pearl_cup_${i + 1}`, cupGeo, matTrim);
            cup.rotation.x = Math.PI * 0.5;
            cup.position.set(px, py, 0.012 * S);
            animGroup.add(cup);

            const pearl = makeMesh(`brooch_halo_pearl_${i + 1}`, pearlGeo, matPearl);
            pearl.position.set(px, py, 0.020 * S);
            animGroup.add(pearl);
        }
        pearlGeo.dispose();
        cupGeo.dispose();

        // Asymmetric upper-left gold leaf flourish
        const flourishPts = [
            [L.rBezel * 0.72, L.centerY + L.rBezel * L.ovalAspect * 0.72, 0.010 * S],
            [L.rHalo * 0.96, L.centerY + L.rHalo * L.ovalAspect * 0.76, 0.018 * S],
            [L.rHalo * 1.12, L.centerY + L.rHalo * L.ovalAspect * 0.54, 0.014 * S]
        ];
        const flourishGeo = makeTaperedTube(flourishPts, [0.011 * S, 0.009 * S, 0.005 * S], 8, 6, { profile: 'ribbon', aspect: 1.5 });
        animGroup.add(makeMesh('brooch_asymmetric_flourish', flourishGeo, matGold));
        flourishGeo.dispose();
    }

    // Optional Royal Crown Crest Finial
    if (hasCrownCrest) {
        const crestBaseY = L.centerY + (hasFiligreeHalo ? L.rHalo : L.rBezel) * L.ovalAspect - 0.012 * S;
        const crestPts = [
            [-0.036 * S, 0],
            [-0.048 * S, 0.042 * S],
            [-0.022 * S, 0.032 * S],
            [0, 0.068 * S],
            [0.022 * S, 0.032 * S],
            [0.048 * S, 0.042 * S],
            [0.036 * S, 0]
        ];
        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.022 * S, 0.004 * S, { cornerRadius: 0.004 * S, bevelSegments: 2 }));
        const crestMesh = markNamedPart(makeMesh('brooch_crown_crest', crestGeo, matGold));
        crestMesh.position.set(0, crestBaseY, 0.002 * S);
        animGroup.add(crestMesh);
        crestGeo.dispose();

        const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.008 * S], [0.015 * S, 0], [0.010 * S, 0.012 * S], [0, 0.012 * S]
        ], 6)));
        const crownGem = makeMesh('brooch_crown_ruby', crownGemGeo, matRubyCore, false);
        crownGem.rotation.x = Math.PI * 0.5;
        crownGem.position.set(0, crestBaseY + 0.032 * S, 0.016 * S);
        animGroup.add(crownGem);
        crownGemGeo.dispose();

        for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
            const voluteGeo = makeTaperedTube([
                [sgn * 0.028 * S, crestBaseY + 0.006 * S, 0.006 * S],
                [sgn * 0.062 * S, crestBaseY + 0.018 * S, 0.010 * S],
                [sgn * 0.056 * S, crestBaseY - 0.008 * S, 0.006 * S]
            ], [0.009 * S, 0.008 * S, 0.006 * S], 8, 6, { profile: 'round' });
            animGroup.add(makeMesh(`brooch_crest_volute_${tag}`, voluteGeo, matGold));
            voluteGeo.dispose();
        }
    }

    // Back-3/4 Polish: Hallmarked Rear Medallion + Authentic Pin Clasp Assembly
    const backMedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S],
        [L.rBackMedallion, -0.008 * S],
        [L.rBackMedallion * 0.94, 0.008 * S],
        [0, 0.008 * S]
    ], 18));
    const backMed = markNamedPart(makeMesh('brooch_back_medallion', backMedGeo, matGold));
    backMed.rotation.x = Math.PI * 0.5;
    backMed.position.set(0, L.centerY - 0.012 * S, -L.bodyD * 0.52);
    animGroup.add(backMed);
    backMedGeo.dispose();

    mountSurfaceDecal('decal_back_hallmark', backMed, decalHallmark, [L.rBackMedallion * 1.64, L.rBackMedallion * 1.64], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.2));
    const pinHinge = markNamedPart(makeMesh('brooch_pin_hinge', hingeGeo, matGold));
    pinHinge.position.set(L.pinSpanX * 0.85, L.pinY, -L.bodyD * 0.58);
    animGroup.add(pinHinge);
    hingeGeo.dispose();

    const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.024 * S, 0.026 * S, 0.005 * S, 1, 2.2));
    const pinCatch = markNamedPart(makeMesh('brooch_pin_catch', catchGeo, matGold));
    pinCatch.position.set(-L.pinSpanX * 0.85, L.pinY, -L.bodyD * 0.58);
    animGroup.add(pinCatch);
    catchGeo.dispose();

    const pinGeo = makeTaperedTube([
        [L.pinSpanX * 0.88, L.pinY, -L.bodyD * 0.72],
        [0, L.pinY, -L.bodyD * 0.76],
        [-L.pinSpanX * 1.04, L.pinY, -L.bodyD * 0.72]
    ], [0.0065 * S, 0.0055 * S, 0.0025 * S], 10, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('brooch_pin_needle', pinGeo, matTrim)));
    pinGeo.dispose();

    const collarGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.014 * S, 8);
    const pinCollar = makeMesh('brooch_pin_collar', collarGeo, matGold);
    pinCollar.rotation.z = Math.PI * 0.5;
    pinCollar.position.set(-L.pinSpanX * 0.85, L.pinY, -L.bodyD * 0.72);
    animGroup.add(pinCollar);
    collarGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_brooch_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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