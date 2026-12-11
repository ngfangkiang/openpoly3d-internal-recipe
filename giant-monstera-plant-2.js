// Asset: giant_monstera_plant | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi giant Monstera deliciosa on mossy stone diorama plinth with fenestrated leaves, aerial roots, optional coir totem & blooms.

export const meta = {
    id: 'giant_monstera_plant',
    name: 'Giant Monstera Plant',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_hero', 'night_glow', 'equippable_sockets'],
    sceneTags: ['plant', 'monstera', 'tropical', 'foliage', 'botanical', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_jungle', options: ['emerald_jungle', 'albo_variegata', 'autumn_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.22, step: 0.11 },
        canopyTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasMossTotemAndBlooms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Lush Tropical Monstera', values: { colorway: 'emerald_jungle', accentColor: '', foliageSpread: 1.0, canopyTiers: 3, hasMossTotemAndBlooms: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Potting Sprout', values: { colorway: 'emerald_jungle', accentColor: '', foliageSpread: 0.78, canopyTiers: 2, hasMossTotemAndBlooms: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Ancient Jungle Giant', values: { colorway: 'albo_variegata', accentColor: '', foliageSpread: 1.22, canopyTiers: 4, hasMossTotemAndBlooms: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Firefly Grove Night', values: { colorway: 'emerald_jungle', accentColor: '#FFB833', foliageSpread: 1.05, canopyTiers: 3, hasMossTotemAndBlooms: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wild Golden Clump', values: { colorway: 'autumn_gold', accentColor: '', foliageSpread: 1.15, canopyTiers: 4, hasMossTotemAndBlooms: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['tropical_palm_cluster', 'glowing_forest_mushroom', 'stone_garden_lantern', 'ceramic_bonsai_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_jungle', 'albo_variegata', 'autumn_gold'], 'emerald_jungle');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const foliageSpread = clamp(options.foliageSpread, 0.78, 1.22, 1.0);
    const canopyTiers = clampInt(options.canopyTiers, 2, 4, 3);
    const hasMossTotemAndBlooms = options.hasMossTotemAndBlooms !== undefined ? Boolean(options.hasMossTotemAndBlooms) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, foliageSpread, canopyTiers, hasMossTotemAndBlooms, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_jungle: {
            leafMain: '#2E7D44', leafYoung: '#58B356', stem: '#3B6E3A',
            stone: '#7A828E', soil: '#4B3626', bark: '#7C5A3B',
            twine: '#C29B65', spathe: '#F6F0DC', brass: '#D4A24C', glow: '#FF9E2C'
        },
        albo_variegata: {
            leafMain: '#286B43', leafYoung: '#EFECE2', stem: '#3B6F4C',
            stone: '#6B7482', soil: '#45352A', bark: '#6E533B',
            twine: '#C8B08A', spathe: '#FAF8F0', brass: '#C9A86A', glow: '#00E5FF'
        },
        autumn_gold: {
            leafMain: '#4F7E36', leafYoung: '#C9A13B', stem: '#556B2F',
            stone: '#625E66', soil: '#3E2E24', bark: '#6B482B',
            twine: '#B88A52', spathe: '#F5E4C3', brass: '#D99B3D', glow: '#FFAE38'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_jungle;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        foliageSpread,
        canopyTiers,
        rPlinth: 0.72 * S,
        plinthH: 0.24 * S,
        rSoil: 0.62 * S,
        soilTopY: 0.31 * S,
        stemH: (0.72 + canopyTiers * 0.24) * S,
        rStemBase: 0.088 * S,
        rStemTop: 0.048 * S,
        poleH: (1.02 + canopyTiers * 0.26) * S,
        rPole: 0.068 * S,
        poleX: -0.05 * S,
        poleZ: -0.15 * S
    });

    const matLeafMain = makeMat('mat_monstera_leaf_main', 'primary_surface', {
        color: pal.leafMain, roughness: 0.36, metalness: 0.04,
        clearcoat: 0.26, clearcoatRoughness: 0.34,
        aoMode: 'warm', aoBottom: 0.72, aoTop: 1.05
    });
    const matLeafYoung = makeMat('mat_monstera_leaf_young', 'secondary_trim', {
        color: pal.leafYoung, roughness: 0.32, metalness: 0.04,
        clearcoat: 0.30, clearcoatRoughness: 0.30,
        aoMode: 'warm', aoBottom: 0.76, aoTop: 1.06
    });
    const matStem = makeMat('mat_monstera_stem', 'primary_surface', {
        color: pal.stem, roughness: 0.56, metalness: 0.02, microKind: 'bark'
    });
    const matStone = makeMat('mat_monstera_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.03,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matSoil = makeMat('mat_monstera_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.02, microKind: 'stone'
    });
    const matBark = makeMat('mat_monstera_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.82, metalness: 0.02, microKind: 'bark'
    });
    const matTwine = makeMat('mat_monstera_twine', 'cloth_accent', {
        color: pal.twine, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
    });
    const matSpathe = makeMat('mat_monstera_spathe', 'cloth_accent', {
        color: pal.spathe, roughness: 0.52, metalness: 0.02
    });
    const matBrass = makeMat('mat_monstera_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_monstera_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const plaqueMat = makeCanvasDecal('mat_monstera_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F3EAD8';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#6E4726';
        ctx2d.lineWidth = 22;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.strokeStyle = '#C99B3F';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(44, 44, w - 88, h - 88);

        ctx2d.fillStyle = '#2E7D44';
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.5, h * 0.40, w * 0.19, h * 0.18, 0, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#F3EAD8';
        ctx2d.lineWidth = 10;
        for (const sgn of [-1, 1]) {
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + sgn * w * 0.07, h * 0.34);
            ctx2d.lineTo(w * 0.5 + sgn * w * 0.22, h * 0.30);
            ctx2d.moveTo(w * 0.5 + sgn * w * 0.08, h * 0.44);
            ctx2d.lineTo(w * 0.5 + sgn * w * 0.22, h * 0.45);
            ctx2d.stroke();
        }

        ctx2d.fillStyle = '#3B2B1E';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MONSTERA', w * 0.5, h * 0.74, w * 0.76);
        ctx2d.fillStyle = '#6E5138';
        ctx2d.font = '600 34px sans-serif';
        ctx2d.fillText('DELICIOSA', w * 0.5, h * 0.85, w * 0.76);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_jungle;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_monstera_leaf_main) matByName.mat_monstera_leaf_main.color.set(p.leafMain);
        if (matByName.mat_monstera_leaf_young) matByName.mat_monstera_leaf_young.color.set(p.leafYoung);
        if (matByName.mat_monstera_stem) matByName.mat_monstera_stem.color.set(p.stem);
        if (matByName.mat_monstera_stone) matByName.mat_monstera_stone.color.set(p.stone);
        if (matByName.mat_monstera_soil) matByName.mat_monstera_soil.color.set(p.soil);
        if (matByName.mat_monstera_bark) matByName.mat_monstera_bark.color.set(p.bark);
        if (matByName.mat_monstera_spathe) matByName.mat_monstera_spathe.color.set(p.spathe);
        if (matByName.mat_monstera_glow) {
            matByName.mat_monstera_glow.color.set(g);
            setDayEmissive(matByName.mat_monstera_glow, g, 0.18);
            setNightEmissive(matByName.mat_monstera_glow, g, 1.40);
        }
    });

    // 1. Stepped Diorama Stone Planter Plinth & Domed Humus Soil Mound
    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.92, 0],
        [L.rPlinth * 0.98, 0.04 * S],
        [L.rPlinth * 0.94, L.plinthH * 0.56],
        [L.rPlinth, L.plinthH * 0.72],
        [L.rPlinth * 0.99, L.plinthH * 0.94],
        [L.rPlinth * 0.92, L.plinthH],
        [L.rSoil * 0.96, L.plinthH],
        [L.rSoil * 0.92, L.plinthH * 0.78],
        [0, L.plinthH * 0.78]
    ];
    const plinthMesh = markNamedPart(makeMesh('monstera_plinth', bakeConvexEdgeHighlight(makeLatheProfile(plinthProfile, 24)), matStone));
    animGroup.add(plinthMesh);

    const soilProfile = [
        [0, L.plinthH * 0.68],
        [L.rSoil * 0.98, L.plinthH * 0.68],
        [L.rSoil * 0.95, L.plinthH + 0.015 * S],
        [L.rSoil * 0.68, L.soilTopY - 0.012 * S],
        [L.rSoil * 0.30, L.soilTopY + 0.01 * S],
        [0, L.soilTopY + 0.018 * S]
    ];
    const soilMesh = markNamedPart(makeMesh('monstera_soil_mound', makeLatheProfile(soilProfile, 20), matSoil));
    animGroup.add(soilMesh);

    // 2. Asymmetric Mossy River Boulders & Soil Pebbles (Clamped inside Plinth)
    const boulderDefs = [
        { name: 'plinth_boulder_1', x: -0.34 * S, z: 0.24 * S, r: 0.14 * S, sx: 1.25, sy: 0.68, sz: 1.05, ry: 0.4 },
        { name: 'plinth_boulder_2', x: 0.36 * S, z: -0.22 * S, r: 0.12 * S, sx: 1.15, sy: 0.64, sz: 1.20, ry: -0.7 },
        { name: 'plinth_boulder_3', x: -0.24 * S, z: -0.36 * S, r: 0.10 * S, sx: 1.10, sy: 0.58, sz: 0.95, ry: 1.1 },
        { name: 'plinth_moss_tuft_1', x: 0.24 * S, z: 0.34 * S, r: 0.095 * S, sx: 1.35, sy: 0.52, sz: 1.15, ry: 0.2, moss: true },
        { name: 'plinth_moss_tuft_2', x: -0.38 * S, z: -0.06 * S, r: 0.085 * S, sx: 1.25, sy: 0.48, sz: 1.10, ry: -0.5, moss: true }
    ];
    for (const bd of boulderDefs) {
        const geo = makeSmoothBlob(bd.r, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: bd.sx, scaleY: bd.sy, scaleZ: bd.sz, seed: Math.floor(rand() * 900) });
        const m = makeMesh(bd.name, geo, bd.moss ? matLeafMain : matStone);
        m.position.set(bd.x, L.soilTopY - 0.03 * S + bd.r * bd.sy * 0.42, bd.z);
        m.rotation.set((rand() - 0.5) * 0.08, bd.ry, (rand() - 0.5) * 0.08);
        animGroup.add(m);
    }

    // 3. Asymmetric Botanical Specimen Marker Plaque (Front-Right of Plinth)
    const markerX = 0.35 * S, markerZ = 0.28 * S;
    const markerStake = makeMesh('specimen_marker_stake', makeRoundedBox(0.042 * S, 0.30 * S, 0.042 * S, 0.008 * S, 1, 2.5), matBrass);
    markerStake.position.set(markerX, L.soilTopY + 0.11 * S, markerZ);
    animGroup.add(markerStake);

    const markerBoard = markNamedPart(makeMesh('specimen_marker_board', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.28 * S, 0.036 * S, 0.012 * S, 2, 2.5)), matBark));
    markerBoard.position.set(markerX, L.soilTopY + 0.28 * S, markerZ + 0.01 * S);
    markerBoard.rotation.set(-0.22, -0.32, 0);
    animGroup.add(markerBoard);
    mountSurfaceDecal('monstera_specimen_decal', markerBoard, plaqueMat, [0.23 * S, 0.23 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 4. Climbing Monstera Stem with Swollen Nodes & 1.6x Flared Root Crown
    const stemPts = [];
    const stemRadii = [];
    const stemSteps = 8;
    for (let i = 0; i <= stemSteps; i++) {
        const t = i / stemSteps;
        const y = (L.soilTopY - 0.06 * S) + t * (L.stemH + 0.06 * S);
        const sx = Math.sin(t * Math.PI * 1.35) * 0.055 * S;
        const sz = Math.cos(t * Math.PI * 0.9) * 0.035 * S - 0.02 * S;
        stemPts.push([sx, y, sz]);
        const flare = t < 0.16 ? 1 + (1 - t / 0.16) * 0.58 : 1.0;
        const r = (L.rStemBase * (1 - t) + L.rStemTop * t) * flare;
        stemRadii.push(r);
    }
    const stemMesh = markNamedPart(makeMesh('monstera_main_stem', makeTaperedTube(stemPts, stemRadii, 18, 10, { capEnds: true }), matStem));
    animGroup.add(stemMesh);

    const evalStemAt = (t) => {
        const u = Math.max(0, Math.min(1, t));
        const y = (L.soilTopY - 0.06 * S) + u * (L.stemH + 0.06 * S);
        const sx = Math.sin(u * Math.PI * 1.35) * 0.055 * S;
        const sz = Math.cos(u * Math.PI * 0.9) * 0.035 * S - 0.02 * S;
        return [sx, y, sz];
    };

    const nodeRingGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 7, amp: 0.08, scaleX: 1.15, scaleY: 0.55, scaleZ: 1.15 });
    for (let n = 1; n <= canopyTiers + 1; n++) {
        const nt = n / (canopyTiers + 1.6);
        const [nx, ny, nz] = evalStemAt(nt);
        const nodeMesh = makeMesh(`stem_node_collar_${n}`, nodeRingGeo, matStem);
        nodeMesh.position.set(nx, ny, nz);
        nodeMesh.scale.setScalar(1.0 - nt * 0.28);
        animGroup.add(nodeMesh);
    }
    nodeRingGeo.dispose();

    // Sweeping Aerial Roots anchoring into Soil Mound
    const aerialCount = 5;
    for (let a = 0; a < aerialCount; a++) {
        const ang = (a / aerialCount) * Math.PI * 2 + 0.45;
        const startT = 0.28 + (a % 3) * 0.18;
        const [ax0, ay0, az0] = evalStemAt(startT);
        const rOut = (0.24 + (a % 2) * 0.12) * S;
        const endX = Math.cos(ang) * rOut;
        const endZ = Math.sin(ang) * rOut;
        const midX = ax0 * 0.35 + endX * 0.78;
        const midZ = az0 * 0.35 + endZ * 0.78;
        const midY = (ay0 + L.soilTopY) * 0.54;
        const rootGeo = makeTaperedTube(
            [[ax0, ay0, az0], [midX, midY, midZ], [endX, L.soilTopY - 0.045 * S, endZ]],
            [0.022 * S, 0.018 * S, 0.015 * S], 12, 7, { capEnds: true }
        );
        animGroup.add(makeMesh(`aerial_root_${a + 1}`, rootGeo, matBark));
    }

    // 5. Fenestrated Monstera Leaf Geometry Builder (Beveled Extrude + Inner Holes)
    const buildMonsteraLeafGeo = (leafW, leafL, leafThick, withHoles) => {
        const halfW = leafW * 0.5;
        const rightSide = [
            [0.00, 0.04],
            [0.24, -0.06],
            [0.64, 0.00],
            [0.92, 0.14],
            [0.96, 0.24],
            [0.44, 0.28],
            [0.96, 0.36],
            [1.00, 0.50],
            [0.42, 0.54],
            [0.88, 0.63],
            [0.76, 0.77],
            [0.44, 0.90],
            [0.00, 1.00]
        ];
        const pts = rightSide.map(([px, py]) => [px * halfW, py * leafL]);
        for (let i = rightSide.length - 2; i >= 1; i--) {
            pts.push([-rightSide[i][0] * halfW, rightSide[i][1] * leafL]);
        }

        const holes = [];
        if (withHoles) {
            const makeOvalHole = (cx, cy, rx, ry) => {
                const hPts = [];
                for (let k = 0; k < 8; k++) {
                    const th = (k / 8) * Math.PI * 2;
                    hPts.push([(cx + Math.cos(th) * rx) * halfW, (cy + Math.sin(th) * ry) * leafL]);
                }
                return hPts;
            };
            holes.push(makeOvalHole(0.48, 0.13, 0.13, 0.036));
            holes.push(makeOvalHole(-0.48, 0.13, 0.13, 0.036));
            holes.push(makeOvalHole(0.52, 0.43, 0.13, 0.034));
            holes.push(makeOvalHole(-0.52, 0.43, 0.13, 0.034));
        }

        return makeBeveledExtrude(pts, leafThick, leafThick * 0.38, {
            axis: 'z',
            cornerRadius: Math.min(leafW, leafL) * 0.035,
            cornerSegments: 2,
            bevelSegments: 2,
            smoothBevel: true,
            holes
        });
    };

    const matureLeafGeo = buildMonsteraLeafGeo(0.56 * S, 0.68 * S, 0.022 * S, true);
    const midLeafGeo = buildMonsteraLeafGeo(0.46 * S, 0.56 * S, 0.020 * S, false);
    const youngLeafGeo = buildMonsteraLeafGeo(0.32 * S, 0.40 * S, 0.018 * S, false);

    // 6. Phyllotaxis Spiral Canopy (canopyTiers * 3 Leaves + Arching Petioles + Midribs)
    const goldenAngle = 2.3999632;
    let leafIdx = 0;
    for (let tier = 0; tier < canopyTiers; tier++) {
        const tierFrac = tier / Math.max(1, canopyTiers - 1);
        const leavesInTier = 3;
        for (let j = 0; j < leavesInTier; j++) {
            leafIdx++;
            const stemT = 0.24 + (tier * 0.22) + j * 0.055;
            const [sx, sy, sz] = evalStemAt(Math.min(0.96, stemT));
            const yaw = leafIdx * goldenAngle + (rand() - 0.5) * 0.18;

            const reach = (0.46 + (1 - tierFrac) * 0.26 + (j % 2) * 0.07) * foliageSpread * S;
            const liftY = (0.28 + tierFrac * 0.22 + (j === 1 ? 0.08 : 0)) * S;
            const tipX = sx + Math.sin(yaw) * reach;
            const tipY = sy + liftY;
            const tipZ = sz + Math.cos(yaw) * reach;

            const midX = sx + Math.sin(yaw) * reach * 0.56;
            const midY = sy + liftY * 0.72 + 0.06 * S;
            const midZ = sz + Math.cos(yaw) * reach * 0.56;

            const rPetiole = (0.026 - tierFrac * 0.005) * S;
            const petioleGeo = makeTaperedTube(
                [[sx, sy, sz], [midX, midY, midZ], [tipX, tipY, tipZ]],
                [rPetiole * 1.15, rPetiole * 0.92, rPetiole * 0.75],
                10, 7, { capEnds: true }
            );
            animGroup.add(makeMesh(`monstera_petiole_${leafIdx}`, petioleGeo, matStem));

            const isYoung = tier === canopyTiers - 1 && j === leavesInTier - 1;
            const isVariegatedAccent = colorway === 'albo_variegata' && (leafIdx % 3 === 0);
            const leafGeo = isYoung ? youngLeafGeo : (tier === 0 || (tier === 1 && j < 2) ? matureLeafGeo : midLeafGeo);
            const leafMat = (isYoung || isVariegatedAccent) ? matLeafYoung : matLeafMain;
            const bladeLen = isYoung ? 0.40 * S : (leafGeo === matureLeafGeo ? 0.68 * S : 0.56 * S);

            const leafHolder = new THREE.Group();
            leafHolder.name = `monstera_leaf_holder_${leafIdx}`;
            leafHolder.position.set(tipX, tipY, tipZ);
            leafHolder.rotation.set(0, yaw, 0);

            const droopRad = (0.34 + (1 - tierFrac) * 0.30 + (rand() - 0.5) * 0.12);
            const blade = makeMesh(`monstera_leaf_${leafIdx}`, leafGeo, leafMat);
            blade.position.set(0, 0, -0.02 * S);
            blade.rotation.set(Math.PI * 0.5 + droopRad, 0, (rand() - 0.5) * 0.14);
            if (leafIdx === 1) markNamedPart(blade);
            leafHolder.add(blade);

            const midribGeo = makeTaperedTube(
                [[0, -0.02 * S, 0.006 * S], [0, bladeLen * 0.45, 0.008 * S], [0, bladeLen * 0.80, 0.004 * S]],
                [rPetiole * 0.72, rPetiole * 0.46, rPetiole * 0.16],
                6, 6, { capEnds: true }
            );
            const midrib = makeMesh(`monstera_midrib_${leafIdx}`, midribGeo, matStem);
            blade.add(midrib);
            animGroup.add(leafHolder);
        }
    }
    matureLeafGeo.dispose();
    midLeafGeo.dispose();
    youngLeafGeo.dispose();

    // Unfurling Spiral Baby Shoot at Crown Apex
    const [topX, topY, topZ] = evalStemAt(0.96);
    const shootGeo = makeTaperedTube(
        [[topX, topY - 0.02 * S, topZ], [topX + 0.03 * S, topY + 0.18 * S, topZ + 0.04 * S], [topX + 0.07 * S, topY + 0.34 * S, topZ + 0.06 * S]],
        [0.026 * S, 0.032 * S, 0.006 * S], 10, 8, { capEnds: true }
    );
    animGroup.add(markNamedPart(makeMesh('monstera_unfurling_shoot', shootGeo, matLeafYoung)));

    // 7. Structure Toggle: Coir Moss Support Totem, Helical Twine, Spathe Blooms & Firefly Dewdrop Lanterns
    if (hasMossTotemAndBlooms) {
        const poleProfile = [
            [0, L.soilTopY - 0.06 * S],
            [L.rPole * 1.12, L.soilTopY - 0.06 * S],
            [L.rPole, L.soilTopY + 0.08 * S],
            [L.rPole * 0.96, L.soilTopY + L.poleH - 0.06 * S],
            [L.rPole * 0.84, L.soilTopY + L.poleH],
            [0, L.soilTopY + L.poleH + 0.025 * S]
        ];
        const poleMesh = markNamedPart(makeMesh('monstera_moss_totem', makeLatheProfile(poleProfile, 14), matBark));
        poleMesh.position.set(L.poleX, 0, L.poleZ);
        animGroup.add(poleMesh);

        const twineGeo = wrapRibbonOnSurface(L.rPole, L.soilTopY + 0.08 * S, L.soilTopY + L.poleH - 0.10 * S, {
            turns: 5.5, samples: 64, thickness: 0.016 * S, width: 0.020 * S, embed: 0.004 * S, profile: 'round'
        });
        const twineMesh = makeMesh('moss_totem_twine', twineGeo, matTwine);
        twineMesh.position.set(L.poleX, 0, L.poleZ);
        animGroup.add(twineMesh);

        const capGeo = makeLatheProfile([
            [0, 0], [L.rPole * 1.04, 0], [L.rPole * 1.08, 0.03 * S], [L.rPole * 0.65, 0.075 * S], [0, 0.095 * S]
        ], 14);
        const capMesh = makeMesh('moss_totem_finial', bakeConvexEdgeHighlight(capGeo), matBrass);
        capMesh.position.set(L.poleX, L.soilTopY + L.poleH - 0.015 * S, L.poleZ);
        animGroup.add(capMesh);

        // Twin Iconic Monstera Spathe & Glowing Spadix Blooms
        const bloomConfigs = [
            { id: 1, stemT: 0.56, yaw: 0.55, reach: 0.30 * S, lift: 0.24 * S },
            { id: 2, stemT: 0.76, yaw: -1.15, reach: 0.26 * S, lift: 0.22 * S }
        ];
        const spatheGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0.02 * S], [0.068 * S, 0.09 * S], [0.074 * S, 0.18 * S], [0.038 * S, 0.26 * S], [0, 0.30 * S]
        ], 12, [1.0, 1.0, 0.72]);
        const spadixGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0.02 * S], [0.030 * S, 0.11 * S], [0.024 * S, 0.20 * S], [0, 0.23 * S]
        ], 10);

        for (const bl of bloomConfigs) {
            const [bx0, by0, bz0] = evalStemAt(bl.stemT);
            const bx1 = bx0 + Math.sin(bl.yaw) * bl.reach;
            const by1 = by0 + bl.lift;
            const bz1 = bz0 + Math.cos(bl.yaw) * bl.reach;
            const stalkGeo = makeTaperedTube(
                [[bx0, by0, bz0], [(bx0 + bx1) * 0.5, by0 + bl.lift * 0.65, (bz0 + bz1) * 0.5], [bx1, by1, bz1]],
                [0.018 * S, 0.015 * S, 0.013 * S], 8, 6, { capEnds: true }
            );
            animGroup.add(makeMesh(`monstera_bloom_stalk_${bl.id}`, stalkGeo, matStem));

            const bloomGrp = new THREE.Group();
            bloomGrp.position.set(bx1, by1, bz1);
            bloomGrp.rotation.set(0.32, bl.yaw, 0);
            const spathe = makeMesh(`monstera_spathe_${bl.id}`, spatheGeo, matSpathe);
            spathe.position.set(0, -0.02 * S, -0.018 * S);
            const spadix = makeMesh(`monstera_spadix_${bl.id}`, spadixGeo, matGlow);
            spadix.position.set(0, 0.01 * S, 0.026 * S);
            bloomGrp.add(spathe, spadix);
            animGroup.add(bloomGrp);
        }
        spatheGeo.dispose();
        spadixGeo.dispose();

        // Compact Base Firefly Dewdrop Lantern (Localized Night Accent <= 10%)
        const lantX = -0.32 * S, lantZ = 0.28 * S;
        const hookTopY = L.soilTopY + 0.42 * S;
        makeStrutBetween('lantern_shepherd_post', [lantX, L.soilTopY - 0.04 * S, lantZ], [lantX, hookTopY, lantZ], 0.014 * S, matBrass, { parent: animGroup, embed: 0.01 * S });
        makeStrutBetween('lantern_shepherd_arm', [lantX, hookTopY, lantZ], [lantX + 0.11 * S, hookTopY - 0.03 * S, lantZ + 0.05 * S], 0.012 * S, matBrass, { parent: animGroup, embed: 0.01 * S });
        const orbX = lantX + 0.11 * S, orbY = hookTopY - 0.10 * S, orbZ = lantZ + 0.05 * S;
        makeStrutBetween('lantern_hang_link', [orbX, hookTopY - 0.03 * S, orbZ], [orbX, orbY + 0.045 * S, orbZ], 0.008 * S, matBrass, { parent: animGroup, embed: 0.008 * S });
        const orbCap = makeMesh('dewdrop_lantern_cap', makeLatheProfile([[0, 0], [0.042 * S, 0], [0.030 * S, 0.025 * S], [0, 0.036 * S]], 10), matBrass);
        orbCap.position.set(orbX, orbY + 0.035 * S, orbZ);
        const orbGlow = makeMesh('dewdrop_lantern_orb', makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleY: 1.15 }), matGlow, false);
        orbGlow.position.set(orbX, orbY, orbZ);
        animGroup.add(orbCap, orbGlow);
    }

    // 8. Hardware Interface Sockets & Colliders
    addSocket('front_entry', animGroup, [0, 0, L.rPlinth + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [L.poleX, L.soilTopY + (hasMossTotemAndBlooms ? L.poleH + 0.10 * S : L.stemH + 0.34 * S), L.poleZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('plinth_accent', animGroup, [-0.12 * S, L.soilTopY + 0.02 * S, 0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(plinthMesh, { name: 'col_monstera_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_monstera_canopy',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.soilTopY + L.stemH * 0.65, 0],
        radius: 0.68 * foliageSpread * S,
        height: (L.stemH + 0.55 * S),
        axis: 'y',
        layer: 'foliage'
    });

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