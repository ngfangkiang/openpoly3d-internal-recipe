// Asset: wooden_torii_archway | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Traditional Myojin-style wooden torii shrine archway with upswept kasagi, shimenawa rope, hanging lanterns, and asymmetric stone toro.
export const meta = {
    id: 'wooden_torii_archway',
    name: 'Wooden Torii Archway',
    pack: 'feudal_japan',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['shrine_gate', 'night_lanterns', 'equippable_sockets'],
    sceneTags: ['torii', 'archway', 'shrine', 'gate', 'feudal_japan', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vermilion_lacquer', options: ['vermilion_lacquer', 'weathered_cedar', 'imperial_ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archSpan: { type: 'number', group: 'proportion', default: 3.4, min: 2.8, max: 4.2, step: 0.2 },
        hasLanternsAndShimenawa: { type: 'boolean', group: 'structure', default: true },
        hasSideShrineStone: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vermilion Shrine Gate',
            values: { colorway: 'vermilion_lacquer', accentColor: '', archSpan: 3.4, hasLanternsAndShimenawa: true, hasSideShrineStone: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Forest Trail Torii',
            values: { colorway: 'weathered_cedar', accentColor: '', archSpan: 2.8, hasLanternsAndShimenawa: false, hasSideShrineStone: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Imperial Torii',
            values: { colorway: 'vermilion_lacquer', accentColor: '', archSpan: 4.2, hasLanternsAndShimenawa: true, hasSideShrineStone: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Lit Shrine',
            values: { colorway: 'imperial_ebony', accentColor: '#FF9E2C', archSpan: 3.6, hasLanternsAndShimenawa: true, hasSideShrineStone: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Cedar Garden Arch',
            values: { colorway: 'weathered_cedar', accentColor: '#FFBE42', archSpan: 3.8, hasLanternsAndShimenawa: false, hasSideShrineStone: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['stone_shrine_lantern', 'feudal_shrine_pavilion', 'wooden_offering_box', 'sakura_shrine_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vermilion_lacquer', 'weathered_cedar', 'imperial_ebony'], 'vermilion_lacquer');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archSpan = clamp(options.archSpan, 2.8, 4.2, 3.4);
    const hasLanternsAndShimenawa = options.hasLanternsAndShimenawa !== undefined ? Boolean(options.hasLanternsAndShimenawa) : true;
    const hasSideShrineStone = options.hasSideShrineStone !== undefined ? Boolean(options.hasSideShrineStone) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archSpan, hasLanternsAndShimenawa, hasSideShrineStone, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        vermilion_lacquer: { wood: '#C93B3B', darkWood: '#2D3038', stone: '#7C848F', stoneLight: '#969EA8', brass: '#D8A84E', glow: '#FF9E2C' },
        weathered_cedar: { wood: '#9C6B3F', darkWood: '#4B3423', stone: '#787E84', stoneLight: '#91979D', brass: '#C79B4B', glow: '#FFBE42' },
        imperial_ebony: { wood: '#433D47', darkWood: '#24262E', stone: '#6E7480', stoneLight: '#888F9B', brass: '#E2B659', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.vermilion_lacquer;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfSpan = archSpan * 0.5 * S;
    const plinthH = 0.24 * S;
    const pillarBaseY = plinthH - 0.02 * S;
    const pillarH = 4.15 * S;
    const pillarTopY = pillarBaseY + pillarH;
    const shimakiY = pillarTopY + 0.14 * S;
    const kasagiY = shimakiY + 0.22 * S;

    const L = strictLayout({
        S,
        halfSpan,
        plinthW: (archSpan + 2.5) * S,
        plinthH,
        plinthD: 2.55 * S,
        pillarBaseY,
        pillarH,
        pillarTopY,
        pillarCantX: 0.14 * S,
        rPillar: 0.22 * S,
        rNemaki: 0.28 * S,
        rKamebara: 0.38 * S,
        rDaiwa: 0.26 * S,
        nukiY: pillarTopY - 0.84 * S,
        nukiW: (archSpan + 1.75) * S,
        nukiH: 0.26 * S,
        nukiD: 0.20 * S,
        shimakiY,
        shimakiHalfW: halfSpan + 1.08 * S,
        shimakiH: 0.22 * S,
        shimakiD: 0.44 * S,
        kasagiY,
        kasagiHalfW: halfSpan + 1.24 * S,
        kasagiH: 0.24 * S,
        kasagiD: 0.62 * S,
        kasagiLift: 0.34 * S,
        kasagiTopY: kasagiY + 0.14 * S,
        plaqueW: 0.62 * S,
        plaqueH: 0.82 * S,
        plaqueD: 0.14 * S
    });

    const matWood = makeMat('mat_torii_wood', 'wood_natural', {
        color: pal.wood,
        roughness: colorway === 'vermilion_lacquer' ? 0.54 : 0.72,
        metalness: 0.03,
        weathering: roleProfile.weatheringPreset
    });
    const matDarkWood = makeMat('mat_torii_dark_wood', 'secondary_trim', {
        color: pal.darkWood,
        roughness: 0.66,
        metalness: 0.04,
        microKind: 'wood',
        weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_torii_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset
    });
    const matStoneLight = makeMat('mat_torii_stone_light', 'stone_mineral', {
        color: pal.stoneLight,
        roughness: 0.86,
        metalness: 0.02
    });
    const matBrass = makeMat('mat_torii_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_torii_iron', 'metal_hardware', {
        color: '#343A44',
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.86
    });
    const matStraw = makeMat('mat_torii_shimenawa', 'cloth_accent', {
        color: '#D8BC7A',
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'woven_basket'
    });
    const matPaper = makeMat('mat_torii_shide', 'cloth_accent', {
        color: '#FFF6E5',
        roughness: 0.76,
        metalness: 0.01
    });
    const matMoss = makeMat('mat_torii_moss', 'primary_surface', {
        color: '#56A846',
        roughness: 0.85,
        metalness: 0.02
    });
    const matLanternGlow = makeMat('mat_torii_lantern_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.16,
        metalness: 0.04,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vermilion_lacquer;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_torii_wood) {
            matByName.mat_torii_wood.color.set(p.wood);
            matByName.mat_torii_wood.roughness = applied.colorway === 'vermilion_lacquer' ? 0.54 : 0.72;
        }
        if (matByName.mat_torii_dark_wood) matByName.mat_torii_dark_wood.color.set(p.darkWood);
        if (matByName.mat_torii_stone) matByName.mat_torii_stone.color.set(p.stone);
        if (matByName.mat_torii_stone_light) matByName.mat_torii_stone_light.color.set(p.stoneLight);
        if (matByName.mat_torii_brass) matByName.mat_torii_brass.color.set(p.brass);
        if (matByName.mat_torii_lantern_glow) {
            matByName.mat_torii_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_torii_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_torii_lantern_glow, g, 1.55);
        }
    });

    // 1. Diorama Plinth & Stepped Stone Walkway
    const plinth = markNamedPart(makeMesh(
        'torii_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const stepW = Math.min(L.halfSpan * 1.42, 2.2 * S);
    const stepGeo = makeRoundedBox(stepW, 0.06 * S, 0.62 * S, 0.02 * S, 2, 2.4);
    for (const [idx, sz] of [[-0.68 * S], [0], [0.68 * S]].map((v, i) => [i + 1, v[0]])) {
        const paver = makeMesh(`torii_step_${idx}`, stepGeo, matStoneLight);
        paver.position.set((rand() - 0.5) * 0.04 * S, L.plinthH + 0.018 * S, sz);
        paver.rotation.y = (rand() - 0.5) * 0.04;
        animGroup.add(paver);
    }
    stepGeo.dispose();

    const mossGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.62, scaleZ: 1.15 });
    const mossMaxX = L.plinthW * 0.5 - 0.42 * S;
    const mossMaxZ = L.plinthD * 0.5 - 0.42 * S;
    for (const [mi, mx, mz, ry] of [
        [1, Math.min(L.halfSpan + 0.45 * S, mossMaxX), -Math.min(0.62 * S, mossMaxZ), 0.4],
        [2, -Math.min(L.halfSpan + 0.42 * S, mossMaxX), Math.min(0.58 * S, mossMaxZ), -0.6]
    ]) {
        const moss = makeMesh(`torii_moss_${mi}`, mossGeo, matMoss);
        moss.position.set(mx, L.plinthH + 0.09 * S, mz);
        moss.rotation.y = ry;
        animGroup.add(moss);
    }
    mossGeo.dispose();

    // 2. Twin Hashira Columns, Kamebara Stone Bases, Nemaki Sleeves & Daiwa Collars
    const segLathe = lodSeg(16, 10);
    const kamebaraGeo = makeLatheProfile([
        [0, 0],
        [L.rKamebara, 0],
        [L.rKamebara * 1.03, 0.14 * S],
        [L.rKamebara * 0.92, 0.30 * S],
        [L.rNemaki * 1.06, 0.38 * S],
        [0, 0.38 * S]
    ], segLathe);
    const nemakiGeo = makeLatheProfile([
        [0, 0],
        [L.rNemaki * 1.05, 0],
        [L.rNemaki * 1.02, 0.56 * S],
        [L.rNemaki * 0.94, 0.72 * S],
        [0, 0.72 * S]
    ], segLathe);
    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rPillar * 1.16, 0],
        [L.rPillar * 1.20, 0.05 * S],
        [L.rPillar * 1.16, 0.10 * S],
        [0, 0.10 * S]
    ], segLathe);
    const daiwaGeo = makeLatheProfile([
        [0, 0],
        [L.rDaiwa * 0.96, 0],
        [L.rDaiwa * 1.08, 0.10 * S],
        [L.rDaiwa * 1.12, 0.24 * S],
        [0, 0.24 * S]
    ], segLathe);

    const pillarColGroupL = [];
    const pillarColGroupR = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const baseX = sgn * L.halfSpan;
        const topX = sgn * (L.halfSpan - L.pillarCantX);

        const kamebara = markNamedPart(makeMesh(`torii_kamebara_${tag}`, kamebaraGeo, matStoneLight));
        kamebara.position.set(baseX, L.pillarBaseY, 0);
        animGroup.add(kamebara);

        const nemaki = markNamedPart(makeMesh(`torii_nemaki_${tag}`, nemakiGeo, matDarkWood));
        nemaki.position.set(baseX, L.pillarBaseY + 0.34 * S, 0);
        animGroup.add(nemaki);

        const pillarPts = [
            [baseX, L.pillarBaseY + 0.24 * S, 0],
            [baseX * 0.5 + topX * 0.5, L.pillarBaseY + L.pillarH * 0.52, 0],
            [topX, L.pillarTopY + 0.12 * S, 0]
        ];
        const pillarGeo = makeTaperedTube(pillarPts, [L.rPillar * 1.06, L.rPillar, L.rPillar * 0.92], lodSeg(12, 8), segLathe, {
            capEnds: true,
            normalHint: [0, 0, 1]
        });
        const pillar = markNamedPart(makeMesh(`torii_pillar_${tag}`, pillarGeo, matWood));
        animGroup.add(pillar);

        const tNemaki = (1.02 * S) / L.pillarH;
        const collarBase = makeMesh(`torii_collar_base_${tag}`, collarGeo, matBrass);
        collarBase.position.set(baseX + (topX - baseX) * tNemaki, L.pillarBaseY + 1.00 * S, 0);
        animGroup.add(collarBase);

        const tNuki = (L.nukiY - L.pillarBaseY) / L.pillarH;
        const xAtNuki = baseX + (topX - baseX) * tNuki;
        const collarNuki = makeMesh(`torii_collar_nuki_${tag}`, collarGeo, matBrass);
        collarNuki.position.set(xAtNuki, L.nukiY - L.nukiH * 0.5 - 0.11 * S, 0);
        animGroup.add(collarNuki);

        const daiwa = markNamedPart(makeMesh(`torii_daiwa_${tag}`, daiwaGeo, matDarkWood));
        daiwa.position.set(topX, L.pillarTopY - 0.14 * S, 0);
        animGroup.add(daiwa);

        if (sgn > 0) pillarColGroupL.push(kamebara, nemaki, pillar);
        else pillarColGroupR.push(kamebara, nemaki, pillar);
    }
    kamebaraGeo.dispose();
    nemakiGeo.dispose();
    collarGeo.dispose();
    daiwaGeo.dispose();

    // 3. Nuki Tie Beam, Bronze End Caps & Kusabi Wedges
    const nukiBeam = markNamedPart(makeMesh(
        'torii_nuki_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.nukiW, L.nukiH, L.nukiD, 0.03 * S, 2, 2.5)),
        matWood
    ));
    nukiBeam.position.set(0, L.nukiY, 0);
    animGroup.add(nukiBeam);

    const nukiCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.nukiH + 0.028 * S, L.nukiD + 0.028 * S, 0.02 * S, 2, 2.5));
    const kusabiGeo = makeRoundedBox(0.10 * S, 0.36 * S, L.nukiD + 0.05 * S, 0.02 * S, 1, 2.5);
    const tNukiFrac = (L.nukiY - L.pillarBaseY) / L.pillarH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cap = makeMesh(`torii_nuki_cap_${tag}`, nukiCapGeo, matBrass);
        cap.position.set(sgn * (L.nukiW * 0.5 - 0.04 * S), L.nukiY, 0);
        animGroup.add(cap);

        const pX = sgn * (L.halfSpan - L.pillarCantX * tNukiFrac);
        for (const [wi, dx] of [['in', -sgn * (L.rPillar + 0.04 * S)], ['out', sgn * (L.rPillar + 0.04 * S)]]) {
            const kusabi = makeMesh(`torii_kusabi_${tag}_${wi}`, kusabiGeo, matDarkWood);
            kusabi.position.set(pX + dx, L.nukiY, 0);
            animGroup.add(kusabi);
        }
    }
    nukiCapGeo.dispose();
    kusabiGeo.dispose();

    // 4. Sweeping Upswept Shimaki (Lower Lintel) & Kasagi (Upper Roof Cap)
    const chamferRect = [
        [-0.86, -1.0], [0.86, -1.0], [1.0, -0.82], [1.0, 0.82],
        [0.86, 1.0], [-0.86, 1.0], [-1.0, 0.82], [-1.0, -0.82]
    ];
    const evalUpsweepY = (uNorm) => Math.pow(Math.abs(uNorm), 2.35) * L.kasagiLift;

    const shimakiPts = [];
    const shimakiStations = [];
    const kasagiPts = [];
    const kasagiStations = [];
    const spanSamples = 10;
    for (let i = 0; i <= spanSamples; i++) {
        const t = i / spanSamples;
        const uNorm = t * 2 - 1;
        const lift = evalUpsweepY(uNorm);
        const endFlare = 1 + 0.14 * Math.pow(Math.abs(uNorm), 2.0);
        shimakiPts.push([uNorm * L.shimakiHalfW, L.shimakiY + lift * 0.82, 0]);
        shimakiStations.push({ t, profile: chamferRect, scaleX: L.shimakiH * 0.5 * endFlare, scaleY: L.shimakiD * 0.5 });

        kasagiPts.push([uNorm * L.kasagiHalfW, L.kasagiY + lift, 0]);
        kasagiStations.push({ t, profile: chamferRect, scaleX: L.kasagiH * 0.5 * endFlare, scaleY: L.kasagiD * 0.5 * (1 + 0.08 * Math.abs(uNorm)) });
    }

    const shimakiMesh = markNamedPart(makeMesh(
        'torii_shimaki_beam',
        makeLoftSurface(shimakiPts, shimakiStations, { tubularSeg: lodSeg(18, 12), radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }),
        matWood
    ));
    animGroup.add(shimakiMesh);

    const kasagiMesh = markNamedPart(makeMesh(
        'torii_kasagi_cap',
        makeLoftSurface(kasagiPts, kasagiStations, { tubularSeg: lodSeg(18, 12), radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }),
        matDarkWood
    ));
    animGroup.add(kasagiMesh);

    const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.kasagiH * 1.18, L.kasagiD * 1.10, 0.028 * S, 2, 2.5));
    const tipSlope = Math.atan2(L.kasagiLift * 2.35, L.kasagiHalfW);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const finial = makeMesh(`torii_kasagi_finial_${tag}`, finialGeo, matBrass);
        finial.position.set(sgn * (L.kasagiHalfW - 0.06 * S), L.kasagiY + L.kasagiLift + 0.02 * S, 0);
        finial.rotation.z = sgn * tipSlope * 0.72;
        animGroup.add(finial);
    }
    finialGeo.dispose();

    // 5. Gakuzuka Center Strut & Front/Rear Shrine Nameplate (Gaku)
    const gakuzukaH = L.shimakiY - L.nukiY + 0.06 * S;
    const gakuzuka = markNamedPart(makeMesh(
        'torii_gakuzuka',
        makeRoundedBox(0.24 * S, gakuzukaH, 0.22 * S, 0.03 * S, 2, 2.5),
        matWood
    ));
    gakuzuka.position.set(0, (L.shimakiY + L.nukiY) * 0.5, 0);
    animGroup.add(gakuzuka);

    const plaqueY = (L.shimakiY + L.nukiY) * 0.5 + 0.04 * S;
    const nameplateFrame = markNamedPart(makeMesh(
        'torii_nameplate_frame',
        makeRecessedPanel(L.plaqueW, L.plaqueH, L.plaqueD, 0.075 * S, 0.055 * S, 0.018 * S),
        matDarkWood
    ));
    nameplateFrame.position.set(0, plaqueY, L.nukiD * 0.5 + 0.045 * S);
    animGroup.add(nameplateFrame);

    const nameplateBack = makeMesh(
        'torii_nameplate_back',
        makeRoundedBox(L.plaqueW * 0.84, L.plaqueH * 0.84, 0.07 * S, 0.02 * S, 2, 2.5),
        matDarkWood
    );
    nameplateBack.position.set(0, plaqueY, -(L.nukiD * 0.5 + 0.025 * S));
    animGroup.add(nameplateBack);

    const plaqueMat = makeCanvasDecal('mat_torii_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
            bgColor: '#1F222A',
            primaryColor: '#E2B659',
            accentColor: '#C93B3B'
        });
        ctx2d.strokeStyle = '#E2B659';
        ctx2d.lineWidth = Math.round(w * 0.035);
        ctx2d.strokeRect(w * 0.08, h * 0.06, w * 0.84, h * 0.88);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.24 });
    mountSurfaceDecal('torii_plaque_decal', nameplateFrame, plaqueMat, [L.plaqueW * 0.74, L.plaqueH * 0.78], {
        face: '+z',
        insideRecess: true,
        parent: animGroup
    });

    const rearMedallionMat = makeCanvasDecal('mat_torii_rear_medallion', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
            bgColor: '#2B2E36',
            primaryColor: '#D8A84E',
            accentColor: '#9C6B3F'
        });
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.36, clipCircle: true });
    mountSurfaceDecal('torii_rear_medallion', nameplateBack, rearMedallionMat, [L.plaqueW * 0.54, L.plaqueW * 0.54], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.006 * S,
        parent: animGroup
    });

    // 6. Structure Option 1: Shimenawa Sacred Rope, Paper Shide & Hanging Shrine Lanterns
    if (hasLanternsAndShimenawa) {
        const ropeSpanX = L.halfSpan - L.pillarCantX * tNukiFrac - L.rPillar * 0.75;
        const ropeTopY = L.nukiY - L.nukiH * 0.44;
        const ropeSag = 0.28 * S;
        const ropePts = [];
        const ropeRadii = [];
        const ropeSamples = 12;
        for (let i = 0; i <= ropeSamples; i++) {
            const u = (i / ropeSamples) * 2 - 1;
            const y = ropeTopY - (1 - u * u) * ropeSag;
            ropePts.push([u * ropeSpanX, y, 0.14 * S]);
            ropeRadii.push((0.048 + 0.052 * (1 - u * u)) * S);
        }
        const shimenawa = markNamedPart(makeMesh(
            'torii_shimenawa_rope',
            makeTaperedTube(ropePts, ropeRadii, lodSeg(16, 10), lodSeg(10, 6), { capEnds: true, normalHint: [0, 1, 0] }),
            matStraw
        ));
        animGroup.add(shimenawa);

        const shidePts = [
            [-0.045 * S, 0], [0.045 * S, 0], [0.07 * S, -0.10 * S],
            [0.015 * S, -0.11 * S], [0.065 * S, -0.22 * S], [0.01 * S, -0.23 * S],
            [0.05 * S, -0.34 * S], [-0.03 * S, -0.34 * S], [-0.065 * S, -0.23 * S],
            [-0.015 * S, -0.22 * S], [-0.07 * S, -0.11 * S], [-0.015 * S, -0.10 * S]
        ];
        const shideGeo = makeBeveledExtrude(shidePts, 0.018 * S, 0.004 * S, { cornerRadius: 0.005 * S });
        for (const [si, u] of [[-0.58], [-0.20], [0.20], [0.58]].map((v, i) => [i + 1, v[0]])) {
            const sx = u * ropeSpanX;
            const sy = ropeTopY - (1 - u * u) * ropeSag - 0.03 * S;
            const shide = makeMesh(`torii_shide_${si}`, shideGeo, matPaper);
            shide.position.set(sx, sy, 0.15 * S);
            shide.rotation.set((rand() - 0.5) * 0.08, (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.08);
            animGroup.add(shide);
        }
        shideGeo.dispose();

        const lanternBodyGeo = makeLatheProfile([
            [0, 0],
            [0.10 * S, 0.02 * S],
            [0.18 * S, 0.12 * S],
            [0.20 * S, 0.26 * S],
            [0.18 * S, 0.40 * S],
            [0.10 * S, 0.48 * S],
            [0, 0.50 * S]
        ], lodSeg(14, 10));
        const lanternCapGeo = makeLatheProfile([
            [0, 0],
            [0.22 * S, 0],
            [0.18 * S, 0.06 * S],
            [0.06 * S, 0.12 * S],
            [0, 0.14 * S]
        ], lodSeg(12, 8));
        const lanternBaseGeo = makeLatheProfile([
            [0, 0],
            [0.04 * S, 0.02 * S],
            [0.13 * S, 0.08 * S],
            [0, 0.10 * S]
        ], lodSeg(12, 8));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * (L.halfSpan + 0.46 * S);
            const hookTopY = L.nukiY - L.nukiH * 0.46;
            const lanternTopY = hookTopY - 0.24 * S;

            makeStrutBetween(
                `torii_lantern_chain_${tag}`,
                [lx, hookTopY, 0],
                [lx, lanternTopY - 0.02 * S, 0],
                0.016 * S,
                matIron,
                { parent: animGroup, embed: 0.02 * S }
            );
            const cap = makeMesh(`torii_lantern_cap_${tag}`, lanternCapGeo, matDarkWood);
            cap.position.set(lx, lanternTopY - 0.08 * S, 0);
            const body = markNamedPart(makeMesh(`torii_lantern_${tag}`, lanternBodyGeo, matLanternGlow, false));
            body.position.set(lx, lanternTopY - 0.54 * S, 0);
            const base = makeMesh(`torii_lantern_base_${tag}`, lanternBaseGeo, matBrass);
            base.position.set(lx, lanternTopY - 0.62 * S, 0);
            animGroup.add(cap, body, base);
        }
        lanternBodyGeo.dispose();
        lanternCapGeo.dispose();
        lanternBaseGeo.dispose();
    }

    // 7. Structure Option 2: Hero Asymmetry (Front-Left Stone Toro Lantern + Back-Right Shrine Marker Post)
    if (hasSideShrineStone) {
        const toroX = Math.min(L.halfSpan + 0.68 * S, L.plinthW * 0.5 - 0.46 * S);
        const toroZ = Math.min(0.66 * S, L.plinthD * 0.5 - 0.46 * S);
        const toroBaseY = L.plinthH - 0.02 * S;

        const toroBase = markNamedPart(makeMesh(
            'torii_stone_toro_base',
            makeLatheProfile([
                [0, 0], [0.34 * S, 0], [0.32 * S, 0.14 * S],
                [0.24 * S, 0.22 * S], [0, 0.22 * S]
            ], 6),
            matStoneLight
        ));
        toroBase.position.set(toroX, toroBaseY, toroZ);

        const toroShaft = makeMesh(
            'torii_stone_toro_shaft',
            makeLatheProfile([
                [0, 0], [0.15 * S, 0], [0.12 * S, 0.26 * S],
                [0.14 * S, 0.52 * S], [0.28 * S, 0.64 * S], [0, 0.64 * S]
            ], 6),
            matStone
        );
        toroShaft.position.set(toroX, toroBaseY + 0.20 * S, toroZ);

        const toroGlow = makeMesh(
            'torii_stone_toro_firebox',
            makeRoundedBox(0.24 * S, 0.28 * S, 0.24 * S, 0.03 * S, 1, 2.5),
            matLanternGlow,
            false
        );
        toroGlow.position.set(toroX, toroBaseY + 0.96 * S, toroZ);

        const toroCap = markNamedPart(makeMesh(
            'torii_stone_toro_cap',
            makeLatheProfile([
                [0, 0], [0.40 * S, 0.02 * S], [0.34 * S, 0.10 * S],
                [0.14 * S, 0.22 * S], [0.08 * S, 0.28 * S],
                [0.10 * S, 0.34 * S], [0, 0.42 * S]
            ], 6),
            matStoneLight
        ));
        toroCap.position.set(toroX, toroBaseY + 1.08 * S, toroZ);
        animGroup.add(toroBase, toroShaft, toroGlow, toroCap);

        const postX = -Math.min(L.halfSpan + 0.64 * S, L.plinthW * 0.5 - 0.38 * S);
        const postZ = -Math.min(0.56 * S, L.plinthD * 0.5 - 0.38 * S);
        const markerPost = markNamedPart(makeMesh(
            'torii_marker_post',
            makeRoundedBox(0.18 * S, 1.05 * S, 0.18 * S, 0.025 * S, 2, 2.5),
            matWood
        ));
        markerPost.position.set(postX, toroBaseY + 0.52 * S, postZ);
        markerPost.rotation.y = 0.18;

        const markerCap = makeMesh(
            'torii_marker_cap',
            makeRoundedBox(0.32 * S, 0.10 * S, 0.32 * S, 0.025 * S, 2, 2.4),
            matDarkWood
        );
        markerCap.position.set(postX, toroBaseY + 1.06 * S, postZ);
        markerCap.rotation.y = 0.18;

        const markerRing = makeMesh(
            'torii_marker_ring',
            makeLatheProfile([[0, 0], [0.13 * S, 0], [0.13 * S, 0.06 * S], [0, 0.06 * S]], 12),
            matBrass
        );
        markerRing.position.set(postX, toroBaseY + 0.88 * S, postZ);
        animGroup.add(markerPost, markerCap, markerRing);
    }

    // 8. Standard Sockets & Walk-Through Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 - 0.05 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, L.kasagiTopY, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(plinth, { name: 'col_torii_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pillarColGroupL, { name: 'col_torii_pillar_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pillarColGroupR, { name: 'col_torii_pillar_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([nukiBeam, shimakiMesh, kasagiMesh], { name: 'col_torii_lintel', type: 'box', parentNode: animGroup, layer: 'architecture' });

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