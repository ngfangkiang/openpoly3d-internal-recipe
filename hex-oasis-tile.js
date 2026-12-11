// Asset: hex_oasis_tile | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
// Pointy-Top +Z 1.732m desert oasis hex tile with dual-strata bedrock/sandstone skirt,
// recessed turquoise oasis pool, arched date palms, and toggleable nomad camp with warm lantern.

export const meta = {
    id: 'hex_oasis_tile',
    name: 'Desert Oasis Hex Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.0,
        canStackOnTop: true,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['hex_grid_tile', 'biome_wilderness', 'water_source'],
    sceneTags: ['hex', 'tile', 'strategy', 'oasis', 'desert', 'water', 'palm', 'sand', 'diorama'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_dunes', options: ['golden_dunes', 'red_canyon', 'moonlit_salt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 2, min: 1, max: 4, step: 1 },
        palmCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 5, step: 1 },
        hasCampTent: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Golden Dunes Oasis',
            values: { colorway: 'golden_dunes', accentColor: '', elevationLevel: 2, palmCount: 3, hasCampTent: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Desert Spring',
            values: { colorway: 'golden_dunes', accentColor: '', elevationLevel: 1, palmCount: 1, hasCampTent: false, nightMode: false }
        },
        grand_max: {
            label: 'High Canyon Sanctuary',
            values: { colorway: 'red_canyon', accentColor: '', elevationLevel: 4, palmCount: 5, hasCampTent: true, nightMode: false }
        },
        night_or_state: {
            label: 'Moonlit Salt Camp',
            values: { colorway: 'moonlit_salt', accentColor: '#FF9E2C', elevationLevel: 2, palmCount: 4, hasCampTent: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Red Mesa Palms',
            values: { colorway: 'red_canyon', accentColor: '#00E5FF', elevationLevel: 3, palmCount: 2, hasCampTent: false, nightMode: false }
        }
    },
    relatedAssets: [
        'hex_sandstone_mesa_tile',
        'hex_caravan_outpost_tile',
        'hex_dune_ruins_tile',
        'hex_canyon_river_tile'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeBeveledExtrude, makeRoundedBox, makeFaceted,
        makeSmoothBlob, makeTaperedTube, makeLatheProfile, makeCurvedPatch,
        makeGroundFoliageClump, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_dunes', 'red_canyon', 'moonlit_salt'], 'golden_dunes');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 2);
    const palmCount = clampInt(options.palmCount, 1, 5, 3);
    const hasCampTent = options.hasCampTent !== undefined ? Boolean(options.hasCampTent) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, elevationLevel, palmCount, hasCampTent, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        golden_dunes: {
            bedrock: '#6E553E',
            sand: '#E2C285',
            sandstone: '#C6935B',
            water: '#2CB7C4',
            riverbed: '#216B78',
            trunk: '#8B5E38',
            frond: '#3B8C5A',
            reed: '#4E9A48',
            tent: '#FFF6E5',
            tentAccent: '#C93B4B',
            clay: '#B86643',
            brass: '#D4A24C',
            glow: '#FF9E2C'
        },
        red_canyon: {
            bedrock: '#5B382D',
            sand: '#D48A5E',
            sandstone: '#A9583E',
            water: '#2A9DB0',
            riverbed: '#1D5668',
            trunk: '#75492A',
            frond: '#357D4C',
            reed: '#4A8842',
            tent: '#F7E7CE',
            tentAccent: '#2F6FD6',
            clay: '#9E4C32',
            brass: '#C99642',
            glow: '#FFAE3B'
        },
        moonlit_salt: {
            bedrock: '#4A5161',
            sand: '#D9D8CF',
            sandstone: '#9BA2AE',
            water: '#36B8D6',
            riverbed: '#1E5A75',
            trunk: '#6C5644',
            frond: '#2E7860',
            reed: '#3D8A6B',
            tent: '#EEF5FB',
            tentAccent: '#7C4DFF',
            clay: '#8F6A58',
            brass: '#D8B064',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_dunes;
    const accentHex = resolveHex(accentColor, pal.tentAccent);
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierH = 0.12;
    const topY = (elevationLevel - 1) * tierH;
    const rTopTerrace = elevationLevel === 1 ? 0.92 : (0.86 - (elevationLevel - 2) * 0.10);
    const L = strictLayout({
        rHex: 1.0,
        skirtDepth: 0.40,
        tierH,
        topY,
        rTopTerrace,
        poolX: -0.09,
        poolZ: 0.05,
        rPool: 0.25,
        tentX: 0.27,
        tentZ: -0.14
    });

    const matBedrock = makeMat('mat_oasis_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matSand = makeMat('mat_oasis_sand', 'primary_surface', {
        color: pal.sand, roughness: 0.86, metalness: 0.02, aoMode: 'warm'
    });
    const matSandstone = makeMat('mat_oasis_sandstone', 'stone_mineral', {
        color: pal.sandstone, roughness: 0.88, metalness: 0.03
    });
    const matRiverbed = makeMat('mat_oasis_riverbed', 'stone_mineral', {
        color: pal.riverbed, roughness: 0.84, metalness: 0.02
    });
    const matWater = makeMat('mat_oasis_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.15, surfaceFinish: 'glossy',
        transparent: true, opacity: 0.84, depthWrite: false
    });
    const matTrunk = makeMat('mat_oasis_trunk', 'wood_natural', {
        color: pal.trunk, roughness: 0.78, metalness: 0.02, microKind: 'bark'
    });
    const matFrond = makeMat('mat_oasis_frond', 'primary_surface', {
        color: pal.frond, roughness: 0.74, metalness: 0.02
    });
    const matReed = makeMat('mat_oasis_reed', 'primary_surface', {
        color: pal.reed, roughness: 0.76, metalness: 0.02
    });
    const matTent = makeMat('mat_oasis_tent', 'cloth_accent', {
        color: pal.tent, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTentAccent = makeMat('mat_oasis_tent_accent', 'cloth_accent', {
        color: accentHex, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matClay = makeMat('mat_oasis_clay', 'secondary_trim', {
        color: pal.clay, roughness: 0.64, metalness: 0.04
    });
    const matBrass = makeMat('mat_oasis_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.55
    });
    const matLanternGlow = makeMat('mat_oasis_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });

    const matWaterRipple = makeCanvasDecal('mat_oasis_water_ripple', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = 'rgba(235, 252, 255, 0.52)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(215, 248, 255, 0.36)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx - w * 0.06, cy + h * 0.04, w * 0.22, 0.3, Math.PI * 1.85);
        ctx.stroke();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
        ctx.beginPath();
        ctx.ellipse(cx + w * 0.12, cy - h * 0.14, w * 0.09, h * 0.045, -0.4, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, transparent: true, roughness: 0.12, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_dunes;
        const aHex = rHex(applied.accentColor, p.tentAccent);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_oasis_bedrock) matByName.mat_oasis_bedrock.color.set(p.bedrock);
        if (matByName.mat_oasis_sand) matByName.mat_oasis_sand.color.set(p.sand);
        if (matByName.mat_oasis_sandstone) matByName.mat_oasis_sandstone.color.set(p.sandstone);
        if (matByName.mat_oasis_riverbed) matByName.mat_oasis_riverbed.color.set(p.riverbed);
        if (matByName.mat_oasis_water) matByName.mat_oasis_water.color.set(p.water);
        if (matByName.mat_oasis_trunk) matByName.mat_oasis_trunk.color.set(p.trunk);
        if (matByName.mat_oasis_frond) matByName.mat_oasis_frond.color.set(p.frond);
        if (matByName.mat_oasis_reed) matByName.mat_oasis_reed.color.set(p.reed);
        if (matByName.mat_oasis_tent) matByName.mat_oasis_tent.color.set(p.tent);
        if (matByName.mat_oasis_tent_accent) matByName.mat_oasis_tent_accent.color.set(aHex);
        if (matByName.mat_oasis_clay) matByName.mat_oasis_clay.color.set(p.clay);
        if (matByName.mat_oasis_brass) matByName.mat_oasis_brass.color.set(p.brass);
        if (matByName.mat_oasis_lantern_glow) {
            matByName.mat_oasis_lantern_glow.color.set(gHex);
            setDayEmissive(matByName.mat_oasis_lantern_glow, gHex, 0.30);
            setNightEmissive(matByName.mat_oasis_lantern_glow, gHex, 1.85);
        }
    });

    const makeHexPts = (rad) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const ang = i * (Math.PI / 3) + Math.PI / 6;
            pts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
        return pts;
    };

    const makeOrganicRingPts = (radX, radZ, count, wobble) => {
        const pts = [];
        for (let i = 0; i < count; i++) {
            const ang = (i / count) * Math.PI * 2;
            const mod = 1 + Math.sin(ang * 3 + 0.5) * wobble + Math.cos(ang * 2 - 0.3) * (wobble * 0.6);
            pts.push([Math.cos(ang) * radX * mod, Math.sin(ang) * radZ * mod]);
        }
        return pts;
    };

    // 1. Primary Hex Bedrock Skirt (-0.40m..0.00m) + Sand Cap
    const skirtGeo = makeBeveledExtrude(makeHexPts(L.rHex), L.skirtDepth, 0.015, { axis: 'y', bevelSegments: 2 });
    const skirtMesh = markNamedPart(makeMesh('hex_bedrock_skirt', skirtGeo, matBedrock));
    skirtMesh.position.set(0, -L.skirtDepth * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const capGeo = makeBeveledExtrude(makeHexPts(L.rHex * 0.992), 0.06, 0.012, { axis: 'y', bevelSegments: 2 });
    const capMesh = markNamedPart(makeMesh('hex_sand_cap', capGeo, matSand));
    capMesh.position.set(0, -0.028, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    // 2. Stepped Sandstone & Sand Elevation Terraces (elevationLevel 2..4)
    for (let lv = 1; lv < elevationLevel; lv++) {
        const rTier = 0.86 - (lv - 1) * 0.10;
        const isTop = lv === elevationLevel - 1;
        const tGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(makeHexPts(rTier), L.tierH + 0.02, 0.014, { axis: 'y', bevelSegments: 2 })
        );
        const tMesh = markNamedPart(makeMesh(`hex_oasis_terrace_${lv}`, tGeo, isTop ? matSand : matSandstone));
        tMesh.position.set(0, (lv - 0.5) * L.tierH, 0);
        animGroup.add(tMesh);
        tGeo.dispose();
    }

    // 3. Recessed Oasis Pool Basin, Riverbed, Glossy Water Surface & Ripple Decal
    const outerBankPts = makeOrganicRingPts(L.rPool + 0.085, L.rPool + 0.068, 16, 0.06);
    const innerBankPts = makeOrganicRingPts(L.rPool - 0.015, L.rPool - 0.028, 16, 0.05);
    const bermGeo = makeBeveledExtrude(outerBankPts, 0.044, 0.012, {
        axis: 'y', bevelSegments: 2, holes: [innerBankPts]
    });
    const bermMesh = markNamedPart(makeMesh('oasis_sand_berm', bermGeo, matSandstone));
    bermMesh.position.set(L.poolX, L.topY + 0.010, L.poolZ);
    animGroup.add(bermMesh);
    bermGeo.dispose();

    const bedGeo = makeBeveledExtrude(makeOrganicRingPts(L.rPool, L.rPool * 0.90, 14, 0.04), 0.018, 0.004, {
        axis: 'y', bevelSegments: 1
    });
    const bedMesh = markNamedPart(makeMesh('oasis_water_bed', bedGeo, matRiverbed));
    bedMesh.position.set(L.poolX, L.topY + 0.002, L.poolZ);
    animGroup.add(bedMesh);
    bedGeo.dispose();

    const waterGeo = makeBeveledExtrude(makeOrganicRingPts(L.rPool + 0.006, L.rPool * 0.92, 16, 0.04), 0.014, 0.003, {
        axis: 'y', bevelSegments: 1
    });
    const waterMesh = markNamedPart(makeMesh('oasis_water_surface', waterGeo, matWater, false));
    waterMesh.position.set(L.poolX, L.topY + 0.016, L.poolZ);
    animGroup.add(waterMesh);
    waterGeo.dispose();

    mountSurfaceDecal('oasis_water_ripple_decal', waterMesh, matWaterRipple, [L.rPool * 1.65, L.rPool * 1.50], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0035, parent: animGroup
    });

    // 4. Sculpted Shore Stones, Reeds, Lily Pads & Perimeter Sand Dunes
    const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.055, 0)));
    const stoneAngles = [0.25, 1.15, 2.05, 2.95, 3.85, 5.10];
    for (let i = 0; i < stoneAngles.length; i++) {
        const a = stoneAngles[i];
        const dist = L.rPool + 0.055 + (i % 2) * 0.025;
        const sx = L.poolX + Math.cos(a) * dist;
        const sz = L.poolZ + Math.sin(a) * dist * 0.92;
        const st = makeMesh(`oasis_shore_stone_${i + 1}`, stoneGeo, i % 2 === 0 ? matSandstone : matBedrock);
        st.position.set(sx, L.topY + 0.022, sz);
        st.scale.set(1.15 - (i % 3) * 0.18, 0.62 + (i % 2) * 0.22, 0.95);
        st.rotation.set((rand() - 0.5) * 0.25, a, (rand() - 0.5) * 0.22);
        animGroup.add(st);
    }
    stoneGeo.dispose();

    const reedAngles = [0.70, 1.65, 3.40, 4.45];
    for (let i = 0; i < reedAngles.length; i++) {
        const a = reedAngles[i];
        const dist = L.rPool + 0.018;
        const rx = L.poolX + Math.cos(a) * dist;
        const rz = L.poolZ + Math.sin(a) * dist * 0.90;
        const clump = makeGroundFoliageClump(`oasis_reed_clump_${i + 1}`, matReed, {
            blades: 5, width: 0.022, height: 0.13 + (i % 2) * 0.03, tiltDeg: 18
        });
        clump.position.set(rx, L.topY + 0.008, rz);
        clump.rotation.y = a;
        animGroup.add(clump);
    }

    const lilyGeo = makeBeveledExtrude(makeOrganicRingPts(0.036, 0.032, 10, 0.08), 0.008, 0.002, {
        axis: 'y', bevelSegments: 1
    });
    const lilyOffsets = [[-0.07, -0.05], [0.06, 0.06], [-0.02, 0.09]];
    for (let i = 0; i < lilyOffsets.length; i++) {
        const [lx, lz] = lilyOffsets[i];
        const pad = makeMesh(`oasis_lily_pad_${i + 1}`, lilyGeo, matFrond, false);
        pad.position.set(L.poolX + lx, L.topY + 0.025, L.poolZ + lz);
        pad.rotation.y = i * 1.9;
        animGroup.add(pad);
    }
    lilyGeo.dispose();

    const duneGeo = makeSmoothBlob(0.14, { wSeg: 10, hSeg: 6, amp: 0.08, scaleX: 1.45, scaleY: 0.34, scaleZ: 0.85 });
    const duneCoords = [[-0.50, -0.26, 0.4], [0.46, 0.34, -0.7]];
    for (let i = 0; i < duneCoords.length; i++) {
        const [dx, dz, rotY] = duneCoords[i];
        const duneY = elevationLevel > 1 ? 0.005 : L.topY + 0.005;
        const dMesh = makeMesh(`oasis_dune_ridge_${i + 1}`, duneGeo, matSand);
        dMesh.position.set(dx, duneY, dz);
        dMesh.rotation.y = rotY;
        animGroup.add(dMesh);
    }
    duneGeo.dispose();

    // 5. Curved Date Palm Trees (palmCount 1..5, strictly clamped inside hex apothem)
    const palmSlots = [
        { x: -0.34, z: -0.18, h: 0.50, leanX: 0.11, leanZ: 0.08 },
        { x: -0.32, z: 0.24, h: 0.42, leanX: 0.10, leanZ: -0.06 },
        { x: 0.06, z: 0.33, h: 0.46, leanX: -0.05, leanZ: -0.09 },
        { x: -0.06, z: -0.30, h: 0.38, leanX: 0.03, leanZ: 0.08 },
        { x: 0.20, z: 0.26, h: 0.36, leanX: -0.08, leanZ: -0.06 }
    ];
    const frondGeo = makeCurvedPatch(0.068, 0.21, 0.009, 0.18, 0.85, { segX: 3, segY: 5, oval: 0.72 });
    const crownGeo = makeSmoothBlob(0.044, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.0 });
    const dateGeo = makeSmoothBlob(0.024, { wSeg: 6, hSeg: 5, amp: 0.12, scaleX: 0.9, scaleY: 1.25, scaleZ: 0.9 });

    for (let p = 0; p < palmCount; p++) {
        const slot = palmSlots[p];
        const pScale = 0.94 + (p % 2) * 0.10;
        const h = slot.h * pScale;
        const pts = [
            [slot.x, L.topY - 0.025, slot.z],
            [slot.x + slot.leanX * 0.25, L.topY + h * 0.34, slot.z + slot.leanZ * 0.25],
            [slot.x + slot.leanX * 0.68, L.topY + h * 0.70, slot.z + slot.leanZ * 0.68],
            [slot.x + slot.leanX, L.topY + h, slot.z + slot.leanZ]
        ];
        const trunkGeo = makeTaperedTube(pts, [0.034, 0.028, 0.022, 0.017], 8, 7);
        const trunkMesh = markNamedPart(makeMesh(`oasis_palm_${p + 1}_trunk`, trunkGeo, matTrunk));
        animGroup.add(trunkMesh);
        trunkGeo.dispose();

        const tipX = pts[3][0];
        const tipY = pts[3][1];
        const tipZ = pts[3][2];

        const crown = makeMesh(`oasis_palm_${p + 1}_crown`, crownGeo, matTrunk);
        crown.position.set(tipX, tipY, tipZ);
        animGroup.add(crown);

        const dates = makeMesh(`oasis_palm_${p + 1}_dates`, dateGeo, matBrass);
        dates.position.set(tipX + 0.02, tipY - 0.032, tipZ + 0.015);
        animGroup.add(dates);

        const frondCount = 5;
        for (let f = 0; f < frondCount; f++) {
            const yaw = (f / frondCount) * Math.PI * 2 + p * 0.65;
            const pitch = 0.92 + (f % 2) * 0.16;
            const frond = makeMesh(`oasis_palm_${p + 1}_frond_${f + 1}`, frondGeo, matFrond);
            frond.position.set(
                tipX + Math.sin(yaw) * 0.095,
                tipY + 0.018,
                tipZ + Math.cos(yaw) * 0.095
            );
            frond.rotation.set(pitch, yaw, 0, 'YXZ');
            animGroup.add(frond);
        }
    }
    frondGeo.dispose();
    crownGeo.dispose();
    dateGeo.dispose();

    // 6. Toggleable Desert Nomad Tent, Rug, Clay Amphoras & Warm Brass Lantern
    if (hasCampTent) {
        const tentGroup = new THREE.Group();
        tentGroup.name = 'oasis_nomad_camp_group';
        tentGroup.position.set(L.tentX, L.topY, L.tentZ);
        tentGroup.rotation.y = -0.68;
        animGroup.add(tentGroup);

        const tentPts = [[-0.12, 0.0], [0.12, 0.0], [0.095, 0.105], [0.0, 0.185], [-0.095, 0.105]];
        const tentGeo = makeBeveledExtrude(tentPts, 0.20, 0.012, { axis: 'z', bevelSegments: 2 });
        const tentMesh = markNamedPart(makeMesh('oasis_nomad_tent', tentGeo, matTent));
        tentMesh.position.set(0, -0.008, 0);
        tentGroup.add(tentMesh);
        tentGeo.dispose();

        const stripeGeo = makeRoundedBox(0.21, 0.032, 0.212, 0.006, 2);
        const stripeMesh = makeMesh('oasis_tent_trim_band', stripeGeo, matTentAccent);
        stripeMesh.position.set(0, 0.092, 0);
        tentGroup.add(stripeMesh);
        stripeGeo.dispose();

        const finialGeo = makeLatheProfile([[0, 0], [0.018, 0.008], [0.010, 0.028], [0.016, 0.044], [0, 0.056]], 8);
        const finialMesh = makeMesh('oasis_tent_finial', finialGeo, matBrass);
        finialMesh.position.set(0, 0.175, 0);
        tentGroup.add(finialMesh);
        finialGeo.dispose();

        const rugGeo = makeRoundedBox(0.15, 0.012, 0.11, 0.004, 1);
        const rugMesh = makeMesh('oasis_camp_rug', rugGeo, matTentAccent);
        rugMesh.position.set(0, 0.004, 0.145);
        tentGroup.add(rugMesh);
        rugGeo.dispose();

        const jugGeo = makeLatheProfile([
            [0, 0], [0.022, 0.004], [0.034, 0.032], [0.030, 0.062],
            [0.014, 0.082], [0.019, 0.096], [0, 0.098]
        ], 10);
        const jugA = makeMesh('oasis_clay_amphora_1', jugGeo, matClay);
        jugA.position.set(-0.115, -0.004, 0.115);
        const jugB = makeMesh('oasis_clay_amphora_2', jugGeo, matClay);
        jugB.position.set(-0.072, -0.004, 0.155);
        jugB.scale.set(0.82, 0.86, 0.82);
        tentGroup.add(jugA, jugB);
        jugGeo.dispose();

        // Brass Desert Lantern (Localized Emissive Core for Night Mode)
        const postGeo = makeTaperedTube([[0.11, -0.01, 0.11], [0.11, 0.15, 0.11], [0.075, 0.165, 0.135]], [0.011, 0.009, 0.007], 6, 6);
        const postMesh = makeMesh('oasis_lantern_post', postGeo, matTrunk);
        tentGroup.add(postMesh);
        postGeo.dispose();

        const lanBaseGeo = makeLatheProfile([[0, 0], [0.024, 0.005], [0.020, 0.014], [0, 0.016]], 8);
        const lanCapGeo = makeLatheProfile([[0, 0], [0.026, 0.004], [0.012, 0.022], [0, 0.028]], 8);
        const lanCoreGeo = makeRoundedBox(0.030, 0.040, 0.030, 0.006, 2);

        const lanBase = makeMesh('oasis_lantern_base', lanBaseGeo, matBrass);
        lanBase.position.set(0.075, 0.100, 0.135);
        const lanCore = markNamedPart(makeMesh('oasis_lantern_core', lanCoreGeo, matLanternGlow, false));
        lanCore.position.set(0.075, 0.126, 0.135);
        const lanCap = makeMesh('oasis_lantern_cap', lanCapGeo, matBrass);
        lanCap.position.set(0.075, 0.145, 0.135);
        tentGroup.add(lanBase, lanCore, lanCap);
        lanBaseGeo.dispose();
        lanCapGeo.dispose();
        lanCoreGeo.dispose();
    }

    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_hex_oasis_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}