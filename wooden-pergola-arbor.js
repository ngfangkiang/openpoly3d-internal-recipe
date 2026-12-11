// Asset: wooden_pergola_arbor | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi garden pergola arbor with arched rafters, side trellises, climbing vines, and hanging lanterns.
export const meta = {
    id: 'wooden_pergola_arbor',
    name: 'Wooden Pergola Arbor',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['garden_walkway', 'hanging_lanterns', 'equippable_sockets'],
    sceneTags: ['pergola', 'arbor', 'garden', 'wooden', 'trellis', 'vines', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cedar_blossom', options: ['cedar_blossom', 'whitewash_wisteria', 'dark_teak_ivy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spanWidth: { type: 'number', group: 'proportion', default: 3.2, min: 2.6, max: 3.8, step: 0.3 },
        rafterCount: { type: 'integer', group: 'structure', default: 5, min: 4, max: 7, step: 1 },
        hasVinesAndLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cedar Blossom Arbor', values: { colorway: 'cedar_blossom', accentColor: '', spanWidth: 3.2, rafterCount: 5, hasVinesAndLanterns: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Timber Frame', values: { colorway: 'cedar_blossom', accentColor: '', spanWidth: 2.6, rafterCount: 4, hasVinesAndLanterns: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Wisteria Pergola', values: { colorway: 'whitewash_wisteria', accentColor: '', spanWidth: 3.8, rafterCount: 7, hasVinesAndLanterns: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Teak Arbor', values: { colorway: 'dark_teak_ivy', accentColor: '#FF9E2C', spanWidth: 3.2, rafterCount: 6, hasVinesAndLanterns: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Whitewash Pavilion', values: { colorway: 'whitewash_wisteria', accentColor: '#FFB84D', spanWidth: 3.5, rafterCount: 5, hasVinesAndLanterns: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['garden_stone_bench', 'wooden_planter_barrel', 'stone_garden_lantern', 'cobblestone_garden_path'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_blossom', 'whitewash_wisteria', 'dark_teak_ivy'], 'cedar_blossom');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spanWidth = clamp(options.spanWidth, 2.6, 3.8, 3.2);
    const rafterCount = clampInt(options.rafterCount, 4, 7, 5);
    const hasVinesAndLanterns = options.hasVinesAndLanterns !== undefined ? Boolean(options.hasVinesAndLanterns) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, spanWidth, rafterCount, hasVinesAndLanterns, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cedar_blossom: { timber: '#9C6B3F', timberDark: '#6E4726', stone: '#828A94', foliage: '#4F9E45', blossom: '#F48FB1', glow: '#FF9E2C' },
        whitewash_wisteria: { timber: '#EDE5D8', timberDark: '#B8A896', stone: '#969DA6', foliage: '#4C9658', blossom: '#A682E6', glow: '#FFD06B' },
        dark_teak_ivy: { timber: '#6B4528', timberDark: '#472C19', stone: '#6A717A', foliage: '#357A42', blossom: '#F2B84B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_blossom;
    const glowHex = resolveHex(accentColor, pal.glow);

    const spanW = spanWidth * S;
    const depth = 2.15 * S;
    const plinthH = 0.22 * S;
    const pedH = 0.34 * S;
    const postH = 2.15 * S;
    const postBaseY = plinthH + pedH + 0.02 * S;
    const beamY = postBaseY + postH - 0.06 * S;
    const archH = 0.34 * S;
    const roofTopY = beamY + 0.20 * S + archH + 0.09 * S;

    const L = strictLayout({
        S, spanW, depth, plinthH, pedH, postH, postBaseY, beamY, archH, roofTopY,
        plinthW: (spanWidth + 1.15) * S,
        plinthD: 3.15 * S,
        postHalfX: spanW * 0.5,
        postHalfZ: depth * 0.5,
        postW: 0.20 * S,
        rafterSpanZ: depth + 0.96 * S,
        beamLenX: spanW + 1.04 * S,
        rafterCount,
        hasVinesAndLanterns
    });

    const matTimber = makeMat('mat_pergola_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.02 });
    const matTimberDark = makeMat('mat_pergola_timber_dark', 'wood_natural', { color: pal.timberDark, roughness: 0.76, metalness: 0.02 });
    const matStone = makeMat('mat_pergola_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matSoil = makeMat('mat_pergola_soil', 'stone_mineral', { color: '#4E3929', roughness: 0.90, metalness: 0.0 });
    const matFoliage = makeMat('mat_pergola_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.66, metalness: 0.02 });
    const matBlossom = makeMat('mat_pergola_blossom', 'cloth_accent', { color: pal.blossom, roughness: 0.44, metalness: 0.04 });
    const matIron = makeMat('mat_pergola_iron', 'metal_hardware', { color: '#383E48', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_pergola_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matGlass = makeMat('mat_pergola_glass', 'glass_clear', { color: '#C6E6F5', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false });
    const matGlow = makeMat('mat_pergola_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_blossom;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pergola_timber) matByName.mat_pergola_timber.color.set(p.timber);
        if (matByName.mat_pergola_timber_dark) matByName.mat_pergola_timber_dark.color.set(p.timberDark);
        if (matByName.mat_pergola_stone) matByName.mat_pergola_stone.color.set(p.stone);
        if (matByName.mat_pergola_foliage) matByName.mat_pergola_foliage.color.set(p.foliage);
        if (matByName.mat_pergola_blossom) matByName.mat_pergola_blossom.color.set(p.blossom);
        if (matByName.mat_pergola_lantern_glow) {
            matByName.mat_pergola_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_pergola_lantern_glow, g, 0.20);
            setNightEmissive(matByName.mat_pergola_lantern_glow, g, 1.55);
        }
    });

    // 1. Stepped Garden Flagstone Plinth & Walkway
    const plinth = markNamedPart(makeMesh('pergola_stone_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const stepGeo = makeRoundedBox(1.18 * S, 0.055 * S, 0.62 * S, 0.02 * S, 1, 2.5);
    for (const [si, sz] of [-0.88 * S, 0, 0.88 * S].entries()) {
        const step = makeMesh(`walkway_flagstone_${si + 1}`, stepGeo, matStone);
        step.position.set((rand() - 0.5) * 0.04 * S, L.plinthH + 0.014 * S, sz);
        step.rotation.y = (rand() - 0.5) * 0.05;
        animGroup.add(step);
    }
    stepGeo.dispose();

    const curbGeo = makeRoundedBox(0.18 * S, 0.075 * S, L.plinthD - 0.36 * S, 0.025 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const curb = makeMesh(`plinth_curb_${sx > 0 ? 'l' : 'r'}`, curbGeo, matStone);
        curb.position.set(sx * (L.plinthW * 0.5 - 0.16 * S), L.plinthH + 0.024 * S, 0);
        animGroup.add(curb);
    }
    curbGeo.dispose();

    // 2. Corner Stone Pedestals, Wrought-Iron Shoes & Tapered Timber Columns
    const pedGeo = makeRoundedBox(0.36 * S, L.pedH, 0.36 * S, 0.04 * S, 2, 2.45, 0.90);
    const pedCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.41 * S, 0.065 * S, 0.41 * S, 0.02 * S, 1, 2.5));
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.12 * S, 0.24 * S, 0.018 * S, 1, 2.5));
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postW, 0.028 * S, 2, 2.45, 0.94));
    const capCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.27 * S, 0.11 * S, 0.27 * S, 0.022 * S, 1, 2.5));
    const rivetGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.022 * S, 8);
    rivetGeo.rotateX(Math.PI * 0.5);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * L.postHalfX;
            const pz = sz * L.postHalfZ;

            const ped = makeMesh(`column_pedestal_${tag}`, pedGeo, matStone);
            ped.position.set(px, L.plinthH + L.pedH * 0.5 - 0.015 * S, pz);
            const pedCap = makeMesh(`column_pedestal_cap_${tag}`, pedCapGeo, matStone);
            pedCap.position.set(px, L.plinthH + L.pedH + 0.008 * S, pz);
            const shoe = makeMesh(`column_iron_shoe_${tag}`, shoeGeo, matIron);
            shoe.position.set(px, L.postBaseY + 0.045 * S, pz);
            const col = markNamedPart(makeMesh(`pergola_column_${tag}`, colGeo, matTimber));
            col.position.set(px, L.postBaseY + L.postH * 0.5, pz);
            const capCollar = makeMesh(`column_capital_${tag}`, capCollarGeo, matTimberDark);
            capCollar.position.set(px, L.beamY - 0.11 * S, pz);
            const rivet = makeMesh(`shoe_rivet_${tag}`, rivetGeo, matBrass);
            rivet.position.set(px, L.postBaseY + 0.048 * S, pz + sz * 0.122 * S);

            animGroup.add(ped, pedCap, shoe, col, capCollar, rivet);
        }
    }
    pedGeo.dispose(); pedCapGeo.dispose(); shoeGeo.dispose(); colGeo.dispose(); capCollarGeo.dispose(); rivetGeo.dispose();

    // 3. Side Lattice Trellis Panels (Trimmed Between Column Faces, Stepped Thickness)
    const railLenZ = L.depth - L.postW + 0.04 * S;
    const trellisRailGeo = makeRoundedBox(0.08 * S, 0.09 * S, railLenZ, 0.016 * S, 1, 2.5);
    const trellisBotY = L.postBaseY + 0.34 * S;
    const trellisTopY = L.beamY - 0.24 * S;
    const trellisSpanY = trellisTopY - trellisBotY;
    const vSlatGeo = makeRoundedBox(0.048 * S, trellisSpanY - 0.02 * S, 0.046 * S, 0.01 * S, 1, 2.5);
    const hSlatGeo = makeRoundedBox(0.030 * S, 0.042 * S, railLenZ - 0.02 * S, 0.008 * S, 1, 2.5);

    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        const tx = sx * L.postHalfX;
        const railBot = makeMesh(`trellis_rail_bot_${sTag}`, trellisRailGeo, matTimberDark);
        railBot.position.set(tx, trellisBotY, 0);
        const railTop = makeMesh(`trellis_rail_top_${sTag}`, trellisRailGeo, matTimberDark);
        railTop.position.set(tx, trellisTopY, 0);
        animGroup.add(railBot, railTop);

        for (let vi = 0; vi < 3; vi++) {
            const vz = (-0.54 + vi * 0.54) * S;
            const vSlat = makeMesh(`trellis_vslat_${sTag}_${vi + 1}`, vSlatGeo, matTimber);
            vSlat.position.set(tx, (trellisBotY + trellisTopY) * 0.5, vz);
            animGroup.add(vSlat);
        }
        for (let hi = 0; hi < 3; hi++) {
            const hy = trellisBotY + trellisSpanY * (0.25 + hi * 0.25);
            const hSlat = makeMesh(`trellis_hslat_${sTag}_${hi + 1}`, hSlatGeo, matTimber);
            hSlat.position.set(tx, hy, 0);
            animGroup.add(hSlat);
        }
    }
    trellisRailGeo.dispose(); vSlatGeo.dispose(); hSlatGeo.dispose();

    // 4. Twin Scrolled Carrier Beams (X-Axis), Tie Plates & 8 Knee Braces
    const bHalfX = L.beamLenX * 0.5;
    const beamH = 0.20 * S;
    const beamPts = [
        [-bHalfX, 0.06 * S],
        [-bHalfX + 0.14 * S, 0.01 * S],
        [-bHalfX + 0.28 * S, 0],
        [bHalfX - 0.28 * S, 0],
        [bHalfX - 0.14 * S, 0.01 * S],
        [bHalfX, 0.06 * S],
        [bHalfX - 0.03 * S, beamH],
        [-bHalfX + 0.03 * S, beamH]
    ];
    const carrierBeamGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(beamPts, 0.088 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.015 * S }));
    const tiePlateGeo = makeRoundedBox(0.24 * S, 0.16 * S, 0.022 * S, 0.006 * S, 1, 2.5);

    for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        for (const sideOff of [-1, 1]) {
            const bm = markNamedPart(makeMesh(`carrier_beam_${zTag}_${sideOff > 0 ? 'o' : 'i'}`, carrierBeamGeo, matTimberDark));
            bm.position.set(0, L.beamY - 0.04 * S, sz * L.postHalfZ + sideOff * 0.112 * S);
            animGroup.add(bm);
        }
        for (const sx of [-1, 1]) {
            const tp = makeMesh(`beam_tie_plate_${sx > 0 ? 'l' : 'r'}_${zTag}`, tiePlateGeo, matIron);
            tp.position.set(sx * L.postHalfX, L.beamY + 0.055 * S, sz * (L.postHalfZ + 0.168 * S));
            animGroup.add(tp);
            makeStrutBetween(
                `knee_brace_x_${sx > 0 ? 'l' : 'r'}_${zTag}`,
                [sx * (L.postHalfX - 0.05 * S), L.beamY - 0.48 * S, sz * L.postHalfZ],
                [sx * (L.postHalfX - 0.50 * S), L.beamY + 0.02 * S, sz * L.postHalfZ],
                0.042 * S, matTimberDark, { parent: animGroup, embed: 0.03 * S }
            );
            makeStrutBetween(
                `knee_brace_z_${sx > 0 ? 'l' : 'r'}_${zTag}`,
                [sx * L.postHalfX, L.beamY - 0.46 * S, sz * (L.postHalfZ - 0.05 * S)],
                [sx * L.postHalfX, L.beamY - 0.04 * S, sz * (L.postHalfZ - 0.46 * S)],
                0.038 * S, matTimberDark, { parent: animGroup, embed: 0.03 * S }
            );
        }
    }
    carrierBeamGeo.dispose(); tiePlateGeo.dispose();

    // 5. Arched Overhead Cross-Rafters (Structure Knob: rafterCount) & Shade Purlin Slats
    const rHalfZ = L.rafterSpanZ * 0.5;
    const rafterThickY = 0.13 * S;
    const evalArchY = (z) => {
        const u = clamp(z / rHalfZ, -1, 1, 0);
        return L.archH * (1 - u * u);
    };
    const rafterPts = [];
    const rSteps = 12;
    for (let i = 0; i <= rSteps; i++) {
        const rz = -rHalfZ + (i / rSteps) * L.rafterSpanZ;
        const tipDrop = (i === 0 || i === rSteps) ? 0.035 * S : 0;
        rafterPts.push([rz, evalArchY(rz) + tipDrop]);
    }
    for (let i = rSteps; i >= 0; i--) {
        const rz = -rHalfZ + (i / rSteps) * L.rafterSpanZ;
        rafterPts.push([rz, evalArchY(rz) + rafterThickY]);
    }
    const rafterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rafterPts, 0.085 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S }));
    const rafterBaseY = L.beamY + 0.12 * S;
    const rafterSpanX = L.spanW + 0.54 * S;

    for (let ri = 0; ri < L.rafterCount; ri++) {
        const frac = L.rafterCount > 1 ? (ri / (L.rafterCount - 1)) - 0.5 : 0;
        const rx = frac * rafterSpanX;
        const rafter = markNamedPart(makeMesh(`arbor_rafter_${ri + 1}`, rafterGeo, matTimber));
        rafter.position.set(rx, rafterBaseY, 0);
        animGroup.add(rafter);
    }
    rafterGeo.dispose();

    const purlinGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spanW + 0.90 * S, 0.055 * S, 0.072 * S, 0.012 * S, 1, 2.5));
    for (const [pi, pzFrac] of [-0.74, -0.37, 0, 0.37, 0.74].entries()) {
        const pz = pzFrac * rHalfZ;
        const purlin = makeMesh(`arbor_purlin_${pi + 1}`, purlinGeo, matTimberDark);
        purlin.position.set(0, rafterBaseY + evalArchY(pz) + rafterThickY + 0.016 * S, pz);
        animGroup.add(purlin);
    }
    purlinGeo.dispose();

    // 6. Front Center Botanical Crest Medallion (512px Canvas Decal)
    const crestHost = markNamedPart(makeMesh('arbor_front_crest_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.36 * S, 0.07 * S, 0.018 * S, 2, 2.4)), matTimberDark));
    crestHost.position.set(0, L.beamY + 0.08 * S, L.postHalfZ + 0.195 * S);
    animGroup.add(crestHost);

    const crestDecalMat = makeCanvasDecal('mat_pergola_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.timberDark, primaryColor: '#E6B84C', accentColor: pal.blossom });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.16 });
    mountSurfaceDecal('arbor_crest_motif', crestHost, crestDecalMat, [0.42 * S, 0.28 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    // 7. Hero Asymmetric Accent (Always Present): Front-Left Corner Planter Box & Shrub
    const planterX = Math.min(L.postHalfX + 0.22 * S, L.plinthW * 0.5 - 0.36 * S);
    const planterZ = Math.min(L.postHalfZ + 0.24 * S, L.plinthD * 0.5 - 0.34 * S);
    const planterBox = markNamedPart(makeMesh('corner_planter_box', makeRoundedBox(0.50 * S, 0.36 * S, 0.50 * S, 0.03 * S, 2, 2.45, 1.06), matTimberDark));
    planterBox.position.set(planterX, L.plinthH + 0.17 * S, planterZ);
    const planterSoil = makeMesh('corner_planter_soil', makeRoundedBox(0.42 * S, 0.05 * S, 0.42 * S, 0.015 * S, 1, 2.5), matSoil);
    planterSoil.position.set(planterX, L.plinthH + 0.33 * S, planterZ);
    const shrubMain = makeMesh('corner_planter_shrub_1', makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.15, scaleY: 0.92, scaleZ: 1.12, seed: 11 }), matFoliage);
    shrubMain.position.set(planterX, L.plinthH + 0.46 * S, planterZ);
    const shrubBud = makeMesh('corner_planter_blossom_1', makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.1, scaleY: 0.9, scaleZ: 1.1, seed: 17 }), matBlossom);
    shrubBud.position.set(planterX + 0.09 * S, L.plinthH + 0.58 * S, planterZ + 0.08 * S);
    animGroup.add(planterBox, planterSoil, shrubMain, shrubBud);

    // 8. Structure Knob: Climbing Vines, Cloud-Puff Blossoms, Hanging Lanterns & Side Bench
    if (L.hasVinesAndLanterns) {
        const vineSpecs = [
            { name: 'climbing_vine_fl', sx: 1, sz: 1, startDeg: 25 },
            { name: 'climbing_vine_rb', sx: -1, sz: -1, startDeg: 145 }
        ];
        for (const vs of vineSpecs) {
            const pts = [];
            const rVine = 0.122 * S;
            for (let k = 0; k <= 14; k++) {
                const t = k / 14;
                const ang = (vs.startDeg + t * 440) * (Math.PI / 180);
                const vx = vs.sx * L.postHalfX + Math.cos(ang) * rVine;
                const vz = vs.sz * L.postHalfZ + Math.sin(ang) * rVine;
                const vy = L.postBaseY + 0.08 * S + t * (L.postH + 0.12 * S);
                pts.push([vx, vy, vz]);
            }
            const vineMesh = markNamedPart(makeMesh(vs.name, makeTaperedTube(pts, [0.032 * S, 0.024 * S, 0.014 * S], 18, 7), matTimberDark));
            animGroup.add(vineMesh);
        }

        const topVinePts = [
            [L.postHalfX + 0.12 * S, rafterBaseY + 0.10 * S, L.postHalfZ],
            [L.postHalfX * 0.45, rafterBaseY + L.archH + 0.14 * S, 0.25 * S],
            [-L.postHalfX * 0.35, rafterBaseY + L.archH + 0.12 * S, -0.35 * S],
            [-L.postHalfX - 0.10 * S, rafterBaseY + 0.10 * S, -L.postHalfZ]
        ];
        const topVine = makeMesh('canopy_draping_vine', makeTaperedTube(topVinePts, [0.024 * S, 0.028 * S, 0.020 * S], 16, 7), matTimberDark);
        animGroup.add(topVine);

        const canopyClusters = [
            [L.postHalfX + 0.05 * S, rafterBaseY + 0.18 * S, L.postHalfZ + 0.05 * S, 0.38 * S, 1.2, 0.78, 1.15],
            [L.postHalfX * 0.62, rafterBaseY + L.archH + 0.14 * S, L.postHalfZ * 0.55, 0.42 * S, 1.3, 0.72, 1.18],
            [L.postHalfX * 0.15, rafterBaseY + L.archH + 0.20 * S, 0.12 * S, 0.44 * S, 1.35, 0.70, 1.12],
            [-L.postHalfX * 0.48, rafterBaseY + L.archH + 0.14 * S, -0.32 * S, 0.40 * S, 1.25, 0.75, 1.16],
            [-L.postHalfX - 0.04 * S, rafterBaseY + 0.16 * S, -L.postHalfZ - 0.04 * S, 0.36 * S, 1.18, 0.80, 1.14],
            [L.postHalfX + 0.12 * S, L.postBaseY + L.postH * 0.55, L.postHalfZ + 0.06 * S, 0.22 * S, 1.0, 1.1, 1.0],
            [-L.postHalfX - 0.12 * S, L.postBaseY + L.postH * 0.62, -L.postHalfZ - 0.04 * S, 0.20 * S, 1.0, 1.1, 1.0]
        ];
        for (const [ci, [cx, cy, cz, cr, sx, sy, sz]] of canopyClusters.entries()) {
            const fol = makeMesh(`vine_foliage_puff_${ci + 1}`, makeSmoothBlob(cr, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 31 + ci * 7 }), matFoliage);
            fol.position.set(cx, cy, cz);
            animGroup.add(fol);

            const blos = makeMesh(`vine_blossom_puff_${ci + 1}`, makeSmoothBlob(cr * 0.48, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.12, seed: 61 + ci * 5 }), matBlossom);
            blos.position.set(cx + (ci % 2 === 0 ? 0.14 : -0.14) * S, cy + cr * 0.42, cz + (ci % 2 === 0 ? 0.10 : -0.10) * S);
            animGroup.add(blos);
        }

        // Hanging Wrought-Iron Garden Lanterns (Physically Bridged by Iron Chains)
        const rLantern = 0.11 * S;
        const lanternCapGeo = makeLatheProfile([
            [0, 0], [rLantern * 1.18, 0.01 * S], [rLantern * 0.96, 0.055 * S],
            [rLantern * 0.36, 0.11 * S], [rLantern * 0.18, 0.13 * S], [0, 0.14 * S]
        ], 10);
        const lanternBaseGeo = makeLatheProfile([
            [0, 0], [rLantern * 0.45, 0.015 * S], [rLantern * 0.95, 0.05 * S], [0, 0.055 * S]
        ], 10);
        const lanternGlassGeo = makeRoundedBox(rLantern * 1.38, 0.20 * S, rLantern * 1.38, 0.02 * S, 1, 2.5);
        const lanternCoreGeo = makeSmoothBlob(0.048 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.85, seed: 9 });

        const lanternPositions = [
            { tag: 'fr', x: -L.postHalfX * 0.56, z: L.postHalfZ * 0.42, drop: 0.48 * S },
            { tag: 'bl', x: L.postHalfX * 0.56, z: -L.postHalfZ * 0.42, drop: 0.42 * S }
        ];
        for (const lp of lanternPositions) {
            const topY = rafterBaseY + evalArchY(lp.z) + 0.04 * S;
            const bodyY = topY - lp.drop;
            makeStrutBetween(`lantern_chain_${lp.tag}`, [lp.x, topY, lp.z], [lp.x, bodyY + 0.21 * S, lp.z], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });

            const lCap = markNamedPart(makeMesh(`hanging_lantern_cap_${lp.tag}`, lanternCapGeo, matIron));
            lCap.position.set(lp.x, bodyY + 0.10 * S, lp.z);
            const lBase = makeMesh(`hanging_lantern_base_${lp.tag}`, lanternBaseGeo, matIron);
            lBase.position.set(lp.x, bodyY - 0.145 * S, lp.z);
            const lGlass = makeMesh(`hanging_lantern_glass_${lp.tag}`, lanternGlassGeo, matGlass, false);
            lGlass.position.set(lp.x, bodyY, lp.z);
            const lCore = makeMesh(`hanging_lantern_core_${lp.tag}`, lanternCoreGeo, matGlow, false);
            lCore.position.set(lp.x, bodyY - 0.01 * S, lp.z);
            animGroup.add(lCap, lBase, lGlass, lCore);
        }
        lanternCapGeo.dispose(); lanternBaseGeo.dispose(); lanternGlassGeo.dispose(); lanternCoreGeo.dispose();

        // Asymmetric Built-In Garden Bench Along Right (-X) Trellis Bay
        const benchX = -L.postHalfX + 0.30 * S;
        const benchSeat = markNamedPart(makeMesh('arbor_side_bench_seat', bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, 0.07 * S, L.depth - 0.42 * S, 0.018 * S, 1, 2.5)), matTimber));
        benchSeat.position.set(benchX, L.plinthH + 0.44 * S, 0);
        const benchLegGeo = makeRoundedBox(0.38 * S, 0.42 * S, 0.08 * S, 0.015 * S, 1, 2.5);
        for (const bz of [-(L.depth * 0.5 - 0.34 * S), L.depth * 0.5 - 0.34 * S]) {
            const bLeg = makeMesh(`arbor_bench_leg_${bz > 0 ? 'f' : 'b'}`, benchLegGeo, matTimberDark);
            bLeg.position.set(benchX, L.plinthH + 0.21 * S, bz);
            animGroup.add(bLeg);
        }
        benchLegGeo.dispose();
        animGroup.add(benchSeat);
    }

    // 9. Standard Sockets & Pass-Through Architectural Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.depth * 0.5 + 0.35 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.roofTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, L.plinthH + 0.04 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_pergola_plinth', type: 'box', parentNode: animGroup,
        center: [0, L.plinthH * 0.5, 0], halfExtents: [L.plinthW * 0.5, L.plinthH * 0.5, L.plinthD * 0.5],
        layer: 'architecture'
    });
    for (const sx of [-1, 1]) {
        addCollider({
            name: `col_pergola_side_${sx > 0 ? 'l' : 'r'}`, type: 'box', parentNode: animGroup,
            center: [sx * L.postHalfX, L.plinthH + (L.beamY - L.plinthH) * 0.5, 0],
            halfExtents: [0.24 * S, (L.beamY - L.plinthH) * 0.5, L.postHalfZ + 0.22 * S],
            layer: 'architecture'
        });
    }
    addCollider({
        name: 'col_pergola_canopy', type: 'box', parentNode: animGroup,
        center: [0, L.beamY + (L.roofTopY - L.beamY) * 0.5, 0],
        halfExtents: [L.beamLenX * 0.5, (L.roofTopY - L.beamY) * 0.5, L.rafterSpanZ * 0.5],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}