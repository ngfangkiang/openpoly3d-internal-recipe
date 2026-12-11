// Asset: rotting_swamp_log | Pack: swamp_marsh | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi swamp diorama with curved hollow rotting log, flared roots, moss cushions, shelf fungi, glowing mushrooms & bog puddle.
export const meta = {
    id: 'rotting_swamp_log',
    name: 'Rotting Swamp Log',
    pack: 'swamp_marsh',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_cover', 'nature_prop', 'night_glow', 'equippable_sockets'],
    sceneTags: ['swamp', 'marsh', 'log', 'rotting', 'moss', 'mushroom', 'nature', 'scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bog_moss', options: ['bog_moss', 'peat_amber', 'twilight_spore'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        logLength: { type: 'number', group: 'proportion', default: 2.6, min: 1.9, max: 3.3, step: 0.35 },
        decayStage: { type: 'select', group: 'structure', default: 'hollow_fungi', options: ['fresh_fallen', 'hollow_fungi', 'ancient_bog'] },
        hasSwampVinesAndReeds: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.1 }
    },
    presets: {
        default_hero: { label: 'Hollow Mossy Log', values: { colorway: 'bog_moss', accentColor: '', logLength: 2.6, decayStage: 'hollow_fungi', hasSwampVinesAndReeds: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Fresh Fallen Timber', values: { colorway: 'peat_amber', accentColor: '', logLength: 1.9, decayStage: 'fresh_fallen', hasSwampVinesAndReeds: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Ancient Bog Giant', values: { colorway: 'bog_moss', accentColor: '', logLength: 3.3, decayStage: 'ancient_bog', hasSwampVinesAndReeds: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Bioluminescent Marsh', values: { colorway: 'twilight_spore', accentColor: '#42F5B3', logLength: 2.95, decayStage: 'ancient_bog', hasSwampVinesAndReeds: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Reedy Creek Trunk', values: { colorway: 'peat_amber', accentColor: '#FF9E2C', logLength: 2.25, decayStage: 'fresh_fallen', hasSwampVinesAndReeds: true, nightMode: false, scale: 1.1 } }
    },
    relatedAssets: ['swamp_cypress_tree', 'bog_lantern_post', 'marsh_wooden_boardwalk', 'giant_glowing_toadstool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeSmoothBlob, makeGroundFoliageClump,
        makeFoliageAlphaTexture, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bog_moss', 'peat_amber', 'twilight_spore'], 'bog_moss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const logLength = clamp(options.logLength, 1.9, 3.3, 2.6);
    const decayStage = pick(options.decayStage, ['fresh_fallen', 'hollow_fungi', 'ancient_bog'], 'hollow_fungi');
    const hasSwampVinesAndReeds = options.hasSwampVinesAndReeds !== undefined ? Boolean(options.hasSwampVinesAndReeds) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, logLength, decayStage, hasSwampVinesAndReeds, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        bog_moss: {
            bark: '#5B4230', heartwood: '#9A7248', hollow: '#281C14', mud: '#4A4338',
            stone: '#6B7270', moss: '#4E8C42', fungi: '#D6A86C', cap: '#B85A3A',
            vine: '#3D6B37', water: '#244A47', glow: '#66F5A8'
        },
        peat_amber: {
            bark: '#4D3626', heartwood: '#A67A4B', hollow: '#221811', mud: '#44392F',
            stone: '#6E6A63', moss: '#648C3A', fungi: '#DFB56E', cap: '#C96A32',
            vine: '#4B6930', water: '#2E473D', glow: '#FFAE42'
        },
        twilight_spore: {
            bark: '#473D4A', heartwood: '#7E6866', hollow: '#1F1824', mud: '#3A3842',
            stone: '#5E6470', moss: '#3B7D66', fungi: '#B2A8C9', cap: '#6A58A6',
            vine: '#2F6258', water: '#1E3C4C', glow: '#42F5B3'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.bog_moss;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfL = logLength * 0.5 * S;
    const plinthH = 0.22 * S;
    const rLogBase = 0.36 * S;
    const rLogMid = 0.30 * S;
    const rLogTip = 0.26 * S;
    const logCenterY = plinthH + rLogMid * 0.78;

    const L = strictLayout({
        S,
        halfL,
        plinthW: (logLength + 0.85) * S,
        plinthH,
        plinthD: 1.72 * S,
        rLogBase,
        rLogMid,
        rLogTip,
        logCenterY,
        puddleW: 1.05 * S,
        puddleD: 0.56 * S,
        puddleX: 0.42 * S,
        puddleZ: 0.42 * S,
        puddleTopY: plinthH + 0.012 * S
    });

    const matMud = makeMat('mat_swamp_mud', 'stone_mineral', {
        color: pal.mud, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_swamp_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02
    });
    const matBark = makeMat('mat_swamp_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.84, metalness: 0.02, microKind: 'bark', weathering: 'subtle'
    });
    const matHeartwood = makeMat('mat_swamp_heartwood', 'wood_natural', {
        color: pal.heartwood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matHollow = makeMat('mat_swamp_hollow', 'wood_natural', {
        color: pal.hollow, roughness: 0.92, metalness: 0.01, microKind: 'bark'
    });
    const matMoss = makeMat('mat_swamp_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.78, metalness: 0.02, aoMode: 'warm'
    });
    const matFungi = makeMat('mat_swamp_fungi', 'secondary_trim', {
        color: pal.fungi, roughness: 0.46, metalness: 0.03
    });
    const matMushroomCap = makeMat('mat_swamp_mush_cap', 'secondary_trim', {
        color: pal.cap, roughness: 0.42, metalness: 0.04
    });
    const matVine = makeMat('mat_swamp_vine', 'primary_surface', {
        color: pal.vine, roughness: 0.68, metalness: 0.02
    });
    const matCattailHead = makeMat('mat_swamp_cattail', 'wood_natural', {
        color: '#5C3A24', roughness: 0.86, metalness: 0.02
    });
    const matWater = makeMat('mat_swamp_water', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.18, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.08
    });
    const matGlow = makeMat('mat_swamp_spore_glow', 'emissive_core', {
        color: glowHex, roughness: 0.20, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const reedTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, baseColor: pal.vine, tipColor: pal.moss
    });
    const matReedClump = makeMat('mat_swamp_reed_clump', 'primary_surface', {
        color: '#FFFFFF', map: reedTex, alphaTest: 0.35, roughness: 0.74, metalness: 0.02,
        side: THREE.DoubleSide, aoBottom: 0.48
    });

    const matRingDecal = makeCanvasDecal('mat_swamp_wood_rings', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rMax = w * 0.48;
        ctx2d.fillStyle = pal.heartwood;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx2d.fill();
        for (let i = 1; i <= 9; i++) {
            const rr = rMax * (i / 10);
            ctx2d.strokeStyle = i % 2 === 0 ? 'rgba(65,38,20,0.45)' : 'rgba(92,58,32,0.28)';
            ctx2d.lineWidth = Math.max(2, w * 0.012);
            ctx2d.beginPath();
            ctx2d.arc(cx + Math.sin(i * 1.4) * 3, cy + Math.cos(i * 1.1) * 3, rr, 0, Math.PI * 2);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = 'rgba(42,24,14,0.72)';
        ctx2d.lineWidth = Math.max(3, w * 0.018);
        for (const ang of [0.35, 2.25, 4.1, 5.4]) {
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(cx + Math.cos(ang) * rMax * 0.88, cy + Math.sin(ang) * rMax * 0.88);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = pal.bark;
        ctx2d.lineWidth = w * 0.06;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax * 0.96, 0, Math.PI * 2);
        ctx2d.stroke();
    }, { width: 512, height: 512, roughness: 0.74, metalness: 0.02, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bog_moss;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_swamp_mud) matByName.mat_swamp_mud.color.set(p.mud);
        if (matByName.mat_swamp_stone) matByName.mat_swamp_stone.color.set(p.stone);
        if (matByName.mat_swamp_bark) matByName.mat_swamp_bark.color.set(p.bark);
        if (matByName.mat_swamp_heartwood) matByName.mat_swamp_heartwood.color.set(p.heartwood);
        if (matByName.mat_swamp_hollow) matByName.mat_swamp_hollow.color.set(p.hollow);
        if (matByName.mat_swamp_moss) matByName.mat_swamp_moss.color.set(p.moss);
        if (matByName.mat_swamp_fungi) matByName.mat_swamp_fungi.color.set(p.fungi);
        if (matByName.mat_swamp_mush_cap) matByName.mat_swamp_mush_cap.color.set(p.cap);
        if (matByName.mat_swamp_vine) matByName.mat_swamp_vine.color.set(p.vine);
        if (matByName.mat_swamp_water) matByName.mat_swamp_water.color.set(p.water);
        if (matByName.mat_swamp_spore_glow) {
            matByName.mat_swamp_spore_glow.color.set(g);
            setDayEmissive(matByName.mat_swamp_spore_glow, g, 0.18);
            setNightEmissive(matByName.mat_swamp_spore_glow, g, 1.35);
        }
    });

    // ---- 1. Swamp Mud Plinth & Bog Puddle ----
    const mudPlinth = markNamedPart(makeMesh(
        'swamp_mud_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, 2.35, 0.92),
        matMud
    ));
    mudPlinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(mudPlinth);

    const hummockGeo = makeSmoothBlob(0.38 * S, { wSeg: 12, hSeg: 8, amp: 0.14, scaleX: 1.55, scaleY: 0.42, scaleZ: 1.15, seed: 11 });
    for (const [hi, hx, hz, sy] of [
        [1, -L.halfL * 0.62, -0.26 * S, 1.0],
        [2, L.halfL * 0.35, -0.34 * S, 0.85]
    ]) {
        const hm = makeMesh(`swamp_mud_hummock_${hi}`, hummockGeo, matMud);
        hm.position.set(hx, L.plinthH * 0.88, hz);
        hm.scale.set(1, sy, 1);
        animGroup.add(hm);
    }
    hummockGeo.dispose();

    const puddleRim = makeMesh(
        'swamp_puddle_rim',
        makeRoundedBox(L.puddleW + 0.16 * S, 0.05 * S, L.puddleD + 0.16 * S, 0.18 * S, 2, 2.3),
        matMud
    );
    puddleRim.position.set(L.puddleX, L.plinthH - 0.008 * S, L.puddleZ);
    animGroup.add(puddleRim);

    const puddleGeo = makeLatheProfile([
        [0, 0],
        [0.48 * S, 0],
        [0.50 * S, 0.014 * S],
        [0.44 * S, 0.022 * S],
        [0, 0.022 * S]
    ], 18, [L.puddleW / S, 1.0, L.puddleD / S]);
    const bogPuddle = markNamedPart(makeMesh('swamp_bog_puddle', puddleGeo, matWater));
    bogPuddle.position.set(L.puddleX, L.plinthH - 0.010 * S, L.puddleZ);
    animGroup.add(bogPuddle);

    // ---- 2. Primary Curved Rotting Log Spine ----
    const evalLogZ = (u) => Math.sin(u * Math.PI * 1.15 - 0.35) * 0.12 * S - 0.06 * S;
    const evalLogY = (u) => L.logCenterY + Math.sin(u * Math.PI) * 0.045 * S - (decayStage === 'ancient_bog' ? 0.03 * S : 0);
    const evalLogR = (u) => {
        if (u < 0.25) return L.rLogBase - (L.rLogBase - L.rLogMid) * (u / 0.25);
        return L.rLogMid - (L.rLogMid - L.rLogTip) * ((u - 0.25) / 0.75);
    };

    const spinePts = [];
    const stations = [];
    const segCount = 6;
    for (let i = 0; i <= segCount; i++) {
        const u = i / segCount;
        const x = -L.halfL + u * L.halfL * 2;
        spinePts.push([x, evalLogY(u), evalLogZ(u)]);
        const rr = evalLogR(u);
        const swell = i === 0 ? 1.14 : (i === segCount ? 0.94 : 1.0 + Math.sin(u * Math.PI * 2.5) * 0.04);
        stations.push({ t: u, profile: 'circle', scaleX: rr * swell * 1.04, scaleY: rr * swell * 0.96 });
    }
    const logGeo = makeLoftSurface(spinePts, stations, {
        tubularSeg: 16, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const logTrunk = markNamedPart(makeMesh('swamp_log_trunk', logGeo, matBark));
    animGroup.add(logTrunk);

    // Cut end heartwood cap at -X with 512px concentric growth-ring decal
    const leftEndX = -L.halfL;
    const leftEndY = evalLogY(0);
    const leftEndZ = evalLogZ(0);
    const rLeftCap = L.rLogBase * 0.96;
    const leftCapGeo = makeLatheProfile([
        [0, 0], [rLeftCap, 0], [rLeftCap * 0.96, 0.04 * S], [0, 0.04 * S]
    ], 16);
    const leftCap = markNamedPart(makeMesh('swamp_log_cut_cap', leftCapGeo, matHeartwood));
    leftCap.position.set(leftEndX - 0.015 * S, leftEndY, leftEndZ);
    leftCap.rotation.z = Math.PI * 0.5;
    animGroup.add(leftCap);

    mountSurfaceDecal('swamp_log_growth_rings', leftCap, matRingDecal, [rLeftCap * 1.72, rLeftCap * 1.72], {
        face: '-x', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // +X broken/hollow end
    const rightEndX = L.halfL;
    const rightEndY = evalLogY(1);
    const rightEndZ = evalLogZ(1);
    const rRightEnd = L.rLogTip * 0.90;

    if (decayStage === 'fresh_fallen') {
        const rightCapGeo = makeLatheProfile([
            [0, 0], [rRightEnd, 0], [rRightEnd * 0.94, 0.045 * S], [0, 0.045 * S]
        ], 14);
        const rightCap = makeMesh('swamp_log_tip_cap', rightCapGeo, matHeartwood);
        rightCap.position.set(rightEndX + 0.01 * S, rightEndY, rightEndZ);
        rightCap.rotation.z = -Math.PI * 0.5;
        animGroup.add(rightCap);
    } else {
        const hollowGeo = makeLatheProfile([
            [0, -0.18 * S], [rRightEnd * 0.72, -0.18 * S], [rRightEnd * 0.78, 0.02 * S], [0, 0.02 * S]
        ], 14);
        const hollowCore = markNamedPart(makeMesh('swamp_log_hollow_core', hollowGeo, matHollow));
        hollowCore.position.set(rightEndX + 0.015 * S, rightEndY, rightEndZ);
        hollowCore.rotation.z = -Math.PI * 0.5;
        animGroup.add(hollowCore);
    }

    // Jagged splinter shards around +X broken rim
    const splinterPts = [[-0.04 * S, -0.02 * S], [0.24 * S, 0.02 * S], [0.10 * S, 0.08 * S], [-0.04 * S, 0.06 * S]];
    const splinterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(splinterPts, 0.06 * S, 0.01 * S, { cornerRadius: 0.01 * S }));
    const splinterAngles = decayStage === 'fresh_fallen' ? [0.4, 2.7] : [0.35, 1.85, 3.6, 5.1];
    for (const [si, ang] of splinterAngles.entries()) {
        const sp = makeMesh(`log_splinter_${si + 1}`, splinterGeo, si % 2 === 0 ? matBark : matHeartwood);
        sp.position.set(
            rightEndX - 0.04 * S,
            rightEndY + Math.sin(ang) * rRightEnd * 0.78,
            rightEndZ + Math.cos(ang) * rRightEnd * 0.78
        );
        sp.rotation.set(ang * 0.25, (rand() - 0.5) * 0.2, (rand() - 0.5) * 0.14);
        animGroup.add(sp);
    }
    splinterGeo.dispose();

    // ---- 3. Flared Roots & Asymmetric Branch Stubs ----
    const rootDefs = [
        { tag: 'f', dz: 0.34 * S, dx: -0.34 * S, r0: 0.14 * S, r1: 0.045 * S },
        { tag: 'b', dz: -0.36 * S, dx: -0.28 * S, r0: 0.15 * S, r1: 0.05 * S },
        { tag: 'l', dz: 0.06 * S, dx: -0.44 * S, r0: 0.13 * S, r1: 0.045 * S }
    ];
    for (const rd of rootDefs) {
        const rootPts = [
            [leftEndX + 0.16 * S, leftEndY - 0.04 * S, leftEndZ + rd.dz * 0.25],
            [leftEndX + rd.dx * 0.45, leftEndY - 0.12 * S, leftEndZ + rd.dz * 0.68],
            [leftEndX + rd.dx, L.plinthH - 0.04 * S, leftEndZ + rd.dz]
        ];
        const rootGeo = makeTaperedTube(rootPts, [rd.r0, rd.r0 * 0.72, rd.r1], 10, 8);
        animGroup.add(makeMesh(`swamp_root_${rd.tag}`, rootGeo, matBark));
    }

    // Asymmetric rear-upper broken branch stub (hero silhouette + back_34 interest)
    const stubU = 0.36;
    const stubX = -L.halfL + stubU * L.halfL * 2;
    const stubY = evalLogY(stubU);
    const stubZ = evalLogZ(stubU);
    const branchPts = [
        [stubX, stubY + 0.04 * S, stubZ - 0.04 * S],
        [stubX - 0.10 * S, stubY + 0.30 * S, stubZ - 0.22 * S],
        [stubX - 0.22 * S, stubY + 0.52 * S, stubZ - 0.34 * S]
    ];
    const branchStub = markNamedPart(makeMesh(
        'log_branch_stub',
        makeTaperedTube(branchPts, [0.13 * S, 0.10 * S, 0.075 * S], 10, 9),
        matBark
    ));
    animGroup.add(branchStub);

    const branchCapGeo = makeLatheProfile([[0, 0], [0.074 * S, 0], [0.068 * S, 0.025 * S], [0, 0.025 * S]], 10);
    const branchCap = makeMesh('log_branch_stub_cap', branchCapGeo, matHeartwood);
    branchCap.position.set(stubX - 0.22 * S, stubY + 0.52 * S, stubZ - 0.34 * S);
    branchCap.rotation.set(-0.62, 0, 0.42);
    animGroup.add(branchCap);

    // Secondary front-left gnarled knot
    const knotU = 0.66;
    const knotX = -L.halfL + knotU * L.halfL * 2;
    const knotY = evalLogY(knotU);
    const knotZ = evalLogZ(knotU);
    const knotGeo = makeTaperedTube([
        [knotX, knotY + 0.02 * S, knotZ + 0.06 * S],
        [knotX + 0.08 * S, knotY + 0.14 * S, knotZ + 0.28 * S]
    ], [0.10 * S, 0.062 * S], 8, 8);
    animGroup.add(makeMesh('log_side_knot', knotGeo, matBark));

    // Peeling weathered bark slabs exposing inner wood
    const peelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.05 * S, 0.22 * S, 0.018 * S, 1, 2.4));
    for (const [pi, pu, sideZ, tiltX] of [
        [1, 0.54, 0.18 * S, 0.38],
        [2, 0.24, -0.20 * S, -0.42]
    ]) {
        const px = -L.halfL + pu * L.halfL * 2;
        const py = evalLogY(pu) + evalLogR(pu) * 0.78;
        const pz = evalLogZ(pu) + sideZ;
        const peel = makeMesh(`log_bark_peel_${pi}`, peelGeo, matBark);
        peel.position.set(px, py, pz);
        peel.rotation.set(tiltX, (rand() - 0.5) * 0.22, (rand() - 0.5) * 0.14);
        animGroup.add(peel);
    }
    peelGeo.dispose();

    // ---- 4. Plump Vinyl Moss Cushions (Top + Back + Ground) ----
    const mossGeo = makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.45, scaleY: 0.48, scaleZ: 1.05, seed: 23 });
    const mossSpecs = [
        { u: 0.22, dz: 0.04 * S, sx: 1.05, sy: 0.95, sz: 1.0 },
        { u: 0.48, dz: -0.05 * S, sx: 1.25, sy: 1.05, sz: 1.1 },
        { u: 0.74, dz: 0.03 * S, sx: 0.95, sy: 0.85, sz: 0.95 },
        { u: 0.62, dz: -0.14 * S, sx: 0.88, sy: 0.78, sz: 0.9 }
    ];
    for (const [mi, ms] of mossSpecs.entries()) {
        const mx = -L.halfL + ms.u * L.halfL * 2;
        const my = evalLogY(ms.u) + evalLogR(ms.u) * 0.84;
        const mz = evalLogZ(ms.u) + ms.dz;
        const cushion = makeMesh(`swamp_moss_cushion_${mi + 1}`, mossGeo, matMoss);
        cushion.position.set(mx, my, mz);
        cushion.scale.set(ms.sx, ms.sy, ms.sz);
        cushion.rotation.y = (rand() - 0.5) * 0.35;
        animGroup.add(cushion);
    }
    // Ground moss pads on plinth
    for (const [gi, gx, gz, sc] of [
        [1, -L.halfL * 0.78, 0.32 * S, 0.95],
        [2, L.halfL * 0.68, -0.36 * S, 0.88]
    ]) {
        const gMoss = makeMesh(`swamp_ground_moss_${gi}`, mossGeo, matMoss);
        gMoss.position.set(gx, L.plinthH + 0.03 * S, gz);
        gMoss.scale.set(sc * 1.1, sc * 0.75, sc);
        animGroup.add(gMoss);
    }
    mossGeo.dispose();

    // ---- 5. Shelf Bracket Fungi & Glowing Swamp Mushrooms ----
    const shelfPts = [
        [-0.12 * S, -0.02 * S],
        [-0.10 * S, 0.10 * S],
        [0, 0.16 * S],
        [0.10 * S, 0.10 * S],
        [0.12 * S, -0.02 * S]
    ];
    const shelfGeo = makeBeveledExtrude(shelfPts, 0.042 * S, 0.012 * S, { axis: 'y', cornerRadius: 0.025 * S });
    const shelfList = decayStage === 'fresh_fallen'
        ? [
            { u: 0.44, side: 1, dy: 0.02 * S, sc: 0.85 },
            { u: 0.52, side: -1, dy: 0.04 * S, sc: 0.80 }
        ]
        : [
            { u: 0.30, side: 1, dy: 0.04 * S, sc: 1.05 },
            { u: 0.38, side: 1, dy: -0.05 * S, sc: 0.82 },
            { u: 0.58, side: 1, dy: 0.06 * S, sc: 0.95 },
            { u: 0.46, side: -1, dy: 0.03 * S, sc: 1.0 },
            { u: 0.72, side: -1, dy: -0.03 * S, sc: 0.86 }
        ];
    for (const [fi, sh] of shelfList.entries()) {
        const fx = -L.halfL + sh.u * L.halfL * 2;
        const fy = evalLogY(sh.u) + sh.dy;
        const fz = evalLogZ(sh.u) + sh.side * (evalLogR(sh.u) * 0.82);
        const shelf = makeMesh(`swamp_shelf_fungus_${fi + 1}`, shelfGeo, matFungi);
        shelf.position.set(fx, fy, fz);
        shelf.rotation.y = sh.side > 0 ? 0 : Math.PI;
        shelf.scale.setScalar(sh.sc);
        animGroup.add(shelf);
    }
    shelfGeo.dispose();

    // Sculpted chunky vinyl mushrooms with localized glowing gills/spots
    const capGeo = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.105 * S, 0.028 * S],
        [0.072 * S, 0.078 * S],
        [0.025 * S, 0.095 * S],
        [0, 0.098 * S]
    ], 14);
    const gillGeo = makeLatheProfile([
        [0, 0],
        [0.076 * S, 0],
        [0.082 * S, 0.016 * S],
        [0, 0.016 * S]
    ], 12);

    const mushSpecs = decayStage === 'fresh_fallen'
        ? [
            { x: -L.halfL * 0.55, y: L.plinthH - 0.01 * S, z: 0.36 * S, h: 0.16 * S, sc: 0.85, tilt: 0.12 },
            { x: -L.halfL * 0.42, y: L.plinthH - 0.01 * S, z: 0.42 * S, h: 0.12 * S, sc: 0.65, tilt: -0.16 }
        ]
        : [
            { x: -L.halfL * 0.56, y: L.plinthH - 0.01 * S, z: 0.36 * S, h: 0.22 * S, sc: 1.10, tilt: 0.10 },
            { x: -L.halfL * 0.42, y: L.plinthH - 0.01 * S, z: 0.42 * S, h: 0.15 * S, sc: 0.78, tilt: -0.18 },
            { x: 0.05 * S, y: evalLogY(0.52) + evalLogR(0.52) * 0.82, z: evalLogZ(0.52) + 0.02 * S, h: 0.18 * S, sc: 0.95, tilt: 0.08 },
            { x: 0.22 * S, y: evalLogY(0.58) + evalLogR(0.58) * 0.80, z: evalLogZ(0.58) - 0.04 * S, h: 0.13 * S, sc: 0.72, tilt: -0.14 },
            { x: L.halfL * 0.76, y: L.plinthH - 0.01 * S, z: -0.28 * S, h: 0.19 * S, sc: 0.92, tilt: 0.14 }
        ];

    if (decayStage === 'ancient_bog') {
        mushSpecs.push(
            { x: rightEndX - 0.08 * S, y: rightEndY - rRightEnd * 0.42, z: rightEndZ + 0.02 * S, h: 0.14 * S, sc: 0.75, tilt: 0.22 },
            { x: -L.halfL * 0.18, y: evalLogY(0.41) + evalLogR(0.41) * 0.82, z: evalLogZ(0.41) - 0.06 * S, h: 0.15 * S, sc: 0.80, tilt: -0.12 }
        );
    }

    for (const [mi, ms] of mushSpecs.entries()) {
        const stemPts = [
            [ms.x, ms.y, ms.z],
            [ms.x + Math.sin(ms.tilt) * ms.h * 0.45, ms.y + ms.h * 0.52, ms.z + Math.cos(ms.tilt) * 0.015 * S],
            [ms.x + Math.sin(ms.tilt) * ms.h * 0.85, ms.y + ms.h, ms.z]
        ];
        const stemGeo = makeTaperedTube(stemPts, [0.036 * S * ms.sc, 0.026 * S * ms.sc, 0.022 * S * ms.sc], 7, 8);
        animGroup.add(makeMesh(`swamp_mush_stem_${mi + 1}`, stemGeo, matFungi));

        const topPt = stemPts[2];
        const cap = makeMesh(`swamp_mush_cap_${mi + 1}`, capGeo, matMushroomCap);
        cap.position.set(topPt[0], topPt[1] - 0.012 * S * ms.sc, topPt[2]);
        cap.scale.setScalar(ms.sc);
        cap.rotation.z = -ms.tilt * 0.55;
        animGroup.add(cap);

        const gill = makeMesh(`swamp_mush_glow_${mi + 1}`, gillGeo, matGlow, false);
        gill.position.set(topPt[0], topPt[1] - 0.018 * S * ms.sc, topPt[2]);
        gill.scale.setScalar(ms.sc);
        gill.rotation.z = -ms.tilt * 0.55;
        animGroup.add(gill);
    }
    capGeo.dispose();
    gillGeo.dispose();

    // ---- 6. Swamp Vines, Cattail Reeds, Lily Pads & Marsh Stones ----
    if (hasSwampVinesAndReeds) {
        for (const [vi, vu, spanX] of [[1, 0.30, 0.24 * S], [2, 0.68, -0.22 * S]]) {
            const vx = -L.halfL + vu * L.halfL * 2;
            const vy = evalLogY(vu);
            const vz = evalLogZ(vu);
            const vr = evalLogR(vu) + 0.016 * S;
            const vinePts = [
                [vx - spanX, L.plinthH - 0.02 * S, vz + vr + 0.16 * S],
                [vx - spanX * 0.45, vy + vr * 0.42, vz + vr],
                [vx, vy + vr * 1.02, vz],
                [vx + spanX * 0.45, vy + vr * 0.38, vz - vr],
                [vx + spanX, L.plinthH - 0.02 * S, vz - vr - 0.16 * S]
            ];
            const vineGeo = makeTaperedTube(vinePts, [0.024 * S, 0.028 * S, 0.024 * S, 0.026 * S, 0.020 * S], 14, 7);
            animGroup.add(makeMesh(`swamp_vine_${vi}`, vineGeo, matVine));
        }

        // Cattail reeds rooted beside the bog puddle
        const headGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0.015 * S], [0.032 * S, 0.08 * S], [0.026 * S, 0.15 * S], [0, 0.165 * S]
        ], 10);
        const reedPositions = [
            [L.puddleX + 0.44 * S, L.puddleZ - 0.10 * S, 0.78 * S, 0.12],
            [L.puddleX + 0.36 * S, L.puddleZ + 0.16 * S, 0.64 * S, -0.14],
            [-L.halfL * 0.72, -0.44 * S, 0.72 * S, -0.10]
        ];
        for (const [ri, rx, rz, rh, lean] of reedPositions.entries()) {
            const stalkPts = [
                [rx, L.plinthH - 0.03 * S, rz],
                [rx + lean * 0.35 * S, L.plinthH + rh * 0.55, rz + 0.02 * S],
                [rx + lean * 0.75 * S, L.plinthH + rh, rz + 0.03 * S]
            ];
            animGroup.add(makeMesh(`swamp_cattail_stalk_${ri + 1}`, makeTaperedTube(stalkPts, [0.015 * S, 0.012 * S, 0.008 * S], 8, 6), matVine));
            const head = makeMesh(`swamp_cattail_head_${ri + 1}`, headGeo, matCattailHead);
            head.position.set(stalkPts[2][0], stalkPts[2][1] - 0.18 * S, stalkPts[2][2]);
            head.rotation.z = -lean * 0.45;
            animGroup.add(head);
        }
        headGeo.dispose();

        // Grounded sedge grass clumps
        for (const [ci, cx, cz] of [
            [1, L.puddleX + 0.40 * S, L.puddleZ + 0.04 * S],
            [2, -L.halfL * 0.70, -0.40 * S]
        ]) {
            const clump = makeGroundFoliageClump(`swamp_reed_clump_${ci}`, matReedClump, {
                blades: 7, width: 0.24 * S, height: 0.36 * S, tiltDeg: 24
            });
            clump.position.set(cx, L.plinthH - 0.015 * S, cz);
            animGroup.add(clump);
        }

        // Chunky vinyl lily pads resting on bog puddle
        const lilyPts = [];
        for (let k = 0; k <= 12; k++) {
            const a = 0.28 + (k / 12) * (Math.PI * 2 - 0.56);
            lilyPts.push([Math.cos(a) * 0.14 * S, Math.sin(a) * 0.14 * S]);
        }
        lilyPts.push([0, 0]);
        const lilyGeo = makeBeveledExtrude(lilyPts, 0.018 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.012 * S });
        for (const [li, lx, lz, lRot, lSc] of [
            [1, L.puddleX - 0.16 * S, L.puddleZ + 0.04 * S, 0.8, 1.0],
            [2, L.puddleX + 0.12 * S, L.puddleZ - 0.06 * S, 3.2, 0.78]
        ]) {
            const pad = makeMesh(`swamp_lily_pad_${li}`, lilyGeo, matMoss);
            pad.position.set(lx, L.puddleTopY + 0.006 * S, lz);
            pad.rotation.y = lRot;
            pad.scale.setScalar(lSc);
            animGroup.add(pad);
        }
        lilyGeo.dispose();

        // Smooth marsh pebbles around puddle edge
        const pebbleGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.3, scaleY: 0.65, scaleZ: 1.05, seed: 41 });
        for (const [si, sx, sz, sc] of [
            [1, L.puddleX - 0.42 * S, L.puddleZ + 0.16 * S, 1.0],
            [2, L.puddleX - 0.28 * S, L.puddleZ + 0.26 * S, 0.72],
            [3, L.halfL * 0.52, -0.42 * S, 0.92]
        ]) {
            const st = makeMesh(`swamp_pebble_${si}`, pebbleGeo, matStone);
            st.position.set(sx, L.plinthH + 0.02 * S, sz);
            st.scale.setScalar(sc);
            st.rotation.y = rand() * Math.PI;
            animGroup.add(st);
        }
        pebbleGeo.dispose();
    }

    // ---- 7. Sockets & Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.46], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, evalLogY(0.5) + evalLogR(0.5) + 0.02 * S, evalLogZ(0.5)], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tile_center', animGroup, [0, L.plinthH, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_swamp_log_bounds', type: 'box', parentNode: animGroup, layer: 'foliage' });
    addCollider({
        name: 'col_swamp_log_trunk',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.logCenterY, -0.04 * S],
        radius: L.rLogMid * 1.05,
        height: L.halfL * 1.9,
        axis: 'x',
        layer: 'terrain'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}