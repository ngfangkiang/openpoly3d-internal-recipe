// Asset: hex_volcano_tile | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
// Pointy-Top +Z 1.732m volcanic frontier hex tile with stepped basalt terraces, caldera magma, obsidian spires, and smoke plume.

export const meta = {
    id: 'hex_volcano_tile',
    name: 'Hex Volcano Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'biome_wilderness', 'hazard_terrain'],
    sceneTags: ['hex', 'tile', 'strategy', 'volcano', 'volcanic', 'lava', 'magma', 'obsidian', 'basalt', 'frontier'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_magma', options: ['obsidian_magma', 'ash_sulfur', 'arcane_cinder'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 2, min: 1, max: 4, step: 1 },
        spireCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasSmokePlume: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Obsidian Magma Caldera', values: { colorway: 'obsidian_magma', accentColor: '', elevationLevel: 2, spireCount: 4, hasSmokePlume: true, nightMode: false } },
        compact_min: { label: 'Dormant Ash Vent', values: { colorway: 'ash_sulfur', accentColor: '', elevationLevel: 1, spireCount: 2, hasSmokePlume: false, nightMode: false } },
        grand_max: { label: 'Grand Erupting Peak', values: { colorway: 'obsidian_magma', accentColor: '#FF6B1A', elevationLevel: 4, spireCount: 6, hasSmokePlume: true, nightMode: false } },
        night_or_state: { label: 'Arcane Cinder Night', values: { colorway: 'arcane_cinder', accentColor: '#FF3B6B', elevationLevel: 3, spireCount: 5, hasSmokePlume: true, nightMode: true } },
        alt_silhouette: { label: 'Sulfur Basalt Ridge', values: { colorway: 'ash_sulfur', accentColor: '#FF9E2C', elevationLevel: 3, spireCount: 4, hasSmokePlume: false, nightMode: false } }
    },
    relatedAssets: ['hex_obsidian_fortress', 'hex_magma_river_tile', 'hex_ash_wasteland_tile', 'hex_sulfur_geyser_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeFaceted, makeSmoothBlob,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_magma', 'ash_sulfur', 'arcane_cinder'], 'obsidian_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 2);
    const spireCount = clampInt(options.spireCount, 2, 6, 4);
    const hasSmokePlume = options.hasSmokePlume !== undefined ? Boolean(options.hasSmokePlume) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, elevationLevel, spireCount, hasSmokePlume, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        obsidian_magma: { bedrock: '#2B2931', cap: '#463D3B', rock: '#3B363F', obsidian: '#252632', smoke: '#6E6872', metal: '#B88940', magma: '#FF6B1A' },
        ash_sulfur: { bedrock: '#3B3A37', cap: '#635C4F', rock: '#524B42', obsidian: '#33363C', smoke: '#8C877E', metal: '#A68E52', magma: '#FFB32C' },
        arcane_cinder: { bedrock: '#262333', cap: '#3E334B', rock: '#322940', obsidian: '#1F2033', smoke: '#625673', metal: '#9AA8BC', magma: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_magma;
    const magmaHex = resolveHex(accentColor, pal.magma);

    const tierH = 0.12;
    const terraceTopY = (elevationLevel - 1) * tierH;
    const coneH = 0.30 + elevationLevel * 0.075;
    const rConeBase = Math.min(0.56, 0.58 - (elevationLevel - 1) * 0.042);
    const rRimOuter = rConeBase * 0.45;
    const rRimInner = rConeBase * 0.29;
    const calderaDepth = 0.095;
    const topY = terraceTopY + coneH;

    const L = strictLayout({
        rHex: 1.0,
        skirtDepth: 0.40,
        tierH,
        terraceTopY,
        coneH,
        rConeBase,
        rRimOuter,
        rRimInner,
        calderaDepth,
        topY,
        apothemLimit: 0.74
    });

    const matBedrock = makeMat('mat_hex_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone'
    });
    const matCap = makeMat('mat_hex_cap', 'primary_surface', {
        color: pal.cap, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: roleProfile.primaryMicroKind || 'stone'
    });
    const matRock = makeMat('mat_hex_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.04,
        microTexture: true, microKind: 'stone'
    });
    const matObsidian = makeMat('mat_hex_obsidian', 'secondary_trim', {
        color: pal.obsidian, roughness: 0.14, metalness: 0.28, hdrMetalness: 0.56
    });
    const matSmoke = makeMat('mat_hex_smoke', 'cloth_accent', {
        color: pal.smoke, roughness: 0.84, metalness: 0.0
    });
    const matMetal = makeMat('mat_hex_marker_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.84
    });
    const matMagma = makeMat('mat_hex_magma', 'emissive_core', {
        color: magmaHex, roughness: 0.16, metalness: 0.08,
        emissive: magmaHex, emissiveIntensity: nightMode ? 1.60 : 0.50,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.50,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_magma;
        const mHex = rHex(applied.accentColor, p.magma);
        if (matByName.mat_hex_bedrock) matByName.mat_hex_bedrock.color.set(p.bedrock);
        if (matByName.mat_hex_cap) matByName.mat_hex_cap.color.set(p.cap);
        if (matByName.mat_hex_rock) matByName.mat_hex_rock.color.set(p.rock);
        if (matByName.mat_hex_obsidian) matByName.mat_hex_obsidian.color.set(p.obsidian);
        if (matByName.mat_hex_smoke) matByName.mat_hex_smoke.color.set(p.smoke);
        if (matByName.mat_hex_marker_metal) matByName.mat_hex_marker_metal.color.set(p.metal);
        if (matByName.mat_hex_magma) {
            matByName.mat_hex_magma.color.set(mHex);
            setDayEmissive(matByName.mat_hex_magma, mHex, 0.50);
            setNightEmissive(matByName.mat_hex_magma, mHex, 1.60);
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

    const clampToHex = (x, z, pad) => {
        const lim = L.apothemLimit - pad;
        let nx = x;
        let nz = z;
        const ax = Math.abs(nx);
        const az = Math.abs(nz);
        const metric = Math.max(ax, ax * 0.5 + az * 0.8660254);
        if (metric > lim && metric > 1e-4) {
            const k = lim / metric;
            nx *= k;
            nz *= k;
        }
        return [nx, nz];
    };

    const evalSurfaceY = (x, z) => {
        const dist = Math.hypot(x, z);
        for (let lv = elevationLevel - 1; lv >= 1; lv--) {
            const rTier = L.rHex * (0.80 - (lv - 1) * 0.11);
            if (dist <= rTier * 0.84) return lv * L.tierH;
        }
        return 0;
    };

    const skirtGeo = makeBeveledExtrude(makeHexPts(L.rHex), L.skirtDepth, 0.015, { axis: 'y', bevelSegments: 1 });
    const skirtMesh = markNamedPart(makeMesh('hex_bedrock_skirt', skirtGeo, matBedrock));
    skirtMesh.position.set(0, -L.skirtDepth * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const capGeo = makeBeveledExtrude(makeHexPts(L.rHex * 0.992), 0.06, 0.012, { axis: 'y', bevelSegments: 1 });
    const capMesh = markNamedPart(makeMesh('hex_biome_cap', capGeo, matCap));
    capMesh.position.set(0, -0.028, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    for (let lv = 1; lv < elevationLevel; lv++) {
        const rTier = L.rHex * (0.80 - (lv - 1) * 0.11);
        const tGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(rTier), L.tierH + 0.02, 0.014, { axis: 'y', bevelSegments: 1 }));
        const tMesh = markNamedPart(makeMesh(`hex_basalt_terrace_${lv}`, tGeo, lv === elevationLevel - 1 ? matCap : matRock));
        tMesh.position.set(0, (lv - 0.5) * L.tierH, 0);
        animGroup.add(tMesh);
        tGeo.dispose();
    }

    const coneProfile = [
        [0, 0],
        [L.rConeBase, 0],
        [L.rConeBase * 0.90, L.coneH * 0.24],
        [L.rConeBase * 0.70, L.coneH * 0.56],
        [L.rRimOuter * 1.16, L.coneH * 0.86],
        [L.rRimOuter, L.coneH],
        [L.rRimInner, L.coneH],
        [L.rRimInner * 0.84, L.coneH - L.calderaDepth],
        [0, L.coneH - L.calderaDepth]
    ];
    const coneGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(coneProfile, 9)));
    const coneMesh = markNamedPart(makeMesh('hex_volcano_cone', coneGeo, matRock));
    coneMesh.position.set(0, L.terraceTopY - 0.025, 0);
    coneMesh.rotation.y = 0.22;
    animGroup.add(coneMesh);
    coneGeo.dispose();

    const rPool = L.rRimInner * 0.95;
    const poolGeo = makeLatheProfile([
        [0, 0],
        [rPool, 0],
        [rPool * 0.92, 0.024],
        [rPool * 0.45, 0.032],
        [0, 0.028]
    ], 10);
    const poolMesh = markNamedPart(makeMesh('hex_caldera_magma', poolGeo, matMagma, false));
    poolMesh.position.set(0, L.terraceTopY + L.coneH - L.calderaDepth - 0.015, 0);
    animGroup.add(poolMesh);
    poolGeo.dispose();

    const lavaAngles = [0.58, 2.75];
    lavaAngles.forEach((ang, idx) => {
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const rStart = L.rRimInner * 0.88;
        const rMid = L.rConeBase * 0.76;
        const rFoot = Math.min(L.rConeBase * 1.04, 0.60);
        const [endX, endZ] = clampToHex(c * (rFoot + 0.12), s * (rFoot + 0.12), 0.06);
        const endY = evalSurfaceY(endX, endZ) + 0.008;
        const pts = [
            [c * rStart, L.terraceTopY + L.coneH - L.calderaDepth + 0.015, s * rStart],
            [c * L.rRimOuter * 0.98, L.terraceTopY + L.coneH - 0.02, s * L.rRimOuter * 0.98],
            [c * rMid, L.terraceTopY + L.coneH * 0.50, s * rMid],
            [c * rFoot, L.terraceTopY + 0.015, s * rFoot],
            [endX, endY, endZ]
        ];
        const streamGeo = makeTaperedTube(pts, [0.036, 0.032, 0.042, 0.048, 0.026], 12, 6, {
            profile: 'd_trim',
            normalHint: [0, 1, 0],
            aspect: 0.45,
            capEnds: true
        });
        const streamMesh = markNamedPart(makeMesh(`hex_lava_stream_${idx + 1}`, streamGeo, matMagma, false));
        animGroup.add(streamMesh);
        streamGeo.dispose();

        const ventGeo = makeFaceted(new THREE.OctahedronGeometry(0.042, 0));
        const ventMesh = makeMesh(`hex_lava_vent_glow_${idx + 1}`, ventGeo, matMagma, false);
        ventMesh.position.set(endX, endY + 0.006, endZ);
        ventMesh.scale.set(1.25, 0.45, 1.15);
        ventMesh.rotation.y = ang;
        animGroup.add(ventMesh);
        ventGeo.dispose();
    });

    const spireGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.085, 0)));
    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.11, 0)));
    for (let i = 0; i < spireCount; i++) {
        const ang = (i / spireCount) * Math.PI * 2 + 1.15;
        const rawDist = L.rConeBase + 0.08 + (i % 2) * 0.09;
        const [sx, sz] = clampToHex(Math.cos(ang) * rawDist, Math.sin(ang) * rawDist, 0.09);
        const sy = evalSurfaceY(sx, sz);
        const sMesh = makeMesh(`hex_obsidian_spire_${i + 1}`, spireGeo, matObsidian);
        const hScale = 1.45 + (i % 3) * 0.35;
        sMesh.position.set(sx, sy + 0.045 * hScale, sz);
        sMesh.scale.set(0.68, hScale, 0.62);
        sMesh.rotation.set((rand() - 0.5) * 0.32, ang, (rand() - 0.5) * 0.32);
        animGroup.add(sMesh);
    }

    const boulderCoords = [[-0.50, -0.26], [0.46, -0.34], [-0.14, 0.56]];
    boulderCoords.forEach(([bx0, bz0], bi) => {
        const [bx, bz] = clampToHex(bx0, bz0, 0.10);
        const by = evalSurfaceY(bx, bz);
        const bMesh = makeMesh(`hex_basalt_boulder_${bi + 1}`, boulderGeo, bi % 2 === 0 ? matRock : matBedrock);
        bMesh.position.set(bx, by + 0.032, bz);
        bMesh.scale.set(1.15 - bi * 0.08, 0.70, 0.95);
        bMesh.rotation.set(0.12 * (bi - 1), bi * 1.1, -0.10);
        animGroup.add(bMesh);
    });
    spireGeo.dispose();
    boulderGeo.dispose();

    const pebbleGeo = makeFaceted(new THREE.DodecahedronGeometry(0.055, 0));
    for (let p = 0; p < 6; p++) {
        const pa = (p / 6) * Math.PI * 2 + 0.32;
        const [px, pz] = clampToHex(Math.cos(pa) * 0.64, Math.sin(pa) * 0.64, 0.06);
        const py = evalSurfaceY(px, pz);
        const peb = makeMesh(`hex_edge_pebble_${p + 1}`, pebbleGeo, p % 2 === 0 ? matRock : matObsidian);
        peb.position.set(px, py + 0.012, pz);
        peb.scale.set(1.18, 0.52, 0.90);
        peb.rotation.y = pa;
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    const ledgeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.08, 0)));
    for (let k = 0; k < 3; k++) {
        const ka = (k / 3) * Math.PI * 2 + 0.95;
        const rLedge = L.rConeBase * 0.86;
        const lx = Math.cos(ka) * rLedge;
        const lz = Math.sin(ka) * rLedge;
        const ledge = makeMesh(`hex_crust_ledge_${k + 1}`, ledgeGeo, matBedrock);
        ledge.position.set(lx, L.terraceTopY + 0.04, lz);
        ledge.scale.set(1.35, 0.58, 0.92);
        ledge.rotation.set(0.15, ka, -0.15);
        animGroup.add(ledge);
    }
    ledgeGeo.dispose();

    const [mx, mz] = clampToHex(-0.42, 0.42, 0.08);
    const my = evalSurfaceY(mx, mz);
    const postGeo = new THREE.CylinderGeometry(0.014, 0.018, 0.16, 6);
    const postMesh = markNamedPart(makeMesh('hex_survey_post', postGeo, matMetal));
    postMesh.position.set(mx, my + 0.065, mz);
    postMesh.rotation.z = 0.08;
    animGroup.add(postMesh);
    postGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.026, 0.008, 6, 8);
    const ringMesh = makeMesh('hex_survey_ring', ringGeo, matMetal);
    ringMesh.position.set(mx - 0.006, my + 0.14, mz);
    ringMesh.rotation.y = 0.65;
    animGroup.add(ringMesh);
    ringGeo.dispose();

    if (hasSmokePlume) {
        const puffSpecs = [
            { r: 0.095, dx: 0.01, dy: 0.04, dz: -0.01, sx: 1.05, sy: 0.92, sz: 1.0, seed: 11 },
            { r: 0.125, dx: 0.05, dy: 0.16, dz: -0.04, sx: 1.15, sy: 0.96, sz: 1.08, seed: 23 },
            { r: 0.150, dx: 0.10, dy: 0.30, dz: -0.08, sx: 1.22, sy: 0.90, sz: 1.14, seed: 37 }
        ];
        puffSpecs.forEach((pf, idx) => {
            const pGeo = makeSmoothBlob(pf.r, {
                wSeg: 10, hSeg: 8, amp: 0.11, freq: 2.4,
                scaleX: pf.sx, scaleY: pf.sy, scaleZ: pf.sz, seed: pf.seed
            });
            const pMesh = markNamedPart(makeMesh(`hex_smoke_puff_${idx + 1}`, pGeo, matSmoke));
            pMesh.position.set(pf.dx, L.topY + pf.dy - 0.02, pf.dz);
            if (idx > 0) pMesh.userData.allowFloat = true;
            animGroup.add(pMesh);
            pGeo.dispose();
        });

        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.032, 0));
        for (let e = 0; e < 2; e++) {
            const ea = lavaAngles[e] + 0.35;
            const [ex, ez] = clampToHex(Math.cos(ea) * 0.56, Math.sin(ea) * 0.56, 0.05);
            const ey = evalSurfaceY(ex, ez);
            const em = makeMesh(`hex_ember_chunk_${e + 1}`, emberGeo, matMagma, false);
            em.position.set(ex, ey + 0.018, ez);
            em.rotation.set(0.3, ea, 0.2);
            animGroup.add(em);
        }
        emberGeo.dispose();
    }

    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_hex_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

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