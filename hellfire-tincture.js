// Asset: hellfire_tincture | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Alchemical Hellfire Tincture: smoked borosilicate decanter, opaque molten core & meniscus, forged claw cage, parchment warning tag, wax seal.

export const meta = {
    id: 'hellfire_tincture',
    name: 'Hellfire Tincture',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion', 'alchemical_tincture'],
    sceneTags: ['potion', 'tincture', 'flask', 'hellfire', 'fire', 'alchemy', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.76, min: 0.42, max: 0.90, step: 0.06 },
        bodyHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasInfernoCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hellfire Tincture',
            values: { rarity: 'epic', accentColor: '', fillRatio: 0.76, bodyHeight: 1.0, hasInfernoCage: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Ember Vial',
            values: { rarity: 'rare', accentColor: '', fillRatio: 0.48, bodyHeight: 0.85, hasInfernoCage: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Archdemon Crucible Flask',
            values: { rarity: 'legendary', accentColor: '', fillRatio: 0.88, bodyHeight: 1.18, hasInfernoCage: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Nocturnal Brimstone Glow',
            values: { rarity: 'epic', accentColor: '#FF5A1F', fillRatio: 0.80, bodyHeight: 1.05, hasInfernoCage: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Unbound Crimson Elixir',
            values: { rarity: 'legendary', accentColor: '#FF2E63', fillRatio: 0.64, bodyHeight: 1.12, hasInfernoCage: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['obsidian_alchemist_cauldron', 'brimstone_bomb_satchel', 'pyromancer_ember_staff', 'arcane_rune_mortar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, sat, strictLayout, lodSeg,
        inferPropVfxRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.42, 0.90, 0.76);
    const bodyHeight = clamp(options.bodyHeight, 0.85, 1.20, 1.0);
    const hasInfernoCage = options.hasInfernoCage !== undefined ? Boolean(options.hasInfernoCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, bodyHeight, hasInfernoCage, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { liquid: '#FF7A1A', core: '#FFD054', iron: '#464C56', brass: '#C29248', wax: '#B8332A', glass: '#FFF0DF' },
        epic: { liquid: '#FF3D1F', core: '#FFB830', iron: '#383D46', brass: '#D4A24C', wax: '#B82532', glass: '#FFE8D6' },
        legendary: { liquid: '#FF2452', core: '#FFE066', iron: '#2A2E38', brass: '#E6B84C', wax: '#9E1B3B', glass: '#FFE2EC' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const liqHex = resolveHex(accentColor, pal.liquid);
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        rBelly: 0.155 * S,
        bodyH: 0.29 * bodyHeight * S,
        neckH: 0.115 * S,
        rNeck: 0.048 * S,
        liqBotY: 0.018 * S,
        corkTopY: (0.29 * bodyHeight + 0.115 + 0.062) * S,
        tagW: 0.068 * S,
        tagH: 0.092 * S,
        tagD: 0.008 * S,
        hasInfernoCage
    });

    const liqTopY = L.liqBotY + (L.bodyH - 0.036 * S) * fillRatio;

    const evalOuterR = (y) => {
        const u = sat(y / L.bodyH);
        if (u <= 0.44) {
            const t = Math.sin((u / 0.44) * Math.PI * 0.5);
            return L.rBelly * (0.56 + 0.44 * t);
        }
        const t = (u - 0.44) / 0.56;
        const s = 0.5 * (1 + Math.cos(t * Math.PI));
        return L.rNeck + (L.rBelly - L.rNeck) * Math.pow(s, 0.92);
    };

    const matGlass = makeMat('mat_tincture_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false, transparentLayer: 'outer'
    });
    const matLiquid = makeMat('mat_tincture_liquid', 'emissive_core', {
        color: liqHex, roughness: 0.14, metalness: 0.04,
        transparent: false, depthWrite: true,
        emissive: liqHex, emissiveIntensity: nightMode ? 1.48 : 0.44,
        dayEmissive: liqHex, dayEmissiveIntensity: 0.44,
        nightEmissive: liqHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });
    const matCore = makeMat('mat_tincture_core', 'emissive_core', {
        color: coreHex, roughness: 0.10, metalness: 0.08,
        transparent: false, depthWrite: true,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.85 : 0.72,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.72,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matCork = makeMat('mat_tincture_cork', 'wood_natural', {
        color: '#7A4E2D', roughness: 0.86, metalness: 0.0, microKind: 'cork'
    });
    const matIron = makeMat('mat_tincture_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_tincture_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.92
    });
    const matLeather = makeMat('mat_tincture_leather', 'cloth_accent', {
        color: '#4A2B1D', roughness: 0.74, metalness: 0.02, microKind: 'leather'
    });
    const matParchment = makeMat('mat_tincture_parchment', 'primary_surface', {
        color: '#E8D5B5', roughness: 0.88, metalness: 0.0, microKind: 'cloth'
    });
    const matWax = makeMat('mat_tincture_wax', 'cloth_accent', {
        color: pal.wax, roughness: 0.44, metalness: 0.04
    });

    const matTagDecal = makeCanvasDecal('mat_tincture_tag_decal', (ctx, w, h) => {
        ctx.fillStyle = '#E8D5B5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5A3622';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = '#9E2A22';
        ctx.lineWidth = 4;
        ctx.strokeRect(30, 30, w - 60, h - 60);

        ctx.save();
        ctx.translate(w * 0.5, h * 0.37);
        ctx.fillStyle = '#C9321E';
        ctx.beginPath();
        ctx.moveTo(0, -76);
        ctx.bezierCurveTo(46, -24, 58, 22, 34, 62);
        ctx.bezierCurveTo(18, 80, -18, 80, -34, 62);
        ctx.bezierCurveTo(-58, 22, -46, -24, 0, -76);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#FFAD2E';
        ctx.beginPath();
        ctx.moveTo(0, -34);
        ctx.bezierCurveTo(24, -4, 28, 26, 14, 52);
        ctx.bezierCurveTo(6, 62, -6, 62, -14, 52);
        ctx.bezierCurveTo(-28, 26, -24, -4, 0, -34);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        ctx.fillStyle = '#3B1E14';
        ctx.font = 'bold 48px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HELLFIRE', w * 0.5, h * 0.72, w - 84);
        ctx.font = 'bold 28px serif';
        ctx.fillStyle = '#8F261C';
        ctx.fillText('TINCTURE · IV', w * 0.5, h * 0.84, w - 92);
    }, { width: 384, height: 512, roughness: 0.84, metalness: 0.0, transparent: false });

    const matSealDecal = makeCanvasDecal('mat_tincture_seal_decal', (ctx, w, h) => {
        ctx.fillStyle = '#B82532';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#F2C166';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#FFD980';
        ctx.lineWidth = 11;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.22);
        ctx.lineTo(w * 0.74, h * 0.69);
        ctx.lineTo(w * 0.26, h * 0.69);
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = '#FFD980';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.54, w * 0.06, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, roughness: 0.38, metalness: 0.14, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const gLiq = rHex(applied.accentColor, p.liquid);
        const gCore = rHex(applied.accentColor, p.core);
        if (matByName.mat_tincture_glass) matByName.mat_tincture_glass.color.set(p.glass);
        if (matByName.mat_tincture_iron) matByName.mat_tincture_iron.color.set(p.iron);
        if (matByName.mat_tincture_brass) matByName.mat_tincture_brass.color.set(p.brass);
        if (matByName.mat_tincture_wax) matByName.mat_tincture_wax.color.set(p.wax);
        if (matByName.mat_tincture_liquid) {
            matByName.mat_tincture_liquid.color.set(gLiq);
            setDayEmissive(matByName.mat_tincture_liquid, gLiq, 0.44);
            setNightEmissive(matByName.mat_tincture_liquid, gLiq, 1.48);
        }
        if (matByName.mat_tincture_core) {
            matByName.mat_tincture_core.color.set(gCore);
            setDayEmissive(matByName.mat_tincture_core, gCore, 0.72);
            setNightEmissive(matByName.mat_tincture_core, gCore, 1.85);
        }
    });

    // 1. Primary Borosilicate Outer Flask (sampled from evalOuterR for exact mathematical clearance)
    const glassPairs = [[0, 0]];
    const bodySamples = 12;
    for (let i = 0; i <= bodySamples; i++) {
        const y = (i / bodySamples) * L.bodyH;
        glassPairs.push([evalOuterR(y), y]);
    }
    glassPairs.push(
        [L.rNeck, L.bodyH + L.neckH * 0.76],
        [L.rNeck * 1.28, L.bodyH + L.neckH * 0.96],
        [L.rNeck * 1.24, L.bodyH + L.neckH],
        [L.rNeck * 0.84, L.bodyH + L.neckH],
        [L.rNeck * 0.84, L.bodyH],
        [0, L.bodyH]
    );
    const glassGeo = makeLatheProfile(glassPairs, lodSeg(22, 14));
    animGroup.add(markNamedPart(makeMesh('flask_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    // 2. Opaque Glossy Molten Liquid + Meniscus Cap (glTF 2.0 zero-flicker parity)
    const liqPairs = [[0, L.liqBotY]];
    const liqSamples = 10;
    for (let i = 0; i <= liqSamples; i++) {
        const y = L.liqBotY + (i / liqSamples) * (liqTopY - L.liqBotY);
        liqPairs.push([evalOuterR(y) * 0.86, y]);
    }
    liqPairs.push([0, liqTopY]);
    const liqGeo = makeLatheProfile(liqPairs, lodSeg(18, 12));
    animGroup.add(markNamedPart(makeMesh('flask_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    const rMeniscus = evalOuterR(liqTopY) * 0.855;
    const meniscusGeo = makeLatheProfile([
        [0, liqTopY + 0.001 * S],
        [rMeniscus * 0.72, liqTopY + 0.001 * S],
        [rMeniscus, liqTopY + 0.006 * S],
        [rMeniscus * 0.88, liqTopY + 0.008 * S],
        [0, liqTopY + 0.004 * S]
    ], lodSeg(16, 10));
    animGroup.add(markNamedPart(makeMesh('flask_liquid_meniscus', meniscusGeo, matCore, false)));
    meniscusGeo.dispose();

    // 3. Suspended Molten Ember Core & Rising Bubbles on core_pivot
    const coreY = L.liqBotY + (liqTopY - L.liqBotY) * 0.48;
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.85 }
    });
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
    emberGeo.scale(0.82, 1.32, 0.82);
    corePivot.add(markNamedPart(makeMesh('flask_ember_core', emberGeo, matCore, false)));
    emberGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    const bubbleSpecs = [
        [1, 0.038, 0.30, 0.026, 1.05],
        [2, -0.042, 0.50, -0.022, 0.88],
        [3, 0.016, 0.68, -0.036, 0.74],
        [4, -0.024, 0.24, 0.038, 0.92],
        [5, 0.030, 0.58, 0.018, 0.66]
    ];
    for (const [bi, bx, byFrac, bz, bs] of bubbleSpecs) {
        const bY = Math.min(liqTopY - 0.016 * S, L.liqBotY + (liqTopY - L.liqBotY) * byFrac);
        const rMax = evalOuterR(bY) * 0.62;
        const rawR = Math.hypot(bx * S, bz * S);
        const clampRatio = rawR > rMax ? rMax / rawR : 1.0;
        const bub = makeMesh(`flask_ember_bubble_${bi}`, bubbleGeo, matCore, false);
        bub.position.set(bx * S * clampRatio, bY - coreY, bz * S * clampRatio);
        bub.scale.setScalar(bs);
        corePivot.add(bub);
    }
    bubbleGeo.dispose();

    // 4. Charred Cork Stopper, Brass Finial, Pull Ring, Leather Neck Wrap & Hardware
    const corkGeo = makeLatheProfile([
        [0, L.bodyH + L.neckH * 0.42],
        [L.rNeck * 0.80, L.bodyH + L.neckH * 0.42],
        [L.rNeck * 1.04, L.corkTopY - 0.004 * S],
        [L.rNeck * 0.96, L.corkTopY],
        [0, L.corkTopY]
    ], lodSeg(14, 10));
    animGroup.add(markNamedPart(makeMesh('flask_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const corkCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.corkTopY - 0.004 * S],
        [L.rNeck * 0.82, L.corkTopY - 0.004 * S],
        [L.rNeck * 0.88, L.corkTopY + 0.010 * S],
        [L.rNeck * 0.52, L.corkTopY + 0.022 * S],
        [0, L.corkTopY + 0.025 * S]
    ], lodSeg(12, 8)));
    animGroup.add(markNamedPart(makeMesh('flask_cork_cap', corkCapGeo, matBrass)));
    corkCapGeo.dispose();

    const pullRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.020 * S, 0.005 * S, 8, 16));
    const pullRing = makeMesh('flask_cork_ring', pullRingGeo, matBrass);
    pullRing.position.set(0, L.corkTopY + 0.036 * S, 0);
    pullRing.rotation.set(0.24, 0.35, 0);
    animGroup.add(pullRing);
    pullRingGeo.dispose();

    const leatherWrapGeo = wrapRibbonOnSurface(
        () => L.rNeck * 1.04,
        L.bodyH + 0.012 * S,
        L.bodyH + L.neckH * 0.72,
        { turns: 2.5, samples: 28, thickness: 0.007 * S, width: 0.018 * S, embed: 0.001 * S, profile: 'strap' }
    );
    animGroup.add(markNamedPart(makeMesh('flask_leather_wrap', leatherWrapGeo, matLeather)));
    leatherWrapGeo.dispose();

    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, L.bodyH + 0.004 * S],
        [L.rNeck * 1.28, L.bodyH + 0.008 * S],
        [L.rNeck * 1.28, L.bodyH + 0.036 * S],
        [L.rNeck * 0.96, L.bodyH + 0.040 * S]
    ], lodSeg(16, 12)));
    animGroup.add(markNamedPart(makeMesh('flask_neck_collar', neckCollarGeo, matIron)));
    neckCollarGeo.dispose();

    const lipRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.88, L.bodyH + L.neckH - 0.014 * S],
        [L.rNeck * 1.34, L.bodyH + L.neckH - 0.008 * S],
        [L.rNeck * 1.34, L.bodyH + L.neckH + 0.008 * S],
        [L.rNeck * 0.88, L.bodyH + L.neckH + 0.008 * S]
    ], lodSeg(16, 12)));
    animGroup.add(markNamedPart(makeMesh('flask_lip_rim', lipRingGeo, matBrass)));
    lipRingGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const riv = makeMesh(`flask_collar_rivet_${i + 1}`, rivetGeo, matBrass);
        riv.position.set(Math.cos(ang) * L.rNeck * 1.27, L.bodyH + 0.022 * S, Math.sin(ang) * L.rNeck * 1.27);
        animGroup.add(riv);
    }

    // Back-3/4 sculpted brass leather-strap buckle on rear neck (-Z)
    const rearBuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.026 * S, 0.012 * S, 0.003 * S, 2, 2.3));
    const rearBuckle = makeMesh('flask_rear_buckle', rearBuckleGeo, matBrass);
    rearBuckle.position.set(0, L.bodyH + L.neckH * 0.44, -(L.rNeck * 1.12 + 0.005 * S));
    animGroup.add(rearBuckle);
    rearBuckleGeo.dispose();

    // 5. Forged Inferno Cage, Claws, Equatorial Band, Hanging Parchment Tag & Wax Seal
    if (L.hasInfernoCage) {
        // Annular base ring strictly outside glass base radius (rBelly * 0.56) -> zero Z-fighting
        const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBelly * 0.575, 0],
            [L.rBelly * 0.74, 0],
            [L.rBelly * 0.76, 0.024 * S],
            [L.rBelly * 0.68, 0.032 * S],
            [L.rBelly * 0.575, 0.022 * S],
            [L.rBelly * 0.575, 0]
        ], lodSeg(18, 12)));
        animGroup.add(markNamedPart(makeMesh('flask_base_ring', footRingGeo, matIron)));
        footRingGeo.dispose();

        // Equatorial belly band strictly outside max glass belly radius
        const bellyY = L.bodyH * 0.44;
        const bellyBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBelly + 0.004 * S, bellyY - 0.014 * S],
            [L.rBelly + 0.013 * S, bellyY - 0.011 * S],
            [L.rBelly + 0.013 * S, bellyY + 0.011 * S],
            [L.rBelly + 0.004 * S, bellyY + 0.014 * S],
            [L.rBelly + 0.004 * S, bellyY - 0.014 * S]
        ], lodSeg(20, 14)));
        animGroup.add(markNamedPart(makeMesh('flask_belly_band', bellyBandGeo, matIron)));
        bellyBandGeo.dispose();

        // 4 curved forged cage ribs + base claws + brass shoulder rivets at 45° + 90°k
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang);
            const s = Math.sin(ang);

            const ribPts = [];
            for (let k = 0; k <= 10; k++) {
                const y = 0.016 * S + (k / 10) * (L.bodyH + 0.008 * S);
                const r = evalOuterR(y) + 0.010 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.0085 * S, 12, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`flask_cage_rib_${i + 1}`, ribGeo, matIron));
            ribGeo.dispose();

            const clawPts = [];
            for (let k = 0; k <= 5; k++) {
                const y = 0.012 * S + (k / 5) * (L.bodyH * 0.36);
                const r = evalOuterR(y) + 0.014 * S + (k === 5 ? 0.004 * S : 0);
                clawPts.push([c * r, y, s * r]);
            }
            const clawGeo = makeTaperedTube(clawPts, [0.013 * S, 0.011 * S, 0.009 * S, 0.006 * S, 0.003 * S], 8, 6, { profile: 'round' });
            animGroup.add(makeMesh(`flask_base_claw_${i + 1}`, clawGeo, matBrass));
            clawGeo.dispose();

            const rivY = L.bodyH * 0.64;
            const rRiv = evalOuterR(rivY) + 0.015 * S;
            const ribRiv = makeMesh(`flask_rib_rivet_${i + 1}`, rivetGeo, matBrass);
            ribRiv.position.set(c * rRiv, rivY, s * rRiv);
            animGroup.add(ribRiv);
        }

        // Hanging parchment warning tag at 0° (+Z, staggered between ±45° ribs, clearing belly band)
        const tagCenterY = L.bodyH * 0.44;
        const rTag = L.rBelly + 0.024 * S;
        const tagGeo = makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.003 * S, 2, 2.3);
        const tagMesh = markNamedPart(makeMesh('flask_parchment_tag', tagGeo, matParchment));
        tagMesh.position.set(0, tagCenterY, rTag);
        tagMesh.rotation.z = -0.05;
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('flask_tag_decal', tagMesh, matTagDecal, [L.tagW * 0.88, L.tagH * 0.88], {
            face: '+z', surfaceOffset: 0.0045
        });

        const grommetGeo = new THREE.TorusGeometry(0.007 * S, 0.0025 * S, 6, 12);
        const grommet = makeMesh('flask_tag_grommet', grommetGeo, matBrass);
        grommet.position.set(0.002 * S, tagCenterY + L.tagH * 0.40, rTag + L.tagD * 0.45);
        animGroup.add(grommet);
        grommetGeo.dispose();

        const cordPts = [
            [0, L.bodyH + 0.022 * S, L.rNeck * 1.24],
            [0, L.bodyH * 0.84, evalOuterR(L.bodyH * 0.84) + 0.020 * S],
            [0.002 * S, tagCenterY + L.tagH * 0.56, rTag + 0.004 * S],
            [0.002 * S, tagCenterY + L.tagH * 0.40, rTag + 0.002 * S]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0032 * S, 10, 6, { profile: 'round' });
        animGroup.add(makeMesh('flask_tag_cord', cordGeo, matLeather));
        cordGeo.dispose();

        // Crimson alchemical wax seal medallion on front neck collar (+Z)
        const rSeal = 0.020 * S;
        const waxSealGeo = makeLatheProfile([
            [0, -0.004 * S],
            [rSeal * 0.94, -0.004 * S],
            [rSeal, 0.002 * S],
            [rSeal * 0.88, 0.006 * S],
            [0, 0.006 * S]
        ], 14);
        waxSealGeo.rotateX(Math.PI * 0.5);
        const waxSealMesh = markNamedPart(makeMesh('flask_wax_seal', waxSealGeo, matWax));
        waxSealMesh.position.set(0, L.bodyH + 0.022 * S, L.rNeck * 1.26 + 0.004 * S);
        animGroup.add(waxSealMesh);
        waxSealGeo.dispose();

        mountSurfaceDecal('flask_seal_decal', waxSealMesh, matSealDecal, [rSeal * 1.66, rSeal * 1.66], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });
    }

    rivetGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.50, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_hellfire_tincture', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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