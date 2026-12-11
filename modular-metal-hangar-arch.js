// Asset: modular_metal_hangar_arch | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: #12 modular_2m_kit (2.000m grid-locked pass-through metal hangar bulkhead arch)
// Rig: static_diorama | Pivot: bottom-center | Align: locked

export const meta = {
    id: 'modular_metal_hangar_arch',
    name: 'Modular Metal Hangar Arch',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'pass_through_arch', 'tiling_wall', 'industrial_lighting'],
    sceneTags: ['hangar', 'arch', 'metal', 'modular', 'industrial', 'scifi', 'bulkhead'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'titanium_hull', options: ['titanium_hull', 'orbital_amber', 'naval_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.6, step: 0.2 },
        archSpan: { type: 'number', group: 'proportion', default: 1.24, min: 1.04, max: 1.36, step: 0.08 },
        hasOverheadRig: { type: 'boolean', group: 'structure', default: true },
        hasSideGussets: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Titanium Hangar Arch', values: { colorway: 'titanium_hull', accentColor: '', wallHeight: 3.0, archSpan: 1.24, hasOverheadRig: true, hasSideGussets: true, nightMode: false } },
        compact_min: { label: 'Compact Bare Bulkhead', values: { colorway: 'titanium_hull', accentColor: '', wallHeight: 2.6, archSpan: 1.04, hasOverheadRig: false, hasSideGussets: false, nightMode: false } },
        grand_max: { label: 'Tall Heavy Bay Arch', values: { colorway: 'orbital_amber', accentColor: '', wallHeight: 3.6, archSpan: 1.36, hasOverheadRig: true, hasSideGussets: true, nightMode: false } },
        night_or_state: { label: 'Night Ops Illuminated', values: { colorway: 'naval_slate', accentColor: '#00E5FF', wallHeight: 3.0, archSpan: 1.24, hasOverheadRig: true, hasSideGussets: false, nightMode: true } },
        alt_silhouette: { label: 'Reinforced Cargo Arch', values: { colorway: 'orbital_amber', accentColor: '#FF9E2C', wallHeight: 3.2, archSpan: 1.12, hasOverheadRig: false, hasSideGussets: true, nightMode: false } }
    },
    relatedAssets: ['modular_hangar_blast_wall', 'industrial_gantry_catwalk', 'hangar_cargo_pallet_rack', 'heavy_airlock_bulkhead_door'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['titanium_hull', 'orbital_amber', 'naval_slate'], 'titanium_hull');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.6, 3.0);
    const archSpan = clamp(options.archSpan, 1.04, 1.36, 1.24);
    const hasOverheadRig = options.hasOverheadRig !== undefined ? Boolean(options.hasOverheadRig) : true;
    const hasSideGussets = options.hasSideGussets !== undefined ? Boolean(options.hasSideGussets) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, archSpan, hasOverheadRig, hasSideGussets, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        titanium_hull: { hull: '#A7B4C2', frame: '#444E5A', steel: '#C2CDD8', plinth: '#505761', hazard: '#D89B2E', beacon: '#00E5FF' },
        orbital_amber: { hull: '#C6B79E', frame: '#464C54', steel: '#B9C4CF', plinth: '#4D5259', hazard: '#E07A22', beacon: '#FF9E2C' },
        naval_slate: { hull: '#5F7185', frame: '#333C47', steel: '#B4C1CE', plinth: '#3E454F', hazard: '#D4A24C', beacon: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.titanium_hull;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const wallW = 2.0;
    const corniceH = 0.24;
    const archHalfW = archSpan * 0.5;
    const pierW = (wallW - archSpan) * 0.5;
    const archClearH = Math.min(wallHeight - corniceH - 0.36, 2.38);

    const L = strictLayout({
        wallW,
        wallH: wallHeight,
        wallD: 0.36,
        corniceH,
        dadoH: 0.42,
        archW: archSpan,
        archHalfW,
        pierW,
        archClearH,
        chamfer: 0.24,
        ribW: 0.08,
        rConduit: 0.022,
        rRivet: 0.015,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matHull = makeMat('mat_hangar_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.48,
        microTexture: true, microKind: 'panel_lines', normalScale: 0.45,
        weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matFrame = makeMat('mat_hangar_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.56, metalness: 0.42, hdrMetalness: 0.72,
        microTexture: true, microKind: 'metal', normalScale: 0.35,
        weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matSteel = makeMat('mat_hangar_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matPlinth = makeMat('mat_hangar_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', normalScale: 0.3,
        aoYRange: [0, L.wallH]
    });
    const matHazard = makeMat('mat_hangar_hazard', 'metal_hardware', {
        color: pal.hazard, roughness: 0.32, metalness: 0.50, hdrMetalness: 0.78
    });
    const matLens = makeMat('mat_hangar_lens', 'glass_clear', {
        color: '#BCE8FA', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matBeacon = makeMat('mat_hangar_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.30,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matDecalBay = makeCanvasDecal('mat_hangar_bay_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B323B';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.hazard;
        for (let i = 0; i < 6; i++) {
            const x0 = 26 + i * 30;
            ctx.beginPath();
            ctx.moveTo(x0, h - 22);
            ctx.lineTo(x0 + 14, h - 22);
            ctx.lineTo(x0 + 26, h - 46);
            ctx.lineTo(x0 + 12, h - 46);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BAY-04', w * 0.5, h * 0.40, w - 72);
        ctx.fillStyle = '#9FB3C8';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('CLEARANCE 2.4M', w * 0.66, h * 0.74, w * 0.56);
    }, { width: 512, height: 256, roughness: 0.44, metalness: 0.14, alphaTest: 0.1 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.titanium_hull;
        const b = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_hangar_hull) matByName.mat_hangar_hull.color.set(p.hull);
        if (matByName.mat_hangar_frame) matByName.mat_hangar_frame.color.set(p.frame);
        if (matByName.mat_hangar_steel) matByName.mat_hangar_steel.color.set(p.steel);
        if (matByName.mat_hangar_plinth) matByName.mat_hangar_plinth.color.set(p.plinth);
        if (matByName.mat_hangar_hazard) matByName.mat_hangar_hazard.color.set(p.hazard);
        if (matByName.mat_hangar_beacon) {
            matByName.mat_hangar_beacon.color.set(b);
            setDayEmissive(matByName.mat_hangar_beacon, b, 0.30);
            setNightEmissive(matByName.mat_hangar_beacon, b, 1.55);
        }
    });

    // 1. Primary 2.000m Grid-Locked Bulkhead Piers, Chamfered Arch Header & Cornice
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.pierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const pierMeshes = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.pierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matHull));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);
        pierMeshes[tag] = pier;

        const dadoInnerX = L.archHalfW + L.ribW + 0.008;
        const dadoOuterX = 0.992;
        const dadoW = Math.max(0.12, dadoOuterX - dadoInnerX);
        const dadoX = sgn * (dadoInnerX + dadoW * 0.5);
        const dado = makeMesh(`wall_dado_${tag}`, makeRoundedBox(dadoW, L.dadoH, L.wallD + 0.048, 0.012, 1, 2.5), matPlinth);
        dado.position.set(dadoX, L.dadoH * 0.5, 0);
        animGroup.add(dado);
    }
    pierGeo.dispose();

    const headerPts = [
        [-L.archHalfW, L.archClearH - L.chamfer],
        [-L.archHalfW, pierH],
        [L.archHalfW, pierH],
        [L.archHalfW, L.archClearH - L.chamfer],
        [L.archHalfW - L.chamfer, L.archClearH],
        [-L.archHalfW + L.chamfer, L.archClearH]
    ];
    const headerGeo = makeBeveledExtrude(headerPts, L.wallD - 0.016, 0.008, { axis: 'z', cornerRadius: 0.008, bevelSegments: 2 });
    const headerMesh = markNamedPart(makeMesh('wall_arch_header', headerGeo, matHull));
    headerMesh.position.set(0, 0, 0);
    animGroup.add(headerMesh);
    headerGeo.dispose();

    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.08, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }), matFrame));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    // 2. Sculpted Octagonal Steel Arch Collar Rib & Keystone
    const rW = L.ribW;
    const ribPts = [
        [-L.archHalfW - rW, 0],
        [-L.archHalfW - rW, L.archClearH - L.chamfer + rW * 0.42],
        [-L.archHalfW + L.chamfer - rW * 0.42, L.archClearH + rW],
        [L.archHalfW - L.chamfer + rW * 0.42, L.archClearH + rW],
        [L.archHalfW + rW, L.archClearH - L.chamfer + rW * 0.42],
        [L.archHalfW + rW, 0],
        [L.archHalfW, 0],
        [L.archHalfW, L.archClearH - L.chamfer],
        [L.archHalfW - L.chamfer, L.archClearH],
        [-L.archHalfW + L.chamfer, L.archClearH],
        [-L.archHalfW, L.archClearH - L.chamfer],
        [-L.archHalfW, 0]
    ];
    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, L.wallD + 0.06, 0.010, { axis: 'z', cornerRadius: 0.008, bevelSegments: 2 }));
    const archRib = markNamedPart(makeMesh('arch_rib_collar', ribGeo, matFrame));
    archRib.position.set(0, 0, 0);
    animGroup.add(archRib);
    ribGeo.dispose();

    const keystonePts = [[-0.14, 0.09], [0.14, 0.09], [0.10, -0.07], [-0.10, -0.07]];
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keystonePts, L.wallD + 0.092, 0.010, { axis: 'z', cornerRadius: 0.010, bevelSegments: 2 }));
    const keystone = markNamedPart(makeMesh('arch_keystone', keystoneGeo, matHazard));
    keystone.position.set(0, L.archClearH + rW * 0.72, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    // 3. Front & Back Vertical I-Beam Pilaster Stiffeners + Roof Deck Detail (4-View Polish)
    const pilasterH = pierH - L.dadoH - 0.04;
    const pilasterY = L.dadoH + pilasterH * 0.5 + 0.01;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, pilasterH, 0.048, 0.008, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * Math.min(0.92, L.archHalfW + rW + Math.max(0.06, (0.98 - L.archHalfW - rW) * 0.58));
        const pFront = makeMesh(`pilaster_front_${tag}`, pilasterGeo, matFrame);
        pFront.position.set(px, pilasterY, L.wallD * 0.5 + 0.012);
        const pBack = makeMesh(`pilaster_back_${tag}`, pilasterGeo, matFrame);
        pBack.position.set(px, pilasterY, -(L.wallD * 0.5 + 0.012));
        animGroup.add(pFront, pBack);
    }
    pilasterGeo.dispose();

    const topDeck = markNamedPart(makeMesh('top_deck_plate', makeRoundedBox(1.84, 0.036, L.wallD + 0.02, 0.008, 1, 2.5), matHull));
    topDeck.position.set(0, L.wallH + 0.014, 0);
    animGroup.add(topDeck);

    const topVentGeo = makeRecessedPanel(0.38, 0.042, 0.24, 0.032, 0.024, 0.006, { upAxis: '+y' });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const vent = makeMesh(`top_vent_${tag}`, topVentGeo, matSteel);
        vent.position.set(sgn * 0.44, L.wallH + 0.046, 0);
        animGroup.add(vent);
    }
    topVentGeo.dispose();

    // 4. Localized Clearance Beacon Strips & Bay Stencil Nameplate Decal
    const stripH = Math.min(0.86, L.archClearH - L.chamfer - 0.58);
    const stripY = L.dadoH + stripH * 0.5 + 0.14;
    const stripGeo = makeRoundedBox(0.024, stripH, 0.028, 0.004, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const strip = makeMesh(`beacon_strip_${tag}`, stripGeo, matBeacon, false);
        strip.position.set(sgn * (L.archHalfW + rW * 0.5), stripY, L.wallD * 0.5 + 0.026);
        animGroup.add(strip);
    }
    stripGeo.dispose();

    const plateH = Math.min(0.22, Math.max(0.14, (pierH - L.archClearH - rW) * 0.62));
    const plateY = L.archClearH + rW + (pierH - L.archClearH - rW) * 0.52;
    const bayPlate = markNamedPart(makeMesh('bay_nameplate', makeRoundedBox(0.50, plateH, 0.026, 0.006, 1, 2.5), matSteel));
    bayPlate.position.set(0, plateY, L.wallD * 0.5 - 0.002);
    animGroup.add(bayPlate);
    mountSurfaceDecal('decal_bay_sign', bayPlate, matDecalBay, [0.46, plateH - 0.02], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 5. Asymmetric Emergency Shutoff Box & 1.5x Chunky Hardware Rivets
    const shutoffX = -(L.archHalfW + rW + Math.max(0.055, (0.96 - L.archHalfW - rW) * 0.45));
    const shutoffBox = markNamedPart(makeMesh('shutoff_box', makeRoundedBox(0.11, 0.16, 0.064, 0.008, 1, 2.5), matHazard));
    shutoffBox.position.set(shutoffX, 1.24, L.wallD * 0.5 + 0.036);
    const shutoffLever = makeMesh('shutoff_lever', makeRoundedBox(0.022, 0.08, 0.036, 0.005, 1, 2.4), matSteel);
    shutoffLever.position.set(shutoffX + 0.048, 1.26, L.wallD * 0.5 + 0.048);
    animGroup.add(shutoffBox, shutoffLever);

    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.022, 6);
    rivetGeo.rotateX(Math.PI * 0.5);
    const rivetCoords = [
        [-L.archHalfW - rW * 0.5, 0.56, L.wallD * 0.5 + 0.028],
        [L.archHalfW + rW * 0.5, 0.56, L.wallD * 0.5 + 0.028],
        [-L.archHalfW - rW * 0.5, L.archClearH - L.chamfer, L.wallD * 0.5 + 0.028],
        [L.archHalfW + rW * 0.5, L.archClearH - L.chamfer, L.wallD * 0.5 + 0.028],
        [-L.archHalfW - rW * 0.5, 0.56, -(L.wallD * 0.5 + 0.028)],
        [L.archHalfW + rW * 0.5, 0.56, -(L.wallD * 0.5 + 0.028)],
        [-L.archHalfW - rW * 0.5, L.archClearH - L.chamfer, -(L.wallD * 0.5 + 0.028)],
        [L.archHalfW + rW * 0.5, L.archClearH - L.chamfer, -(L.wallD * 0.5 + 0.028)]
    ];
    for (let i = 0; i < rivetCoords.length; i++) {
        const rv = makeMesh(`rivet_${i + 1}`, rivetGeo, matSteel);
        rv.position.set(rivetCoords[i][0], rivetCoords[i][1], rivetCoords[i][2]);
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    // 6. Optional Structure Module A: Side Gusset Struts, Junction Bays & Base Bumpers
    if (hasSideGussets) {
        const bayW = Math.min(0.18, Math.max(0.12, (0.96 - L.archHalfW - rW) * 0.72));
        const bayGeo = makeRecessedPanel(bayW, 0.34, 0.056, 0.022, 0.032, 0.006, { upAxis: '+z' });
        const hatchGeo = makeRecessedPanel(bayW, 0.34, 0.056, 0.022, 0.032, 0.006, { upAxis: '-z' });
        const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.28, L.wallD + 0.11, 0.012, 1, 2.6));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * Math.min(0.90, L.archHalfW + rW + bayW * 0.5 + 0.02);

            const jBay = makeMesh(`junction_bay_${tag}`, bayGeo, matFrame);
            jBay.position.set(bx, 1.72, L.wallD * 0.5 + 0.022);
            const jHatch = makeMesh(`junction_hatch_b${tag}`, hatchGeo, matFrame);
            jHatch.position.set(bx, 1.56, -(L.wallD * 0.5 + 0.022));
            animGroup.add(jBay, jHatch);

            const bumper = markNamedPart(makeMesh(`bumper_guard_${tag}`, bumperGeo, matHazard));
            bumper.position.set(sgn * (L.archHalfW + 0.036), 0.17, 0);
            animGroup.add(bumper);

            const strutZ = L.wallD * 0.5 + 0.016;
            const pA = [sgn * (L.archHalfW + rW * 0.55), L.archClearH - L.chamfer - 0.12, strutZ];
            const pB = [sgn * (L.archHalfW - L.chamfer + 0.06), L.archClearH + rW * 0.55, strutZ];
            makeStrutBetween(`gusset_strut_f${tag}`, pA, pB, 0.018, matSteel, { embed: 0.016, radialSeg: 8, parent: animGroup });

            const pAb = [pA[0], pA[1], -strutZ];
            const pBb = [pB[0], pB[1], -strutZ];
            makeStrutBetween(`gusset_strut_b${tag}`, pAb, pBb, 0.018, matSteel, { embed: 0.016, radialSeg: 8, parent: animGroup });
        }
        bayGeo.dispose();
        hatchGeo.dispose();
        bumperGeo.dispose();
    }

    // 7. Optional Structure Module B: Overhead Conduit Tray, Floodlights & Gantry Lugs
    if (hasOverheadRig) {
        const trayY = L.wallH - L.corniceH * 0.52;
        const tray = markNamedPart(makeMesh('overhead_tray', makeRoundedBox(1.92, 0.048, 0.072, 0.008, 1, 2.5), matFrame));
        tray.position.set(0, trayY, L.wallD * 0.5 + 0.056);
        animGroup.add(tray);

        const pipeGeo = new THREE.CylinderGeometry(L.rConduit, L.rConduit, 1.94, 8);
        pipeGeo.rotateZ(Math.PI * 0.5);
        for (const [idx, zOff] of [[1, L.wallD * 0.5 + 0.074], [2, -(L.wallD * 0.5 + 0.062)]]) {
            const pipe = makeMesh(`overhead_conduit_${idx}`, pipeGeo, matSteel);
            pipe.position.set(0, trayY + 0.036, zOff);
            animGroup.add(pipe);
        }
        pipeGeo.dispose();

        const clampGeo = makeRoundedBox(0.042, 0.088, 0.084, 0.006, 1, 2.5);
        for (const [ci, cx] of [[1, -0.68], [2, 0], [3, 0.68]]) {
            const cMesh = makeMesh(`conduit_clamp_${ci}`, clampGeo, matHazard);
            cMesh.position.set(cx, trayY + 0.022, L.wallD * 0.5 + 0.058);
            animGroup.add(cMesh);
        }
        clampGeo.dispose();

        const lampBoxGeo = makeRoundedBox(0.18, 0.078, 0.11, 0.010, 1, 2.5);
        const lampCoreGeo = makeRoundedBox(0.14, 0.028, 0.068, 0.006, 1, 2.4);
        const lampLensGeo = makeRoundedBox(0.15, 0.018, 0.078, 0.004, 1, 2.4);
        const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.06, 0], [0.06, 0], [0.036, 0.11], [-0.036, 0.11]], 0.042, 0.006, { axis: 'z', cornerRadius: 0.006 }));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * Math.min(0.62, L.archHalfW * 0.84);
            const ly = L.wallH - L.corniceH - 0.036;
            const lz = L.wallD * 0.5 + 0.068;

            const housing = markNamedPart(makeMesh(`lamp_housing_${tag}`, lampBoxGeo, matFrame));
            housing.position.set(lx, ly, lz);
            const core = makeMesh(`lamp_core_${tag}`, lampCoreGeo, matBeacon, false);
            core.position.set(lx, ly - 0.034, lz);
            const lens = makeMesh(`lamp_lens_${tag}`, lampLensGeo, matLens, false);
            lens.position.set(lx, ly - 0.044, lz);
            animGroup.add(housing, core, lens);

            const lug = makeMesh(`gantry_lug_${tag}`, lugGeo, matSteel);
            lug.position.set(sgn * 0.78, L.wallH + 0.026, 0);
            animGroup.add(lug);
        }
        lampBoxGeo.dispose();
        lampCoreGeo.dispose();
        lampLensGeo.dispose();
        lugGeo.dispose();
    }

    // 8. 2.000m Grid Snap Sockets & Pass-Through Arch Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(pierMeshes.l, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes.r, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerMesh, cornice], { name: 'col_arch_header', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}