// Asset: elven_leaf_cottage | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Elven Sanctuary Cottage with Sweeping Leaf-Tile Roof, Filigree Medallions & Asymmetric Conservatory Turret

export const meta = {
    id: 'elven_leaf_cottage',
    name: 'Fantasy Elven House',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'house', 'elven', 'fantasy', 'cottage', 'sylvan', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'silverwood_emerald', options: ['silverwood_emerald', 'autumn_amber', 'moonlight_azure'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'swept_spire', options: ['swept_spire', 'canopy_pavilion'] },
        hasSideBalconyAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Silverwood Emerald', values: { colorway: 'silverwood_emerald', accentColor: '', footprintWidth: 4.2, roofStyle: 'swept_spire', hasSideBalconyAndLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sylvan Bower', values: { colorway: 'silverwood_emerald', accentColor: '', footprintWidth: 3.6, roofStyle: 'canopy_pavilion', hasSideBalconyAndLantern: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Autumn Sanctuary', values: { colorway: 'autumn_amber', accentColor: '', footprintWidth: 4.8, roofStyle: 'swept_spire', hasSideBalconyAndLantern: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Glade', values: { colorway: 'moonlight_azure', accentColor: '#00E5FF', footprintWidth: 4.5, roofStyle: 'swept_spire', hasSideBalconyAndLantern: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Canopy Pavilion', values: { colorway: 'autumn_amber', accentColor: '#FFBE42', footprintWidth: 4.2, roofStyle: 'canopy_pavilion', hasSideBalconyAndLantern: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['elven_moonwell_shrine', 'elven_archway_gate', 'elven_lantern_post', 'elven_ancient_oak'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['silverwood_emerald', 'autumn_amber', 'moonlight_azure'], 'silverwood_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.6, 4.8, 4.2);
    const roofStyle = pick(options.roofStyle, ['swept_spire', 'canopy_pavilion'], 'swept_spire');
    const hasSideBalconyAndLantern = options.hasSideBalconyAndLantern !== undefined ? Boolean(options.hasSideBalconyAndLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasSideBalconyAndLantern, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        silverwood_emerald: {
            plaster: '#F4EFE4', timber: '#C9B99B', stone: '#B9C0C7',
            roof: '#2E7D5B', roofTrim: '#D4A24C', foliage: '#4AA85C',
            turf: '#59A64C', glow: '#66F0D8'
        },
        autumn_amber: {
            plaster: '#F6ECE0', timber: '#A87C52', stone: '#B8B2A8',
            roof: '#B85A34', roofTrim: '#E2B456', foliage: '#D48A3B',
            turf: '#7A9C44', glow: '#FFBE42'
        },
        moonlight_azure: {
            plaster: '#EBF0F7', timber: '#8E99AD', stone: '#94A0B2',
            roof: '#2D5E8E', roofTrim: '#D8C58E', foliage: '#3C8C7E',
            turf: '#4A8E6E', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.silverwood_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = clamp(roleProfile.wallTaper, 0.90, 0.95, 0.92);
    const roofSagVal = Math.max(0.12, roleProfile.roofSag || 0.14);

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.55) * S,
        plinthH: 0.24 * S,
        plinthD: 4.95 * S,
        turfH: 0.08 * S,
        wallW: footprintWidth * S,
        wallH: 2.65 * S,
        wallD: 3.35 * S,
        wallTaper,
        roofW: (footprintWidth + 1.15) * S,
        roofD: 4.45 * S,
        pitchH: (roofStyle === 'swept_spire' ? 2.15 : 1.72) * S,
        roofThick: 0.17 * S,
        roofSag: roofSagVal * S,
        rTurret: 0.72 * S,
        turretH: 2.35 * S,
        rSpire: 0.34 * S
    });

    const matPlaster = makeMat('mat_elven_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.82, metalness: 0.02, aoMode: 'warm' });
    const matTimber = makeMat('mat_elven_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.03, aoMode: 'warm' });
    const matStone = makeMat('mat_elven_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matRoof = makeMat('mat_elven_roof', 'primary_surface', { color: pal.roof, roughness: 0.46, metalness: 0.08, microKind: 'roof_tiles' });
    const matBrass = makeMat('mat_elven_brass', 'metal_hardware', { color: pal.roofTrim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matTurf = makeMat('mat_elven_turf', 'primary_surface', { color: pal.turf, roughness: 0.86, metalness: 0.02 });
    const matFoliage = makeMat('mat_elven_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.78, metalness: 0.02 });
    const matGlow = makeMat('mat_elven_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.45, pulseAmpRange: [0.85, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.silverwood_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_elven_plaster) matByName.mat_elven_plaster.color.set(p.plaster);
        if (matByName.mat_elven_timber) matByName.mat_elven_timber.color.set(p.timber);
        if (matByName.mat_elven_stone) matByName.mat_elven_stone.color.set(p.stone);
        if (matByName.mat_elven_roof) matByName.mat_elven_roof.color.set(p.roof);
        if (matByName.mat_elven_brass) matByName.mat_elven_brass.color.set(p.roofTrim);
        if (matByName.mat_elven_turf) matByName.mat_elven_turf.color.set(p.turf);
        if (matByName.mat_elven_foliage) matByName.mat_elven_foliage.color.set(p.foliage);
        if (matByName.mat_elven_glow) {
            matByName.mat_elven_glow.color.set(g);
            setDayEmissive(matByName.mat_elven_glow, g, 0.26);
            setNightEmissive(matByName.mat_elven_glow, g, 1.55);
        }
    });

    // 1. Stepped Stone Plinth & Mossy Turf Pad
    const plinth = markNamedPart(makeMesh('elven_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.45), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const turfPad = markNamedPart(makeMesh('elven_plinth_turf', makeRoundedBox(L.plinthW - 0.24 * S, L.turfH, L.plinthD - 0.24 * S, 0.06 * S, 2, 2.5), matTurf));
    turfPad.position.set(0, L.plinthH + L.turfH * 0.5 - 0.01 * S, 0);
    animGroup.add(turfPad);

    const groundY = L.plinthH + L.turfH - 0.015 * S;
    const wallBaseY = groundY - 0.015 * S;

    // 2. Main Tapered Walls, Stone Dado & Silverwood Corner Pillars
    const wallMesh = markNamedPart(makeMesh('elven_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.10 * S, 2, 2.45, L.wallTaper), matPlaster));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const stoneDado = makeMesh('elven_stone_dado', makeRoundedBox(L.wallW + 0.12 * S, 0.54 * S, L.wallD + 0.12 * S, 0.06 * S, 2, 2.5, 0.96), matStone);
    stoneDado.position.set(0, wallBaseY + 0.27 * S, 0);
    animGroup.add(stoneDado);

    const corniceBand = makeMesh('elven_upper_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * L.wallTaper + 0.16 * S, 0.16 * S, L.wallD * L.wallTaper + 0.16 * S, 0.04 * S, 2, 2.5)), matTimber);
    corniceBand.position.set(0, wallBaseY + L.wallH - 0.08 * S, 0);
    animGroup.add(corniceBand);

    const pillarGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.14 * S, 0.14 * S], [0.10 * S, 0.22 * S],
        [0.085 * S, L.wallH * 0.55], [0.10 * S, L.wallH - 0.24 * S],
        [0.135 * S, L.wallH - 0.10 * S], [0.135 * S, L.wallH], [0, L.wallH]
    ], 12);
    const capRingGeo = makeLatheProfile([
        [0, 0], [0.145 * S, 0], [0.155 * S, 0.05 * S], [0.125 * S, 0.10 * S], [0, 0.10 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const px = sx * (L.wallW * 0.47);
            const pz = sz * (L.wallD * 0.47);
            const p = makeMesh(`elven_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pillarGeo, matTimber);
            p.position.set(px, wallBaseY, pz);
            const c = makeMesh(`elven_pillar_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, capRingGeo, matBrass);
            c.position.set(px, wallBaseY + L.wallH - 0.22 * S, pz);
            animGroup.add(p, c);
        }
    }
    pillarGeo.dispose();
    capRingGeo.dispose();

    // 3. Sweeping Flared Leaf-Tile Roof & Gable Walls (ridgeAxis: 'x')
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('elven_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('elven_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.18 * S, 0.18 * S, 0.22 * S, 0.05 * S, 2, 2.5)), matBrass);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.05 * S, 0);
    animGroup.add(ridgeBeam);

    for (const sgn of [-1, 1]) {
        const hornPts = [
            [sgn * (L.roofW * 0.48), roofBaseY + L.pitchH + 0.04 * S, 0],
            [sgn * (L.roofW * 0.56), roofBaseY + L.pitchH + 0.18 * S, 0],
            [sgn * (L.roofW * 0.62), roofBaseY + L.pitchH + 0.42 * S, 0]
        ];
        const horn = makeMesh(`elven_ridge_horn_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(hornPts, [0.09 * S, 0.06 * S, 0.018 * S], 10, 8), matBrass);
        animGroup.add(horn);
    }

    const gHalfD = L.wallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 10; k++) {
        const gz = -gHalfD + (k / 10) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.02 * S });
    const gableMeshes = [];
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`elven_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        g.position.set(sgn * (L.wallW * 0.43), roofBaseY, 0);
        animGroup.add(g);
        gableMeshes.push(g);
    }
    gableGeo.dispose();

    // 4. Roof Style Structural Branch (Spire + Dormer vs Canopy Clerestory Pavilion)
    let roofTopY = roofBaseY + L.pitchH + 0.16 * S;
    if (roofStyle === 'swept_spire') {
        const spireBaseY = roofBaseY + L.pitchH - 0.06 * S;
        const spireGeo = makeLatheProfile([
            [0, 0], [L.rSpire, 0], [L.rSpire * 0.92, 0.18 * S], [L.rSpire * 0.65, 0.24 * S],
            [L.rSpire * 0.60, 0.62 * S], [L.rSpire * 0.95, 0.72 * S],
            [L.rSpire * 0.48, 1.18 * S], [L.rSpire * 0.14, 1.56 * S], [0, 1.72 * S]
        ], 12);
        const spire = markNamedPart(makeMesh('elven_roof_spire', spireGeo, matBrass));
        spire.position.set(0, spireBaseY, 0);
        animGroup.add(spire);

        const spireOrb = makeMesh('elven_spire_crystal', makeFaceted(makeSmoothBlob(0.16 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 1.55 })), matGlow, false);
        spireOrb.position.set(0, spireBaseY + 0.44 * S, 0);
        animGroup.add(spireOrb);
        roofTopY = spireBaseY + 1.72 * S;

        // Cozy Front Roof Dormer
        const dormerY = roofBaseY + L.pitchH * 0.46;
        const dormerZ = L.wallD * 0.34;
        const dormerBox = markNamedPart(makeMesh('elven_front_dormer', makeRoundedBox(0.92 * S, 0.88 * S, 0.96 * S, 0.05 * S, 2, 2.5), matPlaster));
        dormerBox.position.set(0.32 * S, dormerY, dormerZ);
        const dormerRoof = makeMesh('elven_dormer_roof', makeFlaredRoof(1.24 * S, 0.56 * S, 1.24 * S, 0.10 * S, 0.08 * S, { ridgeAxis: 'z' }), matRoof);
        dormerRoof.position.set(0.32 * S, dormerY + 0.38 * S, dormerZ + 0.08 * S);
        const dormerWin = makeMesh('elven_dormer_glass', makeRoundedBox(0.42 * S, 0.50 * S, 0.08 * S, 0.02 * S, 1, 2.6), matGlow, false);
        dormerWin.position.set(0.32 * S, dormerY + 0.02 * S, dormerZ + 0.48 * S);
        const dormerArch = makeMesh('elven_dormer_arch', makeTaperedTube([
            [0.32 * S - 0.26 * S, dormerY - 0.24 * S, dormerZ + 0.50 * S],
            [0.32 * S - 0.24 * S, dormerY + 0.18 * S, dormerZ + 0.50 * S],
            [0.32 * S, dormerY + 0.34 * S, dormerZ + 0.50 * S],
            [0.32 * S + 0.24 * S, dormerY + 0.18 * S, dormerZ + 0.50 * S],
            [0.32 * S + 0.26 * S, dormerY - 0.24 * S, dormerZ + 0.50 * S]
        ], 0.042 * S, 14, 8), matBrass);
        animGroup.add(dormerBox, dormerRoof, dormerWin, dormerArch);
    } else {
        const clBaseY = roofBaseY + L.pitchH - 0.16 * S;
        const clBox = markNamedPart(makeMesh('elven_clerestory_tier', makeRoundedBox(L.wallW * 0.58, 0.58 * S, L.wallD * 0.44, 0.06 * S, 2, 2.5, 0.92), matPlaster));
        clBox.position.set(0, clBaseY + 0.29 * S, 0);
        const clRoof = markNamedPart(makeMesh('elven_clerestory_roof', makeFlaredRoof(L.wallW * 0.78, 0.72 * S, L.wallD * 0.66, 0.12 * S, 0.10 * S, { ridgeAxis: 'x' }), matRoof));
        clRoof.position.set(0, clBaseY + 0.52 * S, 0);
        const clGlow = makeMesh('elven_clerestory_glow', makeRoundedBox(L.wallW * 0.42, 0.24 * S, L.wallD * 0.46, 0.03 * S, 1, 2.6), matGlow, false);
        clGlow.position.set(0, clBaseY + 0.30 * S, 0);
        const crownFinial = makeMesh('elven_crown_finial', makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.16 * S, 0.14 * S], [0.06 * S, 0.42 * S], [0, 0.52 * S]
        ], 10), matBrass);
        crownFinial.position.set(0, clBaseY + 1.20 * S, 0);
        animGroup.add(clBox, clRoof, clGlow, crownFinial);
        roofTopY = clBaseY + 1.72 * S;
    }

    // 5. Recessed Front Arched Door, Leaf Porch Canopy & Stepping Stones
    const doorX = -0.32 * S;
    const doorZ = L.wallD * 0.5 + 0.04 * S;
    const doorFrame = markNamedPart(makeMesh('elven_front_door', makeRecessedPanel(1.12 * S, 1.78 * S, 0.26 * S, 0.11 * S, 0.18 * S, 0.025 * S), matTimber));
    doorFrame.position.set(doorX, wallBaseY + 0.89 * S, doorZ);
    animGroup.add(doorFrame);

    const doorArch = makeMesh('elven_door_arch', makeTaperedTube([
        [doorX - 0.56 * S, wallBaseY + 0.12 * S, doorZ + 0.12 * S],
        [doorX - 0.54 * S, wallBaseY + 1.48 * S, doorZ + 0.12 * S],
        [doorX, wallBaseY + 1.98 * S, doorZ + 0.12 * S],
        [doorX + 0.54 * S, wallBaseY + 1.48 * S, doorZ + 0.12 * S],
        [doorX + 0.56 * S, wallBaseY + 0.12 * S, doorZ + 0.12 * S]
    ], [0.065 * S, 0.06 * S, 0.075 * S, 0.06 * S, 0.065 * S], 18, 8), matBrass);
    animGroup.add(doorArch);

    const doorKnob = makeMesh('elven_door_handle', makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.04 }), matBrass);
    doorKnob.position.set(doorX + 0.28 * S, wallBaseY + 0.86 * S, doorZ + 0.02 * S);
    animGroup.add(doorKnob);

    const porchCanopy = markNamedPart(makeMesh('elven_porch_canopy', makeFlaredRoof(1.62 * S, 0.42 * S, 0.92 * S, 0.11 * S, 0.09 * S, { ridgeAxis: 'z' }), matRoof));
    porchCanopy.position.set(doorX, wallBaseY + 1.92 * S, doorZ + 0.40 * S);
    animGroup.add(porchCanopy);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`elven_porch_brace_${sgn > 0 ? 'l' : 'r'}`,
            [doorX + sgn * 0.62 * S, wallBaseY + 1.44 * S, L.wallD * 0.5 - 0.02 * S],
            [doorX + sgn * 0.62 * S, wallBaseY + 1.96 * S, doorZ + 0.70 * S],
            0.042 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
        );
    }

    // Stepping Stones (strictly clamped within plinth footprint)
    const maxStepZ = L.plinthD * 0.5 - 0.34 * S;
    for (const [si, sz, sw, sd] of [
        [1, Math.min(doorZ + 0.34 * S, maxStepZ - 0.28 * S), 1.18 * S, 0.36 * S],
        [2, Math.min(doorZ + 0.66 * S, maxStepZ), 0.96 * S, 0.30 * S]
    ]) {
        const step = makeMesh(`elven_step_${si}`, makeRoundedBox(sw, 0.09 * S, sd, 0.03 * S, 1, 2.5), matStone);
        step.position.set(doorX, groundY + (si === 1 ? 0.055 * S : 0.03 * S), sz);
        animGroup.add(step);
    }

    // 6. Arched Windows on All 4 Facades (Front, Back, Left, Right)
    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.96 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.018 * S);
    const winGlassGeo = makeRoundedBox(0.56 * S, 0.74 * S, 0.04 * S, 0.012 * S, 1, 2.6);
    const winSillGeo = makeRoundedBox(0.90 * S, 0.09 * S, 0.24 * S, 0.025 * S, 1, 2.5);
    const winMullionGeo = makeRoundedBox(0.05 * S, 0.74 * S, 0.06 * S, 0.01 * S, 1, 2.6);
    const winY = wallBaseY + 1.48 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    const winPlacements = [
        [1, L.wallW * 0.26, L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [2, -L.wallW * 0.22, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [3, L.wallW * 0.22, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [4, -(L.wallW * 0.5 * taperAtWin + 0.02 * S), 0, -Math.PI * 0.5, -slopeX]
    ];
    if (!hasSideBalconyAndLantern) {
        winPlacements.push([5, L.wallW * 0.5 * taperAtWin + 0.02 * S, 0, Math.PI * 0.5, -slopeX]);
    }

    for (const [wi, wx, wz, ry, tilt] of winPlacements) {
        const wf = makeMesh(`elven_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`elven_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.025 * S, winY, wz + Math.cos(ry) * 0.025 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const wm = makeMesh(`elven_win_mullion_${wi}`, winMullionGeo, matBrass);
        wm.position.set(wx + Math.sin(ry) * 0.055 * S, winY, wz + Math.cos(ry) * 0.055 * S);
        wm.rotation.set(0, ry, 0);
        wm.rotateX(tilt);
        const ws = makeMesh(`elven_win_sill_${wi}`, winSillGeo, matStone);
        ws.position.set(wx + Math.sin(ry) * 0.05 * S, winY - 0.48 * S, wz + Math.cos(ry) * 0.05 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, wm, ws);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winSillGeo.dispose();
    winMullionGeo.dispose();

    // 7. 512px Elven Filigree Motifs (Lintel Crest + Circular Gable Medallion)
    const filigreeLintelMat = makeCanvasDecal('mat_elven_filigree_lintel', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.timber, primaryColor: pal.roofTrim, accentColor: pal.roof });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22 });
    mountSurfaceDecal('elven_lintel_filigree', doorFrame, filigreeLintelMat, [0.44 * S, 0.44 * S], {
        face: '+z', offsetUV: [0, 0.56 * S], surfaceOffset: 0.012 * S, parent: animGroup
    });

    const medallionMat = makeCanvasDecal('mat_elven_gable_medallion', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.roof, primaryColor: '#F4DF9E', accentColor: glowHex });
    }, { width: 512, height: 512, roughness: 0.32, metalness: 0.24, clipCircle: true });
    const gableMedallionBase = makeMesh('elven_gable_medallion_disc', makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.36 * S, 0.04 * S], [0.32 * S, 0.08 * S], [0, 0.08 * S]
    ], 16), matBrass);
    gableMedallionBase.rotation.z = Math.PI * 0.5;
    gableMedallionBase.position.set(-(L.wallW * 0.43 + 0.10 * S), roofBaseY + L.pitchH * 0.45, 0);
    animGroup.add(gableMedallionBase);
    mountSurfaceDecal('elven_gable_crest_decal', gableMeshes[0], medallionMat, [0.54 * S, 0.54 * S], {
        face: '-x', shape: 'circle', offsetUV: [0, -0.08 * S], surfaceOffset: 0.095 * S, parent: animGroup
    });

    // 8. Hero Asymmetric Side Conservatory Turret, Hanging Lantern & Glowing Crystals
    if (hasSideBalconyAndLantern) {
        const turX = Math.min(L.wallW * 0.46 + 0.26 * S, L.plinthW * 0.5 - L.rTurret - 0.10 * S);
        const turZ = -0.18 * S;
        const turretBodyGeo = makeLatheProfile([
            [0, 0], [L.rTurret * 1.08, 0], [L.rTurret * 1.08, 0.46 * S],
            [L.rTurret, 0.54 * S], [L.rTurret * 0.94, L.turretH - 0.14 * S],
            [L.rTurret * 1.04, L.turretH], [0, L.turretH]
        ], 14);
        const turretBody = markNamedPart(makeMesh('elven_side_turret', turretBodyGeo, matPlaster));
        turretBody.position.set(turX, wallBaseY, turZ);
        animGroup.add(turretBody);

        const turretRoofGeo = makeLatheProfile([
            [0, 0], [L.rTurret * 1.32, 0], [L.rTurret * 1.12, 0.28 * S],
            [L.rTurret * 0.62, 0.92 * S], [L.rTurret * 0.22, 1.56 * S], [0, 1.92 * S]
        ], 14);
        const turretRoof = markNamedPart(makeMesh('elven_turret_spire_roof', turretRoofGeo, matRoof));
        turretRoof.position.set(turX, wallBaseY + L.turretH - 0.04 * S, turZ);
        animGroup.add(turretRoof);

        const turretFinial = makeMesh('elven_turret_finial', makeLatheProfile([
            [0, 0], [0.09 * S, 0], [0.11 * S, 0.10 * S], [0.03 * S, 0.34 * S], [0, 0.42 * S]
        ], 10), matBrass);
        turretFinial.position.set(turX, wallBaseY + L.turretH + 1.84 * S, turZ);
        animGroup.add(turretFinial);

        const turWin = makeMesh('elven_turret_window', makeRoundedBox(0.36 * S, 0.72 * S, 0.12 * S, 0.02 * S, 1, 2.6), matGlow, false);
        turWin.position.set(turX + L.rTurret * 0.94, wallBaseY + 1.46 * S, turZ);
        turWin.rotation.y = Math.PI * 0.5;
        animGroup.add(turWin);

        // Hanging Elven Lantern on +X Front Corner (clamped inside plinth)
        const lanX = Math.min(L.wallW * 0.42, L.plinthW * 0.5 - 0.38 * S);
        const lanZ = Math.min(L.wallD * 0.5 + 0.56 * S, L.plinthD * 0.5 - 0.28 * S);
        const bracketY = wallBaseY + 2.16 * S;
        makeStrutBetween('elven_lantern_arm', [lanX, bracketY, L.wallD * 0.5 - 0.04 * S], [lanX, bracketY + 0.06 * S, lanZ], 0.034 * S, matBrass, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('elven_lantern_chain', [lanX, bracketY + 0.05 * S, lanZ], [lanX, bracketY - 0.30 * S, lanZ], 0.014 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
        const lanternCap = makeMesh('elven_lantern_cap', makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.10 * S, 0.12 * S], [0, 0.18 * S]
        ], 8), matBrass);
        lanternCap.position.set(lanX, bracketY - 0.36 * S, lanZ);
        const lanternCore = markNamedPart(makeMesh('elven_lantern_core', makeFaceted(makeSmoothBlob(0.11 * S, { wSeg: 6, hSeg: 5, amp: 0.05, scaleY: 1.35 })), matGlow, false));
        lanternCore.position.set(lanX, bracketY - 0.48 * S, lanZ);
        animGroup.add(lanternCap, lanternCore);

        // Bioluminescent Garden Crystal Cluster (clamped inside plinth)
        const crysX = Math.min(L.wallW * 0.46 + 0.16 * S, L.plinthW * 0.5 - 0.32 * S);
        const crysZ = Math.min(L.wallD * 0.48 + 0.26 * S, L.plinthD * 0.5 - 0.32 * S);
        for (const [ci, ox, oz, hScale, tiltZ] of [
            [1, 0, 0, 1.0, 0.08],
            [2, -0.14 * S, 0.10 * S, 0.68, -0.22],
            [3, 0.12 * S, 0.08 * S, 0.56, 0.26]
        ]) {
            const cGeo = makeFaceted(makeLatheProfile([
                [0, 0], [0.09 * S, 0], [0.10 * S, 0.22 * S * hScale], [0.06 * S, 0.40 * S * hScale], [0, 0.52 * S * hScale]
            ], 6));
            const crystal = makeMesh(`elven_crystal_${ci}`, cGeo, matGlow, false);
            crystal.position.set(crysX + ox, groundY - 0.02 * S, crysZ + oz);
            crystal.rotation.z = tiltZ;
            animGroup.add(crystal);
        }
    }

    // 9. Rear Hearth Flue & Cloud-Puff Vinyl Garden Shrubs (Back-3/4 & Top-Down Polish)
    const flueX = -L.wallW * 0.28;
    const flueZ = -(L.wallD * 0.44);
    const hearthFlue = markNamedPart(makeMesh('elven_rear_hearth_flue', makeRoundedBox(0.54 * S, L.wallH + L.pitchH * 0.72, 0.50 * S, 0.06 * S, 2, 2.5, 0.86), matStone));
    hearthFlue.position.set(flueX, wallBaseY + (L.wallH + L.pitchH * 0.72) * 0.5, flueZ);
    const flueCap = makeMesh('elven_flue_cap', makeRoundedBox(0.68 * S, 0.14 * S, 0.64 * S, 0.04 * S, 2, 2.5), matBrass);
    flueCap.position.set(flueX, wallBaseY + L.wallH + L.pitchH * 0.72 + 0.04 * S, flueZ);
    animGroup.add(hearthFlue, flueCap);

    const bushGeo = makeSmoothBlob(0.34 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.28, scaleY: 0.84, scaleZ: 1.12 });
    const bushCoords = [
        [1, -L.wallW * 0.44, L.wallD * 0.5 + 0.34 * S, 1.0],
        [2, L.wallW * 0.36, L.wallD * 0.5 + 0.32 * S, 0.88],
        [3, -L.wallW * 0.46, -(L.wallD * 0.46 + 0.26 * S), 0.94],
        [4, L.wallW * 0.32, -(L.wallD * 0.48 + 0.28 * S), 0.82]
    ];
    for (const [bi, bx, bz, bScale] of bushCoords) {
        const clampedX = clamp(bx, -(L.plinthW * 0.5 - 0.42 * S), L.plinthW * 0.5 - 0.42 * S, 0);
        const clampedZ = clamp(bz, -(L.plinthD * 0.5 - 0.42 * S), L.plinthD * 0.5 - 0.42 * S, 0);
        const bush = makeMesh(`elven_garden_bush_${bi}`, bushGeo, matFoliage);
        bush.position.set(clampedX, groundY + 0.18 * S * bScale, clampedZ);
        bush.scale.setScalar(bScale);
        bush.rotation.y = (rand() - 0.5) * 0.8;
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 10. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [doorX, groundY, doorZ + 0.24 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.wallW * 0.28, wallBaseY + 2.02 * S, L.wallD * 0.5 + 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_elven_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(wallMesh, { name: 'col_elven_walls', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_elven_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}