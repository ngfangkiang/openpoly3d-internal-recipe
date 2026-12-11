// Asset: post_apocalyptic_scrap_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.000m post-apocalyptic scrap barricade fence with jersey curb, corrugated infill, hazard stencil, and solar beacon.
export const meta = {
    id: 'post_apocalyptic_scrap_fence',
    name: 'Post-Apocalyptic Scrap Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'perimeter_barrier', 'tiling_fence'],
    sceneTags: ['post_apocalyptic', 'fence', 'barricade', 'scrap', 'wasteland', 'modular', 'hazard'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rust_wasteland', options: ['rust_wasteland', 'hazard_quarantine', 'scorched_scrap'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.2, min: 1.8, max: 2.6, step: 0.2 },
        panelDensity: { type: 'select', group: 'structure', default: 'reinforced', options: ['ramshackle', 'reinforced', 'fortified'] },
        topTrimStyle: { type: 'select', group: 'structure', default: 'barbed_coil', options: ['none', 'barbed_coil', 'scrap_spikes'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Wasteland Scrap Fence', values: { colorway: 'rust_wasteland', accentColor: '', wallHeight: 2.2, panelDensity: 'reinforced', topTrimStyle: 'barbed_coil', nightMode: false } },
        compact_min: { label: 'Low Ramshackle Barrier', values: { colorway: 'rust_wasteland', accentColor: '', wallHeight: 1.8, panelDensity: 'ramshackle', topTrimStyle: 'none', nightMode: false } },
        grand_max: { label: 'Fortified Spike Wall', values: { colorway: 'hazard_quarantine', accentColor: '', wallHeight: 2.6, panelDensity: 'fortified', topTrimStyle: 'scrap_spikes', nightMode: false } },
        night_or_state: { label: 'Quarantine Beacon Night', values: { colorway: 'hazard_quarantine', accentColor: '#FF9E2C', wallHeight: 2.2, panelDensity: 'fortified', topTrimStyle: 'barbed_coil', nightMode: true } },
        alt_silhouette: { label: 'Scorched Spike Scrap', values: { colorway: 'scorched_scrap', accentColor: '#00E5FF', wallHeight: 2.4, panelDensity: 'ramshackle', topTrimStyle: 'scrap_spikes', nightMode: false } }
    },
    relatedAssets: ['post_apocalyptic_scrap_gate', 'wasteland_watchtower_post', 'rusted_barrel_barricade', 'salvage_searchlight_rig'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rust_wasteland', 'hazard_quarantine', 'scorched_scrap'], 'rust_wasteland');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 1.8, 2.6, 2.2);
    const panelDensity = pick(options.panelDensity, ['ramshackle', 'reinforced', 'fortified'], 'reinforced');
    const topTrimStyle = pick(options.topTrimStyle, ['none', 'barbed_coil', 'scrap_spikes'], 'barbed_coil');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, panelDensity, topTrimStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rust_wasteland: {
            concrete: '#76797D', scrapPrimary: '#8C4E32', scrapAccent: '#4C5E6B',
            wood: '#7A593A', steel: '#41474F', brass: '#C49645', beacon: '#FF9E2C', hazardBg: '#D99B26'
        },
        hazard_quarantine: {
            concrete: '#6F757C', scrapPrimary: '#5B646D', scrapAccent: '#C98E24',
            wood: '#6A4E33', steel: '#353B43', brass: '#D4A24C', beacon: '#FF9E2C', hazardBg: '#E3A72F'
        },
        scorched_scrap: {
            concrete: '#5E6268', scrapPrimary: '#524946', scrapAccent: '#7C4533',
            wood: '#4E3C2E', steel: '#333840', brass: '#B68942', beacon: '#00E5FF', hazardBg: '#C77A28'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rust_wasteland;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        curbH: 0.24,
        curbD: 0.30,
        postX: 0.88,
        postW: 0.13,
        postD: 0.15,
        railH: 0.082,
        railD: 0.052,
        railZ: -0.082,
        panelBaseY: 0.25,
        panelTopY: wallHeight - 0.10,
        panelZ: 0.018,
        rBolt: 0.018,
        rWire: 0.011,
        rLens: 0.046,
        smooth: Math.min(2.6, Math.max(2.15, roleProfile.smoothness || 2.35))
    });

    const matConcrete = makeMat('mat_fence_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.90, metalness: 0.02, weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matScrapPrimary = makeMat('mat_fence_scrap_primary', 'primary_surface', {
        color: pal.scrapPrimary, roughness: 0.62, metalness: 0.38, hdrMetalness: 0.72,
        microKind: 'panel_lines', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matScrapAccent = makeMat('mat_fence_scrap_accent', 'secondary_trim', {
        color: pal.scrapAccent, roughness: 0.54, metalness: 0.30, hdrMetalness: 0.58,
        microKind: 'panel_lines', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_fence_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matSteel = makeMat('mat_fence_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, aoYRange: [0, L.wallH]
    });
    const matBrass = makeMat('mat_fence_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matBeaconGlass = makeMat('mat_fence_beacon_glass', 'glass_clear', {
        color: beaconHex, roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matBeaconCore = makeMat('mat_fence_beacon_core', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.28,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matHazardDecal = makeCanvasDecal('mat_fence_hazard_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.hazardBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#23262B';
        const stripeW = 36;
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx + stripeW, 0);
            ctx.lineTo(sx + stripeW - 44, 54);
            ctx.lineTo(sx - 44, 54);
            ctx.closePath();
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(sx, h - 54);
            ctx.lineTo(sx + stripeW, h - 54);
            ctx.lineTo(sx + stripeW - 44, h);
            ctx.lineTo(sx - 44, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#20242A';
        ctx.fillRect(18, 62, w - 36, h - 124);
        ctx.strokeStyle = '#E8C36A';
        ctx.lineWidth = 6;
        ctx.strokeRect(24, 68, w - 48, h - 136);
        ctx.fillStyle = '#F3E5C0';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SECTOR 04', w * 0.5, h * 0.43, w - 84);
        ctx.fillStyle = '#E3A72F';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('KEEP OUT', w * 0.5, h * 0.64, w - 96);
    }, { width: 512, height: 256, roughness: 0.58, metalness: 0.14 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rust_wasteland;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_fence_concrete) matByName.mat_fence_concrete.color.set(p.concrete);
        if (matByName.mat_fence_scrap_primary) matByName.mat_fence_scrap_primary.color.set(p.scrapPrimary);
        if (matByName.mat_fence_scrap_accent) matByName.mat_fence_scrap_accent.color.set(p.scrapAccent);
        if (matByName.mat_fence_wood) matByName.mat_fence_wood.color.set(p.wood);
        if (matByName.mat_fence_steel) matByName.mat_fence_steel.color.set(p.steel);
        if (matByName.mat_fence_brass) matByName.mat_fence_brass.color.set(p.brass);
        if (matByName.mat_fence_beacon_glass) matByName.mat_fence_beacon_glass.color.set(bHex);
        if (matByName.mat_fence_beacon_core) {
            matByName.mat_fence_beacon_core.color.set(bHex);
            setDayEmissive(matByName.mat_fence_beacon_core, bHex, 0.28);
            setNightEmissive(matByName.mat_fence_beacon_core, bHex, 1.65);
        }
    });

    // 1. Seamless 2.000m Concrete Jersey Curb Base (flat X mating faces)
    const curbBaseGeo = makeRoundedBox(L.wallW, L.curbH, L.curbD, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const curbBase = markNamedPart(makeMesh('fence_curb_base', curbBaseGeo, matConcrete));
    curbBase.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(curbBase);

    const curbStepGeo = makeRoundedBox(L.wallW - 0.016, 0.06, L.curbD - 0.08, 0.014, { segments: 1, smoothness: L.smooth });
    const curbStep = markNamedPart(makeMesh('fence_curb_cap', curbStepGeo, matConcrete));
    curbStep.position.set(0, L.curbH + 0.02, 0);
    animGroup.add(curbStep);

    // 2. Twin Salvaged Steel Upright Posts & Mounting Footings (strictly inset inside |x| <= 0.96m)
    const postH = L.wallH - 0.20;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.014, 1, 2.5));
    const flangeGeo = makeRoundedBox(L.postW + 0.04, postH - 0.14, 0.032, 0.008, 1, 2.5);
    const footPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21, 0.036, 0.21, 0.008, 1, 2.5));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.048, 0.18, 0.010, 1, 2.5));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.038, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const post = markNamedPart(makeMesh(`fence_post_${tag}`, postGeo, matSteel));
        post.position.set(px, 0.20 + postH * 0.5, 0);
        animGroup.add(post);

        const flangeF = makeMesh(`fence_post_flange_f_${tag}`, flangeGeo, matSteel);
        flangeF.position.set(px, 0.27 + (postH - 0.14) * 0.5, L.postD * 0.5 - 0.006);
        const flangeB = makeMesh(`fence_post_flange_b_${tag}`, flangeGeo, matSteel);
        flangeB.position.set(px, 0.27 + (postH - 0.14) * 0.5, -L.postD * 0.5 + 0.006);
        animGroup.add(flangeF, flangeB);

        const footPlate = markNamedPart(makeMesh(`fence_post_foot_${tag}`, footPlateGeo, matSteel));
        footPlate.position.set(px, L.curbH + 0.056, 0);
        animGroup.add(footPlate);

        const cap = makeMesh(`fence_post_cap_${tag}`, capGeo, matSteel);
        cap.position.set(px, L.wallH + 0.012, 0);
        animGroup.add(cap);

        for (const [bi, bx, bz] of [[1, -0.07, 0.07], [2, 0.07, 0.07], [3, -0.07, -0.07], [4, 0.07, -0.07]]) {
            const bolt = makeMesh(`post_foot_bolt_${tag}_${bi}`, boltGeo, matBrass);
            bolt.position.set(px + bx, L.curbH + 0.078, bz);
            animGroup.add(bolt);
        }
    }
    postGeo.dispose();
    flangeGeo.dispose();
    footPlateGeo.dispose();
    capGeo.dispose();

    // 3. Continuous 2.000m Steel Horizontal Stringers (rear-mounted, flat X mating ends)
    const railYs = panelDensity === 'ramshackle' && L.wallH < 2.2
        ? [0.58, L.wallH - 0.34]
        : [0.54, L.wallH * 0.52, L.wallH - 0.32];
    const railGeo = makeRoundedBox(L.wallW, L.railH, L.railD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    for (let i = 0; i < railYs.length; i++) {
        const rail = markNamedPart(makeMesh(`fence_stringer_${i + 1}`, railGeo, matSteel));
        rail.position.set(0, railYs[i], L.railZ);
        animGroup.add(rail);
    }
    railGeo.dispose();

    // Rear Diagonal Cross-Bracing (back_34 architectural polish)
    const braceTopY = railYs[railYs.length - 1];
    const braceBotY = railYs[0];
    makeStrutBetween('fence_rear_brace_1', [-L.postX + 0.04, braceBotY, L.railZ - 0.022], [L.postX - 0.04, braceTopY, L.railZ - 0.022], 0.024, matSteel, { embed: 0.02, radialSeg: 6, parent: animGroup });
    makeStrutBetween('fence_rear_brace_2', [L.postX - 0.04, braceBotY, L.railZ - 0.036], [-L.postX + 0.04, braceTopY, L.railZ - 0.036], 0.022, matSteel, { embed: 0.02, radialSeg: 6, parent: animGroup });

    // 4. Corrugated Scrap Metal Sheets & Salvaged Planks (Primary + Secondary Massing)
    const spanH = L.panelTopY - L.panelBaseY;
    const sheetSpecs = panelDensity === 'ramshackle'
        ? [
            { x: -0.56, w: 0.44, h: spanH * 0.96, yOff: 0.00, z: L.panelZ + 0.000, mat: matScrapPrimary, ribs: 3, tilt: -0.028 },
            { x: -0.10, w: 0.38, h: spanH * 0.88, yOff: 0.02, z: L.panelZ + 0.022, mat: matWood, ribs: 0, tilt: 0.032 },
            { x: 0.28, w: 0.34, h: spanH * 0.94, yOff: 0.00, z: L.panelZ + 0.004, mat: matScrapAccent, ribs: 2, tilt: -0.022 },
            { x: 0.62, w: 0.36, h: spanH * 0.84, yOff: 0.03, z: L.panelZ + 0.026, mat: matScrapPrimary, ribs: 2, tilt: 0.025 }
        ]
        : [
            { x: -0.60, w: 0.44, h: spanH * 1.00, yOff: 0.00, z: L.panelZ + 0.000, mat: matScrapPrimary, ribs: 3, tilt: -0.018 },
            { x: -0.22, w: 0.42, h: spanH * 0.96, yOff: 0.01, z: L.panelZ + 0.024, mat: matScrapAccent, ribs: 3, tilt: 0.016 },
            { x: 0.14, w: 0.38, h: spanH * 1.02, yOff: 0.00, z: L.panelZ + 0.002, mat: matWood, ribs: 0, tilt: -0.015 },
            { x: 0.48, w: 0.42, h: spanH * 0.94, yOff: 0.02, z: L.panelZ + 0.026, mat: matScrapPrimary, ribs: 3, tilt: 0.020 },
            { x: 0.72, w: 0.24, h: spanH * 0.98, yOff: 0.00, z: L.panelZ + 0.004, mat: matScrapAccent, ribs: 2, tilt: -0.012 }
        ];

    const rivetGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.026, 6);
    for (let i = 0; i < sheetSpecs.length; i++) {
        const sp = sheetSpecs[i];
        const sheetGeo = bakeConvexEdgeHighlight(makeRoundedBox(sp.w, sp.h, 0.024, 0.006, 1, 2.4));
        const sheet = markNamedPart(makeMesh(`fence_scrap_panel_${i + 1}`, sheetGeo, sp.mat));
        sheet.position.set(sp.x, L.panelBaseY + sp.yOff + sp.h * 0.5, sp.z);
        sheet.rotation.z = sp.tilt + (rand() - 0.5) * 0.012;
        animGroup.add(sheet);

        if (sp.ribs > 0) {
            const ribGeo = makeRoundedBox(0.036, sp.h - 0.04, 0.022, 0.006, 1, 2.4);
            for (let ri = 0; ri < sp.ribs; ri++) {
                const rx = sp.x + ((ri + 0.5) / sp.ribs - 0.5) * (sp.w - 0.08);
                const rib = makeMesh(`fence_panel_rib_${i + 1}_${ri + 1}`, ribGeo, sp.mat);
                rib.position.set(rx, L.panelBaseY + sp.yOff + sp.h * 0.5, sp.z + 0.016);
                rib.rotation.z = sheet.rotation.z;
                animGroup.add(rib);
            }
            ribGeo.dispose();
        }

        for (const [bi, by] of [[1, railYs[0]], [2, railYs[railYs.length - 1]]]) {
            const rv = makeMesh(`panel_rivet_${i + 1}_${bi}`, rivetGeo, matBrass);
            rv.rotation.x = Math.PI * 0.5;
            rv.position.set(sp.x, by, sp.z + 0.022);
            animGroup.add(rv);
        }
    }
    rivetGeo.dispose();

    // Salvaged Cross-Plank Patch & Fortified Reinforcements
    const patchPlank = markNamedPart(makeMesh('fence_salvage_plank', makeRoundedBox(1.18, 0.16, 0.034, 0.008, 1, 2.4), matWood));
    patchPlank.position.set(-0.08, L.wallH * 0.36, L.panelZ + 0.056);
    patchPlank.rotation.z = 0.045;
    animGroup.add(patchPlank);

    if (panelDensity === 'reinforced' || panelDensity === 'fortified') {
        const frontBrace = markNamedPart(makeMesh('fence_front_strap', bakeConvexEdgeHighlight(makeRoundedBox(1.66, 0.075, 0.026, 0.006, 1, 2.5)), matSteel));
        frontBrace.position.set(0, L.wallH - 0.36, L.panelZ + 0.054);
        animGroup.add(frontBrace);
    }

    if (panelDensity === 'fortified') {
        const blastApron = markNamedPart(makeMesh('fence_blast_apron', bakeConvexEdgeHighlight(makeRoundedBox(1.62, 0.54, 0.042, 0.010, 1, 2.5)), matSteel));
        blastApron.position.set(0, L.curbH + 0.31, L.panelZ + 0.068);
        animGroup.add(blastApron);

        const bolsterGeo = makeBeveledExtrude([[-0.18, 0], [0.18, 0], [0.12, 0.34], [-0.12, 0.34]], 0.22, 0.014, { axis: 'z', cornerRadius: 0.016 });
        for (const [bi, bx] of [[1, -0.52], [2, 0.52]]) {
            const bolster = makeMesh(`fence_fortify_bolster_${bi}`, bolsterGeo, matConcrete);
            bolster.position.set(bx, L.curbH - 0.02, 0.14);
            animGroup.add(bolster);
        }
        bolsterGeo.dispose();
    }

    // 5. Bolted Hazard Warning Sign Plate & 512px Canvas Decal
    const signPlate = markNamedPart(makeMesh('fence_hazard_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.58, 0.30, 0.024, 0.006, 1, 2.5)), matSteel));
    signPlate.position.set(0.18, L.wallH * 0.62, L.panelZ + 0.074);
    animGroup.add(signPlate);
    mountSurfaceDecal('fence_hazard_decal', signPlate, matHazardDecal, [0.52, 0.25], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 6. Top Deterrent System (barbed_coil / scrap_spikes / none — strictly within |x| <= 0.98m)
    if (topTrimStyle === 'barbed_coil') {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.postX;
            makeStrutBetween(`outrigger_f_${tag}`, [px, L.wallH - 0.02, 0.01], [px, L.wallH + 0.30, 0.15], 0.018, matSteel, { embed: 0.02, radialSeg: 6, parent: animGroup });
            makeStrutBetween(`outrigger_b_${tag}`, [px, L.wallH - 0.02, -0.01], [px, L.wallH + 0.30, -0.15], 0.018, matSteel, { embed: 0.02, radialSeg: 6, parent: animGroup });
        }
        const coilPts = [];
        const coilSamples = 40;
        const turns = 7.5;
        const rCoil = 0.115;
        for (let i = 0; i <= coilSamples; i++) {
            const u = i / coilSamples;
            const x = -0.94 + u * 1.88;
            const ang = u * Math.PI * 2 * turns;
            coilPts.push([x, L.wallH + 0.20 + Math.sin(ang) * rCoil, Math.cos(ang) * rCoil]);
        }
        const coilGeo = makeTaperedTube(coilPts, L.rWire, 42, 6, { capEnds: true });
        const coilMesh = markNamedPart(makeMesh('fence_barbed_coil', coilGeo, matSteel));
        animGroup.add(coilMesh);

        const wireTopF = makeStrutBetween('fence_top_wire_f', [-0.95, L.wallH + 0.28, 0.135], [0.95, L.wallH + 0.28, 0.135], 0.009, matSteel, { embed: 0.01, radialSeg: 6, parent: animGroup });
        const wireTopB = makeStrutBetween('fence_top_wire_b', [-0.95, L.wallH + 0.28, -0.135], [0.95, L.wallH + 0.28, -0.135], 0.009, matSteel, { embed: 0.01, radialSeg: 6, parent: animGroup });
        void wireTopF; void wireTopB;

        const barbGeo = makeFaceted(new THREE.OctahedronGeometry(0.024, 0));
        for (let bi = 0; bi < 8; bi++) {
            const idx = Math.floor((bi + 0.5) * (coilPts.length / 8));
            const pt = coilPts[idx];
            const barb = makeMesh(`fence_coil_barb_${bi + 1}`, barbGeo, matBrass);
            barb.position.set(pt[0], pt[1], pt[2]);
            barb.scale.set(1.4, 0.65, 0.65);
            animGroup.add(barb);
        }
        barbGeo.dispose();
    } else if (topTrimStyle === 'scrap_spikes') {
        const spikeRail = markNamedPart(makeMesh('fence_spike_rail', bakeConvexEdgeHighlight(makeRoundedBox(1.88, 0.068, 0.092, 0.010, 1, 2.5)), matSteel));
        spikeRail.position.set(0, L.wallH + 0.02, 0.01);
        animGroup.add(spikeRail);

        const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.038, 0], [0.038, 0], [0.014, 0.28], [0, 0.36], [-0.018, 0.26]], 0.026, 0.006, { axis: 'z', cornerRadius: 0.004 }));
        const spikeCount = 9;
        for (let si = 0; si < spikeCount; si++) {
            const sx = -0.78 + (si / (spikeCount - 1)) * 1.56;
            const spike = makeMesh(`fence_scrap_spike_${si + 1}`, spikeGeo, si % 2 === 0 ? matSteel : matScrapPrimary);
            spike.position.set(sx, L.wallH + 0.035, 0.01 + (si % 2 === 0 ? 0.012 : -0.012));
            spike.rotation.z = (rand() - 0.5) * 0.22;
            animGroup.add(spike);
        }
        spikeGeo.dispose();
    }

    // 7. Hero Asymmetry: Salvaged Solar Warning Beacon (left post) + Rear Junction Box & Chain Loop (right post)
    const beaconX = L.postX - 0.04;
    const beaconY = L.wallH + (topTrimStyle === 'none' ? 0.04 : 0.08);
    const beaconMount = markNamedPart(makeMesh('beacon_mount_bracket', makeRoundedBox(0.11, 0.09, 0.14, 0.010, 1, 2.5), matSteel));
    beaconMount.position.set(beaconX, beaconY - 0.02, 0.09);
    animGroup.add(beaconMount);

    const beaconCore = markNamedPart(makeMesh('beacon_core_emitter', makeFaceted(new THREE.OctahedronGeometry(L.rLens * 0.62, 1)), matBeaconCore, false));
    beaconCore.position.set(beaconX, beaconY + 0.068, 0.11);
    animGroup.add(beaconCore);

    const beaconLens = markNamedPart(makeMesh('beacon_glass_dome', new THREE.CylinderGeometry(L.rLens, L.rLens * 1.08, 0.105, 12), matBeaconGlass, false));
    beaconLens.position.set(beaconX, beaconY + 0.070, 0.11);
    animGroup.add(beaconLens);

    const beaconCap = makeMesh('beacon_top_cap', new THREE.CylinderGeometry(L.rLens * 1.05, L.rLens * 1.12, 0.024, 12), matSteel);
    beaconCap.position.set(beaconX, beaconY + 0.132, 0.11);
    animGroup.add(beaconCap);

    const junctionBox = markNamedPart(makeMesh('fence_rear_junction_box', bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.24, 0.11, 0.012, 1, 2.5)), matScrapAccent));
    junctionBox.position.set(-L.postX + 0.08, 1.18, L.railZ - 0.062);
    animGroup.add(junctionBox);

    const chainRingGeo = new THREE.TorusGeometry(0.044, 0.011, 6, 12);
    for (let ci = 0; ci < 3; ci++) {
        const link = makeMesh(`fence_chain_link_${ci + 1}`, chainRingGeo, matBrass);
        link.position.set(-L.postX + 0.04, 1.48 - ci * 0.065, 0.095);
        link.rotation.y = ci % 2 === 0 ? 0.15 : Math.PI * 0.45;
        animGroup.add(link);
    }
    chainRingGeo.dispose();
    boltGeo.dispose();

    // 8. Modular 2m Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [-0.36, L.wallH * 0.62, L.panelZ + 0.06], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_fence_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}