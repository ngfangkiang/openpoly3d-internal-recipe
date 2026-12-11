// Asset: staircase_choke_point | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m grid-locked modular fortified stairwell bottleneck with hinged steel choke gate,
// narrowed blast cheek piers, sloped handrails, landing grating, and bulkhead warning lamps.

export const meta = {
    id: 'staircase_choke_point',
    name: 'Staircase Choke Point',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tactical_cover', 'staircase_elevation'],
    sceneTags: ['staircase', 'choke_point', 'modular', 'fortified', 'tactical', 'corridor', 'barricade'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_concrete', options: ['tactical_concrete', 'fortress_slate', 'facility_clean'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        stepCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        chokeBarricade: { type: 'select', group: 'structure', default: 'steel_gate', options: ['open_stairs', 'steel_gate', 'fortified_bunker'] },
        openAmount: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Tactical Steel Choke',
            values: { colorway: 'tactical_concrete', accentColor: '', wallHeight: 3.0, stepCount: 6, chokeBarricade: 'steel_gate', openAmount: 0.15, nightMode: false }
        },
        compact_min: {
            label: 'Low Open Stairwell',
            values: { colorway: 'facility_clean', accentColor: '', wallHeight: 2.6, stepCount: 4, chokeBarricade: 'open_stairs', openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Fortified Bunker Choke',
            values: { colorway: 'tactical_concrete', accentColor: '', wallHeight: 3.4, stepCount: 8, chokeBarricade: 'fortified_bunker', openAmount: 0.75, nightMode: false }
        },
        night_or_state: {
            label: 'Night Alert Bunker',
            values: { colorway: 'fortress_slate', accentColor: '#FF9E2C', wallHeight: 3.0, stepCount: 6, chokeBarricade: 'fortified_bunker', openAmount: 0.45, nightMode: true }
        },
        alt_silhouette: {
            label: 'Slate Open Breach',
            values: { colorway: 'fortress_slate', accentColor: '#00E5FF', wallHeight: 3.2, stepCount: 5, chokeBarricade: 'open_stairs', openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['reinforced_corridor_wall', 'tactical_security_bulkhead', 'modular_catwalk_landing', 'fortified_corner_pillbox'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_concrete', 'fortress_slate', 'facility_clean'], 'tactical_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const stepCount = clampInt(options.stepCount, 4, 8, 6);
    const chokeBarricade = pick(options.chokeBarricade, ['open_stairs', 'steel_gate', 'fortified_bunker'], 'steel_gate');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.15);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, stepCount, chokeBarricade, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tactical_concrete: {
            wall: '#7C838C', trim: '#565D66', step: '#6B727B', steel: '#3B424C',
            tread: '#4B535E', hazard: '#E5A926', bag: '#9B896C', glass: '#B5E2F5', glow: '#FF9E2C'
        },
        fortress_slate: {
            wall: '#5A626D', trim: '#3D444E', step: '#4C535E', steel: '#2E343D',
            tread: '#3E4550', hazard: '#D48A2A', bag: '#7A6E5A', glass: '#9BC8DE', glow: '#FF9E2C'
        },
        facility_clean: {
            wall: '#C8D0D8', trim: '#8B95A2', step: '#9AA4B0', steel: '#45505E',
            tread: '#5B6776', hazard: '#2F6FD6', bag: '#7E8894', glass: '#AEE4FA', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_concrete;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasFullGate = chokeBarricade !== 'open_stairs';
    const isFortified = chokeBarricade === 'fortified_bunker';

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        wallH: wallHeight,
        sideWallW: 0.24,
        corniceH: 0.18,
        dadoH: 0.44,
        innerHalfW: 0.76,
        landingY: 1.12,
        stairFrontZ: 0.88,
        stairTopZ: -0.32,
        stairRunZ: 1.20,
        landingDepth: 0.68,
        chokeZ: -0.34,
        pierW: 0.30,
        pierD: 0.34,
        throatW: 0.92,
        stepCount,
        treadThick: 0.024,
        rRail: 0.022,
        rPost: 0.020,
        rBulb: 0.044,
        gateH: hasFullGate ? Math.min(1.54, wallHeight - 0.18 - 1.12 - 0.24) : 0.92,
        lintelY: wallHeight - 0.18 - 0.11
    });

    const matWall = makeMat('mat_choke_wall', 'stone_mineral', {
        color: pal.wall, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH],
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_choke_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.82, metalness: 0.04, aoYRange: [0, L.wallH],
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStep = makeMat('mat_choke_step', 'stone_mineral', {
        color: pal.step, roughness: 0.86, metalness: 0.02, aoYRange: [0, L.landingY + 0.1],
        microTexture: true, microKind: 'stone'
    });
    const matSteel = makeMat('mat_choke_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'panel_lines'
    });
    const matTread = makeMat('mat_choke_tread', 'metal_hardware', {
        color: pal.tread, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82,
        microTexture: true, microKind: 'knurled_grip'
    });
    const matHazard = makeMat('mat_choke_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.44, metalness: 0.14
    });
    const matBag = makeMat('mat_choke_sandbag', 'cloth_accent', {
        color: pal.bag, roughness: 0.86, metalness: 0.01,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_choke_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.44, depthWrite: false
    });
    const matGlow = makeMat('mat_choke_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matDecalHazard = makeCanvasDecal('mat_decal_choke_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#252A30';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E5A926';
        for (let i = -h; i < w + h; i += 44) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 22, 0);
            ctx.lineTo(i - h + 22, h);
            ctx.lineTo(i - h, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#181C20';
        ctx.lineWidth = 10;
        ctx.strokeRect(5, 5, w - 10, h - 10);
    }, { width: 256, height: 128, roughness: 0.62, metalness: 0.06, transparent: false });

    const matDecalSign = makeCanvasDecal('mat_decal_choke_sign', (ctx, w, h) => {
        ctx.fillStyle = '#232931';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E5A926';
        ctx.fillRect(10, 10, w - 20, 46);
        ctx.fillStyle = '#181C22';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CHOKE PT', w * 0.5, 34, w - 32);
        ctx.fillStyle = '#EEF3F8';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('SEC-04', w * 0.5, 102, w - 32);
        ctx.fillStyle = '#9BA6B2';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('CLEAR STAIRS', w * 0.5, 152, w - 32);
        ctx.strokeStyle = '#E5A926';
        ctx.lineWidth = 6;
        ctx.strokeRect(6, 6, w - 12, h - 12);
    }, { width: 256, height: 192, roughness: 0.55, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_concrete;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_choke_wall) matByName.mat_choke_wall.color.set(p.wall);
        if (matByName.mat_choke_trim) matByName.mat_choke_trim.color.set(p.trim);
        if (matByName.mat_choke_step) matByName.mat_choke_step.color.set(p.step);
        if (matByName.mat_choke_steel) matByName.mat_choke_steel.color.set(p.steel);
        if (matByName.mat_choke_tread) matByName.mat_choke_tread.color.set(p.tread);
        if (matByName.mat_choke_hazard) matByName.mat_choke_hazard.color.set(p.hazard);
        if (matByName.mat_choke_sandbag) matByName.mat_choke_sandbag.color.set(p.bag);
        if (matByName.mat_choke_glass) matByName.mat_choke_glass.color.set(p.glass);
        if (matByName.mat_choke_glow) {
            matByName.mat_choke_glow.color.set(g);
            setDayEmissive(matByName.mat_choke_glow, g, 0.32);
            setNightEmissive(matByName.mat_choke_glow, g, 1.65);
        }
    });

    // 1. Primary 2.000m Grid-Locked Flanking Walls, Cornices & Inner Dadoes
    const sideWallH = L.wallH - L.corniceH;
    const sideWallGeo = makeRoundedBox(L.sideWallW, sideWallH, L.tileD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const corniceGeo = makeRoundedBox(L.sideWallW, L.corniceH, L.tileD, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(0.032, L.dadoH, L.tileD - 0.024, 0.008, 1, 2.5);
    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.016, sideWallH - 0.012, L.pierD, 0.014, 2, 2.4));
    const pierCapGeo = makeRoundedBox(L.pierW + 0.024, 0.072, L.pierD + 0.036, 0.010, 1, 2.6);
    const pierNicheGeo = makeRecessedPanel(L.pierW - 0.06, 0.62, 0.064, 0.036, 0.040, 0.008, { upAxis: '+z' });

    const pierMeshes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'r' : 'l';
        const wallX = sgn * (L.tileW * 0.5 - L.sideWallW * 0.5);

        const wallMesh = markNamedPart(makeMesh(`side_wall_${tag}`, sideWallGeo, matWall));
        wallMesh.position.set(wallX, sideWallH * 0.5, 0);
        animGroup.add(wallMesh);

        const corniceMesh = markNamedPart(makeMesh(`wall_cornice_${tag}`, corniceGeo, matTrim));
        corniceMesh.position.set(wallX, L.wallH - L.corniceH * 0.5, 0);
        animGroup.add(corniceMesh);

        const dadoMesh = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dadoMesh.position.set(sgn * (L.innerHalfW - 0.010), L.dadoH * 0.5 + 0.006, 0);
        animGroup.add(dadoMesh);

        // Inner vertical wall relief ribs for anti-tiling architectural rhythm
        for (const [ri, rz] of [[1, 0.52], [2, -0.78]]) {
            const rib = makeMesh(`wall_rib_${tag}_${ri}`, makeRoundedBox(0.048, sideWallH - 0.06, 0.11, 0.008, 1, 2.6), matTrim);
            rib.position.set(sgn * (L.innerHalfW - 0.018), sideWallH * 0.5, rz);
            animGroup.add(rib);
        }

        // Choke-point narrowing blast cheek pier
        const pierX = sgn * (L.throatW * 0.5 + L.pierW * 0.5);
        const pierMesh = markNamedPart(makeMesh(`choke_pier_${tag}`, pierGeo, matTrim));
        pierMesh.position.set(pierX + sgn * 0.008, (sideWallH - 0.012) * 0.5, L.chokeZ);
        animGroup.add(pierMesh);
        pierMeshes.push({ sgn, tag, mesh: pierMesh, pierX });

        const pierCap = makeMesh(`choke_pier_cap_${tag}`, pierCapGeo, matSteel);
        pierCap.position.set(pierX, L.landingY + 0.036, L.chokeZ);
        animGroup.add(pierCap);

        const pierNiche = makeMesh(`choke_pier_niche_${tag}`, pierNicheGeo, matWall);
        pierNiche.position.set(pierX, L.landingY + 0.52, L.chokeZ + L.pierD * 0.5 + 0.018);
        animGroup.add(pierNiche);
    }
    sideWallGeo.dispose();
    corniceGeo.dispose();
    dadoGeo.dispose();
    pierGeo.dispose();
    pierCapGeo.dispose();
    pierNicheGeo.dispose();

    // Mount crisp tactical decals on the front faces of the choke piers
    mountSurfaceDecal('decal_pier_hazard', pierMeshes[0].mesh, matDecalHazard, [0.22, 0.11], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -0.18]
    });
    mountSurfaceDecal('decal_pier_sign', pierMeshes[1].mesh, matDecalSign, [0.22, 0.165], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.62]
    });

    // 2. Staircase Undercarriage, Stepped Treads & Upper Landing Deck
    const stairW = L.innerHalfW * 2 - 0.016;
    const rampProfile = [
        [-L.tileD * 0.5 + 0.012, 0.0],
        [L.stairFrontZ, 0.0],
        [L.stairFrontZ, 0.08],
        [L.stairTopZ, L.landingY - 0.04],
        [-L.tileD * 0.5 + 0.012, L.landingY - 0.04]
    ];
    const stairBaseGeo = makeBeveledExtrude(rampProfile, stairW, 0.008, { axis: 'x', cornerRadius: 0.008 });
    const stairBase = markNamedPart(makeMesh('stair_undercarriage', stairBaseGeo, matStep));
    stairBase.position.set(0, 0, 0);
    animGroup.add(stairBase);
    stairBaseGeo.dispose();

    const stepRise = L.landingY / L.stepCount;
    const stepRun = L.stairRunZ / L.stepCount;
    const treadLipW = stairW - 0.024;
    const treadLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(treadLipW, L.treadThick, stepRun + 0.018, 0.006, 1, 2.6));
    const riserGeo = makeRoundedBox(stairW - 0.008, stepRise + 0.018, stepRun + 0.014, 0.006, 1, 2.5);

    for (let i = 0; i < L.stepCount; i++) {
        const topY = (i + 1) * stepRise;
        const frontZ = L.stairFrontZ - i * stepRun;
        const centerZ = frontZ - stepRun * 0.5;

        const riser = makeMesh(`stair_riser_${i + 1}`, riserGeo, matStep);
        riser.position.set(0, topY - stepRise * 0.5 - 0.008, centerZ);
        animGroup.add(riser);

        const tread = makeMesh(`stair_tread_${i + 1}`, treadLipGeo, matTread);
        tread.position.set(0, topY - L.treadThick * 0.5 + 0.004, centerZ + 0.006);
        animGroup.add(tread);
    }
    treadLipGeo.dispose();
    riserGeo.dispose();

    const landingDeck = markNamedPart(makeMesh('upper_landing_deck', makeRoundedBox(stairW, 0.14, L.landingDepth, 0.008, 1, 2.5), matStep));
    landingDeck.position.set(0, L.landingY - 0.07, -L.tileD * 0.5 + L.landingDepth * 0.5 + 0.008);
    animGroup.add(landingDeck);

    const floorGrate = markNamedPart(makeMesh('landing_floor_grate', makeRecessedPanel(L.throatW - 0.08, 0.026, 0.44, 0.042, 0.016, 0.005, { upAxis: '+y' }), matTread));
    floorGrate.position.set(0, L.landingY + 0.006, -0.70);
    animGroup.add(floorGrate);

    // Back-3/4 architectural detail: rear under-landing recessed maintenance alcove & service hatch
    const rearAlcove = markNamedPart(makeMesh('rear_service_alcove', makeRecessedPanel(1.16, 0.78, 0.14, 0.06, 0.09, 0.008, { upAxis: '-z' }), matTrim));
    rearAlcove.position.set(0, 0.46, -L.tileD * 0.5 + 0.074);
    animGroup.add(rearAlcove);

    const rearHatch = makeMesh('rear_service_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.92, 0.58, 0.042, 0.008, 1, 2.6)), matSteel);
    rearHatch.position.set(0, 0.46, -L.tileD * 0.5 + 0.055);
    animGroup.add(rearHatch);

    for (const [li, ly] of [[1, 0.34], [2, 0.46], [3, 0.58]]) {
        const louver = makeMesh(`rear_hatch_louver_${li}`, makeRoundedBox(0.64, 0.036, 0.024, 0.005, 1, 2.5), matTread);
        louver.position.set(0, ly, -L.tileD * 0.5 + 0.036);
        animGroup.add(louver);
    }

    // 3. Sloped Steel Handrails & Stanchions along Stairwell
    const railH = 0.84;
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'r' : 'l';
        const rx = sgn * (L.innerHalfW - 0.072);
        const pBot = [rx, 0.10 + railH, L.stairFrontZ - 0.04];
        const pTop = [rx, L.landingY + railH, L.stairTopZ + 0.18];
        const pBotMid = [rx, 0.10 + railH * 0.52, L.stairFrontZ - 0.04];
        const pTopMid = [rx, L.landingY + railH * 0.52, L.stairTopZ + 0.18];

        animGroup.add(
            makeStrutBetween(`handrail_top_${tag}`, pBot, pTop, L.rRail, matSteel, { embed: 0.015 }),
            makeStrutBetween(`handrail_mid_${tag}`, pBotMid, pTopMid, L.rRail * 0.72, matTread, { embed: 0.012 })
        );

        const postFracs = [0.06, 0.52, 0.94];
        for (let pi = 0; pi < postFracs.length; pi++) {
            const t = postFracs[pi];
            const pz = L.stairFrontZ - 0.04 + (L.stairTopZ + 0.18 - (L.stairFrontZ - 0.04)) * t;
            const pyBase = 0.08 + (L.landingY - 0.08) * t;
            const pyTop = pyBase + railH;
            animGroup.add(makeStrutBetween(`handrail_post_${tag}_${pi + 1}`, [rx, pyBase - 0.03, pz], [rx, pyTop, pz], L.rPost, matSteel, { embed: 0.015 }));
        }
    }

    // 4. Articulated Choke Gate / Swing Barrier (hinge_mechanism contract: door_l_pivot)
    const hingeX = -L.throatW * 0.5 + 0.022;
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [hingeX, L.landingY, L.chokeZ], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

    const leafW = L.throatW - 0.064;
    const gateBotY = 0.032;
    const gateTopY = gateBotY + L.gateH;

    // Hinge knuckles connecting pier to gate stile
    const knuckleGeo = makeLatheProfile([[0, -0.036], [0.026, -0.036], [0.026, 0.036], [0, 0.036]], 10);
    for (const [ki, ky] of [[1, 0.22], [2, L.gateH - 0.16]]) {
        const kn = makeMesh(`gate_hinge_knuckle_${ki}`, knuckleGeo, matTread);
        kn.position.set(0, ky, 0);
        doorOff.add(kn);
    }
    knuckleGeo.dispose();

    // Left & right gate vertical stiles + top & bottom rails
    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, L.gateH, 0.056, 0.008, 1, 2.6));
    const stileL = markNamedPart(makeMesh('choke_gate_stile_l', stileGeo, matSteel));
    stileL.position.set(0.026, gateBotY + L.gateH * 0.5, 0);
    const stileR = makeMesh('choke_gate_stile_r', stileGeo, matSteel);
    stileR.position.set(leafW - 0.026, gateBotY + L.gateH * 0.5, 0);
    doorOff.add(stileL, stileR);
    stileGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW, 0.058, 0.058, 0.008, 1, 2.6));
    const topRail = markNamedPart(makeMesh('choke_gate_top_rail', railGeo, matSteel));
    topRail.position.set(leafW * 0.5, gateTopY - 0.029, 0);
    const botRail = makeMesh('choke_gate_bot_rail', railGeo, matSteel);
    botRail.position.set(leafW * 0.5, gateBotY + 0.029, 0);
    doorOff.add(topRail, botRail);
    railGeo.dispose();

    const midHazardBar = makeMesh('choke_gate_hazard_bar', makeRoundedBox(leafW - 0.05, 0.088, 0.064, 0.008, 1, 2.5), matHazard);
    midHazardBar.position.set(leafW * 0.5, gateBotY + L.gateH * 0.52, 0);
    doorOff.add(midHazardBar);

    const barCount = hasFullGate ? 4 : 2;
    for (let bi = 0; bi < barCount; bi++) {
        const bx = 0.14 + (leafW - 0.28) * (bi / Math.max(1, barCount - 1));
        doorOff.add(makeStrutBetween(`choke_gate_bar_${bi + 1}`, [bx, gateBotY + 0.04, 0], [bx, gateTopY - 0.04, 0], 0.015, matTread, { embed: 0.016 }));
    }

    if (hasFullGate) {
        const kickPlate = markNamedPart(makeMesh('choke_gate_kickplate', bakeConvexEdgeHighlight(makeRoundedBox(leafW - 0.07, 0.44, 0.036, 0.006, 1, 2.6)), matTread));
        kickPlate.position.set(leafW * 0.5, gateBotY + 0.26, 0);
        doorOff.add(kickPlate);

        doorOff.add(makeStrutBetween('choke_gate_diag_brace', [0.05, gateBotY + 0.48, 0], [leafW - 0.05, gateTopY - 0.06, 0], 0.016, matSteel, { embed: 0.018 }));
    }

    // Gate lockbox, handle & localized status LED
    const lockBox = makeMesh('choke_gate_lockbox', makeRoundedBox(0.088, 0.14, 0.078, 0.008, 1, 2.6), matTread);
    lockBox.position.set(leafW - 0.072, gateBotY + L.gateH * 0.52, 0);
    const lockLed = makeMesh('choke_gate_status_led', makeRoundedBox(0.028, 0.028, 0.088, 0.005, 1, 2.4), matGlow, false);
    lockLed.position.set(leafW - 0.072, gateBotY + L.gateH * 0.52 + 0.032, 0);
    doorOff.add(lockBox, lockLed);

    // 5. Overhead Blast Lintel, Bulkhead Warning Lights & Fortified Bunker Cover
    if (hasFullGate) {
        const lintelMesh = markNamedPart(makeMesh('choke_overhead_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.innerHalfW * 2 - 0.01, 0.20, L.pierD + 0.02, 0.012, 1, 2.6)), matSteel));
        lintelMesh.position.set(0, L.lintelY, L.chokeZ);
        animGroup.add(lintelMesh);

        const lintelTrim = makeMesh('choke_lintel_trim', makeRoundedBox(L.throatW + 0.16, 0.054, L.pierD + 0.048, 0.008, 1, 2.6), matHazard);
        lintelTrim.position.set(0, L.lintelY - 0.068, L.chokeZ);
        animGroup.add(lintelTrim);

        // Twin bulkhead warning lamps on front of choke piers
        const bulbGeo = makeLatheProfile([[0, 0], [L.rBulb, 0], [L.rBulb * 0.92, 0.036], [L.rBulb * 0.55, 0.062], [0, 0.072]], 12);
        const domeGeo = makeLatheProfile([[0, 0], [L.rBulb * 1.24, 0], [L.rBulb * 1.18, 0.048], [L.rBulb * 0.72, 0.084], [0, 0.094]], 12);
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'r' : 'l';
            const lx = sgn * (L.throatW * 0.5 + L.pierW * 0.5);
            const ly = L.wallH - L.corniceH - 0.34;
            const lz = L.chokeZ + L.pierD * 0.5;

            const base = makeMesh(`bulkhead_lamp_base_${tag}`, makeRoundedBox(0.13, 0.13, 0.042, 0.010, 1, 2.5), matSteel);
            base.position.set(lx, ly, lz + 0.016);
            const bulb = makeMesh(`bulkhead_lamp_core_${tag}`, bulbGeo, matGlow, false);
            bulb.rotation.x = Math.PI * 0.5;
            bulb.position.set(lx, ly, lz + 0.028);
            const dome = makeMesh(`bulkhead_lamp_glass_${tag}`, domeGeo, matGlass, false);
            dome.rotation.x = Math.PI * 0.5;
            dome.position.set(lx, ly, lz + 0.024);
            animGroup.add(base, bulb, dome);
        }
        bulbGeo.dispose();
        domeGeo.dispose();
    }

    if (isFortified) {
        // Armored ballistic firing-slit plates flanking the choke throat
        const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.78, 0.044, 0.010, 2, 2.5));
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'r' : 'l';
            const sx = sgn * (L.throatW * 0.5 + 0.13);
            const shield = markNamedPart(makeMesh(`bunker_armor_shield_${tag}`, shieldGeo, matSteel));
            shield.position.set(sx, L.landingY + 0.50, L.chokeZ + L.pierD * 0.5 + 0.068);
            animGroup.add(shield);

            const slitFrame = makeMesh(`bunker_slit_frame_${tag}`, makeRoundedBox(0.16, 0.088, 0.056, 0.006, 1, 2.5), matHazard);
            slitFrame.position.set(sx, L.landingY + 0.72, L.chokeZ + L.pierD * 0.5 + 0.072);
            animGroup.add(slitFrame);
        }
        shieldGeo.dispose();

        // Tactical sandbag chest-high cover wall on the right half of the upper landing
        const bagGeo = makeRoundedBox(0.32, 0.13, 0.18, 0.042, 2, 2.2);
        const bagRows = [
            { y: L.landingY + 0.058, xs: [0.18, 0.52], rotY: 0.06 },
            { y: L.landingY + 0.176, xs: [0.22, 0.54], rotY: -0.05 },
            { y: L.landingY + 0.294, xs: [0.19, 0.51], rotY: 0.04 },
            { y: L.landingY + 0.412, xs: [0.34], rotY: -0.03 }
        ];
        let bagIdx = 1;
        for (const row of bagRows) {
            for (const bx of row.xs) {
                const bag = makeMesh(`bunker_sandbag_${bagIdx++}`, bagGeo, matBag);
                bag.position.set(bx, row.y, -0.78);
                bag.rotation.y = row.rotY;
                animGroup.add(bag);
            }
        }
        bagGeo.dispose();
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [-0.24, L.landingY, -0.72], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.lintelY, L.chokeZ + L.pierD * 0.5 + 0.015], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_side_wall_l', type: 'box', parentNode: animGroup,
        center: [0.88, L.wallH * 0.5, 0], halfExtents: [0.12, L.wallH * 0.5, 1.0], layer: 'architecture'
    });
    addCollider({
        name: 'col_side_wall_r', type: 'box', parentNode: animGroup,
        center: [-0.88, L.wallH * 0.5, 0], halfExtents: [0.12, L.wallH * 0.5, 1.0], layer: 'architecture'
    });
    const rampAngle = Math.atan2(L.landingY, L.stairRunZ);
    const rampHyp = Math.hypot(L.landingY, L.stairRunZ);
    addCollider({
        name: 'col_stairs_ramp', type: 'box', parentNode: animGroup,
        center: [0, L.landingY * 0.5 - 0.04, (L.stairFrontZ + L.stairTopZ) * 0.5],
        rot: [rampAngle, 0, 0],
        halfExtents: [L.innerHalfW, 0.08, rampHyp * 0.5], layer: 'architecture'
    });
    addCollider({
        name: 'col_upper_landing', type: 'box', parentNode: animGroup,
        center: [0, L.landingY * 0.5, -0.66], halfExtents: [L.innerHalfW, L.landingY * 0.5, 0.34], layer: 'architecture'
    });
    addCollider({
        name: 'col_choke_gate', type: 'box', parentNode: doorOff,
        center: [leafW * 0.5, gateBotY + L.gateH * 0.5, 0],
        halfExtents: [leafW * 0.5, L.gateH * 0.5, 0.04], layer: 'mechanism'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}