// Asset: studded_iron_dungeon_door | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m grid-locked dungeon doorway with hollow recessed vestibule, articulated oak-and-iron studded door leaf,
// forged hinge knuckles, optional barred spy-grille + iron cage torch sconces, and front/back ashlar storytelling.

export const meta = {
    id: 'studded_iron_dungeon_door',
    name: 'Studded Iron Dungeon Door',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall', 'dungeon_door'],
    sceneTags: ['dungeon', 'door', 'iron', 'studded', 'modular', 'medieval', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forged_iron', options: ['forged_iron', 'rust_catacomb', 'obsidian_vault'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        studRows: { type: 'number', group: 'structure', default: 4, min: 2, max: 5, step: 1 },
        hasSpyGrilleAndTorches: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Forged Iron Keep Door',
            values: { colorway: 'forged_iron', accentColor: '', wallHeight: 3.0, studRows: 4, hasSpyGrilleAndTorches: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Cellar Door',
            values: { colorway: 'forged_iron', accentColor: '', wallHeight: 2.6, studRows: 2, hasSpyGrilleAndTorches: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Open Obsidian Vault',
            values: { colorway: 'obsidian_vault', accentColor: '', wallHeight: 3.4, studRows: 5, hasSpyGrilleAndTorches: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Crypt Night',
            values: { colorway: 'obsidian_vault', accentColor: '#FF9E2C', wallHeight: 3.0, studRows: 3, hasSpyGrilleAndTorches: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Rusted Catacomb Heavy',
            values: { colorway: 'rust_catacomb', accentColor: '#00E5FF', wallHeight: 3.2, studRows: 5, hasSpyGrilleAndTorches: false, openAmount: 0.4, nightMode: false }
        }
    },
    relatedAssets: ['dungeon_iron_portcullis_wall', 'dungeon_stone_corridor_wall', 'dungeon_wall_torch_sconce', 'ironbound_dungeon_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forged_iron', 'rust_catacomb', 'obsidian_vault'], 'forged_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const studRows = clampInt(options.studRows, 2, 5, 4);
    const hasSpyGrilleAndTorches = options.hasSpyGrilleAndTorches !== undefined ? Boolean(options.hasSpyGrilleAndTorches) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, studRows, hasSpyGrilleAndTorches, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        forged_iron: {
            stone: '#6B727E', trim: '#4C535F', wood: '#5C3A22',
            iron: '#343A43', stud: '#586270', brass: '#C99848', glow: '#FF9E2C'
        },
        rust_catacomb: {
            stone: '#6E6860', trim: '#504A43', wood: '#4D3321',
            iron: '#4A362C', stud: '#6B4E3D', brass: '#B68344', glow: '#FF7B29'
        },
        obsidian_vault: {
            stone: '#424752', trim: '#2E323B', wood: '#382B26',
            iron: '#252A33', stud: '#6D7A8E', brass: '#D4A24C', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.forged_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.44,
        corniceH: 0.22,
        sillH: 0.05,
        doorW: 1.12,
        doorH: 2.04,
        leafD: 0.072,
        studRows,
        hasSpyGrilleAndTorches: hasSpyGrilleAndTorches ? 1 : 0,
        smooth: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_dungeon_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02,
        weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_dungeon_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matOak = makeMat('mat_door_oak', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03,
        weathering: 'subtle'
    });
    const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88,
        weathering: 'subtle'
    });
    const matStud = makeMat('mat_iron_stud', 'metal_hardware', {
        color: pal.stud, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_brass_lock', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_ember_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matWardDecal = makeCanvasDecal('mat_ward_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.fillStyle = '#252A33';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.10);
        ctx.lineTo(w * 0.84, h * 0.26);
        ctx.lineTo(w * 0.78, h * 0.68);
        ctx.lineTo(w * 0.5, h * 0.90);
        ctx.lineTo(w * 0.22, h * 0.68);
        ctx.lineTo(w * 0.16, h * 0.26);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = '#9AA6B8';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.24);
        ctx.lineTo(w * 0.5, h * 0.74);
        ctx.moveTo(w * 0.32, h * 0.44);
        ctx.lineTo(w * 0.68, h * 0.44);
        ctx.stroke();

        ctx.fillStyle = '#E6C27A';
        ctx.font = 'bold 34px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('IV', w * 0.5, h * 0.62, w * 0.44);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.40, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dungeon_stone) matByName.mat_dungeon_stone.color.set(p.stone);
        if (matByName.mat_dungeon_trim) matByName.mat_dungeon_trim.color.set(p.trim);
        if (matByName.mat_door_oak) matByName.mat_door_oak.color.set(p.wood);
        if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
        if (matByName.mat_iron_stud) matByName.mat_iron_stud.color.set(p.stud);
        if (matByName.mat_brass_lock) matByName.mat_brass_lock.color.set(p.brass);
        if (matByName.mat_ember_glow) {
            matByName.mat_ember_glow.color.set(g);
            setDayEmissive(matByName.mat_ember_glow, g, 0.35);
            setNightEmissive(matByName.mat_ember_glow, g, 1.55);
        }
    });

    // ---- 1. 2.000m Grid-Locked Masonry Frame (Flat Mating Faces at x = ±1.000m) ----
    const sidePierW = (L.wallW - L.doorW) * 0.5;
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(sidePierW - 0.012, L.dadoH, L.wallD + 0.044, 0.012, 1, 2.5);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145, L.doorH + 0.08, L.wallD + 0.068, 0.014, 1, 2.5));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.09, L.wallD + 0.088, 0.012, 1, 2.5));

    const pierNodes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);
        pierNodes.push(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(sgn * (L.doorW * 0.5 + 0.0725), (L.doorH + 0.08) * 0.5, 0);
        animGroup.add(pilaster);

        const cap = makeMesh(`wall_pilaster_cap_${tag}`, capGeo, matTrim);
        cap.position.set(sgn * (L.doorW * 0.5 + 0.0725), L.doorH + 0.085, 0);
        animGroup.add(cap);

        // Back-face dungeon chain ring for back_34 storytelling
        const backPlate = makeMesh(`back_shackle_plate_${tag}`, makeRoundedBox(0.085, 0.085, 0.022, 0.008, 1, 2.4), matIron);
        backPlate.position.set(sgn * 0.78, 1.38, -L.wallD * 0.5 - 0.006);
        const rShackle = 0.044;
        const backRingGeo = new THREE.TorusGeometry(rShackle, 0.010, 6, 12);
        const backRing = makeMesh(`back_shackle_ring_${tag}`, backRingGeo, matStud);
        backRing.position.set(sgn * 0.78, 1.34, -L.wallD * 0.5 - 0.026);
        backRing.rotation.x = 0.22;
        animGroup.add(backPlate, backRing);
        backRingGeo.dispose();
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    capGeo.dispose();

    const headerH = pierH - L.doorH;
    const headerMesh = markNamedPart(makeMesh('wall_header', makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matStone));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const lintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.26, 0.16, L.wallD + 0.082, 0.014, 1, 2.5));
    const lintelMesh = markNamedPart(makeMesh('wall_door_lintel', lintelGeo, matTrim));
    lintelMesh.position.set(0, L.doorH + 0.08, 0);
    animGroup.add(lintelMesh);
    lintelGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.12, 0.15], [0.12, 0.15], [0.082, -0.14], [-0.082, -0.14]],
        L.wallD + 0.105, 0.012, { axis: 'z', cornerRadius: 0.012 }
    ));
    const keystone = markNamedPart(makeMesh('wall_arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.doorH + 0.10, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.096, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    // Sub-cornice dentil corbels on both +Z and -Z (strictly inset |x| <= 0.88m)
    const dentilGeo = makeRoundedBox(0.11, 0.075, 0.055, 0.008, 1, 2.4);
    for (const faceZ of [-1, 1]) {
        const fTag = faceZ > 0 ? 'f' : 'b';
        for (let di = 0; di < 6; di++) {
            const dx = -0.82 + di * 0.328;
            const dentil = makeMesh(`wall_dentil_${fTag}_${di + 1}`, dentilGeo, matTrim);
            dentil.position.set(dx, pierH - 0.038, faceZ * (L.wallD * 0.5 + 0.022));
            animGroup.add(dentil);
        }
    }
    dentilGeo.dispose();

    // Seed-driven protruding ashlar stones (front & back, strictly inboard of x = ±0.92m)
    const ashlarSpecs = [
        [-0.80, 0.78, 1], [0.79, 1.12, 1], [-0.78, 1.48, 1], [0.80, 2.18, 1],
        [-0.79, 0.92, -1], [0.78, 1.66, -1], [-0.80, 2.10, -1], [0.42, L.doorH + headerH * 0.56, 1], [-0.42, L.doorH + headerH * 0.56, -1]
    ];
    const ashlarGeo = makeRoundedBox(0.22, 0.13, 0.026, 0.008, 1, 2.4);
    for (let ai = 0; ai < ashlarSpecs.length; ai++) {
        const [ax, ay, azDir] = ashlarSpecs[ai];
        if (ay > pierH - 0.14) continue;
        const ashlar = makeMesh(`wall_ashlar_${ai + 1}`, ashlarGeo, matTrim);
        ashlar.position.set(ax, ay, azDir * (L.wallD * 0.5 + 0.008));
        ashlar.rotation.z = (rand() - 0.5) * 0.035;
        animGroup.add(ashlar);
    }
    ashlarGeo.dispose();

    // Stone threshold sill & true hollow recessed vestibule (BLIND_SEALED_DOOR safe)
    const sillMesh = markNamedPart(makeMesh('door_threshold_sill', makeRoundedBox(L.doorW + 0.08, L.sillH, L.wallD + 0.08, 0.010, 1, 2.5), matTrim));
    sillMesh.position.set(0, L.sillH * 0.5, 0);
    animGroup.add(sillMesh);

    const vestibuleH = L.doorH - L.sillH;
    const vestibule = markNamedPart(makeMesh('door_vestibule', makeRecessedPanel(L.doorW - 0.01, vestibuleH, 0.24, 0.062, 0.20, 0.008), matTrim));
    vestibule.position.set(0, L.sillH + vestibuleH * 0.5, -0.045);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    // ---- 2. Articulated Studded Iron Dungeon Door (Zeroed Rest Pose Hinge) ----
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5 + 0.04, L.sillH, L.wallD * 0.5 - 0.036], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

    const leafW = L.doorW - 0.08;
    const leafH = vestibuleH - 0.025;
    const plankCount = 5;
    const plankW = (leafW - 0.02) / plankCount;
    const plankGeo = makeRoundedBox(plankW - 0.004, leafH - 0.012, L.leafD, 0.008, 1, 2.5);
    for (let pi = 0; pi < plankCount; pi++) {
        const px = 0.01 + plankW * (pi + 0.5);
        const plank = makeMesh(`door_oak_plank_${pi + 1}`, plankGeo, matOak);
        plank.position.set(px, leafH * 0.5, (pi % 2 === 0 ? 0.0015 : -0.0015));
        doorOff.add(plank);
    }
    plankGeo.dispose();

    // Heavy forged iron perimeter frame (front + back wrap, zero Z-fighting)
    const frameThick = 0.072;
    const frameD = L.leafD + 0.018;
    const vFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameThick, leafH, frameD, 0.010, 1, 2.6));
    const hFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW - frameThick * 2 + 0.01, frameThick, frameD + 0.006, 0.010, 1, 2.6));

    const frameL = markNamedPart(makeMesh('door_iron_frame_l', vFrameGeo, matIron));
    frameL.position.set(frameThick * 0.5, leafH * 0.5, 0);
    const frameR = markNamedPart(makeMesh('door_iron_frame_r', vFrameGeo, matIron));
    frameR.position.set(leafW - frameThick * 0.5, leafH * 0.5, 0);
    const frameTop = makeMesh('door_iron_frame_top', hFrameGeo, matIron);
    frameTop.position.set(leafW * 0.5, leafH - frameThick * 0.5, 0);
    const frameBot = makeMesh('door_iron_frame_bot', hFrameGeo, matIron);
    frameBot.position.set(leafW * 0.5, frameThick * 0.5, 0);
    doorOff.add(frameL, frameR, frameTop, frameBot);
    vFrameGeo.dispose();
    hFrameGeo.dispose();

    // 3 heavy forged iron horizontal cross-straps with Gothic spear tips + hinge barrel knuckles
    const strapYs = [leafH * 0.19, leafH * 0.50, leafH * 0.84];
    const strapPts = [
        [0.0, -0.044], [leafW * 0.80, -0.044], [leafW * 0.90, -0.024],
        [leafW * 0.95, 0.0], [leafW * 0.90, 0.024], [leafW * 0.80, 0.044], [0.0, 0.044]
    ];
    const strapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(strapPts, L.leafD + 0.026, 0.007, { axis: 'z', cornerRadius: 0.006 }));
    const rKnuckle = 0.026;
    const knuckleGeo = makeLatheProfile([
        [0, -0.068], [rKnuckle * 0.85, -0.068], [rKnuckle, -0.052],
        [rKnuckle, 0.052], [rKnuckle * 0.85, 0.068], [0, 0.068]
    ], 10);

    for (let si = 0; si < strapYs.length; si++) {
        const sy = strapYs[si];
        const strap = markNamedPart(makeMesh(`door_iron_strap_${si + 1}`, strapGeo, matIron));
        strap.position.set(0.012, sy, 0);
        doorOff.add(strap);

        const knuckle = makeMesh(`door_hinge_knuckle_${si + 1}`, knuckleGeo, matStud);
        knuckle.position.set(0, sy, 0.012);
        doorOff.add(knuckle);
    }
    strapGeo.dispose();
    knuckleGeo.dispose();

    // Chunky 1.5x faceted pyramidal iron studs (front AND back faces, controlled by studRows knob)
    const rStud = 0.024;
    const studGeo = makeFaceted(new THREE.OctahedronGeometry(rStud, 0));
    studGeo.scale(1.0, 1.0, 0.62);
    const studCols = [leafW * 0.18, leafW * 0.39, leafW * 0.61, leafW * 0.82];
    const studMinY = leafH * 0.12;
    const studMaxY = leafH * 0.90;
    const grilleCenterY = leafH * 0.70;

    let studIdx = 0;
    for (let r = 0; r < L.studRows; r++) {
        const t = L.studRows === 1 ? 0.5 : r / (L.studRows - 1);
        const sy = studMinY + t * (studMaxY - studMinY);
        for (let c = 0; c < studCols.length; c++) {
            const sx = studCols[c];
            // Clear center spy-grille zone when spy-grille is active
            if (hasSpyGrilleAndTorches && Math.abs(sx - leafW * 0.5) < 0.16 && Math.abs(sy - grilleCenterY) < 0.16) continue;
            // Clear center crest plate zone
            if (Math.abs(sx - leafW * 0.5) < 0.13 && Math.abs(sy - strapYs[1]) < 0.11) continue;

            for (const fz of [-1, 1]) {
                studIdx += 1;
                const stud = makeMesh(`door_iron_stud_${studIdx}`, studGeo, matStud);
                stud.position.set(sx, sy, fz * (L.leafD * 0.5 + 0.012));
                doorOff.add(stud);
            }
        }
    }
    // 4 heavy corner frame rivets on front & back
    const cornerStuds = [
        [frameThick * 0.5, frameThick * 0.5],
        [leafW - frameThick * 0.5, frameThick * 0.5],
        [frameThick * 0.5, leafH - frameThick * 0.5],
        [leafW - frameThick * 0.5, leafH - frameThick * 0.5]
    ];
    for (let ci = 0; ci < cornerStuds.length; ci++) {
        const [cx, cy] = cornerStuds[ci];
        for (const fz of [-1, 1]) {
            const cStud = makeMesh(`door_corner_rivet_${ci + 1}_${fz > 0 ? 'f' : 'b'}`, studGeo, matBrass);
            cStud.position.set(cx, cy, fz * (frameD * 0.5 + 0.008));
            doorOff.add(cStud);
        }
    }
    studGeo.dispose();

    // Center foundry ward shield plate + canvas decal (always unobstructed on mid strap)
    const crestPlate = markNamedPart(makeMesh('door_ward_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.19, 0.21, 0.022, 0.010, 1, 2.5)), matIron));
    crestPlate.position.set(leafW * 0.5, strapYs[1], L.leafD * 0.5 + 0.014);
    doorOff.add(crestPlate);
    mountSurfaceDecal('door_ward_crest_decal', crestPlate, matWardDecal, [0.15, 0.17], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: doorOff
    });

    // Heavy iron ring pull + brass lock escutcheon + glowing arcane lock rune
    const latchX = leafW * 0.82;
    const latchY = leafH * 0.44;
    const escutcheonPts = [
        [-0.055, 0.11], [0.055, 0.11], [0.062, 0.02], [0.044, -0.12], [-0.044, -0.12], [-0.062, 0.02]
    ];
    const escGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(escutcheonPts, 0.022, 0.005, { axis: 'z', cornerRadius: 0.006 }));
    const rBoss = 0.030;
    const bossGeo = makeLatheProfile([
        [0, 0], [rBoss, 0], [rBoss * 0.9, 0.018], [rBoss * 0.45, 0.032], [0, 0.036]
    ], 12);
    const rRing = 0.064;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.013, 8, 16);

    for (const fz of [-1, 1]) {
        const tag = fz > 0 ? 'f' : 'b';
        const esc = markNamedPart(makeMesh(`door_lock_escutcheon_${tag}`, escGeo, matIron));
        esc.position.set(latchX, latchY, fz * (L.leafD * 0.5 + 0.012));
        doorOff.add(esc);

        const boss = makeMesh(`door_ring_boss_${tag}`, bossGeo, matBrass);
        boss.rotation.x = fz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        boss.position.set(latchX, latchY + 0.032, fz * (L.leafD * 0.5 + 0.020));
        doorOff.add(boss);

        const ring = markNamedPart(makeMesh(`door_handle_ring_${tag}`, ringGeo, matStud));
        ring.position.set(latchX, latchY - 0.028, fz * (L.leafD * 0.5 + 0.048));
        ring.rotation.x = fz * 0.16;
        doorOff.add(ring);
    }
    escGeo.dispose();
    bossGeo.dispose();
    ringGeo.dispose();

    const lockRuneGeo = makeFaceted(new THREE.OctahedronGeometry(0.020, 0));
    lockRuneGeo.scale(0.85, 1.25, 0.55);
    const lockRune = markNamedPart(makeMesh('door_lock_rune', lockRuneGeo, matGlow, false));
    lockRune.position.set(latchX, latchY - 0.075, L.leafD * 0.5 + 0.026);
    doorOff.add(lockRune);
    lockRuneGeo.dispose();

    // ---- 3. Optional Barred Spy-Grille & Twin Iron Cage Torch Sconces ----
    if (hasSpyGrilleAndTorches) {
        const grilleW = 0.25;
        const grilleH = 0.22;
        const grilleFrame = markNamedPart(makeMesh('door_spy_grille_frame', makeRecessedPanel(grilleW, grilleH, L.leafD + 0.032, 0.034, 0.036, 0.006), matIron));
        grilleFrame.position.set(leafW * 0.5, grilleCenterY, 0);
        doorOff.add(grilleFrame);

        const rBar = 0.009;
        const vBarGeo = new THREE.CylinderGeometry(rBar, rBar, grilleH - 0.04, 8);
        for (const [bi, bx] of [[1, -0.052], [2, 0.0], [3, 0.052]]) {
            const bar = makeMesh(`door_grille_bar_${bi}`, vBarGeo, matStud);
            bar.position.set(leafW * 0.5 + bx, grilleCenterY, 0.022);
            doorOff.add(bar);
        }
        vBarGeo.dispose();

        const hBarGeo = new THREE.CylinderGeometry(rBar * 0.9, rBar * 0.9, grilleW - 0.04, 8);
        const hBar = makeMesh('door_grille_crossbar', hBarGeo, matStud);
        hBar.rotation.z = Math.PI * 0.5;
        hBar.position.set(leafW * 0.5, grilleCenterY, 0.012);
        doorOff.add(hBar);
        hBarGeo.dispose();

        // Twin iron cage sconces mounted on front piers (strictly inside |x| <= 0.86m)
        const sconceBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082, 0.22, 0.026, 0.008, 1, 2.5));
        const rCup = 0.068;
        const cupGeo = makeLatheProfile([
            [0, -0.055], [rCup * 0.42, -0.055], [rCup * 0.72, -0.018],
            [rCup, 0.048], [rCup * 0.82, 0.048], [rCup * 0.58, -0.010], [0, -0.010]
        ], 10);
        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.052, 0));
        emberGeo.scale(0.88, 1.38, 0.88);
        const cageRingGeo = new THREE.TorusGeometry(0.064, 0.008, 6, 12);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * 0.78;
            const sy = 1.72;
            const frontZ = L.wallD * 0.5;

            const backPlate = markNamedPart(makeMesh(`sconce_plate_${tag}`, sconceBackGeo, matIron));
            backPlate.position.set(sx, sy, frontZ + 0.008);
            animGroup.add(backPlate);

            makeStrutBetween(
                `sconce_arm_${tag}`,
                [sx, sy - 0.06, frontZ - 0.01],
                [sx, sy + 0.02, frontZ + 0.13],
                [0.014, 0.012], matIron, { embed: 0.012, radialSeg: 8, parent: animGroup }
            );

            const cup = markNamedPart(makeMesh(`sconce_brazier_${tag}`, cupGeo, matIron));
            cup.position.set(sx, sy + 0.06, frontZ + 0.13);
            animGroup.add(cup);

            const cageRing = makeMesh(`sconce_ring_${tag}`, cageRingGeo, matBrass);
            cageRing.rotation.x = Math.PI * 0.5;
            cageRing.position.set(sx, sy + 0.105, frontZ + 0.13);
            animGroup.add(cageRing);

            const ember = markNamedPart(makeMesh(`sconce_flame_${tag}`, emberGeo, matGlow, false));
            ember.position.set(sx, sy + 0.145, frontZ + 0.13);
            animGroup.add(ember);
        }
        sconceBackGeo.dispose();
        cupGeo.dispose();
        emberGeo.dispose();
        cageRingGeo.dispose();
    }

    // ---- 4. Modular 2.000m Snap Sockets & Pass-Through Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.doorH + 0.34, L.wallD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pierNodes[0], { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierNodes[1], { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorOff, { name: 'col_door_leaf', type: 'box', parentNode: doorOff, layer: 'architecture' });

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