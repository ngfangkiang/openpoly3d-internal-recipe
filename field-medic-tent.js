// Asset: field_medic_tent | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Miniature vinyl_chibi field hospital tent with flared canvas roof, rolled entrance flaps,
// 512px medical cross insignia, guy-rope stakes, and optional asymmetric field annex.

export const meta = {
    id: 'field_medic_tent',
    name: 'Field Medic Tent',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'tent', 'medic', 'hospital', 'rts_base', 'camp', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_field', options: ['olive_field', 'arctic_relief', 'desert_triage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.3 },
        hasFieldAnnex: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Field Triage', values: { colorway: 'olive_field', accentColor: '', footprintWidth: 4.2, hasFieldAnnex: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Aid Post', values: { colorway: 'olive_field', accentColor: '', footprintWidth: 3.6, hasFieldAnnex: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Arctic Relief Ward', values: { colorway: 'arctic_relief', accentColor: '', footprintWidth: 4.8, hasFieldAnnex: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Triage Shift', values: { colorway: 'desert_triage', accentColor: '#FF9E2C', footprintWidth: 4.5, hasFieldAnnex: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Relief Pavilion', values: { colorway: 'arctic_relief', accentColor: '#2F6FD6', footprintWidth: 4.5, hasFieldAnnex: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['field_supply_crate', 'tactical_watchtower', 'field_comms_bunker', 'field_medic_character'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_field', 'arctic_relief', 'desert_triage'], 'olive_field');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.6, 4.8, 4.2);
    const hasFieldAnnex = options.hasFieldAnnex !== undefined ? Boolean(options.hasFieldAnnex) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasFieldAnnex, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_field: {
            canvas: '#6A7B53', roof: '#566742', skirt: '#3F4B34', timber: '#7E5432',
            plinth: '#757065', cross: '#C93B4B', badge: '#F7F3EA', crate: '#4F6240', glow: '#FF9E2C'
        },
        arctic_relief: {
            canvas: '#E6EEF2', roof: '#D2DFE8', skirt: '#536475', timber: '#7B583D',
            plinth: '#8A96A2', cross: '#D63848', badge: '#FFFFFF', crate: '#426B8A', glow: '#FFAE42'
        },
        desert_triage: {
            canvas: '#D6BE92', roof: '#C2A472', skirt: '#7D6748', timber: '#6E4A2A',
            plinth: '#A38B67', cross: '#C4363E', badge: '#FFF8EB', crate: '#8C7450', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_field;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = clamp(roleProfile && roleProfile.wallTaper ? roleProfile.wallTaper : 0.90, 0.88, 0.94, 0.90);
    const L = strictLayout({
        S,
        hasFieldAnnex: hasFieldAnnex ? 1 : 0,
        plinthW: (footprintWidth + (hasFieldAnnex ? 2.25 : 1.35)) * S,
        plinthH: 0.22 * S,
        plinthD: 4.65 * S,
        wallW: footprintWidth * S,
        wallH: 2.08 * S,
        wallD: 3.16 * S,
        wallTaper,
        roofW: (footprintWidth + 0.72) * S,
        roofD: 3.88 * S,
        pitchH: 1.48 * S,
        roofThick: 0.13 * S,
        roofSag: 0.09 * S,
        entryX: -0.22 * S,
        rPole: 0.068 * S,
        rFlap: 0.105 * S,
        rStake: 0.036 * S,
        rMast: 0.038 * S
    });

    const matPlinth = makeMat('mat_tent_plinth', 'stone_mineral', { color: pal.plinth, roughness: 0.90, metalness: 0.02 });
    const matCanvas = makeMat('mat_tent_canvas', 'primary_surface', { color: pal.canvas, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matRoof = makeMat('mat_tent_roof', 'cloth_accent', { color: pal.roof, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matSkirt = makeMat('mat_tent_skirt', 'secondary_trim', { color: pal.skirt, roughness: 0.72, metalness: 0.04, microKind: 'rubber' });
    const matTimber = makeMat('mat_tent_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matCrate = makeMat('mat_tent_crate', 'secondary_trim', { color: pal.crate, roughness: 0.68, metalness: 0.05, microKind: 'panel_lines' });
    const matCrossWhite = makeMat('mat_medic_badge_white', 'primary_surface', { color: pal.badge, roughness: 0.46, metalness: 0.04 });
    const matCrossRed = makeMat('mat_medic_cross_red', 'cloth_accent', { color: pal.cross, roughness: 0.44, metalness: 0.04 });
    const matMetal = makeMat('mat_tent_metal', 'metal_hardware', { color: '#3E4650', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_tent_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matRope = makeMat('mat_tent_rope', 'cloth_accent', { color: '#C8B088', roughness: 0.82, metalness: 0.02 });
    const matGlow = makeMat('mat_tent_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_field;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tent_plinth) matByName.mat_tent_plinth.color.set(p.plinth);
        if (matByName.mat_tent_canvas) matByName.mat_tent_canvas.color.set(p.canvas);
        if (matByName.mat_tent_roof) matByName.mat_tent_roof.color.set(p.roof);
        if (matByName.mat_tent_skirt) matByName.mat_tent_skirt.color.set(p.skirt);
        if (matByName.mat_tent_timber) matByName.mat_tent_timber.color.set(p.timber);
        if (matByName.mat_tent_crate) matByName.mat_tent_crate.color.set(p.crate);
        if (matByName.mat_medic_badge_white) matByName.mat_medic_badge_white.color.set(p.badge);
        if (matByName.mat_medic_cross_red) matByName.mat_medic_cross_red.color.set(p.cross);
        if (matByName.mat_tent_glow) {
            matByName.mat_tent_glow.color.set(g);
            setDayEmissive(matByName.mat_tent_glow, g, 0.24);
            setNightEmissive(matByName.mat_tent_glow, g, 1.50);
        }
    });

    const annexShiftX = hasFieldAnnex ? 0.42 * S : 0;
    const plinth = markNamedPart(makeMesh('tent_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matPlinth));
    plinth.position.set(annexShiftX, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const duckH = 0.09 * S;
    const duckboard = markNamedPart(makeMesh('tent_duckboard', makeRoundedBox(L.wallW + 0.24 * S, duckH, L.wallD + 0.24 * S, 0.025 * S, 2, 2.5), matTimber));
    duckboard.position.set(0, L.plinthH + duckH * 0.5 - 0.012 * S, 0);
    animGroup.add(duckboard);

    const wallBaseY = L.plinthH + duckH - 0.028 * S;
    const wallMesh = markNamedPart(makeMesh('tent_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.08 * S, 2, 2.42, L.wallTaper), matCanvas));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const skirtH = 0.36 * S;
    const mudSkirt = markNamedPart(makeMesh('tent_mud_skirt', makeRoundedBox(L.wallW + 0.09 * S, skirtH, L.wallD + 0.09 * S, 0.04 * S, 2, 2.48, 0.96), matSkirt));
    mudSkirt.position.set(0, wallBaseY + skirtH * 0.5, 0);
    animGroup.add(mudSkirt);

    const poleGeo = makeLatheProfile([
        [0, 0], [L.rPole * 1.15, 0], [L.rPole * 1.15, 0.09 * S], [L.rPole, 0.12 * S],
        [L.rPole * 0.96, L.wallH + 0.04 * S], [0, L.wallH + 0.04 * S]
    ], 10);
    const stakeGeo = makeLatheProfile([
        [0, 0], [L.rStake * 0.72, 0], [L.rStake, 0.16 * S], [L.rStake * 1.28, 0.22 * S], [0, 0.24 * S]
    ], 8);
    const eaveY = wallBaseY + L.wallH - 0.04 * S;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * (L.wallW * 0.485);
            const pz = sz * (L.wallD * 0.485);
            const pole = makeMesh(`tent_corner_pole_${tag}`, poleGeo, matTimber);
            pole.position.set(px, wallBaseY - 0.015 * S, pz);
            animGroup.add(pole);

            const stX = sx * (L.wallW * 0.5 + 0.42 * S);
            const stZ = sz * (L.wallD * 0.5 + 0.40 * S);
            const stake = makeMesh(`tent_stake_${tag}`, stakeGeo, matTimber);
            stake.position.set(stX, L.plinthH - 0.02 * S, stZ);
            stake.rotation.set(sz * 0.22, 0, -sx * 0.22);
            animGroup.add(stake);

            makeStrutBetween(
                `tent_guy_rope_${tag}`,
                [sx * (L.roofW * 0.48), eaveY, sz * (L.roofD * 0.46)],
                [stX, L.plinthH + 0.15 * S, stZ],
                0.014 * S, matRope, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 }
            );
        }
    }
    poleGeo.dispose();
    stakeGeo.dispose();

    const roofBaseY = wallBaseY + L.wallH - 0.07 * S;
    const roofMesh = markNamedPart(makeMesh('tent_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgePole = markNamedPart(makeMesh('tent_ridge_pole', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.22 * S, 0.17 * S, 0.18 * S, 0.04 * S, 2, 2.5)), matTimber));
    ridgePole.position.set(0, roofBaseY + L.pitchH + 0.05 * S, 0);
    animGroup.add(ridgePole);

    const finialGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.076 * S, 0.08 * S], [0.055 * S, 0.14 * S], [0, 0.18 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        const fin = makeMesh(`ridge_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
        fin.position.set(sx * (L.roofW * 0.5 + 0.09 * S), roofBaseY + L.pitchH + 0.05 * S, 0);
        fin.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(fin);
    }
    finialGeo.dispose();

    const gHalfD = L.wallD * 0.455;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.455, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sx of [-1, 1]) {
        const g = makeMesh(`tent_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matCanvas);
        g.position.set(sx * (L.wallW * 0.435), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    const roofVentBase = makeMesh('roof_vent_cowl', makeRoundedBox(0.76 * S, 0.24 * S, 0.52 * S, 0.04 * S, 2, 2.5), matSkirt);
    roofVentBase.position.set(-0.85 * S, roofBaseY + L.pitchH + 0.12 * S, 0);
    const roofVentCap = makeMesh('roof_vent_cap', makeRoundedBox(0.92 * S, 0.10 * S, 0.68 * S, 0.03 * S, 2, 2.5), matRoof);
    roofVentCap.position.set(-0.85 * S, roofBaseY + L.pitchH + 0.25 * S, 0);
    animGroup.add(roofVentBase, roofVentCap);

    const roofSlopeAng = Math.atan2(L.pitchH, L.roofD * 0.5);
    const crossZ = L.roofD * 0.24;
    const crossY = roofBaseY + evalFlaredRoofY(0.35 * S, crossZ, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.055 * S;
    const roofCrossGroup = makeMesh('roof_medevac_pad', makeLatheProfile([
        [0, 0], [0.48 * S, 0], [0.46 * S, 0.05 * S], [0, 0.055 * S]
    ], 16), matCrossWhite);
    roofCrossGroup.position.set(0.35 * S, crossY, crossZ);
    roofCrossGroup.rotation.x = roofSlopeAng;
    animGroup.add(roofCrossGroup);

    const crossBarA = makeMesh('roof_cross_bar_v', makeRoundedBox(0.18 * S, 0.045 * S, 0.58 * S, 0.012 * S, 1, 2.6), matCrossRed);
    crossBarA.position.set(0, 0.052 * S, 0);
    const crossBarB = makeMesh('roof_cross_bar_h', makeRoundedBox(0.58 * S, 0.045 * S, 0.18 * S, 0.012 * S, 1, 2.6), matCrossRed);
    crossBarB.position.set(0, 0.056 * S, 0);
    roofCrossGroup.add(crossBarA, crossBarB);

    const entryW = 1.24 * S;
    const entryH = 1.66 * S;
    const entryFrame = markNamedPart(makeMesh('tent_front_entry', makeRecessedPanel(entryW, entryH, 0.26 * S, 0.10 * S, 0.20 * S, 0.025 * S), matSkirt));
    entryFrame.position.set(L.entryX, wallBaseY + entryH * 0.5, L.wallD * 0.5 + 0.02 * S);
    animGroup.add(entryFrame);

    const entryGlow = makeMesh('tent_entry_interior_glow', makeRoundedBox(entryW - 0.24 * S, entryH - 0.24 * S, 0.05 * S, 0.01 * S, 1, 2.6), matGlow, false);
    entryGlow.position.set(L.entryX, wallBaseY + entryH * 0.5, L.wallD * 0.5 - 0.02 * S);
    animGroup.add(entryGlow);

    const entryStep = makeMesh('tent_entry_step', makeRoundedBox(1.38 * S, 0.07 * S, 0.50 * S, 0.02 * S, 2, 2.5), matTimber);
    entryStep.position.set(L.entryX, L.plinthH + 0.028 * S, L.wallD * 0.5 + 0.34 * S);
    animGroup.add(entryStep);

    const flapGeo = makeLatheProfile([
        [0, 0], [L.rFlap * 0.82, 0], [L.rFlap, 0.12 * S], [L.rFlap * 0.94, entryH * 0.5],
        [L.rFlap * 1.04, entryH - 0.12 * S], [L.rFlap * 0.80, entryH], [0, entryH]
    ], 10);
    const tieGeo = makeRoundedBox(L.rFlap * 2.25, 0.055 * S, L.rFlap * 2.25, 0.015 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const fTag = sx > 0 ? 'l' : 'r';
        const fx = L.entryX + sx * (entryW * 0.5 + 0.05 * S);
        const fz = L.wallD * 0.5 + 0.11 * S;
        const flap = makeMesh(`entry_flap_${fTag}`, flapGeo, matCanvas);
        flap.position.set(fx, wallBaseY + 0.02 * S, fz);
        animGroup.add(flap);

        for (const ty of [0.46 * S, 1.18 * S]) {
            const tie = makeMesh(`flap_tie_${fTag}_${ty > 0.8 * S ? 'top' : 'bot'}`, tieGeo, matBrass);
            tie.position.set(fx, wallBaseY + ty, fz);
            animGroup.add(tie);
        }
    }
    flapGeo.dispose();
    tieGeo.dispose();

    const porchZ = L.wallD * 0.5 + 0.42 * S;
    const porchAwning = markNamedPart(makeMesh('tent_porch_awning', makeRoundedBox(1.76 * S, 0.11 * S, 0.92 * S, 0.03 * S, 2, 2.45), matRoof));
    porchAwning.position.set(L.entryX, wallBaseY + entryH + 0.16 * S, porchZ);
    porchAwning.rotation.x = 0.24;
    animGroup.add(porchAwning);

    for (const sx of [-1, 1]) {
        const px = L.entryX + sx * 0.74 * S;
        const pFrontZ = L.wallD * 0.5 + 0.74 * S;
        makeStrutBetween(
            `porch_pole_${sx > 0 ? 'l' : 'r'}`,
            [px, L.plinthH - 0.01 * S, pFrontZ],
            [px, wallBaseY + entryH + 0.08 * S, pFrontZ],
            0.042 * S, matTimber, { parent: animGroup, embed: 0.025 * S, radialSeg: 8 }
        );
        makeStrutBetween(
            `porch_brace_${sx > 0 ? 'l' : 'r'}`,
            [px, wallBaseY + entryH - 0.18 * S, L.wallD * 0.5],
            [px, wallBaseY + entryH + 0.05 * S, pFrontZ],
            0.030 * S, matTimber, { parent: animGroup, embed: 0.025 * S, radialSeg: 8 }
        );
    }

    const frontPlaque = markNamedPart(makeMesh('medic_front_plaque', makeRoundedBox(0.68 * S, 0.44 * S, 0.08 * S, 0.02 * S, 2, 2.5), matCrossWhite));
    frontPlaque.position.set(L.entryX, wallBaseY + entryH + 0.34 * S, L.wallD * 0.5 + 0.78 * S);
    animGroup.add(frontPlaque);

    const medicBadgeMat = makeCanvasDecal('mat_medic_insignia', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.badge;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.cross;
        ctx2d.lineWidth = w * 0.04;
        ctx2d.strokeRect(w * 0.05, h * 0.05, w * 0.90, h * 0.90);
        const cx = w * 0.5;
        const cy = h * 0.42;
        const armL = w * 0.26;
        const armW = w * 0.10;
        ctx2d.fillStyle = pal.cross;
        ctx2d.fillRect(cx - armW * 0.5, cy - armL * 0.5, armW, armL);
        ctx2d.fillRect(cx - armL * 0.5, cy - armW * 0.5, armL, armW);
        ctx2d.fillStyle = '#2B323B';
        ctx2d.font = `bold ${Math.round(h * 0.16)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('FIELD MEDIC', cx, h * 0.79, w * 0.82);
    }, { width: 512, height: 340, roughness: 0.42, metalness: 0.06, transparent: false });
    mountSurfaceDecal('medic_front_sign_decal', frontPlaque, medicBadgeMat, [0.60 * S, 0.38 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });

    const lanternX = L.entryX + 0.56 * S;
    const lanternZ = L.wallD * 0.5 + 0.62 * S;
    const lanternTopY = wallBaseY + entryH + 0.08 * S;
    makeStrutBetween('entry_lantern_rod', [lanternX, lanternTopY, lanternZ], [lanternX, lanternTopY - 0.20 * S, lanternZ], 0.012 * S, matMetal, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 });
    const lanternCap = makeMesh('entry_lantern_cap', makeRoundedBox(0.18 * S, 0.06 * S, 0.18 * S, 0.018 * S, 1, 2.5), matMetal);
    lanternCap.position.set(lanternX, lanternTopY - 0.20 * S, lanternZ);
    const lanternCore = makeMesh('entry_lantern_glass', makeRoundedBox(0.13 * S, 0.16 * S, 0.13 * S, 0.025 * S, 1, 2.4), matGlow, false);
    lanternCore.position.set(lanternX, lanternTopY - 0.30 * S, lanternZ);
    const lanternBase = makeMesh('entry_lantern_base', makeRoundedBox(0.16 * S, 0.045 * S, 0.16 * S, 0.015 * S, 1, 2.5), matMetal);
    lanternBase.position.set(lanternX, lanternTopY - 0.39 * S, lanternZ);
    animGroup.add(lanternCap, lanternCore, lanternBase);

    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.68 * S, 0.16 * S, 0.07 * S, 0.09 * S, 0.015 * S);
    const winGlowGeo = makeRoundedBox(0.58 * S, 0.50 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winValanceGeo = makeRoundedBox(0.84 * S, 0.14 * S, 0.22 * S, 0.04 * S, 2, 2.4);
    const winMullVGeo = makeRoundedBox(0.045 * S, 0.52 * S, 0.03 * S, 0.008 * S, 1, 2.5);
    const winMullHGeo = makeRoundedBox(0.60 * S, 0.045 * S, 0.03 * S, 0.008 * S, 1, 2.5);

    const winY = wallBaseY + 1.24 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    const winSpecs = [
        [1, 1.08 * S, L.wallD * 0.5 * taperAtWin + 0.015 * S, 0, -slopeZ],
        [2, -0.78 * S, -(L.wallD * 0.5 * taperAtWin + 0.015 * S), Math.PI, -slopeZ],
        [3, L.wallW * 0.5 * taperAtWin + 0.015 * S, -0.18 * S, Math.PI * 0.5, -slopeX],
        [4, -(L.wallW * 0.5 * taperAtWin + 0.015 * S), 0.12 * S, -Math.PI * 0.5, -slopeX]
    ];
    for (const [wi, wx, wz, ry, tilt] of winSpecs) {
        const nx = Math.sin(ry);
        const nz = Math.cos(ry);
        const wf = makeMesh(`tent_win_frame_${wi}`, winFrameGeo, matSkirt);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`tent_win_glow_${wi}`, winGlowGeo, matGlow, false);
        wg.position.set(wx + nx * 0.018 * S, winY, wz + nz * 0.018 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const wmv = makeMesh(`tent_win_mull_v_${wi}`, winMullVGeo, matTimber);
        wmv.position.set(wx + nx * 0.046 * S, winY, wz + nz * 0.046 * S);
        wmv.rotation.set(0, ry, 0);
        wmv.rotateX(tilt);
        const wmh = makeMesh(`tent_win_mull_h_${wi}`, winMullHGeo, matTimber);
        wmh.position.set(wx + nx * 0.056 * S, winY, wz + nz * 0.056 * S);
        wmh.rotation.set(0, ry, 0);
        wmh.rotateX(tilt);
        const wv = makeMesh(`tent_win_valance_${wi}`, winValanceGeo, matRoof);
        wv.position.set(wx + nx * 0.05 * S, winY + 0.36 * S, wz + nz * 0.05 * S);
        wv.rotation.y = ry;
        animGroup.add(wf, wg, wmv, wmh, wv);
    }
    winFrameGeo.dispose();
    winGlowGeo.dispose();
    winValanceGeo.dispose();
    winMullVGeo.dispose();
    winMullHGeo.dispose();

    const rearZ = -(L.wallD * 0.5 * taperAtWin + 0.03 * S);
    const rearVent = markNamedPart(makeMesh('rear_vent_hood', makeRecessedPanel(0.68 * S, 0.46 * S, 0.18 * S, 0.06 * S, 0.10 * S, 0.015 * S), matMetal));
    rearVent.position.set(0.76 * S, wallBaseY + 1.32 * S, rearZ);
    rearVent.rotation.y = Math.PI;
    animGroup.add(rearVent);

    const stretcherZ = -(L.wallD * 0.5 + 0.12 * S);
    const stretcherBed = markNamedPart(makeMesh('rear_stretcher_bed', makeRoundedBox(1.48 * S, 0.36 * S, 0.08 * S, 0.025 * S, 2, 2.4), matCrossWhite));
    stretcherBed.position.set(0.52 * S, wallBaseY + 0.58 * S, stretcherZ);
    animGroup.add(stretcherBed);
    for (const sy of [-0.17 * S, 0.17 * S]) {
        makeStrutBetween(
            `rear_stretcher_rail_${sy > 0 ? 'top' : 'bot'}`,
            [0.52 * S - 0.86 * S, wallBaseY + 0.58 * S + sy, stretcherZ - 0.03 * S],
            [0.52 * S + 0.86 * S, wallBaseY + 0.58 * S + sy, stretcherZ - 0.03 * S],
            0.024 * S, matTimber, { parent: animGroup, embed: 0.01 * S, radialSeg: 8 }
        );
    }
    for (const sx of [-0.52 * S, 0.52 * S]) {
        makeStrutBetween(
            `rear_stretcher_hook_${sx > 0 ? 'l' : 'r'}`,
            [0.52 * S + sx, wallBaseY + 0.58 * S, -L.wallD * 0.48],
            [0.52 * S + sx, wallBaseY + 0.58 * S, stretcherZ - 0.03 * S],
            0.022 * S, matMetal, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 }
        );
    }

    const roundCrossMat = makeCanvasDecal('mat_medic_circle_emblem', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.badge;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.cross;
        ctx2d.lineWidth = w * 0.05;
        ctx2d.stroke();
        const armL = w * 0.46;
        const armW = w * 0.16;
        ctx2d.fillStyle = pal.cross;
        ctx2d.fillRect(w * 0.5 - armW * 0.5, h * 0.5 - armL * 0.5, armW, armL);
        ctx2d.fillRect(w * 0.5 - armL * 0.5, h * 0.5 - armW * 0.5, armL, armW);
    }, { width: 512, height: 512, roughness: 0.44, metalness: 0.05, clipCircle: true });
    mountSurfaceDecal('rear_stretcher_badge', stretcherBed, roundCrossMat, [0.28 * S, 0.28 * S], { face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup });

    const annexNodes = [];
    if (hasFieldAnnex) {
        const annexX = L.wallW * 0.5 + 0.56 * S;
        const crateBase = markNamedPart(makeMesh('annex_crate_base', makeRoundedBox(0.68 * S, 0.46 * S, 0.56 * S, 0.04 * S, 2, 2.5), matCrate));
        crateBase.position.set(annexX, L.plinthH + 0.22 * S, 0.48 * S);
        const crateTop = makeMesh('annex_crate_top', makeRoundedBox(0.52 * S, 0.34 * S, 0.44 * S, 0.035 * S, 2, 2.5), matCrossWhite);
        crateTop.position.set(annexX - 0.04 * S, L.plinthH + 0.60 * S, 0.46 * S);
        crateTop.rotation.y = 0.14;
        const crateLatch = makeMesh('annex_crate_latch', makeRoundedBox(0.14 * S, 0.08 * S, 0.05 * S, 0.01 * S, 1, 2.5), matBrass);
        crateLatch.position.set(annexX - 0.04 * S, L.plinthH + 0.64 * S, 0.46 * S + 0.22 * S);
        animGroup.add(crateBase, crateTop, crateLatch);
        annexNodes.push(crateBase, crateTop);
        mountSurfaceDecal('annex_crate_cross', crateTop, roundCrossMat, [0.24 * S, 0.24 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup });

        const genZ = -0.68 * S;
        const genBody = markNamedPart(makeMesh('annex_generator', makeRoundedBox(0.62 * S, 0.58 * S, 0.72 * S, 0.05 * S, 2, 2.45), matMetal));
        genBody.position.set(annexX, L.plinthH + 0.28 * S, genZ);
        const genGrill = makeMesh('annex_gen_grill', makeRecessedPanel(0.42 * S, 0.30 * S, 0.08 * S, 0.04 * S, 0.05 * S, 0.01 * S), matSkirt);
        genGrill.position.set(annexX + 0.30 * S, L.plinthH + 0.30 * S, genZ);
        genGrill.rotation.y = Math.PI * 0.5;
        const genLed = makeMesh('annex_gen_led', makeRoundedBox(0.08 * S, 0.08 * S, 0.05 * S, 0.02 * S, 1, 2.4), matGlow, false);
        genLed.position.set(annexX, L.plinthH + 0.44 * S, genZ + 0.36 * S);
        animGroup.add(genBody, genGrill, genLed);
        annexNodes.push(genBody);

        const mastX = annexX + 0.12 * S;
        const mastZ = genZ - 0.42 * S;
        const mastH = L.wallH + L.pitchH + 0.45 * S;
        const mastBase = makeMesh('annex_mast_base', makeRoundedBox(0.32 * S, 0.14 * S, 0.32 * S, 0.03 * S, 2, 2.5), matMetal);
        mastBase.position.set(mastX, L.plinthH + 0.06 * S, mastZ);
        const mastPole = markNamedPart(makeMesh('annex_mast_pole', makeLatheProfile([
            [0, 0], [L.rMast * 1.25, 0], [L.rMast, 0.25 * S], [L.rMast * 0.72, mastH], [0, mastH]
        ], 10), matMetal));
        mastPole.position.set(mastX, L.plinthH + 0.08 * S, mastZ);
        const mastBeacon = makeMesh('annex_mast_beacon', makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleY: 1.25 }), matGlow, false);
        mastBeacon.position.set(mastX, L.plinthH + 0.08 * S + mastH + 0.06 * S, mastZ);
        const mastCollar = makeMesh('annex_mast_collar', makeRoundedBox(0.18 * S, 0.08 * S, 0.18 * S, 0.02 * S, 1, 2.5), matBrass);
        mastCollar.position.set(mastX, L.plinthH + 0.08 * S + mastH - 0.02 * S, mastZ);
        animGroup.add(mastBase, mastPole, mastBeacon, mastCollar);
        annexNodes.push(mastPole);

        const flagGeo = makeSubdividedSheet(0.68 * S, 0.38 * S, 0.024 * S, {
            segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.92,
            curveZ: 0.06 * S, pleatAmp: 0.028 * S, pleatCount: 2, centered: true
        });
        const flagMesh = markNamedPart(makeMesh('annex_medic_flag', flagGeo, matCrossWhite));
        flagMesh.position.set(mastX + 0.34 * S, L.plinthH + mastH - 0.26 * S, mastZ);
        animGroup.add(flagMesh);
        mountSurfaceDecal('annex_flag_cross', flagMesh, roundCrossMat, [0.24 * S, 0.24 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.016 * S, parent: animGroup });

        const bagGeo = makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.45, scaleY: 0.62, scaleZ: 0.92 });
        const bagCoords = [
            [L.wallW * 0.5 + 0.24 * S, L.plinthH + 0.10 * S, L.wallD * 0.5 + 0.26 * S, 0.12],
            [L.wallW * 0.5 + 0.66 * S, L.plinthH + 0.10 * S, L.wallD * 0.5 + 0.16 * S, -0.35],
            [L.wallW * 0.5 + 0.45 * S, L.plinthH + 0.28 * S, L.wallD * 0.5 + 0.21 * S, 0.06]
        ];
        for (const [bi, [bx, by, bz, bry]] of bagCoords.entries()) {
            const bag = makeMesh(`annex_sandbag_${bi + 1}`, bagGeo, matSkirt);
            bag.position.set(bx, by, bz);
            bag.rotation.set((rand() - 0.5) * 0.08, bry, (rand() - 0.5) * 0.08);
            animGroup.add(bag);
        }
        bagGeo.dispose();
    }

    addSocket('front_entry', animGroup, [L.entryX, L.plinthH + 0.06 * S, L.wallD * 0.5 + 0.68 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.16 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.entryX + 0.92 * S, wallBaseY + 1.15 * S, L.wallD * 0.5 + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinth, wallMesh, roofMesh], { name: 'col_tent_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (hasFieldAnnex && annexNodes.length > 0) {
        addAutoCollider(annexNodes, { name: 'col_tent_annex', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}