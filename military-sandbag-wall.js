// Asset: military_sandbag_wall | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m tactical sandbag barricade with running-bond burlap courses, steel bracing, concertina wire, and rear cover gear.
export const meta = {
    id: 'military_sandbag_wall',
    name: 'Military Sandbag Wall',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tactical_cover', 'tiling_wall'],
    sceneTags: ['military', 'sandbag', 'wall', 'barricade', 'fortification', 'modular', 'cover'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_field', options: ['olive_field', 'desert_tan', 'urban_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bagRows: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        hasBarbedWire: { type: 'boolean', group: 'structure', default: true },
        hasTacticalGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Field Outpost Barricade', values: { colorway: 'olive_field', accentColor: '', bagRows: 6, hasBarbedWire: true, hasTacticalGear: true, nightMode: false } },
        compact_min: { label: 'Low Bare Sandbag Berm', values: { colorway: 'olive_field', accentColor: '', bagRows: 4, hasBarbedWire: false, hasTacticalGear: false, nightMode: false } },
        grand_max: { label: 'Tall Desert Bastion Wall', values: { colorway: 'desert_tan', accentColor: '', bagRows: 8, hasBarbedWire: true, hasTacticalGear: true, nightMode: false } },
        night_or_state: { label: 'Night Checkpoint Beacon', values: { colorway: 'urban_slate', accentColor: '#FF9E2C', bagRows: 7, hasBarbedWire: true, hasTacticalGear: true, nightMode: true } },
        alt_silhouette: { label: 'Wire-Topped Trench Wall', values: { colorway: 'desert_tan', accentColor: '#E8A838', bagRows: 5, hasBarbedWire: true, hasTacticalGear: false, nightMode: false } }
    },
    relatedAssets: ['military_barbed_wire_fence', 'military_ammo_supply_crate', 'military_checkpoint_barrier', 'military_watchtower_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_field', 'desert_tan', 'urban_slate'], 'olive_field');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bagRows = clampInt(options.bagRows, 4, 8, 6);
    const hasBarbedWire = options.hasBarbedWire !== undefined ? Boolean(options.hasBarbedWire) : true;
    const hasTacticalGear = options.hasTacticalGear !== undefined ? Boolean(options.hasTacticalGear) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, bagRows, hasBarbedWire, hasTacticalGear, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_field: {
            burlapA: '#A89674', burlapB: '#948362', tie: '#6C5D43',
            plinth: '#6E747C', wood: '#7E5A38', steel: '#3D444C',
            crate: '#4A5B43', brass: '#C99B49', accent: '#FF9E2C', decalBg: '#3A4338'
        },
        desert_tan: {
            burlapA: '#D1BA92', burlapB: '#BEAA80', tie: '#8C7654',
            plinth: '#9A8E7A', wood: '#8E6A44', steel: '#4D4B47',
            crate: '#947E58', brass: '#D4A24C', accent: '#FF8C24', decalBg: '#6B5C43'
        },
        urban_slate: {
            burlapA: '#8D918E', burlapB: '#7A7F7D', tie: '#54585A',
            plinth: '#5B626B', wood: '#66503D', steel: '#343B44',
            crate: '#444E58', brass: '#C49A4B', accent: '#00E5FF', decalBg: '#2F363E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_field;
    const beaconHex = resolveHex(accentColor, pal.accent);

    const rowH = 0.168;
    const rowStepY = 0.152;
    const plinthH = 0.11;
    const parapetTopY = plinthH - 0.014 + (bagRows - 1) * rowStepY + rowH;
    const wireClearH = hasBarbedWire ? 0.42 : 0.0;

    const L = strictLayout({
        wallW: 2.0,
        plinthH,
        plinthD: 0.78,
        bagRows,
        rowH,
        rowStepY,
        baseBagD: 0.56,
        topBagD: 0.42,
        parapetTopY,
        wallH: parapetTopY + wireClearH,
        postH: parapetTopY + 0.04,
        rPost: 0.028,
        rWire: 0.008,
        rBeacon: 0.042,
        crateW: 0.54,
        crateH: 0.28,
        crateD: 0.28
    });

    const weatherOpt = roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset;
    const matBurlapA = makeMat('mat_sandbag_a', 'cloth_accent', {
        color: pal.burlapA, roughness: 0.90, metalness: 0.01,
        microTexture: true, microKind: 'woven_basket', normalScale: 0.85,
        weathering: weatherOpt, aoYRange: [0, L.wallH]
    });
    const matBurlapB = makeMat('mat_sandbag_b', 'cloth_accent', {
        color: pal.burlapB, roughness: 0.87, metalness: 0.01,
        microTexture: true, microKind: 'cloth_fold', normalScale: 0.75,
        weathering: weatherOpt, aoYRange: [0, L.wallH]
    });
    const matTie = makeMat('mat_sandbag_tie', 'secondary_trim', {
        color: pal.tie, roughness: 0.82, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matPlinth = makeMat('mat_base_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.02,
        weathering: weatherOpt, aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_timber_brace', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        weathering: weatherOpt, aoYRange: [0, L.wallH]
    });
    const matSteel = makeMat('mat_steel_frame', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        weathering: weatherOpt
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matCrate = makeMat('mat_ammo_crate', 'primary_surface', {
        color: pal.crate, roughness: 0.48, metalness: 0.14,
        microTexture: true, microKind: 'panel_lines', normalScale: 0.5,
        weathering: weatherOpt
    });
    const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
        color: '#C8E6F5', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.25,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_stencil_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.decalBg;
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#E5B94B';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#E5B94B';
        for (let sx = 24; sx < w - 32; sx += 44) {
            ctx.beginPath();
            ctx.moveTo(sx, 24);
            ctx.lineTo(sx + 22, 24);
            ctx.lineTo(sx + 8, 56);
            ctx.lineTo(sx - 14, 56);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2EAD3';
        ctx.font = 'bold 52px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SECTOR 04', w * 0.5, h * 0.52, w - 84);
        ctx.fillStyle = '#E5B94B';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('TACTICAL COVER', w * 0.5, h * 0.78, w - 96);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.08 });

    const matCrateDecal = makeCanvasDecal('mat_crate_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E5D39E';
        ctx.lineWidth = 8;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#E5D39E';
        ctx.font = 'bold 46px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AMMO 5.56', w * 0.5, h * 0.44, w - 72);
        ctx.font = 'bold 26px monospace';
        ctx.fillText('LOT 402-B', w * 0.5, h * 0.74, w - 80);
    }, { width: 256, height: 128, roughness: 0.58, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_field;
        const bHex = rHex(applied.accentColor, p.accent);
        if (matByName.mat_sandbag_a) matByName.mat_sandbag_a.color.set(p.burlapA);
        if (matByName.mat_sandbag_b) matByName.mat_sandbag_b.color.set(p.burlapB);
        if (matByName.mat_sandbag_tie) matByName.mat_sandbag_tie.color.set(p.tie);
        if (matByName.mat_base_plinth) matByName.mat_base_plinth.color.set(p.plinth);
        if (matByName.mat_timber_brace) matByName.mat_timber_brace.color.set(p.wood);
        if (matByName.mat_steel_frame) matByName.mat_steel_frame.color.set(p.steel);
        if (matByName.mat_ammo_crate) matByName.mat_ammo_crate.color.set(p.crate);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_beacon_core) {
            matByName.mat_beacon_core.color.set(bHex);
            setDayEmissive(matByName.mat_beacon_core, bHex, 0.25);
            setNightEmissive(matByName.mat_beacon_core, bHex, 1.65);
        }
    });

    // 1. Primary 2.000m Grid-Locked Base Plinth & Rear Timber Sill
    const plinthGeo = makeRoundedBox(L.wallW, L.plinthH, L.plinthD, 0.014, {
        segments: 1, smoothness: 2.5, flatAxes: ['x']
    });
    const plinthMesh = markNamedPart(makeMesh('wall_base_plinth', plinthGeo, matPlinth));
    plinthMesh.position.set(0, L.plinthH * 0.5, -0.04);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const sillGeo = makeRoundedBox(L.wallW, 0.068, 0.092, 0.010, {
        segments: 1, smoothness: 2.5, flatAxes: ['x']
    });
    const rearSill = markNamedPart(makeMesh('rear_timber_sill', sillGeo, matWood));
    rearSill.position.set(0, L.plinthH + 0.024, -0.34);
    animGroup.add(rearSill);
    sillGeo.dispose();

    // 2. Layered Running-Bond Sandbag Courses (Strict |x| <= 0.992m clamp)
    const tieBandGeo = makeRoundedBox(0.032, L.rowH * 0.86, 0.048, 0.008, 1, 2.3);
    const bagCentersEven = [-0.735, -0.245, 0.245, 0.735];
    const bagSpecsOdd = [
        { x: -0.855, w: 0.255 },
        { x: -0.485, w: 0.455 },
        { x: 0.0, w: 0.475 },
        { x: 0.485, w: 0.455 },
        { x: 0.855, w: 0.255 }
    ];

    for (let r = 0; r < L.bagRows; r++) {
        const t = L.bagRows > 1 ? r / (L.bagRows - 1) : 0;
        const rowY = L.plinthH - 0.014 + r * L.rowStepY + L.rowH * 0.5;
        const rowD = L.baseBagD + (L.topBagD - L.baseBagD) * t;
        const isOdd = r % 2 === 1;
        const specs = isOdd
            ? bagSpecsOdd
            : bagCentersEven.map((bx) => ({ x: bx, w: 0.472 }));

        for (let i = 0; i < specs.length; i++) {
            const spec = specs[i];
            const isEdgeHalf = isOdd && (i === 0 || i === specs.length - 1);
            const jitterZ = (rand() - 0.5) * 0.026;
            const tiltZ = isEdgeHalf ? (rand() - 0.5) * 0.018 : (rand() - 0.5) * 0.042;
            const tiltY = isEdgeHalf ? 0.0 : (rand() - 0.5) * 0.048;
            const bagMat = (r + i) % 2 === 0 ? matBurlapA : matBurlapB;
            const bagGeo = makeRoundedBox(spec.w, L.rowH, rowD, 0.056, {
                segments: 2, smoothness: 2.25, taper: 0.94, taperAnchor: 'bottom'
            });
            const bagMesh = makeMesh(`sandbag_r${r + 1}_b${i + 1}`, bagGeo, bagMat);
            if (r === 0 && i === 0) markNamedPart(bagMesh);
            if (r === L.bagRows - 1 && i === 1) markNamedPart(bagMesh);
            bagMesh.position.set(spec.x, rowY, 0.02 + jitterZ);
            bagMesh.rotation.set((rand() - 0.5) * 0.024, tiltY, tiltZ);
            animGroup.add(bagMesh);
            bagGeo.dispose();

            if (!isEdgeHalf && (r + i) % 2 === 0) {
                const tie = makeMesh(`sandbag_tie_r${r + 1}_b${i + 1}`, tieBandGeo, matTie);
                tie.position.set(spec.x + (i % 2 === 0 ? 0.14 : -0.14), rowY, 0.02 + jitterZ + rowD * 0.46);
                tie.rotation.y = tiltY;
                animGroup.add(tie);
            }
        }
    }
    tieBandGeo.dispose();

    // 3. Structural Steel Retaining Posts, Rear Planks & Diagonal Braces (Back-3/4 Polish)
    const postXs = [-0.68, 0.68];
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2, L.postH, L.rPost * 2.2, 0.008, 1, 2.7));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.7, 0.032, L.rPost * 2.7, 0.006, 1, 2.7));
    for (const [pi, px] of postXs.entries()) {
        const tag = pi === 0 ? 'l' : 'r';
        const post = markNamedPart(makeMesh(`steel_post_${tag}`, postGeo, matSteel));
        post.position.set(px, L.postH * 0.5 + 0.02, -0.24);
        animGroup.add(post);

        const cap = makeMesh(`steel_post_cap_${tag}`, capGeo, matBrass);
        cap.position.set(px, L.postH + 0.03, -0.24);
        animGroup.add(cap);

        makeStrutBetween(
            `rear_brace_strut_${tag}`,
            [px, L.plinthH * 0.6, -0.39],
            [px, L.parapetTopY * 0.72, -0.24],
            [0.018, 0.016],
            matSteel,
            { embed: 0.02, parent: animGroup }
        );
    }
    postGeo.dispose();
    capGeo.dispose();

    const plankCount = Math.max(2, Math.floor(L.bagRows / 2));
    const plankGeo = makeRoundedBox(1.52, 0.105, 0.034, 0.007, 1, 2.5);
    for (let k = 0; k < plankCount; k++) {
        const py = L.plinthH + 0.16 + k * ((L.parapetTopY - L.plinthH - 0.24) / Math.max(1, plankCount - 1));
        const plank = makeMesh(`rear_retaining_plank_${k + 1}`, plankGeo, matWood);
        if (k === 0) markNamedPart(plank);
        plank.position.set(0, py, -0.215);
        animGroup.add(plank);
    }
    plankGeo.dispose();

    // 4. Optional Concertina Barbed Wire Entanglement (Structure Knob 1)
    if (hasBarbedWire) {
        const stakeXs = [-0.68, 0.0, 0.68];
        const stakeBaseY = L.parapetTopY - 0.09;
        const stakeTopY = L.parapetTopY + 0.34;
        for (let si = 0; si < stakeXs.length; si++) {
            const sx = stakeXs[si];
            const stakeA = makeStrutBetween(
                `wire_stake_a_${si + 1}`,
                [sx, stakeBaseY, -0.06],
                [sx, stakeTopY, 0.14],
                [0.015, 0.013],
                matSteel,
                { embed: 0.025, parent: animGroup }
            );
            if (si === 1) markNamedPart(stakeA);
            makeStrutBetween(
                `wire_stake_b_${si + 1}`,
                [sx, stakeBaseY, 0.12],
                [sx, stakeTopY, -0.10],
                [0.015, 0.013],
                matSteel,
                { embed: 0.025, parent: animGroup }
            );
        }

        const turns = 6;
        const samples = 44;
        const coilPointsA = [];
        const coilPointsB = [];
        const coilCenterY = L.parapetTopY + 0.175;
        const rCoil = 0.135;
        for (let j = 0; j <= samples; j++) {
            const u = j / samples;
            const x = -0.92 + u * 1.84;
            const angA = u * turns * Math.PI * 2;
            const angB = angA + Math.PI * 0.85;
            coilPointsA.push([x, coilCenterY + Math.sin(angA) * rCoil, 0.03 + Math.cos(angA) * rCoil * 0.92]);
            coilPointsB.push([x, coilCenterY + 0.02 + Math.sin(angB) * (rCoil * 0.82), 0.01 + Math.cos(angB) * (rCoil * 0.78)]);
        }

        const coilGeoA = makeTaperedTube(coilPointsA, L.rWire, 42, 5, { profile: 'round' });
        const coilMeshA = markNamedPart(makeMesh('barbed_wire_coil_outer', coilGeoA, matSteel));
        animGroup.add(coilMeshA);
        coilGeoA.dispose();

        const coilGeoB = makeTaperedTube(coilPointsB, L.rWire * 0.85, 38, 5, { profile: 'round' });
        const coilMeshB = makeMesh('barbed_wire_coil_inner', coilGeoB, matSteel);
        animGroup.add(coilMeshB);
        coilGeoB.dispose();

        const barbGeo = makeFaceted(new THREE.OctahedronGeometry(0.019, 0));
        for (let bi = 2; bi < samples - 1; bi += 4) {
            const pt = coilPointsA[bi];
            const barb = makeMesh(`wire_barb_${bi}`, barbGeo, matBrass, false);
            barb.position.set(pt[0], pt[1], pt[2]);
            barb.rotation.set(bi * 0.7, bi * 0.5, 0.4);
            animGroup.add(barb);
        }
        barbGeo.dispose();
    }

    // 5. Optional Tactical Cover Gear: Front Stencil Plate, Rear Ammo Crate & Night Beacon (Structure Knob 2)
    if (hasTacticalGear) {
        // Front armored tactical placard with warning stencil decal
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.64, 0.30, 0.036, 0.008, 1, 2.7));
        const frontPlate = markNamedPart(makeMesh('front_tactical_placard', plateGeo, matSteel));
        frontPlate.position.set(0, L.plinthH + 0.24, 0.305);
        animGroup.add(frontPlate);
        plateGeo.dispose();

        mountSurfaceDecal('decal_front_sector', frontPlate, matStencilDecal, [0.58, 0.25], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        const rivetGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.012, 8);
        rivetGeo.rotateX(Math.PI * 0.5);
        for (const [rx, ry] of [[-0.27, 0.11], [0.27, 0.11], [-0.27, -0.11], [0.27, -0.11]]) {
            const rv = makeMesh(`placard_rivet_${rx > 0 ? 'r' : 'l'}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matBrass, false);
            rv.position.set(rx, L.plinthH + 0.24 + ry, 0.324);
            animGroup.add(rv);
        }
        rivetGeo.dispose();

        // Seated rear military ammo crate (embedded into plinth + clear of rear planks)
        const crateX = -0.34;
        const crateZ = -0.35;
        const crateY = L.plinthH - 0.008 + L.crateH * 0.5;
        const crateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crateW, L.crateH, L.crateD, 0.014, 1, 2.6));
        const ammoCrate = markNamedPart(makeMesh('rear_ammo_crate', crateGeo, matCrate));
        ammoCrate.position.set(crateX, crateY, crateZ);
        animGroup.add(ammoCrate);
        crateGeo.dispose();

        const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crateW + 0.024, 0.044, L.crateD + 0.024, 0.010, 1, 2.7));
        const crateLid = makeMesh('rear_ammo_crate_lid', lidGeo, matSteel);
        crateLid.position.set(crateX, crateY + L.crateH * 0.5 - 0.012, crateZ);
        animGroup.add(crateLid);
        lidGeo.dispose();

        const latchGeo = makeRoundedBox(0.036, 0.068, 0.022, 0.005, 1, 2.6);
        for (const lx of [-0.15, 0.15]) {
            const latch = makeMesh(`ammo_crate_latch_${lx < 0 ? 'l' : 'r'}`, latchGeo, matBrass);
            latch.position.set(crateX + lx, crateY + 0.055, crateZ - L.crateD * 0.5 - 0.008);
            animGroup.add(latch);
        }
        latchGeo.dispose();

        mountSurfaceDecal('decal_crate_ammo', ammoCrate, matCrateDecal, [0.42, 0.18], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        // Asymmetric tactical perimeter beacon lantern mounted on right steel post
        const beaconX = 0.68;
        const beaconBaseY = L.postH + 0.04;
        const beaconZ = -0.24;
        const armGeo = makeBeveledExtrude([[-0.024, -0.02], [0.024, -0.02], [0.024, 0.16], [-0.024, 0.16]], 0.048, 0.006, { axis: 'z', cornerRadius: 0.006 });
        const beaconMast = makeMesh('beacon_mast', armGeo, matSteel);
        beaconMast.position.set(beaconX, beaconBaseY, beaconZ);
        animGroup.add(beaconMast);
        armGeo.dispose();

        const collarGeo = new THREE.CylinderGeometry(L.rBeacon * 1.15, L.rBeacon * 1.28, 0.038, 12);
        const beaconCollar = markNamedPart(makeMesh('beacon_collar', collarGeo, matBrass));
        beaconCollar.position.set(beaconX, beaconBaseY + 0.175, beaconZ);
        animGroup.add(beaconCollar);
        collarGeo.dispose();

        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(L.rBeacon * 0.72, 1));
        const beaconCore = markNamedPart(makeMesh('beacon_led_core', coreGeo, matBeaconCore, false));
        beaconCore.position.set(beaconX, beaconBaseY + 0.228, beaconZ);
        animGroup.add(beaconCore);
        coreGeo.dispose();

        const domeGeo = new THREE.CylinderGeometry(L.rBeacon * 0.96, L.rBeacon * 1.06, 0.088, 12);
        const beaconGlass = makeMesh('beacon_glass_dome', domeGeo, matGlass, false);
        beaconGlass.position.set(beaconX, beaconBaseY + 0.232, beaconZ);
        animGroup.add(beaconGlass);
        domeGeo.dispose();

        const topCapGeo = new THREE.CylinderGeometry(L.rBeacon * 0.82, L.rBeacon * 1.12, 0.024, 12);
        const beaconTopCap = makeMesh('beacon_top_cap', topCapGeo, matSteel);
        beaconTopCap.position.set(beaconX, beaconBaseY + 0.282, beaconZ);
        animGroup.add(beaconTopCap);
        topCapGeo.dispose();
    }

    // 6. Standard 2.0m Modular Snap Sockets & Top Mount + Auto Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_mount', animGroup, [0, L.parapetTopY, 0.02], [0, 0, 0], { accepts: ['prop_small', 'weapon_ranged'] });

    addAutoCollider(animGroup, { name: 'col_sandbag_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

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