// Asset: timber_landing_pier | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
// Maritime vinyl-chibi timber landing pier with pilings, cross-bracing, harbor lantern, and optional awning shelter.

export const meta = {
    id: 'timber_landing_pier',
    name: 'Timber Landing Pier',
    pack: 'pirate_cove',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['walkable_dock', 'mooring_point', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['pier', 'dock', 'wharf', 'maritime', 'pirate', 'harbor', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_oak', options: ['weathered_oak', 'driftwood_salt', 'tarred_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pierLength: { type: 'number', group: 'proportion', default: 5.4, min: 4.2, max: 6.6, step: 0.6 },
        deckWidth: { type: 'number', group: 'proportion', default: 2.6, min: 2.2, max: 3.0, step: 0.4 },
        hasHarborCanopy: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Weathered Harbor Pier', values: { colorway: 'weathered_oak', accentColor: '', pierLength: 5.4, deckWidth: 2.6, hasHarborCanopy: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Cove Jetty', values: { colorway: 'driftwood_salt', accentColor: '', pierLength: 4.2, deckWidth: 2.2, hasHarborCanopy: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Smuggler Wharf', values: { colorway: 'tarred_pine', accentColor: '', pierLength: 6.6, deckWidth: 3.0, hasHarborCanopy: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Dock', values: { colorway: 'weathered_oak', accentColor: '#FF9E2C', pierLength: 6.0, deckWidth: 2.6, hasHarborCanopy: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Broad Landing', values: { colorway: 'tarred_pine', accentColor: '#00E5FF', pierLength: 4.8, deckWidth: 3.0, hasHarborCanopy: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['pirate_rowboat', 'harbor_cargo_crate', 'maritime_lantern_post', 'coastal_mooring_buoy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_oak', 'driftwood_salt', 'tarred_pine'], 'weathered_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pierLength = clamp(options.pierLength, 4.2, 6.6, 5.4);
    const deckWidth = clamp(options.deckWidth, 2.2, 3.0, 2.6);
    const hasHarborCanopy = options.hasHarborCanopy !== undefined ? Boolean(options.hasHarborCanopy) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pierLength, deckWidth, hasHarborCanopy, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        weathered_oak: { timber: '#8E623C', plankLight: '#A8794E', darkTimber: '#5C3D22', stone: '#6D757E', water: '#2A8FA3', roof: '#3B596A', cloth: '#C93B4B', rope: '#C9B083', glow: '#FF9E2C' },
        driftwood_salt: { timber: '#9B8E7E', plankLight: '#B3A694', darkTimber: '#685F54', stone: '#7C8288', water: '#34A2B2', roof: '#4D6B68', cloth: '#2F6FD6', rope: '#D6C4A1', glow: '#FFBE42' },
        tarred_pine: { timber: '#6B4930', plankLight: '#825B3D', darkTimber: '#432B19', stone: '#58606A', water: '#1F6F82', roof: '#6E3538', cloth: '#D48A3B', rope: '#BA9F70', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const pilingRows = pierLength >= 6.0 ? 5 : (pierLength <= 4.5 ? 3 : 4);
    const plankCount = Math.max(9, Math.round(pierLength / 0.44));

    const L = strictLayout({
        S,
        pierL: pierLength * S,
        deckW: deckWidth * S,
        plinthW: (deckWidth + 1.4) * S,
        plinthD: (pierLength + 1.2) * S,
        plinthH: 0.22 * S,
        waterH: 0.08 * S,
        deckY: 1.02 * S,
        plankH: 0.11 * S,
        deckTopY: (1.02 + 0.055) * S,
        pilingRows,
        plankCount,
        rPiling: 0.15 * S,
        bollardTopY: (1.02 + 0.68) * S,
        shoreZ: -(pierLength * 0.5) * S,
        seaZ: (pierLength * 0.5) * S,
        abutmentD: 0.72 * S,
        canopyW: (deckWidth * 0.64) * S,
        canopyD: 2.15 * S,
        canopyH: 2.05 * S,
        canopyPitchH: 0.62 * S
    });

    const matStone = makeMat('mat_pier_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matWater = makeMat('mat_pier_water', 'glass_clear', { color: pal.water, roughness: 0.14, metalness: 0.12 });
    const matTimber = makeMat('mat_pier_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02, weathering: 'subtle' });
    const matPlankLight = makeMat('mat_pier_plank_light', 'wood_natural', { color: pal.plankLight, roughness: 0.72, metalness: 0.02, weathering: 'subtle' });
    const matDarkTimber = makeMat('mat_pier_dark_timber', 'wood_natural', { color: pal.darkTimber, roughness: 0.78, metalness: 0.02, weathering: 'subtle' });
    const matRoof = makeMat('mat_pier_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_pier_iron', 'metal_hardware', { color: '#39404A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_pier_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matRope = makeMat('mat_pier_rope', 'cloth_accent', { color: pal.rope, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
    const matCloth = makeMat('mat_pier_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matCream = makeMat('mat_pier_cream', 'secondary_trim', { color: '#F2E8D5', roughness: 0.76, metalness: 0.02 });
    const matMoss = makeMat('mat_pier_moss', 'primary_surface', { color: '#4B8B46', roughness: 0.86, metalness: 0.02 });
    const matGlow = makeMat('mat_pier_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pier_timber) matByName.mat_pier_timber.color.set(p.timber);
        if (matByName.mat_pier_plank_light) matByName.mat_pier_plank_light.color.set(p.plankLight);
        if (matByName.mat_pier_dark_timber) matByName.mat_pier_dark_timber.color.set(p.darkTimber);
        if (matByName.mat_pier_stone) matByName.mat_pier_stone.color.set(p.stone);
        if (matByName.mat_pier_water) matByName.mat_pier_water.color.set(p.water);
        if (matByName.mat_pier_roof) matByName.mat_pier_roof.color.set(p.roof);
        if (matByName.mat_pier_cloth) matByName.mat_pier_cloth.color.set(p.cloth);
        if (matByName.mat_pier_rope) matByName.mat_pier_rope.color.set(p.rope);
        if (matByName.mat_pier_lantern_glow) {
            matByName.mat_pier_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_pier_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_pier_lantern_glow, g, 1.55);
        }
    });

    // 1. Seabed Plinth, Glossy Coastal Water & Shore Stone Abutment
    const plinthGroup = makeGroup('pier_plinth_group');
    animGroup.add(plinthGroup);

    const seabedPlinth = markNamedPart(makeMesh('pier_seabed_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    seabedPlinth.position.set(0, L.plinthH * 0.5, 0);
    plinthGroup.add(seabedPlinth);

    const waterMesh = markNamedPart(makeMesh('pier_water_surface', makeRoundedBox(L.plinthW - 0.16 * S, L.waterH, L.plinthD - 0.16 * S, 0.03 * S, 2, 2.5), matWater));
    waterMesh.position.set(0, L.plinthH + L.waterH * 0.5 - 0.015 * S, 0);
    plinthGroup.add(waterMesh);

    const abutmentH = L.deckY - L.plinthH + 0.02 * S;
    const abutmentZ = L.shoreZ - L.abutmentD * 0.32;
    const abutmentMesh = markNamedPart(makeMesh('pier_shore_abutment', makeRoundedBox(L.deckW + 0.52 * S, abutmentH, L.abutmentD, 0.06 * S, 2, 2.45, 0.92), matStone));
    abutmentMesh.position.set(0, L.plinthH + abutmentH * 0.5 - 0.02 * S, abutmentZ);
    plinthGroup.add(abutmentMesh);

    const copingMesh = makeMesh('pier_shore_coping', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.62 * S, 0.12 * S, L.abutmentD + 0.08 * S, 0.03 * S, 2, 2.5)), matStone);
    copingMesh.position.set(0, L.deckY + 0.01 * S, abutmentZ);
    plinthGroup.add(copingMesh);

    const backMasonryPanel = makeMesh('pier_abutment_back_panel', makeRecessedPanel(L.deckW * 0.72, abutmentH * 0.62, 0.14 * S, 0.09 * S, 0.07 * S, 0.018 * S, { upAxis: '-z' }), matStone);
    backMasonryPanel.position.set(0, L.plinthH + abutmentH * 0.48, abutmentZ - L.abutmentD * 0.5 + 0.02 * S);
    plinthGroup.add(backMasonryPanel);

    const rockGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.78, scaleZ: 1.15, seed: 11 });
    const mossGeo = makeSmoothBlob(0.16 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.3, scaleY: 0.65, scaleZ: 1.2, seed: 23 });
    const maxRockX = L.plinthW * 0.5 - 0.42 * S;
    const maxRockZ = L.plinthD * 0.5 - 0.42 * S;
    for (const [ri, rx, rz, rScale] of [
        [1, -Math.min(L.deckW * 0.5 + 0.24 * S, maxRockX), Math.max(L.shoreZ + 0.35 * S, -maxRockZ), 1.05],
        [2, Math.min(L.deckW * 0.5 + 0.22 * S, maxRockX), Math.max(L.shoreZ + 0.55 * S, -maxRockZ), 0.88],
        [3, -Math.min(L.deckW * 0.5 + 0.18 * S, maxRockX), Math.min(L.shoreZ + 1.35 * S, maxRockZ), 0.72]
    ]) {
        const rock = makeMesh(`pier_shore_rock_${ri}`, rockGeo, matStone);
        rock.position.set(rx, L.plinthH + L.waterH * 0.75, rz);
        rock.scale.set(rScale, rScale, rScale);
        rock.rotation.y = (rand() - 0.5) * 1.4;
        plinthGroup.add(rock);
        if (ri <= 2) {
            const moss = makeMesh(`pier_shore_moss_${ri}`, mossGeo, matMoss);
            moss.position.set(rx + (ri === 1 ? 0.06 * S : -0.05 * S), L.plinthH + L.waterH + 0.16 * S * rScale, rz);
            plinthGroup.add(moss);
        }
    }
    rockGeo.dispose();
    mossGeo.dispose();

    // 2. Heavy Timber Pilings, Cross-Bracing, Pile Caps & Stringers
    const deckGroup = makeGroup('pier_structure_group');
    animGroup.add(deckGroup);

    const pilingX = L.deckW * 0.43;
    const zStart = L.shoreZ + 0.52 * S;
    const zEnd = L.seaZ - 0.34 * S;
    const pilingZs = [];
    for (let i = 0; i < L.pilingRows; i++) {
        const t = L.pilingRows > 1 ? i / (L.pilingRows - 1) : 1;
        pilingZs.push(zStart + t * (zEnd - zStart));
    }

    const rPiling = L.rPiling;
    const shortPilingGeo = makeLatheProfile([
        [0, 0], [rPiling * 1.12, 0], [rPiling * 1.06, 0.28 * S],
        [rPiling * 0.96, L.deckY - 0.04 * S], [rPiling * 0.86, L.deckY + 0.02 * S], [0, L.deckY + 0.02 * S]
    ], 10);
    const bollardH = L.bollardTopY - 0.06 * S;
    const bollardGeo = makeLatheProfile([
        [0, 0], [rPiling * 1.14, 0], [rPiling * 1.06, 0.32 * S],
        [rPiling * 0.98, L.deckY], [rPiling * 0.94, bollardH - 0.10 * S],
        [rPiling * 1.02, bollardH - 0.05 * S], [rPiling * 0.88, bollardH], [0, bollardH]
    ], 10);
    const ironBandGeo = makeLatheProfile([
        [0, 0], [rPiling * 1.04, 0], [rPiling * 1.04, 0.08 * S], [0, 0.08 * S]
    ], 10);
    const ironCapGeo = makeLatheProfile([
        [0, 0], [rPiling * 0.94, 0], [rPiling * 0.90, 0.04 * S], [rPiling * 0.55, 0.09 * S], [0, 0.11 * S]
    ], 10);
    const pileCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.18 * S, 0.14 * S, 0.24 * S, 0.028 * S, 1, 2.5));

    const rRopeCollar = rPiling * 1.05;
    const ropeLoopPts = [];
    for (let k = 0; k < 12; k++) {
        const a = (k / 12) * Math.PI * 2;
        ropeLoopPts.push([Math.cos(a) * rRopeCollar, 0, Math.sin(a) * rRopeCollar]);
    }
    const ropeCoilGeo = makeTaperedTube(ropeLoopPts, 0.032 * S, 16, 6, { closed: true });

    for (let i = 0; i < pilingZs.length; i++) {
        const pz = pilingZs[i];
        const isSeaRow = i === pilingZs.length - 1;
        const isMidBollard = i === 0 || isSeaRow || (L.pilingRows >= 4 && i === 2);

        const capBeam = makeMesh(`pier_pile_cap_${i}`, pileCapGeo, matDarkTimber);
        capBeam.position.set(0, L.deckY - 0.19 * S, pz);
        deckGroup.add(capBeam);

        for (const sx of [-1, 1]) {
            const px = sx * pilingX;
            const sideTag = sx > 0 ? 'l' : 'r';
            const useBollard = isMidBollard && !(hasHarborCanopy && sx > 0 && i === 0);
            const pMesh = makeMesh(`pier_piling_${i}_${sideTag}`, useBollard ? bollardGeo : shortPilingGeo, matDarkTimber);
            pMesh.position.set(px, 0.06 * S, pz);
            pMesh.rotation.z = (rand() - 0.5) * 0.03;
            deckGroup.add(pMesh);
            if (isSeaRow) markNamedPart(pMesh);

            if (useBollard) {
                const band = makeMesh(`pier_bollard_band_${i}_${sideTag}`, ironBandGeo, matIron);
                band.position.set(px, L.bollardTopY - 0.22 * S, pz);
                const cap = makeMesh(`pier_bollard_cap_${i}_${sideTag}`, ironCapGeo, matIron);
                cap.position.set(px, L.bollardTopY - 0.02 * S, pz);
                deckGroup.add(band, cap);

                if (isSeaRow || (i === 2 && sx < 0)) {
                    for (let c = 0; c < 3; c++) {
                        const coil = makeMesh(`pier_rope_coil_${i}_${sideTag}_${c}`, ropeCoilGeo, matRope);
                        coil.position.set(px, L.deckTopY + (0.14 + c * 0.055) * S, pz);
                        deckGroup.add(coil);
                    }
                }
            }
        }

        // Diagonal cross-braces offset cleanly in Z to prevent coplanar crossing Z-fighting
        makeStrutBetween(`pier_xbrace_a_${i}`, [-pilingX, L.plinthH + 0.14 * S, pz - 0.035 * S], [pilingX, L.deckY - 0.22 * S, pz - 0.035 * S], 0.048 * S, matDarkTimber, { parent: deckGroup, embed: 0.04 * S, radialSeg: 6 });
        makeStrutBetween(`pier_xbrace_b_${i}`, [pilingX, L.plinthH + 0.14 * S, pz + 0.035 * S], [-pilingX, L.deckY - 0.22 * S, pz + 0.035 * S], 0.048 * S, matDarkTimber, { parent: deckGroup, embed: 0.04 * S, radialSeg: 6 });
    }
    shortPilingGeo.dispose(); bollardGeo.dispose(); ironBandGeo.dispose(); ironCapGeo.dispose(); pileCapGeo.dispose(); ropeCoilGeo.dispose();

    const stringerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, L.pierL - 0.18 * S, 0.025 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        const str = makeMesh(`pier_stringer_${sx > 0 ? 'l' : 'r'}`, stringerGeo, matDarkTimber);
        str.position.set(sx * (pilingX * 0.68), L.deckY - 0.08 * S, 0);
        deckGroup.add(str);
    }
    stringerGeo.dispose();

    // 3. Hand-Laid Weathered Timber Deck Planks, Curbs, Mooring Cleats & Side Boarding Ladder
    const plankStep = L.pierL / L.plankCount;
    const plankD = plankStep * 0.84;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.plankH, plankD, 0.024 * S, 1, 2.35));
    for (let k = 0; k < L.plankCount; k++) {
        const kz = L.shoreZ + (k + 0.5) * plankStep;
        const pMat = k % 3 === 1 ? matPlankLight : matTimber;
        const plank = makeMesh(`pier_deck_plank_${k}`, plankGeo, pMat);
        const yJitter = ((k % 2 === 0 ? 1 : -1) * 0.004 + (rand() - 0.5) * 0.005) * S;
        plank.position.set((rand() - 0.5) * 0.035 * S, L.deckY + yJitter, kz);
        plank.rotation.set((rand() - 0.5) * 0.025, (rand() - 0.5) * 0.032, (rand() - 0.5) * 0.022);
        deckGroup.add(plank);
        if (k === Math.floor(L.plankCount * 0.5)) markNamedPart(plank);
    }
    plankGeo.dispose();

    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.09 * S, L.pierL - 0.62 * S, 0.02 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        const curb = makeMesh(`pier_deck_curb_${sx > 0 ? 'l' : 'r'}`, curbGeo, matDarkTimber);
        curb.position.set(sx * (L.deckW * 0.5 - 0.09 * S), L.deckTopY + 0.042 * S, 0.04 * S);
        deckGroup.add(curb);
    }
    curbGeo.dispose();

    const cleatPts = [[-0.14 * S, 0], [0.14 * S, 0], [0.11 * S, 0.05 * S], [0.20 * S, 0.09 * S], [0.20 * S, 0.14 * S], [-0.20 * S, 0.14 * S], [-0.20 * S, 0.09 * S], [-0.11 * S, 0.05 * S]];
    const cleatGeo = makeBeveledExtrude(cleatPts, 0.075 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S });
    const cleatZ = L.seaZ - 0.88 * S;
    for (const sx of [-1, 1]) {
        const cleat = markNamedPart(makeMesh(`pier_mooring_cleat_${sx > 0 ? 'l' : 'r'}`, cleatGeo, matIron));
        cleat.position.set(sx * (L.deckW * 0.5 - 0.10 * S), L.deckTopY + 0.08 * S, cleatZ);
        deckGroup.add(cleat);
    }
    cleatGeo.dispose();

    // Seaward -X Boarding Ladder Descending into Water
    const ladX = -(L.deckW * 0.5 + 0.06 * S);
    const ladZCenter = L.seaZ - 1.48 * S;
    const ladHalfW = 0.24 * S;
    const ladBotY = L.plinthH + 0.04 * S;
    const ladTopY = L.deckTopY + 0.26 * S;
    for (const dz of [-ladHalfW, ladHalfW]) {
        makeStrutBetween(`pier_ladder_rail_${dz > 0 ? 'f' : 'b'}`, [ladX, ladBotY, ladZCenter + dz], [ladX, ladTopY, ladZCenter + dz], 0.032 * S, matDarkTimber, { parent: deckGroup, embed: 0.02 * S, radialSeg: 6 });
        makeStrutBetween(`pier_ladder_bracket_${dz > 0 ? 'f' : 'b'}`, [ladX, L.deckY - 0.04 * S, ladZCenter + dz], [ladX + 0.14 * S, L.deckY - 0.04 * S, ladZCenter + dz], 0.024 * S, matIron, { parent: deckGroup, embed: 0.02 * S, radialSeg: 6 });
    }
    for (let r = 0; r < 4; r++) {
        const ry = ladBotY + (0.18 + r * 0.26) * S;
        makeStrutBetween(`pier_ladder_rung_${r}`, [ladX, ry, ladZCenter - ladHalfW], [ladX, ry, ladZCenter + ladHalfW], 0.022 * S, matTimber, { parent: deckGroup, embed: 0.015 * S, radialSeg: 6 });
    }

    // 4. Asymmetric Side Rope Balustrade (-X Shoreward Run)
    const ropePostZs = [pilingZs[0], pilingZs[Math.min(2, pilingZs.length - 1)]];
    if (ropePostZs[1] > ropePostZs[0] + 0.5 * S) {
        const rPostX = -pilingX;
        const rSagPts = [];
        for (let s = 0; s <= 6; s++) {
            const t = s / 6;
            const zPt = ropePostZs[0] + t * (ropePostZs[1] - ropePostZs[0]);
            const sagY = L.bollardTopY - 0.18 * S - Math.sin(t * Math.PI) * 0.22 * S;
            rSagPts.push([rPostX, sagY, zPt]);
        }
        const ropeSwag = makeMesh('pier_balustrade_rope', makeTaperedTube(rSagPts, 0.036 * S, 16, 6, { capEnds: true }), matRope);
        deckGroup.add(ropeSwag);
    }

    // 5. Seaward Harbor Lantern Gallows (+X Seaward Corner)
    const lanX = pilingX;
    const lanZ = pilingZs[pilingZs.length - 1];
    const lanPostH = 1.88 * S;
    const lanPost = markNamedPart(makeMesh('pier_lantern_post', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, lanPostH, 0.14 * S, 0.026 * S, 1, 2.5)), matDarkTimber));
    lanPost.position.set(lanX, L.bollardTopY + lanPostH * 0.5 - 0.14 * S, lanZ);
    deckGroup.add(lanPost);

    const armY = L.bollardTopY + lanPostH - 0.24 * S;
    const armTipX = lanX - 0.56 * S;
    makeStrutBetween('pier_lantern_arm', [lanX + 0.04 * S, armY, lanZ], [armTipX, armY, lanZ], 0.036 * S, matIron, { parent: deckGroup, embed: 0.03 * S, radialSeg: 6 });
    makeStrutBetween('pier_lantern_brace', [lanX, armY - 0.36 * S, lanZ], [lanX - 0.34 * S, armY, lanZ], 0.024 * S, matIron, { parent: deckGroup, embed: 0.03 * S, radialSeg: 6 });
    makeStrutBetween('pier_lantern_chain', [armTipX + 0.06 * S, armY, lanZ], [armTipX + 0.06 * S, armY - 0.22 * S, lanZ], 0.014 * S, matIron, { parent: deckGroup, embed: 0.02 * S, radialSeg: 6 });

    const lanCenterX = armTipX + 0.06 * S;
    const lanCenterY = armY - 0.38 * S;
    const rLantern = 0.14 * S;
    const lanternCap = makeMesh('pier_lantern_cap', makeLatheProfile([
        [0, 0], [rLantern * 1.18, 0], [rLantern * 0.95, 0.06 * S], [rLantern * 0.38, 0.14 * S], [0, 0.16 * S]
    ], 6), matBrass);
    lanternCap.position.set(lanCenterX, lanCenterY + 0.11 * S, lanZ);
    const lanternBase = makeMesh('pier_lantern_base', makeLatheProfile([
        [0, 0], [rLantern * 0.72, 0], [rLantern * 1.06, 0.06 * S], [0, 0.06 * S]
    ], 6), matBrass);
    lanternBase.position.set(lanCenterX, lanCenterY - 0.17 * S, lanZ);
    const lanternCore = markNamedPart(makeMesh('pier_lantern_core', makeLatheProfile([
        [0, 0], [rLantern * 0.76, 0], [rLantern * 0.84, 0.12 * S], [rLantern * 0.76, 0.24 * S], [0, 0.24 * S]
    ], 6), matGlow, false));
    lanternCore.position.set(lanCenterX, lanCenterY - 0.12 * S, lanZ);
    deckGroup.add(lanternCap, lanternBase, lanternCore);

    // 6. Optional Harbor Awning Shelter, Hanging Compass Sign & Cargo Props (Structure Knob)
    let roofMountPos = [lanX, L.bollardTopY + lanPostH - 0.10 * S, lanZ];
    if (hasHarborCanopy) {
        const canopyGroup = makeGroup('pier_canopy_group');
        animGroup.add(canopyGroup);

        const canX = L.deckW * 0.19;
        const canZ = L.shoreZ + L.canopyD * 0.56;
        const postHalfX = L.canopyW * 0.44;
        const postHalfZ = L.canopyD * 0.42;
        const cPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, L.canopyH, 0.15 * S, 0.025 * S, 1, 2.5));
        for (const [pi, sx, sz] of [[1, -1, -1], [2, 1, -1], [3, -1, 1], [4, 1, 1]]) {
            const cp = makeMesh(`pier_canopy_post_${pi}`, cPostGeo, matDarkTimber);
            cp.position.set(canX + sx * postHalfX, L.deckTopY + L.canopyH * 0.5 - 0.04 * S, canZ + sz * postHalfZ);
            canopyGroup.add(cp);
        }
        cPostGeo.dispose();

        const headerY = L.deckTopY + L.canopyH - 0.08 * S;
        const fHeaderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW + 0.16 * S, 0.14 * S, 0.14 * S, 0.022 * S, 1, 2.5));
        for (const sz of [-1, 1]) {
            const hb = makeMesh(`pier_canopy_header_${sz > 0 ? 'f' : 'b'}`, fHeaderGeo, matDarkTimber);
            hb.position.set(canX, headerY, canZ + sz * postHalfZ);
            canopyGroup.add(hb);
            for (const sx of [-1, 1]) {
                makeStrutBetween(`pier_canopy_brace_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`,
                    [canX + sx * postHalfX, headerY - 0.38 * S, canZ + sz * postHalfZ],
                    [canX + sx * (postHalfX - 0.36 * S), headerY, canZ + sz * postHalfZ],
                    0.032 * S, matTimber, { parent: canopyGroup, embed: 0.03 * S, radialSeg: 6 });
            }
        }
        fHeaderGeo.dispose();

        const roofBaseY = headerY + 0.04 * S;
        const canopyRoof = markNamedPart(makeMesh('pier_canopy_roof', makeFlaredRoof(L.canopyW + 0.58 * S, L.canopyPitchH, L.canopyD + 0.54 * S, 0.12 * S, 0.06 * S, { ridgeAxis: 'x' }), matRoof));
        canopyRoof.position.set(canX, roofBaseY, canZ);
        const ridgeBeam = makeMesh('pier_canopy_ridge', bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW + 0.66 * S, 0.14 * S, 0.16 * S, 0.03 * S, 1, 2.5)), matDarkTimber);
        ridgeBeam.position.set(canX, roofBaseY + L.canopyPitchH + 0.04 * S, canZ);
        canopyGroup.add(canopyRoof, ridgeBeam);
        roofMountPos = [canX, roofBaseY + L.canopyPitchH + 0.12 * S, canZ];

        // Twin-Chain Hanging Maritime Compass Signboard
        const signX = canX - postHalfX - 0.42 * S;
        const signZ = canZ + postHalfZ;
        makeStrutBetween('pier_sign_bracket', [canX - postHalfX, headerY - 0.04 * S, signZ], [signX - 0.28 * S, headerY - 0.04 * S, signZ], 0.026 * S, matIron, { parent: canopyGroup, embed: 0.03 * S, radialSeg: 6 });
        const signBoard = markNamedPart(makeMesh('pier_harbor_sign', makeRoundedBox(0.64 * S, 0.52 * S, 0.09 * S, 0.02 * S, 2, 2.5), matTimber));
        signBoard.position.set(signX, headerY - 0.46 * S, signZ);
        canopyGroup.add(signBoard);
        for (const dx of [-0.18 * S, 0.18 * S]) {
            makeStrutBetween(`pier_sign_chain_${dx > 0 ? 'l' : 'r'}`, [signX + dx, headerY - 0.04 * S, signZ], [signX + dx, headerY - 0.22 * S, signZ], 0.012 * S, matIron, { parent: canopyGroup, embed: 0.015 * S, radialSeg: 6 });
        }

        const compassMat = makeCanvasDecal('mat_pier_compass_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.darkTimber, primaryColor: '#E8C268', accentColor: pal.cloth });
        }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });
        mountSurfaceDecal('pier_sign_front_decal', signBoard, compassMat, [0.46 * S, 0.42 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: canopyGroup });
        mountSurfaceDecal('pier_sign_back_decal', signBoard, compassMat, [0.46 * S, 0.42 * S], { face: '-z', surfaceOffset: 0.005 * S, parent: canopyGroup });

        // Life-Ring Buoy Mounted on Front Canopy Post
        const rBuoy = 0.24 * S;
        const buoyPts = [];
        for (let b = 0; b < 14; b++) {
            const a = (b / 14) * Math.PI * 2;
            buoyPts.push([Math.cos(a) * rBuoy, Math.sin(a) * rBuoy, 0]);
        }
        const lifeBuoy = markNamedPart(makeMesh('pier_life_buoy', makeTaperedTube(buoyPts, 0.062 * S, 18, 8, { closed: true }), matCloth));
        lifeBuoy.position.set(canX + postHalfX, L.deckTopY + 1.08 * S, canZ + postHalfZ + 0.11 * S);
        canopyGroup.add(lifeBuoy);
        const strapGeo = makeRoundedBox(0.08 * S, 0.14 * S, 0.14 * S, 0.015 * S, 1, 2.5);
        for (let b = 0; b < 4; b++) {
            const ang = b * Math.PI * 0.5;
            const st = makeMesh(`pier_buoy_strap_${b}`, strapGeo, matCream);
            st.position.set(canX + postHalfX + Math.cos(ang) * rBuoy, L.deckTopY + 1.08 * S + Math.sin(ang) * rBuoy, canZ + postHalfZ + 0.11 * S);
            st.rotation.z = ang;
            canopyGroup.add(st);
        }
        strapGeo.dispose();

        // Harbor Cargo Crate & Coopered Barrel Clamped Under Shelter
        const crateX = canX + 0.18 * S;
        const crateZ = canZ - 0.24 * S;
        const crateMesh = markNamedPart(makeMesh('pier_cargo_crate', makeRecessedPanel(0.66 * S, 0.62 * S, 0.66 * S, 0.08 * S, 0.06 * S, 0.018 * S), matPlankLight));
        crateMesh.position.set(crateX, L.deckTopY + 0.30 * S, crateZ);
        crateMesh.rotation.y = 0.18;
        canopyGroup.add(crateMesh);

        const rBarrel = 0.24 * S;
        const barrelMesh = markNamedPart(makeMesh('pier_cargo_barrel', makeLatheProfile([
            [0, 0], [rBarrel * 0.84, 0], [rBarrel, 0.26 * S], [rBarrel * 1.03, 0.38 * S],
            [rBarrel, 0.50 * S], [rBarrel * 0.84, 0.74 * S], [0, 0.74 * S]
        ], 12), matTimber));
        barrelMesh.position.set(canX - 0.36 * S, L.deckTopY - 0.01 * S, canZ - 0.32 * S);
        canopyGroup.add(barrelMesh);
        for (const hy of [0.16 * S, 0.56 * S]) {
            const hoop = makeMesh(`pier_barrel_hoop_${hy > 0.3 * S ? 't' : 'b'}`, makeLatheProfile([
                [0, 0], [rBarrel * 1.02, 0], [rBarrel * 1.02, 0.045 * S], [0, 0.045 * S]
            ], 12), matIron);
            hoop.position.set(canX - 0.36 * S, L.deckTopY + hy, canZ - 0.32 * S);
            canopyGroup.add(hoop);
        }

        addAutoCollider(canopyGroup, { name: 'col_pier_canopy', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.deckTopY, L.seaZ], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, roofMountPos, [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mooring_point_1', animGroup, [L.deckW * 0.5 - 0.10 * S, L.deckTopY + 0.16 * S, cleatZ], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mooring_point_2', animGroup, [-(L.deckW * 0.5 - 0.10 * S), L.deckTopY + 0.16 * S, cleatZ], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthGroup, { name: 'col_pier_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(deckGroup, { name: 'col_pier_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });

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