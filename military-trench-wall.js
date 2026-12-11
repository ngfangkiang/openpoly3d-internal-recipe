// Asset: military_trench_wall | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m modular fortified trench revetment with sloped ballistic earth berm, corrugated steel interior, armored embrasure, sandbag/concertina top defense, and rear duckboard firing step.
// Rig: static_diorama (alignMode: locked, gridSnap: 2.0m, flat x = ±1.000m mating faces, shared aoYRange).

export const meta = {
    id: 'military_trench_wall',
    name: 'Military Trench Wall',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'defensive_cover', 'tiling_wall', 'tactical_fortification'],
    sceneTags: ['military', 'trench', 'wall', 'sandbag', 'barbed_wire', 'fortification', 'modular', 'bunker'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_mud', options: ['olive_mud', 'desert_sand', 'winter_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 1.8, min: 1.4, max: 2.2, step: 0.2 },
        topDefense: { type: 'select', group: 'structure', default: 'barbed_wire', options: ['none', 'sandbags', 'barbed_wire'] },
        hasFireStep: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Frontline Trench Wall', values: { colorway: 'olive_mud', accentColor: '', wallHeight: 1.8, topDefense: 'barbed_wire', hasFireStep: true, nightMode: false } },
        compact_min: { label: 'Low Bare Revetment', values: { colorway: 'olive_mud', accentColor: '', wallHeight: 1.4, topDefense: 'none', hasFireStep: false, nightMode: false } },
        grand_max: { label: 'Tall Desert Bastion', values: { colorway: 'desert_sand', accentColor: '', wallHeight: 2.2, topDefense: 'barbed_wire', hasFireStep: true, nightMode: false } },
        night_or_state: { label: 'Night Watch Trench', values: { colorway: 'olive_mud', accentColor: '#FF9E2C', wallHeight: 1.8, topDefense: 'sandbags', hasFireStep: true, nightMode: true } },
        alt_silhouette: { label: 'Winter Sandbag Wall', values: { colorway: 'winter_frost', accentColor: '#00E5FF', wallHeight: 2.0, topDefense: 'sandbags', hasFireStep: false, nightMode: false } }
    },
    relatedAssets: ['military_watchtower', 'sandbag_corner_bunker', 'tactical_ammo_crate', 'barbed_wire_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeTaperedTube, makeSmoothBlob, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_mud', 'desert_sand', 'winter_frost'], 'olive_mud');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 1.4, 2.2, 1.8);
    const topDefense = pick(options.topDefense, ['none', 'sandbags', 'barbed_wire'], 'barbed_wire');
    const hasFireStep = options.hasFireStep !== undefined ? Boolean(options.hasFireStep) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topDefense, hasFireStep, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_mud: {
            earth: '#5B5142', earthDark: '#443C31', timber: '#7A5434',
            steel: '#5A6358', hardware: '#363C42', sandbag: '#B8A582',
            crate: '#4D5E43', lantern: '#FF9E2C', stencil: '#E6D6A8'
        },
        desert_sand: {
            earth: '#B89B72', earthDark: '#947A56', timber: '#8A633C',
            steel: '#7B7464', hardware: '#3E4145', sandbag: '#D7C39B',
            crate: '#7A6B4F', lantern: '#FF9E2C', stencil: '#FFF6E5'
        },
        winter_frost: {
            earth: '#7A838C', earthDark: '#5B646E', timber: '#69513D',
            steel: '#8A96A2', hardware: '#343B44', sandbag: '#D5DEE6',
            crate: '#4E5D6B', lantern: '#00E5FF', stencil: '#F2F7FC'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_mud;
    const lanternHex = resolveHex(accentColor, pal.lantern);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        sillH: 0.18,
        sillD: 0.68,
        bermBotZ: 0.34,
        bermTopZ: 0.16,
        backZ: -0.18,
        postW: 0.11,
        postD: 0.12,
        portW: 0.56,
        portH: 0.34,
        portY: wallHeight - 0.30,
        stepH: 0.34,
        stepD: 0.44,
        hasSandbags: topDefense === 'sandbags' || topDefense === 'barbed_wire',
        hasWire: topDefense === 'barbed_wire',
        hasFireStep
    });

    const aoRange = [0, L.wallH + (L.hasSandbags ? 0.30 : 0)];
    const matEarth = makeMat('mat_trench_earth', 'stone_mineral', {
        color: pal.earth, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset, aoYRange: aoRange
    });
    const matEarthDark = makeMat('mat_trench_earth_dark', 'stone_mineral', {
        color: pal.earthDark, roughness: 0.92, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: aoRange
    });
    const matTimber = makeMat('mat_trench_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.75, metalness: 0.03,
        microTexture: true, microKind: 'wood', aoYRange: aoRange
    });
    const matSteel = makeMat('mat_trench_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82,
        microTexture: true, microKind: 'panel_lines', aoYRange: aoRange
    });
    const matHardware = makeMat('mat_trench_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal'
    });
    const matSandbag = makeMat('mat_trench_sandbag', 'cloth_accent', {
        color: pal.sandbag, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'woven_basket', aoYRange: aoRange
    });
    const matCrate = makeMat('mat_trench_crate', 'secondary_trim', {
        color: pal.crate, roughness: 0.68, metalness: 0.05,
        microTexture: true, microKind: 'wood'
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#D6F0FF', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.50, depthWrite: false, side: THREE.FrontSide
    });
    const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
        color: lanternHex, roughness: 0.12, metalness: 0.05,
        emissive: lanternHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: lanternHex, dayEmissiveIntensity: 0.25,
        nightEmissive: lanternHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matSectorDecal = makeCanvasDecal('mat_sector_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stencil;
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.stencil;
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04', w * 0.5, h * 0.44, w - 48);
        ctx.font = 'bold 26px monospace';
        ctx.fillText('DEFENSE LINE', w * 0.5, h * 0.74, w - 52);
    }, { width: 256, height: 128, roughness: 0.72, metalness: 0.05 });

    const matAmmoDecal = makeCanvasDecal('mat_ammo_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#E6C35C';
        ctx.fillRect(16, 18, w - 32, 12);
        ctx.fillRect(16, h - 30, w - 32, 12);
        ctx.font = 'bold 52px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('7.62 MM', w * 0.5, h * 0.52, w - 44);
    }, { width: 256, height: 128, roughness: 0.70, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_mud;
        const glow = rHex(applied.accentColor, p.lantern);
        if (matByName.mat_trench_earth) matByName.mat_trench_earth.color.set(p.earth);
        if (matByName.mat_trench_earth_dark) matByName.mat_trench_earth_dark.color.set(p.earthDark);
        if (matByName.mat_trench_timber) matByName.mat_trench_timber.color.set(p.timber);
        if (matByName.mat_trench_steel) matByName.mat_trench_steel.color.set(p.steel);
        if (matByName.mat_trench_hardware) matByName.mat_trench_hardware.color.set(p.hardware);
        if (matByName.mat_trench_sandbag) matByName.mat_trench_sandbag.color.set(p.sandbag);
        if (matByName.mat_trench_crate) matByName.mat_trench_crate.color.set(p.crate);
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(glow);
            setDayEmissive(matByName.mat_lantern_core, glow, 0.25);
            setNightEmissive(matByName.mat_lantern_core, glow, 1.65);
        }
    });

    const wallCoreGroup = makeGroup('trench_wall_core_grp');
    animGroup.add(wallCoreGroup);

    // 1. Primary Massing: 2.000m flat-X mud-sill plinth + sloped ballistic earth berm + parapet crown
    const mudSill = markNamedPart(makeMesh(
        'wall_mud_sill',
        makeRoundedBox(L.wallW, L.sillH, L.sillD, 0.012, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
        matEarthDark
    ));
    mudSill.position.set(0, L.sillH * 0.5, 0.06);
    wallCoreGroup.add(mudSill);

    const bermProfileYZ = [
        [L.backZ + 0.02, L.sillH - 0.02],
        [L.bermBotZ, L.sillH - 0.02],
        [L.bermTopZ, L.wallH - 0.04],
        [L.backZ + 0.02, L.wallH - 0.04]
    ];
    const bermGeo = makeBeveledExtrude(bermProfileYZ, L.wallW, 0.0, { axis: 'x', bevelSegments: 1 });
    const earthBerm = markNamedPart(makeMesh('wall_earth_berm', bermGeo, matEarth));
    earthBerm.position.set(0, 0, 0);
    wallCoreGroup.add(earthBerm);
    bermGeo.dispose();

    const parapetCap = markNamedPart(makeMesh(
        'wall_parapet_cap',
        makeRoundedBox(L.wallW, 0.09, L.bermTopZ - L.backZ + 0.04, 0.012, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
        matTimber
    ));
    parapetCap.position.set(0, L.wallH - 0.03, (L.bermTopZ + L.backZ) * 0.5);
    wallCoreGroup.add(parapetCap);

    // 2. Interior Corrugated Steel Revetment & Timber Framing (-Z defender face, strictly |x| <= 0.992m)
    const revH = L.wallH - L.sillH - 0.06;
    const revY = L.sillH + revH * 0.5;
    const revBacking = markNamedPart(makeMesh(
        'revetment_backing',
        makeRoundedBox(1.984, revH, 0.045, 0.008, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
        matSteel
    ));
    revBacking.position.set(0, revY, L.backZ);
    wallCoreGroup.add(revBacking);

    const ribCount = 8;
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10, revH - 0.04, 0.042, 0.010, 1, 2.5));
    for (let i = 0; i < ribCount; i++) {
        const rx = -0.84 + i * (1.68 / (ribCount - 1));
        const rib = makeMesh(`revetment_rib_${i + 1}`, ribGeo, matSteel);
        rib.position.set(rx, revY, L.backZ - 0.022);
        wallCoreGroup.add(rib);
    }
    ribGeo.dispose();

    const postXList = [-0.76, 0.0, 0.76];
    const postTags = ['l', 'c', 'r'];
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.wallH - 0.04, L.postD, 0.012, 1, 2.4));
    for (let i = 0; i < postXList.length; i++) {
        const px = postXList[i];
        const post = markNamedPart(makeMesh(`revetment_post_${postTags[i]}`, postGeo, matTimber));
        post.position.set(px, (L.wallH - 0.04) * 0.5, L.backZ - 0.055);
        wallCoreGroup.add(post);
    }
    postGeo.dispose();

    const walerYList = [L.sillH + 0.24, L.wallH - 0.36];
    const walerNames = ['waler_beam_bot', 'waler_beam_top'];
    const walerGeo = makeRoundedBox(1.96, 0.085, 0.068, 0.010, 1, 2.4);
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145, 0.115, 0.092, 0.008, 1, 2.5));
    let bIdx = 1;
    for (let wi = 0; wi < walerYList.length; wi++) {
        const wy = walerYList[wi];
        const waler = markNamedPart(makeMesh(walerNames[wi], walerGeo, matTimber));
        waler.position.set(0, wy, L.backZ - 0.072);
        wallCoreGroup.add(waler);
        for (const px of postXList) {
            const brk = makeMesh(`waler_bracket_${bIdx++}`, bracketGeo, matHardware);
            brk.position.set(px, wy, L.backZ - 0.072);
            wallCoreGroup.add(brk);
        }
    }
    walerGeo.dispose();
    bracketGeo.dispose();

    // 3. Armored Firing Port / Embrasure (Hero focal feature on +Z and -Z)
    const portFrame = markNamedPart(makeMesh(
        'firing_port_frame',
        makeRecessedPanel(L.portW, L.portH, 0.12, 0.055, 0.075, 0.010),
        matHardware
    ));
    portFrame.position.set(0, L.portY, L.bermTopZ + 0.045);
    wallCoreGroup.add(portFrame);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.portH + 0.06, 0.045, 0.008, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`firing_port_plate_${tag}`, cheekGeo, matSteel);
        cheek.position.set(sgn * (L.portW * 0.5 + 0.045), L.portY, L.bermTopZ + 0.065);
        wallCoreGroup.add(cheek);
    }
    cheekGeo.dispose();

    const visor = markNamedPart(makeMesh(
        'firing_port_visor',
        bakeConvexEdgeHighlight(makeRoundedBox(L.portW + 0.22, 0.055, 0.16, 0.008, 1, 2.5)),
        matHardware
    ));
    visor.position.set(0, L.portY + L.portH * 0.5 + 0.025, L.bermTopZ + 0.085);
    visor.rotation.x = 0.16;
    wallCoreGroup.add(visor);

    // Tactical Stencil Plate + Decal on front-right berm face
    const stencilPlate = markNamedPart(makeMesh(
        'sector_stencil_plate',
        makeRoundedBox(0.46, 0.24, 0.028, 0.006, 1, 2.5),
        matSteel
    ));
    stencilPlate.position.set(0.56, L.sillH + 0.52, L.bermBotZ - 0.03);
    stencilPlate.rotation.x = -0.10;
    wallCoreGroup.add(stencilPlate);
    mountSurfaceDecal('decal_sector_sign', stencilPlate, matSectorDecal, [0.42, 0.20], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Asymmetric Outer Berm Drainage Pipe & Anti-Tiling Earth Stones (+Z side)
    const pipeProfile = [[0, 0], [0.062, 0], [0.062, 0.20], [0.046, 0.20], [0.046, 0.04], [0, 0.04]];
    const pipeGeo = makeLatheProfile(pipeProfile, 12);
    const drainPipe = markNamedPart(makeMesh('berm_drain_pipe', pipeGeo, matHardware));
    drainPipe.rotation.x = Math.PI * 0.5;
    drainPipe.position.set(-0.56, L.sillH + 0.14, L.bermBotZ - 0.08);
    wallCoreGroup.add(drainPipe);
    pipeGeo.dispose();

    const drainCollar = makeMesh('berm_drain_collar', new THREE.TorusGeometry(0.064, 0.014, 6, 12), matHardware);
    drainCollar.position.set(-0.56, L.sillH + 0.14, L.bermBotZ + 0.02);
    wallCoreGroup.add(drainCollar);

    const rockCoords = [
        [-0.78, L.sillH + 0.08, L.bermBotZ + 0.01, 0.095],
        [-0.18, L.sillH + 0.34, L.bermBotZ - 0.04, 0.075],
        [0.24, L.sillH + 0.11, L.bermBotZ + 0.01, 0.085],
        [0.74, L.sillH + 0.22, L.bermBotZ - 0.02, 0.072]
    ];
    for (let i = 0; i < rockCoords.length; i++) {
        const [rx, ry, rz, rRad] = rockCoords[i];
        const rockGeo = makeFaceted(makeSmoothBlob(rRad, { wSeg: 6, hSeg: 5, amp: 0.18, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.85, seed: i * 17 + 5 }));
        const rock = makeMesh(`berm_stone_${i + 1}`, rockGeo, matEarthDark);
        rock.position.set(rx, ry, rz);
        rock.rotation.set((rand() - 0.5) * 0.25, rand() * 0.6, (rand() - 0.5) * 0.2);
        wallCoreGroup.add(rock);
        rockGeo.dispose();
    }

    // 4. Structure Knob A: Sandbag Parapet Crown & Concertina Barbed Wire
    if (L.hasSandbags) {
        const bagGeo = makeRoundedBox(0.38, 0.145, 0.22, 0.052, 2, 2.2);
        const row1X = [-0.74, -0.34, 0.34, 0.74];
        for (let i = 0; i < row1X.length; i++) {
            const bag = makeMesh(`sandbag_row1_${i + 1}`, bagGeo, matSandbag);
            bag.position.set(row1X[i], L.wallH + 0.068, 0.06 + (rand() - 0.5) * 0.025);
            bag.rotation.set((rand() - 0.5) * 0.06, (rand() - 0.5) * 0.10, (rand() - 0.5) * 0.06);
            wallCoreGroup.add(bag);
        }
        const row2X = [-0.60, 0.60];
        for (let i = 0; i < row2X.length; i++) {
            const bag = makeMesh(`sandbag_row2_${i + 1}`, bagGeo, matSandbag);
            bag.position.set(row2X[i], L.wallH + 0.195, 0.07 + (rand() - 0.5) * 0.02);
            bag.rotation.set((rand() - 0.5) * 0.07, (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.06);
            wallCoreGroup.add(bag);
        }
        bagGeo.dispose();
    }

    if (L.hasWire) {
        const picketX = [-0.78, 0.0, 0.78];
        const picketTags = ['l', 'c', 'r'];
        const picketGeo = makeRoundedBox(0.036, 0.52, 0.036, 0.006, 1, 2.5);
        for (let i = 0; i < picketX.length; i++) {
            const p = markNamedPart(makeMesh(`wire_picket_${picketTags[i]}`, picketGeo, matHardware));
            p.position.set(picketX[i], L.wallH + 0.20, 0.18);
            p.rotation.x = 0.28;
            wallCoreGroup.add(p);
        }
        picketGeo.dispose();

        const wireY = L.wallH + 0.34;
        const wireZ = 0.24;
        const coilPtsA = [];
        const coilPtsB = [];
        const steps = 44;
        const loops = 5.5;
        for (let i = 0; i <= steps; i++) {
            const u = i / steps;
            const x = -0.92 + u * 1.84;
            const ang = u * loops * Math.PI * 2;
            const rCoil = 0.135;
            coilPtsA.push([x, wireY + Math.sin(ang) * rCoil, wireZ + Math.cos(ang) * rCoil]);
            coilPtsB.push([x, wireY + Math.sin(ang + Math.PI) * (rCoil * 0.78), wireZ + Math.cos(ang + Math.PI) * (rCoil * 0.78)]);
        }
        const coilGeoA = makeTaperedTube(coilPtsA, 0.011, 44, 6);
        const coilGeoB = makeTaperedTube(coilPtsB, 0.009, 44, 6);
        const coilA = markNamedPart(makeMesh('concertina_wire_outer', coilGeoA, matHardware));
        const coilB = markNamedPart(makeMesh('concertina_wire_inner', coilGeoB, matHardware));
        wallCoreGroup.add(coilA, coilB);
        coilGeoA.dispose();
        coilGeoB.dispose();
    }

    // 5. Structure Knob B: Rear Duckboard Firing Step + Ammo Crate + Storm Lantern (-Z interior)
    const fireStepGroup = makeGroup('fire_step_grp');
    if (L.hasFireStep) {
        animGroup.add(fireStepGroup);
        const stepZ = L.backZ - L.stepD * 0.5 - 0.06;
        const legGeo = makeRoundedBox(0.085, L.stepH, L.stepD - 0.04, 0.010, 1, 2.4);
        for (const [li, lx] of [[-0.76], [0.0], [0.76]].map((v, idx) => [idx + 1, v[0]])) {
            const leg = makeMesh(`fire_step_leg_${li}`, legGeo, matTimber);
            leg.position.set(lx, L.stepH * 0.5, stepZ);
            fireStepGroup.add(leg);
        }
        legGeo.dispose();

        const slatGeo = makeRoundedBox(1.92, 0.042, 0.072, 0.008, 1, 2.4);
        for (let si = 0; si < 5; si++) {
            const sz = stepZ - 0.165 + si * 0.0825;
            const slat = makeMesh(`fire_step_slat_${si + 1}`, slatGeo, matTimber);
            slat.position.set(0, L.stepH + 0.015, sz);
            fireStepGroup.add(slat);
        }
        slatGeo.dispose();

        // Left-rear Ammo Crate seated onto firing step
        const crateBody = markNamedPart(makeMesh('ammo_crate_body', makeRoundedBox(0.46, 0.24, 0.28, 0.012, 1, 2.5), matCrate));
        crateBody.position.set(-0.56, L.stepH + 0.145, stepZ - 0.02);
        crateBody.rotation.y = 0.14;
        fireStepGroup.add(crateBody);

        const crateLid = makeMesh('ammo_crate_lid', bakeConvexEdgeHighlight(makeRoundedBox(0.49, 0.045, 0.30, 0.010, 1, 2.5)), matCrate);
        crateLid.position.set(-0.56, L.stepH + 0.275, stepZ - 0.02);
        crateLid.rotation.y = 0.14;
        fireStepGroup.add(crateLid);

        mountSurfaceDecal('decal_ammo_stencil', crateBody, matAmmoDecal, [0.34, 0.16], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        // Right-rear Hanging Trench Storm Lantern (Night focal point)
        const lanX = 0.76;
        const lanY = Math.min(L.wallH - 0.42, 1.32);
        const lanZ = L.backZ - 0.17;
        const lanHook = makeMesh('lantern_bracket', makeRoundedBox(0.042, 0.042, 0.16, 0.008, 1, 2.5), matHardware);
        lanHook.position.set(lanX, lanY + 0.14, L.backZ - 0.12);
        const lanCap = makeMesh('lantern_cap', makeLatheProfile([[0, 0.08], [0.068, 0.05], [0.074, 0], [0, 0]], 12), matHardware);
        lanCap.position.set(lanX, lanY + 0.05, lanZ);
        const lanBase = makeMesh('lantern_base', makeLatheProfile([[0, 0], [0.064, 0], [0.058, 0.05], [0, 0.05]], 12), matHardware);
        lanBase.position.set(lanX, lanY - 0.10, lanZ);
        const lanGlass = markNamedPart(makeMesh('lantern_glass', makeLatheProfile([[0, 0], [0.048, 0], [0.054, 0.06], [0.048, 0.11], [0, 0.11]], 12), matGlass, false));
        lanGlass.position.set(lanX, lanY - 0.055, lanZ);
        const lanCore = markNamedPart(makeMesh('lantern_core', makeFaceted(new THREE.OctahedronGeometry(0.026, 0)), matLanternCore, false));
        lanCore.position.set(lanX, lanY, lanZ);
        fireStepGroup.add(lanHook, lanCap, lanBase, lanGlass, lanCore);
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('mount_point_1', animGroup, [0, L.portY - L.portH * 0.5 + 0.04, L.bermTopZ + 0.06], [0, 0, 0], { accepts: ['weapon_ranged', 'prop_small'] });

    addAutoCollider(wallCoreGroup, { name: 'col_trench_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (L.hasFireStep) {
        addAutoCollider(fireStepGroup, { name: 'col_fire_step', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}