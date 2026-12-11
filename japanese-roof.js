// Asset: japanese_roof | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Standalone Japanese Irimoya (hip-and-gable) timber-bracketed roof with kawara tile ribs, wadang medallions, shachihoko finials, and hanging chochin lantern.
// Strict 1:1 physical space, zeroed rest pose, and 4-view vinyl_chibi diorama craft.

export const meta = {
    id: 'japanese_roof',
    name: 'Japanese Irimoya Roof',
    pack: 'feudal_japan',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['roof', 'japanese', 'feudal_japan', 'irimoya', 'temple', 'architecture', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'charcoal_cypress', options: ['charcoal_cypress', 'vermilion_shrine', 'copper_patina'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        roofSpan: { type: 'number', group: 'proportion', default: 4.6, min: 3.8, max: 5.4, step: 0.4 },
        roofPitch: { type: 'number', group: 'proportion', default: 1.85, min: 1.45, max: 2.25, step: 0.2 },
        hasOrnamentsAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Charcoal Cypress Irimoya', values: { colorway: 'charcoal_cypress', accentColor: '', roofSpan: 4.6, roofPitch: 1.85, hasOrnamentsAndLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Tea-House Roof', values: { colorway: 'charcoal_cypress', accentColor: '', roofSpan: 3.8, roofPitch: 1.45, hasOrnamentsAndLantern: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Vermilion Shrine', values: { colorway: 'vermilion_shrine', accentColor: '', roofSpan: 5.4, roofPitch: 2.25, hasOrnamentsAndLantern: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern-Lit Shrine Roof', values: { colorway: 'vermilion_shrine', accentColor: '#FF9E2C', roofSpan: 4.6, roofPitch: 1.85, hasOrnamentsAndLantern: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Verdigris Copper Pavilion', values: { colorway: 'copper_patina', accentColor: '#FFBE42', roofSpan: 5.0, roofPitch: 1.65, hasOrnamentsAndLantern: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['feudal_shoji_pavilion', 'japanese_stone_lantern', 'torii_shrine_gate', 'wooden_engawa_deck'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeTaperedTube, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['charcoal_cypress', 'vermilion_shrine', 'copper_patina'], 'charcoal_cypress');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const roofSpan = clamp(options.roofSpan, 3.8, 5.4, 4.6);
    const roofPitch = clamp(options.roofPitch, 1.45, 2.25, 1.85);
    const hasOrnamentsAndLantern = options.hasOrnamentsAndLantern !== undefined ? Boolean(options.hasOrnamentsAndLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, roofSpan, roofPitch, hasOrnamentsAndLantern, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        charcoal_cypress: { tile: '#3B4350', ridge: '#4D5666', timber: '#8A5A34', darkTimber: '#52341E', plaster: '#F1E9DA', brass: '#D8A848', glow: '#FF9E2C' },
        vermilion_shrine: { tile: '#333A46', ridge: '#454D5C', timber: '#B93A2F', darkTimber: '#56241F', plaster: '#F5EFE2', brass: '#E2B44B', glow: '#FF9E2C' },
        copper_patina: { tile: '#427E72', ridge: '#32635A', timber: '#68452A', darkTimber: '#422B1A', plaster: '#EDE6D6', brass: '#CFA04A', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.charcoal_cypress;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        roofW: roofSpan * S,
        roofD: (roofSpan * 0.78) * S,
        pitchH: roofPitch * S,
        roofThick: 0.17 * S,
        roofSag: Math.max(0.12, roleProfile.roofSag || 0.14) * S,
        frameW: (roofSpan - 1.12) * S,
        frameD: (roofSpan * 0.78 - 1.04) * S,
        beamH: 0.28 * S,
        beamThick: 0.24 * S,
        bracketH: 0.30 * S,
        roofBaseY: 0.50 * S,
        ridgeLen: (roofSpan - 0.56) * S,
        ridgeBaseH: 0.18 * S,
        ridgeMidH: 0.14 * S,
        ridgeCapH: 0.11 * S,
        ridgeTopY: (0.50 + roofPitch + 0.42) * S,
        rKawara: 0.052 * S,
        rHip: 0.068 * S,
        rLantern: 0.17 * S,
        lanternH: 0.44 * S
    });

    const matTile = makeMat('mat_roof_kawara', 'primary_surface', {
        color: pal.tile, roughness: 0.52, metalness: 0.08, microKind: 'roof_tiles'
    });
    const matRidge = makeMat('mat_roof_ridge', 'secondary_trim', {
        color: pal.ridge, roughness: 0.44, metalness: 0.10, microKind: 'roof_tiles'
    });
    const matTimber = makeMat('mat_roof_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.72, metalness: 0.02
    });
    const matTimberDark = makeMat('mat_roof_beam_dark', 'wood_natural', {
        color: pal.darkTimber, roughness: 0.78, metalness: 0.02
    });
    const matPlaster = makeMat('mat_roof_gable_plaster', 'stone_mineral', {
        color: pal.plaster, roughness: 0.88, metalness: 0.02
    });
    const matBrass = makeMat('mat_roof_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_roof_iron', 'metal_hardware', {
        color: '#343A44', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matLantern = makeMat('mat_roof_lantern_glow', 'emissive_core', {
        color: '#FFF3DA', roughness: 0.36, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const wadangDecalMat = makeCanvasDecal('mat_roof_wadang_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
            bgColor: pal.ridge, primaryColor: pal.brass, accentColor: pal.timber
        });
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.charcoal_cypress;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_roof_kawara) matByName.mat_roof_kawara.color.set(p.tile);
        if (matByName.mat_roof_ridge) matByName.mat_roof_ridge.color.set(p.ridge);
        if (matByName.mat_roof_timber) matByName.mat_roof_timber.color.set(p.timber);
        if (matByName.mat_roof_beam_dark) matByName.mat_roof_beam_dark.color.set(p.darkTimber);
        if (matByName.mat_roof_gable_plaster) matByName.mat_roof_gable_plaster.color.set(p.plaster);
        if (matByName.mat_roof_brass) matByName.mat_roof_brass.color.set(p.brass);
        if (matByName.mat_roof_lantern_glow) {
            setDayEmissive(matByName.mat_roof_lantern_glow, g, 0.20);
            setNightEmissive(matByName.mat_roof_lantern_glow, g, 1.55);
        }
    });

    // 1. Base Timber Tie-Beam Ring (Keta & Hari) grounded cleanly at y = 0
    const beamY = L.beamH * 0.5;
    const frontBackBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.16 * S, L.beamH, L.beamThick, 0.03 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const beam = markNamedPart(makeMesh(`keta_beam_${sz > 0 ? 'front' : 'back'}`, frontBackBeamGeo, matTimber));
        beam.position.set(0, beamY, sz * (L.frameD * 0.5));
        animGroup.add(beam);
    }
    frontBackBeamGeo.dispose();

    const sideBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamThick - 0.02 * S, L.beamH - 0.02 * S, L.frameD - L.beamThick + 0.08 * S, 0.028 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const sBeam = makeMesh(`keta_beam_${sx > 0 ? 'left' : 'right'}`, sideBeamGeo, matTimberDark);
        sBeam.position.set(sx * (L.frameW * 0.5), beamY, 0);
        animGroup.add(sBeam);
    }
    sideBeamGeo.dispose();

    const crossTieGeo = makeRoundedBox(0.16 * S, L.beamH - 0.05 * S, L.frameD - 0.08 * S, 0.022 * S, 1, 2.5);
    for (const sx of [-0.26, 0.26]) {
        const tie = makeMesh(`hari_cross_tie_${sx > 0 ? 'l' : 'r'}`, crossTieGeo, matTimberDark);
        tie.position.set(sx * L.frameW, beamY + 0.01 * S, 0);
        animGroup.add(tie);
    }
    crossTieGeo.dispose();

    const daitoGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.14 * S, 0.32 * S, 0.026 * S, 2, 2.45, 1.18));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const daito = makeMesh(`daito_capital_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, daitoGeo, matTimber);
            daito.position.set(sx * (L.frameW * 0.5), L.beamH + 0.05 * S, sz * (L.frameD * 0.5));
            animGroup.add(daito);
        }
    }
    daitoGeo.dispose();

    // 2. Masugumi / Kumimono Eaves Brackets supporting the sweeping eaves
    const hijikiGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.62 * S, 0.022 * S, 2, 2.5));
    const masuGeo = makeRoundedBox(0.18 * S, 0.11 * S, 0.18 * S, 0.02 * S, 1, 2.5, 1.16);
    const bracketXs = [-0.42, -0.21, 0, 0.21, 0.42];
    for (const sz of [-1, 1]) {
        for (const [bi, fracX] of bracketXs.entries()) {
            const bx = fracX * L.frameW;
            const bz = sz * (L.frameD * 0.5 + 0.12 * S);
            const arm = makeMesh(`masugumi_arm_${sz > 0 ? 'f' : 'b'}_${bi}`, hijikiGeo, matTimber);
            arm.position.set(bx, L.beamH + 0.13 * S, bz);
            const block = makeMesh(`masugumi_block_${sz > 0 ? 'f' : 'b'}_${bi}`, masuGeo, matTimberDark);
            block.position.set(bx, L.beamH + 0.23 * S, sz * (L.frameD * 0.5 + 0.30 * S));
            animGroup.add(arm, block);
        }
    }
    hijikiGeo.dispose();

    const sideHijikiGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.14 * S, 0.14 * S, 0.022 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        for (const [bi, fracZ] of [-0.28, 0.28].entries()) {
            const arm = makeMesh(`masugumi_side_${sx > 0 ? 'l' : 'r'}_${bi}`, sideHijikiGeo, matTimber);
            arm.position.set(sx * (L.frameW * 0.5 + 0.10 * S), L.beamH + 0.13 * S, fracZ * L.frameD);
            const block = makeMesh(`masugumi_side_block_${sx > 0 ? 'l' : 'r'}_${bi}`, masuGeo, matTimberDark);
            block.position.set(sx * (L.frameW * 0.5 + 0.24 * S), L.beamH + 0.23 * S, fracZ * L.frameD);
            animGroup.add(arm, block);
        }
    }
    sideHijikiGeo.dispose();
    masuGeo.dispose();

    // 3. Primary Sweeping Flared Irimoya Roof (ridgeAxis: 'x' for +Z front eaves)
    const roofMesh = markNamedPart(makeMesh(
        'irimoya_flared_roof',
        makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
        matTile
    ));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);

    // 4. Sculpted Kawara Tile Ribs on Front (+Z) & Back (-Z) Slopes
    const ribCount = 9;
    const ribSpanW = L.roofW * 0.84;
    for (const sz of [-1, 1]) {
        for (let i = 0; i < ribCount; i++) {
            const rx = -ribSpanW * 0.5 + (i / (ribCount - 1)) * ribSpanW;
            const pts = [];
            const steps = 6;
            for (let k = 0; k <= steps; k++) {
                const t = k / steps;
                const rz = sz * (0.08 * S + t * (L.roofD * 0.49 - 0.08 * S));
                const ry = L.roofBaseY + evalFlaredRoofY(rx, rz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + L.roofThick * 0.36;
                pts.push([rx, ry, rz]);
            }
            const ribGeo = makeTaperedTube(pts, [L.rKawara * 0.92, L.rKawara * 1.06], 8, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
            const rib = makeMesh(`kawara_rib_${sz > 0 ? 'f' : 'b'}_${i}`, ribGeo, matTile);
            animGroup.add(rib);
        }
    }

    // 5. Four Sweeping Corner Hip Ridges (Kudari-mune)
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const hipPts = [];
            for (let k = 0; k <= 6; k++) {
                const t = k / 6;
                const hx = sx * (L.ridgeLen * 0.46 + t * (L.roofW * 0.495 - L.ridgeLen * 0.46));
                const hz = sz * (0.06 * S + t * (L.roofD * 0.495 - 0.06 * S));
                const hy = L.roofBaseY + evalFlaredRoofY(hx, hz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + L.roofThick * 0.48;
                hipPts.push([hx, hy, hz]);
            }
            const hipGeo = makeTaperedTube(hipPts, [L.rHip * 1.15, L.rHip * 0.95], 8, 6, { profile: 'rect', normalHint: [0, 1, 0] });
            const hip = markNamedPart(makeMesh(`hip_ridge_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, hipGeo, matRidge));
            animGroup.add(hip);
        }
    }

    // 6. Left & Right Irimoya Plaster Gables + Recessed Timber Lattice + Curved Vergeboards
    const gableX = L.frameW * 0.50;
    const gHalfD = L.frameD * 0.49;
    const gablePts = [[-gHalfD, -0.04 * S]];
    for (let k = 0; k <= 10; k++) {
        const gz = -gHalfD + (k / 10) * (gHalfD * 2);
        const gy = evalFlaredRoofY(gableX, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.035 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.04 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });

    const vergePts = [];
    for (let k = 0; k <= 10; k++) {
        const gz = -L.roofD * 0.46 + (k / 10) * (L.roofD * 0.92);
        const gy = L.roofBaseY + evalFlaredRoofY(gableX + 0.14 * S, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.02 * S;
        vergePts.push([0, gy, gz]);
    }
    const vergeGeo = makeTaperedTube(vergePts, 0.075 * S, 10, 6, { profile: 'rect', normalHint: [0, 1, 0] });

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const gable = markNamedPart(makeMesh(`irimoya_gable_${sideTag}`, gableGeo, matPlaster));
        gable.position.set(sgn * gableX, L.roofBaseY, 0);
        animGroup.add(gable);

        const latticeFace = sgn > 0 ? '+x' : '-x';
        const latticeGeo = makeRecessedPanel(0.12 * S, 0.54 * S, 0.82 * S, 0.07 * S, 0.06 * S, 0.014 * S, { upAxis: latticeFace });
        const lattice = makeMesh(`gable_lattice_${sideTag}`, latticeGeo, matTimber);
        lattice.position.set(sgn * (gableX + 0.08 * S), L.roofBaseY + L.pitchH * 0.44, 0);
        animGroup.add(lattice);

        const verge = makeMesh(`gable_vergeboard_${sideTag}`, vergeGeo, matTimberDark);
        verge.position.set(sgn * (gableX + 0.14 * S), 0, 0);
        animGroup.add(verge);
    }
    gableGeo.dispose();
    vergeGeo.dispose();

    // 7. Three-Tier Stepped Main Ridge (Omune) + Onigawara End Shields + Wadang Medallions
    const ridgeBaseY = L.roofBaseY + L.pitchH + 0.03 * S;
    const ridgeTier1 = markNamedPart(makeMesh(
        'omune_ridge_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.ridgeLen, L.ridgeBaseH, 0.34 * S, 0.03 * S, 2, 2.5)),
        matRidge
    ));
    ridgeTier1.position.set(0, ridgeBaseY + L.ridgeBaseH * 0.5, 0);

    const ridgeTier2 = makeMesh(
        'omune_ridge_mid',
        bakeConvexEdgeHighlight(makeRoundedBox(L.ridgeLen - 0.06 * S, L.ridgeMidH, 0.27 * S, 0.025 * S, 2, 2.5)),
        matTile
    );
    ridgeTier2.position.set(0, ridgeBaseY + L.ridgeBaseH + L.ridgeMidH * 0.5 - 0.015 * S, 0);

    const ridgeTier3 = markNamedPart(makeMesh(
        'omune_ridge_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.ridgeLen + 0.08 * S, L.ridgeCapH, 0.31 * S, 0.03 * S, 2, 2.45)),
        matRidge
    ));
    ridgeTier3.position.set(0, ridgeBaseY + L.ridgeBaseH + L.ridgeMidH + L.ridgeCapH * 0.5 - 0.03 * S, 0);
    animGroup.add(ridgeTier1, ridgeTier2, ridgeTier3);

    const oniGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.48 * S, 0.42 * S, 0.035 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const oni = markNamedPart(makeMesh(`onigawara_end_${sgn > 0 ? 'l' : 'r'}`, oniGeo, matRidge));
        oni.position.set(sgn * (L.ridgeLen * 0.5 + 0.03 * S), ridgeBaseY + 0.21 * S, 0);
        animGroup.add(oni);
        mountSurfaceDecal(`wadang_end_decal_${sgn > 0 ? 'l' : 'r'}`, oni, wadangDecalMat, [0.30 * S, 0.30 * S], {
            face: sgn > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
        });
    }
    oniGeo.dispose();

    // Front Center Eave Crest Plaque (Wadang Focal Anchor)
    const frontEaveZ = L.roofD * 0.49;
    const frontEaveY = L.roofBaseY + evalFlaredRoofY(0, frontEaveZ, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.04 * S;
    const frontCrest = markNamedPart(makeMesh(
        'front_eave_crest_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.38 * S, 0.12 * S, 0.03 * S, 2, 2.45)),
        matTimber
    ));
    frontCrest.position.set(0, frontEaveY + 0.14 * S, frontEaveZ + 0.02 * S);
    animGroup.add(frontCrest);
    mountSurfaceDecal('wadang_front_decal', frontCrest, wadangDecalMat, [0.28 * S, 0.28 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 8. Optional Hero Structure: Twin Golden Shachihoko Finials, Gegya Pendants & Asymmetric Chochin Lantern
    if (hasOrnamentsAndLantern) {
        const finialBaseY = ridgeBaseY + L.ridgeBaseH + L.ridgeMidH + L.ridgeCapH - 0.05 * S;
        for (const sgn of [-1, 1]) {
            const fx = sgn * (L.ridgeLen * 0.45);
            const shachiPts = [
                [fx, finialBaseY - 0.02 * S, 0],
                [fx + sgn * 0.04 * S, finialBaseY + 0.16 * S, 0],
                [fx - sgn * 0.05 * S, finialBaseY + 0.36 * S, 0],
                [fx - sgn * 0.14 * S, finialBaseY + 0.46 * S, 0]
            ];
            const shachiGeo = makeTaperedTube(shachiPts, [0.105 * S, 0.088 * S, 0.062 * S, 0.042 * S], 10, 8, { profile: 'd_trim', normalHint: [0, 0, 1] });
            const shachi = markNamedPart(makeMesh(`shachihoko_finial_${sgn > 0 ? 'l' : 'r'}`, shachiGeo, matBrass));
            animGroup.add(shachi);

            const gegyaPts = [
                [-0.14 * S, 0], [-0.18 * S, -0.18 * S], [-0.08 * S, -0.34 * S],
                [0, -0.44 * S],
                [0.08 * S, -0.34 * S], [0.18 * S, -0.18 * S], [0.14 * S, 0]
            ];
            const gegyaGeo = makeBeveledExtrude(gegyaPts, 0.08 * S, 0.016 * S, { axis: 'x', cornerRadius: 0.018 * S });
            const gegya = makeMesh(`gegya_pendant_${sgn > 0 ? 'l' : 'r'}`, gegyaGeo, matBrass);
            gegya.position.set(sgn * (gableX + 0.16 * S), ridgeBaseY + 0.02 * S, 0);
            animGroup.add(gegya);
        }

        // Hero Asymmetric Focal Accent: Hanging Chochin Paper Lantern on Front-Left Eave (+X, +Z)
        const lx = L.frameW * 0.34;
        const lAnchorZ = L.frameD * 0.5 + 0.04 * S;
        const lHangZ = L.frameD * 0.5 + 0.42 * S;
        const lArmY = L.beamH + 0.24 * S;
        makeStrutBetween('lantern_iron_arm', [lx, lArmY, lAnchorZ - 0.04 * S], [lx, lArmY, lHangZ + 0.04 * S], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('lantern_iron_brace', [lx, lArmY - 0.22 * S, lAnchorZ - 0.02 * S], [lx, lArmY, lHangZ - 0.08 * S], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const lanternTopY = lArmY - 0.12 * S;
        makeStrutBetween('lantern_chain', [lx, lArmY, lHangZ], [lx, lanternTopY, lHangZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const capGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 0.62, 0], [L.rLantern * 0.68, 0.03 * S],
            [L.rLantern * 0.52, 0.055 * S], [0, 0.055 * S]
        ], 12);
        const topCap = makeMesh('chochin_cap_top', capGeo, matTimberDark);
        topCap.position.set(lx, lanternTopY - 0.04 * S, lHangZ);

        const bodyGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 0.54, 0], [L.rLantern * 0.88, L.lanternH * 0.18],
            [L.rLantern * 1.00, L.lanternH * 0.50], [L.rLantern * 0.88, L.lanternH * 0.82],
            [L.rLantern * 0.54, L.lanternH], [0, L.lanternH]
        ], 14);
        const lanternBody = markNamedPart(makeMesh('chochin_lantern_body', bodyGeo, matLantern, false));
        lanternBody.position.set(lx, lanternTopY - 0.03 * S - L.lanternH, lHangZ);

        const botCap = makeMesh('chochin_cap_bottom', capGeo, matTimberDark);
        botCap.position.set(lx, lanternTopY - 0.05 * S - L.lanternH, lHangZ);
        botCap.rotation.x = Math.PI;

        const tasselGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0.02 * S], [0.016 * S, 0.11 * S], [0, 0.12 * S]
        ], 8);
        const tassel = makeMesh('chochin_tassel', tasselGeo, matBrass);
        tassel.position.set(lx, lanternTopY - 0.16 * S - L.lanternH, lHangZ);
        animGroup.add(topCap, lanternBody, botCap, tassel);
        capGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, 0, L.frameD * 0.5 + 0.25 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.ridgeTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [-L.frameW * 0.34, L.beamH + 0.14 * S, L.frameD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_roof_base_envelope', type: 'box', parentNode: animGroup, layer: 'architecture' });
    const slopeAngle = Math.atan2(L.pitchH, L.roofD * 0.5);
    const slopeLen = Math.hypot(L.pitchH, L.roofD * 0.5);
    for (const sz of [-1, 1]) {
        addCollider({
            name: `col_roof_slope_${sz > 0 ? 'front' : 'back'}`,
            type: 'box',
            parentNode: animGroup,
            center: [0, L.roofBaseY + L.pitchH * 0.5, sz * (L.roofD * 0.25)],
            rot: [sz * slopeAngle, 0, 0],
            halfExtents: [L.roofW * 0.5, L.roofThick * 0.65, slopeLen * 0.5],
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}