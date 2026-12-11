// Asset: sacred_tear_silver_chalice | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sacred silver ceremonial chalice with gilded calyx, seraphic wing handles, and levitating tear crystal.
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'sacred_tear_silver_chalice',
    name: 'Sacred Tear Silver Chalice',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_relic', 'sacred_vessel'],
    sceneTags: ['chalice', 'sacred', 'tear', 'silver', 'holy', 'paladin', 'relic', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chaliceHeight: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.56, step: 0.04 },
        hasWingHandles: { type: 'boolean', group: 'structure', default: true },
        hasHaloCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sacred Silver Grail',
            values: { rarity: 'legendary', accentColor: '', chaliceHeight: 0.44, hasWingHandles: true, hasHaloCrown: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Acolyte Goblet',
            values: { rarity: 'rare', accentColor: '', chaliceHeight: 0.34, hasWingHandles: false, hasHaloCrown: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Cathedral Chalice',
            values: { rarity: 'legendary', accentColor: '', chaliceHeight: 0.56, hasWingHandles: true, hasHaloCrown: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Luminous Grace Vigil',
            values: { rarity: 'epic', accentColor: '#00E5FF', chaliceHeight: 0.46, hasWingHandles: true, hasHaloCrown: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Solemn Sanctum Cup',
            values: { rarity: 'epic', accentColor: '#FF9E2C', chaliceHeight: 0.40, hasWingHandles: false, hasHaloCrown: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'sanctified_altar_pedestal', 'paladin_reliquary_chest', 'blessed_grace_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chaliceHeight = clamp(options.chaliceHeight, 0.34, 0.56, 0.44);
    const hasWingHandles = options.hasWingHandles !== undefined ? Boolean(options.hasWingHandles) : true;
    const hasHaloCrown = options.hasHaloCrown !== undefined ? Boolean(options.hasHaloCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, chaliceHeight, hasWingHandles, hasHaloCrown, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { silver: '#B8C4D0', gilt: '#C8A658', velvet: '#274B87', glow: '#4AC8FF', gem: '#2F6FD6' },
        epic: { silver: '#C6D1DC', gilt: '#D4A24C', velvet: '#4A2C6B', glow: '#A371F7', gem: '#8E44EC' },
        legendary: { silver: '#D8E2EC', gilt: '#E5B852', velvet: '#7A2334', glow: '#FFD266', gem: '#E89B2D' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalH = chaliceHeight * S;
    const footH = totalH * 0.22;
    const stemH = totalH * 0.31;
    const cupBaseY = footH + stemH;
    const cupH = totalH - cupBaseY;
    const rFoot = 0.118 * S;
    const rStem = 0.030 * S;
    const rKnop = 0.056 * S;
    const rCupBelly = 0.122 * S;
    const rCupRim = 0.132 * S;
    const rTear = 0.036 * S;
    const rHalo = rCupRim * 0.78;
    const rBoss = 0.030 * S;

    const L = strictLayout({
        S,
        totalH,
        footH,
        stemH,
        knopY: footH + stemH * 0.50,
        cupBaseY,
        cupH,
        cupTopY: totalH,
        cupInnerBotY: cupBaseY + cupH * 0.22,
        nectarY: totalH - cupH * 0.22,
        rFoot,
        rStem,
        rKnop,
        rCupBelly,
        rCupRim,
        rTear,
        rHalo,
        rBoss,
        tearCenterY: totalH + 0.098 * S,
        hasWingHandles,
        hasHaloCrown
    });

    const matSilver = makeMat('mat_chalice_silver', 'metal_hardware', {
        color: pal.silver,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.92,
        microTexture: true,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matGilt = makeMat('mat_chalice_gilt', 'secondary_trim', {
        color: pal.gilt,
        roughness: 0.28,
        metalness: 0.54,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal'
    });
    const matHaloGilt = makeMat('mat_halo_gilt', 'secondary_trim', {
        color: pal.gilt,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matVelvet = makeMat('mat_chalice_velvet', 'cloth_accent', {
        color: pal.velvet,
        roughness: 0.86,
        metalness: 0.02,
        microTexture: true,
        microKind: 'cloth_fold'
    });
    const matNectar = makeMat('mat_sacred_nectar', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.40 : 0.36,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.40,
        nightUseAccent: true
    });
    const matTear = makeMat('mat_tear_crystal', 'emissive_core', {
        color: glowHex,
        roughness: 0.09,
        metalness: 0.14,
        aoAxis: 'uniform',
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.44,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.44,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matGem = makeMat('mat_chalice_gem', 'glass_clear', {
        color: pal.gem,
        roughness: 0.10,
        metalness: 0.18,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 0.85 : 0.14,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_chalice_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.velvet,
            primaryColor: pal.gilt,
            accentColor: glowHex,
            transparentBg: false
        });
        ctx.save();
        ctx.translate(w * 0.5, h * 0.52);
        ctx.beginPath();
        ctx.moveTo(0, -h * 0.26);
        ctx.bezierCurveTo(w * 0.16, -h * 0.02, w * 0.17, h * 0.18, 0, h * 0.24);
        ctx.bezierCurveTo(-w * 0.17, h * 0.18, -w * 0.16, -h * 0.02, 0, -h * 0.26);
        ctx.closePath();
        ctx.fillStyle = glowHex;
        ctx.fill();
        ctx.lineWidth = Math.max(4, w * 0.028);
        ctx.strokeStyle = '#FFF6E5';
        ctx.stroke();
        ctx.restore();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.36,
        metalness: 0.24,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chalice_silver) matByName.mat_chalice_silver.color.set(p.silver);
        if (matByName.mat_chalice_gilt) matByName.mat_chalice_gilt.color.set(p.gilt);
        if (matByName.mat_halo_gilt) matByName.mat_halo_gilt.color.set(p.gilt);
        if (matByName.mat_chalice_velvet) matByName.mat_chalice_velvet.color.set(p.velvet);
        if (matByName.mat_sacred_nectar) {
            matByName.mat_sacred_nectar.color.set(g);
            setDayEmissive(matByName.mat_sacred_nectar, g, 0.36);
            setNightEmissive(matByName.mat_sacred_nectar, g, 1.40);
        }
        if (matByName.mat_tear_crystal) {
            matByName.mat_tear_crystal.color.set(g);
            setDayEmissive(matByName.mat_tear_crystal, g, 0.44);
            setNightEmissive(matByName.mat_tear_crystal, g, 1.55);
        }
        if (matByName.mat_chalice_gem) {
            matByName.mat_chalice_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_chalice_gem, g, 0.14);
            setNightEmissive(matByName.mat_chalice_gem, g, 0.85);
        }
        if (matByName.mat_chalice_crest_decal) {
            setDayEmissive(matByName.mat_chalice_crest_decal, g, 0.12);
            setNightEmissive(matByName.mat_chalice_crest_decal, g, 0.55);
        }
    });

    const segMain = lodSeg(20, 12);
    const segDetail = lodSeg(12, 8);

    // 1. Stepped Ceremonial Foot & Velvet Cushion Plinth
    const footProfile = [
        [0, 0],
        [L.rFoot * 0.96, 0],
        [L.rFoot, 0.012 * S],
        [L.rFoot * 0.92, 0.024 * S],
        [L.rFoot * 0.82, L.footH * 0.36],
        [L.rFoot * 0.62, L.footH * 0.62],
        [L.rStem * 1.48, L.footH * 0.88],
        [L.rStem * 1.18, L.footH],
        [0, L.footH]
    ];
    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile(footProfile, segMain));
    animGroup.add(markNamedPart(makeMesh('chalice_base_plinth', footGeo, matSilver)));
    footGeo.dispose();

    const velvetBandGeo = makeLatheProfile([
        [L.rFoot * 0.72, L.footH * 0.28],
        [L.rFoot * 0.89, L.footH * 0.34],
        [L.rFoot * 0.84, L.footH * 0.50],
        [L.rFoot * 0.68, L.footH * 0.54]
    ], segMain);
    animGroup.add(markNamedPart(makeMesh('chalice_base_velvet_band', velvetBandGeo, matVelvet)));
    velvetBandGeo.dispose();

    const baseRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rFoot * 0.94, 0.004 * S],
        [L.rFoot * 1.045, 0.008 * S],
        [L.rFoot * 1.045, 0.020 * S],
        [L.rFoot * 0.94, 0.024 * S]
    ], segMain));
    animGroup.add(makeMesh('chalice_base_gilt_rim', baseRimGeo, matGilt));
    baseRimGeo.dispose();

    const footClawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.036 * S, 0.032 * S, 0.006 * S, 2, 2.35, 0.78));
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const claw = makeMesh(`chalice_foot_buttress_${i + 1}`, footClawGeo, matGilt);
        claw.position.set(Math.sin(ang) * (L.rFoot * 0.88), 0.020 * S, Math.cos(ang) * (L.rFoot * 0.88));
        claw.rotation.y = ang;
        animGroup.add(claw);
    }
    footClawGeo.dispose();

    // 2. Baluster Stem, Faceted Knop & Cabochon Studs
    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.footH - 0.010 * S],
        [L.rStem * 1.24, L.footH - 0.010 * S],
        [L.rStem * 0.86, L.footH + L.stemH * 0.24],
        [L.rStem * 1.28, L.knopY - 0.026 * S],
        [L.rStem * 1.28, L.knopY + 0.026 * S],
        [L.rStem * 0.82, L.footH + L.stemH * 0.78],
        [L.rStem * 1.56, L.cupBaseY + 0.014 * S],
        [0, L.cupBaseY + 0.014 * S]
    ], segMain));
    animGroup.add(markNamedPart(makeMesh('chalice_stem_column', stemGeo, matSilver)));
    stemGeo.dispose();

    const knopGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.knopY - 0.034 * S],
        [L.rKnop * 0.72, L.knopY - 0.026 * S],
        [L.rKnop, L.knopY],
        [L.rKnop * 0.72, L.knopY + 0.026 * S],
        [0, L.knopY + 0.034 * S]
    ], 10)));
    animGroup.add(markNamedPart(makeMesh('chalice_knop_orb', knopGeo, matSilver)));
    knopGeo.dispose();

    const knopCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rKnop * 0.90, L.knopY - 0.011 * S],
        [L.rKnop * 1.09, L.knopY - 0.007 * S],
        [L.rKnop * 1.09, L.knopY + 0.007 * S],
        [L.rKnop * 0.90, L.knopY + 0.011 * S]
    ], segDetail));
    animGroup.add(makeMesh('chalice_knop_gilt_band', knopCollarGeo, matGilt));
    knopCollarGeo.dispose();

    const knopGemGeo = makeFaceted(new THREE.SphereGeometry(0.013 * S, 8, 6));
    const knopBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.006 * S], [0.017 * S, -0.004 * S], [0.015 * S, 0.005 * S], [0, 0.005 * S]
    ], 8));
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const bezel = makeMesh(`chalice_knop_bezel_${i + 1}`, knopBezelGeo, matGilt);
        bezel.position.set(Math.sin(ang) * (L.rKnop * 1.02), L.knopY, Math.cos(ang) * (L.rKnop * 1.02));
        bezel.rotation.set(Math.PI * 0.5, 0, -ang);
        animGroup.add(bezel);

        const gem = makeMesh(`chalice_knop_gem_${i + 1}`, knopGemGeo, matGem);
        gem.position.set(Math.sin(ang) * (L.rKnop * 1.09), L.knopY, Math.cos(ang) * (L.rKnop * 1.09));
        animGroup.add(gem);
    }
    knopGemGeo.dispose();
    knopBezelGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const sA = Math.sin(ang), cA = Math.cos(ang);
        const flutePts = [
            [sA * (L.rStem * 1.18), L.footH + 0.006 * S, cA * (L.rStem * 1.18)],
            [sA * (L.rStem * 0.96), L.footH + L.stemH * 0.26, cA * (L.rStem * 0.96)],
            [sA * (L.rKnop * 1.02), L.knopY, cA * (L.rKnop * 1.02)],
            [sA * (L.rStem * 0.94), L.footH + L.stemH * 0.76, cA * (L.rStem * 0.94)],
            [sA * (L.rStem * 1.48), L.cupBaseY + 0.008 * S, cA * (L.rStem * 1.48)]
        ];
        const fluteGeo = makeTaperedTube(flutePts, [0.007 * S, 0.006 * S, 0.008 * S, 0.006 * S, 0.007 * S], 10, 6, { profile: 'd_trim' });
        animGroup.add(makeMesh(`chalice_stem_rib_${i + 1}`, fluteGeo, matGilt));
        fluteGeo.dispose();
    }

    // 3. Sculpted Ceremonial Cup, Calyx Petals, Gilt Rim & Sacred Nectar
    const cupOuterPts = [
        [L.rStem * 1.38, L.cupBaseY],
        [L.rCupBelly * 0.76, L.cupBaseY + L.cupH * 0.14],
        [L.rCupBelly * 0.98, L.cupBaseY + L.cupH * 0.36],
        [L.rCupBelly * 0.94, L.cupBaseY + L.cupH * 0.64],
        [L.rCupRim * 0.92, L.cupBaseY + L.cupH * 0.86],
        [L.rCupRim, L.cupTopY]
    ];
    const evalCupOuterR = (y) => {
        if (y <= cupOuterPts[0][1]) return cupOuterPts[0][0];
        const last = cupOuterPts[cupOuterPts.length - 1];
        if (y >= last[1]) return last[0];
        for (let i = 0; i < cupOuterPts.length - 1; i++) {
            const [r0, y0] = cupOuterPts[i];
            const [r1, y1] = cupOuterPts[i + 1];
            if (y >= y0 && y <= y1) {
                const t = (y - y0) / Math.max(1e-5, y1 - y0);
                return r0 + (r1 - r0) * t;
            }
        }
        return last[0];
    };

    const cupProfile = [
        [0, L.cupBaseY],
        ...cupOuterPts,
        [L.rCupRim * 0.88, L.cupTopY],
        [L.rCupRim * 0.82, L.cupBaseY + L.cupH * 0.82],
        [L.rCupBelly * 0.84, L.cupBaseY + L.cupH * 0.42],
        [L.rCupBelly * 0.54, L.cupInnerBotY + 0.012 * S],
        [0, L.cupInnerBotY]
    ];
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile(cupProfile, segMain));
    const cupMesh = markNamedPart(makeMesh('chalice_cup_body', cupGeo, matSilver));
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const neckGiltCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rStem * 1.12, L.cupBaseY - 0.014 * S],
        [L.rStem * 1.72, L.cupBaseY - 0.008 * S],
        [L.rStem * 1.72, L.cupBaseY + 0.008 * S],
        [L.rStem * 1.18, L.cupBaseY + 0.012 * S]
    ], segMain));
    animGroup.add(makeMesh('chalice_cup_base_collar', neckGiltCollarGeo, matGilt));
    neckGiltCollarGeo.dispose();

    const rimGiltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCupRim * 0.87, L.cupTopY - 0.014 * S],
        [L.rCupRim * 1.045, L.cupTopY - 0.010 * S],
        [L.rCupRim * 1.045, L.cupTopY + 0.008 * S],
        [L.rCupRim * 0.87, L.cupTopY + 0.008 * S]
    ], segMain));
    animGroup.add(markNamedPart(makeMesh('chalice_cup_gilt_rim', rimGiltGeo, matGilt)));
    rimGiltGeo.dispose();

    const rimPearlGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const pearl = makeMesh(`chalice_rim_pearl_${i + 1}`, rimPearlGeo, matSilver);
        pearl.position.set(Math.sin(ang) * (L.rCupRim * 1.03), L.cupTopY - 0.001 * S, Math.cos(ang) * (L.rCupRim * 1.03));
        animGroup.add(pearl);
    }
    rimPearlGeo.dispose();

    // Opaque glossy/emissive sacred nectar pool inside cup (glTF 2.0 zero-flicker parity)
    const rNectar = evalCupOuterR(L.nectarY) * 0.82;
    const nectarGeo = makeLatheProfile([
        [0, L.cupInnerBotY + 0.008 * S],
        [L.rCupBelly * 0.56, L.cupInnerBotY + 0.014 * S],
        [rNectar, L.nectarY],
        [rNectar * 0.65, L.nectarY + 0.006 * S],
        [0, L.nectarY + 0.009 * S]
    ], segMain);
    animGroup.add(markNamedPart(makeMesh('chalice_sacred_nectar', nectarGeo, matNectar, false)));
    nectarGeo.dispose();

    const rippleGeo = makeLatheProfile([
        [rNectar * 0.44, L.nectarY + 0.007 * S],
        [rNectar * 0.52, L.nectarY + 0.011 * S],
        [rNectar * 0.58, L.nectarY + 0.007 * S]
    ], segDetail);
    animGroup.add(makeMesh('chalice_nectar_ripple', rippleGeo, matTear, false));
    rippleGeo.dispose();

    // 6 Gilded Calyx Petals cradling the lower cup exterior (strictly outside evalCupOuterR)
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const sA = Math.sin(ang), cA = Math.cos(ang);
        const petalPts = [];
        const petalRadii = [];
        for (let k = 0; k <= 5; k++) {
            const u = k / 5;
            const y = L.cupBaseY + L.cupH * (0.04 + u * 0.44);
            const r = evalCupOuterR(y) + (0.0055 + Math.sin(u * Math.PI) * 0.003) * S;
            petalPts.push([sA * r, y, cA * r]);
            petalRadii.push((0.011 - Math.abs(u - 0.45) * 0.009) * S);
        }
        const petalGeo = makeTaperedTube(petalPts, petalRadii, 10, 6, { profile: 'strap', aspect: 0.45 });
        animGroup.add(makeMesh(`chalice_calyx_petal_${i + 1}`, petalGeo, matGilt));
        petalGeo.dispose();
    }

    // Front (+Z) & Back (-Z) Ceremonial Crest Medallions with Circular Canvas Decals
    const bossY = L.cupBaseY + L.cupH * 0.58;
    const bossR = evalCupOuterR(bossY);
    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S],
        [L.rBoss, -0.006 * S],
        [L.rBoss * 0.94, 0.007 * S],
        [0, 0.007 * S]
    ], segDetail));
    for (const [tag, zSign, face] of [['front', 1, '+z'], ['back', -1, '-z']]) {
        const boss = makeMesh(`chalice_crest_boss_${tag}`, bossGeo, matGilt);
        boss.position.set(0, bossY, zSign * (bossR + 0.003 * S));
        boss.rotation.x = zSign * Math.PI * 0.5;
        animGroup.add(boss);

        mountSurfaceDecal(`chalice_crest_decal_${tag}`, boss, crestDecalMat, [L.rBoss * 1.66, L.rBoss * 1.66], {
            face,
            shape: 'circle',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });
    }
    bossGeo.dispose();

    // 4. Optional Structure: Twin Seraphic Wing Handles (+X / -X)
    if (hasWingHandles) {
        const yBot = L.cupBaseY + L.cupH * 0.18;
        const yMid = L.cupBaseY + L.cupH * 0.52;
        const yTop = L.cupBaseY + L.cupH * 0.84;
        const rBot = evalCupOuterR(yBot);
        const rMid = evalCupOuterR(yMid);
        const rTop = evalCupOuterR(yTop);

        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const handlePts = [
                [sgn * (rBot - 0.012 * S), yBot, 0],
                [sgn * (rBot + 0.044 * S), yBot + L.cupH * 0.04, 0],
                [sgn * (rMid + 0.068 * S), yMid + L.cupH * 0.02, 0],
                [sgn * (rTop + 0.056 * S), yTop + L.cupH * 0.12, 0],
                [sgn * (rTop - 0.012 * S), yTop, 0]
            ];
            const handleGeo = makeTaperedTube(handlePts, [0.009 * S, 0.011 * S, 0.013 * S, 0.010 * S, 0.008 * S], 14, 8, { profile: 'd_trim' });
            animGroup.add(markNamedPart(makeMesh(`chalice_wing_handle_${sideTag}`, handleGeo, matSilver)));
            handleGeo.dispose();

            for (let f = 0; f < 2; f++) {
                const featherPts = [
                    [sgn * (rMid + 0.056 * S), yMid + (0.010 + f * 0.024) * S, 0],
                    [sgn * (rMid + (0.098 - f * 0.014) * S), yMid + (0.048 + f * 0.028) * S, -0.006 * S],
                    [sgn * (rTop + (0.108 - f * 0.020) * S), yTop + (0.058 + f * 0.020) * S, -0.012 * S]
                ];
                const featherGeo = makeTaperedTube(featherPts, [0.009 * S, 0.010 * S, 0.003 * S], 10, 6, { profile: 'strap', aspect: 0.42 });
                animGroup.add(makeMesh(`chalice_wing_plume_${sideTag}_${f + 1}`, featherGeo, matGilt));
                featherGeo.dispose();
            }
        }
    }

    // 5. Optional Structure: Floating Sacred Tear Crystal (core_pivot) & Orbiting Halo Crown (ring_1_pivot)
    if (hasHaloCrown) {
        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.tearCenterY, 0], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.9 }
        });

        const tearGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -L.rTear * 1.12],
            [L.rTear * 0.72, -L.rTear * 0.88],
            [L.rTear, -L.rTear * 0.24],
            [L.rTear * 0.70, L.rTear * 0.48],
            [L.rTear * 0.26, L.rTear * 1.18],
            [0, L.rTear * 1.58]
        ], 10)));
        const tearMesh = markNamedPart(makeMesh('chalice_sacred_tear_core', tearGeo, matTear, false));
        tearMesh.userData.allowFloat = true;
        corePivot.add(tearMesh);
        tearGeo.dispose();

        const claspGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rTear * 0.94, -L.rTear * 0.36],
            [L.rTear * 1.14, -L.rTear * 0.26],
            [L.rTear * 1.14, -L.rTear * 0.14],
            [L.rTear * 0.94, -L.rTear * 0.08]
        ], 10));
        const claspMesh = makeMesh('chalice_tear_gilt_clasp', claspGeo, matGilt, false);
        claspMesh.userData.allowFloat = true;
        corePivot.add(claspMesh);
        claspGeo.dispose();

        const moteGeo = makeFaceted(new THREE.SphereGeometry(0.0085 * S, 6, 5));
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2;
            const mote = makeMesh(`chalice_tear_mote_${i + 1}`, moteGeo, matTear, false);
            mote.position.set(Math.cos(ang) * (L.rTear * 1.65), (i - 1) * 0.018 * S, Math.sin(ang) * (L.rTear * 1.65));
            mote.userData.allowFloat = true;
            corePivot.add(mote);
        }
        moteGeo.dispose();

        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.tearCenterY, 0], {
            role: 'halo_ring',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -18, spinAxis: 'y' }
        });
        const ringTilt = makeOffsetGroup(ringPivot, 'halo_tilt_offset', { rot: [0.26, 0, -0.14] });

        const haloPts = [];
        const haloSegs = 24;
        for (let i = 0; i < haloSegs; i++) {
            const a = (i / haloSegs) * Math.PI * 2;
            haloPts.push([Math.cos(a) * L.rHalo, 0, Math.sin(a) * L.rHalo]);
        }
        const haloGeo = makeTaperedTube(haloPts, 0.0065 * S, haloSegs, 6, { closed: true, profile: 'd_trim' });
        const haloMesh = markNamedPart(makeMesh('chalice_halo_ring', haloGeo, matHaloGilt, false));
        haloMesh.userData.allowFloat = true;
        ringTilt.add(haloMesh);
        haloGeo.dispose();

        const spikeGeo = makeFaceted(makeLatheProfile([
            [0, -0.004 * S], [0.007 * S, 0], [0, 0.022 * S]
        ], 6));
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const spike = makeMesh(`chalice_halo_spike_${i + 1}`, spikeGeo, matHaloGilt, false);
            spike.position.set(Math.cos(a) * (L.rHalo + 0.004 * S), 0, Math.sin(a) * (L.rHalo + 0.004 * S));
            spike.rotation.set(0, -a, -Math.PI * 0.5);
            spike.userData.allowFloat = true;
            ringTilt.add(spike);
        }
        spikeGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_chalice_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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