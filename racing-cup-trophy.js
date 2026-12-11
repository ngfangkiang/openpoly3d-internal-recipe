// Asset: racing_cup_trophy | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Tiered mahogany & slate plinth with engraved 512px front/rear plaques, fluted pedestal stem,
// G2 curved chalice bowl with recessed velvet core, aerodynamic swept handles, optional laurel wreath, spinning star finial, & crossed checkered flags.

export const meta = {
    id: 'racing_cup_trophy',
    name: 'Grand Prix Racing Cup Trophy',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'victory_trophy', 'showcase_award'],
    sceneTags: ['trophy', 'racing', 'cup', 'grand_prix', 'award', 'gold', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        tier: { type: 'select', group: 'style', default: 'gold', options: ['gold', 'silver', 'bronze', 'carbon_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cupHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasLaurelWreath: { type: 'boolean', group: 'structure', default: true },
        hasVictoryFlags: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Grand Prix Champion',
            values: { tier: 'gold', accentColor: '', cupHeightRatio: 1.0, hasLaurelWreath: true, hasVictoryFlags: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bronze Sprint Cup',
            values: { tier: 'bronze', accentColor: '', cupHeightRatio: 0.85, hasLaurelWreath: false, hasVictoryFlags: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'World Championship Cup',
            values: { tier: 'gold', accentColor: '#FF9E2C', cupHeightRatio: 1.20, hasLaurelWreath: true, hasVictoryFlags: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Neon Midnight GP',
            values: { tier: 'carbon_gold', accentColor: '#00E5FF', cupHeightRatio: 1.05, hasLaurelWreath: true, hasVictoryFlags: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Silver Podium Flag Cup',
            values: { tier: 'silver', accentColor: '#E53935', cupHeightRatio: 0.92, hasLaurelWreath: false, hasVictoryFlags: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['checkered_victory_arch', 'turbo_nitro_canister', 'racing_helmet_trophy', 'podium_champagne_bottle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeTaperedTube, makeSubdividedSheet, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, bakeConvexEdgeHighlight, registerStyleUpdater,
        inferPropVfxRoleProfile, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const tier = pick(options.tier, ['gold', 'silver', 'bronze', 'carbon_gold'], 'gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cupHeightRatio = clamp(options.cupHeightRatio, 0.80, 1.25, 1.0);
    const hasLaurelWreath = options.hasLaurelWreath !== undefined ? Boolean(options.hasLaurelWreath) : true;
    const hasVictoryFlags = options.hasVictoryFlags !== undefined ? Boolean(options.hasVictoryFlags) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ tier, accentColor, cupHeightRatio, hasLaurelWreath, hasVictoryFlags, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'loot_pickup', sceneTags: meta.sceneTags,
        rarity: tier === 'gold' || tier === 'carbon_gold' ? 'legendary' : tier === 'silver' ? 'epic' : 'rare'
    });

    const TIERS = {
        gold:        { metal: '#E6B84C', trim: '#B88428', plinth: '#54321D', slate: '#363C44', velvet: '#A62133', accent: '#FF9E2C', hardware: '#D4DEE8', label: '1ST PLACE', sub: 'GRAND PRIX' },
        silver:      { metal: '#CBD6E2', trim: '#7C8A99', plinth: '#3E4652', slate: '#2B3038', velvet: '#274C8C', accent: '#38B6FF', hardware: '#E2EAF2', label: '2ND PLACE', sub: 'GRAND PRIX' },
        bronze:      { metal: '#C97E49', trim: '#8F5229', plinth: '#4D3322', slate: '#34383F', velvet: '#6B242E', accent: '#FF7A38', hardware: '#C4A88B', label: '3RD PLACE', sub: 'SPRINT CUP' },
        carbon_gold: { metal: '#E2B448', trim: '#323842', plinth: '#262B33', slate: '#1D2128', velvet: '#1C2A3A', accent: '#00E5FF', hardware: '#B8C4D0', label: 'APEX PRO',  sub: 'NIGHT SERIES' }
    };
    const pal = TIERS[tier] || TIERS.gold;
    const glowHex = resolveHex(accentColor, pal.accent);

    const plinthH = 0.136 * S;
    const stemH = 0.108 * S;
    const cupH = 0.215 * S * cupHeightRatio;
    const cupBotY = plinthH + stemH - 0.008 * S;
    const cupTopY = cupBotY + cupH;
    const cupInnerFloorY = cupBotY + cupH * 0.24;
    const starCenterY = hasLaurelWreath ? (cupTopY + 0.068 * S) : (cupInnerFloorY + cupH * 0.44);

    const L = strictLayout({
        S,
        footH: 0.012 * S,
        baseW: 0.232 * S,
        baseH: 0.030 * S,
        plinthW: 0.194 * S,
        plinthH: 0.078 * S,
        capW: 0.170 * S,
        capH: 0.026 * S,
        plinthTopY: plinthH,
        stemBotY: plinthH - 0.006 * S,
        stemMidY: plinthH + stemH * 0.48,
        cupBotY,
        cupH,
        cupTopY,
        cupInnerFloorY,
        rCupBase: 0.042 * S,
        rCupBelly: 0.106 * S,
        rCupRim: 0.116 * S,
        rStemWaist: 0.029 * S,
        rStarOuter: 0.048 * S,
        rStarInner: 0.022 * S,
        starCenterY,
        hasLaurelWreath,
        hasVictoryFlags,
        totalH: hasLaurelWreath ? (starCenterY + 0.052 * S) : (cupTopY + 0.014 * S)
    });

    const evalCupR = (u) => {
        const t = Math.max(0, Math.min(1, u));
        if (t < 0.45) {
            const k = t / 0.45;
            return L.rCupBase + (L.rCupBelly - L.rCupBase) * Math.sin(k * Math.PI * 0.5);
        }
        if (t < 0.78) {
            const k = (t - 0.45) / 0.33;
            return L.rCupBelly - 0.008 * S * Math.sin(k * Math.PI);
        }
        const k = (t - 0.78) / 0.22;
        return L.rCupBelly + (L.rCupRim - L.rCupBelly) * (k * k);
    };

    const matMetal = makeMat('mat_trophy_metal', 'primary_surface', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.35, hdrClearcoatRoughness: 0.14
    });
    const matTrim = makeMat('mat_trophy_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85
    });
    const matPlinth = makeMat('mat_trophy_plinth', 'wood_natural', {
        color: pal.plinth, roughness: 0.72, metalness: 0.04, microKind: tier === 'carbon_gold' ? 'carbon_weave' : 'wood'
    });
    const matSlate = makeMat('mat_trophy_slate', 'stone_mineral', {
        color: pal.slate, roughness: 0.86, metalness: 0.02, microKind: 'stone'
    });
    const matVelvet = makeMat('mat_trophy_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matHardware = makeMat('mat_trophy_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_trophy_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matFrontPlaque = makeCanvasDecal('mat_trophy_front_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2B2216';
        ctx.fillRect(0, 0, w, h);
        const grad = ctx.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0, '#F0CA65');
        grad.addColorStop(0.5, '#D4A24C');
        grad.addColorStop(1, '#B37E28');
        ctx.fillStyle = grad;
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#3B2810';
        ctx.lineWidth = 6;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        const sq = 16;
        for (let i = 0; i < Math.floor((w - 56) / sq); i++) {
            ctx.fillStyle = i % 2 === 0 ? '#1E2228' : '#FFF6E5';
            ctx.fillRect(28 + i * sq, 28, sq, 12);
            ctx.fillStyle = i % 2 === 1 ? '#1E2228' : '#FFF6E5';
            ctx.fillRect(28 + i * sq, h - 40, sq, 12);
        }
        ctx.fillStyle = '#1E160C';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.label, w * 0.5, h * 0.44, w - 72);
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText(pal.sub, w * 0.5, h * 0.70, w - 72);
    }, { width: 512, height: 256, roughness: 0.28, metalness: 0.45, transparent: false });

    const matRearPlaque = makeCanvasDecal('mat_trophy_rear_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#262B33';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F2E5C8';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GP SERIES · 001', w * 0.5, h * 0.38, w - 36);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('OFFICIAL CHAMPION', w * 0.5, h * 0.70, w - 36);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.42, transparent: false });

    const matFlagDecal = makeCanvasDecal('mat_trophy_checkered_flag', (ctx, w, h) => {
        const cols = 8;
        const rows = 6;
        const cw = w / cols;
        const rh = h / rows;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                ctx.fillStyle = (r + c) % 2 === 0 ? '#1C2026' : '#F8FAFC';
                ctx.fillRect(c * cw, r * rh, cw + 1, rh + 1);
            }
        }
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(4, 4, w - 8, h - 8);
    }, { width: 256, height: 192, roughness: 0.62, metalness: 0.04, transparent: false, doubleSide: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = TIERS[applied.tier] || TIERS.gold;
        const g = rHex(applied.accentColor, p.accent);
        if (matByName.mat_trophy_metal) matByName.mat_trophy_metal.color.set(p.metal);
        if (matByName.mat_trophy_trim) matByName.mat_trophy_trim.color.set(p.trim);
        if (matByName.mat_trophy_plinth) matByName.mat_trophy_plinth.color.set(p.plinth);
        if (matByName.mat_trophy_slate) matByName.mat_trophy_slate.color.set(p.slate);
        if (matByName.mat_trophy_velvet) matByName.mat_trophy_velvet.color.set(p.velvet);
        if (matByName.mat_trophy_hardware) matByName.mat_trophy_hardware.color.set(p.hardware);
        if (matByName.mat_trophy_glow) {
            matByName.mat_trophy_glow.color.set(g);
            setDayEmissive(matByName.mat_trophy_glow, g, 0.28);
            setNightEmissive(matByName.mat_trophy_glow, g, 1.45);
        }
    });

    // ---- 1. Plinth Base & Engraved Plaques ----
    const footGeo = makeRoundedBox(0.036 * S, L.footH, 0.036 * S, 0.005 * S, 2, 2.3);
    const footOff = L.baseW * 0.39;
    let footIdx = 1;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`trophy_plinth_foot_${footIdx++}`, footGeo, matSlate);
            foot.position.set(sx * footOff, L.footH * 0.5, sz * footOff);
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseW, 0.009 * S, 2, 2.45, 0.94));
    const baseMesh = markNamedPart(makeMesh('trophy_plinth_base', baseGeo, matSlate));
    baseMesh.position.set(0, L.footH * 0.65 + L.baseH * 0.5, 0);
    animGroup.add(baseMesh);
    baseGeo.dispose();

    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.010 * S, 2, 2.4, 0.94));
    const plinthMesh = markNamedPart(makeMesh('trophy_plinth_body', plinthGeo, matPlinth));
    const plinthCenterY = L.footH * 0.65 + L.baseH - 0.004 * S + L.plinthH * 0.5;
    plinthMesh.position.set(0, plinthCenterY, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.012 * S, 0.013 * S, L.plinthW + 0.012 * S, 0.004 * S, 2, 2.5));
    const trimBand = makeMesh('trophy_plinth_trim_band', trimBandGeo, matTrim);
    trimBand.position.set(0, L.footH * 0.65 + L.baseH + 0.008 * S, 0);
    animGroup.add(trimBand);
    trimBandGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capW, 0.007 * S, 2, 2.4, 0.92));
    const capMesh = makeMesh('trophy_plinth_cap', capGeo, matTrim);
    capMesh.position.set(0, L.plinthTopY - L.capH * 0.5, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    const rivetGeo = new THREE.CylinderGeometry(0.007 * S, 0.008 * S, 0.008 * S, 6);
    const rivetOff = L.capW * 0.39;
    let rivetIdx = 1;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const rv = makeMesh(`trophy_cap_bolt_${rivetIdx++}`, rivetGeo, matHardware);
            rv.position.set(sx * rivetOff, L.plinthTopY + 0.002 * S, sz * rivetOff);
            animGroup.add(rv);
        }
    }
    rivetGeo.dispose();

    const plaqueW = L.plinthW * 0.72;
    const plaqueH = L.plinthH * 0.58;
    const plaqueD = 0.014 * S;
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.003 * S, 2, 2.5));
    const frontPlaque = markNamedPart(makeMesh('trophy_front_plaque', plaqueGeo, matTrim));
    mountOnBounds(frontPlaque, plinthMesh, '+z', 0.006 * S, [0, 0.003 * S, 0], animGroup);
    mountSurfaceDecal('trophy_front_plaque_decal', frontPlaque, matFrontPlaque, [plaqueW * 0.90, plaqueH * 0.86], { face: '+z', surfaceOffset: 0.0045 });

    const rearW = L.plinthW * 0.54;
    const rearH = L.plinthH * 0.44;
    const rearGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearW, rearH, 0.012 * S, 0.003 * S, 2, 2.5));
    const rearPlaque = makeMesh('trophy_rear_plaque', rearGeo, matTrim);
    mountOnBounds(rearPlaque, plinthMesh, '-z', 0.005 * S, [0, 0.002 * S, 0], animGroup);
    mountSurfaceDecal('trophy_rear_plaque_decal', rearPlaque, matRearPlaque, [rearW * 0.88, rearH * 0.84], { face: '-z', surfaceOffset: 0.0045 });
    plaqueGeo.dispose();
    rearGeo.dispose();

    // ---- 2. Fluted Pedestal Stem & Accent Collar ----
    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.stemBotY],
        [0.072 * S, L.stemBotY],
        [0.070 * S, L.stemBotY + 0.014 * S],
        [0.056 * S, L.stemBotY + 0.026 * S],
        [0.036 * S, L.stemBotY + 0.044 * S],
        [L.rStemWaist, L.stemMidY],
        [0.040 * S, L.stemMidY + 0.024 * S],
        [0.034 * S, L.cupBotY - 0.014 * S],
        [0.048 * S, L.cupBotY + 0.004 * S],
        [0, L.cupBotY + 0.004 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('trophy_stem_pedestal', stemGeo, matMetal)));
    stemGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, L.stemMidY - 0.009 * S],
        [L.rStemWaist + 0.012 * S, L.stemMidY - 0.009 * S],
        [L.rStemWaist + 0.015 * S, L.stemMidY],
        [L.rStemWaist + 0.012 * S, L.stemMidY + 0.009 * S],
        [0, L.stemMidY + 0.009 * S]
    ], 18);
    animGroup.add(makeMesh('trophy_stem_glow_ring', collarGeo, matGlow));
    collarGeo.dispose();

    // ---- 3. Hero Chalice Bowl, Rolled Lip, Speed Ribs & Inner Medallion ----
    const cupPts = [[0, L.cupBotY]];
    const bowlSteps = 10;
    for (let i = 0; i <= bowlSteps; i++) {
        const u = i / bowlSteps;
        cupPts.push([evalCupR(u), L.cupBotY + u * L.cupH]);
    }
    cupPts.push([L.rCupRim + 0.007 * S, L.cupTopY + 0.006 * S]);
    cupPts.push([L.rCupRim - 0.006 * S, L.cupTopY + 0.012 * S]);
    cupPts.push([L.rCupRim - 0.014 * S, L.cupTopY + 0.002 * S]);
    cupPts.push([L.rCupBelly * 0.82, L.cupBotY + L.cupH * 0.52]);
    cupPts.push([L.rCupBase * 0.85, L.cupInnerFloorY]);
    cupPts.push([0, L.cupInnerFloorY]);

    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile(cupPts, 24));
    animGroup.add(markNamedPart(makeMesh('trophy_cup_bowl', cupGeo, matMetal)));
    cupGeo.dispose();

    const beltY = L.cupBotY + L.cupH * 0.60;
    const beltR = evalCupR(0.60);
    const beltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [beltR - 0.003 * S, beltY - 0.012 * S],
        [beltR + 0.006 * S, beltY - 0.008 * S],
        [beltR + 0.006 * S, beltY + 0.008 * S],
        [beltR - 0.003 * S, beltY + 0.012 * S]
    ], 22));
    animGroup.add(makeMesh('trophy_cup_racing_band', beltGeo, matTrim));
    beltGeo.dispose();

    const innerPadGeo = makeLatheProfile([
        [0, L.cupInnerFloorY - 0.002 * S],
        [L.rCupBase * 0.84, L.cupInnerFloorY - 0.002 * S],
        [L.rCupBase * 0.80, L.cupInnerFloorY + 0.006 * S],
        [0, L.cupInnerFloorY + 0.006 * S]
    ], 16);
    animGroup.add(makeMesh('trophy_cup_inner_velvet', innerPadGeo, matVelvet));
    innerPadGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const ribPts = [];
        for (let k = 0; k <= 5; k++) {
            const u = 0.14 + (k / 5) * 0.72;
            const r = evalCupR(u) + 0.003 * S;
            ribPts.push([c * r, L.cupBotY + u * L.cupH, s * r]);
        }
        const ribGeo = makeTaperedTube(ribPts, [0.004 * S, 0.007 * S, 0.004 * S], 10, 6, { profile: 'd_trim' });
        animGroup.add(makeMesh(`trophy_cup_rib_${i + 1}`, ribGeo, matTrim));
        ribGeo.dispose();
    }

    // ---- 4. Twin Swept Aerodynamic Racing Handles ----
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.026 * S, 0.005 * S, 2, 2.4));
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const uTop = 0.86;
        const uBot = 0.22;
        const yTop = L.cupBotY + uTop * L.cupH;
        const yBot = L.cupBotY + uBot * L.cupH;
        const rTop = evalCupR(uTop);
        const rBot = evalCupR(uBot);

        const handlePts = [
            [sgn * (rTop - 0.014 * S), yTop, 0],
            [sgn * (rTop + 0.044 * S), yTop + 0.022 * S, 0],
            [sgn * (L.rCupRim + 0.068 * S), L.cupBotY + L.cupH * 0.64, 0],
            [sgn * (L.rCupBelly + 0.056 * S), L.cupBotY + L.cupH * 0.36, 0],
            [sgn * (rBot + 0.024 * S), yBot - 0.004 * S, 0],
            [sgn * (rBot - 0.014 * S), yBot, 0]
        ];
        const handleGeo = makeTaperedTube(handlePts, [0.012 * S, 0.014 * S, 0.012 * S, 0.010 * S, 0.011 * S, 0.011 * S], 18, 8, {
            profile: 'strap', aspect: 0.58, widthHint: [0, 0, 1]
        });
        animGroup.add(markNamedPart(makeMesh(`trophy_handle_${sideTag}`, handleGeo, matMetal)));
        handleGeo.dispose();

        const lugTop = makeMesh(`trophy_handle_lug_top_${sideTag}`, lugGeo, matHardware);
        lugTop.position.set(sgn * (rTop + 0.002 * S), yTop, 0);
        animGroup.add(lugTop);

        const lugBot = makeMesh(`trophy_handle_lug_bot_${sideTag}`, lugGeo, matHardware);
        lugBot.position.set(sgn * (rBot + 0.002 * S), yBot, 0);
        animGroup.add(lugBot);
    }
    lugGeo.dispose();

    // ---- 5. Spinning Energy Core Finial (core_pivot) ----
    const spireTopY = L.starCenterY - (hasLaurelWreath ? L.rStarInner * 0.75 : 0.014 * S);
    const spireMesh = makeStrutBetween(
        'trophy_finial_spire',
        [0, L.cupInnerFloorY, 0],
        [0, spireTopY, 0],
        [0.012 * S, 0.007 * S],
        matHardware,
        { embedA: 0.006 * S, embedB: 0.006 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(spireMesh);

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.starCenterY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 14, spinAxis: 'y' }
    });

    if (hasLaurelWreath) {
        const starPts = [];
        for (let i = 0; i < 10; i++) {
            const a = (i * Math.PI) / 5 + Math.PI * 0.5;
            const r = i % 2 === 0 ? L.rStarOuter : L.rStarInner;
            starPts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.018 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }));
        corePivot.add(markNamedPart(makeMesh('trophy_victory_star', starGeo, matMetal)));
        starGeo.dispose();

        const coreGemGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.024 * S, 0.008 * S, 2, 2.5);
        corePivot.add(makeMesh('trophy_star_core_gem', coreGemGeo, matGlow));
        coreGemGeo.dispose();

        // Twin sculpted golden laurel branches flanking the front-sides of the cup
        const leafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.030 * S, 0.007 * S, 0.003 * S, 2, 2.4, 0.65));
        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const branchPts = [];
            for (let k = 0; k <= 6; k++) {
                const f = k / 6;
                const u = 0.04 + f * 0.72;
                const az = sgn * (0.18 + f * 1.02);
                const r = evalCupR(u) + 0.014 * S;
                branchPts.push([Math.sin(az) * r, L.cupBotY + u * L.cupH, Math.cos(az) * r]);
            }
            const branchGeo = makeTaperedTube(branchPts, [0.006 * S, 0.005 * S, 0.004 * S], 12, 6);
            animGroup.add(markNamedPart(makeMesh(`trophy_laurel_stem_${sideTag}`, branchGeo, matTrim)));
            branchGeo.dispose();

            for (let li = 1; li <= 4; li++) {
                const f = li / 5;
                const u = 0.04 + f * 0.72;
                const az = sgn * (0.18 + f * 1.02);
                const r = evalCupR(u) + 0.017 * S;
                const leaf = makeMesh(`trophy_laurel_leaf_${sideTag}_${li}`, leafGeo, matMetal);
                leaf.position.set(Math.sin(az) * r, L.cupBotY + u * L.cupH, Math.cos(az) * r);
                leaf.rotation.set(-0.18, az, -sgn * (0.42 + f * 0.25));
                animGroup.add(leaf);
            }
        }
        leafGeo.dispose();

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.022 * S, 0.018 * S, 0.005 * S, 2, 2.4));
        const clasp = makeMesh('trophy_laurel_clasp', claspGeo, matGlow);
        clasp.position.set(0, L.cupBotY + 0.008 * S, L.rCupBase + 0.014 * S);
        animGroup.add(clasp);
        claspGeo.dispose();
    } else {
        const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.008 * S], [0.032 * S, -0.008 * S], [0.036 * S, 0], [0.032 * S, 0.008 * S], [0, 0.008 * S]
        ], 16));
        const med = markNamedPart(makeMesh('trophy_center_medallion', medGeo, matGlow));
        med.rotation.x = Math.PI * 0.5;
        corePivot.add(med);
        medGeo.dispose();
    }

    // ---- 6. Optional Crossed Checkered Victory Flags (Rear Plinth Mounted) ----
    if (hasVictoryFlags) {
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.028 * S, 0.024 * S, 0.004 * S, 2, 2.4));
        const tipGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
        const flagW = 0.115 * S;
        const flagH = 0.082 * S;
        const flagGeo = makeSubdividedSheet(flagW, flagH, 0.004 * S, {
            segX: 8, segY: 4, curveZ: 0.014 * S, pleatAmp: 0.007 * S, pleatCount: 2, centered: true
        });

        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const pBase = [sgn * 0.044 * S, L.plinthTopY - 0.014 * S, -L.capW * 0.44];
            const pTop = [sgn * 0.175 * S, L.cupTopY + 0.082 * S, -L.rCupRim - 0.048 * S];

            const brk = makeMesh(`trophy_flag_bracket_${sideTag}`, bracketGeo, matHardware);
            brk.position.set(pBase[0], pBase[1], pBase[2]);
            animGroup.add(brk);

            makeStrutBetween(`trophy_flag_pole_${sideTag}`, pBase, pTop, 0.0055 * S, matHardware, {
                embedA: 0.010 * S, embedB: 0.006 * S, radialSeg: 8, parent: animGroup
            });

            const tip = makeMesh(`trophy_flag_finial_${sideTag}`, tipGeo, matMetal);
            tip.position.set(pTop[0], pTop[1], pTop[2]);
            animGroup.add(tip);

            const dx = pTop[0] - pBase[0];
            const dy = pTop[1] - pBase[1];
            const dz = pTop[2] - pBase[2];
            const len = Math.hypot(dx, dy, dz);
            const ux = dx / len, uy = dy / len, uz = dz / len;

            const flagAnchor = [
                pTop[0] - ux * (flagH * 0.56),
                pTop[1] - uy * (flagH * 0.56),
                pTop[2] - uz * (flagH * 0.56)
            ];
            const flagMesh = markNamedPart(makeMesh(`trophy_checkered_flag_${sideTag}`, flagGeo, matFlagDecal));
            flagMesh.position.set(
                flagAnchor[0] + sgn * (flagW * 0.48),
                flagAnchor[1],
                flagAnchor[2] - 0.004 * S
            );
            flagMesh.rotation.set(0.08, -sgn * 0.22, -sgn * 0.30);
            animGroup.add(flagMesh);
        }
        bracketGeo.dispose();
        tipGeo.dispose();
        flagGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.48, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider([baseMesh, plinthMesh, capMesh], { name: 'col_trophy_plinth', type: 'box', parentNode: animGroup, layer: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_trophy_body', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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