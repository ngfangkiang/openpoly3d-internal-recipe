// Asset: modular_dirt_path_junction | Pack: modular_terrain | OpenPoly3D V1.0 Recipe
// 2.0m x 2.0m grid-locked modular dirt path junction with stepped grass banks, cobbles & trail waypost.
export const meta = {
    id: 'modular_dirt_path_junction',
    name: 'Modular Dirt Path Junction',
    pack: 'modular_terrain',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_terrain_2m', 'tiling_surface', 'path_junction'],
    sceneTags: ['modular', 'terrain', 'dirt', 'path', 'junction', 'crossroads', 'nature', 'trail'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'meadow_trail', options: ['meadow_trail', 'autumn_woodland', 'highland_moor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        junctionType: { type: 'select', group: 'structure', default: 'crossroads', options: ['crossroads', 't_junction', 'y_fork'] },
        pathWidth: { type: 'number', group: 'proportion', default: 0.88, min: 0.72, max: 1.04, step: 0.08 },
        borderDensity: { type: 'number', group: 'structure', default: 2, min: 0, max: 2, step: 1 },
        hasWaypost: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Meadow Crossroads', values: { colorway: 'meadow_trail', accentColor: '', junctionType: 'crossroads', pathWidth: 0.88, borderDensity: 2, hasWaypost: true, nightMode: false } },
        compact_min: { label: 'Narrow Bare T-Fork', values: { colorway: 'meadow_trail', accentColor: '', junctionType: 't_junction', pathWidth: 0.72, borderDensity: 0, hasWaypost: false, nightMode: false } },
        grand_max: { label: 'Wide Autumn Crossroads', values: { colorway: 'autumn_woodland', accentColor: '', junctionType: 'crossroads', pathWidth: 1.04, borderDensity: 2, hasWaypost: true, nightMode: false } },
        night_or_state: { label: 'Lantern-Lit Highland T', values: { colorway: 'highland_moor', accentColor: '#FF9E2C', junctionType: 't_junction', pathWidth: 0.88, borderDensity: 2, hasWaypost: true, nightMode: true } },
        alt_silhouette: { label: 'Woodland Y-Fork', values: { colorway: 'autumn_woodland', accentColor: '#FFD166', junctionType: 'y_fork', pathWidth: 0.80, borderDensity: 1, hasWaypost: true, nightMode: false } }
    },
    relatedAssets: ['modular_dirt_path_straight', 'modular_dirt_path_corner', 'modular_stream_footbridge', 'modular_meadow_boulder_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
        makeImplicitBlob, makeFaceted, makeStrutBetween, makeGroundFoliageClump,
        makeFoliageAlphaTexture, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['meadow_trail', 'autumn_woodland', 'highland_moor'], 'meadow_trail');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const junctionType = pick(options.junctionType, ['crossroads', 't_junction', 'y_fork'], 'crossroads');
    const pathWidth = clamp(options.pathWidth, 0.72, 1.04, 0.88);
    const borderDensity = clampInt(options.borderDensity, 0, 2, 2);
    const hasWaypost = options.hasWaypost !== undefined ? Boolean(options.hasWaypost) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, junctionType, pathWidth, borderDensity, hasWaypost, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        meadow_trail: {
            earth: '#6E4F37', dirt: '#B68A5C', rut: '#8C623B', grass: '#56A846',
            grassTip: '#8ED163', stone: '#838B96', wood: '#9C6B3F', woodDark: '#6E4726',
            iron: '#3A414A', flower: '#FF708D', glow: '#FF9E2C'
        },
        autumn_woodland: {
            earth: '#5B3E2B', dirt: '#A87648', rut: '#7B502D', grass: '#C77D32',
            grassTip: '#E5A84B', stone: '#7C7A74', wood: '#8A562E', woodDark: '#59361C',
            iron: '#3A414A', flower: '#FFD166', glow: '#FF9E2C'
        },
        highland_moor: {
            earth: '#4D4742', dirt: '#8F7E6A', rut: '#695A49', grass: '#4B7F52',
            grassTip: '#7CA978', stone: '#6E7885', wood: '#7D6046', woodDark: '#4F3C2C',
            iron: '#323A45', flower: '#B589E6', glow: '#66E3FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.meadow_trail;
    const glowHex = resolveHex(accentColor, pal.glow);
    const flowerHex = resolveHex(accentColor, pal.flower);

    const L = strictLayout({
        snap: 2.0,
        halfSnap: 1.0,
        baseH: 0.14,
        pathH: 0.026,
        hubH: 0.032,
        bankH: 0.068,
        pathW: pathWidth,
        pathHalfW: pathWidth * 0.5,
        bankW: (2.0 - pathWidth) * 0.5,
        pathTopY: 0.14 + 0.016,
        hubTopY: 0.14 + 0.022,
        bankTopY: 0.14 + 0.068,
        postH: 0.94,
        postW: 0.095,
        smooth: roleProfile.smoothness || 2.45
    });

    const matEarth = makeMat('mat_terrain_earth', 'stone_mineral', {
        color: pal.earth, roughness: 0.92, metalness: 0.01, microTexture: true, microKind: 'stone'
    });
    const matDirt = makeMat('mat_path_dirt', 'stone_mineral', {
        color: pal.dirt, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matRut = makeMat('mat_path_rut', 'stone_mineral', {
        color: pal.rut, roughness: 0.92, metalness: 0.01, microTexture: true, microKind: 'stone'
    });
    const matGrass = makeMat('mat_turf_grass', 'primary_surface', {
        color: pal.grass, roughness: 0.86, metalness: 0.01, microTexture: true, microKind: 'cloth'
    });
    const matStone = makeMat('mat_cobble_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matWood = makeMat('mat_waypost_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood'
    });
    const matWoodDark = makeMat('mat_waypost_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03, microTexture: true, microKind: 'wood'
    });
    const matIron = makeMat('mat_waypost_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal'
    });
    const matFlower = makeMat('mat_wildflower_petal', 'secondary_trim', {
        color: flowerHex, roughness: 0.44, metalness: 0.04
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#E6F5FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 128, seed: 41, baseColor: pal.grass, tipColor: pal.grassTip
    });
    const matTuft = makeMat('mat_grass_tuft', 'cloth_accent', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, roughness: 0.78, metalness: 0.01,
        side: THREE.DoubleSide, aoBottom: 0.48
    });

    const signDecalMat = makeCanvasDecal('mat_sign_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#4B2F18';
        ctx.strokeStyle = '#3B2310';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.roundRect(18, 18, w - 36, h - 36, 16);
        ctx.stroke();
        ctx.fillStyle = '#F6E7C8';
        ctx.beginPath();
        ctx.moveTo(76, h * 0.5 - 22);
        ctx.lineTo(w - 135, h * 0.5 - 22);
        ctx.lineTo(w - 135, h * 0.5 - 46);
        ctx.lineTo(w - 58, h * 0.5);
        ctx.lineTo(w - 135, h * 0.5 + 46);
        ctx.lineTo(w - 135, h * 0.5 + 22);
        ctx.lineTo(76, h * 0.5 + 22);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#5A381D';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TRAIL', w * 0.44, h * 0.5 + 2, w * 0.52);
    }, { width: 512, height: 192, roughness: 0.72, metalness: 0.02, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.meadow_trail;
        const g = rHex(applied.accentColor, p.glow);
        const f = rHex(applied.accentColor, p.flower);
        if (matByName.mat_terrain_earth) matByName.mat_terrain_earth.color.set(p.earth);
        if (matByName.mat_path_dirt) matByName.mat_path_dirt.color.set(p.dirt);
        if (matByName.mat_path_rut) matByName.mat_path_rut.color.set(p.rut);
        if (matByName.mat_turf_grass) matByName.mat_turf_grass.color.set(p.grass);
        if (matByName.mat_cobble_stone) matByName.mat_cobble_stone.color.set(p.stone);
        if (matByName.mat_waypost_wood) matByName.mat_waypost_wood.color.set(p.wood);
        if (matByName.mat_waypost_wood_dark) matByName.mat_waypost_wood_dark.color.set(p.woodDark);
        if (matByName.mat_wildflower_petal) matByName.mat_wildflower_petal.color.set(f);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.50);
        }
    });

    // 1. Primary 2.0m x 2.0m Grid-Locked Earth Foundation
    const earthBase = markNamedPart(makeMesh(
        'terrain_earth_base',
        makeRoundedBox(L.snap, L.baseH, L.snap, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matEarth
    ));
    earthBase.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(earthBase);

    // 2. Stepped Dirt Junction Hub & Non-Overlapping Path Arms
    const hasNorthArm = junctionType === 'crossroads';
    const hasSouthArm = true;
    const hasEastArm = true;
    const hasWestArm = junctionType !== 't_junction';

    const hubSize = L.pathW + 0.08;
    const dirtHub = markNamedPart(makeMesh(
        'path_dirt_hub',
        makeRoundedBox(hubSize, L.hubH, hubSize, 0.06, { segments: 2, smoothness: L.smooth }),
        matDirt
    ));
    dirtHub.position.set(0, L.baseH + L.hubH * 0.5 - 0.010, 0);
    animGroup.add(dirtHub);

    const armLen = L.halfSnap - hubSize * 0.5 + 0.02;
    const armOffset = hubSize * 0.5 + armLen * 0.5 - 0.02;
    const armGeoZ = makeRoundedBox(L.pathW, L.pathH, armLen, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
    const armGeoX = makeRoundedBox(armLen, L.pathH, L.pathW, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });

    const activeArms = [];
    if (hasSouthArm) activeArms.push({ id: 'south', axis: 'z', sgn: -1 });
    if (hasNorthArm) activeArms.push({ id: 'north', axis: 'z', sgn: 1 });
    if (hasEastArm) activeArms.push({ id: 'east', axis: 'x', sgn: 1 });
    if (hasWestArm) activeArms.push({ id: 'west', axis: 'x', sgn: -1 });

    const rutTrackOffset = L.pathW * 0.24;
    const rutGeoZ = makeRoundedBox(0.11, 0.012, armLen - 0.06, 0.005, { segments: 1, smoothness: 2.6 });
    const rutGeoX = makeRoundedBox(armLen - 0.06, 0.012, 0.11, 0.005, { segments: 1, smoothness: 2.6 });

    for (const arm of activeArms) {
        const armMesh = markNamedPart(makeMesh(
            `path_dirt_arm_${arm.id}`,
            arm.axis === 'z' ? armGeoZ : armGeoX,
            matDirt
        ));
        if (arm.axis === 'z') {
            armMesh.position.set(0, L.baseH + L.pathH * 0.5 - 0.010, arm.sgn * armOffset);
        } else {
            armMesh.position.set(arm.sgn * armOffset, L.baseH + L.pathH * 0.5 - 0.010, 0);
        }
        animGroup.add(armMesh);

        for (const side of [-1, 1]) {
            const rut = makeMesh(
                `path_rut_${arm.id}_${side > 0 ? 'l' : 'r'}`,
                arm.axis === 'z' ? rutGeoZ : rutGeoX,
                matRut
            );
            if (arm.axis === 'z') {
                rut.position.set(side * rutTrackOffset, L.pathTopY + 0.003, arm.sgn * armOffset);
            } else {
                rut.position.set(arm.sgn * armOffset, L.pathTopY + 0.003, side * rutTrackOffset);
            }
            animGroup.add(rut);
        }
    }
    armGeoZ.dispose();
    armGeoX.dispose();
    rutGeoZ.dispose();
    rutGeoX.dispose();

    // Central worn compass flagstone
    const centerStone = markNamedPart(makeMesh(
        'junction_center_stone',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.024, 0.28, 0.036, { segments: 2, smoothness: 2.4 })),
        matStone
    ));
    centerStone.position.set(0, L.hubTopY + 0.004, 0);
    centerStone.rotation.y = Math.PI * 0.25;
    animGroup.add(centerStone);

    // 3. Raised Grass Turf Banks (Strictly Within ±1.0m Grid, Flush Mating Outer Edges)
    const bankBoxH = L.bankH + 0.016;
    const bankCenterY = L.baseH + L.bankH * 0.5 - 0.008;
    const bankCenterXZ = L.pathHalfW + L.bankW * 0.5;

    const addBank = (name, w, d, cx, cz) => {
        const bank = markNamedPart(makeMesh(
            name,
            makeRoundedBox(w, bankBoxH, d, 0.024, { segments: 2, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
            matGrass
        ));
        bank.position.set(cx, bankCenterY, cz);
        animGroup.add(bank);
        return bank;
    };

    if (junctionType === 'crossroads') {
        addBank('turf_bank_ne', L.bankW, L.bankW, bankCenterXZ, bankCenterXZ);
        addBank('turf_bank_nw', L.bankW, L.bankW, -bankCenterXZ, bankCenterXZ);
        addBank('turf_bank_se', L.bankW, L.bankW, bankCenterXZ, -bankCenterXZ);
        addBank('turf_bank_sw', L.bankW, L.bankW, -bankCenterXZ, -bankCenterXZ);
    } else if (junctionType === 't_junction') {
        addBank('turf_bank_east_n', L.bankW, L.bankW, bankCenterXZ, bankCenterXZ);
        addBank('turf_bank_east_s', L.bankW, L.bankW, bankCenterXZ, -bankCenterXZ);
        addBank('turf_bank_west_full', L.bankW, L.snap, -bankCenterXZ, 0);
    } else {
        // y_fork: south entry + east/west branches + full north embankment + tapered verge island
        addBank('turf_bank_north_full', L.snap, L.bankW, 0, bankCenterXZ);
        addBank('turf_bank_se', L.bankW, L.bankW, bankCenterXZ, -bankCenterXZ);
        addBank('turf_bank_sw', L.bankW, L.bankW, -bankCenterXZ, -bankCenterXZ);
        const vergeIsland = markNamedPart(makeMesh(
            'turf_fork_verge',
            bakeConvexEdgeHighlight(makeBeveledExtrude(
                [[-0.26, 0.16], [0.26, 0.16], [0, -0.14]],
                L.bankH * 0.78, 0.016, { axis: 'y', cornerRadius: 0.05, cornerSegments: 3, bevelSegments: 2 }
            )),
            matGrass
        ));
        vergeIsland.position.set(0, L.baseH + L.bankH * 0.34, L.pathHalfW - 0.10);
        animGroup.add(vergeIsland);
    }

    // Compact-min subtle pebble anchors so bare banks still read as tactile diorama terrain
    const basePebbleGeo = makeSmoothBlob(0.055, { wSeg: 7, hSeg: 5, amp: 0.16, scaleX: 1.2, scaleY: 0.55, scaleZ: 0.95, seed: 11 });
    const anchorCoords = [
        [bankCenterXZ - 0.10, -bankCenterXZ + 0.10],
        [-bankCenterXZ + 0.10, bankCenterXZ - 0.10],
        [bankCenterXZ - 0.12, bankCenterXZ - 0.12],
        [-bankCenterXZ + 0.12, -bankCenterXZ + 0.12]
    ];
    for (let i = 0; i < anchorCoords.length; i++) {
        const [px, pz] = anchorCoords[i];
        const peb = makeMesh(`bank_pebble_${i + 1}`, basePebbleGeo, matStone);
        peb.position.set(px, L.bankTopY - 0.008, pz);
        peb.rotation.set((rand() - 0.5) * 0.10, rand() * Math.PI * 2, (rand() - 0.5) * 0.10);
        animGroup.add(peb);
    }
    basePebbleGeo.dispose();

    // 4. Secondary Border Cobbles, Grass Tufts, Corner Boulder & Wildflowers
    if (borderDensity >= 1) {
        const curbGeo = makeSmoothBlob(0.075, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.62, scaleZ: 0.92, seed: 23 });
        const edgeDist = L.pathHalfW + 0.05;
        const curbSpots = [
            [edgeDist, -0.78], [edgeDist, -0.58], [-edgeDist, -0.76], [-edgeDist, -0.56],
            [0.76, -edgeDist], [0.58, -edgeDist], [0.76, edgeDist], [0.58, edgeDist]
        ];
        if (hasNorthArm) {
            curbSpots.push([edgeDist, 0.76], [-edgeDist, 0.76]);
        }
        if (hasWestArm) {
            curbSpots.push([-0.76, edgeDist], [-0.76, -edgeDist]);
        }
        for (let i = 0; i < curbSpots.length; i++) {
            const [cx, cz] = curbSpots[i];
            if (Math.abs(cx) > 0.88 || Math.abs(cz) > 0.88) continue;
            const cob = makeMesh(`border_cobble_${i + 1}`, curbGeo, matStone);
            cob.position.set(cx, L.bankTopY - 0.016, cz);
            cob.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
            animGroup.add(cob);
        }
        curbGeo.dispose();

        const tuftPositions = [
            [0.78, 0.74], [-0.74, -0.74], [-0.78, 0.72], [0.76, -0.54]
        ];
        for (let i = 0; i < tuftPositions.length; i++) {
            const [tx, tz] = tuftPositions[i];
            const tuft = makeGroundFoliageClump(`grass_tuft_${i + 1}`, matTuft, {
                blades: 5, width: 0.16, height: 0.17, tiltDeg: 24, shadow: true
            });
            tuft.position.set(tx, L.bankTopY - 0.015, tz);
            tuft.rotation.y = rand() * Math.PI * 2;
            animGroup.add(tuft);
        }
    }

    if (borderDensity >= 2) {
        // Stepping flagstones across the dirt hub
        const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.020, 0.14, 0.028, { segments: 1, smoothness: 2.4 }));
        const stepCoords = [[0.24, -0.22], [-0.24, 0.20], [0.22, 0.24], [-0.22, -0.24]];
        for (let i = 0; i < stepCoords.length; i++) {
            const [sx, sz] = stepCoords[i];
            const st = makeMesh(`hub_step_stone_${i + 1}`, stepGeo, matStone);
            st.position.set(sx, L.hubTopY + 0.002, sz);
            st.rotation.y = (rand() - 0.5) * 0.7;
            animGroup.add(st);
        }
        stepGeo.dispose();

        // Sculpted corner moss boulder on the opposite (-X, +Z) bank
        const boulderGeo = makeFaceted(makeImplicitBlob([
            { op: 'add', pos: [0, 0.08, 0], rx: 0.16, ry: 0.11, rz: 0.14 },
            { op: 'add', pos: [0.09, 0.05, -0.06], rx: 0.10, ry: 0.075, rz: 0.09 },
            { op: 'sub', pos: [-0.08, 0.14, 0.07], rx: 0.06, ry: 0.05, rz: 0.06 }
        ], { resolution: 12, blend: 0.05, noiseAmp: 0.015, seed: 77 }));
        const cornerBoulder = markNamedPart(makeMesh('corner_trail_boulder', boulderGeo, matStone));
        const bx = -Math.min(0.76, bankCenterXZ);
        const bz = Math.min(0.76, bankCenterXZ);
        cornerBoulder.position.set(bx, L.bankTopY - 0.018, bz);
        animGroup.add(cornerBoulder);

        // Glowing trail moss pebbles (subtle accent in nightMode)
        const glowPebGeo = makeSmoothBlob(0.032, { wSeg: 6, hSeg: 5, amp: 0.12, scaleX: 1.1, scaleY: 0.6, scaleZ: 1.0, seed: 31 });
        for (let i = 0; i < 3; i++) {
            const ang = i * 2.1 + 0.4;
            const gp = makeMesh(`glow_moss_pebble_${i + 1}`, glowPebGeo, matGlow, false);
            gp.position.set(bx + Math.cos(ang) * 0.16, L.bankTopY + 0.002, bz + Math.sin(ang) * 0.14);
            animGroup.add(gp);
        }
        glowPebGeo.dispose();

        // Clustered vinyl wildflowers on grass banks
        const stemGeo = new THREE.CylinderGeometry(0.007, 0.009, 0.09, 6);
        const budGeo = makeSmoothBlob(0.028, { wSeg: 7, hSeg: 5, amp: 0.12, scaleX: 1.15, scaleY: 0.65, scaleZ: 1.15, seed: 19 });
        const flowerSpots = [
            [0.68, 0.64], [0.76, 0.58], [-0.66, -0.68], [-0.74, -0.60], [0.64, -0.78]
        ];
        for (let i = 0; i < flowerSpots.length; i++) {
            const [fx, fz] = flowerSpots[i];
            const stem = makeMesh(`wildflower_stem_${i + 1}`, stemGeo, matGrass, false);
            stem.position.set(fx, L.bankTopY + 0.032, fz);
            stem.rotation.z = (rand() - 0.5) * 0.22;
            animGroup.add(stem);

            const bud = makeMesh(`wildflower_bud_${i + 1}`, budGeo, matFlower, false);
            bud.position.set(fx, L.bankTopY + 0.082, fz);
            animGroup.add(bud);
        }
        stemGeo.dispose();
        budGeo.dispose();
    }

    // 5. Hero Asymmetric Corner Trail Waypost & Hanging Iron Lantern
    let waypostGroup = null;
    if (hasWaypost) {
        waypostGroup = makeGroup('trail_waypost_group');
        const wx = Math.min(0.74, bankCenterXZ);
        const wz = -Math.min(0.74, bankCenterXZ);
        waypostGroup.position.set(wx, L.bankTopY - 0.016, wz);
        animGroup.add(waypostGroup);

        const wpBase = markNamedPart(makeMesh(
            'waypost_stone_plinth',
            bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.11, 0.22, 0.022, { segments: 2, smoothness: 2.3, taper: 0.88 })),
            matStone
        ));
        wpBase.position.set(0, 0.055, 0);
        waypostGroup.add(wpBase);

        const wpPost = markNamedPart(makeMesh(
            'waypost_timber_post',
            bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postW, 0.014, { segments: 2, smoothness: 2.4, taper: 0.88 })),
            matWood
        ));
        wpPost.position.set(0, 0.08 + L.postH * 0.5, 0);
        waypostGroup.add(wpPost);

        const wpBand = makeMesh(
            'waypost_iron_collar',
            bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.018, 0.048, L.postW + 0.018, 0.008, { segments: 1, smoothness: 2.5 })),
            matIron
        );
        wpBand.position.set(0, 0.26, 0);
        waypostGroup.add(wpBand);

        const capGeo = makeLatheProfile([
            [0, 0], [0.068, 0], [0.074, 0.022], [0.052, 0.052], [0.024, 0.082], [0, 0.095]
        ], 8);
        const wpCap = markNamedPart(makeMesh('waypost_finial_cap', capGeo, matWoodDark));
        wpCap.position.set(0, 0.08 + L.postH - 0.012, 0);
        waypostGroup.add(wpCap);

        // Directional wooden arrow signboards
        const bladeShape = [
            [-0.24, -0.068], [0.16, -0.068], [0.25, 0], [0.16, 0.068], [-0.24, 0.068]
        ];
        const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladeShape, 0.028, 0.006, {
            axis: 'z', cornerRadius: 0.010, cornerSegments: 2, bevelSegments: 2
        }));

        const blade1 = markNamedPart(makeMesh('waypost_sign_blade_1', bladeGeo, matWood));
        blade1.position.set(-0.08, 0.80, 0.056);
        blade1.rotation.y = 0.22;
        waypostGroup.add(blade1);

        mountSurfaceDecal('waypost_sign_decal_1', blade1, signDecalMat, [0.36, 0.11], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const blade2 = markNamedPart(makeMesh('waypost_sign_blade_2', bladeGeo, matWoodDark));
        blade2.position.set(0.06, 0.64, -0.056);
        blade2.rotation.y = Math.PI * 0.5 + 0.18;
        waypostGroup.add(blade2);
        bladeGeo.dispose();

        // Iron mounting bolt rivets
        const rivetGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.022, 6);
        rivetGeo.rotateX(Math.PI * 0.5);
        const bolt1 = makeMesh('waypost_bolt_1', rivetGeo, matIron);
        bolt1.position.set(0, 0.80, 0.072);
        waypostGroup.add(bolt1);
        const bolt2 = makeMesh('waypost_bolt_2', rivetGeo, matIron);
        bolt2.position.set(0, 0.64, -0.072);
        waypostGroup.add(bolt2);
        rivetGeo.dispose();

        // Forged iron lantern bracket & hanging lantern (embedded bridges, zero floating)
        const bracketY = 0.94;
        const lanX = -0.24;
        const lanZ = 0.16;
        makeStrutBetween('waypost_lantern_arm', [0, bracketY, 0], [lanX, bracketY + 0.03, lanZ], [0.014, 0.011], matIron, {
            embedA: 0.025, embedB: 0.012, radialSeg: 6, parent: waypostGroup
        });
        makeStrutBetween('waypost_lantern_brace', [0, bracketY - 0.16, 0], [lanX * 0.58, bracketY + 0.01, lanZ * 0.58], [0.011, 0.010], matIron, {
            embedA: 0.025, embedB: 0.015, radialSeg: 6, parent: waypostGroup
        });
        makeStrutBetween('waypost_lantern_chain', [lanX, bracketY + 0.02, lanZ], [lanX, bracketY - 0.08, lanZ], [0.008, 0.008], matIron, {
            embedA: 0.012, embedB: 0.016, radialSeg: 6, parent: waypostGroup
        });

        const lanCenterY = bracketY - 0.16;
        const lanCapGeo = makeLatheProfile([
            [0, 0], [0.086, 0], [0.076, 0.026], [0.032, 0.065], [0, 0.078]
        ], 8);
        const lanCap = markNamedPart(makeMesh('lantern_iron_cap', lanCapGeo, matIron));
        lanCap.position.set(lanX, lanCenterY + 0.052, lanZ);
        waypostGroup.add(lanCap);

        const lanBaseGeo = makeLatheProfile([
            [0, -0.036], [0.024, -0.030], [0.068, -0.012], [0.076, 0.012], [0, 0.012]
        ], 8);
        const lanBase = makeMesh('lantern_iron_base', lanBaseGeo, matIron);
        lanBase.position.set(lanX, lanCenterY - 0.056, lanZ);
        waypostGroup.add(lanBase);

        const lanGlass = markNamedPart(makeMesh(
            'lantern_glass_housing',
            makeRoundedBox(0.112, 0.118, 0.112, 0.018, { segments: 1, smoothness: 2.4 }),
            matGlass,
            false
        ));
        lanGlass.position.set(lanX, lanCenterY, lanZ);
        waypostGroup.add(lanGlass);

        const lanCore = markNamedPart(makeMesh(
            'lantern_ember_core',
            makeSmoothBlob(0.036, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.9, scaleY: 1.25, scaleZ: 0.9, seed: 5 }),
            matGlow,
            false
        ));
        lanCore.position.set(lanX, lanCenterY, lanZ);
        waypostGroup.add(lanCore);
    }

    // 6. Standard Modular Terrain Sockets & Colliders
    addSocket('entry_port', animGroup, [0, L.pathTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    if (hasNorthArm) {
        addSocket('exit_port', animGroup, [0, L.pathTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });
    }
    if (hasEastArm) {
        addSocket('snap_left', animGroup, [L.halfSnap, L.pathTopY, 0], [0, Math.PI * 0.5, 0], { accepts: ['road_port'] });
    }
    if (hasWestArm) {
        addSocket('snap_right', animGroup, [-L.halfSnap, L.pathTopY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['road_port'] });
    }
    addSocket('tile_center', animGroup, [0, L.hubTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(earthBase, { name: 'col_terrain_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (waypostGroup) {
        addAutoCollider(waypostGroup, { name: 'col_trail_waypost', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}