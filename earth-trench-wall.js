// Asset: earth_trench_wall | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m fortified earth trench wall with timber revetment, sloped earth embankment, sandbag parapet, fire-step, and storm lantern.

export const meta = {
    id: 'earth_trench_wall',
    name: 'Earth Trench Wall',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'cover_barrier'],
    sceneTags: ['trench', 'earth', 'wall', 'modular', 'fortification', 'sandbag', 'timber', 'barrier'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mud_loam', options: ['mud_loam', 'arid_clay', 'frozen_peat'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.0, min: 1.6, max: 2.4, step: 0.2 },
        sandbagRows: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        hasLanternAndStep: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Fortified Mud Trench', values: { colorway: 'mud_loam', accentColor: '', wallHeight: 2.0, sandbagRows: 2, hasLanternAndStep: true, nightMode: false } },
        compact_min: { label: 'Low Bare Revetment', values: { colorway: 'mud_loam', accentColor: '', wallHeight: 1.6, sandbagRows: 0, hasLanternAndStep: false, nightMode: false } },
        grand_max: { label: 'Tall Sandbag Parapet', values: { colorway: 'arid_clay', accentColor: '', wallHeight: 2.4, sandbagRows: 3, hasLanternAndStep: true, nightMode: false } },
        night_or_state: { label: 'Night Watch Trench', values: { colorway: 'mud_loam', accentColor: '#FF9E2C', wallHeight: 2.0, sandbagRows: 1, hasLanternAndStep: true, nightMode: true } },
        alt_silhouette: { label: 'Frozen Peat Rampart', values: { colorway: 'frozen_peat', accentColor: '#00E5FF', wallHeight: 2.2, sandbagRows: 3, hasLanternAndStep: false, nightMode: false } }
    },
    relatedAssets: ['trench_corner_bunker', 'barbed_wire_barricade', 'timber_duckboard_floor', 'field_sandbag_emplacement'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeSmoothBlob, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mud_loam', 'arid_clay', 'frozen_peat'], 'mud_loam');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 1.6, 2.4, 2.0);
    const sandbagRows = clampInt(options.sandbagRows, 0, 3, 2);
    const hasLanternAndStep = options.hasLanternAndStep !== undefined ? Boolean(options.hasLanternAndStep) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, sandbagRows, hasLanternAndStep, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        mud_loam: {
            earth: '#6B523B', earthDark: '#4E3B2A', turf: '#4E7A3E',
            wood: '#8C6239', woodDark: '#5E3F24', sandbag: '#B8A47E',
            rock: '#747A82', iron: '#3A414A', brass: '#C89B48', flame: '#FF9E2C'
        },
        arid_clay: {
            earth: '#9E734E', earthDark: '#785437', turf: '#8C8446',
            wood: '#9A6F44', woodDark: '#6B492B', sandbag: '#D2BC92',
            rock: '#948674', iron: '#43474E', brass: '#D4A24C', flame: '#FF9E2C'
        },
        frozen_peat: {
            earth: '#585E63', earthDark: '#3E444A', turf: '#D7E3EC',
            wood: '#6F5844', woodDark: '#4A3A2D', sandbag: '#A3A8A2',
            rock: '#6A7580', iron: '#323A44', brass: '#B69658', flame: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mud_loam;
    const flameHex = resolveHex(accentColor, pal.flame);
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

    const L = strictLayout({
        wallW: 2.0,
        earthH: wallHeight,
        totalH: wallHeight + sandbagRows * 0.125 + 0.12,
        coreD: 0.42,
        coreCenterZ: -0.05,
        plankFrontZ: 0.23,
        plankThick: 0.072,
        plankCount: 5,
        plinthH: 0.14,
        capBeamH: 0.11,
        capBeamD: 0.15,
        postW: 0.12,
        postZ: 0.255,
        rearToeZ: -0.58,
        rearCrestZ: -0.28,
        bagW: 0.46,
        bagH: 0.14,
        bagD: 0.24,
        stepY: 0.34,
        stepD: 0.24
    });

    const aoRange = [0, L.totalH];
    const matEarth = makeMat('mat_trench_earth', 'stone_mineral', {
        color: pal.earth, roughness: 0.92, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: aoRange, weathering: 'subtle'
    });
    const matEarthDark = makeMat('mat_trench_earth_dark', 'stone_mineral', {
        color: pal.earthDark, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: aoRange
    });
    const matTurf = makeMat('mat_trench_turf', 'organic_skin', {
        color: pal.turf, roughness: 0.88, metalness: 0.01,
        microTexture: true, microKind: 'bark', aoYRange: aoRange
    });
    const matRock = makeMat('mat_trench_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.03,
        microTexture: true, microKind: 'stone', aoYRange: aoRange
    });
    const matWood = makeMat('mat_trench_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'wood', aoYRange: aoRange, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_trench_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.70, metalness: 0.04,
        microTexture: true, microKind: 'wood', aoYRange: aoRange
    });
    const matSandbag = makeMat('mat_trench_sandbag', 'cloth_accent', {
        color: pal.sandbag, roughness: 0.84, metalness: 0.02,
        microTexture: true, microKind: 'woven_basket', aoYRange: aoRange
    });
    const matIron = makeMat('mat_trench_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_trench_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#CFE8F5', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.04,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_trench_sector_decal', (ctx, w, h) => {
        ctx.fillStyle = '#383028';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C89B48';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#E8DFC8';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04', w * 0.5, h * 0.38, w - 36);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('<<< TRENCH >>>', w * 0.5, h * 0.72, w - 36);
    }, { width: 256, height: 128, roughness: 0.76, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mud_loam;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_trench_earth) matByName.mat_trench_earth.color.set(p.earth);
        if (matByName.mat_trench_earth_dark) matByName.mat_trench_earth_dark.color.set(p.earthDark);
        if (matByName.mat_trench_turf) matByName.mat_trench_turf.color.set(p.turf);
        if (matByName.mat_trench_rock) matByName.mat_trench_rock.color.set(p.rock);
        if (matByName.mat_trench_wood) matByName.mat_trench_wood.color.set(p.wood);
        if (matByName.mat_trench_wood_dark) matByName.mat_trench_wood_dark.color.set(p.woodDark);
        if (matByName.mat_trench_sandbag) matByName.mat_trench_sandbag.color.set(p.sandbag);
        if (matByName.mat_trench_iron) matByName.mat_trench_iron.color.set(p.iron);
        if (matByName.mat_trench_brass) matByName.mat_trench_brass.color.set(p.brass);
        if (matByName.mat_lantern_flame) {
            matByName.mat_lantern_flame.color.set(f);
            setDayEmissive(matByName.mat_lantern_flame, f, 0.35);
            setNightEmissive(matByName.mat_lantern_flame, f, 1.65);
        }
    });

    // Primary: 2.000m flush earth core + sloped rear embankment + front mud plinth
    const coreGeo = makeRoundedBox(L.wallW, L.earthH, L.coreD, 0.016, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const earthCore = markNamedPart(makeMesh('earth_core_main', coreGeo, matEarth));
    earthCore.position.set(0, L.earthH * 0.5, L.coreCenterZ);
    animGroup.add(earthCore);
    coreGeo.dispose();

    const rearSlopePts = [
        [L.rearToeZ, 0],
        [L.coreCenterZ - L.coreD * 0.5 + 0.03, 0],
        [L.coreCenterZ - L.coreD * 0.5 + 0.03, L.earthH - 0.06],
        [L.rearCrestZ, L.earthH - 0.06],
        [L.rearToeZ + 0.14, L.earthH * 0.42]
    ];
    const rearSlopeGeo = makeBeveledExtrude(rearSlopePts, L.wallW, 0, { axis: 'x', cornerRadius: 0.02 });
    const earthRearSlope = markNamedPart(makeMesh('earth_rear_slope', rearSlopeGeo, matEarthDark));
    earthRearSlope.position.set(0, 0, 0);
    animGroup.add(earthRearSlope);
    rearSlopeGeo.dispose();

    const plinthGeo = makeRoundedBox(L.wallW, L.plinthH, 0.16, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const earthPlinth = markNamedPart(makeMesh('earth_base_plinth', plinthGeo, matEarthDark));
    earthPlinth.position.set(0, L.plinthH * 0.5, 0.19);
    animGroup.add(earthPlinth);
    plinthGeo.dispose();

    // Primary: Horizontal timber revetment planks (flush 2.000m mating faces)
    const plankSpanY = L.earthH - L.plinthH - L.capBeamH;
    const plankH = plankSpanY / L.plankCount - 0.012;
    const plankGeo = makeRoundedBox(L.wallW, plankH, L.plankThick, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    for (let i = 0; i < L.plankCount; i++) {
        const py = L.plinthH + (i + 0.5) * (plankSpanY / L.plankCount);
        const pzStagger = (i % 2 === 0 ? 0.008 : -0.004);
        const plank = markNamedPart(makeMesh(`revetment_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWood : matWoodDark));
        plank.position.set(0, py, L.plankFrontZ - L.plankThick * 0.5 + pzStagger);
        animGroup.add(plank);
    }
    plankGeo.dispose();

    const capBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.capBeamH, L.capBeamD, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }));
    const capBeam = markNamedPart(makeMesh('parapet_cap_beam', capBeamGeo, matWoodDark));
    capBeam.position.set(0, L.earthH - L.capBeamH * 0.5 + 0.01, 0.19);
    animGroup.add(capBeam);
    capBeamGeo.dispose();

    // Secondary: Vertical timber shoring posts, caps, and chunky iron tie-straps (strictly inset inside |x| <= 0.90)
    const postXs = [-0.76, 0.0, 0.76];
    const postH = L.earthH + 0.08;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postW, 0.014, 2, smoothVal));
    const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.028, 0.048, L.postW + 0.028, 0.010, 1, smoothVal));
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.020, 0.052, L.postW + 0.020, 0.008, 1, 2.7));
    const boltGeo = makeFaceted(new THREE.CylinderGeometry(0.012, 0.012, 0.018, 6));

    for (let i = 0; i < postXs.length; i++) {
        const px = postXs[i];
        const post = markNamedPart(makeMesh(`shoring_post_${i + 1}`, postGeo, matWood));
        post.position.set(px, postH * 0.5, L.postZ);
        post.rotation.z = (rand() - 0.5) * 0.022;
        animGroup.add(post);

        const cap = makeMesh(`post_cap_${i + 1}`, postCapGeo, matWoodDark);
        cap.position.set(px, postH + 0.016, L.postZ);
        animGroup.add(cap);

        const strapYs = [0.46, L.earthH * 0.74];
        for (let si = 0; si < strapYs.length; si++) {
            const strap = makeMesh(`iron_strap_${i + 1}_${si + 1}`, strapGeo, matIron);
            strap.position.set(px, strapYs[si], L.postZ);
            animGroup.add(strap);

            const bolt = makeMesh(`iron_bolt_${i + 1}_${si + 1}`, boltGeo, matBrass);
            bolt.rotation.x = Math.PI * 0.5;
            bolt.position.set(px, strapYs[si], L.postZ + L.postW * 0.5 + 0.012);
            animGroup.add(bolt);
        }
    }
    postGeo.dispose();
    postCapGeo.dispose();
    strapGeo.dispose();
    boltGeo.dispose();

    // Secondary: Rear earth embankment buttress stakes, embedded rocks, and turf clods (rich back-3/4 & top-down detail)
    for (let i = 0; i < 2; i++) {
        const sx = i === 0 ? -0.58 : 0.58;
        const stake = markNamedPart(makeStrutBetween(
            `rear_buttress_stake_${i + 1}`,
            [sx, 0.04, L.rearToeZ + 0.04],
            [sx, L.earthH * 0.76, L.rearCrestZ + 0.06],
            [0.048, 0.038],
            matWoodDark,
            { embed: 0.03, radialSeg: 8, parent: animGroup }
        ));
        stake.castShadow = true;
    }

    const rockSpecs = [
        [-0.64, 0.24, -0.46, 0.13, 0.09, 0.11],
        [0.18, 0.58, -0.39, 0.15, 0.10, 0.12],
        [0.72, 0.28, -0.45, 0.12, 0.08, 0.10],
        [-0.22, L.earthH * 0.66, -0.31, 0.11, 0.08, 0.09]
    ];
    for (let i = 0; i < rockSpecs.length; i++) {
        const [rx, ry, rz, sx, sy, sz] = rockSpecs[i];
        const rockGeo = makeFaceted(makeSmoothBlob(1.0, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.4, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 101 + i * 17 }));
        const rock = makeMesh(`rear_rock_${i + 1}`, rockGeo, matRock);
        rock.position.set(rx, ry, rz);
        rock.rotation.set((rand() - 0.5) * 0.4, rand() * Math.PI, (rand() - 0.5) * 0.3);
        animGroup.add(rock);
        rockGeo.dispose();
    }

    const turfSpecs = [
        [-0.46, L.earthH - 0.03, -0.18, 0.34, 0.08, 0.18],
        [0.44, L.earthH - 0.03, -0.19, 0.36, 0.08, 0.18],
        [-0.10, L.earthH * 0.44, -0.41, 0.28, 0.09, 0.16]
    ];
    for (let i = 0; i < turfSpecs.length; i++) {
        const [tx, ty, tz, sx, sy, sz] = turfSpecs[i];
        const turfGeo = makeSmoothBlob(1.0, { wSeg: 10, hSeg: 7, amp: 0.12, freq: 2.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 211 + i * 29 });
        const turf = makeMesh(`rear_turf_${i + 1}`, turfGeo, matTurf);
        turf.position.set(tx, ty, tz);
        animGroup.add(turf);
        turfGeo.dispose();
    }

    // Secondary (Structure Knob): Stacked Sandbag Parapet along crest (strictly inside |x| <= 0.92)
    if (sandbagRows > 0) {
        const bagGeo = makeRoundedBox(L.bagW, L.bagH, L.bagD, 0.052, 2, 2.25);
        for (let r = 0; r < sandbagRows; r++) {
            const isEven = r % 2 === 0;
            const cols = isEven ? [-0.66, -0.22, 0.22, 0.66] : [-0.46, 0.0, 0.46];
            const by = L.earthH + L.bagH * 0.5 - 0.02 + r * (L.bagH - 0.022);
            for (let c = 0; c < cols.length; c++) {
                const bag = makeMesh(`sandbag_r${r + 1}_${c + 1}`, bagGeo, matSandbag);
                bag.position.set(cols[c], by, -0.02 + (rand() - 0.5) * 0.018);
                bag.rotation.set((rand() - 0.5) * 0.04, (rand() - 0.5) * 0.07, (rand() - 0.5) * 0.05);
                animGroup.add(bag);
            }
        }
        bagGeo.dispose();
    }

    // Secondary & Tertiary (Structure Knob): Wooden Fire-Step, Sector Plaque Decal, and Asymmetric Storm Lantern
    if (hasLanternAndStep) {
        const bracketGeo = makeRoundedBox(0.09, L.stepY, L.stepD + 0.04, 0.012, 1, smoothVal);
        for (const [bi, bx] of [[1, -0.64], [2, 0.64]]) {
            const br = markNamedPart(makeMesh(`fire_step_bracket_${bi}`, bracketGeo, matWoodDark));
            br.position.set(bx, L.stepY * 0.5, L.plankFrontZ + L.stepD * 0.5 + 0.02);
            animGroup.add(br);
        }
        bracketGeo.dispose();

        const slatGeo = makeRoundedBox(1.80, 0.048, 0.072, 0.008, 1, smoothVal);
        for (let si = 0; si < 3; si++) {
            const slat = makeMesh(`fire_step_slat_${si + 1}`, slatGeo, matWood);
            slat.position.set(0, L.stepY + 0.020, L.plankFrontZ + 0.06 + si * 0.084);
            animGroup.add(slat);
        }
        slatGeo.dispose();

        // Sector stencil plaque mounted on left-center revetment
        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.44, 0.22, 0.026, 0.006, 1, 2.7));
        const plaqueMesh = markNamedPart(makeMesh('trench_sector_plaque', plaqueGeo, matWoodDark));
        plaqueMesh.position.set(-0.38, L.earthH * 0.64, L.plankFrontZ + 0.018);
        animGroup.add(plaqueMesh);
        plaqueGeo.dispose();
        mountSurfaceDecal('trench_sector_decal', plaqueMesh, matPlaqueDecal, [0.40, 0.18], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        // Asymmetric Storm Lantern hung from right shoring post (x = +0.76)
        const lanX = 0.76;
        const lanY = L.earthH * 0.78;
        const lanZ = L.postZ + 0.16;

        const armMesh = makeStrutBetween('lantern_bracket_arm', [lanX, lanY + 0.12, L.postZ + 0.03], [lanX, lanY + 0.12, lanZ], 0.014, matIron, { embed: 0.015, radialSeg: 8, parent: animGroup });
        armMesh.castShadow = true;
        makeStrutBetween('lantern_bracket_brace', [lanX, lanY - 0.02, L.postZ + 0.04], [lanX, lanY + 0.11, lanZ - 0.03], 0.010, matIron, { embed: 0.012, radialSeg: 6, parent: animGroup });

        const hoodGeo = makeLatheProfile([[0, 0.08], [0.026, 0.074], [0.072, 0.02], [0.082, 0.0], [0, 0.0]], 12);
        const lanHood = markNamedPart(makeMesh('lantern_hood', hoodGeo, matIron));
        lanHood.position.set(lanX, lanY + 0.04, lanZ);
        animGroup.add(lanHood);
        hoodGeo.dispose();

        const baseGeo = makeLatheProfile([[0, 0.0], [0.068, 0.0], [0.074, 0.038], [0.056, 0.056], [0, 0.056]], 12);
        const lanBase = makeMesh('lantern_base', baseGeo, matBrass);
        lanBase.position.set(lanX, lanY - 0.15, lanZ);
        animGroup.add(lanBase);
        baseGeo.dispose();

        const glassGeo = makeLatheProfile([[0, 0.0], [0.052, 0.0], [0.058, 0.075], [0.050, 0.145], [0, 0.145]], 12);
        const lanGlass = makeMesh('lantern_glass', glassGeo, matGlass, false);
        lanGlass.position.set(lanX, lanY - 0.098, lanZ);
        animGroup.add(lanGlass);
        glassGeo.dispose();

        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.032, 0));
        const lanFlame = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matFlame, false));
        lanFlame.position.set(lanX, lanY - 0.03, lanZ);
        lanFlame.scale.set(0.85, 1.35, 0.85);
        animGroup.add(lanFlame);
        flameGeo.dispose();
    }

    // Standard Modular 2m Sockets & Analytical Physics Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.earthH * 0.65, L.plankFrontZ + 0.05], [0, 0, 0], { accepts: ['prop_small', 'tool'] });
    addAutoCollider(animGroup, { name: 'col_earth_trench_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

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