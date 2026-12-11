// Asset: healing_berry_plant | Pack: nature | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (#15) | Rig: static_diorama | Vinyl Chibi Hero Botanical
export const meta = {
    id: 'healing_berry_plant',
    name: 'Healing Berry Plant',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['forageable_plant', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['plant', 'berry', 'healing', 'herb', 'nature', 'forage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ruby_vitality', options: ['ruby_vitality', 'sun_amber', 'moon_azure'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plantHeight: { type: 'number', group: 'proportion', default: 0.88, min: 0.68, max: 1.08, step: 0.1 },
        berryClusters: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasDewBlossoms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ruby Vitality Bush', values: { colorway: 'ruby_vitality', accentColor: '', plantHeight: 0.88, berryClusters: 3, hasDewBlossoms: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Sprout', values: { colorway: 'ruby_vitality', accentColor: '', plantHeight: 0.68, berryClusters: 2, hasDewBlossoms: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Golden Harvest Elder', values: { colorway: 'sun_amber', accentColor: '', plantHeight: 1.08, berryClusters: 4, hasDewBlossoms: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Elixir', values: { colorway: 'moon_azure', accentColor: '#00E5FF', plantHeight: 0.98, berryClusters: 3, hasDewBlossoms: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wild Amber Thicket', values: { colorway: 'sun_amber', accentColor: '#FF9E2C', plantHeight: 0.78, berryClusters: 4, hasDewBlossoms: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['glowing_healing_potion', 'forager_wicker_basket', 'mossy_forest_stump', 'alchemist_herb_planter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeSmoothBlob, makeTaperedTube, makeStrutBetween, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ruby_vitality', 'sun_amber', 'moon_azure'], 'ruby_vitality');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plantHeight = clamp(options.plantHeight, 0.68, 1.08, 0.88);
    const berryClusters = clampInt(options.berryClusters, 2, 4, 3);
    const hasDewBlossoms = options.hasDewBlossoms !== undefined ? Boolean(options.hasDewBlossoms) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, plantHeight, berryClusters, hasDewBlossoms, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ruby_vitality: { leaf: '#358856', leafTip: '#66BD5E', moss: '#4C9A46', bark: '#6E4726', berry: '#E83A59', blossom: '#FFF6E5', glow: '#FF4769' },
        sun_amber: { leaf: '#3D8A4B', leafTip: '#84C652', moss: '#5B9D42', bark: '#754C29', berry: '#F59B23', blossom: '#FFF3D1', glow: '#FFAE33' },
        moon_azure: { leaf: '#2A7868', leafTip: '#4EC2A5', moss: '#3B8A72', bark: '#523C34', berry: '#26C6F5', blossom: '#EBF8FF', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ruby_vitality;
    const berryHex = resolveHex(accentColor, pal.berry);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plantH: plantHeight * S,
        rMound: 0.36 * S,
        moundH: 0.15 * S,
        rStemBase: 0.068 * S,
        rStemTop: 0.026 * S,
        stemH: plantHeight * 0.66 * S,
        rBerry: 0.056 * S,
        rDew: 0.020 * S,
        berryClusters,
        hasDewBlossoms
    });

    const matSoil = makeMat('mat_plant_soil', 'stone_mineral', { color: '#5A4332', roughness: 0.92, metalness: 0.02, microKind: 'stone' });
    const matPebble = makeMat('mat_plant_pebble', 'stone_mineral', { color: '#7D8591', roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matBark = makeMat('mat_plant_bark', 'wood_natural', { color: pal.bark, roughness: 0.78, metalness: 0.03, microKind: 'bark' });
    const matStake = makeMat('mat_plant_stake', 'wood_natural', { color: '#9C6B3F', roughness: 0.72, metalness: 0.02, microKind: 'wood' });
    const matMoss = makeMat('mat_plant_moss', 'primary_surface', { color: pal.moss, roughness: 0.82, metalness: 0.02 });
    const matLeaf = makeMat('mat_plant_leaf', 'primary_surface', { color: pal.leaf, roughness: 0.46, metalness: 0.04 });
    const matLeafTip = makeMat('mat_plant_leaf_tip', 'secondary_trim', { color: pal.leafTip, roughness: 0.42, metalness: 0.04 });
    const matBlossom = makeMat('mat_plant_blossom', 'cloth_accent', { color: pal.blossom, roughness: 0.36, metalness: 0.02 });
    const matBrass = makeMat('mat_plant_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88 });
    const matBerry = makeMat('mat_plant_berry', 'emissive_core', {
        color: berryHex, roughness: 0.12, metalness: 0.08, clearcoat: 0.65, clearcoatRoughness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matDew = makeMat('mat_plant_dew', 'glass_clear', {
        color: '#D8F5FF', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.78, depthWrite: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ruby_vitality;
        const bHex = rHex(applied.accentColor, p.berry);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_plant_leaf) matByName.mat_plant_leaf.color.set(p.leaf);
        if (matByName.mat_plant_leaf_tip) matByName.mat_plant_leaf_tip.color.set(p.leafTip);
        if (matByName.mat_plant_moss) matByName.mat_plant_moss.color.set(p.moss);
        if (matByName.mat_plant_bark) matByName.mat_plant_bark.color.set(p.bark);
        if (matByName.mat_plant_blossom) matByName.mat_plant_blossom.color.set(p.blossom);
        if (matByName.mat_plant_berry) {
            matByName.mat_plant_berry.color.set(bHex);
            setDayEmissive(matByName.mat_plant_berry, gHex, 0.26);
            setNightEmissive(matByName.mat_plant_berry, gHex, 1.45);
        }
    });

    // 1. Grounded Mossy Soil Mound & Pebbles (bottom strictly >= 0)
    const moundProfile = [
        [0, 0],
        [L.rMound * 0.96, 0],
        [L.rMound, L.moundH * 0.28],
        [L.rMound * 0.90, L.moundH * 0.68],
        [L.rMound * 0.56, L.moundH * 0.94],
        [0, L.moundH]
    ];
    const soilMound = markNamedPart(makeMesh('soil_mound', makeLatheProfile(moundProfile, 20), matSoil));
    animGroup.add(soilMound);

    const mossCushion = markNamedPart(makeMesh('moss_cushion', makeSmoothBlob(L.rMound * 0.74, {
        wSeg: 14, hSeg: 10, amp: 0.08, scaleX: 1.06, scaleY: 0.34, scaleZ: 0.98
    }), matMoss));
    mossCushion.position.set(-0.02 * S, L.moundH * 0.86, 0.01 * S);
    animGroup.add(mossCushion);

    const pebbleConfigs = [
        { x: -0.23 * S, z: 0.16 * S, r: 0.068 * S, sy: 0.62, ry: 0.4 },
        { x: 0.22 * S, z: -0.17 * S, r: 0.074 * S, sy: 0.58, ry: 1.6 },
        { x: -0.16 * S, z: -0.22 * S, r: 0.056 * S, sy: 0.66, ry: 2.5 },
        { x: 0.11 * S, z: 0.24 * S, r: 0.048 * S, sy: 0.60, ry: 0.9 }
    ];
    for (let i = 0; i < pebbleConfigs.length; i++) {
        const pc = pebbleConfigs[i];
        const pGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(pc.r, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.18, scaleY: pc.sy, scaleZ: 0.95, seed: 31 + i * 7
        })));
        const peb = makeMesh(`mound_pebble_${i + 1}`, pGeo, matPebble);
        peb.position.set(pc.x, L.moundH * 0.56, pc.z);
        peb.rotation.set((rand() - 0.5) * 0.12, pc.ry, (rand() - 0.5) * 0.12);
        animGroup.add(peb);
    }

    // 2. Hero Curved Woody Trunk & Flared Roots
    const stemBaseY = L.moundH * 0.72;
    const trunkPts = [
        [0, stemBaseY - 0.02 * S, 0],
        [-0.02 * S, stemBaseY + L.stemH * 0.32, 0.02 * S],
        [0.03 * S, stemBaseY + L.stemH * 0.68, -0.01 * S],
        [0.01 * S, stemBaseY + L.stemH, 0.02 * S]
    ];
    const trunkMesh = markNamedPart(makeMesh('plant_main_stem', makeTaperedTube(
        trunkPts, [L.rStemBase, L.rStemBase * 0.76, L.rStemBase * 0.54, L.rStemTop], 14, 10
    ), matBark));
    animGroup.add(trunkMesh);

    for (let r = 0; r < 4; r++) {
        const ang = r * (Math.PI * 0.5) + 0.38 + (rand() - 0.5) * 0.18;
        const rLen = 0.18 * S + (r % 2) * 0.04 * S;
        const rootPts = [
            [Math.cos(ang) * 0.03 * S, stemBaseY + 0.09 * S, Math.sin(ang) * 0.03 * S],
            [Math.cos(ang) * rLen * 0.62, stemBaseY + 0.04 * S, Math.sin(ang) * rLen * 0.62],
            [Math.cos(ang) * rLen, L.moundH * 0.44, Math.sin(ang) * rLen]
        ];
        const rootMesh = makeMesh(`plant_root_${r + 1}`, makeTaperedTube(
            rootPts, [0.034 * S, 0.024 * S, 0.014 * S], 8, 7
        ), matBark);
        animGroup.add(rootMesh);
    }

    // 3. Sculpted Broad Vinyl Leaves (Reusable Geometries)
    const leafPts = [
        [0, 0],
        [0.068 * S, 0.045 * S],
        [0.105 * S, 0.135 * S],
        [0.072 * S, 0.235 * S],
        [0, 0.295 * S],
        [-0.072 * S, 0.235 * S],
        [-0.105 * S, 0.135 * S],
        [-0.068 * S, 0.045 * S]
    ];
    const bigLeafGeo = makeBeveledExtrude(leafPts, 0.020 * S, 0.008 * S, { axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2 });
    const smallLeafPts = leafPts.map(([lx, lz]) => [lx * 0.68, lz * 0.68]);
    const smallLeafGeo = makeBeveledExtrude(smallLeafPts, 0.016 * S, 0.006 * S, { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2 });

    // Lower Rosette of Broad Leaves (6 leaves fanning around stem base)
    for (let i = 0; i < 6; i++) {
        const az = (i / 6) * Math.PI * 2 + 0.22;
        const leafGroup = makeMesh(`lower_leaf_${i + 1}`, bigLeafGeo, i % 2 === 0 ? matLeaf : matLeafTip);
        const attachY = stemBaseY + 0.11 * S + (i % 2) * 0.03 * S;
        leafGroup.position.set(Math.sin(az) * 0.03 * S, attachY, Math.cos(az) * 0.03 * S);
        leafGroup.rotation.set(0.32 + (rand() - 0.5) * 0.08, az, (rand() - 0.5) * 0.08);
        animGroup.add(leafGroup);
    }

    // Upper Canopy Cloud-Puff Tufts & Crown Sprout Leaves
    const puffOffsets = [
        { pos: [0.01 * S, stemBaseY + L.stemH + 0.08 * S, 0.02 * S], r: 0.16 * S, sx: 1.15, sy: 0.82, sz: 1.10, mat: matLeaf },
        { pos: [-0.11 * S, stemBaseY + L.stemH + 0.02 * S, -0.05 * S], r: 0.13 * S, sx: 1.08, sy: 0.85, sz: 1.05, mat: matLeafTip },
        { pos: [0.11 * S, stemBaseY + L.stemH + 0.03 * S, -0.04 * S], r: 0.125 * S, sx: 1.10, sy: 0.84, sz: 1.04, mat: matLeaf }
    ];
    for (let p = 0; p < puffOffsets.length; p++) {
        const pf = puffOffsets[p];
        const puff = markNamedPart(makeMesh(`canopy_puff_${p + 1}`, makeSmoothBlob(pf.r, {
            wSeg: 12, hSeg: 9, amp: 0.10, scaleX: pf.sx, scaleY: pf.sy, scaleZ: pf.sz, seed: 71 + p * 11
        }), pf.mat));
        puff.position.set(pf.pos[0], pf.pos[1], pf.pos[2]);
        animGroup.add(puff);
    }

    for (let i = 0; i < 5; i++) {
        const az = (i / 5) * Math.PI * 2 + 0.55;
        const cLeaf = makeMesh(`crown_leaf_${i + 1}`, smallLeafGeo, i % 2 === 0 ? matLeafTip : matLeaf);
        cLeaf.position.set(0.01 * S + Math.sin(az) * 0.04 * S, stemBaseY + L.stemH - 0.04 * S, 0.02 * S + Math.cos(az) * 0.04 * S);
        cLeaf.rotation.set(0.55 + (rand() - 0.5) * 0.10, az, (rand() - 0.5) * 0.08);
        animGroup.add(cLeaf);
    }

    // 4. Watertight Glowing Healing Berry & Calyx Geometries
    const berryProfile = [
        [0, -L.rBerry * 1.15],
        [L.rBerry * 0.52, -L.rBerry * 1.02],
        [L.rBerry * 0.96, -L.rBerry * 0.48],
        [L.rBerry, 0.05 * L.rBerry],
        [L.rBerry * 0.84, L.rBerry * 0.68],
        [L.rBerry * 0.42, L.rBerry * 1.04],
        [0, L.rBerry * 1.10]
    ];
    const berryGeo = makeLatheProfile(berryProfile, 16);

    const calyxPts = [];
    for (let k = 0; k < 10; k++) {
        const a = (k / 10) * Math.PI * 2;
        const rad = k % 2 === 0 ? L.rBerry * 0.72 : L.rBerry * 0.34;
        calyxPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    const calyxGeo = makeBeveledExtrude(calyxPts, 0.012 * S, 0.003 * S, { axis: 'y', bevelSegments: 1 });

    // 5. Arching Berry Branches & Hanging Berry Clusters (Structure Knob: 2..4)
    const clusterAngles = [0.42, -0.78, 2.38, -2.28];
    const clusterHeights = [0.76, 0.62, 0.70, 0.56];
    const clusterSpans = [0.28 * S, 0.26 * S, 0.25 * S, 0.24 * S];

    for (let c = 0; c < L.berryClusters; c++) {
        const az = clusterAngles[c];
        const sinA = Math.sin(az), cosA = Math.cos(az);
        const startY = stemBaseY + L.stemH * clusterHeights[c];
        const span = clusterSpans[c];
        const tipX = sinA * span;
        const tipZ = cosA * span;
        const tipY = startY + 0.03 * S;

        const branchPts = [
            [0.01 * S, startY - 0.02 * S, 0.01 * S],
            [sinA * span * 0.52, startY + 0.11 * S, cosA * span * 0.52],
            [tipX, tipY, tipZ]
        ];
        const branchMesh = markNamedPart(makeMesh(`berry_branch_${c + 1}`, makeTaperedTube(
            branchPts, [0.024 * S, 0.017 * S, 0.012 * S], 10, 7
        ), matBark));
        animGroup.add(branchMesh);

        // Accent leaf at branch elbow
        const bLeaf = makeMesh(`branch_leaf_${c + 1}`, smallLeafGeo, matLeafTip);
        bLeaf.position.set(sinA * span * 0.48, startY + 0.10 * S, cosA * span * 0.48);
        bLeaf.rotation.set(0.22, az + 0.55 * (c % 2 === 0 ? 1 : -1), 0.12);
        animGroup.add(bLeaf);

        // Triad of plump berries hanging from branch tip via physical pedicel stems
        const triadOffsets = [
            { dx: 0, dy: -0.095 * S, dz: 0, sc: 1.05 },
            { dx: Math.cos(az) * 0.068 * S, dy: -0.055 * S, dz: -Math.sin(az) * 0.068 * S, sc: 0.88 },
            { dx: -Math.cos(az) * 0.062 * S, dy: -0.062 * S, dz: Math.sin(az) * 0.062 * S, sc: 0.84 }
        ];
        for (let b = 0; b < triadOffsets.length; b++) {
            const o = triadOffsets[b];
            const bx = tipX + o.dx;
            const by = tipY + o.dy;
            const bz = tipZ + o.dz;
            makeStrutBetween(
                `berry_pedicel_${c + 1}_${b + 1}`,
                [tipX, tipY, tipZ],
                [bx, by + L.rBerry * 0.92 * o.sc, bz],
                0.008 * S, matBark, { parent: animGroup, embed: 0.012 * S }
            );
            const berry = markNamedPart(makeMesh(`healing_berry_${c + 1}_${b + 1}`, berryGeo, matBerry));
            berry.position.set(bx, by, bz);
            berry.scale.setScalar(o.sc);
            animGroup.add(berry);

            const calyx = makeMesh(`berry_calyx_${c + 1}_${b + 1}`, calyxGeo, matLeaf);
            calyx.position.set(bx, by + L.rBerry * 0.96 * o.sc, bz);
            calyx.scale.setScalar(o.sc);
            animGroup.add(calyx);
        }
    }

    // 6. Hero Asymmetric Accent: Star Blossoms, Morning Dewdrops & Herbalist Marker Stake
    if (L.hasDewBlossoms) {
        const petalPts = [
            [0, 0], [0.022 * S, 0.018 * S], [0.026 * S, 0.052 * S],
            [0, 0.074 * S], [-0.026 * S, 0.052 * S], [-0.022 * S, 0.018 * S]
        ];
        const petalGeo = makeBeveledExtrude(petalPts, 0.010 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 });
        const stamenGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.05 });

        const blossomSpots = [
            { pos: [0.02 * S, stemBaseY + L.stemH + 0.19 * S, 0.04 * S], rx: 0.24, ry: 0.3, sc: 1.0 },
            { pos: [-0.14 * S, stemBaseY + L.stemH + 0.09 * S, 0.06 * S], rx: 0.42, ry: -0.75, sc: 0.82 }
        ];
        for (let f = 0; f < blossomSpots.length; f++) {
            const bs = blossomSpots[f];
            const core = markNamedPart(makeMesh(`blossom_core_${f + 1}`, stamenGeo, matBerry));
            core.position.set(bs.pos[0], bs.pos[1], bs.pos[2]);
            core.scale.setScalar(bs.sc);
            animGroup.add(core);
            makeStrutBetween(
                `blossom_stem_${f + 1}`,
                [bs.pos[0] * 0.4, stemBaseY + L.stemH + 0.02 * S, bs.pos[2] * 0.4],
                [bs.pos[0], bs.pos[1], bs.pos[2]],
                0.009 * S, matLeaf, { parent: animGroup, embed: 0.014 * S }
            );
            for (let k = 0; k < 5; k++) {
                const pa = (k / 5) * Math.PI * 2 + bs.ry;
                const pet = makeMesh(`blossom_petal_${f + 1}_${k + 1}`, petalGeo, matBlossom);
                pet.position.set(bs.pos[0], bs.pos[1] - 0.006 * S, bs.pos[2]);
                pet.rotation.set(bs.rx, pa, 0);
                pet.scale.setScalar(bs.sc);
                animGroup.add(pet);
            }
        }
        petalGeo.dispose();
        stamenGeo.dispose();

        // Morning Dew Pearls seated on lower leaves
        const dewGeo = makeSmoothBlob(L.rDew, { wSeg: 10, hSeg: 8, amp: 0.04, scaleY: 0.82 });
        const dewCoords = [
            [0.09 * S, stemBaseY + 0.09 * S, 0.18 * S],
            [-0.17 * S, stemBaseY + 0.10 * S, 0.10 * S]
        ];
        for (let d = 0; d < dewCoords.length; d++) {
            const dew = makeMesh(`morning_dew_${d + 1}`, dewGeo, matDew, false);
            dew.position.set(dewCoords[d][0], dewCoords[d][1], dewCoords[d][2]);
            animGroup.add(dew);
        }
        dewGeo.dispose();

        // Asymmetric Wooden Herbalist Stake + 512px Healing Herb Emblem Decal (clamped inside mound)
        const stakeX = 0.21 * S, stakeZ = 0.15 * S;
        const stakePost = markNamedPart(makeMesh('herbal_stake_post', makeRoundedBox(0.036 * S, 0.28 * S, 0.036 * S, 0.008 * S, 1, 2.5), matStake));
        stakePost.position.set(stakeX, L.moundH * 0.55 + 0.11 * S, stakeZ);
        stakePost.rotation.set(0.08, -0.45, -0.10);
        animGroup.add(stakePost);

        const stakePlaque = markNamedPart(makeMesh('herbal_stake_plaque', makeRoundedBox(0.16 * S, 0.12 * S, 0.026 * S, 0.012 * S, 2, 2.4), matStake));
        stakePlaque.position.set(stakeX + 0.015 * S, L.moundH * 0.55 + 0.24 * S, stakeZ + 0.016 * S);
        stakePlaque.rotation.set(-0.22, -0.45, -0.06);
        animGroup.add(stakePlaque);

        const stakeRivet = makeMesh('herbal_stake_rivet', makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBrass);
        stakeRivet.position.set(stakeX + 0.012 * S, L.moundH * 0.55 + 0.19 * S, stakeZ + 0.022 * S);
        animGroup.add(stakeRivet);

        const emblemMat = makeCanvasDecal('mat_herbal_emblem', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#F7EAD2';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#6E4726';
            ctx2d.lineWidth = 18;
            ctx2d.strokeRect(20, 20, w - 40, h - 40);
            ctx2d.fillStyle = pal.berry;
            ctx2d.fillRect(w * 0.42, h * 0.20, w * 0.16, h * 0.48);
            ctx2d.fillRect(w * 0.26, h * 0.36, w * 0.48, h * 0.16);
            ctx2d.fillStyle = '#3B6E4C';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('HP +', w * 0.5, h * 0.86, w * 0.78);
        }, { width: 512, height: 384, roughness: 0.48, metalness: 0.04 });
        mountSurfaceDecal('herbal_stake_decal', stakePlaque, emblemMat, [0.13 * S, 0.095 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
        });
    }

    bigLeafGeo.dispose();
    smallLeafGeo.dispose();
    berryGeo.dispose();
    calyxGeo.dispose();

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.moundH * 0.5, L.rMound + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0.01 * S, stemBaseY + L.stemH + 0.24 * S, 0.02 * S], [0, 0, 0], { accepts: ['vfx_status', 'pickup'] });
    addAutoCollider(soilMound, { name: 'col_plant_mound', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(animGroup, { name: 'col_plant_canopy', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}