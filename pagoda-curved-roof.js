// Asset: pagoda_curved_roof | Pack: ancient_china | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi East Asian pagoda pavilion with sweeping concave curved eaves, dougong brackets, gilded baoding spire, and asymmetric eave lantern + plinth brazier.
// Rig: static_diorama | Sockets: front_entry, roof_mount, wall_mount | Colliders: architecture box

export const meta = {
    id: 'pagoda_curved_roof',
    name: 'Pagoda Curved Roof',
    pack: 'ancient_china',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['pagoda', 'curved_roof', 'pavilion', 'ancient_china', 'east_asian', 'architecture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_jade', options: ['imperial_jade', 'vermilion_gold', 'celadon_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.0, step: 0.3 },
        roofTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        hasLanternAndFinials: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Jade Pagoda', values: { colorway: 'imperial_jade', accentColor: '', footprintWidth: 4.4, roofTiers: 2, hasLanternAndFinials: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Garden Shrine Pavilion', values: { colorway: 'celadon_slate', accentColor: '', footprintWidth: 3.8, roofTiers: 1, hasLanternAndFinials: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Vermilion Pagoda', values: { colorway: 'vermilion_gold', accentColor: '', footprintWidth: 5.0, roofTiers: 2, hasLanternAndFinials: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Festival Night', values: { colorway: 'imperial_jade', accentColor: '#FF9E2C', footprintWidth: 4.7, roofTiers: 2, hasLanternAndFinials: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Single-Tier Tea Hall', values: { colorway: 'vermilion_gold', accentColor: '#FF9E2C', footprintWidth: 4.1, roofTiers: 1, hasLanternAndFinials: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['stone_guardian_lion', 'imperial_arch_gate', 'wooden_tea_bridge', 'bamboo_courtyard_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_jade', 'vermilion_gold', 'celadon_slate'], 'imperial_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.8, 5.0, 4.4);
    const roofTiers = clampInt(options.roofTiers, 1, 2, 2);
    const hasLanternAndFinials = options.hasLanternAndFinials !== undefined ? Boolean(options.hasLanternAndFinials) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofTiers, hasLanternAndFinials, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        imperial_jade: { roof: '#2A7A68', lacquer: '#B83232', plaster: '#F2E7D3', trim: '#6B4226', stone: '#7C848E', brass: '#D8A848', glow: '#FF9E2C' },
        vermilion_gold: { roof: '#C88E28', lacquer: '#A82628', plaster: '#F5EAD6', trim: '#5B351E', stone: '#767D86', brass: '#E2B852', glow: '#FFAE38' },
        celadon_slate: { roof: '#3D5C6E', lacquer: '#8E3832', plaster: '#EAE3D5', trim: '#5E3D28', stone: '#707982', brass: '#CFA04A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_jade;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        roofTiers,
        hasLanternAndFinials: hasLanternAndFinials ? 1 : 0,
        plinthW: (footprintWidth + 1.15) * S,
        plinthH: 0.28 * S,
        plinthD: 4.95 * S,
        collarH: 0.14 * S,
        wallW: footprintWidth * S,
        wallH: 2.38 * S,
        wallD: 3.65 * S,
        rCol: 0.14 * S,
        roofW: (footprintWidth + 1.35) * S,
        roofD: 4.95 * S,
        pitchH: 1.52 * S,
        roofThick: 0.16 * S,
        roofSag: Math.max(0.14, roleProfile.roofSag || 0.14) * S,
        upWallW: footprintWidth * 0.64 * S,
        upWallH: 1.46 * S,
        upWallD: 2.36 * S,
        upRoofW: (footprintWidth * 0.64 + 1.12) * S,
        upRoofD: 3.48 * S,
        upPitchH: 1.32 * S,
        upRoofSag: 0.16 * S,
        rFinial: 0.16 * S,
        spireH: 0.92 * S
    });

    const matStone = makeMat('mat_pagoda_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matPlaster = makeMat('mat_pagoda_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.84, metalness: 0.02 });
    const matTrim = makeMat('mat_pagoda_trim', 'wood_natural', { color: pal.trim, roughness: 0.72, metalness: 0.03 });
    const matLacquer = makeMat('mat_pagoda_lacquer', 'secondary_trim', { color: pal.lacquer, roughness: 0.46, metalness: 0.05, microKind: 'wood' });
    const matRoof = makeMat('mat_pagoda_roof', 'primary_surface', { color: pal.roof, roughness: 0.34, metalness: 0.08, microKind: 'roof_tiles' });
    const matBrass = makeMat('mat_pagoda_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_pagoda_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_jade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pagoda_roof) matByName.mat_pagoda_roof.color.set(p.roof);
        if (matByName.mat_pagoda_lacquer) matByName.mat_pagoda_lacquer.color.set(p.lacquer);
        if (matByName.mat_pagoda_plaster) matByName.mat_pagoda_plaster.color.set(p.plaster);
        if (matByName.mat_pagoda_trim) matByName.mat_pagoda_trim.color.set(p.trim);
        if (matByName.mat_pagoda_brass) matByName.mat_pagoda_brass.color.set(p.brass);
        if (matByName.mat_pagoda_glow) {
            matByName.mat_pagoda_glow.color.set(g);
            setDayEmissive(matByName.mat_pagoda_glow, g, 0.22);
            setNightEmissive(matByName.mat_pagoda_glow, g, 1.48);
        }
    });

    // 1. Stepped Stone Plinth & Approach Stairs
    const plinth = markNamedPart(makeMesh('pagoda_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, 2.45), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const collarW = L.plinthW - 0.24 * S;
    const collarD = L.plinthD - 0.24 * S;
    const plinthCollar = markNamedPart(makeMesh('pagoda_plinth_collar', makeRoundedBox(collarW, L.collarH, collarD, 0.04 * S, 2, 2.45), matStone));
    plinthCollar.position.set(0, L.plinthH + L.collarH * 0.5 - 0.01 * S, 0);
    animGroup.add(plinthCollar);

    const deckY = L.plinthH + L.collarH - 0.01 * S;
    const stepW = 1.56 * S;
    const stepLow = makeMesh('pagoda_step_lower', makeRoundedBox(stepW, L.plinthH * 0.52, 0.42 * S, 0.03 * S, 2, 2.5), matStone);
    stepLow.position.set(0, L.plinthH * 0.26, L.plinthD * 0.5 + 0.16 * S);
    const stepHigh = makeMesh('pagoda_step_upper', makeRoundedBox(stepW - 0.14 * S, L.plinthH + L.collarH * 0.45, 0.28 * S, 0.03 * S, 2, 2.5), matStone);
    stepHigh.position.set(0, (L.plinthH + L.collarH * 0.45) * 0.5, L.plinthD * 0.5 - 0.08 * S);
    animGroup.add(stepLow, stepHigh);

    const curbGeo = makeRoundedBox(0.18 * S, L.plinthH + L.collarH * 0.65, 0.64 * S, 0.03 * S, 2, 2.5);
    for (const sgn of [-1, 1]) {
        const curb = makeMesh(`pagoda_step_curb_${sgn > 0 ? 'l' : 'r'}`, curbGeo, matStone);
        curb.position.set(sgn * (stepW * 0.5 + 0.08 * S), (L.plinthH + L.collarH * 0.65) * 0.5, L.plinthD * 0.5 + 0.04 * S);
        animGroup.add(curb);
    }
    curbGeo.dispose();

    // 2. Lower Pavilion Core, Tapered Walls, Lacquered Columns & Dougong Brackets
    const wallBaseY = deckY - 0.02 * S;
    const wallMesh = markNamedPart(makeMesh('pagoda_core_wall', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.05 * S, 2, 2.45, 0.94), matPlaster));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const dadoMesh = makeMesh('pagoda_stone_dado', makeRoundedBox(L.wallW + 0.08 * S, 0.44 * S, L.wallD + 0.08 * S, 0.04 * S, 2, 2.5), matStone);
    dadoMesh.position.set(0, wallBaseY + 0.22 * S, 0);
    animGroup.add(dadoMesh);

    const colGeo = makeLatheProfile([
        [0, 0], [L.rCol * 1.06, 0], [L.rCol * 1.02, 0.12 * S],
        [L.rCol * 0.96, L.wallH * 0.55], [L.rCol * 0.88, L.wallH + 0.06 * S], [0, L.wallH + 0.06 * S]
    ], 14);
    const colBaseGeo = makeLatheProfile([
        [0, 0], [L.rCol * 1.55, 0], [L.rCol * 1.48, 0.14 * S],
        [L.rCol * 1.24, 0.24 * S], [0, 0.24 * S]
    ], 12);
    const dougongLowGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.16 * S, 0.46 * S, 0.025 * S, 2, 2.5));
    const dougongTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.15 * S, 0.68 * S, 0.025 * S, 2, 2.5));

    const colX = L.wallW * 0.5 + 0.04 * S;
    const colZ = L.wallD * 0.5 + 0.04 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cb = makeMesh(`pagoda_col_base_${tag}`, colBaseGeo, matStone);
            cb.position.set(sx * colX, deckY - 0.01 * S, sz * colZ);
            const col = makeMesh(`pagoda_col_${tag}`, colGeo, matLacquer);
            col.position.set(sx * colX, deckY + 0.10 * S, sz * colZ);
            const dg1 = makeMesh(`pagoda_dougong_low_${tag}`, dougongLowGeo, matTrim);
            dg1.position.set(sx * colX, wallBaseY + L.wallH - 0.18 * S, sz * colZ);
            const dg2 = makeMesh(`pagoda_dougong_top_${tag}`, dougongTopGeo, matLacquer);
            dg2.position.set(sx * colX, wallBaseY + L.wallH - 0.04 * S, sz * colZ);
            animGroup.add(cb, col, dg1, dg2);
        }
    }
    colGeo.dispose(); colBaseGeo.dispose(); dougongLowGeo.dispose(); dougongTopGeo.dispose();

    const beamFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(colX * 2 + 0.34 * S, 0.22 * S, 0.22 * S, 0.03 * S, 2, 2.5));
    const beamLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.20 * S, colZ * 2 + 0.32 * S, 0.03 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const bf = makeMesh(`pagoda_lintel_${sz > 0 ? 'f' : 'b'}`, beamFBGeo, matTrim);
        bf.position.set(0, wallBaseY + L.wallH - 0.14 * S, sz * colZ);
        animGroup.add(bf);
    }
    for (const sx of [-1, 1]) {
        const bs = makeMesh(`pagoda_lintel_${sx > 0 ? 'l' : 'r'}`, beamLRGeo, matTrim);
        bs.position.set(sx * colX, wallBaseY + L.wallH - 0.16 * S, 0);
        animGroup.add(bs);
    }
    beamFBGeo.dispose(); beamLRGeo.dispose();

    // Recessed Front Shoji Doorway + 3-Side Lattice Windows
    const doorFrame = markNamedPart(makeMesh('pagoda_front_door', makeRecessedPanel(1.24 * S, 1.72 * S, 0.26 * S, 0.11 * S, 0.18 * S, 0.02 * S), matTrim));
    doorFrame.position.set(0, wallBaseY + 0.88 * S, L.wallD * 0.5 + 0.04 * S);
    const doorShoji = makeMesh('pagoda_door_shoji', makeRoundedBox(0.98 * S, 1.48 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    doorShoji.position.set(0, wallBaseY + 0.88 * S, L.wallD * 0.5 + 0.03 * S);
    animGroup.add(doorFrame, doorShoji);

    const winFrameGeo = makeRecessedPanel(0.96 * S, 0.92 * S, 0.18 * S, 0.09 * S, 0.11 * S, 0.016 * S);
    const winGlowGeo = makeRoundedBox(0.74 * S, 0.70 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winY = wallBaseY + 1.38 * S;
    const taperAtWin = 1 - 0.06 * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * 0.06, L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * 0.06, L.wallH);
    for (const [tag, wx, wz, ry, tilt] of [
        ['b', 0, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        ['l', L.wallW * 0.5 * taperAtWin + 0.02 * S, 0, Math.PI * 0.5, -slopeX],
        ['r', -(L.wallW * 0.5 * taperAtWin + 0.02 * S), 0, -Math.PI * 0.5, -slopeX]
    ]) {
        const wf = makeMesh(`pagoda_win_frame_${tag}`, winFrameGeo, matTrim);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`pagoda_win_glow_${tag}`, winGlowGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.018 * S, winY, wz + Math.cos(ry) * 0.018 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        animGroup.add(wf, wg);
    }
    winFrameGeo.dispose(); winGlowGeo.dispose();

    // Helper to build a sweeping curved pagoda roof tier with gables, ridge beam & 4 upturned hip ribs
    const buildCurvedRoofTier = (prefix, baseY, rW, rPitchH, rD, rThick, rSag, gWallW, gWallD) => {
        const roofMesh = markNamedPart(makeMesh(`${prefix}_flared_roof`, makeFlaredRoof(rW, rPitchH, rD, rThick, rSag, { ridgeAxis: 'x' }), matRoof));
        roofMesh.position.set(0, baseY, 0);
        animGroup.add(roofMesh);

        const gHalfD = gWallD * 0.47;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(gWallW * 0.47, gz, rW, rPitchH, rD, rSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const gb = makeMesh(`${prefix}_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
            gb.position.set(sgn * (gWallW * 0.45), baseY, 0);
            animGroup.add(gb);
        }
        gableGeo.dispose();

        const ridgeLen = rW * 0.78;
        const ridgeTopY = baseY + rPitchH + 0.05 * S;
        const ridgeMesh = makeMesh(`${prefix}_ridge_beam`, bakeConvexEdgeHighlight(makeRoundedBox(ridgeLen, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matTrim);
        ridgeMesh.position.set(0, ridgeTopY, 0);
        animGroup.add(ridgeMesh);

        // 4 Swept Upturned Corner Hip Ribs hugging the flared roof surface and curling up at the eave corners
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const pts = [];
                const xStart = sx * (ridgeLen * 0.44);
                const xEnd = sx * (rW * 0.5 + 0.14 * S);
                const zEnd = sz * (rD * 0.5 + 0.14 * S);
                for (let i = 0; i <= 6; i++) {
                    const t = i / 6;
                    const px = xStart + (xEnd - xStart) * t;
                    const pz = zEnd * t;
                    const clampedX = Math.max(-rW * 0.495, Math.min(rW * 0.495, px));
                    const clampedZ = Math.max(-rD * 0.495, Math.min(rD * 0.495, pz));
                    const surfY = evalFlaredRoofY(clampedX, clampedZ, rW, rPitchH, rD, rSag, 'x');
                    const curlLift = t > 0.72 ? Math.pow((t - 0.72) / 0.28, 1.8) * 0.34 * S : 0;
                    pts.push([px, baseY + surfY + 0.05 * S + curlLift, pz]);
                }
                const hipGeo = makeTaperedTube(pts, [0.095 * S, 0.08 * S, 0.068 * S, 0.058 * S, 0.05 * S, 0.042 * S, 0.032 * S], 14, 8, { profile: 'round', capEnds: true });
                const hipMesh = makeMesh(`${prefix}_hip_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, hipGeo, matBrass);
                animGroup.add(hipMesh);
            }
        }
        return { roofMesh, ridgeTopY, ridgeLen };
    };

    // 3. Tier 1 Primary Curved Roof
    const lowerRoofBaseY = wallBaseY + L.wallH - 0.05 * S;
    const lowerTier = buildCurvedRoofTier('pagoda_tier1', lowerRoofBaseY, L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, L.wallW, L.wallD);

    let topRidgeY = lowerTier.ridgeTopY;
    let topRidgeLen = lowerTier.ridgeLen;

    // 4. Optional Tier 2 Upper Pagoda Story & Curved Roof
    if (roofTiers >= 2) {
        const upBaseY = lowerRoofBaseY + L.pitchH * 0.62;
        const upDeck = makeMesh('pagoda_upper_deck', makeRoundedBox(L.upWallW + 0.34 * S, 0.18 * S, L.upWallD + 0.34 * S, 0.04 * S, 2, 2.5), matTrim);
        upDeck.position.set(0, upBaseY, 0);
        animGroup.add(upDeck);

        const upWall = markNamedPart(makeMesh('pagoda_upper_core', makeRoundedBox(L.upWallW, L.upWallH, L.upWallD, 0.04 * S, 2, 2.45, 0.93), matPlaster));
        upWall.position.set(0, upBaseY + L.upWallH * 0.5, 0);
        animGroup.add(upWall);

        const upColGeo = makeLatheProfile([
            [0, 0], [0.105 * S, 0], [0.095 * S, L.upWallH + 0.04 * S], [0, L.upWallH + 0.04 * S]
        ], 10);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const uc = makeMesh(`pagoda_up_col_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, upColGeo, matLacquer);
                uc.position.set(sx * (L.upWallW * 0.5 + 0.02 * S), upBaseY, sz * (L.upWallD * 0.5 + 0.02 * S));
                animGroup.add(uc);
            }
        }
        upColGeo.dispose();

        const upWinFrameGeo = makeRecessedPanel(0.76 * S, 0.68 * S, 0.16 * S, 0.07 * S, 0.09 * S, 0.014 * S);
        const upWinGlowGeo = makeRoundedBox(0.56 * S, 0.50 * S, 0.04 * S, 0.01 * S, 1, 2.6);
        const upWinY = upBaseY + L.upWallH * 0.52;
        for (const [tag, sz, ry] of [['f', 1, 0], ['b', -1, Math.PI]]) {
            const uwf = makeMesh(`pagoda_up_win_${tag}`, upWinFrameGeo, matTrim);
            uwf.position.set(0, upWinY, sz * (L.upWallD * 0.49 + 0.02 * S));
            uwf.rotation.y = ry;
            const uwg = makeMesh(`pagoda_up_glow_${tag}`, upWinGlowGeo, matGlow, false);
            uwg.position.set(0, upWinY, sz * (L.upWallD * 0.49 + 0.03 * S));
            uwg.rotation.y = ry;
            animGroup.add(uwf, uwg);
        }
        upWinFrameGeo.dispose(); upWinGlowGeo.dispose();

        const upRoofBaseY = upBaseY + L.upWallH - 0.04 * S;
        const upperTier = buildCurvedRoofTier('pagoda_tier2', upRoofBaseY, L.upRoofW, L.upPitchH, L.upRoofD, L.roofThick * 0.88, L.upRoofSag, L.upWallW, L.upWallD);
        topRidgeY = upperTier.ridgeTopY;
        topRidgeLen = upperTier.ridgeLen;
    }

    // 5. Gilded Baoding Spire Finial on Top Ridge
    const spireGeo = makeLatheProfile([
        [0, 0], [L.rFinial * 1.15, 0], [L.rFinial * 0.95, 0.12 * S],
        [L.rFinial * 0.55, 0.22 * S], [L.rFinial * 0.85, 0.36 * S],
        [L.rFinial * 0.42, 0.52 * S], [L.rFinial * 0.62, 0.64 * S],
        [L.rFinial * 0.18, 0.78 * S], [0.02 * S, L.spireH], [0, L.spireH]
    ], 14);
    const spireMesh = markNamedPart(makeMesh('pagoda_baoding_spire', spireGeo, matBrass));
    spireMesh.position.set(0, topRidgeY + 0.04 * S, 0);
    animGroup.add(spireMesh);

    // 6. 512px Civilization Motif Decals (Wadang Medallion + Imperial Lintel Plaque)
    const wadangMat = makeCanvasDecal('mat_pagoda_wadang', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', { bgColor: pal.lacquer, primaryColor: pal.brass, accentColor: pal.roof });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22, clipCircle: true });

    const plaqueMat = makeCanvasDecal('mat_pagoda_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B1810';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 18;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 124px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('天 閣', w * 0.5, h * 0.52, w - 84);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.25 });

    const plaqueBoard = markNamedPart(makeMesh('pagoda_lintel_plaque', makeRoundedBox(1.12 * S, 0.44 * S, 0.10 * S, 0.02 * S, 2, 2.5), matTrim));
    plaqueBoard.position.set(0, wallBaseY + L.wallH - 0.36 * S, L.wallD * 0.5 + 0.16 * S);
    animGroup.add(plaqueBoard);
    mountSurfaceDecal('pagoda_plaque_face', plaqueBoard, plaqueMat, [0.98 * S, 0.36 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });

    const medallionHostGeo = makeLatheProfile([[0, 0], [0.22 * S, 0], [0.22 * S, 0.06 * S], [0, 0.06 * S]], 16);
    for (const sx of [-1, 1]) {
        const med = makeMesh(`pagoda_wadang_disc_${sx > 0 ? 'l' : 'r'}`, medallionHostGeo, matLacquer);
        med.position.set(sx * (L.wallW * 0.34), wallBaseY + L.wallH - 0.14 * S, colZ + 0.11 * S);
        med.rotation.x = Math.PI * 0.5;
        animGroup.add(med);
        mountSurfaceDecal(`pagoda_wadang_decal_${sx > 0 ? 'l' : 'r'}`, med, wadangMat, [0.38 * S, 0.38 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup });
    }
    medallionHostGeo.dispose();

    // 7. Hero Asymmetric Accents: Ridge Chiwen Finials, Hanging Eave Lantern & Plinth Incense Brazier
    if (hasLanternAndFinials) {
        const chiwenPts = [
            [-0.14 * S, 0], [0.14 * S, 0], [0.18 * S, 0.22 * S],
            [0.08 * S, 0.44 * S], [-0.08 * S, 0.36 * S], [-0.14 * S, 0.18 * S]
        ];
        const chiwenGeo = makeBeveledExtrude(chiwenPts, 0.16 * S, 0.025 * S, { axis: 'z', cornerRadius: 0.02 * S });
        for (const sx of [-1, 1]) {
            const cw = makeMesh(`pagoda_chiwen_${sx > 0 ? 'l' : 'r'}`, chiwenGeo, matBrass);
            cw.position.set(sx * (topRidgeLen * 0.46), topRidgeY + 0.06 * S, 0);
            if (sx < 0) cw.rotation.y = Math.PI;
            animGroup.add(cw);
        }
        chiwenGeo.dispose();

        // Asymmetric Hanging Paper Lantern on Front-Left (+X, +Z) Eave Corner
        const lanX = colX + 0.22 * S;
        const lanZ = colZ + 0.22 * S;
        const lanAnchorY = wallBaseY + L.wallH - 0.10 * S;
        makeStrutBetween('pagoda_lantern_arm', [colX, lanAnchorY, colZ], [lanX, lanAnchorY, lanZ], 0.024 * S, matBrass, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('pagoda_lantern_cord', [lanX, lanAnchorY, lanZ], [lanX, lanAnchorY - 0.32 * S, lanZ], 0.014 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

        const lanBodyGeo = makeLatheProfile([
            [0, 0], [0.12 * S, 0.02 * S], [0.22 * S, 0.14 * S],
            [0.24 * S, 0.26 * S], [0.21 * S, 0.38 * S], [0.12 * S, 0.46 * S], [0, 0.48 * S]
        ], 14);
        const lanBody = markNamedPart(makeMesh('pagoda_eave_lantern', lanBodyGeo, matGlow));
        lanBody.position.set(lanX, lanAnchorY - 0.78 * S, lanZ);
        const lanCapTop = makeMesh('pagoda_lantern_cap_top', makeLatheProfile([[0, 0], [0.14 * S, 0], [0.10 * S, 0.06 * S], [0, 0.06 * S]], 12), matBrass);
        lanCapTop.position.set(lanX, lanAnchorY - 0.33 * S, lanZ);
        const lanCapBot = makeMesh('pagoda_lantern_cap_bot', makeLatheProfile([[0, 0], [0.11 * S, 0], [0.13 * S, 0.05 * S], [0, 0.05 * S]], 12), matBrass);
        lanCapBot.position.set(lanX, lanAnchorY - 0.81 * S, lanZ);
        const lanTassel = makeMesh('pagoda_lantern_tassel', makeLatheProfile([[0, 0], [0.045 * S, 0], [0.03 * S, 0.16 * S], [0, 0.20 * S]], 8), matLacquer);
        lanTassel.position.set(lanX, lanAnchorY - 1.00 * S, lanZ);
        animGroup.add(lanBody, lanCapTop, lanCapBot, lanTassel);

        // Asymmetric Stone Incense Brazier Clamped Strictly Inside Front-Right (-X, +Z) Plinth Deck
        const brazierX = -Math.min(collarW * 0.5 - 0.38 * S, colX - 0.05 * S);
        const brazierZ = Math.min(collarD * 0.5 - 0.38 * S, colZ + 0.18 * S);
        const brazierBase = markNamedPart(makeMesh('pagoda_brazier_pedestal', makeLatheProfile([
            [0, 0], [0.26 * S, 0], [0.22 * S, 0.10 * S], [0.14 * S, 0.24 * S],
            [0.28 * S, 0.42 * S], [0.30 * S, 0.58 * S], [0.24 * S, 0.62 * S], [0, 0.62 * S]
        ], 12), matStone));
        brazierBase.position.set(brazierX, deckY - 0.01 * S, brazierZ);
        const brazierEmber = makeMesh('pagoda_brazier_ember', makeLatheProfile([
            [0, 0], [0.18 * S, 0], [0.15 * S, 0.07 * S], [0, 0.09 * S]
        ], 10), matGlow, false);
        brazierEmber.position.set(brazierX, deckY + 0.59 * S, brazierZ);
        animGroup.add(brazierBase, brazierEmber);
    }

    // 8. Standard Sockets & Analytical Collider
    addSocket('front_entry', animGroup, [0, deckY, L.wallD * 0.5 + 0.38 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, topRidgeY + L.spireH + 0.05 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, wallBaseY + L.wallH - 0.36 * S, L.wallD * 0.5 + 0.22 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_pagoda_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}