// Asset: corpsebloom_flower | Pack: swamp_marsh | OpenPoly3D V1.0 Recipe
// Sculpted giant Rafflesia-style corpsebloom diorama with mottled fleshy petals, ribbed calyx cup, central spadix spire, and bioluminescent spore accents.

export const meta = {
    id: 'corpsebloom_flower',
    name: 'Giant Corpsebloom Flower',
    pack: 'swamp_marsh',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_prop', 'night_bioluminescence', 'vfx_anchor'],
    sceneTags: ['flower', 'corpsebloom', 'rafflesia', 'swamp', 'flora', 'bioluminescent', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_rafflesia', options: ['crimson_rafflesia', 'plum_nightshade', 'ochre_titan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bloomSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        petalCount: { type: 'number', group: 'structure', default: 5, min: 5, max: 7, step: 1 },
        hasSatelliteBuds: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Rafflesia',
            values: { colorway: 'crimson_rafflesia', accentColor: '', bloomSpread: 1.0, petalCount: 5, hasSatelliteBuds: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Swamp Sprout',
            values: { colorway: 'crimson_rafflesia', accentColor: '', bloomSpread: 0.8, petalCount: 5, hasSatelliteBuds: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Giant Titan Bloom',
            values: { colorway: 'ochre_titan', accentColor: '', bloomSpread: 1.25, petalCount: 7, hasSatelliteBuds: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Nightshade Spore Glow',
            values: { colorway: 'plum_nightshade', accentColor: '#C8FF2E', bloomSpread: 1.05, petalCount: 6, hasSatelliteBuds: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Seven-Lobe Solitary',
            values: { colorway: 'ochre_titan', accentColor: '#FF9E2C', bloomSpread: 1.15, petalCount: 7, hasSatelliteBuds: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['swamp_glow_mushroom_cluster', 'carnivorous_pitcher_plant', 'mossy_cypress_stump', 'bioluminescent_spore_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_rafflesia', 'plum_nightshade', 'ochre_titan'], 'crimson_rafflesia');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bloomSpread = clamp(options.bloomSpread, 0.8, 1.25, 1.0);
    const petalCount = clampInt(options.petalCount, 5, 7, 5);
    const hasSatelliteBuds = options.hasSatelliteBuds !== undefined ? Boolean(options.hasSatelliteBuds) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bloomSpread, petalCount, hasSatelliteBuds, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_rafflesia: {
            petal: '#A8323E', petalDeep: '#5E1824', wart: '#F2DEC0', spadix: '#7D2938',
            soil: '#4B4138', moss: '#477D3B', leaf: '#2E663A', root: '#5C422B',
            stone: '#6B7278', glow: '#D4FF3D'
        },
        plum_nightshade: {
            petal: '#6E2E68', petalDeep: '#35143B', wart: '#E8D4F0', spadix: '#522254',
            soil: '#3F3A42', moss: '#366E52', leaf: '#285748', root: '#4C3B47',
            stone: '#626874', glow: '#C8FF2E'
        },
        ochre_titan: {
            petal: '#B8562E', petalDeep: '#5C2416', wart: '#F6E4BE', spadix: '#8C3F20',
            soil: '#524436', moss: '#58823A', leaf: '#3B6E34', root: '#66482C',
            stone: '#767872', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_rafflesia;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bloomSpread,
        petalCount,
        hasSatelliteBuds,
        rMound: 0.92 * S,
        moundH: 0.24 * S,
        rCupBase: 0.34 * S,
        rCupRim: 0.44 * S * Math.sqrt(bloomSpread),
        cupBotY: 0.16 * S,
        cupH: 0.44 * S,
        petalLen: 0.72 * S * bloomSpread,
        petalMaxW: 0.34 * S * (5 / petalCount) * Math.sqrt(bloomSpread),
        petalThick: 0.068 * S,
        rSpadix: 0.14 * S,
        spadixH: 0.62 * S,
        rBud: 0.19 * S,
        budH: 0.28 * S
    });

    const matSoil = makeMat('mat_corpse_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, aoBottom: 0.56, aoTop: 1.0
    });
    const matStone = makeMat('mat_corpse_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03
    });
    const matMoss = makeMat('mat_corpse_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.85, metalness: 0.02, aoBottom: 0.62, aoTop: 1.02
    });
    const matLeaf = makeMat('mat_corpse_leaf', 'primary_surface', {
        color: pal.leaf, roughness: 0.66, metalness: 0.03
    });
    const matRoot = makeMat('mat_corpse_root', 'wood_natural', {
        color: pal.root, roughness: 0.78, metalness: 0.02, microKind: 'bark'
    });
    const matPetal = makeMat('mat_corpse_petal', 'organic_skin', {
        color: pal.petal, roughness: 0.48, metalness: 0.04, microKind: 'hide_wrinkle',
        aoBottom: 0.68, aoTop: 1.04
    });
    const matThroat = makeMat('mat_corpse_throat', 'organic_skin', {
        color: pal.petalDeep, roughness: 0.18, metalness: 0.08
    });
    const matSpadix = makeMat('mat_corpse_spadix', 'organic_skin', {
        color: pal.spadix, roughness: 0.44, metalness: 0.04, microKind: 'hide_wrinkle'
    });
    const matWart = makeMat('mat_corpse_wart', 'secondary_trim', {
        color: pal.wart, roughness: 0.36, metalness: 0.04
    });
    const matSporeGlow = makeMat('mat_corpse_spore_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const basinDecalMat = makeCanvasDecal('mat_corpse_nectar_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.48;
        const grad = ctx2d.createRadialGradient(cx, cy, rad * 0.12, cx, cy, rad);
        grad.addColorStop(0, pal.petalDeep);
        grad.addColorStop(0.55, '#2A0C16');
        grad.addColorStop(0.84, pal.petal);
        grad.addColorStop(1, pal.petalDeep);
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(0, 0, w, h);

        ctx2d.strokeStyle = pal.wart;
        ctx2d.lineWidth = 6;
        ctx2d.globalAlpha = 0.65;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.72, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.globalAlpha = 0.85;
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            const rr = rad * (0.46 + (i % 2) * 0.14);
            ctx2d.fillStyle = i % 2 === 0 ? pal.wart : glowHex;
            ctx2d.beginPath();
            ctx2d.arc(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, i % 2 === 0 ? 11 : 7, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.20, metalness: 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_rafflesia;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_corpse_petal) matByName.mat_corpse_petal.color.set(p.petal);
        if (matByName.mat_corpse_throat) matByName.mat_corpse_throat.color.set(p.petalDeep);
        if (matByName.mat_corpse_wart) matByName.mat_corpse_wart.color.set(p.wart);
        if (matByName.mat_corpse_spadix) matByName.mat_corpse_spadix.color.set(p.spadix);
        if (matByName.mat_corpse_soil) matByName.mat_corpse_soil.color.set(p.soil);
        if (matByName.mat_corpse_moss) matByName.mat_corpse_moss.color.set(p.moss);
        if (matByName.mat_corpse_leaf) matByName.mat_corpse_leaf.color.set(p.leaf);
        if (matByName.mat_corpse_root) matByName.mat_corpse_root.color.set(p.root);
        if (matByName.mat_corpse_spore_glow) {
            matByName.mat_corpse_spore_glow.color.set(g);
            setDayEmissive(matByName.mat_corpse_spore_glow, g, 0.24);
            setNightEmissive(matByName.mat_corpse_spore_glow, g, 1.55);
        }
        if (matByName.mat_corpse_nectar_decal) {
            setDayEmissive(matByName.mat_corpse_nectar_decal, g, 0.08);
            setNightEmissive(matByName.mat_corpse_nectar_decal, g, 0.42);
        }
    });

    const segRadial = lodSeg(20, 12);

    // 1. Grounded Peat Soil Mound Plinth (strictly y >= 0)
    const moundProfile = [
        [0, 0],
        [L.rMound * 0.96, 0],
        [L.rMound * 1.0, L.moundH * 0.24],
        [L.rMound * 0.90, L.moundH * 0.62],
        [L.rMound * 0.68, L.moundH * 0.92],
        [L.rMound * 0.34, L.moundH],
        [0, L.moundH]
    ];
    const soilMound = markNamedPart(makeMesh('corpsebloom_soil_mound', makeLatheProfile(moundProfile, segRadial, [1.05, 1.0, 0.96]), matSoil));
    animGroup.add(soilMound);

    // Moss cushions nestled on the mound rim
    const mossGeo = makeSmoothBlob(0.22 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.35, scaleY: 0.56, scaleZ: 1.15, seed: 11 });
    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2 + 0.35;
        const rPlace = L.rMound * (0.64 + (i % 2) * 0.08);
        const mossPad = makeMesh(`corpsebloom_moss_${i + 1}`, mossGeo, matMoss);
        mossPad.position.set(Math.cos(ang) * rPlace, L.moundH * 0.66, Math.sin(ang) * rPlace);
        mossPad.rotation.set((rand() - 0.5) * 0.12, ang, (rand() - 0.5) * 0.12);
        animGroup.add(mossPad);
    }
    mossGeo.dispose();

    // 2. Bulbous Perigone Calyx Cup & Diaphragm Collar
    const cupRimY = L.cupBotY + L.cupH;
    const cupProfile = [
        [0, L.cupBotY],
        [L.rCupBase * 0.86, L.cupBotY],
        [L.rCupBase * 1.14, L.cupBotY + L.cupH * 0.28],
        [L.rCupRim * 1.06, L.cupBotY + L.cupH * 0.68],
        [L.rCupRim * 1.10, L.cupBotY + L.cupH * 0.88],
        [L.rCupRim * 0.98, cupRimY],
        [L.rCupRim * 0.72, cupRimY - 0.02 * S],
        [L.rCupRim * 0.62, L.cupBotY + L.cupH * 0.62],
        [0, L.cupBotY + L.cupH * 0.56]
    ];
    const calyxCup = markNamedPart(makeMesh('corpsebloom_calyx_cup', makeLatheProfile(cupProfile, segRadial), matPetal));
    animGroup.add(calyxCup);

    // Glossy recessed nectar basin disc inside the cup
    const basinY = L.cupBotY + L.cupH * 0.60;
    const rBasin = L.rCupRim * 0.60;
    const basinProfile = [
        [0, basinY - 0.03 * S],
        [rBasin, basinY - 0.03 * S],
        [rBasin, basinY + 0.025 * S],
        [0, basinY + 0.025 * S]
    ];
    const nectarBasin = markNamedPart(makeMesh('corpsebloom_nectar_basin', makeLatheProfile(basinProfile, lodSeg(16, 12)), matThroat));
    animGroup.add(nectarBasin);

    mountSurfaceDecal('corpsebloom_nectar_ring', nectarBasin, basinDecalMat, [rBasin * 1.78, rBasin * 1.78], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 3. Central Fleshy Spadix Spire & Glowing Stamen Ring
    const spadixBaseY = basinY - 0.02 * S;
    const spadixTopY = spadixBaseY + L.spadixH;
    const spadixProfile = [
        [0, spadixBaseY],
        [L.rSpadix * 1.18, spadixBaseY],
        [L.rSpadix * 1.32, spadixBaseY + L.spadixH * 0.24],
        [L.rSpadix * 0.94, spadixBaseY + L.spadixH * 0.58],
        [L.rSpadix * 0.66, spadixBaseY + L.spadixH * 0.84],
        [L.rSpadix * 0.34, spadixBaseY + L.spadixH * 0.96],
        [0, spadixTopY]
    ];
    const spadixCore = markNamedPart(makeMesh('corpsebloom_spadix_core', makeLatheProfile(spadixProfile, lodSeg(16, 10)), matSpadix));
    animGroup.add(spadixCore);

    // Spadix crown cap + glowing stamen spikes (localized <= 10% emissive accent)
    const spikeProfile = [
        [0, 0],
        [0.028 * S, 0],
        [0.022 * S, 0.075 * S],
        [0.014 * S, 0.135 * S],
        [0, 0.155 * S]
    ];
    const spikeGeo = makeLatheProfile(spikeProfile, 8);
    const rStamenRing = L.rSpadix * 1.48;
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + 0.18;
        const stamen = makeMesh(`corpsebloom_stamen_${i + 1}`, spikeGeo, matSporeGlow);
        stamen.position.set(Math.cos(ang) * rStamenRing, basinY + 0.01 * S, Math.sin(ang) * rStamenRing);
        stamen.rotation.set(Math.sin(ang) * 0.34, 0, -Math.cos(ang) * 0.34);
        animGroup.add(stamen);
    }
    spikeGeo.dispose();

    const tipBulb = markNamedPart(makeMesh('corpsebloom_spadix_bulb', makeSmoothBlob(L.rSpadix * 0.42, { wSeg: 8, hSeg: 6, amp: 0.10, scaleY: 1.25 }), matSporeGlow));
    tipBulb.position.set(0, spadixTopY - 0.03 * S, 0);
    animGroup.add(tipBulb);

    // 4. Sculpted Overlapping Fleshy Petals (Lofted 3D Lobes + Vinyl Warts)
    const petalPath = [
        [0, 0.0, 0.0],
        [0, 0.085 * S, L.petalLen * 0.28],
        [0, 0.055 * S, L.petalLen * 0.62],
        [0, -0.055 * S, L.petalLen * 0.88],
        [0, -0.145 * S, L.petalLen]
    ];
    const petalStations = [
        { t: 0.0, profile: 'circle', scaleX: L.petalThick * 0.65, scaleY: L.petalMaxW * 0.56 },
        { t: 0.28, profile: 'circle', scaleX: L.petalThick * 0.88, scaleY: L.petalMaxW * 0.96 },
        { t: 0.58, profile: 'circle', scaleX: L.petalThick * 0.78, scaleY: L.petalMaxW * 1.04 },
        { t: 0.84, profile: 'circle', scaleX: L.petalThick * 0.52, scaleY: L.petalMaxW * 0.72 },
        { t: 1.0, profile: 'circle', scaleX: L.petalThick * 0.22, scaleY: L.petalMaxW * 0.24 }
    ];
    const petalGeo = makeLoftSurface(petalPath, petalStations, {
        tubularSeg: lodSeg(10, 6), radialSeg: lodSeg(10, 8),
        normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true
    });
    const wartGeo = makeSmoothBlob(0.036 * S, { wSeg: 6, hSeg: 5, amp: 0.12, scaleX: 1.2, scaleY: 0.62, scaleZ: 1.15 });

    for (let i = 0; i < L.petalCount; i++) {
        const ang = (i / L.petalCount) * Math.PI * 2 + 0.12;
        const yStagger = (i % 2 === 0 ? 0.016 : -0.016) * S;
        const rAttach = L.rCupRim * 0.84;
        const pGroup = K.makeGroup(`corpsebloom_petal_grp_${i + 1}`);
        pGroup.position.set(Math.cos(ang) * rAttach, cupRimY - 0.06 * S + yStagger, Math.sin(ang) * rAttach);
        pGroup.rotation.set((rand() - 0.5) * 0.05, Math.PI * 0.5 - ang, (rand() - 0.5) * 0.05);

        const petalMesh = markNamedPart(makeMesh(`corpsebloom_petal_${i + 1}`, petalGeo, matPetal));
        pGroup.add(petalMesh);

        // 3 chunky vinyl warts per petal embedded into upper surface
        const wartSlots = [
            [0.0, 0.085 * S + L.petalThick * 0.52, L.petalLen * 0.32, 1.15],
            [L.petalMaxW * 0.34, 0.062 * S + L.petalThick * 0.45, L.petalLen * 0.56, 0.92],
            [-L.petalMaxW * 0.30, 0.012 * S + L.petalThick * 0.36, L.petalLen * 0.72, 0.82]
        ];
        for (let wi = 0; wi < wartSlots.length; wi++) {
            const [wx, wy, wz, ws] = wartSlots[wi];
            const wart = makeMesh(`corpsebloom_wart_${i + 1}_${wi + 1}`, wartGeo, matWart);
            wart.position.set(wx, wy, wz);
            wart.scale.setScalar(ws);
            pGroup.add(wart);
        }
        animGroup.add(pGroup);
    }
    petalGeo.dispose();
    wartGeo.dispose();

    // 5. Gnarled Buttress Roots Anchoring Calyx to Soil Mound
    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2 + 0.55;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const rootPts = [
            [c * L.rCupBase * 0.78, L.cupBotY + 0.14 * S, s * L.rCupBase * 0.78],
            [c * L.rMound * 0.52, L.moundH * 0.92, s * L.rMound * 0.52],
            [c * L.rMound * 0.78, L.moundH * 0.44, s * L.rMound * 0.78],
            [c * L.rMound * 0.86, 0.03 * S, s * L.rMound * 0.86]
        ];
        const rootGeo = makeTaperedTube(rootPts, [0.062 * S, 0.052 * S, 0.038 * S, 0.022 * S], lodSeg(8, 6), 6);
        const rootMesh = makeMesh(`corpsebloom_root_${i + 1}`, rootGeo, matRoot);
        animGroup.add(rootMesh);
    }

    // 6. Grounded Swamp Rocks & Curving Understory Ferns (360° Polish)
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.16 * S, { wSeg: 7, hSeg: 5, amp: 0.18, scaleX: 1.35, scaleY: 0.72, scaleZ: 1.05, seed: 23 })));
    const rockCoords = [
        [-L.rMound * 0.62, L.moundH * 0.52, L.rMound * 0.44, 0.4, 1.05],
        [L.rMound * 0.54, L.moundH * 0.48, -L.rMound * 0.52, -0.7, 0.88]
    ];
    for (let i = 0; i < rockCoords.length; i++) {
        const [rx, ry, rz, ryaw, rsc] = rockCoords[i];
        const rock = makeMesh(`corpsebloom_rock_${i + 1}`, rockGeo, matStone);
        rock.position.set(rx, ry, rz);
        rock.rotation.set(0.08, ryaw, -0.06);
        rock.scale.setScalar(rsc);
        animGroup.add(rock);
    }
    rockGeo.dispose();

    const frondPath = [
        [0, 0, 0],
        [0, 0.18 * S, 0.14 * S],
        [0, 0.28 * S, 0.34 * S],
        [0, 0.22 * S, 0.52 * S]
    ];
    const frondStations = [
        { t: 0.0, profile: 'circle', scaleX: 0.018 * S, scaleY: 0.045 * S },
        { t: 0.35, profile: 'circle', scaleX: 0.020 * S, scaleY: 0.115 * S },
        { t: 0.72, profile: 'circle', scaleX: 0.014 * S, scaleY: 0.085 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.008 * S, scaleY: 0.018 * S }
    ];
    const frondGeo = makeLoftSurface(frondPath, frondStations, {
        tubularSeg: 6, radialSeg: 6, normalHint: [0, 1, 0], binormalHint: [1, 0, 0]
    });
    const frondAngles = [2.25, 3.65, 5.15];
    for (let i = 0; i < frondAngles.length; i++) {
        const fa = frondAngles[i];
        const frond = makeMesh(`corpsebloom_frond_${i + 1}`, frondGeo, matLeaf);
        frond.position.set(Math.cos(fa) * L.rMound * 0.48, L.moundH * 0.72, Math.sin(fa) * L.rMound * 0.48);
        frond.rotation.y = Math.PI * 0.5 - fa;
        animGroup.add(frond);
    }
    frondGeo.dispose();

    // 7. Hero Asymmetric Satellite Bud & Bioluminescent Spore Tendrils (Structure Knob)
    if (L.hasSatelliteBuds) {
        const budX = L.rMound * 0.56;
        const budZ = L.rMound * 0.42;
        const budBaseY = L.moundH * 0.62;
        const budProfile = [
            [0, budBaseY],
            [L.rBud * 0.85, budBaseY],
            [L.rBud * 1.12, budBaseY + L.budH * 0.42],
            [L.rBud * 0.88, budBaseY + L.budH * 0.82],
            [L.rBud * 0.42, budBaseY + L.budH * 0.98],
            [0, budBaseY + L.budH]
        ];
        const sideBud = markNamedPart(makeMesh('corpsebloom_side_bud', makeLatheProfile(budProfile, lodSeg(14, 10)), matPetal));
        sideBud.position.set(budX, 0, budZ);
        animGroup.add(sideBud);

        const bractGeo = makeSmoothBlob(L.rBud * 0.52, { wSeg: 7, hSeg: 5, amp: 0.12, scaleX: 0.85, scaleY: 1.25, scaleZ: 0.45 });
        for (let b = 0; b < 4; b++) {
            const ba = (b / 4) * Math.PI * 2 + 0.4;
            const bract = makeMesh(`corpsebloom_bud_bract_${b + 1}`, bractGeo, matLeaf);
            bract.position.set(budX + Math.cos(ba) * L.rBud * 0.76, budBaseY + L.budH * 0.34, budZ + Math.sin(ba) * L.rBud * 0.76);
            bract.rotation.set(Math.sin(ba) * 0.25, Math.PI * 0.5 - ba, -Math.cos(ba) * 0.25);
            animGroup.add(bract);
        }
        bractGeo.dispose();

        const budCrown = makeMesh('corpsebloom_bud_crown', makeSmoothBlob(L.rBud * 0.28, { wSeg: 6, hSeg: 5, amp: 0.10 }), matWart);
        budCrown.position.set(budX, budBaseY + L.budH - 0.015 * S, budZ);
        animGroup.add(budCrown);

        // Asymmetric curling tendrils with glowing spore pods on rear-left (-X, -Z) for back_34 interest
        const podGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleY: 1.22 });
        const tendrilSpecs = [
            {
                name: 'corpsebloom_tendril_1',
                pts: [
                    [-L.rCupBase * 0.72, L.cupBotY + 0.16 * S, -L.rCupBase * 0.65],
                    [-L.rMound * 0.58, L.cupBotY + 0.46 * S, -L.rMound * 0.48],
                    [-L.rMound * 0.74, L.cupBotY + 0.74 * S, -L.rMound * 0.36],
                    [-L.rMound * 0.62, L.cupBotY + 0.88 * S, -L.rMound * 0.24]
                ]
            },
            {
                name: 'corpsebloom_tendril_2',
                pts: [
                    [-L.rCupBase * 0.42, L.cupBotY + 0.14 * S, -L.rCupBase * 0.82],
                    [-L.rMound * 0.28, L.cupBotY + 0.38 * S, -L.rMound * 0.68],
                    [-L.rMound * 0.16, L.cupBotY + 0.62 * S, -L.rMound * 0.74]
                ]
            }
        ];
        for (let ti = 0; ti < tendrilSpecs.length; ti++) {
            const spec = tendrilSpecs[ti];
            const tGeo = makeTaperedTube(spec.pts, [0.036 * S, 0.026 * S, 0.018 * S, 0.014 * S].slice(0, spec.pts.length), lodSeg(10, 6), 6);
            animGroup.add(makeMesh(spec.name, tGeo, matRoot));
            const tip = spec.pts[spec.pts.length - 1];
            const pod = markNamedPart(makeMesh(`corpsebloom_spore_pod_${ti + 1}`, podGeo, matSporeGlow));
            pod.position.set(tip[0], tip[1], tip[2]);
            animGroup.add(pod);
        }
        podGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('vfx_emitter', animGroup, [0, spadixTopY + 0.04 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addAutoCollider([soilMound, calyxCup], { name: 'col_corpsebloom_base', type: 'box', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(animGroup, { name: 'col_corpsebloom_canopy', type: 'box', parentNode: animGroup, layer: 'foliage' });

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