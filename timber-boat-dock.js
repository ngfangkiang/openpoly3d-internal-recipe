// Asset: timber_boat_dock | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
// Weathered maritime timber boat dock diorama with pilings, plank deck, mooring cleats, optional harbor canopy & dockside props.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'timber_boat_dock',
    name: 'Timber Boat Dock',
    pack: 'pirate_cove',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['dock', 'pier', 'harbor', 'pirate', 'maritime', 'timber', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_oak', options: ['weathered_oak', 'driftwood_teal', 'redwood_harbor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dockLength: { type: 'number', group: 'proportion', default: 5.2, min: 4.0, max: 6.4, step: 0.4 },
        hasHarborCanopy: { type: 'boolean', group: 'structure', default: true },
        hasDocksideProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Weathered Oak Pier', values: { colorway: 'weathered_oak', accentColor: '', dockLength: 5.2, hasHarborCanopy: true, hasDocksideProps: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Landing', values: { colorway: 'driftwood_teal', accentColor: '', dockLength: 4.0, hasHarborCanopy: false, hasDocksideProps: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Harbor Wharf', values: { colorway: 'redwood_harbor', accentColor: '', dockLength: 6.4, hasHarborCanopy: true, hasDocksideProps: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Wharf', values: { colorway: 'driftwood_teal', accentColor: '#FF9E2C', dockLength: 5.6, hasHarborCanopy: true, hasDocksideProps: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Cargo Jetty', values: { colorway: 'redwood_harbor', accentColor: '#FF9E2C', dockLength: 4.8, hasHarborCanopy: false, hasDocksideProps: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_rowboat', 'harbor_beacon_lantern', 'pirate_cargo_barrel', 'coastal_rope_bollard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeRecessedPanel, makeFlaredRoof, evalFlaredRoofY, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_oak', 'driftwood_teal', 'redwood_harbor'], 'weathered_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dockLength = clamp(options.dockLength, 4.0, 6.4, 5.2);
    const hasHarborCanopy = options.hasHarborCanopy !== undefined ? Boolean(options.hasHarborCanopy) : true;
    const hasDocksideProps = options.hasDocksideProps !== undefined ? Boolean(options.hasDocksideProps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, dockLength, hasHarborCanopy, hasDocksideProps, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        weathered_oak: { deck: '#9C6B3F', timber: '#6E4726', canopy: '#3B5C76', water: '#2A93A8', sand: '#D8BC88', rope: '#C9AD7E', ring: '#C93B4B', glow: '#FF9E2C' },
        driftwood_teal: { deck: '#8D8272', timber: '#5B534A', canopy: '#2E6E65', water: '#238296', sand: '#CFC09B', rope: '#C8B894', ring: '#D4573B', glow: '#FFBE42' },
        redwood_harbor: { deck: '#9B5636', timber: '#633520', canopy: '#7A323A', water: '#2B839E', sand: '#DCB982', rope: '#D1B37E', ring: '#D9434F', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const dockW = 2.65 * S;
    const dockLenS = dockLength * S;
    const L = strictLayout({
        S,
        plinthW: dockW + 1.45 * S,
        plinthH: 0.22 * S,
        plinthD: dockLenS + 1.25 * S,
        waterH: 0.16 * S,
        deckW: dockW,
        deckD: dockLenS,
        deckY: 1.08 * S,
        plankThick: 0.11 * S,
        rPiling: 0.155 * S,
        shoreD: 0.92 * S,
        shoreH: 0.96 * S,
        canopyW: 1.56 * S,
        canopyD: 1.92 * S,
        canopyH: 1.88 * S,
        canopyPitchH: 0.68 * S,
        canopyThick: 0.11 * S,
        canopySag: 0.06 * S,
        pilingPairs: Math.max(4, Math.round(dockLength / 1.25)),
        plankCount: Math.max(10, Math.round(dockLength / 0.36))
    });

    const matSand = makeMat('mat_dock_sand', 'stone_mineral', { color: pal.sand, roughness: 0.90, metalness: 0.02 });
    const matStone = makeMat('mat_dock_stone', 'stone_mineral', { color: '#757D88', roughness: 0.88, metalness: 0.02 });
    const matWater = makeMat('mat_dock_water', 'glass_clear', { color: pal.water, roughness: 0.14, metalness: 0.08, clearcoat: 0.55, clearcoatRoughness: 0.12 });
    const matDeck = makeMat('mat_dock_deck', 'wood_natural', { color: pal.deck, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset || 'subtle' });
    const matTimber = makeMat('mat_dock_timber', 'wood_natural', { color: pal.timber, roughness: 0.78, metalness: 0.02, weathering: roleProfile.weatheringPreset || 'subtle' });
    const matCanopy = makeMat('mat_dock_canopy', 'cloth_accent', { color: pal.canopy, roughness: 0.66, metalness: 0.04, microKind: 'roof_tiles' });
    const matRope = makeMat('mat_dock_rope', 'cloth_accent', { color: pal.rope, roughness: 0.84, metalness: 0.01, microKind: 'woven_basket' });
    const matIron = makeMat('mat_dock_iron', 'metal_hardware', { color: '#383F48', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_dock_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matRing = makeMat('mat_dock_ring', 'primary_surface', { color: pal.ring, roughness: 0.44, metalness: 0.04 });
    const matCream = makeMat('mat_dock_cream', 'secondary_trim', { color: '#F4ECDD', roughness: 0.48, metalness: 0.02 });
    const matGlow = makeMat('mat_dock_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dock_deck) matByName.mat_dock_deck.color.set(p.deck);
        if (matByName.mat_dock_timber) matByName.mat_dock_timber.color.set(p.timber);
        if (matByName.mat_dock_canopy) matByName.mat_dock_canopy.color.set(p.canopy);
        if (matByName.mat_dock_water) matByName.mat_dock_water.color.set(p.water);
        if (matByName.mat_dock_sand) matByName.mat_dock_sand.color.set(p.sand);
        if (matByName.mat_dock_rope) matByName.mat_dock_rope.color.set(p.rope);
        if (matByName.mat_dock_ring) matByName.mat_dock_ring.color.set(p.ring);
        if (matByName.mat_dock_lantern_glow) {
            matByName.mat_dock_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_dock_lantern_glow, g, 0.20);
            setNightEmissive(matByName.mat_dock_lantern_glow, g, 1.55);
        }
    });

    // 1. Seabed Plinth & Stylized Water Diorama Base
    const seabedPlinth = markNamedPart(makeMesh('dock_seabed_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.45), matSand));
    seabedPlinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(seabedPlinth);

    const waterSlab = markNamedPart(makeMesh('dock_water_surface', makeRoundedBox(L.plinthW - 0.18 * S, L.waterH, L.plinthD - 0.18 * S, 0.06 * S, 2, 2.5), matWater));
    waterSlab.position.set(0, L.plinthH + L.waterH * 0.5 - 0.02 * S, 0);
    animGroup.add(waterSlab);
    const waterTopY = L.plinthH + L.waterH - 0.02 * S;

    // 2. Shoreline Stone Abutment & Stepped Approach (-Z rear)
    const zRearDeck = -L.deckD * 0.5;
    const zFrontDeck = L.deckD * 0.5;
    const shoreZ = zRearDeck - L.shoreD * 0.28;
    const shoreAbutment = markNamedPart(makeMesh('dock_shore_abutment', makeRoundedBox(L.deckW + 0.62 * S, L.shoreH, L.shoreD, 0.08 * S, 2, 2.4, 0.92), matStone));
    shoreAbutment.position.set(0, L.plinthH + L.shoreH * 0.5 - 0.03 * S, shoreZ);
    animGroup.add(shoreAbutment);

    const stepW = 1.48 * S;
    for (let st = 0; st < 3; st++) {
        const stepH = (0.18 + st * 0.16) * S;
        const stepD = 0.28 * S;
        const stepMesh = makeMesh(`shore_step_${st + 1}`, makeRoundedBox(stepW - st * 0.04 * S, stepH, stepD, 0.03 * S, 1, 2.5), matTimber);
        stepMesh.position.set(0.32 * S, L.plinthH + stepH * 0.5 - 0.01 * S, shoreZ - L.shoreD * 0.44 + st * 0.22 * S);
        animGroup.add(stepMesh);
    }

    const rockGeo = makeSmoothBlob(0.34 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.28, scaleY: 0.78, scaleZ: 1.05 });
    for (const [ri, rx, rz, rs] of [
        [1, -(L.deckW * 0.5 + 0.26 * S), shoreZ + 0.28 * S, 1.0],
        [2, L.deckW * 0.5 + 0.24 * S, shoreZ + 0.36 * S, 0.85]
    ]) {
        const rock = makeMesh(`shore_boulder_${ri}`, rockGeo, matStone);
        rock.position.set(rx, waterTopY + 0.12 * S * rs, rz);
        rock.scale.setScalar(rs);
        rock.rotation.y = ri * 1.1;
        animGroup.add(rock);
    }
    rockGeo.dispose();

    // 3. Timber Pilings, Iron Bands, Longitudinal Stringers & Under-Deck Bracing
    const pilingX = L.deckW * 0.44;
    const pilingBotY = L.plinthH - 0.04 * S;
    const tallBollardH = L.deckY + 0.52 * S - pilingBotY;
    const stdPilingH = L.deckY + 0.34 * S - pilingBotY;

    const makePilingGeo = (h, r) => makeLatheProfile([
        [0, 0], [r * 1.18, 0], [r * 1.12, h * 0.14], [r * 0.98, h * 0.55],
        [r * 0.94, h * 0.94], [r * 0.82, h], [0, h]
    ], 12);
    const stdPilingGeo = makePilingGeo(stdPilingH, L.rPiling);
    const tallPilingGeo = makePilingGeo(tallBollardH, L.rPiling * 1.06);
    const bandGeo = makeLatheProfile([
        [0, 0], [L.rPiling * 1.08, 0], [L.rPiling * 1.08, 0.09 * S], [0, 0.09 * S]
    ], 12);

    const pilingZs = [];
    for (let i = 0; i < L.pilingPairs; i++) {
        const t = i / (L.pilingPairs - 1);
        const pz = zRearDeck + 0.32 * S + t * (L.deckD - 0.56 * S);
        pilingZs.push(pz);
        const isEnd = i === 0 || i === L.pilingPairs - 1;
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const pMesh = makeMesh(`dock_piling_${sideTag}_${i + 1}`, isEnd ? tallPilingGeo : stdPilingGeo, matTimber);
            pMesh.position.set(sgn * pilingX, pilingBotY, pz);
            pMesh.rotation.z = (rand() - 0.5) * 0.035;
            pMesh.rotation.x = (rand() - 0.5) * 0.03;
            animGroup.add(pMesh);

            const bMesh = makeMesh(`piling_band_${sideTag}_${i + 1}`, bandGeo, matIron);
            bMesh.position.set(sgn * pilingX, L.deckY + (isEnd ? 0.34 : 0.18) * S, pz);
            animGroup.add(bMesh);
        }

        const bearer = makeMesh(`cross_bearer_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.12 * S, 0.18 * S, 0.18 * S, 0.03 * S, 1, 2.5)), matTimber);
        bearer.position.set(0, L.deckY - L.plankThick * 0.5 - 0.16 * S, pz);
        animGroup.add(bearer);

        if (i < L.pilingPairs - 1) {
            const nextZ = zRearDeck + 0.32 * S + ((i + 1) / (L.pilingPairs - 1)) * (L.deckD - 0.56 * S);
            const sgn = i % 2 === 0 ? 1 : -1;
            makeStrutBetween(`pier_xbrace_${i + 1}`, [sgn * pilingX, waterTopY + 0.08 * S, pz], [sgn * pilingX, L.deckY - 0.16 * S, nextZ], 0.048 * S, matTimber, { parent: animGroup, embed: 0.04 * S });
        }
    }
    stdPilingGeo.dispose();
    tallPilingGeo.dispose();
    bandGeo.dispose();

    const stringerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.16 * S, L.deckD - 0.12 * S, 0.03 * S, 1, 2.5));
    for (const [si, sx] of [['l', pilingX - 0.16 * S], ['c', 0], ['r', -(pilingX - 0.16 * S)]]) {
        const st = makeMesh(`dock_stringer_${si}`, stringerGeo, matTimber);
        st.position.set(sx, L.deckY - L.plankThick * 0.5 - 0.08 * S, 0);
        animGroup.add(st);
    }
    stringerGeo.dispose();

    // 4. Chunky Vinyl-Chibi Timber Deck Planks & Side Curbs
    const deckGroup = markNamedPart(makeMesh('dock_deck_subframe', makeRoundedBox(L.deckW - 0.24 * S, 0.05 * S, L.deckD - 0.28 * S, 0.02 * S, 1, 2.5), matTimber));
    deckGroup.position.set(0, L.deckY - L.plankThick * 0.5 - 0.02 * S, 0);
    animGroup.add(deckGroup);

    const plankStep = L.deckD / L.plankCount;
    const plankBaseD = plankStep * 0.84;
    for (let p = 0; p < L.plankCount; p++) {
        const pz = zRearDeck + plankStep * (p + 0.5);
        const wJitter = (rand() - 0.5) * 0.12 * S;
        const yJitter = (rand() - 0.5) * 0.012 * S;
        const pGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + wJitter, L.plankThick, plankBaseD, 0.028 * S, 2, 2.45));
        const plank = makeMesh(`deck_plank_${p + 1}`, pGeo, p % 4 === 0 ? matTimber : matDeck);
        plank.position.set((rand() - 0.5) * 0.03 * S, L.deckY + yJitter, pz);
        plank.rotation.y = (rand() - 0.5) * 0.026;
        plank.rotation.z = (rand() - 0.5) * 0.018;
        animGroup.add(plank);
        pGeo.dispose();
    }

    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.10 * S, L.deckD - 0.18 * S, 0.025 * S, 1, 2.5));
    for (const [ci, cx] of [['l', L.deckW * 0.5 - 0.14 * S], ['r', -(L.deckW * 0.5 - 0.14 * S)]]) {
        const curb = makeMesh(`dock_curb_${ci}`, curbGeo, matTimber);
        curb.position.set(cx, L.deckY + L.plankThick * 0.5 + 0.042 * S, 0);
        animGroup.add(curb);
    }
    curbGeo.dispose();

    // 5. Pier-Tip Mooring Cleats & Rubber/Timber Bumpers (+Z front)
    const cleatPts = [[-0.14 * S, 0], [0.14 * S, 0], [0.10 * S, 0.06 * S], [0.22 * S, 0.09 * S], [0.20 * S, 0.13 * S], [-0.20 * S, 0.13 * S], [-0.22 * S, 0.09 * S], [-0.10 * S, 0.06 * S]];
    const cleatGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cleatPts, 0.09 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.012 * S }));
    for (const [ci, cx, cz, ry] of [
        ['l', L.deckW * 0.42, zFrontDeck - 0.56 * S, Math.PI * 0.5],
        ['r', -L.deckW * 0.42, zFrontDeck - 0.56 * S, -Math.PI * 0.5],
        ['front', 0, zFrontDeck - 0.16 * S, 0]
    ]) {
        const cleat = makeMesh(`mooring_cleat_${ci}`, cleatGeo, matIron);
        cleat.position.set(cx, L.deckY + L.plankThick * 0.5 - 0.005 * S, cz);
        cleat.rotation.y = ry;
        animGroup.add(cleat);
    }
    cleatGeo.dispose();

    const fenderFront = makeMesh('pier_fender_front', makeRoundedBox(L.deckW - 0.36 * S, 0.22 * S, 0.14 * S, 0.04 * S, 2, 2.4), matIron);
    fenderFront.position.set(0, L.deckY - 0.06 * S, zFrontDeck + 0.06 * S);
    animGroup.add(fenderFront);
    for (const sgn of [-1, 1]) {
        const sideFender = makeMesh(`pier_fender_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.13 * S, 0.20 * S, 0.92 * S, 0.04 * S, 2, 2.4), matIron);
        sideFender.position.set(sgn * (L.deckW * 0.5 + 0.05 * S), L.deckY - 0.06 * S, zFrontDeck - 0.65 * S);
        animGroup.add(sideFender);
    }

    // 6. Asymmetric Port-Side Rope Railing (-X side, leaving +X clear for boat boarding)
    const railX = -(L.deckW * 0.5 - 0.15 * S);
    const railTopY = L.deckY + 0.82 * S;
    const railZs = [zRearDeck + 0.85 * S, 0.15 * S, zFrontDeck - 0.92 * S];
    const stanchionGeo = makeRoundedBox(0.11 * S, 0.86 * S, 0.11 * S, 0.025 * S, 1, 2.5);
    for (let r = 0; r < railZs.length; r++) {
        const st = makeMesh(`rail_stanchion_${r + 1}`, stanchionGeo, matTimber);
        st.position.set(railX, L.deckY + 0.41 * S, railZs[r]);
        animGroup.add(st);
        if (r < railZs.length - 1) {
            const z0 = railZs[r], z1 = railZs[r + 1], zm = (z0 + z1) * 0.5;
            const ropeGeo = makeTaperedTube([
                [railX, railTopY - 0.06 * S, z0],
                [railX, railTopY - 0.20 * S, zm],
                [railX, railTopY - 0.06 * S, z1]
            ], 0.032 * S, 14, 8);
            animGroup.add(makeMesh(`rail_rope_${r + 1}`, ropeGeo, matRope));
            ropeGeo.dispose();
        }
    }
    stanchionGeo.dispose();

    // 7. Optional Hero Asymmetric Harbor Canopy & Hanging Compass Sign (structure knob 1)
    let roofMountPos = [0, L.deckY + 0.45 * S, 0];
    if (hasHarborCanopy) {
        const cX = -0.36 * S;
        const cZ = zRearDeck + 1.28 * S;
        const postBaseY = L.deckY + 0.02 * S;
        const cPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, L.canopyH, 0.15 * S, 0.03 * S, 1, 2.5));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const px = cX + sx * (L.canopyW * 0.42);
                const pz = cZ + sz * (L.canopyD * 0.40);
                const cp = makeMesh(`canopy_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cPostGeo, matTimber);
                cp.position.set(px, postBaseY + L.canopyH * 0.5, pz);
                animGroup.add(cp);
                makeStrutBetween(`canopy_brace_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [px, postBaseY + L.canopyH - 0.42 * S, pz], [px - sx * 0.30 * S, postBaseY + L.canopyH - 0.05 * S, pz], 0.036 * S, matTimber, { parent: animGroup, embed: 0.025 * S });
            }
        }
        cPostGeo.dispose();

        const roofBaseY = postBaseY + L.canopyH - 0.06 * S;
        const canopyRoof = markNamedPart(makeMesh('harbor_canopy_roof', makeFlaredRoof(L.canopyW + 0.46 * S, L.canopyPitchH, L.canopyD + 0.42 * S, L.canopyThick, L.canopySag, { ridgeAxis: 'x' }), matCanopy));
        canopyRoof.position.set(cX, roofBaseY, cZ);
        animGroup.add(canopyRoof);

        const ridge = makeMesh('canopy_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW + 0.54 * S, 0.14 * S, 0.16 * S, 0.03 * S, 1, 2.5)), matTimber);
        ridge.position.set(cX, roofBaseY + L.canopyPitchH + 0.04 * S, cZ);
        animGroup.add(ridge);

        const gHalfD = L.canopyD * 0.42;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 6; k++) {
            const gz = -gHalfD + (k / 6) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.canopyW * 0.42, gz, L.canopyW + 0.46 * S, L.canopyPitchH, L.canopyD + 0.42 * S, L.canopySag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.10 * S, 0.015 * S, { axis: 'x', cornerRadius: 0.015 * S });
        for (const sgn of [-1, 1]) {
            const gMesh = makeMesh(`canopy_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matDeck);
            gMesh.position.set(cX + sgn * (L.canopyW * 0.40), roofBaseY, cZ);
            animGroup.add(gMesh);
        }
        gableGeo.dispose();

        // Hanging Harbor Compass Signboard (twin chains + 512px maritime compass decal)
        const armX = cX + L.canopyW * 0.42;
        const armZ = cZ + L.canopyD * 0.40;
        const armY = postBaseY + L.canopyH - 0.16 * S;
        makeStrutBetween('dock_sign_bracket', [armX, armY, armZ], [armX + 0.62 * S, armY, armZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const signBoard = markNamedPart(makeMesh('dock_sign_board', makeRoundedBox(0.56 * S, 0.44 * S, 0.08 * S, 0.018 * S, 2, 2.5), matTimber));
        signBoard.position.set(armX + 0.34 * S, armY - 0.36 * S, armZ);
        animGroup.add(signBoard);
        for (const dx of [-0.16 * S, 0.16 * S]) {
            makeStrutBetween(`sign_chain_${dx > 0 ? 'l' : 'r'}`, [armX + 0.34 * S + dx, armY, armZ], [armX + 0.34 * S + dx, armY - 0.16 * S, armZ], 0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }

        const compassMat = makeCanvasDecal('mat_dock_compass_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.timber, primaryColor: '#E6B84C', accentColor: pal.canopy });
        }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });
        mountSurfaceDecal('dock_sign_compass_front', signBoard, compassMat, [0.42 * S, 0.36 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });
        mountSurfaceDecal('dock_sign_compass_back', signBoard, compassMat, [0.42 * S, 0.36 * S], { face: '-z', surfaceOffset: 0.008 * S, parent: animGroup });

        roofMountPos = [cX, roofBaseY + L.canopyPitchH + 0.14 * S, cZ];
    }

    // 8. Optional Dockside Maritime Props & Harbor Lantern Post (structure knob 2)
    if (hasDocksideProps) {
        // Harbor Lantern Post at front-left (+X, +Z) piling
        const lpX = pilingX;
        const lpZ = pilingZs[pilingZs.length - 1];
        const lpBaseY = L.deckY + 0.32 * S;
        const lpH = 1.62 * S;
        const lanternPost = markNamedPart(makeMesh('harbor_lantern_post', makeRoundedBox(0.14 * S, lpH, 0.14 * S, 0.03 * S, 1, 2.5), matTimber));
        lanternPost.position.set(lpX, lpBaseY + lpH * 0.5, lpZ);
        animGroup.add(lanternPost);

        const armTopY = lpBaseY + lpH - 0.12 * S;
        makeStrutBetween('lantern_bracket_arm', [lpX, armTopY, lpZ], [lpX - 0.44 * S, armTopY, lpZ], 0.026 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('lantern_bracket_brace', [lpX, armTopY - 0.30 * S, lpZ], [lpX - 0.28 * S, armTopY, lpZ], 0.02 * S, matIron, { parent: animGroup, embed: 0.025 * S });

        const lanX = lpX - 0.38 * S;
        const lanTopY = armTopY - 0.12 * S;
        makeStrutBetween('lantern_chain', [lanX, armTopY, lpZ], [lanX, lanTopY, lpZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        const lanCap = makeMesh('harbor_lantern_cap', makeLatheProfile([[0, 0], [0.16 * S, 0], [0.11 * S, 0.09 * S], [0.04 * S, 0.14 * S], [0, 0.14 * S]], 10), matBrass);
        lanCap.position.set(lanX, lanTopY - 0.10 * S, lpZ);
        const lanCore = markNamedPart(makeMesh('harbor_lantern_glow', makeRoundedBox(0.16 * S, 0.22 * S, 0.16 * S, 0.03 * S, 1, 2.5), matGlow, false));
        lanCore.position.set(lanX, lanTopY - 0.21 * S, lpZ);
        const lanBot = makeMesh('harbor_lantern_base', makeLatheProfile([[0, 0], [0.14 * S, 0], [0.15 * S, 0.06 * S], [0, 0.06 * S]], 10), matBrass);
        lanBot.position.set(lanX, lanTopY - 0.35 * S, lpZ);
        animGroup.add(lanCap, lanCore, lanBot);

        // Wooden Cargo Crate (recessed panel + diagonal plank)
        const crateS = 0.62 * S;
        const crateX = -0.68 * S;
        const crateZ = zFrontDeck - 1.55 * S;
        const crateMesh = markNamedPart(makeMesh('dock_cargo_crate', makeRecessedPanel(crateS, crateS, crateS, 0.08 * S, 0.04 * S, 0.018 * S), matDeck));
        crateMesh.position.set(crateX, L.deckY + L.plankThick * 0.5 + crateS * 0.5 - 0.01 * S, crateZ);
        crateMesh.rotation.y = 0.18;
        animGroup.add(crateMesh);

        // Staved Wooden Barrel with Iron Hoops
        const bH = 0.72 * S;
        const rBarrel = 0.26 * S;
        const barrelGeo = makeLatheProfile([
            [0, 0], [rBarrel * 0.86, 0], [rBarrel, bH * 0.30], [rBarrel * 1.04, bH * 0.50],
            [rBarrel, bH * 0.70], [rBarrel * 0.86, bH], [0, bH]
        ], 14);
        const bX = -0.64 * S;
        const bZ = zFrontDeck - 0.82 * S;
        const barrel = markNamedPart(makeMesh('dock_cargo_barrel', barrelGeo, matTimber));
        barrel.position.set(bX, L.deckY + L.plankThick * 0.5 - 0.01 * S, bZ);
        animGroup.add(barrel);
        barrelGeo.dispose();

        const hoopGeo = makeLatheProfile([[0, 0], [rBarrel * 1.03, 0], [rBarrel * 1.03, 0.045 * S], [0, 0.045 * S]], 14);
        for (const hy of [0.16 * S, bH - 0.20 * S]) {
            const hoop = makeMesh(`barrel_hoop_${hy > 0.3 * S ? 'top' : 'bot'}`, hoopGeo, matIron);
            hoop.position.set(bX, L.deckY + L.plankThick * 0.5 + hy, bZ);
            animGroup.add(hoop);
        }
        hoopGeo.dispose();

        // Coiled Mooring Rope on Deck
        const coilPts = [];
        for (let k = 0; k <= 24; k++) {
            const a = (k / 24) * Math.PI * 4;
            const rr = (0.12 + (k / 24) * 0.14) * S;
            coilPts.push([0.62 * S + Math.cos(a) * rr, L.deckY + L.plankThick * 0.5 + 0.032 * S, zFrontDeck - 0.98 * S + Math.sin(a) * rr]);
        }
        const coilGeo = makeTaperedTube(coilPts, 0.032 * S, 28, 7);
        animGroup.add(makeMesh('dock_rope_coil', coilGeo, matRope));
        coilGeo.dispose();

        // Stylized Life Preserver Ring mounted on front-right railing stanchion
        const rRing = 0.24 * S;
        const ringPts = [];
        for (let k = 0; k < 16; k++) {
            const a = (k / 16) * Math.PI * 2;
            ringPts.push([0, Math.cos(a) * rRing, Math.sin(a) * rRing]);
        }
        const ringGeo = makeTaperedTube(ringPts, 0.056 * S, 20, 8, { closed: true });
        const lifeRing = markNamedPart(makeMesh('dock_life_ring', ringGeo, matRing));
        lifeRing.position.set(railX + 0.08 * S, L.deckY + 0.52 * S, railZs[2]);
        animGroup.add(lifeRing);
        ringGeo.dispose();

        const bandCapGeo = makeRoundedBox(0.13 * S, 0.08 * S, 0.13 * S, 0.02 * S, 1, 2.5);
        for (let q = 0; q < 4; q++) {
            const a = q * Math.PI * 0.5;
            const rb = makeMesh(`life_ring_band_${q + 1}`, bandCapGeo, matCream);
            rb.position.set(railX + 0.08 * S, L.deckY + 0.52 * S + Math.cos(a) * rRing, railZs[2] + Math.sin(a) * rRing);
            animGroup.add(rb);
        }
        bandCapGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.deckY + L.plankThick * 0.5, zFrontDeck - 0.25 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, roofMountPos, [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0.42 * S, L.deckY + L.plankThick * 0.5, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([seabedPlinth, waterSlab], { name: 'col_dock_water_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([deckGroup, shoreAbutment], { name: 'col_dock_pier_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}