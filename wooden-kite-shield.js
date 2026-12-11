// Asset: wooden_kite_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (aegis_shield) | Rig: handheld_showcase | Pivot: grip-center (+Z front, -Z rear straps)

export const meta = {
    id: 'wooden_kite_shield',
    name: 'Wooden Kite Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'blocking_aegis', 'heraldic_emblem'],
    sceneTags: ['shield', 'kite_shield', 'wooden', 'medieval', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'oak', options: ['oak', 'ironwood', 'royal_painted'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldHeight: { type: 'number', group: 'proportion', default: 0.94, min: 0.78, max: 1.12, step: 0.06 },
        shieldWidth: { type: 'number', group: 'proportion', default: 0.56, min: 0.46, max: 0.68, step: 0.04 },
        hasIronReinforcements: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oak Vanguard Kite', values: { woodFinish: 'oak', accentColor: '', shieldHeight: 0.94, shieldWidth: 0.56, hasIronReinforcements: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Timber Kite', values: { woodFinish: 'oak', accentColor: '', shieldHeight: 0.78, shieldWidth: 0.46, hasIronReinforcements: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Royal Bastion Kite', values: { woodFinish: 'royal_painted', accentColor: '#D4A24C', shieldHeight: 1.12, shieldWidth: 0.68, hasIronReinforcements: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runic Ironwood Night', values: { woodFinish: 'ironwood', accentColor: '#00E5FF', shieldHeight: 0.96, shieldWidth: 0.56, hasIronReinforcements: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Broad Heraldic Kite', values: { woodFinish: 'royal_painted', accentColor: '#C93B4B', shieldHeight: 0.88, shieldWidth: 0.64, hasIronReinforcements: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'iron_round_buckler', 'knight_heater_shield', 'medieval_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, registerJoint,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['oak', 'ironwood', 'royal_painted'], 'oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldHeight = clamp(options.shieldHeight, 0.78, 1.12, 0.94);
    const shieldWidth = clamp(options.shieldWidth, 0.46, 0.68, 0.56);
    const hasIronReinforcements = options.hasIronReinforcements !== undefined ? Boolean(options.hasIronReinforcements) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodFinish, accentColor, shieldHeight, shieldWidth, hasIronReinforcements, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: woodFinish === 'royal_painted' ? 'epic' : 'rare' });

    const PALETTES = {
        oak: { wood: '#9C6B3F', woodDark: '#6E4726', iron: '#48505B', brass: '#D4A24C', leather: '#5A3A22', cloth: '#C93B4B', glow: '#FF9E2C' },
        ironwood: { wood: '#5A4638', woodDark: '#3A2C23', iron: '#3A414A', brass: '#B89452', leather: '#442C1C', cloth: '#2F6FD6', glow: '#00E5FF' },
        royal_painted: { wood: '#2F5C9E', woodDark: '#6E4726', iron: '#9AA8B8', brass: '#E0B24C', leather: '#5A3A22', cloth: '#C93B4B', glow: '#FFD166' }
    };
    const pal = PALETTES[woodFinish] || PALETTES.oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const H = shieldHeight * S;
    const W = shieldWidth * S;
    const L = strictLayout({
        S,
        H,
        W,
        halfW: W * 0.5,
        topY: H * 0.40,
        shoulderY: H * 0.18,
        midY: -H * 0.14,
        botY: -H * 0.60,
        bodyThick: 0.044 * S,
        rimThick: 0.064 * S,
        rimWidth: 0.042 * S,
        bodyCenterZ: 0.078 * S,
        bodyBackZ: 0.056 * S,
        bodyFrontZ: 0.100 * S,
        plankThick: 0.014 * S,
        plankFrontZ: 0.114 * S,
        bossY: H * 0.10,
        rBoss: Math.min(W * 0.21, 0.118 * S),
        rGrip: 0.021 * S,
        gripLen: 0.20 * S,
        rRivet: 0.012 * S,
        rRing: 0.020 * S,
        hasIronReinforcements
    });

    const matWood = makeMat('mat_shield_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matWoodDark = makeMat('mat_shield_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matIron = makeMat('mat_shield_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal', weathering: 'subtle' });
    const matBrass = makeMat('mat_shield_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matLeather = makeMat('mat_shield_leather', 'secondary_trim', { color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_shield_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_shield_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shield_wood) matByName.mat_shield_wood.color.set(p.wood);
        if (matByName.mat_shield_wood_dark) matByName.mat_shield_wood_dark.color.set(p.woodDark);
        if (matByName.mat_shield_iron) matByName.mat_shield_iron.color.set(p.iron);
        if (matByName.mat_shield_brass) matByName.mat_shield_brass.color.set(p.brass);
        if (matByName.mat_shield_cloth) matByName.mat_shield_cloth.color.set(p.cloth);
        if (matByName.mat_shield_gem) {
            matByName.mat_shield_gem.color.set(g);
            setDayEmissive(matByName.mat_shield_gem, g, 0.25);
            setNightEmissive(matByName.mat_shield_gem, g, 1.45);
        }
    });

    const evalKiteOutline = (inset = 0) => {
        const hw = Math.max(0.08 * S, L.halfW - inset);
        const ty = L.topY - inset * 0.95;
        const sy = L.shoulderY - inset * 0.25;
        const my = L.midY + inset * 0.15;
        const by = L.botY + inset * 1.35;
        return [
            [0, ty],
            [hw * 0.56, ty - 0.032 * S],
            [hw * 0.94, sy + 0.065 * S],
            [hw, sy],
            [hw * 0.86, my],
            [hw * 0.46, (my + by) * 0.52],
            [0, by],
            [-hw * 0.46, (my + by) * 0.52],
            [-hw * 0.86, my],
            [-hw, sy],
            [-hw * 0.94, sy + 0.065 * S],
            [-hw * 0.56, ty - 0.032 * S]
        ];
    };

    const evalKiteHalfWidthAtY = (y) => {
        if (y >= L.shoulderY) {
            const u = clamp((y - L.shoulderY) / Math.max(0.01, L.topY - L.shoulderY), 0, 1, 0);
            return L.halfW * Math.sqrt(Math.max(0.08, 1 - u * u * 0.82));
        }
        const u = clamp((L.shoulderY - y) / Math.max(0.01, L.shoulderY - L.botY), 0, 1, 0);
        return L.halfW * Math.max(0.06, Math.pow(1 - u, 1.18));
    };

    const bodyPts = evalKiteOutline(L.rimWidth * 0.65);
    const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bodyPts, L.bodyThick, 0.010 * S, {
        axis: 'z', cornerRadius: 0.028 * S, bevelSegments: 2
    }), 0.08);
    const bodyMesh = markNamedPart(makeMesh('shield_wood_body', bodyGeo, matWoodDark));
    bodyMesh.position.set(0, 0, L.bodyCenterZ);
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    const rimOuterPts = evalKiteOutline(0);
    const rimInnerPts = evalKiteOutline(L.rimWidth).slice().reverse();
    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rimOuterPts, L.rimThick, 0.010 * S, {
        axis: 'z', cornerRadius: 0.036 * S, bevelSegments: 2, holes: [rimInnerPts]
    }), 0.14);
    const rimMesh = markNamedPart(makeMesh('shield_iron_rim', rimGeo, matIron));
    rimMesh.position.set(0, 0, L.bodyCenterZ + 0.002 * S);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    const plankCount = 5;
    const usableW = (L.halfW - L.rimWidth * 1.12) * 2;
    const plankGap = 0.007 * S;
    const plankW = (usableW - plankGap * (plankCount - 1)) / plankCount;
    for (let i = 0; i < plankCount; i++) {
        const px = -usableW * 0.5 + plankW * 0.5 + i * (plankW + plankGap);
        const absX = Math.abs(px) + plankW * 0.44;
        const frac = clamp(absX / (L.halfW - L.rimWidth * 0.9), 0, 0.96, 0);
        const pTop = L.topY - L.rimWidth * 1.05 - frac * frac * (L.topY - L.shoulderY) * 0.85;
        const pBot = L.botY + L.rimWidth * 1.65 + frac * (L.shoulderY - L.botY) * 0.72;
        const pH = Math.max(0.18 * S, pTop - pBot);
        const pMidY = (pTop + pBot) * 0.5;
        const pGeo = bakeConvexEdgeHighlight(makeRoundedBox(plankW, pH, L.plankThick, 0.006 * S, 2, 2.35), 0.07);
        const pMat = i % 2 === 0 ? matWood : matWoodDark;
        const plank = makeMesh(`shield_plank_${i + 1}`, pGeo, pMat);
        plank.position.set(px, pMidY, L.bodyFrontZ + L.plankThick * 0.42 + (i % 2 === 0 ? 0.002 * S : 0));
        plank.rotation.z = (rand() - 0.5) * 0.012;
        animGroup.add(plank);
        pGeo.dispose();
    }

    const plateW = L.W * 0.40;
    const plateH = L.H * 0.30;
    const plateY = L.bossY - L.rBoss - plateH * 0.56;
    const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-plateW * 0.5, plateH * 0.48],
        [plateW * 0.5, plateH * 0.48],
        [plateW * 0.46, -plateH * 0.08],
        [0, -plateH * 0.52],
        [-plateW * 0.46, -plateH * 0.08]
    ], 0.014 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.10);
    const heraldicPlate = markNamedPart(makeMesh('shield_heraldic_plate', plateGeo, matWood));
    heraldicPlate.position.set(0, plateY, L.plankFrontZ + 0.006 * S);
    animGroup.add(heraldicPlate);
    plateGeo.dispose();

    const heraldryMat = makeCanvasDecal('mat_shield_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.cloth,
            primaryColor: pal.brass,
            accentColor: '#FFF6E5',
            transparentBg: true
        });
    }, { width: 512, height: 512, roughness: 0.48, metalness: 0.18 });
    mountSurfaceDecal('shield_heraldry_decal', heraldicPlate, heraldryMat, [plateW * 0.74, plateH * 0.74], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', offsetUV: [0, 0.012 * S], parent: animGroup
    });

    const bossFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBoss * 1.18, 0],
        [L.rBoss * 1.18, 0.012 * S],
        [L.rBoss * 0.96, 0.018 * S],
        [L.rBoss * 0.86, 0.022 * S],
        [L.rBoss * 0.64, 0.048 * S],
        [L.rBoss * 0.34, 0.062 * S],
        [0, 0.066 * S]
    ], 18), 0.14);
    const bossMesh = markNamedPart(makeMesh('shield_boss_dome', bossFlangeGeo, matIron));
    bossMesh.rotation.x = Math.PI * 0.5;
    bossMesh.position.set(0, L.bossY, L.plankFrontZ - 0.004 * S);
    animGroup.add(bossMesh);
    bossFlangeGeo.dispose();

    const bossCollarGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rBoss * 0.84, 0.011 * S, 8, 20), 0.14);
    const bossCollar = markNamedPart(makeMesh('shield_boss_collar', bossCollarGeo, matBrass));
    bossCollar.position.set(0, L.bossY, L.plankFrontZ + 0.018 * S);
    animGroup.add(bossCollar);
    bossCollarGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bossY, L.plankFrontZ + 0.056 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    gemGeo.scale(1.0, 1.18, 0.62);
    corePivot.add(makeMesh('shield_boss_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const rMesh = makeMesh(`shield_boss_rivet_${i + 1}`, rivetGeo, matBrass);
        rMesh.position.set(Math.cos(ang) * L.rBoss * 1.04, L.bossY + Math.sin(ang) * L.rBoss * 1.04, L.plankFrontZ + 0.012 * S);
        animGroup.add(rMesh);
    }

    const rimRivetYs = [L.topY - 0.055 * S, L.shoulderY, L.midY, L.botY + 0.14 * S];
    for (let idx = 0; idx < rimRivetYs.length; idx++) {
        const ry = rimRivetYs[idx];
        const rx = evalKiteHalfWidthAtY(ry) - L.rimWidth * 0.48;
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`shield_rim_rivet_${idx + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
            riv.position.set(sx * rx, ry, L.bodyCenterZ + L.rimThick * 0.50);
            animGroup.add(riv);
        }
    }

    if (L.hasIronReinforcements) {
        const bandHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W * 0.86, 0.044 * S, 0.014 * S, 0.006 * S, 2, 2.4), 0.12);
        const bandH = markNamedPart(makeMesh('shield_band_horizontal', bandHGeo, matIron));
        bandH.position.set(0, L.bossY, L.plankFrontZ + 0.002 * S);
        animGroup.add(bandH);
        bandHGeo.dispose();

        const bandVTopH = Math.max(0.10 * S, (L.topY - L.rimWidth) - (L.bossY + L.rBoss * 0.8));
        const bandVTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, bandVTopH, 0.016 * S, 0.006 * S, 2, 2.4), 0.12);
        const bandVTop = makeMesh('shield_band_vertical_top', bandVTopGeo, matIron);
        bandVTop.position.set(0, L.bossY + L.rBoss * 0.8 + bandVTopH * 0.5, L.plankFrontZ + 0.008 * S);
        animGroup.add(bandVTop);
        bandVTopGeo.dispose();

        const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-L.halfW * 0.42, 0], [0, 0.048 * S], [L.halfW * 0.42, 0],
            [L.halfW * 0.30, -0.045 * S], [0, -0.022 * S], [-L.halfW * 0.30, -0.045 * S]
        ], L.rimThick + 0.014 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
        const crownGuard = markNamedPart(makeMesh('shield_crown_guard', crownGeo, matBrass));
        crownGuard.position.set(0, L.topY - 0.018 * S, L.bodyCenterZ + 0.002 * S);
        animGroup.add(crownGuard);
        crownGeo.dispose();

        const chapeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-L.halfW * 0.24, 0.13 * S], [0, 0.08 * S], [L.halfW * 0.24, 0.13 * S],
            [L.halfW * 0.16, 0.02 * S], [0, -0.025 * S], [-L.halfW * 0.16, 0.02 * S]
        ], L.rimThick + 0.016 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
        const tipChape = markNamedPart(makeMesh('shield_tip_chape', chapeGeo, matBrass));
        tipChape.position.set(0, L.botY + 0.012 * S, L.bodyCenterZ + 0.002 * S);
        animGroup.add(tipChape);
        chapeGeo.dispose();

        for (const sx of [-1, 1]) {
            const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.095 * S, L.rimThick + 0.014 * S, 0.010 * S, 2, 2.4), 0.14);
            const bracket = makeMesh(`shield_shoulder_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matBrass);
            bracket.position.set(sx * (L.halfW - 0.018 * S), L.shoulderY + 0.02 * S, L.bodyCenterZ + 0.002 * S);
            bracket.rotation.z = -sx * 0.18;
            animGroup.add(bracket);
            bracketGeo.dispose();
        }
    }

    const battenTopW = evalKiteHalfWidthAtY(L.shoulderY) * 1.62;
    const battenBotW = evalKiteHalfWidthAtY(L.midY - 0.06 * S) * 1.48;
    const battenTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(battenTopW, 0.048 * S, 0.022 * S, 0.006 * S, 2, 2.35), 0.07);
    const battenTop = markNamedPart(makeMesh('shield_rear_batten_top', battenTopGeo, matWoodDark));
    battenTop.position.set(0, L.shoulderY - 0.02 * S, L.bodyBackZ - 0.006 * S);
    animGroup.add(battenTop);
    battenTopGeo.dispose();

    const battenBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(battenBotW, 0.048 * S, 0.022 * S, 0.006 * S, 2, 2.35), 0.07);
    const battenBot = markNamedPart(makeMesh('shield_rear_batten_bot', battenBotGeo, matWoodDark));
    battenBot.position.set(0, L.midY - 0.06 * S, L.bodyBackZ - 0.006 * S);
    animGroup.add(battenBot);
    battenBotGeo.dispose();

    const armPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.28 * S, 0.026 * S, 0.012 * S, 2, 2.45), 0.05);
    const armPad = markNamedPart(makeMesh('shield_rear_arm_pad', armPadGeo, matLeather));
    armPad.position.set(-0.02 * S, -0.04 * S, L.bodyBackZ - 0.012 * S);
    animGroup.add(armPad);
    armPadGeo.dispose();

    const gripHalf = L.gripLen * 0.5;
    const gripCoreGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -gripHalf],
        [L.rGrip * 1.18, -gripHalf],
        [L.rGrip * 1.12, -gripHalf + 0.022 * S],
        [L.rGrip * 0.94, -gripHalf * 0.45],
        [L.rGrip * 1.06, 0],
        [L.rGrip * 0.94, gripHalf * 0.45],
        [L.rGrip * 1.12, gripHalf - 0.022 * S],
        [L.rGrip * 1.18, gripHalf],
        [0, gripHalf]
    ], 14), 0.08);
    const gripMesh = markNamedPart(makeMesh('shield_rear_grip_bar', gripCoreGeo, matWood));
    gripMesh.position.set(0, 0, 0);
    animGroup.add(gripMesh);
    gripCoreGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(() => L.rGrip * 1.02, -gripHalf * 0.76, gripHalf * 0.76, {
        turns: 5, samples: 40, thickness: 0.0045 * S, width: 0.018 * S, profile: 'strap'
    });
    const gripWrap = makeMesh('shield_grip_leather_wrap', wrapGeo, matLeather);
    gripWrap.position.set(0, 0, 0);
    animGroup.add(gripWrap);
    wrapGeo.dispose();

    for (const sy of [-1, 1]) {
        const yB = sy * (gripHalf - 0.010 * S);
        const brGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, L.bodyCenterZ + 0.012 * S, 0.008 * S, 2, 2.4), 0.12);
        const br = makeMesh(`shield_grip_bracket_${sy > 0 ? 'top' : 'bot'}`, brGeo, matIron);
        br.position.set(0, yB, L.bodyCenterZ * 0.46);
        animGroup.add(br);
        brGeo.dispose();

        const capRiv = makeMesh(`shield_grip_rivet_${sy > 0 ? 'top' : 'bot'}`, rivetGeo, matBrass);
        capRiv.position.set(0, yB, -L.rGrip * 0.85);
        animGroup.add(capRiv);
    }

    const strapY = -0.15 * S;
    const strapSpanX = 0.095 * S;
    const strapGeo = makeTaperedTube([
        [-strapSpanX, strapY, L.bodyBackZ + 0.004 * S],
        [-strapSpanX * 0.82, strapY, -0.028 * S],
        [0, strapY - 0.010 * S, -0.056 * S],
        [strapSpanX * 0.82, strapY, -0.028 * S],
        [strapSpanX, strapY, L.bodyBackZ + 0.004 * S]
    ], 0.016 * S, 18, 8, { profile: 'strap', aspect: 0.28, normalHint: [0, 1, 0] });
    const armStrap = markNamedPart(makeMesh('shield_forearm_strap', strapGeo, matLeather));
    animGroup.add(armStrap);
    strapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.042 * S, 0.014 * S, 0.006 * S, 2, 2.4), 0.14);
    const strapBuckle = markNamedPart(makeMesh('shield_strap_buckle', buckleGeo, matBrass));
    strapBuckle.position.set(0.032 * S, strapY - 0.006 * S, -0.052 * S);
    strapBuckle.rotation.y = 0.34;
    animGroup.add(strapBuckle);
    buckleGeo.dispose();

    for (const sx of [-1, 1]) {
        const tabGeo = makeRoundedBox(0.036 * S, 0.046 * S, 0.016 * S, 0.006 * S, 2, 2.35);
        const tab = makeMesh(`shield_strap_anchor_${sx > 0 ? 'l' : 'r'}`, tabGeo, matIron);
        tab.position.set(sx * strapSpanX, strapY, L.bodyBackZ - 0.008 * S);
        animGroup.add(tab);
        tabGeo.dispose();
    }

    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0055 * S, 6, 12);
    const lanyardRing = makeMesh('shield_rear_lanyard_ring', ringGeo, matBrass);
    lanyardRing.position.set(battenBotW * 0.36, L.midY - 0.082 * S, L.bodyBackZ - 0.012 * S);
    animGroup.add(lanyardRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [battenBotW * 0.36, L.midY - 0.094 * S, L.bodyBackZ - 0.012 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const tassel = makeSkinnedTube('shield_rear_tassel', [
        [0, 0, 0], [0.010 * S, -0.065 * S, -0.010 * S], [0.016 * S, -0.135 * S, -0.014 * S]
    ], [0.014 * S, 0.020 * S, 0.008 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    rivetGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, L.bossY, L.plankFrontZ + 0.075 * S], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_trail', 'vfx_muzzle'] });
    addAutoCollider(animGroup, { name: 'col_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}