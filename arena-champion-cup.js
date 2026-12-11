// Asset: arena_champion_cup | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Vinyl Chibi Studio Quality
// Primary: Stepped Wood Plinth + Fluted Stem + Tulip Chalice | Secondary: Swept Handles & Laurel | Tertiary: Crown, Crest & Core Gem

export const meta = {
    id: 'arena_champion_cup',
    name: 'Arena Champion Cup',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'trophy_award'],
    sceneTags: ['trophy', 'cup', 'champion', 'arena', 'loot', 'pickup', 'award', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        tier: { type: 'select', group: 'style', default: 'gold', options: ['bronze', 'silver', 'gold', 'mythic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chaliceHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasLaurelAndCrest: { type: 'boolean', group: 'structure', default: true },
        hasCrownLid: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Grand Champion Cup',
            values: { tier: 'gold', accentColor: '', chaliceHeight: 1.0, hasLaurelAndCrest: true, hasCrownLid: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bronze Qualifier Cup',
            values: { tier: 'bronze', accentColor: '', chaliceHeight: 0.85, hasLaurelAndCrest: false, hasCrownLid: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Mythic World Trophy',
            values: { tier: 'mythic', accentColor: '', chaliceHeight: 1.20, hasLaurelAndCrest: true, hasCrownLid: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Arena Spotlight Trophy',
            values: { tier: 'gold', accentColor: '#00E5FF', chaliceHeight: 1.05, hasLaurelAndCrest: true, hasCrownLid: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Sleek Silver Chalice',
            values: { tier: 'silver', accentColor: '#2F6FD6', chaliceHeight: 1.10, hasLaurelAndCrest: false, hasCrownLid: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'arena_victory_podium', 'champion_laurel_crown', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, sat, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const tier = pick(options.tier, ['bronze', 'silver', 'gold', 'mythic'], 'gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chaliceHeight = clamp(options.chaliceHeight, 0.85, 1.2, 1.0);
    const hasLaurelAndCrest = options.hasLaurelAndCrest !== undefined ? Boolean(options.hasLaurelAndCrest) : true;
    const hasCrownLid = options.hasCrownLid !== undefined ? Boolean(options.hasCrownLid) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ tier, accentColor, chaliceHeight, hasLaurelAndCrest, hasCrownLid, nightMode, scale: S });

    const TIER_TO_RARITY = { bronze: 'uncommon', silver: 'rare', gold: 'epic', mythic: 'legendary' };
    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: TIER_TO_RARITY[tier] || 'epic'
    });

    const PALETTES = {
        bronze: { primary: '#C6824B', trim: '#7A4E2D', wood: '#593A25', velvet: '#7A2E3A', gem: '#FF9E2C' },
        silver: { primary: '#C4D0DC', trim: '#748292', wood: '#433329', velvet: '#274E8E', gem: '#00E5FF' },
        gold: { primary: '#E6B84C', trim: '#B87C2E', wood: '#4A2F1F', velvet: '#9E2638', gem: '#FF9E2C' },
        mythic: { primary: '#F0C866', trim: '#9B72CF', wood: '#352538', velvet: '#6A2C7E', gem: '#FF3B6B' }
    };
    const pal = PALETTES[tier] || PALETTES.gold;
    const gemHex = resolveHex(accentColor, pal.gem);

    const tier1H = 0.040 * S;
    const tier2H = 0.074 * S;
    const tier3H = 0.024 * S;
    const plinthTopY = tier1H + tier2H + tier3H;
    const stemTopY = plinthTopY + 0.102 * S;
    const cupH = 0.212 * S * chaliceHeight;
    const cupBotY = stemTopY - 0.010 * S;
    const cupTopY = cupBotY + cupH;

    const L = strictLayout({
        S,
        chaliceHeight,
        tier1W: 0.242 * S,
        tier1H,
        tier2W: 0.204 * S,
        tier2H,
        tier3W: 0.174 * S,
        tier3H,
        plinthTopY,
        stemBotY: plinthTopY - 0.008 * S,
        stemTopY,
        knopY: plinthTopY + 0.050 * S,
        rKnop: 0.045 * S,
        cupH,
        cupBotY,
        cupTopY,
        rCupBot: 0.054 * S,
        rCupBelly: 0.118 * S,
        rCupRim: 0.144 * S,
        coreY: cupTopY + 0.054 * S,
        rGem: 0.040 * S
    });

    const matPrimary = makeMat('mat_cup_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoMode: 'warm'
    });
    const matTrim = makeMat('mat_cup_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, aoMode: 'warm'
    });
    const matWood = makeMat('mat_cup_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.04, microKind: 'wood', aoMode: 'warm'
    });
    const matVelvet = makeMat('mat_cup_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matGem = makeMat('mat_cup_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.24,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.35,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_cup_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = Math.max(4, Math.round(h * 0.055));
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#3A2312';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `900 ${Math.round(h * 0.34)}px sans-serif`;
        ctx.fillText('CHAMPION', w * 0.5, h * 0.40, w * 0.82);
        ctx.font = `700 ${Math.round(h * 0.20)}px sans-serif`;
        ctx.fillText('ARENA CUP I', w * 0.5, h * 0.72, w * 0.76);
    }, { width: 512, height: 192, roughness: 0.30, metalness: 0.45, transparent: true, alphaTest: 0.35 });

    const matCrestDecal = makeCanvasDecal('mat_cup_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.fillStyle = pal.velvet;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFF0B8';
        ctx.lineWidth = Math.max(6, Math.round(w * 0.04));
        ctx.stroke();
        ctx.fillStyle = '#FFF6D6';
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const r = i % 2 === 0 ? rad * 0.62 : rad * 0.27;
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.38, transparent: true, alphaTest: 0.35, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.tier] || PALETTES.gold;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_cup_primary) matByName.mat_cup_primary.color.set(p.primary);
        if (matByName.mat_cup_trim) matByName.mat_cup_trim.color.set(p.trim);
        if (matByName.mat_cup_wood) matByName.mat_cup_wood.color.set(p.wood);
        if (matByName.mat_cup_velvet) matByName.mat_cup_velvet.color.set(p.velvet);
        if (matByName.mat_cup_gem) {
            matByName.mat_cup_gem.color.set(g);
            setDayEmissive(matByName.mat_cup_gem, g, 0.35);
            setNightEmissive(matByName.mat_cup_gem, g, 1.45);
        }
    });

    // ---- Primary: Stepped Wood & Velvet Plinth ----
    const tier1Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.tier1W, L.tier1H, L.tier1W, 0.009 * S, 2, 2.4));
    const tier1Mesh = makeMesh('plinth_base_tier', tier1Geo, matWood);
    tier1Mesh.position.set(0, L.tier1H * 0.5, 0);
    animGroup.add(markNamedPart(tier1Mesh));
    tier1Geo.dispose();

    const velvetBandGeo = makeRoundedBox(L.tier2W + 0.014 * S, 0.012 * S, L.tier2W + 0.014 * S, 0.004 * S, 1, 2.4);
    const velvetBand = makeMesh('plinth_velvet_collar', velvetBandGeo, matVelvet);
    velvetBand.position.set(0, L.tier1H + 0.004 * S, 0);
    animGroup.add(velvetBand);
    velvetBandGeo.dispose();

    const tier2Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.tier2W, L.tier2H, L.tier2W, 0.009 * S, 2, 2.4, 0.94));
    const tier2Mesh = makeMesh('plinth_mid_tier', tier2Geo, matWood);
    tier2Mesh.position.set(0, L.tier1H + L.tier2H * 0.5, 0);
    animGroup.add(markNamedPart(tier2Mesh));
    tier2Geo.dispose();

    const tier3Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.tier3W, L.tier3H, L.tier3W, 0.007 * S, 2, 2.4));
    const tier3Mesh = makeMesh('plinth_cap_tier', tier3Geo, matTrim);
    tier3Mesh.position.set(0, L.tier1H + L.tier2H + L.tier3H * 0.5, 0);
    animGroup.add(tier3Mesh);
    tier3Geo.dispose();

    const tier2MidHalfW = L.tier2W * 0.5 * 0.97;
    const plateW = 0.122 * S, plateH = 0.044 * S, plateD = 0.014 * S;
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, plateD, 0.003 * S, 1, 2.4));
    const frontPlate = makeMesh('plinth_front_nameplate', plateGeo, matPrimary);
    frontPlate.position.set(0, L.tier1H + L.tier2H * 0.52, tier2MidHalfW + 0.002 * S);
    animGroup.add(markNamedPart(frontPlate));
    mountSurfaceDecal('plinth_nameplate_decal', frontPlate, matPlaqueDecal, [plateW * 0.88, plateH * 0.78], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045
    });

    const rivetGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);
    for (const [ri, rx, ry] of [
        [1, -plateW * 0.42, plateH * 0.34], [2, plateW * 0.42, plateH * 0.34],
        [3, -plateW * 0.42, -plateH * 0.34], [4, plateW * 0.42, -plateH * 0.34]
    ]) {
        const riv = makeMesh(`plinth_plate_rivet_${ri}`, rivetGeo, matTrim);
        riv.position.set(rx, frontPlate.position.y + ry, frontPlate.position.z + plateD * 0.5 - 0.001 * S);
        animGroup.add(riv);
    }

    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.034 * S, 0.012 * S, 0.003 * S, 1, 2.4));
    const backPlate = makeMesh('plinth_back_hallmark', backPlateGeo, matTrim);
    backPlate.position.set(0, L.tier1H + L.tier2H * 0.52, -(tier2MidHalfW + 0.001 * S));
    animGroup.add(backPlate);
    for (const [bi, bx] of [[1, -0.038 * S], [2, 0.038 * S]]) {
        const briv = makeMesh(`plinth_back_rivet_${bi}`, rivetGeo, matPrimary);
        briv.position.set(bx, backPlate.position.y, backPlate.position.z - 0.005 * S);
        animGroup.add(briv);
    }
    backPlateGeo.dispose();
    plateGeo.dispose();
    rivetGeo.dispose();

    const sideBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.014 * S, 0.110 * S, 0.003 * S, 1, 2.3));
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const bar = makeMesh(`plinth_side_trim_${tag}`, sideBarGeo, matTrim);
        bar.position.set(sgn * (tier2MidHalfW + 0.001 * S), L.tier1H + L.tier2H * 0.52, 0);
        animGroup.add(bar);
    }
    sideBarGeo.dispose();

    // ---- Primary: Fluted Pedestal Stem & Knop ----
    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.stemBotY],
        [0.068 * S, L.stemBotY],
        [0.064 * S, L.plinthTopY + 0.012 * S],
        [0.034 * S, L.plinthTopY + 0.028 * S],
        [L.rKnop, L.knopY],
        [0.030 * S, L.plinthTopY + 0.074 * S],
        [0.056 * S, L.stemTopY - 0.006 * S],
        [0.058 * S, L.stemTopY],
        [0, L.stemTopY]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('trophy_pedestal_stem', stemGeo, matPrimary)));
    stemGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        const stud = makeMesh(`stem_knop_stud_${i + 1}`, studGeo, matTrim);
        stud.position.set(Math.cos(a) * (L.rKnop + 0.002 * S), L.knopY, Math.sin(a) * (L.rKnop + 0.002 * S));
        animGroup.add(stud);
    }
    studGeo.dispose();

    // ---- Primary: Sculpted Tulip Chalice Bowl (Watertight Outer + Recessed Cavity) ----
    const CUP_CURVE = [
        [0.00, L.rCupBot],
        [0.18, L.rCupBelly * 0.78],
        [0.42, L.rCupBelly * 0.96],
        [0.68, L.rCupBelly * 1.03],
        [0.88, L.rCupRim * 0.96],
        [1.00, L.rCupRim]
    ];
    const evalCupOuterR = (y) => {
        const u = sat((y - L.cupBotY) / L.cupH);
        for (let i = 0; i < CUP_CURVE.length - 1; i++) {
            const [u0, r0] = CUP_CURVE[i];
            const [u1, r1] = CUP_CURVE[i + 1];
            if (u <= u1 || i === CUP_CURVE.length - 2) {
                const t = sat((u - u0) / Math.max(1e-5, u1 - u0));
                return r0 + (r1 - r0) * t;
            }
        }
        return L.rCupRim;
    };

    const cupPts = [[0, L.cupBotY]];
    for (const [u, r] of CUP_CURVE) cupPts.push([r, L.cupBotY + L.cupH * u]);
    cupPts.push(
        [L.rCupRim * 1.04, L.cupTopY + 0.006 * S],
        [L.rCupRim * 0.94, L.cupTopY + 0.011 * S],
        [L.rCupRim * 0.84, L.cupTopY],
        [L.rCupBelly * 0.80, L.cupBotY + L.cupH * 0.62],
        [L.rCupBot * 1.05, L.cupBotY + L.cupH * 0.24],
        [0, L.cupBotY + L.cupH * 0.20]
    );
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile(cupPts, 24));
    animGroup.add(markNamedPart(makeMesh('trophy_chalice_bowl', cupGeo, matPrimary)));
    cupGeo.dispose();

    const yBand0 = L.cupBotY + L.cupH * 0.30;
    const yBand1 = L.cupBotY + L.cupH * 0.40;
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [evalCupOuterR(yBand0) - 0.004 * S, yBand0],
        [evalCupOuterR(yBand0) + 0.006 * S, yBand0 + 0.004 * S],
        [evalCupOuterR(yBand1) + 0.006 * S, yBand1 - 0.004 * S],
        [evalCupOuterR(yBand1) - 0.004 * S, yBand1]
    ], 22));
    animGroup.add(makeMesh('chalice_mid_band', bandGeo, matTrim));
    bandGeo.dispose();

    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCupRim * 0.95, L.cupTopY - 0.010 * S],
        [L.rCupRim * 1.07, L.cupTopY - 0.003 * S],
        [L.rCupRim * 1.07, L.cupTopY + 0.007 * S],
        [L.rCupRim * 0.95, L.cupTopY + 0.009 * S]
    ], 22));
    animGroup.add(makeMesh('chalice_rim_molding', rimGeo, matTrim));
    rimGeo.dispose();

    const innerSockGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.cupBotY + L.cupH * 0.18],
        [0.056 * S, L.cupBotY + L.cupH * 0.18],
        [0.048 * S, L.cupBotY + L.cupH * 0.32],
        [0, L.cupBotY + L.cupH * 0.32]
    ], 14));
    animGroup.add(makeMesh('chalice_inner_pedestal', innerSockGeo, matVelvet));
    innerSockGeo.dispose();

    // ---- Secondary: Twin Swept Champion Ear Handles ----
    const yHandTop = L.cupBotY + L.cupH * 0.88;
    const yHandBot = L.cupBotY + L.cupH * 0.24;
    const rHandTop = evalCupOuterR(yHandTop);
    const rHandBot = evalCupOuterR(yHandBot);
    const mountCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.026 * S, 0.028 * S, 0.005 * S, 1, 2.4));
    const apexGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));

    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const handlePts = [
            [sgn * (rHandTop - 0.014 * S), yHandTop, 0],
            [sgn * (rHandTop + 0.044 * S), yHandTop + 0.030 * S, 0],
            [sgn * (L.rCupRim + 0.062 * S), L.cupBotY + L.cupH * 0.72, 0],
            [sgn * (L.rCupBelly + 0.058 * S), L.cupBotY + L.cupH * 0.44, 0],
            [sgn * (rHandBot + 0.026 * S), yHandBot + 0.010 * S, 0],
            [sgn * (rHandBot - 0.014 * S), yHandBot, 0]
        ];
        const handleRadii = [0.011 * S, 0.014 * S, 0.015 * S, 0.013 * S, 0.011 * S, 0.010 * S];
        const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(handlePts, handleRadii, 16, 8, {
            profile: 'ribbon', aspect: 1.35, normalHint: [0, 0, 1]
        }));
        animGroup.add(markNamedPart(makeMesh(`trophy_handle_${tag}`, handleGeo, matPrimary)));
        handleGeo.dispose();

        const topMount = makeMesh(`handle_mount_top_${tag}`, mountCollarGeo, matTrim);
        topMount.position.set(sgn * (rHandTop - 0.002 * S), yHandTop, 0);
        animGroup.add(topMount);

        const botMount = makeMesh(`handle_mount_bot_${tag}`, mountCollarGeo, matTrim);
        botMount.position.set(sgn * (rHandBot - 0.002 * S), yHandBot, 0);
        animGroup.add(botMount);

        const apexGem = makeMesh(`handle_apex_gem_${tag}`, apexGemGeo, matGem);
        apexGem.position.set(sgn * (L.rCupRim + 0.066 * S), L.cupBotY + L.cupH * 0.72, 0);
        animGroup.add(apexGem);
    }
    mountCollarGeo.dispose();
    apexGemGeo.dispose();

    // ---- Structure Knob 1: Front Heraldic Crest, Rear Seal & Sculpted Laurel Sprays ----
    if (hasLaurelAndCrest) {
        const yCrest = L.cupBotY + L.cupH * 0.56;
        const rCrest = evalCupOuterR(yCrest);

        const crestMountGeo = makeRoundedBox(0.044 * S, 0.052 * S, 0.024 * S, 0.004 * S, 1, 2.2);
        const crestMount = makeMesh('cup_crest_mount', crestMountGeo, matTrim);
        crestMount.position.set(0, yCrest, rCrest - 0.003 * S);
        animGroup.add(crestMount);
        crestMountGeo.dispose();

        const shieldPts = [
            [-0.036 * S, 0.042 * S], [0.036 * S, 0.042 * S],
            [0.038 * S, -0.006 * S], [0, -0.046 * S], [-0.038 * S, -0.006 * S]
        ];
        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.014 * S, 0.003 * S, {
            axis: 'z', cornerRadius: 0.006 * S, cornerSegments: 2, bevelSegments: 2
        }));
        const crestMesh = makeMesh('cup_front_crest', crestGeo, matTrim);
        crestMesh.position.set(0, yCrest, rCrest + 0.008 * S);
        animGroup.add(markNamedPart(crestMesh));
        crestGeo.dispose();

        mountSurfaceDecal('cup_crest_emblem_decal', crestMesh, matCrestDecal, [0.056 * S, 0.056 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, 0.004 * S]
        });

        const backSealGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.014 * S, 8)));
        backSealGeo.rotateX(Math.PI * 0.5);
        const backSeal = makeMesh('cup_back_emblem', backSealGeo, matTrim);
        backSeal.position.set(0, yCrest, -(rCrest + 0.004 * S));
        animGroup.add(backSeal);
        backSealGeo.dispose();

        const leafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.028 * S, 0.007 * S, 0.003 * S, 1, 2.6, 0.72));
        for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
            const stemPts = [];
            for (let k = 0; k <= 5; k++) {
                const t = k / 5;
                const y = L.cupBotY + L.cupH * (0.34 + t * 0.44);
                const az = sgn * (0.28 + t * 0.62);
                const r = evalCupOuterR(y) + 0.007 * S;
                stemPts.push([Math.sin(az) * r, y, Math.cos(az) * r]);
            }
            const laurelStemGeo = makeTaperedTube(stemPts, [0.0055 * S, 0.005 * S, 0.0045 * S, 0.004 * S, 0.0035 * S, 0.003 * S], 10, 6);
            animGroup.add(makeMesh(`cup_laurel_stem_${tag}`, laurelStemGeo, matTrim));
            laurelStemGeo.dispose();

            for (let k = 1; k <= 4; k++) {
                const t = k / 5;
                const y = L.cupBotY + L.cupH * (0.34 + t * 0.44);
                const az = sgn * (0.28 + t * 0.62);
                const r = evalCupOuterR(y) + 0.011 * S;
                const leaf = makeMesh(`cup_laurel_leaf_${tag}_${k}`, leafGeo, matPrimary);
                leaf.position.set(Math.sin(az) * r, y, Math.cos(az) * r);
                leaf.rotation.set(0, az, -sgn * 0.48);
                animGroup.add(leaf);
            }
        }
        leafGeo.dispose();
    }

    // ---- Structure Knob 2: Champion Crown Rim & Rotating Energy Core ----
    if (hasCrownLid) {
        const rCrown = L.rCupRim * 0.89;
        const crownBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rCrown - 0.007 * S, L.cupTopY + 0.002 * S],
            [rCrown + 0.007 * S, L.cupTopY + 0.002 * S],
            [rCrown + 0.008 * S, L.cupTopY + 0.024 * S],
            [rCrown - 0.007 * S, L.cupTopY + 0.024 * S]
        ], 18));
        animGroup.add(markNamedPart(makeMesh('trophy_crown_circlet', crownBandGeo, matPrimary)));
        crownBandGeo.dispose();

        const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.038 * S, 0.012 * S, 0.003 * S, 1, 2.3, 0.42));
        const pearlGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            const px = Math.sin(a) * rCrown;
            const pz = Math.cos(a) * rCrown;
            const prong = makeMesh(`crown_prong_${i + 1}`, prongGeo, matPrimary);
            prong.position.set(px, L.cupTopY + 0.036 * S, pz);
            prong.rotation.y = a;
            animGroup.add(prong);

            const pearl = makeMesh(`crown_pearl_${i + 1}`, pearlGeo, matTrim);
            pearl.position.set(px, L.cupTopY + 0.056 * S, pz);
            animGroup.add(pearl);
        }
        prongGeo.dispose();
        pearlGeo.dispose();

        const spireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.cupBotY + L.cupH * 0.28],
            [0.024 * S, L.cupBotY + L.cupH * 0.28],
            [0.012 * S, L.cupTopY - 0.010 * S],
            [0.018 * S, L.coreY - L.rGem * 0.72],
            [0.010 * S, L.coreY - L.rGem * 0.35],
            [0, L.coreY - L.rGem * 0.35]
        ], 12));
        animGroup.add(makeMesh('trophy_core_spire', spireGeo, matTrim));
        spireGeo.dispose();

        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.8 }
        });

        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
        gemGeo.scale(0.88, 1.24, 0.88);
        corePivot.add(markNamedPart(makeMesh('trophy_core_gem', gemGeo, matGem)));
        gemGeo.dispose();

        const haloGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rGem * 1.18, -0.005 * S], [L.rGem * 1.38, -0.004 * S],
            [L.rGem * 1.38, 0.004 * S], [L.rGem * 1.18, 0.005 * S]
        ], 18));
        corePivot.add(makeMesh('trophy_core_halo', haloGeo, matPrimary));
        haloGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.cupBotY + L.cupH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(tier1Mesh, { name: 'col_cup_plinth', type: 'box', parentNode: animGroup, layer: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_cup_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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