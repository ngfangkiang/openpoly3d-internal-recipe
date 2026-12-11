// Asset: glowing_crystal_vine | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi bioluminescent crystal vine diorama on a mossy elven stone plinth
// with intertwined tapered vines, faceted crystal clusters, calyx blossoms, and glowing core_pivot.

export const meta = {
    id: 'glowing_crystal_vine',
    name: 'Glowing Crystal Vine',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bioluminescent_flora', 'night_glow', 'equippable_sockets'],
    sceneTags: ['vine', 'crystal', 'glowing', 'flora', 'elven', 'fantasy', 'bioluminescent', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'biolum_cyan', options: ['biolum_cyan', 'amethyst_dusk', 'amber_grove'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        vineHeight: { type: 'number', group: 'proportion', default: 2.4, min: 1.7, max: 3.2, step: 0.3 },
        crystalTier: { type: 'select', group: 'structure', default: 'standard', options: ['sprout', 'standard', 'bloom'] },
        hasRunePlinth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cyan Crystal Vine', values: { colorway: 'biolum_cyan', accentColor: '', vineHeight: 2.4, crystalTier: 'standard', hasRunePlinth: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Crystal Sprout', values: { colorway: 'biolum_cyan', accentColor: '', vineHeight: 1.7, crystalTier: 'sprout', hasRunePlinth: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Amethyst Elder Bloom', values: { colorway: 'amethyst_dusk', accentColor: '', vineHeight: 3.2, crystalTier: 'bloom', hasRunePlinth: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Bioluminescence', values: { colorway: 'biolum_cyan', accentColor: '#00E5FF', vineHeight: 2.6, crystalTier: 'bloom', hasRunePlinth: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Amber Grove Wild Vine', values: { colorway: 'amber_grove', accentColor: '#FF9E2C', vineHeight: 2.1, crystalTier: 'standard', hasRunePlinth: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['elven_moonwell_fountain', 'luminescent_spore_lantern', 'ancient_moss_archway', 'enchanted_mana_geode'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeBeveledExtrude, makeStrutBetween,
        makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['biolum_cyan', 'amethyst_dusk', 'amber_grove'], 'biolum_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const vineHeight = clamp(options.vineHeight, 1.7, 3.2, 2.4);
    const crystalTier = pick(options.crystalTier, ['sprout', 'standard', 'bloom'], 'standard');
    const hasRunePlinth = options.hasRunePlinth !== undefined ? Boolean(options.hasRunePlinth) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, vineHeight, crystalTier, hasRunePlinth, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        biolum_cyan: {
            stone: '#6D7684', bark: '#3E5B4C', moss: '#4A9658', leaf: '#398A68',
            crystal: '#48C9E8', glow: '#00E5FF', brass: '#D4A853', motifBg: '#3C4756'
        },
        amethyst_dusk: {
            stone: '#6A6578', bark: '#4A3D58', moss: '#568B66', leaf: '#4E7D78',
            crystal: '#B978F2', glow: '#E056FD', brass: '#D9B15E', motifBg: '#3D354C'
        },
        amber_grove: {
            stone: '#7B766C', bark: '#654932', moss: '#5E9B47', leaf: '#4F8F46',
            crystal: '#F5B041', glow: '#FF9E2C', brass: '#D6A146', motifBg: '#4A3F34'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.biolum_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierIdx = crystalTier === 'sprout' ? 0 : (crystalTier === 'bloom' ? 2 : 1);
    const L = strictLayout({
        S,
        vineH: vineHeight * S,
        rPlinth: (0.86 + tierIdx * 0.08) * S,
        plinthH: 0.22 * S,
        rMound: (0.64 + tierIdx * 0.05) * S,
        moundH: 0.20 * S,
        rTrunkBase: (0.145 + tierIdx * 0.015) * S,
        rTrunkMid: (0.088 + tierIdx * 0.008) * S,
        rTrunkTip: 0.028 * S,
        rSecBase: (0.072 + tierIdx * 0.008) * S,
        rSecTip: 0.018 * S,
        steleW: 0.42 * S,
        steleH: 0.92 * S,
        steleD: 0.16 * S,
        tierIdx
    });

    const matStone = makeMat('mat_vine_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matBark = makeMat('mat_vine_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.78, metalness: 0.03,
        microKind: 'bark', aoBottom: 0.56
    });
    const matMoss = makeMat('mat_vine_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02, aoBottom: 0.54
    });
    const matLeaf = makeMat('mat_vine_leaf', 'primary_surface', {
        color: pal.leaf, roughness: 0.44, metalness: 0.04,
        clearcoat: 0.14, clearcoatRoughness: 0.36
    });
    const matBrass = makeMat('mat_vine_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCrystal = makeMat('mat_vine_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.18,
        hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matCore = makeMat('mat_vine_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.55,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.65, pulseAmpRange: [0.78, 1.32] });

    const fernTex = makeFoliageAlphaTexture('fern_frond', {
        size: 256, seed: 37, baseColor: pal.bark, tipColor: pal.moss
    });
    const matFern = makeMat('mat_vine_fern', 'primary_surface', {
        map: fernTex, color: '#FFFFFF', roughness: 0.72, metalness: 0.02,
        alphaTest: 0.35, side: THREE.DoubleSide, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.biolum_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vine_stone) matByName.mat_vine_stone.color.set(p.stone);
        if (matByName.mat_vine_bark) matByName.mat_vine_bark.color.set(p.bark);
        if (matByName.mat_vine_moss) matByName.mat_vine_moss.color.set(p.moss);
        if (matByName.mat_vine_leaf) matByName.mat_vine_leaf.color.set(p.leaf);
        if (matByName.mat_vine_brass) matByName.mat_vine_brass.color.set(p.brass);
        if (matByName.mat_vine_crystal) {
            matByName.mat_vine_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_vine_crystal, g, 0.14);
            setNightEmissive(matByName.mat_vine_crystal, g, 0.55);
        }
        if (matByName.mat_vine_core) {
            matByName.mat_vine_core.color.set(g);
            setDayEmissive(matByName.mat_vine_core, g, 0.55);
            setNightEmissive(matByName.mat_vine_core, g, 1.85);
        }
    });

    const makeCrystalGeo = (rBase, hTotal, tipRatio = 0.34, segs = 6) => {
        const yBody = hTotal * (1 - tipRatio);
        const pts = [
            [0, 0],
            [rBase * 0.90, 0.012 * S],
            [rBase, yBody * 0.42],
            [rBase * 0.84, yBody],
            [0, hTotal]
        ];
        return bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(pts, segs)), 0.14);
    };

    const makeCalyxGeo = (rCup, hCup) => makeLatheProfile([
        [0, 0],
        [rCup * 0.46, 0.01 * S],
        [rCup * 0.85, hCup * 0.52],
        [rCup * 1.14, hCup],
        [rCup * 0.78, hCup * 0.92],
        [0, hCup * 0.34]
    ], 8);

    const makeLeafGeo = (len, width, thick) => makeBeveledExtrude([
        [0, 0],
        [width * 0.44, len * 0.28],
        [width * 0.50, len * 0.58],
        [width * 0.24, len * 0.86],
        [0, len],
        [-width * 0.24, len * 0.86],
        [-width * 0.50, len * 0.58],
        [-width * 0.44, len * 0.28]
    ], thick, thick * 0.32, { axis: 'y', cornerRadius: width * 0.10, bevelSegments: 2 });

    const plinthGroup = makeGroup('vine_plinth_group');
    animGroup.add(plinthGroup);

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.98, 0.015 * S],
        [L.rPlinth, L.plinthH * 0.42],
        [L.rPlinth * 0.92, L.plinthH * 0.86],
        [L.rPlinth * 0.84, L.plinthH],
        [0, L.plinthH]
    ], 14), 0.10);
    const plinthMesh = markNamedPart(makeMesh('vine_stone_plinth', plinthGeo, matStone));
    plinthGroup.add(plinthMesh);

    if (hasRunePlinth) {
        const collarGeo = makeLatheProfile([
            [0, L.plinthH * 0.52],
            [L.rPlinth * 0.88, L.plinthH * 0.55],
            [L.rPlinth * 0.89, L.plinthH * 0.82],
            [L.rPlinth * 0.80, L.plinthH + 0.025 * S],
            [0, L.plinthH + 0.025 * S]
        ], 12);
        const collarMesh = markNamedPart(makeMesh('vine_rune_collar', collarGeo, matBrass));
        plinthGroup.add(collarMesh);
    }

    const moundGeo = makeSmoothBlob(L.rMound, {
        wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.2,
        scaleX: 1.0, scaleY: L.moundH / L.rMound, scaleZ: 0.96, seed: 11
    });
    const moundMesh = markNamedPart(makeMesh('vine_moss_mound', moundGeo, matMoss));
    moundMesh.position.set(0, L.plinthH + L.moundH * 0.28, 0);
    plinthGroup.add(moundMesh);

    const rockConfigs = [
        [0.44 * L.rPlinth, 0.34 * L.rPlinth, 0.22 * S, 1.15, 0.85, 0.95, 0.35],
        [-0.46 * L.rPlinth, 0.32 * L.rPlinth, 0.19 * S, 1.05, 0.78, 1.12, -0.45],
        [0.36 * L.rPlinth, -0.42 * L.rPlinth, 0.24 * S, 1.20, 0.92, 0.90, 0.82],
        [-0.12 * L.rPlinth, 0.52 * L.rPlinth, 0.16 * S, 1.12, 0.72, 0.96, 1.25]
    ];
    for (const [ri, [rx, rz, rRock, sx, sy, sz, ry]] of rockConfigs.entries()) {
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRock, {
            wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.4, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 21 + ri
        })), 0.12);
        const rock = makeMesh(`vine_base_rock_${ri + 1}`, rockGeo, matStone);
        rock.position.set(rx, L.plinthH + rRock * sy * 0.42, rz);
        rock.rotation.set((rand() - 0.5) * 0.12, ry, (rand() - 0.5) * 0.12);
        plinthGroup.add(rock);
    }

    if (hasRunePlinth) {
        const steleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.steleW, L.steleH, L.steleD, 0.032 * S, 2, 2.45, 0.86), 0.12);
        const steleMesh = markNamedPart(makeMesh('vine_elven_stele', steleGeo, matStone));
        const steleX = -L.rPlinth * 0.42;
        const steleZ = -L.rPlinth * 0.36;
        steleMesh.position.set(steleX, L.plinthH - 0.04 * S + L.steleH * 0.5, steleZ);
        steleMesh.rotation.set(0.04, 0.46, -0.05);
        plinthGroup.add(steleMesh);

        const steleCapGeo = makeRoundedBox(L.steleW * 0.92, 0.09 * S, L.steleD * 1.12, 0.025 * S, 2, 2.5);
        const steleCap = makeMesh('vine_stele_cap', steleCapGeo, matBrass);
        steleCap.position.set(0, L.steleH * 0.48, 0);
        steleMesh.add(steleCap);

        const filigreeMat = makeCanvasDecal('mat_vine_elven_filigree', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
                bgColor: pal.motifBg, primaryColor: pal.brass, accentColor: glowHex
            });
        }, {
            width: 512, height: 512, roughness: 0.36, metalness: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
        });
        animGroup.updateMatrixWorld(true);
        mountSurfaceDecal('vine_stele_filigree', steleMesh, filigreeMat, [L.steleW * 0.68, L.steleH * 0.64], {
            face: '+z', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
        });
    }

    const vineGroup = makeGroup('vine_flora_group');
    animGroup.add(vineGroup);

    const baseY = L.plinthH + L.moundH * 0.38;
    const hSpan = L.vineH - baseY;

    const mainPts = [
        [0.02 * S, baseY - 0.10 * S, -0.02 * S],
        [0.14 * S, baseY + hSpan * 0.18, 0.08 * S],
        [-0.12 * S, baseY + hSpan * 0.42, 0.14 * S],
        [-0.16 * S, baseY + hSpan * 0.66, -0.06 * S],
        [0.08 * S, baseY + hSpan * 0.86, -0.02 * S],
        [0.24 * S, baseY + hSpan * 0.98, 0.14 * S],
        [0.34 * S, baseY + hSpan * 0.90, 0.24 * S]
    ];
    const mainRadii = [
        L.rTrunkBase * 1.45,
        L.rTrunkBase,
        L.rTrunkMid * 1.10,
        L.rTrunkMid * 0.92,
        L.rTrunkMid * 0.72,
        L.rTrunkTip * 1.45,
        L.rTrunkTip
    ];
    const mainVineGeo = makeTaperedTube(mainPts, mainRadii, 28, 10, { capEnds: true });
    const mainVineMesh = markNamedPart(makeMesh('vine_primary_trunk', mainVineGeo, matBark));
    vineGroup.add(mainVineMesh);

    const mainCurve = new THREE.CatmullRomCurve3(mainPts.map((p) => new THREE.Vector3(p[0], p[1], p[2])));

    const secPts = [];
    const secRadii = [];
    const secSamples = 14;
    for (let i = 0; i <= secSamples; i++) {
        const t = i / secSamples;
        const cPt = mainCurve.getPoint(t * 0.84);
        const ang = t * Math.PI * 3.1 + 0.9;
        const rMainAtT = L.rTrunkBase * (1 - t * 0.65);
        const rSecAtT = L.rSecBase * (1 - t * 0.72) + L.rSecTip * t * 0.72;
        const orbitR = rMainAtT + rSecAtT * 0.72;
        const flareOut = t > 0.72 ? (t - 0.72) * 0.95 * S : 0;
        secPts.push([
            cPt.x + Math.cos(ang) * (orbitR + flareOut),
            cPt.y - (i === 0 ? 0.06 * S : 0),
            cPt.z + Math.sin(ang) * (orbitR + flareOut)
        ]);
        secRadii.push(rSecAtT);
    }
    const secVineGeo = makeTaperedTube(secPts, secRadii, 24, 8, { capEnds: true });
    const secVineMesh = markNamedPart(makeMesh('vine_secondary_spiral', secVineGeo, matBark));
    vineGroup.add(secVineMesh);
    const secCurve = new THREE.CatmullRomCurve3(secPts.map((p) => new THREE.Vector3(p[0], p[1], p[2])));

    const rootAngles = [0.25, 1.85, 3.45, 5.05];
    for (const [ri, ang] of rootAngles.entries()) {
        const rLen = L.rMound * (0.78 + (ri % 2) * 0.14);
        const rootPts = [
            [Math.cos(ang) * 0.04 * S, baseY + 0.14 * S, Math.sin(ang) * 0.04 * S],
            [Math.cos(ang) * rLen * 0.48, baseY + 0.04 * S, Math.sin(ang) * rLen * 0.48],
            [Math.cos(ang + 0.18) * rLen, L.plinthH - 0.02 * S, Math.sin(ang + 0.18) * rLen]
        ];
        const rootGeo = makeTaperedTube(rootPts, [L.rTrunkBase * 0.56, L.rTrunkBase * 0.36, 0.022 * S], 10, 7, { capEnds: true });
        vineGroup.add(makeMesh(`vine_root_tendril_${ri + 1}`, rootGeo, matBark));
    }

    const collarTList = [0.24, 0.56];
    for (const [ci, tCol] of collarTList.entries()) {
        const pt = mainCurve.getPoint(tCol);
        const tan = mainCurve.getTangent(tCol);
        const rCol = L.rTrunkBase * (1 - tCol * 0.52) + 0.022 * S;
        const bandGeo = makeLatheProfile([
            [rCol * 0.78, -0.022 * S],
            [rCol * 1.12, -0.016 * S],
            [rCol * 1.18, 0],
            [rCol * 1.12, 0.016 * S],
            [rCol * 0.78, 0.022 * S]
        ], 12);
        const band = makeMesh(`vine_brass_band_${ci + 1}`, bandGeo, matBrass);
        band.position.copy(pt);
        band.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tan);
        vineGroup.add(band);
    }

    const baseCrystalSpots = [
        [0.24 * S, L.plinthH + L.moundH * 0.48, 0.18 * S, 0.095 * S, 0.46 * S, 0.22, 0.4, -0.18, true],
        [0.34 * S, L.plinthH + L.moundH * 0.40, 0.10 * S, 0.068 * S, 0.31 * S, 0.36, 0.9, -0.28, false],
        [0.14 * S, L.plinthH + L.moundH * 0.44, 0.28 * S, 0.062 * S, 0.26 * S, 0.42, -0.3, 0.12, false],
        [-0.28 * S, L.plinthH + L.moundH * 0.44, 0.16 * S, 0.074 * S, 0.34 * S, -0.24, 2.2, 0.26, false]
    ];
    const baseCrystalCount = L.tierIdx === 0 ? 2 : baseCrystalSpots.length;
    for (let i = 0; i < baseCrystalCount; i++) {
        const [cx, cy, cz, rC, hC, rx, ry, rz, isCore] = baseCrystalSpots[i];
        const shard = makeMesh(`vine_base_crystal_${i + 1}`, makeCrystalGeo(rC, hC, 0.34, 6), isCore ? matCore : matCrystal);
        shard.position.set(cx, cy - 0.03 * S, cz);
        shard.rotation.set(rx, ry, rz);
        plinthGroup.add(shard);
    }

    const budSpecs = [
        { curve: mainCurve, t: 0.34, az: 0.7, rC: 0.056 * S, hC: 0.24 * S, core: false },
        { curve: mainCurve, t: 0.62, az: 3.6, rC: 0.064 * S, hC: 0.29 * S, core: true },
        { curve: secCurve, t: 0.48, az: -1.1, rC: 0.052 * S, hC: 0.22 * S, core: false },
        { curve: secCurve, t: 0.96, az: 2.4, rC: 0.066 * S, hC: 0.30 * S, core: true }
    ];
    if (L.tierIdx >= 2) {
        budSpecs.push(
            { curve: mainCurve, t: 0.48, az: -0.6, rC: 0.054 * S, hC: 0.24 * S, core: false },
            { curve: mainCurve, t: 0.78, az: 2.1, rC: 0.060 * S, hC: 0.26 * S, core: true }
        );
    }
    const activeBuds = L.tierIdx === 0 ? budSpecs.slice(0, 2) : budSpecs;
    for (const [bi, spec] of activeBuds.entries()) {
        const pt = spec.curve.getPoint(spec.t);
        const dir = new THREE.Vector3(Math.cos(spec.az), 0.55, Math.sin(spec.az)).normalize();
        const budGroup = makeGroup(`vine_crystal_bud_${bi + 1}`);
        budGroup.position.copy(pt).addScaledVector(dir, 0.025 * S);
        budGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);

        const calyx = makeMesh(`vine_bud_calyx_${bi + 1}`, makeCalyxGeo(spec.rC * 1.12, spec.rC * 1.45), matBark);
        calyx.position.set(0, -0.02 * S, 0);
        const shard = makeMesh(`vine_bud_shard_${bi + 1}`, makeCrystalGeo(spec.rC, spec.hC, 0.36, 6), spec.core ? matCore : matCrystal);
        shard.position.set(0, spec.rC * 0.45, 0);
        budGroup.add(calyx, shard);
        vineGroup.add(budGroup);
    }

    if (L.tierIdx >= 1) {
        const sideStart = mainCurve.getPoint(0.52);
        const sideEnd = [sideStart.x - 0.42 * S, sideStart.y + 0.24 * S, sideStart.z + 0.26 * S];
        const sidePts = [
            [sideStart.x, sideStart.y, sideStart.z],
            [sideStart.x - 0.22 * S, sideStart.y + 0.16 * S, sideStart.z + 0.12 * S],
            sideEnd
        ];
        const sideGeo = makeTaperedTube(sidePts, [0.054 * S, 0.036 * S, 0.018 * S], 12, 7, { capEnds: true });
        vineGroup.add(makeMesh('vine_side_shoot_l', sideGeo, matBark));

        const tipCalyx = makeMesh('vine_side_calyx', makeCalyxGeo(0.056 * S, 0.075 * S), matBark);
        tipCalyx.position.set(sideEnd[0], sideEnd[1], sideEnd[2]);
        tipCalyx.rotation.set(0.35, -0.4, 0.55);
        const tipShard = makeMesh('vine_side_crystal', makeCrystalGeo(0.048 * S, 0.21 * S, 0.38, 6), matCrystal);
        tipShard.position.set(0, 0.03 * S, 0);
        tipCalyx.add(tipShard);
        vineGroup.add(tipCalyx);
    }

    const leafGeo = makeLeafGeo(0.28 * S, 0.17 * S, 0.024 * S);
    const leafSamples = L.tierIdx === 0
        ? [[0.22, 0.4], [0.42, 2.5], [0.64, 4.6], [0.80, 1.2]]
        : [[0.18, 0.3], [0.30, 2.4], [0.42, 4.5], [0.54, 1.1], [0.68, 3.2], [0.80, 5.2], [0.90, 2.1]];
    for (const [li, [tL, az]] of leafSamples.entries()) {
        const pt = mainCurve.getPoint(tL);
        const leaf = makeMesh(`vine_leaf_${li + 1}`, leafGeo, matLeaf);
        const dirX = Math.cos(az), dirZ = Math.sin(az);
        const rOff = L.rTrunkBase * (1 - tL * 0.62) * 0.72;
        leaf.position.set(pt.x + dirX * rOff, pt.y, pt.z + dirZ * rOff);
        leaf.rotation.set(0.28 + (li % 3) * 0.10, az, (rand() - 0.5) * 0.22);
        const lScale = 0.85 + (1 - tL) * 0.35;
        leaf.scale.setScalar(lScale);
        vineGroup.add(leaf);
    }
    leafGeo.dispose();

    const crownTip = mainCurve.getPoint(1.0);
    const crownCalyx = markNamedPart(makeMesh('vine_crown_calyx', makeCalyxGeo(0.11 * S, 0.14 * S), matBark));
    crownCalyx.position.set(crownTip.x, crownTip.y + 0.02 * S, crownTip.z);
    crownCalyx.rotation.set(Math.PI, 0, 0.18);
    vineGroup.add(crownCalyx);

    const crownPetalGeo = makeLeafGeo(0.24 * S, 0.13 * S, 0.020 * S);
    for (let pi = 0; pi < 5; pi++) {
        const pAng = (pi / 5) * Math.PI * 2;
        const petal = makeMesh(`vine_crown_petal_${pi + 1}`, crownPetalGeo, matLeaf);
        petal.position.set(crownTip.x, crownTip.y - 0.02 * S, crownTip.z);
        petal.rotation.set(-0.55, pAng, 0);
        vineGroup.add(petal);
    }
    crownPetalGeo.dispose();

    const corePos = [crownTip.x, crownTip.y - 0.20 * S, crownTip.z];
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, corePos, {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.022 * S, bobHz: 0.7 }
    });
    const heartGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.14 * S],
        [0.088 * S, -0.02 * S],
        [0.095 * S, 0.04 * S],
        [0, 0.16 * S]
    ], 6)), 0.18);
    const heartMesh = markNamedPart(makeMesh('vine_heart_crystal', heartGeo, matCore));
    heartMesh.userData.allowFloat = true;
    corePivot.add(heartMesh);

    if (L.tierIdx >= 2) {
        const archAnchor = mainCurve.getPoint(0.86);
        const pendantPos = [archAnchor.x - 0.18 * S, archAnchor.y - 0.28 * S, archAnchor.z - 0.14 * S];
        makeStrutBetween('vine_pendant_tendril', [archAnchor.x, archAnchor.y, archAnchor.z], pendantPos, 0.014 * S, matBark, {
            parent: vineGroup, embed: 0.02 * S
        });
        const pendant = makeMesh('vine_pendant_crystal', makeCrystalGeo(0.046 * S, 0.18 * S, 0.42, 6), matCore);
        pendant.position.set(pendantPos[0], pendantPos[1] + 0.02 * S, pendantPos[2]);
        pendant.rotation.x = Math.PI;
        vineGroup.add(pendant);
    }

    const fernSpots = [
        [0.52 * L.rPlinth, -0.10 * L.rPlinth, 0.3],
        [-0.50 * L.rPlinth, 0.12 * L.rPlinth, 1.9],
        [0.08 * L.rPlinth, -0.52 * L.rPlinth, 3.7]
    ];
    for (const [fi, [fx, fz, fry]] of fernSpots.entries()) {
        const clump = makeGroundFoliageClump(`vine_fern_clump_${fi + 1}`, matFern, {
            blades: 5, width: 0.18 * S, height: 0.24 * S, tiltDeg: 34, shadow: false
        });
        clump.position.set(fx, L.plinthH - 0.01 * S, fz);
        clump.rotation.y = fry;
        plinthGroup.add(clump);
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.86], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [crownTip.x, crownTip.y + 0.06 * S, crownTip.z], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('vfx_emitter', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider(plinthGroup, { name: 'col_vine_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(vineGroup, { name: 'col_vine_flora', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}