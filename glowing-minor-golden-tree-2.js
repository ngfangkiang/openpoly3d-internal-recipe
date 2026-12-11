// Asset: glowing_minor_golden_tree | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Sacred glowing minor golden tree with flared branching trunk, layered vinyl-chibi golden cloud canopies, helical sap vein, and optional rune shrine.
export const meta = {
    id: 'glowing_minor_golden_tree',
    name: 'Glowing Minor Golden Tree',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['sacred_landmark', 'night_glow', 'equippable_sockets'],
    sceneTags: ['tree', 'golden', 'glowing', 'sacred', 'fantasy', 'elven', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'solar_gold', options: ['solar_gold', 'amber_autumn', 'celestial_ivory'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 2.6, min: 2.0, max: 3.4, step: 0.2 },
        canopySpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        hasShrineAndRunes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Sacred Tree', values: { colorway: 'solar_gold', accentColor: '', trunkHeight: 2.6, canopySpread: 1.0, hasShrineAndRunes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Golden Sapling', values: { colorway: 'solar_gold', accentColor: '', trunkHeight: 2.0, canopySpread: 0.85, hasShrineAndRunes: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Amber Erdtree', values: { colorway: 'amber_autumn', accentColor: '', trunkHeight: 3.4, canopySpread: 1.2, hasShrineAndRunes: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Radiant Night Vigil', values: { colorway: 'solar_gold', accentColor: '#FFD24C', trunkHeight: 2.8, canopySpread: 1.05, hasShrineAndRunes: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Celestial Ivory Spire', values: { colorway: 'celestial_ivory', accentColor: '#7BE8FF', trunkHeight: 3.0, canopySpread: 0.9, hasShrineAndRunes: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['elven_glowing_waystone', 'sacred_golden_brazier', 'elven_moon_fountain', 'golden_vinyl_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
        makeBranchingTree, makeGroundFoliageClump, makeFoliageAlphaTexture,
        wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['solar_gold', 'amber_autumn', 'celestial_ivory'], 'solar_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 2.0, 3.4, 2.6);
    const canopySpread = clamp(options.canopySpread, 0.85, 1.25, 1.0);
    const hasShrineAndRunes = options.hasShrineAndRunes !== undefined ? Boolean(options.hasShrineAndRunes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, trunkHeight, canopySpread, hasShrineAndRunes, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        solar_gold: {
            bark: '#8A673B', stone: '#7C828D', moss: '#649844',
            canopyMain: '#E8A825', canopyBright: '#FFD65A', brass: '#D4A24C',
            glow: '#FFCC3D', glass: '#FFE799', motifBg: '#4E545E'
        },
        amber_autumn: {
            bark: '#6E4928', stone: '#74727A', moss: '#7D8A3B',
            canopyMain: '#D97B1E', canopyBright: '#FFB43B', brass: '#C9933B',
            glow: '#FF9E2C', glass: '#FFD28A', motifBg: '#4A3F3B'
        },
        celestial_ivory: {
            bark: '#C9BFA8', stone: '#8B94A2', moss: '#589C76',
            canopyMain: '#E6C973', canopyBright: '#FFF0B8', brass: '#E0BE6B',
            glow: '#7BE8FF', glass: '#B5F3FF', motifBg: '#485266'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.solar_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.92 * S,
        plinthH: 0.28 * S,
        rMound: 1.56 * S,
        moundH: 0.30 * S,
        moundTopY: 0.42 * S,
        trunkH: trunkHeight * S,
        rTrunk: 0.34 * S,
        spread: canopySpread,
        rCrown: 0.96 * canopySpread * S,
        rOrb: 0.16 * S,
        hasShrine: hasShrineAndRunes ? 1 : 0
    });

    const matBark = makeMat('mat_golden_tree_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.88, metalness: 0.03,
        microKind: 'bark', weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_sacred_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.03,
        weathering: roleProfile.weatheringPreset
    });
    const matMoss = makeMat('mat_sacred_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02
    });
    const matCanopyMain = makeMat('mat_golden_canopy_main', 'primary_surface', {
        color: pal.canopyMain, roughness: 0.56, metalness: 0.05,
        emissive: pal.canopyMain, emissiveIntensity: nightMode ? 0.24 : 0.08,
        dayEmissive: pal.canopyMain, dayEmissiveIntensity: 0.08,
        nightEmissive: pal.canopyMain, nightEmissiveIntensity: 0.24
    });
    const matCanopyBright = makeMat('mat_golden_canopy_bright', 'secondary_trim', {
        color: pal.canopyBright, roughness: 0.44, metalness: 0.06,
        emissive: pal.canopyBright, emissiveIntensity: nightMode ? 0.36 : 0.14,
        dayEmissive: pal.canopyBright, dayEmissiveIntensity: 0.14,
        nightEmissive: pal.canopyBright, nightEmissiveIntensity: 0.36
    });
    const matBrass = makeMat('mat_sacred_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCoreGlow = makeMat('mat_golden_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    registerMaterialEffect(matCoreGlow, { pulseHz: 0.45, pulseAmpRange: [0.85, 1.15] });

    const matCrystalGlass = makeMat('mat_crystal_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.62, depthWrite: false
    });
    const fernTex = makeFoliageAlphaTexture('fern_frond', {
        size: 256, seed: 19, baseColor: pal.moss, tipColor: pal.canopyBright
    });
    const matUnderstory = makeMat('mat_golden_understory', 'primary_surface', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35,
        side: THREE.DoubleSide, roughness: 0.78, metalness: 0.02, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.solar_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_golden_tree_bark) matByName.mat_golden_tree_bark.color.set(p.bark);
        if (matByName.mat_sacred_stone) matByName.mat_sacred_stone.color.set(p.stone);
        if (matByName.mat_sacred_moss) matByName.mat_sacred_moss.color.set(p.moss);
        if (matByName.mat_sacred_brass) matByName.mat_sacred_brass.color.set(p.brass);
        if (matByName.mat_crystal_glass) matByName.mat_crystal_glass.color.set(p.glass);
        if (matByName.mat_golden_canopy_main) {
            matByName.mat_golden_canopy_main.color.set(p.canopyMain);
            setDayEmissive(matByName.mat_golden_canopy_main, p.canopyMain, 0.08);
            setNightEmissive(matByName.mat_golden_canopy_main, p.canopyMain, 0.24);
        }
        if (matByName.mat_golden_canopy_bright) {
            matByName.mat_golden_canopy_bright.color.set(p.canopyBright);
            setDayEmissive(matByName.mat_golden_canopy_bright, p.canopyBright, 0.14);
            setNightEmissive(matByName.mat_golden_canopy_bright, p.canopyBright, 0.36);
        }
        if (matByName.mat_golden_core_glow) {
            matByName.mat_golden_core_glow.color.set(g);
            setDayEmissive(matByName.mat_golden_core_glow, g, 0.72);
            setNightEmissive(matByName.mat_golden_core_glow, g, 1.65);
        }
    });

    // 1. Stepped Miniature Diorama Stone Plinth & Mossy Mound
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth * 0.98, L.plinthH * 0.55],
        [L.rPlinth * 0.93, L.plinthH],
        [L.rPlinth * 0.85, L.plinthH + 0.03 * S],
        [0, L.plinthH + 0.03 * S]
    ], lodSeg(24, 16), null, 38);
    const plinthMesh = markNamedPart(makeMesh('sacred_stone_plinth', plinthGeo, matStone));
    animGroup.add(plinthMesh);

    const brassBandGeo = makeLatheProfile([
        [0, L.plinthH * 0.42],
        [L.rPlinth * 1.005, L.plinthH * 0.42],
        [L.rPlinth * 1.015, L.plinthH * 0.50],
        [L.rPlinth * 1.005, L.plinthH * 0.58],
        [0, L.plinthH * 0.58]
    ], lodSeg(24, 16), null, 32);
    const brassBand = makeMesh('plinth_brass_inlay', brassBandGeo, matBrass);
    animGroup.add(brassBand);

    const curbGeo = makeLatheProfile([
        [0, L.plinthH - 0.02 * S],
        [L.rMound * 1.06, L.plinthH - 0.02 * S],
        [L.rMound * 1.04, L.plinthH + 0.08 * S],
        [L.rMound * 0.94, L.plinthH + 0.10 * S],
        [0, L.plinthH + 0.10 * S]
    ], lodSeg(20, 14), null, 36);
    const curbMesh = makeMesh('plinth_inner_curb', curbGeo, matStone);
    animGroup.add(curbMesh);

    const moundGeo = makeSmoothBlob(L.rMound, {
        wSeg: lodSeg(16, 10), hSeg: lodSeg(10, 8), amp: 0.06, freq: 2.2,
        scaleX: 1.0, scaleY: 0.24, scaleZ: 1.0, seed: 11
    });
    const moundMesh = markNamedPart(makeMesh('sacred_moss_mound', moundGeo, matMoss));
    moundMesh.position.set(0, L.plinthH + 0.05 * S, 0);
    animGroup.add(moundMesh);

    // 2. Hero Branching Trunk with 1.65x Flared Roots & Helical Glowing Sap Vein
    const tree = makeBranchingTree('golden_tree_trunk', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rTrunk,
        rootFlare: 1.65,
        branchCount: 6,
        subBranches: 2,
        lean: 0.08,
        seed: 42
    });
    tree.group.position.set(0, L.moundTopY - 0.08 * S, 0);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);

    // Ground-gripping gnarled root buttresses for strong 360-degree silhouette
    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2 + 0.35;
        const rReach = L.rTrunk * (2.25 + (i % 2) * 0.45);
        const rootPts = [
            [Math.cos(ang) * L.rTrunk * 0.55, L.moundTopY + 0.42 * S, Math.sin(ang) * L.rTrunk * 0.55],
            [Math.cos(ang + 0.12) * rReach * 0.62, L.moundTopY + 0.14 * S, Math.sin(ang + 0.12) * rReach * 0.62],
            [Math.cos(ang + 0.05) * rReach, L.plinthH + 0.03 * S, Math.sin(ang + 0.05) * rReach]
        ];
        const rootGeo = makeTaperedTube(rootPts, [0.13 * S, 0.085 * S, 0.038 * S], lodSeg(10, 6), lodSeg(8, 6), { capEnds: true });
        const rootMesh = makeMesh(`tree_root_buttress_${i + 1}`, rootGeo, matBark);
        animGroup.add(rootMesh);
    }

    // Helical glowing golden sap vein hugging the tapered trunk
    const sapY0 = L.moundTopY + 0.04 * S;
    const sapY1 = L.moundTopY + L.trunkH * 0.70;
    const sapRibbonGeo = wrapRibbonOnSurface(
        (y, t) => L.rTrunk * (1.28 - 0.68 * t),
        sapY0,
        sapY1,
        { turns: 1.55, samples: 28, thickness: 0.032 * S, width: 0.072 * S, embed: 0.015 * S, startDeg: 25, profile: 'strap' }
    );
    const sapRibbon = markNamedPart(makeMesh('golden_sap_vein', sapRibbonGeo, matCoreGlow, false));
    animGroup.add(sapRibbon);

    // Sacred Seed Core Pivot nestled at the upper trunk fork
    const coreY = L.moundTopY + L.trunkH * 0.66;
    const coreZ = L.rTrunk * 0.62;
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreY, coreZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.6 }
    });
    const coreRingGeo = makeLatheProfile([
        [0, -0.025 * S], [L.rOrb * 1.48, -0.025 * S],
        [L.rOrb * 1.56, 0], [L.rOrb * 1.48, 0.025 * S], [0, 0.025 * S]
    ], lodSeg(18, 12), null, 30);
    const coreCradle = makeMesh('sacred_core_halo_ring', coreRingGeo, matBrass);
    coreCradle.rotation.x = Math.PI * 0.36;
    const coreOrbGeo = makeFaceted(makeSmoothBlob(L.rOrb, { wSeg: 10, hSeg: 8, amp: 0.04, scaleY: 1.28, seed: 7 }));
    const coreOrb = markNamedPart(makeMesh('sacred_seed_core', coreOrbGeo, matCoreGlow, false));
    corePivot.add(coreCradle, coreOrb);
    makeStrutBetween('core_cradle_stem', [0, coreY - 0.06 * S, 0], [0, coreY - 0.02 * S, coreZ], 0.036 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

    // 3. Layered Golden Cloud-Puff Vinyl Canopies & Hanging Golden Blossoms
    const trunkOffsetY = L.moundTopY - 0.08 * S;
    const canopyCenterY = trunkOffsetY + tree.canopyCenter[1];
    let canopyTopY = canopyCenterY + L.rCrown * 0.9;

    const crownGeo = makeSmoothBlob(L.rCrown * 1.05, {
        wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.13, freq: 2.3,
        scaleX: 1.18, scaleY: 0.74, scaleZ: 1.12, seed: 101
    });
    const crownMesh = markNamedPart(makeMesh('golden_canopy_crown', crownGeo, matCanopyBright));
    crownMesh.position.set(tree.canopyCenter[0], canopyCenterY + 0.42 * S, tree.canopyCenter[2]);
    animGroup.add(crownMesh);
    canopyTopY = Math.max(canopyTopY, crownMesh.position.y + L.rCrown * 0.78);

    const tipCount = Math.min(tree.branchTips.length, 8);
    const fruitGeo = makeLatheProfile([
        [0, -0.14 * S], [0.065 * S, -0.09 * S], [0.095 * S, 0.0],
        [0.055 * S, 0.09 * S], [0, 0.13 * S]
    ], lodSeg(12, 8), null, 34);
    const fruitCapGeo = makeLatheProfile([
        [0, 0.08 * S], [0.072 * S, 0.08 * S], [0.048 * S, 0.14 * S], [0, 0.16 * S]
    ], lodSeg(10, 8), null, 30);

    for (let i = 0; i < tipCount; i++) {
        const tip = tree.branchTips[i];
        const wx = tip.pos[0] * L.spread;
        const wy = trunkOffsetY + tip.pos[1] + (i % 2 === 0 ? 0.14 : -0.04) * S;
        const wz = tip.pos[2] * L.spread;
        const rPuff = (0.62 + (i % 3) * 0.13) * L.spread * S;
        const puffGeo = makeSmoothBlob(rPuff, {
            wSeg: lodSeg(12, 8), hSeg: lodSeg(9, 6), amp: 0.14, freq: 2.4,
            scaleX: 1.16 + (i % 2) * 0.08, scaleY: 0.70 + (i % 3) * 0.05, scaleZ: 1.12, seed: 200 + i * 17
        });
        const puffMat = i % 3 === 0 ? matCanopyBright : matCanopyMain;
        const puffMesh = makeMesh(`golden_canopy_puff_${i + 1}`, puffGeo, puffMat);
        puffMesh.position.set(wx, wy, wz);
        puffMesh.rotation.set((rand() - 0.5) * 0.12, (i / tipCount) * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(puffMesh);
        canopyTopY = Math.max(canopyTopY, wy + rPuff * 0.72);

        // Hang glowing golden sacred fruit teardrops beneath 4 outer canopy puffs
        if (i < 4) {
            const dropY = wy - rPuff * 0.62 - 0.18 * S;
            const stemTop = [wx * 0.88, wy - rPuff * 0.32, wz * 0.88];
            const stemBot = [wx * 0.88, dropY + 0.11 * S, wz * 0.88];
            makeStrutBetween(`golden_fruit_stem_${i + 1}`, stemTop, stemBot, 0.014 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
            const fruitMesh = makeMesh(`golden_blossom_orb_${i + 1}`, fruitGeo, matCoreGlow, false);
            fruitMesh.position.set(wx * 0.88, dropY, wz * 0.88);
            const fruitCap = makeMesh(`golden_blossom_cap_${i + 1}`, fruitCapGeo, matBrass);
            fruitCap.position.set(wx * 0.88, dropY, wz * 0.88);
            animGroup.add(fruitMesh, fruitCap);
        }
    }
    fruitGeo.dispose();
    fruitCapGeo.dispose();

    // 4. Grounding Scatter: Faceted Mossy Stones & Golden-Green Understory Ferns (All 4 Views)
    const rockSpecs = [
        { x: -0.96 * S, z: 0.58 * S, r: 0.24 * S, sy: 0.62 },
        { x: 0.84 * S, z: -0.82 * S, r: 0.28 * S, sy: 0.58 },
        { x: -0.78 * S, z: -0.90 * S, r: 0.22 * S, sy: 0.68 },
        { x: 1.05 * S, z: 0.12 * S, r: 0.20 * S, sy: 0.60 }
    ];
    for (let i = 0; i < rockSpecs.length; i++) {
        const rs = rockSpecs[i];
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rs.r, {
            wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.2, scaleY: rs.sy, scaleZ: 1.05, seed: 310 + i * 13
        })));
        const rock = makeMesh(`plinth_moss_rock_${i + 1}`, rockGeo, matStone);
        rock.position.set(rs.x, L.plinthH + rs.r * rs.sy * 0.55, rs.z);
        rock.rotation.y = i * 1.15;
        animGroup.add(rock);
    }

    const fernCoords = [
        [0.64 * S, 0.92 * S], [-0.58 * S, 1.04 * S],
        [0.95 * S, -0.45 * S], [-0.98 * S, -0.42 * S]
    ];
    for (let i = 0; i < fernCoords.length; i++) {
        const [fx, fz] = fernCoords[i];
        const clump = makeGroundFoliageClump(`golden_fern_clump_${i + 1}`, matUnderstory, {
            blades: 6, width: 0.36 * S, height: 0.32 * S, tiltDeg: 34, shadow: false
        });
        clump.position.set(fx, L.plinthH + 0.04 * S, fz);
        clump.rotation.y = i * 1.4;
        animGroup.add(clump);
    }

    // 5. Optional Sacred Shrine, Rune Waystone Tablet, Offering Basin & Back-Left Crystals
    if (hasShrineAndRunes) {
        // Front entry stone step clamped cleanly at +Z plinth rim
        const stepMesh = makeMesh('sacred_front_step', bakeConvexEdgeHighlight(makeRoundedBox(1.04 * S, 0.16 * S, 0.42 * S, 0.03 * S, 2, 2.5)), matStone);
        stepMesh.position.set(0, 0.08 * S, L.rPlinth * 0.94);
        animGroup.add(stepMesh);

        // Hero Asymmetric Focal #1: Carved Elven Rune Waystone (Front-Right, inside plinth)
        const steleX = 0.88 * S, steleZ = 0.72 * S;
        const steleBase = makeMesh('rune_waystone_base', makeRoundedBox(0.54 * S, 0.14 * S, 0.38 * S, 0.03 * S, 2, 2.5), matStone);
        steleBase.position.set(steleX, L.plinthH + 0.07 * S, steleZ);
        steleBase.rotation.y = 0.38;
        const steleBody = markNamedPart(makeMesh('rune_waystone_stele', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.86 * S, 0.22 * S, 0.035 * S, 2, 2.4, 0.86)), matStone));
        steleBody.position.set(steleX, L.plinthH + 0.54 * S, steleZ);
        steleBody.rotation.y = 0.38;
        const steleCap = makeMesh('rune_waystone_finial', makeLatheProfile([
            [0, 0], [0.12 * S, 0], [0.09 * S, 0.08 * S], [0.035 * S, 0.16 * S], [0, 0.19 * S]
        ], lodSeg(12, 8), null, 32), matBrass);
        steleCap.position.set(steleX, L.plinthH + 0.96 * S, steleZ);
        animGroup.add(steleBase, steleBody, steleCap);

        const runeDecalMat = makeCanvasDecal('mat_elven_rune_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
                bgColor: pal.motifBg, primaryColor: pal.canopyBright, accentColor: glowHex
            });
        }, {
            width: 512, height: 512, roughness: 0.34, metalness: 0.20,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
        });
        mountSurfaceDecal('waystone_elven_motif', steleBody, runeDecalMat, [0.28 * S, 0.54 * S], {
            face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
        });

        // Hero Asymmetric Focal #2: Sacred Golden Dew Offering Basin (Front-Left, inside plinth)
        const basinX = -0.82 * S, basinZ = 0.78 * S;
        const basinStand = markNamedPart(makeMesh('sacred_offering_basin', makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.21 * S, 0.09 * S], [0.11 * S, 0.18 * S],
            [0.10 * S, 0.44 * S], [0.28 * S, 0.56 * S], [0.30 * S, 0.64 * S],
            [0.24 * S, 0.65 * S], [0.20 * S, 0.58 * S], [0, 0.58 * S]
        ], lodSeg(18, 12), null, 34), matStone));
        basinStand.position.set(basinX, L.plinthH + 0.02 * S, basinZ);
        const basinRim = makeMesh('offering_basin_brass_rim', makeLatheProfile([
            [0, 0.61 * S], [0.312 * S, 0.61 * S], [0.318 * S, 0.645 * S],
            [0.26 * S, 0.655 * S], [0, 0.655 * S]
        ], lodSeg(18, 12), null, 30), matBrass);
        basinRim.position.set(basinX, L.plinthH + 0.02 * S, basinZ);
        const basinDew = makeMesh('offering_golden_dew', makeLatheProfile([
            [0, 0.59 * S], [0.22 * S, 0.59 * S], [0.20 * S, 0.635 * S], [0, 0.65 * S]
        ], lodSeg(14, 10), null, 28), matCoreGlow, false);
        basinDew.position.set(basinX, L.plinthH + 0.02 * S, basinZ);
        animGroup.add(basinStand, basinRim, basinDew);

        // Hero Back-3/4 Focal #3: Faceted Luminous Root Crystal Cluster (Back-Left, inside plinth)
        const crystalSpecs = [
            { x: -0.46 * S, z: -0.96 * S, h: 0.48 * S, r: 0.10 * S, rx: -0.18, rz: 0.16, mat: matCoreGlow },
            { x: -0.62 * S, z: -0.84 * S, h: 0.34 * S, r: 0.08 * S, rx: -0.24, rz: 0.28, mat: matCrystalGlass },
            { x: -0.32 * S, z: -1.04 * S, h: 0.28 * S, r: 0.07 * S, rx: -0.12, rz: -0.18, mat: matCrystalGlass }
        ];
        for (let i = 0; i < crystalSpecs.length; i++) {
            const cs = crystalSpecs[i];
            const cGeo = makeFaceted(makeLatheProfile([
                [0, 0], [cs.r, 0], [cs.r * 0.92, cs.h * 0.68], [0, cs.h]
            ], 6, null, 20));
            const cMesh = makeMesh(`sacred_root_crystal_${i + 1}`, cGeo, cs.mat, false);
            cMesh.position.set(cs.x, L.plinthH + 0.04 * S, cs.z);
            cMesh.rotation.set(cs.rx, i * 0.9, cs.rz);
            animGroup.add(cMesh);
        }
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.82], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, canopyTopY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('vfx_emitter', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addCollider({
        name: 'col_tree_plinth', type: 'box', parentNode: animGroup,
        center: [0, L.plinthH * 0.5, 0], halfExtents: [L.rPlinth, L.plinthH * 0.5, L.rPlinth], layer: 'terrain'
    });
    addCollider({
        name: 'col_tree_trunk', type: 'capsule', parentNode: animGroup,
        center: [0, L.moundTopY + L.trunkH * 0.5, 0], radius: L.rTrunk * 1.15, height: L.trunkH, axis: 'y', layer: 'foliage'
    });
    addCollider({
        name: 'col_tree_canopy', type: 'sphere', parentNode: animGroup,
        center: [tree.canopyCenter[0], canopyCenterY, tree.canopyCenter[2]], radius: L.rCrown * 1.28, layer: 'foliage'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}