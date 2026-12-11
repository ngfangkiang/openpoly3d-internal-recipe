// Asset: arena_trophy_cup | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi grand arena trophy cup with stepped plinth, engraved plaque, twin victory handles, and laurel crown core.
export const meta = {
    id: 'arena_trophy_cup',
    name: 'Arena Trophy Cup',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'trophy_award', 'display_prop'],
    sceneTags: ['trophy', 'cup', 'arena', 'champion', 'reward', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        tier: { type: 'select', group: 'style', default: 'champion_gold', options: ['champion_gold', 'grandmaster_silver', 'gladiator_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cupHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        hasLaurelAndCrown: { type: 'boolean', group: 'structure', default: true },
        hasVictoryHandles: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Grand Arena Cup', values: { tier: 'champion_gold', accentColor: '', cupHeight: 1.0, hasLaurelAndCrown: true, hasVictoryHandles: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Rookie Bronze Cup', values: { tier: 'gladiator_bronze', accentColor: '', cupHeight: 0.84, hasLaurelAndCrown: false, hasVictoryHandles: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Imperial Champion Chalice', values: { tier: 'champion_gold', accentColor: '#FF3B6B', cupHeight: 1.20, hasLaurelAndCrown: true, hasVictoryHandles: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Arena Spotlight Trophy', values: { tier: 'grandmaster_silver', accentColor: '#00E5FF', cupHeight: 1.05, hasLaurelAndCrown: true, hasVictoryHandles: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Laurel Amphora Urn', values: { tier: 'grandmaster_silver', accentColor: '#A371F7', cupHeight: 1.12, hasLaurelAndCrown: true, hasVictoryHandles: false, nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['gladiator_champion_shield', 'arena_victory_banner', 'stylized_treasure_chest', 'champion_laurel_crown'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, inferPropVfxRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const tier = pick(options.tier, ['champion_gold', 'grandmaster_silver', 'gladiator_bronze'], 'champion_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cupHeight = clamp(options.cupHeight, 0.82, 1.22, 1.0);
    const hasLaurelAndCrown = options.hasLaurelAndCrown !== undefined ? Boolean(options.hasLaurelAndCrown) : true;
    const hasVictoryHandles = options.hasVictoryHandles !== undefined ? Boolean(options.hasVictoryHandles) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ tier, accentColor, cupHeight, hasLaurelAndCrown, hasVictoryHandles, nightMode, scale: S });

    const rarityMap = { champion_gold: 'legendary', grandmaster_silver: 'epic', gladiator_bronze: 'rare' };
    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: rarityMap[tier] || 'legendary'
    });

    const PALETTES = {
        champion_gold: { metal: '#E0AE42', trim: '#8F6420', darkMetal: '#3A414A', wood: '#5C3820', cloth: '#C93B4B', gem: '#FF9E2C' },
        grandmaster_silver: { metal: '#C4D0DC', trim: '#7A8999', darkMetal: '#2E3540', wood: '#3A3E48', cloth: '#2F6FD6', gem: '#00E5FF' },
        gladiator_bronze: { metal: '#B87342', trim: '#6E4224', darkMetal: '#383432', wood: '#4D3320', cloth: '#3B8C5A', gem: '#FF5E3A' }
    };
    const pal = PALETTES[tier] || PALETTES.champion_gold;
    const gemHex = resolveHex(accentColor, pal.gem);
    const clothHex = resolveHex(accentColor, pal.cloth);

    const plinthLowerH = 0.036 * S;
    const plinthUpperH = 0.068 * S;
    const plinthCollarH = 0.018 * S;
    const plinthTopY = plinthLowerH + plinthUpperH - 0.008 * S + plinthCollarH - 0.006 * S;
    const stemBaseY = plinthTopY - 0.008 * S;
    const stemH = 0.108 * S * cupHeight;
    const bowlBaseY = stemBaseY + stemH - 0.010 * S;
    const bowlH = 0.195 * S * cupHeight;
    const bowlTopY = bowlBaseY + bowlH;
    const crownCoreY = bowlTopY + 0.068 * S;

    const L = strictLayout({
        S, cupHeight,
        plinthW: 0.210 * S,
        plinthD: 0.210 * S,
        plinthLowerH,
        plinthUpperW: 0.172 * S,
        plinthUpperD: 0.172 * S,
        plinthUpperH,
        plinthUpperY: plinthLowerH - 0.008 * S + plinthUpperH * 0.5,
        plinthCollarW: 0.146 * S,
        plinthCollarD: 0.146 * S,
        plinthCollarH,
        plinthTopY,
        stemBaseY,
        stemH,
        rStemFoot: 0.062 * S,
        rStemWaist: 0.026 * S,
        rKnop: 0.044 * S,
        bowlBaseY,
        bowlH,
        bowlTopY,
        rBowlBase: 0.046 * S,
        rBowlBelly: 0.094 * S,
        rBowlRim: 0.116 * S,
        rCore: 0.026 * S,
        crownCoreY,
        totalH: hasLaurelAndCrown ? crownCoreY + 0.042 * S : bowlTopY + 0.014 * S
    });

    const matMetal = makeMat('mat_trophy_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_trophy_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.84,
        microKind: 'metal'
    });
    const matDarkIron = makeMat('mat_trophy_dark_iron', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.78
    });
    const matWood = makeMat('mat_trophy_plinth', 'wood_natural', {
        color: pal.wood, roughness: 0.78, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matCloth = makeMat('mat_trophy_cloth', 'cloth_accent', {
        color: clothHex, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_trophy_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.14,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.38,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_trophy_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B1F14';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = Math.max(4, w * 0.025);
        ctx.strokeRect(w * 0.05, h * 0.08, w * 0.90, h * 0.84);
        ctx.fillStyle = '#F7DF9C';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `bold ${Math.round(h * 0.34)}px sans-serif`;
        ctx.fillText('CHAMPION', w * 0.5, h * 0.40, w * 0.78);
        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(h * 0.22)}px sans-serif`;
        ctx.fillText('ARENA CUP I', w * 0.5, h * 0.72, w * 0.72);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.42, transparent: false });

    const matMedallionDecal = makeCanvasDecal('mat_trophy_medallion_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fillStyle = '#3B2A1A';
        ctx.fill();
        ctx.lineWidth = w * 0.04;
        ctx.strokeStyle = '#E6B84C';
        ctx.stroke();
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const ang = (i * Math.PI) / 5 - Math.PI * 0.5;
            const rad = i % 2 === 0 ? r * 0.68 : r * 0.30;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fillStyle = '#F7DF9C';
        ctx.fill();
    }, { size: 256, roughness: 0.30, metalness: 0.45, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.tier] || PALETTES.champion_gold;
        const gHex = rHex(applied.accentColor, p.gem);
        const cHex = rHex(applied.accentColor, p.cloth);
        if (matByName.mat_trophy_metal) matByName.mat_trophy_metal.color.set(p.metal);
        if (matByName.mat_trophy_trim) matByName.mat_trophy_trim.color.set(p.trim);
        if (matByName.mat_trophy_dark_iron) matByName.mat_trophy_dark_iron.color.set(p.darkMetal);
        if (matByName.mat_trophy_plinth) matByName.mat_trophy_plinth.color.set(p.wood);
        if (matByName.mat_trophy_cloth) matByName.mat_trophy_cloth.color.set(cHex);
        if (matByName.mat_trophy_gem) {
            matByName.mat_trophy_gem.color.set(gHex);
            setDayEmissive(matByName.mat_trophy_gem, gHex, 0.38);
            setNightEmissive(matByName.mat_trophy_gem, gHex, 1.45);
        }
    });

    const evalBowlOuterR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.bowlBaseY) / L.bowlH));
        if (u < 0.25) {
            const t = u / 0.25;
            return L.rBowlBase + (L.rBowlBelly - L.rBowlBase) * (t * (2 - t));
        }
        const t = (u - 0.25) / 0.75;
        return L.rBowlBelly + (L.rBowlRim - L.rBowlBelly) * (0.28 * Math.sin(t * Math.PI) + 0.72 * t * t);
    };

    // 1. Stepped Plinth Base (Primary)
    const plinthLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthLowerH, L.plinthD, 0.010 * S, 2, 2.35));
    const plinthLower = markNamedPart(makeMesh('plinth_lower_base', plinthLowerGeo, matWood));
    plinthLower.position.set(0, L.plinthLowerH * 0.5, 0);
    animGroup.add(plinthLower);
    plinthLowerGeo.dispose();

    const plinthUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthUpperW, L.plinthUpperH, L.plinthUpperD, 0.009 * S, 2, 2.3, 0.94));
    const plinthUpper = markNamedPart(makeMesh('plinth_upper_block', plinthUpperGeo, matWood));
    plinthUpper.position.set(0, L.plinthUpperY, 0);
    animGroup.add(plinthUpper);
    plinthUpperGeo.dispose();

    const plinthCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthCollarW, L.plinthCollarH, L.plinthCollarD, 0.006 * S, 2, 2.25));
    const plinthCollar = markNamedPart(makeMesh('plinth_top_collar', plinthCollarGeo, matMetal));
    plinthCollar.position.set(0, L.plinthTopY - L.plinthCollarH * 0.5, 0);
    animGroup.add(plinthCollar);
    plinthCollarGeo.dispose();

    const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.026 * S, 0.032 * S, 0.005 * S, 2, 2.2));
    const cOff = L.plinthW * 0.5 - 0.010 * S;
    let cgIdx = 1;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cg = makeMesh(`plinth_corner_guard_${cgIdx++}`, cornerGuardGeo, matTrim);
            cg.position.set(sx * cOff, 0.016 * S, sz * cOff);
            animGroup.add(cg);
        }
    }
    cornerGuardGeo.dispose();

    // Front Nameplate & Back Hallmark (4-View Detail)
    const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.114 * S, 0.044 * S, 0.014 * S, 0.004 * S, 2, 2.2));
    const plaqueFrame = markNamedPart(makeMesh('plinth_nameplate_frame', plaqueFrameGeo, matMetal));
    plaqueFrame.position.set(0, L.plinthUpperY - 0.002 * S, L.plinthUpperD * 0.5 - 0.001 * S);
    animGroup.add(plaqueFrame);
    plaqueFrameGeo.dispose();

    mountSurfaceDecal('plinth_nameplate_decal', plaqueFrame, matPlaqueDecal, [0.098 * S, 0.034 * S], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: false
    });

    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.028 * S, 0.012 * S, 0.004 * S, 2, 2.2));
    const backPlate = makeMesh('plinth_back_hallmark', backPlateGeo, matTrim);
    backPlate.position.set(0, L.plinthUpperY - 0.002 * S, -L.plinthUpperD * 0.5 + 0.001 * S);
    animGroup.add(backPlate);
    backPlateGeo.dispose();

    // 2. Sculpted Pedestal Stem & Knop
    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.stemBaseY],
        [L.rStemFoot, L.stemBaseY],
        [L.rStemFoot * 1.04, L.stemBaseY + L.stemH * 0.14],
        [L.rStemFoot * 0.72, L.stemBaseY + L.stemH * 0.24],
        [L.rStemWaist, L.stemBaseY + L.stemH * 0.42],
        [L.rKnop, L.stemBaseY + L.stemH * 0.56],
        [L.rKnop * 0.94, L.stemBaseY + L.stemH * 0.66],
        [L.rStemWaist * 1.08, L.stemBaseY + L.stemH * 0.80],
        [L.rBowlBase * 1.06, L.stemBaseY + L.stemH * 0.94],
        [L.rBowlBase * 0.95, L.stemBaseY + L.stemH],
        [0, L.stemBaseY + L.stemH]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('trophy_stem_body', stemGeo, matMetal)));
    stemGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    const knopY = L.stemBaseY + L.stemH * 0.58;
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const st = makeMesh(`trophy_knop_stud_${i + 1}`, studGeo, matTrim);
        st.position.set(Math.cos(a) * (L.rKnop - 0.001 * S), knopY, Math.sin(a) * (L.rKnop - 0.001 * S));
        animGroup.add(st);
    }

    // 3. Double-Walled Hero Chalice Bowl (Concave Top-Down Interior)
    const bowlPts = [[0, L.bowlBaseY]];
    const bowlSteps = 10;
    for (let i = 0; i <= bowlSteps; i++) {
        const u = i / bowlSteps;
        const y = L.bowlBaseY + u * L.bowlH;
        bowlPts.push([evalBowlOuterR(y), y]);
    }
    bowlPts.push(
        [L.rBowlRim * 1.05, L.bowlTopY + 0.008 * S],
        [L.rBowlRim * 0.97, L.bowlTopY + 0.015 * S],
        [L.rBowlRim * 0.86, L.bowlTopY + 0.006 * S],
        [L.rBowlRim * 0.80, L.bowlBaseY + L.bowlH * 0.72],
        [L.rBowlBelly * 0.74, L.bowlBaseY + L.bowlH * 0.40],
        [L.rBowlBase * 0.85, L.bowlBaseY + L.bowlH * 0.24],
        [0, L.bowlBaseY + L.bowlH * 0.22]
    );
    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile(bowlPts, 24));
    const bowlMesh = markNamedPart(makeMesh('trophy_bowl_body', bowlGeo, matMetal));
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    // Inner Bowl Velvet Liner & Top-Down Medallion
    const innerFloorY = L.bowlBaseY + L.bowlH * 0.22;
    const linerGeo = makeLatheProfile([
        [0, innerFloorY - 0.004 * S],
        [L.rBowlBelly * 0.68, innerFloorY - 0.004 * S],
        [L.rBowlBelly * 0.70, innerFloorY + 0.010 * S],
        [0, innerFloorY + 0.010 * S]
    ], 16);
    animGroup.add(makeMesh('trophy_bowl_velvet_liner', linerGeo, matCloth));
    linerGeo.dispose();

    const medalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, innerFloorY + 0.004 * S],
        [0.044 * S, innerFloorY + 0.004 * S],
        [0.044 * S, innerFloorY + 0.018 * S],
        [0.040 * S, innerFloorY + 0.020 * S],
        [0, innerFloorY + 0.020 * S]
    ], 16));
    const medalMesh = markNamedPart(makeMesh('trophy_bowl_medallion', medalGeo, matTrim));
    animGroup.add(medalMesh);
    medalGeo.dispose();

    mountSurfaceDecal('trophy_bowl_medallion_decal', medalMesh, matMedallionDecal, [0.070 * S, 0.070 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false
    });

    // Stepped Waist Band + Chunky Rivets
    const bandY0 = L.bowlBaseY + L.bowlH * 0.68;
    const bandY1 = L.bowlBaseY + L.bowlH * 0.78;
    const bandR0 = evalBowlOuterR(bandY0);
    const bandR1 = evalBowlOuterR(bandY1);
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [bandR0 - 0.008 * S, bandY0],
        [bandR0 + 0.008 * S, bandY0 + 0.003 * S],
        [bandR1 + 0.008 * S, bandY1 - 0.003 * S],
        [bandR1 - 0.008 * S, bandY1],
        [bandR0 - 0.008 * S, bandY0]
    ], 22));
    animGroup.add(markNamedPart(makeMesh('trophy_waist_band', bandGeo, matDarkIron)));
    bandGeo.dispose();

    const bandMidY = (bandY0 + bandY1) * 0.5;
    const bandMidR = evalBowlOuterR(bandMidY) + 0.007 * S;
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const rivet = makeMesh(`trophy_waist_stud_${i + 1}`, studGeo, matMetal);
        rivet.position.set(Math.cos(a) * bandMidR, bandMidY, Math.sin(a) * bandMidR);
        animGroup.add(rivet);
    }

    // Front & Back Arena Shield Crests
    const shieldPts = [
        [0, -0.044 * S], [0.032 * S, -0.018 * S], [0.036 * S, 0.024 * S],
        [0.018 * S, 0.038 * S], [0, 0.042 * S], [-0.018 * S, 0.038 * S],
        [-0.036 * S, 0.024 * S], [-0.032 * S, -0.018 * S]
    ];
    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.016 * S, 0.004 * S, { cornerRadius: 0.004 * S, bevelSegments: 2 }));
    const shieldY = L.bowlBaseY + L.bowlH * 0.48;
    const shieldR = evalBowlOuterR(shieldY);

    const crestFront = markNamedPart(makeMesh('trophy_crest_front', shieldGeo, matTrim));
    crestFront.position.set(0, shieldY, shieldR - 0.004 * S);
    animGroup.add(crestFront);

    const crestBack = makeMesh('trophy_crest_back', shieldGeo, matTrim);
    crestBack.position.set(0, shieldY, -(shieldR - 0.004 * S));
    crestBack.rotation.y = Math.PI;
    animGroup.add(crestBack);
    shieldGeo.dispose();

    const frontGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    const frontGem = markNamedPart(makeMesh('trophy_crest_gem_front', frontGemGeo, matGem));
    frontGem.position.set(0, shieldY + 0.002 * S, shieldR + 0.009 * S);
    frontGem.scale.set(0.85, 1.15, 0.55);
    animGroup.add(frontGem);
    frontGemGeo.dispose();

    // 4. Twin Sweeping Victory Handles (Structure Knob A)
    if (hasVictoryHandles) {
        const lugGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.012 * S], [0.016 * S, -0.012 * S], [0.018 * S, 0.004 * S],
            [0.013 * S, 0.010 * S], [0, 0.010 * S]
        ], 10));
        const yTopH = L.bowlTopY - 0.026 * S;
        const yBotH = L.bowlBaseY + L.bowlH * 0.24;
        const rTopH = evalBowlOuterR(yTopH);
        const rBotH = evalBowlOuterR(yBotH);

        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const hPts = [
                [sgn * (rTopH - 0.012 * S), yTopH, 0],
                [sgn * (rTopH + 0.032 * S), yTopH + 0.016 * S, 0],
                [sgn * (L.rBowlRim + 0.066 * S), yTopH - 0.018 * S, 0],
                [sgn * (L.rBowlRim + 0.056 * S), L.bowlBaseY + L.bowlH * 0.52, 0],
                [sgn * (rBotH + 0.044 * S), yBotH + 0.014 * S, 0],
                [sgn * (rBotH - 0.012 * S), yBotH, 0]
            ];
            const hRadii = [0.012 * S, 0.013 * S, 0.014 * S, 0.012 * S, 0.011 * S, 0.011 * S];
            const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(hPts, hRadii, 16, 8, { profile: 'strap', aspect: 0.72, normalHint: [0, 0, 1] }));
            animGroup.add(markNamedPart(makeMesh(`trophy_handle_${sideTag}`, handleGeo, matMetal)));
            handleGeo.dispose();

            const lugTop = makeMesh(`trophy_handle_lug_top_${sideTag}`, lugGeo, matTrim);
            lugTop.position.set(sgn * (rTopH - 0.002 * S), yTopH, 0);
            lugTop.rotation.z = sgn * -Math.PI * 0.5;
            animGroup.add(lugTop);

            const lugBot = makeMesh(`trophy_handle_lug_bot_${sideTag}`, lugGeo, matTrim);
            lugBot.position.set(sgn * (rBotH - 0.002 * S), yBotH, 0);
            lugBot.rotation.z = sgn * -Math.PI * 0.5;
            animGroup.add(lugBot);

            // Asymmetric Victory Ribbon Streamer tied to handle curl
            const ribLen = (sideTag === 'l' ? 0.115 : 0.092) * S;
            const ribPts = [
                [sgn * (rBotH + 0.034 * S), yBotH + 0.010 * S, 0.004 * S],
                [sgn * (rBotH + 0.048 * S), yBotH - ribLen * 0.38, (sideTag === 'l' ? 0.020 : -0.014) * S],
                [sgn * (rBotH + 0.042 * S), yBotH - ribLen * 0.78, (sideTag === 'l' ? 0.034 : -0.022) * S],
                [sgn * (rBotH + 0.050 * S), Math.max(L.plinthLowerH + 0.016 * S, yBotH - ribLen), (sideTag === 'l' ? 0.028 : -0.018) * S]
            ];
            const ribGeo = makeTaperedTube(ribPts, [0.009 * S, 0.011 * S, 0.010 * S, 0.005 * S], 10, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, 1] });
            animGroup.add(makeMesh(`trophy_victory_ribbon_${sideTag}`, ribGeo, matCloth));
            ribGeo.dispose();
        }
        lugGeo.dispose();
    } else {
        const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.014 * S], [0.024 * S, -0.014 * S], [0.026 * S, 0.005 * S],
            [0.018 * S, 0.014 * S], [0, 0.016 * S]
        ], 12));
        const bossY = L.bowlBaseY + L.bowlH * 0.54;
        const bossR = evalBowlOuterR(bossY);
        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const boss = markNamedPart(makeMesh(`trophy_side_boss_${sideTag}`, bossGeo, matTrim));
            boss.position.set(sgn * (bossR - 0.004 * S), bossY, 0);
            boss.rotation.z = sgn * -Math.PI * 0.5;
            animGroup.add(boss);
        }
        bossGeo.dispose();
    }

    // 5. Gilded Laurel Wreath & Crown Core Assembly (Structure Knob B)
    if (hasLaurelAndCrown) {
        const laurelGroup = makeGroup('trophy_laurel_wreath');
        const leafGeo = makeSmoothBlob(0.012 * S, { wSeg: 6, hSeg: 5, amp: 0.08, scaleX: 0.65, scaleY: 1.45, scaleZ: 0.38, seed: 17 });
        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const branchPts = [];
            for (let k = 0; k <= 5; k++) {
                const t = k / 5;
                const ang = sgn * (0.14 + t * 0.78);
                const y = L.bowlBaseY + L.bowlH * (0.24 + t * 0.34);
                const r = evalBowlOuterR(y) + 0.009 * S;
                branchPts.push([Math.sin(ang) * r, y, Math.cos(ang) * r]);
            }
            const branchGeo = makeTaperedTube(branchPts, [0.0045 * S, 0.004 * S, 0.0035 * S, 0.003 * S, 0.0025 * S, 0.002 * S], 10, 6);
            laurelGroup.add(makeMesh(`trophy_laurel_stem_${sideTag}`, branchGeo, matMetal));
            branchGeo.dispose();

            for (let k = 1; k <= 4; k++) {
                const pt = branchPts[k];
                const ang = sgn * (0.14 + (k / 5) * 0.78);
                const leaf = makeMesh(`trophy_laurel_leaf_${sideTag}_${k}`, leafGeo, matMetal);
                leaf.position.set(pt[0], pt[1] + 0.004 * S, pt[2] + 0.003 * S);
                leaf.rotation.set(0.18 + (rand() - 0.5) * 0.08, ang, -sgn * (0.55 + (rand() - 0.5) * 0.1));
                laurelGroup.add(leaf);
            }
        }
        leafGeo.dispose();
        animGroup.add(markNamedPart(laurelGroup));

        // 4 Sweeping Crown Arches rising from Bowl Rim to Cradle Ring
        const rCrownBase = L.rBowlRim * 0.94;
        const rCrownTop = 0.036 * S;
        const archTopY = L.crownCoreY - 0.022 * S;
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(a), s = Math.sin(a);
            const archPts = [
                [c * rCrownBase, L.bowlTopY - 0.004 * S, s * rCrownBase],
                [c * (rCrownBase * 0.92), L.bowlTopY + 0.034 * S, s * (rCrownBase * 0.92)],
                [c * (rCrownTop * 1.38), archTopY + 0.006 * S, s * (rCrownTop * 1.38)],
                [c * rCrownTop, archTopY, s * rCrownTop]
            ];
            const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(archPts, [0.008 * S, 0.007 * S, 0.0065 * S, 0.006 * S], 12, 6, { profile: 'strap', aspect: 0.75 }));
            animGroup.add(makeMesh(`trophy_crown_arch_${i + 1}`, archGeo, matMetal));
            archGeo.dispose();
        }

        const cradleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, archTopY - 0.008 * S],
            [rCrownTop * 1.15, archTopY - 0.008 * S],
            [rCrownTop * 1.24, archTopY + 0.008 * S],
            [rCrownTop * 0.82, archTopY + 0.012 * S],
            [0, archTopY + 0.004 * S]
        ], 14));
        animGroup.add(markNamedPart(makeMesh('trophy_crown_cradle', cradleGeo, matTrim)));
        cradleGeo.dispose();

        // Standard Energy Core Pivot (Zeroed Rest Pose + Idle Spin Metadata)
        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.crownCoreY, 0], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 20, spinAxis: 'y' }
        });
        const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
        const coreCrystal = markNamedPart(makeMesh('trophy_champion_core', coreCrystalGeo, matGem));
        coreCrystal.scale.set(0.88, 1.42, 0.88);
        corePivot.add(coreCrystal);
        coreCrystalGeo.dispose();
    }

    studGeo.dispose();

    // Sockets & Analytical Colliders
    addSocket('pickup_center', animGroup, [0, L.bowlBaseY + L.bowlH * 0.35, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_trophy_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });
    addAutoCollider([plinthLower, plinthUpper], { name: 'col_trophy_plinth', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}