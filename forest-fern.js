// Asset: forest_fern | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi understory fern cluster with sculpted arching fronds, fibrous rhizome crown, mossy earth plinth, and optional fiddleheads & glowing toadstools.

export const meta = {
    id: 'forest_fern',
    name: 'Forest Fern Cluster',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_foliage', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['fern', 'foliage', 'nature', 'forest', 'understory', 'plant', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'lush_summer', options: ['lush_summer', 'autumn_copper', 'frost_sage', 'bioluminescent_glade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        frondCount: { type: 'number', group: 'structure', default: 9, min: 6, max: 12, step: 1 },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 },
        hasMushroomsAndFiddleheads: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Lush Summer Fern',
            values: { season: 'lush_summer', accentColor: '', frondCount: 9, foliageSpread: 1.0, hasMushroomsAndFiddleheads: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Frost Sprout',
            values: { season: 'frost_sage', accentColor: '', frondCount: 6, foliageSpread: 0.8, hasMushroomsAndFiddleheads: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Grand Ancient Fern',
            values: { season: 'lush_summer', accentColor: '', frondCount: 12, foliageSpread: 1.25, hasMushroomsAndFiddleheads: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Bioluminescent Glade',
            values: { season: 'bioluminescent_glade', accentColor: '#00E5FF', frondCount: 10, foliageSpread: 1.05, hasMushroomsAndFiddleheads: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Autumn Copper Spread',
            values: { season: 'autumn_copper', accentColor: '#FF9E2C', frondCount: 8, foliageSpread: 1.2, hasMushroomsAndFiddleheads: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['mossy_forest_boulder', 'glowing_toadstool_ring', 'ancient_oak_stump', 'woodland_wildflower_patch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeSmoothBlob,
        makeTaperedTube, makeLoftSurface, makeFaceted, bakeConvexEdgeHighlight,
        makeGroundFoliageClump, makeFoliageAlphaTexture,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['lush_summer', 'autumn_copper', 'frost_sage', 'bioluminescent_glade'], 'lush_summer');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const frondCount = clampInt(options.frondCount, 6, 12, 9);
    const foliageSpread = clamp(options.foliageSpread, 0.75, 1.3, 1.0);
    const hasMushroomsAndFiddleheads = options.hasMushroomsAndFiddleheads !== undefined ? Boolean(options.hasMushroomsAndFiddleheads) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.3, 1.0);

    setAppliedOptions({ season, accentColor, frondCount, foliageSpread, hasMushroomsAndFiddleheads, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        season
    });

    const PALETTES = {
        lush_summer: {
            frondOuter: '#2E7D3E',
            frondInner: '#5BB546',
            stem: '#4A6E32',
            moss: '#4D963C',
            soil: '#5E4532',
            rock: '#78808A',
            mushroomCap: '#D65242',
            mushroomStem: '#F5E9D3',
            glow: '#9CF564'
        },
        autumn_copper: {
            frondOuter: '#A85828',
            frondInner: '#D68634',
            stem: '#6E4528',
            moss: '#7E8238',
            soil: '#543C2B',
            rock: '#75787E',
            mushroomCap: '#C44732',
            mushroomStem: '#EFE2C8',
            glow: '#FF9E2C'
        },
        frost_sage: {
            frondOuter: '#4A7B72',
            frondInner: '#7FB2A4',
            stem: '#46615D',
            moss: '#6A948A',
            soil: '#585E66',
            rock: '#8D98A6',
            mushroomCap: '#6D8CB8',
            mushroomStem: '#E9F0F5',
            glow: '#88E8FF'
        },
        bioluminescent_glade: {
            frondOuter: '#1F6E6A',
            frondInner: '#36B8A6',
            stem: '#2B5956',
            moss: '#2E8070',
            soil: '#3D3B4F',
            rock: '#5C6278',
            mushroomCap: '#4E5CE6',
            mushroomStem: '#DCEBF5',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[season] || PALETTES.lush_summer;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        frondCount,
        foliageSpread,
        hasMushroomsAndFiddleheads: hasMushroomsAndFiddleheads ? 1 : 0,
        rMound: 0.36 * S,
        moundH: 0.13 * S,
        rCrown: 0.115 * S,
        crownY: 0.12 * S,
        outerLen: 0.64 * S * foliageSpread,
        innerLen: 0.44 * S * foliageSpread,
        outerArchH: 0.36 * S,
        innerArchH: 0.42 * S,
        frondHalfW: 0.115 * S
    });

    const matSoil = makeMat('mat_fern_soil', 'stone_mineral', {
        color: pal.soil,
        roughness: 0.90,
        metalness: 0.02,
        microKind: 'stone',
        aoMode: 'warm',
        aoBottom: 0.48
    });
    const matRock = makeMat('mat_fern_rock', 'stone_mineral', {
        color: pal.rock,
        roughness: 0.86,
        metalness: 0.03,
        microKind: 'stone',
        aoMode: 'warm'
    });
    const matBark = makeMat('mat_fern_rhizome', 'wood_natural', {
        color: '#523824',
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'bark',
        weathering: roleProfile.weatheringPreset
    });
    const matMoss = makeMat('mat_fern_moss', 'primary_surface', {
        color: pal.moss,
        roughness: 0.82,
        metalness: 0.02,
        aoMode: 'warm',
        aoBottom: 0.52
    });
    const matStem = makeMat('mat_fern_stem', 'wood_natural', {
        color: pal.stem,
        roughness: 0.66,
        metalness: 0.02
    });
    const matFrondOuter = makeMat('mat_fern_frond_outer', 'primary_surface', {
        color: pal.frondOuter,
        roughness: 0.52,
        metalness: 0.03,
        aoMode: 'warm',
        aoBottom: 0.56
    });
    const matFrondInner = makeMat('mat_fern_frond_inner', 'secondary_trim', {
        color: pal.frondInner,
        roughness: 0.44,
        metalness: 0.04,
        aoMode: 'warm',
        aoBottom: 0.60
    });
    const frondCardTex = makeFoliageAlphaTexture('fern_frond', {
        size: 256,
        seed: 42,
        baseColor: pal.frondOuter,
        tipColor: pal.frondInner
    });
    const matFrondCard = makeMat('mat_fern_understory_cards', 'cloth_accent', {
        color: '#FFFFFF',
        map: frondCardTex,
        alphaTest: 0.35,
        side: THREE.DoubleSide,
        roughness: 0.58,
        metalness: 0.02,
        aoBottom: 0.48
    });
    const matMushroomCap = makeMat('mat_fern_mushroom_cap', 'secondary_trim', {
        color: pal.mushroomCap,
        roughness: 0.34,
        metalness: 0.04
    });
    const matMushroomStem = makeMat('mat_fern_mushroom_stem', 'organic_skin', {
        color: pal.mushroomStem,
        roughness: 0.64,
        metalness: 0.02
    });
    const matSporeGlow = makeMat('mat_fern_spore_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.18,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.16,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matDew = makeMat('mat_fern_dew', 'glass_clear', {
        color: '#DDF6FF',
        roughness: 0.10,
        metalness: 0.12
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.lush_summer;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fern_frond_outer) matByName.mat_fern_frond_outer.color.set(p.frondOuter);
        if (matByName.mat_fern_frond_inner) matByName.mat_fern_frond_inner.color.set(p.frondInner);
        if (matByName.mat_fern_stem) matByName.mat_fern_stem.color.set(p.stem);
        if (matByName.mat_fern_moss) matByName.mat_fern_moss.color.set(p.moss);
        if (matByName.mat_fern_soil) matByName.mat_fern_soil.color.set(p.soil);
        if (matByName.mat_fern_rock) matByName.mat_fern_rock.color.set(p.rock);
        if (matByName.mat_fern_mushroom_cap) matByName.mat_fern_mushroom_cap.color.set(p.mushroomCap);
        if (matByName.mat_fern_mushroom_stem) matByName.mat_fern_mushroom_stem.color.set(p.mushroomStem);
        if (matByName.mat_fern_spore_glow) {
            matByName.mat_fern_spore_glow.color.set(g);
            setDayEmissive(matByName.mat_fern_spore_glow, g, 0.16);
            setNightEmissive(matByName.mat_fern_spore_glow, g, 1.55);
        }
    });

    // 1. Grounded miniature earth mound plinth + moss cushions + rhizome crown + anchor stones
    const moundGroup = makeGroup('fern_mound_group');
    animGroup.add(moundGroup);

    const moundProfile = [
        [0, 0],
        [L.rMound * 0.96, 0],
        [L.rMound, L.moundH * 0.28],
        [L.rMound * 0.92, L.moundH * 0.68],
        [L.rMound * 0.64, L.moundH * 0.94],
        [0, L.moundH]
    ];
    const soilPlinth = markNamedPart(makeMesh('fern_soil_plinth', makeLatheProfile(moundProfile, lodSeg(16, 10)), matSoil));
    moundGroup.add(soilPlinth);

    const mossSpecs = [
        [0.19 * S, 0.08 * S, 0.14 * S, 0.12 * S, 0.4],
        [-0.18 * S, 0.075 * S, 0.15 * S, 0.11 * S, -0.5],
        [0.02 * S, 0.085 * S, -0.20 * S, 0.125 * S, 1.1]
    ];
    for (let i = 0; i < mossSpecs.length; i++) {
        const [mx, my, mz, rBlob, rotY] = mossSpecs[i];
        const mossGeo = makeSmoothBlob(rBlob, { wSeg: lodSeg(10, 7), hSeg: lodSeg(7, 5), amp: 0.12, scaleX: 1.25, scaleY: 0.56, scaleZ: 1.08, seed: 11 + i * 7 });
        const moss = makeMesh(`fern_moss_cushion_${i + 1}`, mossGeo, matMoss);
        moss.position.set(mx, my, mz);
        moss.rotation.y = rotY;
        moundGroup.add(moss);
    }

    const crownGeo = makeSmoothBlob(L.rCrown, { wSeg: lodSeg(10, 7), hSeg: lodSeg(7, 5), amp: 0.14, scaleX: 1.08, scaleY: 0.72, scaleZ: 1.05, seed: 31 });
    const rhizomeCrown = markNamedPart(makeMesh('fern_rhizome_crown', crownGeo, matBark));
    rhizomeCrown.position.set(0, L.crownY, 0);
    moundGroup.add(rhizomeCrown);

    const rockSpecs = [
        [-0.22 * S, 0.068 * S, -0.14 * S, 0.105 * S, 1.25, 0.72, 0.92, 0.45, 71],
        [0.23 * S, 0.056 * S, -0.11 * S, 0.082 * S, 1.15, 0.68, 1.04, -0.75, 83]
    ];
    for (let i = 0; i < rockSpecs.length; i++) {
        const [rx, ry, rz, rStone, sx, sy, sz, rotY, rSeed] = rockSpecs[i];
        const rawRock = makeSmoothBlob(rStone, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.16, scaleX: sx, scaleY: sy, scaleZ: sz, seed: rSeed });
        const facetedRock = bakeConvexEdgeHighlight(makeFaceted(rawRock), 0.14);
        const rockMesh = markNamedPart(makeMesh(`fern_anchor_rock_${i + 1}`, facetedRock, matRock));
        rockMesh.position.set(rx, ry, rz);
        rockMesh.rotation.set((rand() - 0.5) * 0.08, rotY, (rand() - 0.5) * 0.08);
        moundGroup.add(rockMesh);
    }

    // 2. Sculpted 3D arching fern fronds (two-tier spiral rosette)
    const leafProfile = [
        [0.015, 0.0],
        [0.008, 0.46],
        [0.019, 1.0],
        [-0.006, 0.46],
        [-0.013, 0.0],
        [-0.006, -0.46],
        [0.019, -1.0],
        [0.008, -0.46]
    ];

    const outerCount = Math.ceil(L.frondCount * 0.58);
    const innerCount = L.frondCount - outerCount;
    const goldenStep = 2.39996;
    const dewAnchors = [];

    for (let i = 0; i < L.frondCount; i++) {
        const isOuter = i < outerCount;
        const tierIdx = isOuter ? i : i - outerCount;
        const tierTotal = isOuter ? outerCount : Math.max(1, innerCount);
        const yaw = isOuter
            ? (tierIdx / tierTotal) * Math.PI * 2 + (rand() - 0.5) * 0.24
            : (tierIdx / tierTotal) * Math.PI * 2 + goldenStep * 0.5 + (rand() - 0.5) * 0.28;

        const lenJitter = 0.90 + rand() * 0.22;
        const fLen = (isOuter ? L.outerLen : L.innerLen) * lenJitter;
        const fArchH = (isOuter ? L.outerArchH : L.innerArchH) * (0.92 + rand() * 0.16);
        const droopEnd = isOuter ? -0.09 * S : 0.08 * S;
        const halfW = L.frondHalfW * (isOuter ? 1.02 : 0.84) * (0.94 + rand() * 0.14);
        const curveSide = (rand() - 0.5) * 0.055 * S;

        const frondHost = makeGroup(`fern_frond_host_${i + 1}`);
        frondHost.position.set(0, L.crownY - 0.015 * S, 0);
        frondHost.rotation.set(0, yaw, (rand() - 0.5) * 0.08);
        animGroup.add(frondHost);

        const stemPts = [];
        const stemRadii = [];
        const bladePts = [];
        const bladeStations = [];

        const steps = 8;
        for (let k = 0; k <= steps; k++) {
            const u = k / steps;
            const px = curveSide * u * u;
            const py = Math.sin(u * Math.PI * 0.82) * fArchH + u * u * droopEnd;
            const pz = 0.03 * S + u * fLen;
            stemPts.push([px, py, pz]);
            stemRadii.push((0.015 - 0.010 * u) * S);

            if (k >= 1) {
                const t = (k - 1) / (steps - 1);
                bladePts.push([px, py + 0.004 * S, pz]);
                const env = Math.sin(Math.pow(t, 0.72) * Math.PI);
                const pinnaWave = 1.0 + 0.16 * Math.sin(t * Math.PI * 7.0);
                const wScale = Math.max(0.010 * S, halfW * env * pinnaWave);
                const tScale = (0.85 - 0.35 * t) * S;
                bladeStations.push({
                    t,
                    profile: leafProfile,
                    scaleX: tScale,
                    scaleY: wScale
                });
            }
        }

        const stemGeo = makeTaperedTube(stemPts, stemRadii, lodSeg(10, 6), lodSeg(6, 5), { capEnds: true });
        const stemMesh = makeMesh(`fern_stem_${i + 1}`, stemGeo, matStem);
        frondHost.add(stemMesh);

        const bladeGeo = makeLoftSurface(bladePts, bladeStations, {
            tubularSeg: lodSeg(12, 8),
            radialSeg: 8,
            normalHint: [0, 1, 0],
            binormalHint: [1, 0, 0],
            smoothCapNormals: true
        });
        const bladeMesh = markNamedPart(makeMesh(`fern_frond_${i + 1}`, bladeGeo, isOuter ? matFrondOuter : matFrondInner));
        frondHost.add(bladeMesh);

        if (isOuter && dewAnchors.length < 3) {
            const midPt = bladePts[3];
            dewAnchors.push({ host: frondHost, pos: [midPt[0], midPt[1] + 0.018 * S, midPt[2]] });
        }
    }

    // 3. Grounded alpha-cutout understory fern filigree halo
    const understoryClump = markNamedPart(makeGroundFoliageClump('fern_understory_halo', matFrondCard, {
        blades: 8,
        width: 0.24 * S * foliageSpread,
        height: 0.22 * S,
        tiltDeg: 38,
        shadow: false
    }));
    understoryClump.position.set(0, L.moundH * 0.72, 0);
    animGroup.add(understoryClump);

    // 4. Optional Hero Asymmetric Details: Coiled Fiddleheads, Glowing Toadstools & Dew Beads
    if (hasMushroomsAndFiddleheads) {
        const fiddleSpecs = [
            { yaw: 0.45, h: 0.28 * S, lean: 0.07 * S, rCoil: 0.036 * S },
            { yaw: 2.55, h: 0.23 * S, lean: 0.06 * S, rCoil: 0.030 * S },
            { yaw: 4.35, h: 0.19 * S, lean: 0.05 * S, rCoil: 0.026 * S }
        ];
        for (let i = 0; i < fiddleSpecs.length; i++) {
            const fs = fiddleSpecs[i];
            const pts = [];
            const rads = [];
            for (let k = 0; k <= 5; k++) {
                const u = k / 5;
                pts.push([0, u * fs.h, u * u * fs.lean]);
                rads.push((0.013 - 0.003 * u) * S);
            }
            const cx = 0;
            const cy = fs.h;
            const cz = fs.lean + fs.rCoil;
            for (let k = 1; k <= 10; k++) {
                const u = k / 10;
                const ang = Math.PI + u * Math.PI * 2.35;
                const rCurr = fs.rCoil * (1.0 - 0.62 * u);
                pts.push([cx, cy + Math.sin(ang) * rCurr, cz + Math.cos(ang) * rCurr]);
                rads.push((0.010 - 0.0045 * u) * S);
            }
            const fGeo = makeTaperedTube(pts, rads, lodSeg(16, 10), lodSeg(6, 5), { capEnds: true });
            const fMesh = markNamedPart(makeMesh(`fern_fiddlehead_${i + 1}`, fGeo, matFrondInner));
            fMesh.position.set(0, L.crownY - 0.01 * S, 0);
            fMesh.rotation.y = fs.yaw;
            animGroup.add(fMesh);
        }

        const mushSpecs = [
            { x: 0.16 * S, z: 0.17 * S, h: 0.15 * S, rCap: 0.072 * S, tiltX: 0.12, tiltZ: -0.10 },
            { x: 0.23 * S, z: 0.10 * S, h: 0.105 * S, rCap: 0.052 * S, tiltX: -0.08, tiltZ: -0.16 },
            { x: 0.11 * S, z: 0.22 * S, h: 0.075 * S, rCap: 0.036 * S, tiltX: 0.15, tiltZ: 0.08 }
        ];
        for (let i = 0; i < mushSpecs.length; i++) {
            const ms = mushSpecs[i];
            const mGroup = makeGroup(`fern_mushroom_${i + 1}`);
            mGroup.position.set(ms.x, L.moundH * 0.56, ms.z);
            mGroup.rotation.set(ms.tiltX, i * 1.4, ms.tiltZ);
            animGroup.add(mGroup);

            const mStemGeo = makeTaperedTube(
                [[0, -0.02 * S, 0], [0.008 * S, ms.h * 0.5, 0.006 * S], [0, ms.h, 0]],
                [ms.rCap * 0.34, ms.rCap * 0.24, ms.rCap * 0.22],
                lodSeg(8, 6),
                lodSeg(7, 5),
                { capEnds: true }
            );
            mGroup.add(makeMesh(`fern_mushroom_stem_${i + 1}`, mStemGeo, matMushroomStem));

            const capProfile = [
                [0, 0],
                [ms.rCap * 0.92, 0.004 * S],
                [ms.rCap, ms.rCap * 0.22],
                [ms.rCap * 0.78, ms.rCap * 0.58],
                [ms.rCap * 0.38, ms.rCap * 0.80],
                [0, ms.rCap * 0.86]
            ];
            const capMesh = markNamedPart(makeMesh(`fern_mushroom_cap_${i + 1}`, makeLatheProfile(capProfile, lodSeg(12, 8)), matMushroomCap));
            capMesh.position.set(0, ms.h - 0.008 * S, 0);
            mGroup.add(capMesh);

            const gillProfile = [
                [0, 0],
                [ms.rCap * 0.76, 0.002 * S],
                [ms.rCap * 0.64, 0.012 * S],
                [0, 0.014 * S]
            ];
            const gillMesh = makeMesh(`fern_mushroom_gill_${i + 1}`, makeLatheProfile(gillProfile, lodSeg(10, 6)), matSporeGlow, false);
            gillMesh.position.set(0, ms.h - 0.013 * S, 0);
            mGroup.add(gillMesh);
        }

        for (let i = 0; i < dewAnchors.length; i++) {
            const da = dewAnchors[i];
            const dewGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 0.78, scaleZ: 1.15, seed: 91 + i });
            const dewMesh = makeMesh(`fern_dewdrop_${i + 1}`, dewGeo, matDew, false);
            dewMesh.position.set(da.pos[0], da.pos[1], da.pos[2]);
            da.host.add(dewMesh);
        }
    }

    addSocket('tile_center', animGroup, [0, L.moundH + 0.05 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, L.moundH * 0.45, L.rMound + 0.06 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(moundGroup, { name: 'col_fern_mound', type: 'sphere', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(animGroup, { name: 'col_fern_canopy', type: 'box', parentNode: animGroup, layer: 'foliage' });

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