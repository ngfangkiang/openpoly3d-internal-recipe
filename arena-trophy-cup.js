// Asset: arena_trophy_cup | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Tiered marble plinth + brass plaque -> sculpted stem & knop -> fluted chalice with dual handles, core_pivot champion gem & optional laurel/star crown.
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
    affordances: ['collectible_pickup', 'trophy_award'],
    sceneTags: ['trophy', 'cup', 'arena', 'loot', 'pickup', 'award', 'champion', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        tier: { type: 'select', group: 'style', default: 'gold', options: ['bronze', 'silver', 'gold', 'obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cupHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasLaurelAndCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Champion Gold Cup', values: { tier: 'gold', accentColor: '', cupHeight: 1.0, hasLaurelAndCrown: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bronze Challenger Cup', values: { tier: 'bronze', accentColor: '', cupHeight: 0.85, hasLaurelAndCrown: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Grand Master Chalice', values: { tier: 'gold', accentColor: '#FF9E2C', cupHeight: 1.20, hasLaurelAndCrown: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Radiant Arena Trophy', values: { tier: 'obsidian', accentColor: '#00E5FF', cupHeight: 1.05, hasLaurelAndCrown: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Classic Silver Goblet', values: { tier: 'silver', accentColor: '#2F6FD6', cupHeight: 0.95, hasLaurelAndCrown: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_elixir_flask', 'stylized_treasure_chest', 'arena_champion_shield', 'victory_laurel_crown'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeBeveledExtrude, makeFaceted, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        mountPivotAtLocal, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const tier = pick(options.tier, ['bronze', 'silver', 'gold', 'obsidian'], 'gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cupHeight = clamp(options.cupHeight, 0.85, 1.20, 1.0);
    const hasLaurelAndCrown = options.hasLaurelAndCrown !== undefined ? Boolean(options.hasLaurelAndCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ tier, accentColor, cupHeight, hasLaurelAndCrown, nightMode, scale: S });

    const rarityMap = { bronze: 'uncommon', silver: 'rare', gold: 'epic', obsidian: 'legendary' };
    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: rarityMap[tier] || 'epic'
    });

    const PALETTES = {
        bronze: { metal: '#B87344', trim: '#D4A24C', dark: '#5A3A22', plinth: '#4A433D', velvet: '#8C2F39', glow: '#FF9E2C' },
        silver: { metal: '#B8C4D0', trim: '#DCE4EC', dark: '#525964', plinth: '#363C45', velvet: '#2F6FD6', glow: '#00E5FF' },
        gold: { metal: '#D4A24C', trim: '#F2C96B', dark: '#6E4726', plinth: '#2E333B', velvet: '#C93B4B', glow: '#FF9E2C' },
        obsidian: { metal: '#3A414A', trim: '#D4A24C', dark: '#22272E', plinth: '#1E2228', velvet: '#6B2D8C', glow: '#00E5FF' }
    };
    const pal = PALETTES[tier] || PALETTES.gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthBaseH = 0.036 * S;
    const plinthMidH = 0.074 * S;
    const plinthCapH = 0.024 * S;
    const plinthMidY = plinthBaseH + plinthMidH * 0.5 - 0.008 * S;
    const plinthCapY = plinthBaseH + plinthMidH - 0.014 * S + plinthCapH * 0.5;
    const plinthTopY = plinthBaseH + plinthMidH + plinthCapH - 0.014 * S;
    const stemBaseY = plinthTopY + 0.006 * S;
    const stemH = 0.118 * S * cupHeight;
    const stemTopY = stemBaseY + stemH;
    const bowlH = 0.215 * S * cupHeight;
    const cupTopY = stemTopY + bowlH;

    const L = strictLayout({
        S, cupHeight,
        plinthW: 0.214 * S, plinthD: 0.214 * S, plinthBaseH,
        plinthMidW: 0.170 * S, plinthMidD: 0.170 * S, plinthMidH, plinthMidY,
        plinthCapW: 0.188 * S, plinthCapD: 0.188 * S, plinthCapH, plinthCapY, plinthTopY,
        stemBaseY, stemH, stemTopY,
        rStemFoot: 0.066 * S, rStemWaist: 0.025 * S, rStemKnop: 0.044 * S,
        bowlH, cupTopY,
        rBowlBase: 0.056 * S, rBowlBelly: 0.116 * S, rBowlWaist: 0.102 * S, rBowlRim: 0.128 * S,
        cupMidY: stemTopY + bowlH * 0.48,
        rGem: 0.024 * S
    });

    const matPlinth = makeMat('mat_trophy_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.84, metalness: 0.02, microKind: 'stone', aoMode: 'warm'
    });
    const matVelvet = makeMat('mat_trophy_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_trophy_metal', 'primary_surface', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_trophy_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matDark = makeMat('mat_trophy_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.48, metalness: 0.42, hdrMetalness: 0.72
    });
    const matGem = makeMat('mat_trophy_gem', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.16,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_trophy_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B2114';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#F2C96B';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.strokeStyle = '#B88935';
        ctx.lineWidth = 3;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#FFF6E5';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 58px sans-serif';
        ctx.fillText('CHAMPION', w * 0.5, h * 0.40, w - 72);
        ctx.fillStyle = '#F2C96B';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('ARENA GRAND CUP', w * 0.5, h * 0.72, w - 84);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.42, transparent: false });

    const matBackEmblem = makeCanvasDecal('mat_trophy_back_emblem', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx.fillStyle = '#2A2218';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F2C96B';
        ctx.lineWidth = 12;
        ctx.stroke();
        ctx.fillStyle = '#F2C96B';
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const a = (i * Math.PI) / 5 - Math.PI * 0.5;
            const rad = i % 2 === 0 ? r * 0.62 : r * 0.28;
            const px = cx + Math.cos(a) * rad;
            const py = cy + Math.sin(a) * rad;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.45, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.tier] || PALETTES.gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_trophy_metal) matByName.mat_trophy_metal.color.set(p.metal);
        if (matByName.mat_trophy_trim) matByName.mat_trophy_trim.color.set(p.trim);
        if (matByName.mat_trophy_dark) matByName.mat_trophy_dark.color.set(p.dark);
        if (matByName.mat_trophy_plinth) matByName.mat_trophy_plinth.color.set(p.plinth);
        if (matByName.mat_trophy_velvet) matByName.mat_trophy_velvet.color.set(p.velvet);
        if (matByName.mat_trophy_gem) {
            matByName.mat_trophy_gem.color.set(g);
            setDayEmissive(matByName.mat_trophy_gem, g, 0.35);
            setNightEmissive(matByName.mat_trophy_gem, g, 1.45);
        }
    });

    const evalBowlOuterR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.stemTopY) / L.bowlH));
        if (u < 0.45) {
            const t = u / 0.45;
            return L.rBowlBase + (L.rBowlBelly - L.rBowlBase) * Math.sin(t * Math.PI * 0.5);
        }
        if (u < 0.78) {
            const t = (u - 0.45) / 0.33;
            return L.rBowlBelly + (L.rBowlWaist - L.rBowlBelly) * Math.sin(t * Math.PI * 0.5);
        }
        const t = (u - 0.78) / 0.22;
        return L.rBowlWaist + (L.rBowlRim - L.rBowlWaist) * (t * t);
    };

    // 1. Tiered Plinth & Velvet Pad
    const plinthBaseGeo = makeRoundedBox(L.plinthW, L.plinthBaseH, L.plinthD, 0.011 * S, 2, 2.35);
    const plinthBase = makeMesh('trophy_plinth_base', plinthBaseGeo, matPlinth);
    plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
    animGroup.add(markNamedPart(plinthBase));
    plinthBaseGeo.dispose();

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.036 * S, 0.005 * S, 2, 2.4));
    let cornerIdx = 1;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cb = makeMesh(`trophy_corner_trim_${cornerIdx++}`, cornerGeo, matTrim);
            cb.position.set(sx * (L.plinthW * 0.5 - 0.011 * S), 0.015 * S, sz * (L.plinthD * 0.5 - 0.011 * S));
            animGroup.add(cb);
        }
    }
    cornerGeo.dispose();

    const plinthMidGeo = makeRoundedBox(L.plinthMidW, L.plinthMidH, L.plinthMidD, 0.009 * S, 2, 2.4);
    const plinthMid = makeMesh('trophy_plinth_mid', plinthMidGeo, matPlinth);
    plinthMid.position.set(0, L.plinthMidY, 0);
    animGroup.add(markNamedPart(plinthMid));
    plinthMidGeo.dispose();

    const plinthCapGeo = makeRoundedBox(L.plinthCapW, L.plinthCapH, L.plinthCapD, 0.008 * S, 2, 2.35);
    const plinthCap = makeMesh('trophy_plinth_cap', plinthCapGeo, matPlinth);
    plinthCap.position.set(0, L.plinthCapY, 0);
    animGroup.add(markNamedPart(plinthCap));
    plinthCapGeo.dispose();

    const velvetGeo = makeLatheProfile([
        [0, L.plinthTopY - 0.006 * S], [L.rStemFoot * 1.15, L.plinthTopY - 0.006 * S],
        [L.rStemFoot * 1.18, L.plinthTopY + 0.006 * S], [L.rStemFoot * 1.06, L.plinthTopY + 0.015 * S],
        [0, L.plinthTopY + 0.015 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('trophy_velvet_pad', velvetGeo, matVelvet)));
    velvetGeo.dispose();

    // Front engraved nameplate plaque + rivets + decal
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.044 * S, 0.012 * S, 0.003 * S, 2, 2.4));
    const plaqueMesh = makeMesh('trophy_front_plaque', plaqueGeo, matTrim);
    plaqueMesh.position.set(0, L.plinthMidY, L.plinthMidD * 0.5 + 0.004 * S);
    animGroup.add(markNamedPart(plaqueMesh));
    plaqueGeo.dispose();

    mountSurfaceDecal('trophy_plaque_decal', plaqueMesh, matPlaqueDecal, [0.104 * S, 0.036 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const rivetGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);
    let rivIdx = 1;
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const rv = makeMesh(`trophy_plaque_rivet_${rivIdx++}`, rivetGeo, matTrim);
            rv.position.set(sx * 0.052 * S, L.plinthMidY + sy * 0.016 * S, L.plinthMidD * 0.5 + 0.010 * S);
            animGroup.add(rv);
        }
    }
    rivetGeo.dispose();

    // Back medallion plate + circular emblem decal (for back_34 polish)
    const backPlateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.025 * S, 0.009 * S], [0.021 * S, 0.011 * S], [0, 0.011 * S]
    ], 16));
    backPlateGeo.rotateX(-Math.PI * 0.5);
    const backPlate = makeMesh('trophy_back_plate', backPlateGeo, matTrim);
    backPlate.position.set(0, L.plinthMidY, -L.plinthMidD * 0.5 - 0.002 * S);
    animGroup.add(backPlate);
    backPlateGeo.dispose();

    mountSurfaceDecal('trophy_back_emblem', backPlate, matBackEmblem, [0.038 * S, 0.038 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 2. Sculpted Pedestal Stem, Knop & Studs
    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.stemBaseY - 0.008 * S], [L.rStemFoot, L.stemBaseY - 0.008 * S],
        [L.rStemFoot * 1.04, L.stemBaseY + 0.012 * S], [L.rStemFoot * 0.72, L.stemBaseY + L.stemH * 0.22],
        [L.rStemWaist, L.stemBaseY + L.stemH * 0.38], [L.rStemKnop, L.stemBaseY + L.stemH * 0.56],
        [L.rStemWaist * 1.15, L.stemBaseY + L.stemH * 0.76], [L.rBowlBase * 0.94, L.stemTopY + 0.010 * S],
        [0, L.stemTopY + 0.010 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('trophy_stem_body', stemGeo, matMetal)));
    stemGeo.dispose();

    const knopY = L.stemBaseY + L.stemH * 0.56;
    const knopCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rStemKnop * 0.90, knopY - 0.009 * S], [L.rStemKnop * 1.14, knopY - 0.005 * S],
        [L.rStemKnop * 1.14, knopY + 0.005 * S], [L.rStemKnop * 0.90, knopY + 0.009 * S]
    ], 18));
    animGroup.add(makeMesh('trophy_stem_collar', knopCollarGeo, matTrim));
    knopCollarGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0062 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const st = makeMesh(`trophy_knop_stud_${i + 1}`, studGeo, matTrim);
        st.position.set(Math.cos(a) * L.rStemKnop * 1.12, knopY, Math.sin(a) * L.rStemKnop * 1.12);
        animGroup.add(st);
    }
    studGeo.dispose();

    // 3. Hero Chalice Bowl (Watertight concave interior for top_down depth)
    const innerFloorY = L.cupTopY - L.bowlH * 0.62;
    const bowlPairs = [
        [0, L.stemTopY - 0.008 * S],
        [L.rBowlBase, L.stemTopY - 0.004 * S],
        [evalBowlOuterR(L.stemTopY + L.bowlH * 0.16), L.stemTopY + L.bowlH * 0.16],
        [L.rBowlBelly, L.stemTopY + L.bowlH * 0.45],
        [L.rBowlWaist, L.stemTopY + L.bowlH * 0.78],
        [L.rBowlRim, L.cupTopY - 0.010 * S],
        [L.rBowlRim + 0.006 * S, L.cupTopY],
        [L.rBowlRim - 0.014 * S, L.cupTopY + 0.004 * S],
        [L.rBowlRim - 0.020 * S, L.cupTopY - 0.014 * S],
        [L.rBowlWaist - 0.018 * S, L.stemTopY + L.bowlH * 0.74],
        [L.rBowlBelly * 0.62, innerFloorY + 0.018 * S],
        [0, innerFloorY]
    ];
    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile(bowlPairs, 24));
    animGroup.add(markNamedPart(makeMesh('trophy_chalice_bowl', bowlGeo, matMetal)));
    bowlGeo.dispose();

    // Dark recessed inner liner for crisp top-down contrast
    const linerGeo = makeLatheProfile([
        [0, innerFloorY + 0.006 * S],
        [L.rBowlBelly * 0.54, innerFloorY + 0.018 * S],
        [L.rBowlWaist - 0.026 * S, L.stemTopY + L.bowlH * 0.72],
        [L.rBowlWaist - 0.032 * S, L.stemTopY + L.bowlH * 0.72],
        [L.rBowlBelly * 0.48, innerFloorY + 0.022 * S],
        [0, innerFloorY + 0.012 * S]
    ], 20);
    animGroup.add(makeMesh('trophy_inner_liner', linerGeo, matDark));
    linerGeo.dispose();

    // Equatorial belly band & lip trim collar
    const bandY = L.stemTopY + L.bowlH * 0.46;
    const bandR = evalBowlOuterR(bandY);
    const bellyBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [bandR - 0.004 * S, bandY - 0.012 * S], [bandR + 0.007 * S, bandY - 0.008 * S],
        [bandR + 0.007 * S, bandY + 0.008 * S], [bandR - 0.004 * S, bandY + 0.012 * S]
    ], 22));
    animGroup.add(makeMesh('trophy_belly_band', bellyBandGeo, matTrim));
    bellyBandGeo.dispose();

    const lipTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBowlRim - 0.002 * S, L.cupTopY - 0.012 * S], [L.rBowlRim + 0.011 * S, L.cupTopY - 0.006 * S],
        [L.rBowlRim + 0.011 * S, L.cupTopY + 0.005 * S], [L.rBowlRim - 0.012 * S, L.cupTopY + 0.008 * S],
        [L.rBowlRim - 0.012 * S, L.cupTopY + 0.002 * S]
    ], 22));
    animGroup.add(makeMesh('trophy_lip_trim', lipTrimGeo, matTrim));
    lipTrimGeo.dispose();

    // 8 lower-belly gadroon flutes (rich specular catchlights on all 4 views)
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const c = Math.cos(ang), s = Math.sin(ang);
        const pts = [];
        for (let k = 0; k <= 5; k++) {
            const y = L.stemTopY + L.bowlH * (0.06 + (k / 5) * 0.36);
            const r = evalBowlOuterR(y) + 0.0045 * S;
            pts.push([c * r, y, s * r]);
        }
        const fluteGeo = makeTaperedTube(pts, [0.0045 * S, 0.0085 * S, 0.0055 * S], 8, 6, { profile: 'd_trim' });
        animGroup.add(makeMesh(`trophy_gadroon_flute_${i + 1}`, fluteGeo, matTrim));
        fluteGeo.dispose();
    }

    // 4. Dual Swept S-Curve Arena Handles (+X / -X) + Rosette Mounts
    const mountGeo = bakeConvexEdgeHighlight(new THREE.SphereGeometry(0.015 * S, 10, 8));
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const yBot = L.stemTopY + L.bowlH * 0.24;
        const yTop = L.cupTopY - 0.024 * S;
        const rBot = evalBowlOuterR(yBot);
        const rTop = evalBowlOuterR(yTop);
        const handlePts = [
            [sgn * (rBot - 0.012 * S), yBot, 0],
            [sgn * (rBot + 0.042 * S), yBot + L.bowlH * 0.06, 0],
            [sgn * (L.rBowlBelly + 0.070 * S), L.stemTopY + L.bowlH * 0.56, 0],
            [sgn * (L.rBowlRim + 0.064 * S), L.cupTopY - 0.008 * S, 0],
            [sgn * (rTop + 0.026 * S), yTop + 0.016 * S, 0],
            [sgn * (rTop - 0.014 * S), yTop, 0]
        ];
        const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            handlePts,
            [0.010 * S, 0.013 * S, 0.014 * S, 0.012 * S, 0.010 * S, 0.009 * S],
            16, 8, { profile: 'd_trim', aspect: 1.32, normalHint: [0, 0, 1] }
        ));
        animGroup.add(markNamedPart(makeMesh(`trophy_handle_${tag}`, handleGeo, matTrim)));
        handleGeo.dispose();

        const mBot = makeMesh(`trophy_handle_mount_bot_${tag}`, mountGeo, matTrim);
        mBot.position.set(sgn * (rBot + 0.002 * S), yBot, 0);
        mBot.scale.set(0.75, 1.1, 1.1);
        animGroup.add(mBot);

        const mTop = makeMesh(`trophy_handle_mount_top_${tag}`, mountGeo, matTrim);
        mTop.position.set(sgn * (rTop + 0.002 * S), yTop, 0);
        mTop.scale.set(0.75, 1.0, 1.0);
        animGroup.add(mTop);
    }
    mountGeo.dispose();

    // 5. Front Shield Medallion & core_pivot Champion Crystal
    const shieldPts = [
        [0, -0.048 * S], [0.030 * S, -0.024 * S], [0.036 * S, 0.028 * S],
        [0, 0.042 * S], [-0.036 * S, 0.028 * S], [-0.030 * S, -0.024 * S]
    ];
    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.014 * S, 0.004 * S, { bevelSegments: 2 }));
    const shieldZ = evalBowlOuterR(L.cupMidY) + 0.004 * S;
    const shieldMesh = makeMesh('trophy_front_shield', shieldGeo, matTrim);
    shieldMesh.position.set(0, L.cupMidY, shieldZ);
    animGroup.add(markNamedPart(shieldMesh));
    shieldGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.cupMidY + 0.002 * S, shieldZ + 0.012 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z']
    });
    markNamedPart(corePivot);

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.006 * S], [L.rGem * 1.18, -0.006 * S], [L.rGem * 1.24, 0.004 * S],
        [L.rGem * 0.96, 0.008 * S], [0, 0.004 * S]
    ], 8));
    bezelGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('trophy_gem_bezel', bezelGeo, matDark));
    bezelGeo.dispose();

    const gemRaw = new THREE.OctahedronGeometry(L.rGem, 0);
    gemRaw.scale(0.88, 1.18, 0.62);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRaw));
    const gemMesh = makeMesh('trophy_champion_gem', gemGeo, matGem, false);
    gemMesh.position.set(0, 0, 0.005 * S);
    corePivot.add(markNamedPart(gemMesh));
    gemGeo.dispose();

    // 6. Optional Championship Laurel Wreath & Victory Star Crown Finial
    if (hasLaurelAndCrown) {
        const leafPts = [
            [0, 0], [0.009 * S, 0.010 * S], [0.006 * S, 0.024 * S],
            [0, 0.032 * S], [-0.006 * S, 0.024 * S], [-0.009 * S, 0.010 * S]
        ];
        const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPts, 0.004 * S, 0.0015 * S, { bevelSegments: 1 }));

        for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
            const stemPts = [];
            for (let k = 0; k <= 5; k++) {
                const u = k / 5;
                const y = L.stemTopY + L.bowlH * (0.14 + u * 0.58);
                const az = sgn * (0.34 + u * 0.56);
                const r = evalBowlOuterR(y) + 0.013 * S;
                stemPts.push([Math.sin(az) * r, y, Math.cos(az) * r]);
            }
            const laurelStemGeo = makeTaperedTube(stemPts, [0.0055 * S, 0.0042 * S, 0.0028 * S], 10, 6);
            animGroup.add(makeMesh(`trophy_laurel_stem_${tag}`, laurelStemGeo, matTrim));
            laurelStemGeo.dispose();

            for (let li = 0; li < 4; li++) {
                const u = (li + 0.65) / 4.2;
                const y = L.stemTopY + L.bowlH * (0.18 + u * 0.52);
                const az = sgn * (0.38 + u * 0.50);
                const r = evalBowlOuterR(y) + 0.015 * S;
                const leaf = makeMesh(`trophy_laurel_leaf_${tag}_${li + 1}`, leafGeo, matTrim);
                leaf.position.set(Math.sin(az) * r, y, Math.cos(az) * r);
                leaf.rotation.set(-0.22 + (rand() - 0.5) * 0.08, az, -sgn * (0.48 + li * 0.06));
                animGroup.add(leaf);
            }
        }
        leafGeo.dispose();

        // Victory Star Crown perched on an arched rim bridge
        const archPts = [
            [-L.rBowlRim + 0.006 * S, L.cupTopY - 0.008 * S, 0],
            [-L.rBowlRim * 0.56, L.cupTopY + 0.032 * S, 0],
            [0, L.cupTopY + 0.046 * S, 0],
            [L.rBowlRim * 0.56, L.cupTopY + 0.032 * S, 0],
            [L.rBowlRim - 0.006 * S, L.cupTopY - 0.008 * S, 0]
        ];
        const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(archPts, [0.007 * S, 0.009 * S, 0.007 * S], 12, 6, { profile: 'strap' }));
        animGroup.add(makeMesh('trophy_crown_arch', archGeo, matTrim));
        archGeo.dispose();

        const starPts = [];
        const rStarOut = 0.044 * S, rStarIn = 0.019 * S;
        for (let i = 0; i < 10; i++) {
            const a = (i * Math.PI) / 5 + Math.PI * 0.5;
            const rad = i % 2 === 0 ? rStarOut : rStarIn;
            starPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
        }
        const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.014 * S, 0.0035 * S, { bevelSegments: 2 }));
        const starY = L.cupTopY + 0.076 * S;
        const starMesh = makeMesh('trophy_crown_star', starGeo, matTrim);
        starMesh.position.set(0, starY, 0);
        animGroup.add(markNamedPart(starMesh));
        starGeo.dispose();

        const crownGemRaw = new THREE.OctahedronGeometry(0.012 * S, 0);
        const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(crownGemRaw));
        const crownGem = makeMesh('trophy_crown_gem', crownGemGeo, matGem, false);
        crownGem.position.set(0, starY, 0.008 * S);
        animGroup.add(crownGem);
        crownGemGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.cupMidY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_trophy_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}