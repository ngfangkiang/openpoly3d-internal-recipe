// Asset: bosun_pipe_whistle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted nautical boatswain's call with buoy resonator, curved gun blowpipe, engraved keel, shackle, skinned lanyard, and optional mahogany display cradle.

export const meta = {
    id: 'bosun_pipe_whistle',
    name: 'Bosun Pipe Whistle',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'handheld_signal_tool'],
    sceneTags: ['whistle', 'bosun', 'nautical', 'pirate', 'brass', 'pickup', 'loot', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'brass', options: ['brass', 'silver', 'aged_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pipeLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasDisplayCradle: { type: 'boolean', group: 'structure', default: true },
        hasLanyardCord: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: "Admiral's Brass Call", values: { finish: 'brass', accentColor: '', pipeLength: 1.0, hasDisplayCradle: true, hasLanyardCord: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Deckhand Pocket Pipe', values: { finish: 'silver', accentColor: '', pipeLength: 0.85, hasDisplayCradle: false, hasLanyardCord: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Commodore Ceremonial Call', values: { finish: 'brass', accentColor: '#C93B4B', pipeLength: 1.20, hasDisplayCradle: true, hasLanyardCord: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Ghost Ship Signal Call', values: { finish: 'aged_bronze', accentColor: '#00E5FF', pipeLength: 1.05, hasDisplayCradle: true, hasLanyardCord: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Lanyard Silver Pipe', values: { finish: 'silver', accentColor: '#2F6FD6', pipeLength: 0.95, hasDisplayCradle: false, hasLanyardCord: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['nautical_brass_spyglass', 'captains_pocket_compass', 'ship_deck_signal_lantern', 'pirate_rope_coiled_bell'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeBeveledExtrude,
        makeBonePivot, mountPivotAtLocal, makeSkinnedTube,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, inferPropVfxRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['brass', 'silver', 'aged_bronze'], 'brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pipeLength = clamp(options.pipeLength, 0.85, 1.20, 1.0);
    const hasDisplayCradle = options.hasDisplayCradle !== undefined ? Boolean(options.hasDisplayCradle) : true;
    const hasLanyardCord = options.hasLanyardCord !== undefined ? Boolean(options.hasLanyardCord) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ finish, accentColor, pipeLength, hasDisplayCradle, hasLanyardCord, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: finish === 'brass' ? 'epic' : 'rare'
    });

    const PALETTES = {
        brass: { metal: '#D4A24C', trim: '#E8C16F', velvet: '#8B2635', rope: '#E8D8B8', glow: '#FF9E2C', wood: '#6E4726', woodTrim: '#9C6B3F' },
        silver: { metal: '#B8C4D0', trim: '#DCE4EC', velvet: '#244A7C', rope: '#D8E2EC', glow: '#00E5FF', wood: '#5A3A22', woodTrim: '#845836' },
        aged_bronze: { metal: '#8F6B43', trim: '#B58E5A', velvet: '#2A594A', rope: '#C8B998', glow: '#00E5FF', wood: '#4D321D', woodTrim: '#744D2E' }
    };
    const pal = PALETTES[finish] || PALETTES.brass;
    const accentHex = resolveHex(accentColor, pal.velvet);
    const glowHex = resolveHex(accentColor, pal.glow);

    const cradleH = hasDisplayCradle ? 0.088 * S : 0;
    const L = strictLayout({
        S,
        pipeLength,
        cradleH,
        baseY: cradleH,
        rBuoy: 0.044 * S,
        buoyZ: 0.125 * S * pipeLength,
        buoyY: cradleH + 0.056 * S,
        mouthZ: -0.195 * S * pipeLength,
        mouthY: cradleH + 0.118 * S,
        rTubeMouth: 0.013 * S,
        rTubeMid: 0.017 * S,
        rTubeBuoy: 0.014 * S,
        keelThick: 0.013 * S,
        keelBotY: cradleH + 0.022 * S,
        crestZ: -0.020 * S * pipeLength,
        crestY: cradleH + 0.064 * S,
        rMed: 0.023 * S,
        shackleZ: -0.168 * S * pipeLength,
        shackleY: cradleH + 0.042 * S,
        rShackle: 0.017 * S,
        rRivet: 0.0042 * S,
        plinthW: 0.142 * S,
        plinthH: 0.028 * S,
        plinthD: (0.340 * pipeLength + 0.040) * S,
        forkThick: 0.014 * S,
        rearForkZ: -0.095 * S * pipeLength,
        centerY: cradleH + 0.072 * S
    });

    const matMetal = makeMat('mat_whistle_metal', 'primary_surface', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_whistle_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matDarkInterior = makeMat('mat_whistle_bore', 'secondary_trim', {
        color: '#232830', roughness: 0.84, metalness: 0.12
    });
    const matWood = makeMat('mat_cradle_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matWoodTrim = makeMat('mat_cradle_wood_trim', 'wood_natural', {
        color: pal.woodTrim, roughness: 0.68, metalness: 0.03, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_cradle_velvet', 'cloth_accent', {
        color: accentHex, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matRope = makeMat('mat_lanyard_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.86, metalness: 0.0, microKind: 'woven_basket'
    });
    const matEmissiveCore = makeMat('mat_whistle_pearl', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('decal_bosun_anchor', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'maritime_anchor', {
            bgColor: pal.velvet, primaryColor: pal.trim, accentColor: '#FFF6E5'
        });
    }, { size: 256, roughness: 0.34, metalness: 0.22, clipCircle: true });

    const matPlaqueDecal = makeCanvasDecal('decal_bosun_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2B2218';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F5DFAA';
        ctx.font = 'bold 42px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText("BOSUN'S CALL", w * 0.5, h * 0.52, w - 48);
    }, { width: 512, height: 128, roughness: 0.30, metalness: 0.36, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.brass;
        const acc = rHex(applied.accentColor, p.velvet);
        const glw = rHex(applied.accentColor, p.glow);
        if (matByName.mat_whistle_metal) matByName.mat_whistle_metal.color.set(p.metal);
        if (matByName.mat_whistle_trim) matByName.mat_whistle_trim.color.set(p.trim);
        if (matByName.mat_cradle_wood) matByName.mat_cradle_wood.color.set(p.wood);
        if (matByName.mat_cradle_wood_trim) matByName.mat_cradle_wood_trim.color.set(p.woodTrim);
        if (matByName.mat_cradle_velvet) matByName.mat_cradle_velvet.color.set(acc);
        if (matByName.mat_lanyard_rope) matByName.mat_lanyard_rope.color.set(p.rope);
        if (matByName.mat_whistle_pearl) {
            matByName.mat_whistle_pearl.color.set(glw);
            setDayEmissive(matByName.mat_whistle_pearl, glw, 0.20);
            setNightEmissive(matByName.mat_whistle_pearl, glw, 1.45);
        }
    });

    // ---- 1. Buoy Resonator Bulb & Sound Window (+Z Front) ----
    const buoyPts = [];
    for (let i = 0; i <= 12; i++) {
        const a = (i / 12) * Math.PI;
        buoyPts.push([Math.sin(a) * L.rBuoy, -Math.cos(a) * L.rBuoy * 1.06]);
    }
    const buoyGeo = makeLatheProfile(buoyPts, 20);
    const buoyMesh = markNamedPart(makeMesh('whistle_buoy_body', buoyGeo, matMetal));
    buoyMesh.position.set(0, L.buoyY, L.buoyZ);
    buoyMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(buoyMesh);
    buoyGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBuoy * 0.96, -0.008 * S], [L.rBuoy * 1.07, -0.005 * S],
        [L.rBuoy * 1.07, 0.005 * S], [L.rBuoy * 0.96, 0.008 * S]
    ], 20));
    const bandMesh = makeMesh('whistle_buoy_equator_band', bandGeo, matTrim);
    bandMesh.position.set(0, L.buoyY, L.buoyZ);
    bandMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(bandMesh);
    bandGeo.dispose();

    const noseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBuoy * 0.34, 0], [L.rBuoy * 0.28, 0.011 * S],
        [L.rBuoy * 0.14, 0.018 * S], [0, 0.022 * S]
    ], 14));
    const noseMesh = makeMesh('whistle_buoy_nose_cap', noseGeo, matTrim);
    noseMesh.position.set(0, L.buoyY, L.buoyZ + L.rBuoy * 0.94);
    noseMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(noseMesh);
    noseGeo.dispose();

    const winCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.016 * S, 0.038 * S, 0.004 * S, 2, 2.3));
    const winCollar = markNamedPart(makeMesh('whistle_window_collar', winCollarGeo, matTrim));
    winCollar.position.set(0, L.buoyY + L.rBuoy * 0.84, L.buoyZ + L.rBuoy * 0.10);
    winCollar.rotation.x = 0.18;
    animGroup.add(winCollar);
    winCollarGeo.dispose();

    const winCavityGeo = makeRoundedBox(0.020 * S, 0.014 * S, 0.024 * S, 0.002 * S, 1, 2.2);
    const winCavity = makeMesh('whistle_window_cavity', winCavityGeo, matDarkInterior, false);
    winCavity.position.set(0, L.buoyY + L.rBuoy * 0.88, L.buoyZ + L.rBuoy * 0.11);
    winCavity.rotation.x = 0.18;
    animGroup.add(winCavity);
    winCavityGeo.dispose();

    const labiumGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.007 * S, 0.012 * S, 0.002 * S, 1, 2.2));
    const labium = makeMesh('whistle_window_labium', labiumGeo, matMetal);
    labium.position.set(0, L.buoyY + L.rBuoy * 0.93, L.buoyZ - L.rBuoy * 0.06);
    labium.rotation.x = -0.26;
    animGroup.add(labium);
    labiumGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.buoyY + L.rBuoy * 0.85, L.buoyZ + L.rBuoy * 0.14], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.002, bobHz: 1.0 }
    });
    const pearlGeo = new THREE.OctahedronGeometry(0.009 * S, 1);
    const pearlMesh = markNamedPart(makeMesh('whistle_core_pearl', pearlGeo, matEmissiveCore, false));
    corePivot.add(pearlMesh);
    pearlGeo.dispose();

    // ---- 2. Curved Tapered Gun Blowpipe & Mouthpiece (-Z Rear to Buoy) ----
    const gunPts = [
        [0, L.mouthY, L.mouthZ],
        [0, L.mouthY - 0.008 * S, L.mouthZ + 0.080 * S * pipeLength],
        [0, L.buoyY + 0.036 * S, 0.005 * S * pipeLength],
        [0, L.buoyY + 0.014 * S, L.buoyZ - L.rBuoy * 0.52]
    ];
    const gunRadii = [L.rTubeMouth, L.rTubeMid, L.rTubeMid * 0.94, L.rTubeBuoy];
    const gunGeo = makeTaperedTube(gunPts, gunRadii, 16, 14, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('whistle_gun_tube', gunGeo, matMetal)));
    gunGeo.dispose();

    const mouthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S], [L.rTubeMouth * 1.48, -0.022 * S], [L.rTubeMouth * 1.56, -0.012 * S],
        [L.rTubeMouth * 1.24, 0.004 * S], [L.rTubeMouth * 1.04, 0.022 * S], [0, 0.022 * S]
    ], 16));
    const mouthMesh = markNamedPart(makeMesh('whistle_mouthpiece_flange', mouthGeo, matTrim));
    mouthMesh.position.set(0, L.mouthY, L.mouthZ);
    mouthMesh.rotation.x = Math.PI * 0.5 + 0.12;
    animGroup.add(mouthMesh);
    mouthGeo.dispose();

    const boreGeo = makeLatheProfile([
        [0, -0.026 * S], [L.rTubeMouth * 0.72, -0.026 * S], [L.rTubeMouth * 0.72, -0.014 * S], [0, -0.014 * S]
    ], 12);
    const boreMesh = makeMesh('whistle_mouthpiece_bore', boreGeo, matDarkInterior, false);
    boreMesh.position.set(0, L.mouthY, L.mouthZ);
    boreMesh.rotation.x = Math.PI * 0.5 + 0.12;
    animGroup.add(boreMesh);
    boreGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rTubeMid * 0.92, -0.009 * S], [L.rTubeMid * 1.26, -0.006 * S],
        [L.rTubeMid * 1.26, 0.006 * S], [L.rTubeMid * 0.92, 0.009 * S]
    ], 16));
    const fer1 = makeMesh('whistle_gun_ferrule_1', ferruleGeo, matTrim);
    fer1.position.set(0, L.mouthY - 0.009 * S, L.mouthZ + 0.088 * S * pipeLength);
    fer1.rotation.x = Math.PI * 0.5 + 0.16;
    animGroup.add(fer1);

    const fer2 = makeMesh('whistle_gun_ferrule_2', ferruleGeo, matTrim);
    fer2.position.set(0, L.buoyY + 0.032 * S, 0.016 * S * pipeLength);
    fer2.rotation.x = Math.PI * 0.5 + 0.24;
    animGroup.add(fer2);
    ferruleGeo.dispose();

    const sleeveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rTubeBuoy * 0.92, -0.014 * S], [L.rTubeBuoy * 1.48, -0.010 * S],
        [L.rTubeBuoy * 1.62, 0.012 * S], [L.rTubeBuoy * 0.92, 0.014 * S]
    ], 16));
    const sleeveMesh = makeMesh('whistle_windway_collar', sleeveGeo, matTrim);
    sleeveMesh.position.set(0, L.buoyY + 0.018 * S, L.buoyZ - L.rBuoy * 0.78);
    sleeveMesh.rotation.x = Math.PI * 0.5 + 0.22;
    animGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    // ---- 3. Sculpted Keel Fin, Side Ribs, Crest Medallions & Rivets ----
    const keelPts2D = [
        [L.buoyZ + L.rBuoy * 0.18, L.buoyY - L.rBuoy * 0.35],
        [L.buoyZ - L.rBuoy * 0.32, L.keelBotY],
        [L.rearForkZ - 0.032 * S * pipeLength, L.keelBotY],
        [L.shackleZ, L.shackleY],
        [L.mouthZ + 0.035 * S * pipeLength, L.mouthY - 0.004 * S],
        [0.010 * S * pipeLength, L.buoyY + 0.034 * S],
        [L.buoyZ - L.rBuoy * 0.40, L.buoyY + 0.010 * S]
    ];
    const keelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keelPts2D, L.keelThick, 0.0028 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }));
    animGroup.add(markNamedPart(makeMesh('whistle_keel_fin', keelGeo, matMetal)));
    keelGeo.dispose();

    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const ribX = sgn * (L.keelThick * 0.5 + 0.0028 * S);
        const ribPts = [
            [ribX, L.shackleY + 0.012 * S, L.shackleZ + 0.022 * S],
            [ribX, L.keelBotY + 0.014 * S, L.crestZ - 0.042 * S * pipeLength],
            [ribX, L.keelBotY + 0.012 * S, L.crestZ + 0.045 * S * pipeLength],
            [ribX, L.buoyY - L.rBuoy * 0.42, L.buoyZ - L.rBuoy * 0.25]
        ];
        const ribGeo = makeTaperedTube(ribPts, 0.0038 * S, 12, 8, { profile: 'round', capEnds: true });
        animGroup.add(makeMesh(`whistle_keel_rib_${sideTag}`, ribGeo, matTrim));
        ribGeo.dispose();

        const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rMed, 0], [L.rMed * 1.06, 0.004 * S], [L.rMed * 0.94, 0.007 * S], [0, 0.007 * S]
        ], 18));
        const medMesh = markNamedPart(makeMesh(`whistle_keel_medallion_${sideTag}`, medGeo, matTrim));
        medMesh.position.set(sgn * (L.keelThick * 0.5 - 0.001 * S), L.crestY, L.crestZ);
        medMesh.rotation.z = -sgn * Math.PI * 0.5;
        animGroup.add(medMesh);
        medGeo.dispose();

        mountSurfaceDecal(`whistle_crest_decal_${sideTag}`, medMesh, matCrestDecal, [L.rMed * 1.68, L.rMed * 1.68], {
            face: sgn > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetCoords = [
        [L.crestZ - 0.070 * S * pipeLength, L.crestY + 0.016 * S],
        [L.crestZ + 0.064 * S * pipeLength, L.crestY - 0.010 * S]
    ];
    let rivetIdx = 0;
    for (const [rz, ry] of rivetCoords) {
        for (const sgn of [1, -1]) {
            rivetIdx += 1;
            const riv = makeMesh(`whistle_keel_rivet_${rivetIdx}`, rivetGeo, matTrim);
            riv.position.set(sgn * (L.keelThick * 0.5 + 0.0018 * S), ry, rz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // ---- 4. Rear Shackle Eye & Ring ----
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.020 * S, 0.024 * S, 0.004 * S, 2, 2.3));
    const lugMesh = makeMesh('whistle_shackle_lug', lugGeo, matTrim);
    lugMesh.position.set(0, L.shackleY, L.shackleZ - 0.006 * S);
    animGroup.add(lugMesh);
    lugGeo.dispose();

    const shacklePts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        shacklePts.push([0, L.shackleY + Math.sin(a) * L.rShackle, L.shackleZ - 0.014 * S + (Math.cos(a) - 1) * L.rShackle]);
    }
    const shackleGeo = makeTaperedTube(shacklePts, 0.0046 * S, 16, 8, { closed: true });
    animGroup.add(markNamedPart(makeMesh('whistle_shackle_ring', shackleGeo, matTrim)));
    shackleGeo.dispose();

    // ---- 5. Skinned Nautical Lanyard Cord & Tassel (Structure Knob) ----
    if (hasLanyardCord) {
        const tasselPivot = makeBonePivot('tassel_pivot', animGroup, [0, L.shackleY, L.shackleZ - 0.014 * S - L.rShackle * 1.85], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-25, 25] }
        });
        const cordPts = [
            [0, 0, 0],
            [0.018 * S, -0.012 * S, -0.048 * S],
            [0.056 * S, -0.018 * S, -0.088 * S],
            [0.082 * S, -0.016 * S, -0.042 * S]
        ];
        const lanyardRig = makeSkinnedTube('whistle_lanyard_cord', cordPts, 0.0056 * S, matRope, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot,
            pinRoot: true, ignoreGroundAlign: true, tubularSeg: 14, radialSeg: 8
        });

        const knotGeo = makeLatheProfile([
            [0, -0.011 * S], [0.011 * S, -0.008 * S], [0.014 * S, 0],
            [0.011 * S, 0.008 * S], [0, 0.011 * S]
        ], 12);
        const knotMesh = markNamedPart(makeMesh('whistle_turks_knot', knotGeo, matVelvet));
        knotMesh.position.set(lanyardRig.tipLocalPos[0], lanyardRig.tipLocalPos[1], lanyardRig.tipLocalPos[2]);
        lanyardRig.tipBone.add(knotMesh);
        knotGeo.dispose();

        const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.008 * S], [0.010 * S, 0.006 * S], [0.013 * S, -0.010 * S],
            [0.017 * S, -0.022 * S], [0, -0.024 * S]
        ], 12));
        const bellMesh = makeMesh('whistle_tassel_bell', bellGeo, matTrim);
        bellMesh.position.set(lanyardRig.tipLocalPos[0], lanyardRig.tipLocalPos[1] - 0.004 * S, lanyardRig.tipLocalPos[2] + 0.006 * S);
        bellMesh.rotation.x = 0.65;
        lanyardRig.tipBone.add(bellMesh);
        bellGeo.dispose();
    }

    // ---- 6. Mahogany & Brass Nautical Display Cradle (Structure Knob) ----
    if (hasDisplayCradle) {
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.010 * S, 2, 2.35));
        const plinthMesh = markNamedPart(makeMesh('cradle_plinth_base', plinthGeo, matWood));
        plinthMesh.position.set(0, L.plinthH * 0.5, -0.025 * S * pipeLength);
        animGroup.add(plinthMesh);
        plinthGeo.dispose();

        const stepH = 0.016 * S;
        const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.024 * S, stepH, L.plinthD - 0.026 * S, 0.006 * S, 2, 2.3));
        const stepMesh = makeMesh('cradle_plinth_step', stepGeo, matWoodTrim);
        stepMesh.position.set(0, L.plinthH + stepH * 0.5 - 0.002 * S, -0.025 * S * pipeLength);
        animGroup.add(stepMesh);
        stepGeo.dispose();

        const padH = 0.006 * S;
        const padGeo = makeRoundedBox(L.plinthW - 0.044 * S, padH, L.plinthD - 0.048 * S, 0.003 * S, 1, 2.2);
        const padMesh = makeMesh('cradle_felt_pad', padGeo, matVelvet);
        padMesh.position.set(0, L.plinthH + stepH + padH * 0.5 - 0.003 * S, -0.025 * S * pipeLength);
        animGroup.add(padMesh);
        padGeo.dispose();

        const forkBaseY = L.plinthH + stepH - 0.008 * S;
        const frontCradleY = L.buoyY - L.rBuoy + 0.006 * S;
        const frontForkPts = [
            [-0.036 * S, forkBaseY], [0.036 * S, forkBaseY],
            [0.042 * S, frontCradleY + 0.026 * S], [0.028 * S, frontCradleY + 0.028 * S],
            [0.018 * S, frontCradleY], [-0.018 * S, frontCradleY],
            [-0.028 * S, frontCradleY + 0.028 * S], [-0.042 * S, frontCradleY + 0.026 * S]
        ];
        const frontForkGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frontForkPts, L.forkThick, 0.0025 * S, { cornerRadius: 0.004 * S, bevelSegments: 2 }));
        const frontFork = markNamedPart(makeMesh('cradle_fork_front', frontForkGeo, matTrim));
        frontFork.position.set(0, 0, L.buoyZ - 0.006 * S);
        animGroup.add(frontFork);
        frontForkGeo.dispose();

        const rearCradleY = L.keelBotY + 0.004 * S;
        const rearForkPts = [
            [-0.030 * S, forkBaseY], [0.030 * S, forkBaseY],
            [0.024 * S, rearCradleY + 0.022 * S], [0.012 * S, rearCradleY + 0.022 * S],
            [0.009 * S, rearCradleY], [-0.009 * S, rearCradleY],
            [-0.012 * S, rearCradleY + 0.022 * S], [-0.024 * S, rearCradleY + 0.022 * S]
        ];
        const rearForkGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rearForkPts, L.forkThick, 0.0025 * S, { cornerRadius: 0.004 * S, bevelSegments: 2 }));
        const rearFork = markNamedPart(makeMesh('cradle_fork_rear', rearForkGeo, matTrim));
        rearFork.position.set(0, 0, L.rearForkZ);
        animGroup.add(rearFork);
        rearForkGeo.dispose();

        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.018 * S, 0.116 * S, 0.002 * S, 1, 2.2));
        const plaqueMesh = markNamedPart(makeMesh('cradle_nameplate_frame', plaqueGeo, matTrim));
        plaqueMesh.position.set(L.plinthW * 0.5 + 0.002 * S, L.plinthH * 0.50, -0.025 * S * pipeLength);
        animGroup.add(plaqueMesh);
        plaqueGeo.dispose();

        mountSurfaceDecal('cradle_nameplate_decal', plaqueMesh, matPlaqueDecal, [0.104 * S, 0.014 * S], {
            face: '+x', surfaceOffset: 0.0045
        });

        const cornerGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
        let cIdx = 0;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                cIdx += 1;
                const stud = makeMesh(`cradle_corner_rivet_${cIdx}`, cornerGeo, matTrim);
                stud.position.set(
                    sx * (L.plinthW * 0.5 - 0.016 * S),
                    L.plinthH + stepH - 0.001 * S,
                    -0.025 * S * pipeLength + sz * (L.plinthD * 0.5 - 0.018 * S)
                );
                animGroup.add(stud);
            }
        }
        cornerGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('grip', animGroup, [0, L.buoyY, L.buoyZ * 0.35], [0, 0, 0], { provides: 'tool' });
    addAutoCollider(animGroup, { name: 'col_bosun_whistle_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}