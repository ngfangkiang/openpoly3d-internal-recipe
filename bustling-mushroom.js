// Asset: bustling_mushroom | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Bustling fairytale giant mushroom cottage with spotted dome cap, market awning, hanging sign, and companion cluster.
export const meta = {
    id: 'bustling_mushroom',
    name: 'Bustling Mushroom',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['mushroom', 'cottage', 'fairytale', 'fantasy', 'village', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'scarlet_toadstool', options: ['scarlet_toadstool', 'amber_chanterelle', 'violet_twilight'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        capSpan: { type: 'number', group: 'proportion', default: 3.6, min: 3.0, max: 4.2, step: 0.3 },
        hasMarketAndChimney: { type: 'boolean', group: 'structure', default: true },
        clusterCount: { type: 'number', group: 'structure', default: 3, min: 0, max: 4, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Scarlet Toadstool Hub',
            values: { colorway: 'scarlet_toadstool', accentColor: '', capSpan: 3.6, hasMarketAndChimney: true, clusterCount: 3, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Cozy Amber Cap',
            values: { colorway: 'amber_chanterelle', accentColor: '', capSpan: 3.0, hasMarketAndChimney: false, clusterCount: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Fairytale Market',
            values: { colorway: 'scarlet_toadstool', accentColor: '', capSpan: 4.2, hasMarketAndChimney: true, clusterCount: 4, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Twilight Biolume Inn',
            values: { colorway: 'violet_twilight', accentColor: '#00E5FF', capSpan: 3.6, hasMarketAndChimney: true, clusterCount: 2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wild Spore Grove',
            values: { colorway: 'amber_chanterelle', accentColor: '#FF9E2C', capSpan: 3.9, hasMarketAndChimney: false, clusterCount: 4, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['fairytale_lantern_post', 'mossy_stepping_bridge', 'woodland_market_cart', 'glowing_spore_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['scarlet_toadstool', 'amber_chanterelle', 'violet_twilight'], 'scarlet_toadstool');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const capSpan = clamp(options.capSpan, 3.0, 4.2, 3.6);
    const hasMarketAndChimney = options.hasMarketAndChimney !== undefined ? Boolean(options.hasMarketAndChimney) : true;
    const clusterCount = clampInt(options.clusterCount, 0, 4, 3);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, capSpan, hasMarketAndChimney, clusterCount, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        scarlet_toadstool: {
            cap: '#D13B42', spots: '#FFF5E1', stem: '#F3E6D0', gills: '#E6CFAF',
            timber: '#7A4E2A', awning: '#2F7D57', grass: '#58A646', stone: '#7C848F', glow: '#FF9E2C'
        },
        amber_chanterelle: {
            cap: '#DE852B', spots: '#FFF4D6', stem: '#F5EAD6', gills: '#E4C48E',
            timber: '#6B4323', awning: '#C9424B', grass: '#66A340', stone: '#868077', glow: '#FFB838'
        },
        violet_twilight: {
            cap: '#6C429E', spots: '#DDF6FF', stem: '#EAE4F2', gills: '#C8B8DE',
            timber: '#563B4D', awning: '#2C7FA8', grass: '#3E8764', stone: '#687182', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.scarlet_toadstool;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: capSpan * 0.66 * S,
        plinthH: 0.28 * S,
        rStemBot: capSpan * 0.34 * S,
        rStemMid: capSpan * 0.28 * S,
        rStemTop: capSpan * 0.32 * S,
        stemH: 2.35 * S,
        rCap: capSpan * 0.50 * S,
        capH: 1.65 * S,
        doorW: 0.92 * S,
        doorH: 1.38 * S,
        doorD: 0.32 * S,
        winW: 0.56 * S,
        winH: 0.60 * S,
        winD: 0.24 * S
    });

    const matCap = makeMat('mat_mush_cap', 'primary_surface', {
        color: pal.cap, roughness: 0.42, metalness: 0.04, clearcoat: 0.12, clearcoatRoughness: 0.34,
        aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matSpots = makeMat('mat_mush_spots', 'secondary_trim', {
        color: pal.spots, roughness: 0.46, metalness: 0.02, aoMode: 'warm'
    });
    const matStem = makeMat('mat_mush_stem', 'organic_skin', {
        color: pal.stem, roughness: 0.54, metalness: 0.02, aoMode: 'warm'
    });
    const matGills = makeMat('mat_mush_gills', 'secondary_trim', {
        color: pal.gills, roughness: 0.68, metalness: 0.02, aoMode: 'warm'
    });
    const matTimber = makeMat('mat_mush_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.03, microKind: 'bark'
    });
    const matAwning = makeMat('mat_mush_awning', 'cloth_accent', {
        color: pal.awning, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGrass = makeMat('mat_mush_grass', 'primary_surface', {
        color: pal.grass, roughness: 0.88, metalness: 0.02
    });
    const matStone = makeMat('mat_mush_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02
    });
    const matBrass = makeMat('mat_mush_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_mush_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_mush_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.scarlet_toadstool;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mush_cap) matByName.mat_mush_cap.color.set(p.cap);
        if (matByName.mat_mush_spots) matByName.mat_mush_spots.color.set(p.spots);
        if (matByName.mat_mush_stem) matByName.mat_mush_stem.color.set(p.stem);
        if (matByName.mat_mush_gills) matByName.mat_mush_gills.color.set(p.gills);
        if (matByName.mat_mush_timber) matByName.mat_mush_timber.color.set(p.timber);
        if (matByName.mat_mush_awning) matByName.mat_mush_awning.color.set(p.awning);
        if (matByName.mat_mush_grass) matByName.mat_mush_grass.color.set(p.grass);
        if (matByName.mat_mush_stone) matByName.mat_mush_stone.color.set(p.stone);
        if (matByName.mat_mush_glow) {
            matByName.mat_mush_glow.color.set(g);
            setDayEmissive(matByName.mat_mush_glow, g, 0.22);
            setNightEmissive(matByName.mat_mush_glow, g, 1.40);
        }
    });

    const evalStemR = (yLocal) => {
        const u = Math.max(0, Math.min(1, yLocal / L.stemH));
        if (u < 0.24) {
            const t = u / 0.24;
            return L.rStemBot * (1.0 + 0.05 * Math.sin(t * Math.PI * 0.5));
        }
        if (u < 0.78) {
            const t = (u - 0.24) / 0.54;
            return L.rStemBot * 1.05 * (1 - t) + L.rStemMid * 0.94 * t;
        }
        const t = (u - 0.78) / 0.22;
        return L.rStemMid * 0.94 * (1 - t) + L.rStemTop * t;
    };

    const evalCapSurface = (elevFrac) => {
        const t = Math.max(0, Math.min(1, elevFrac));
        const ang = t * Math.PI * 0.5;
        const r = L.rCap * Math.cos(ang) * (1.0 + 0.06 * Math.sin(t * Math.PI));
        const y = L.capH * Math.pow(Math.sin(ang), 0.88);
        return { r, y };
    };

    const segHero = lodSeg(24, 14);
    const segMed = lodSeg(14, 10);

    // 1. Stepped Stone-Edged Mossy Diorama Plinth
    const plinthStoneGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.98, 0],
        [L.rPlinth, L.plinthH * 0.18],
        [L.rPlinth * 0.97, L.plinthH * 0.72],
        [L.rPlinth * 0.92, L.plinthH * 0.78],
        [0, L.plinthH * 0.78]
    ], segHero);
    const plinthStone = markNamedPart(makeMesh('mushroom_plinth_rim', plinthStoneGeo, matStone));
    animGroup.add(plinthStone);

    const plinthGrassGeo = makeLatheProfile([
        [0, L.plinthH * 0.66],
        [L.rPlinth * 0.92, L.plinthH * 0.66],
        [L.rPlinth * 0.93, L.plinthH * 0.86],
        [L.rPlinth * 0.86, L.plinthH * 0.98],
        [L.rPlinth * 0.45, L.plinthH * 1.02],
        [0, L.plinthH * 1.03]
    ], segHero);
    const plinthGrass = markNamedPart(makeMesh('mushroom_plinth_moss', plinthGrassGeo, matGrass));
    animGroup.add(plinthGrass);

    const groundY = L.plinthH - 0.02 * S;

    // 2. Hero Mushroom Stem & Gill Underside Collar
    const stemPts = [[0, 0]];
    for (let i = 0; i <= 12; i++) {
        const yVal = (i / 12) * L.stemH;
        stemPts.push([evalStemR(yVal), yVal]);
    }
    stemPts.push([0, L.stemH]);
    const stemGeo = makeLatheProfile(stemPts, segHero);
    const stemBaseY = groundY - 0.04 * S;
    const stemMesh = markNamedPart(makeMesh('mushroom_main_stem', stemGeo, matStem));
    stemMesh.position.set(0, stemBaseY, 0);
    animGroup.add(stemMesh);

    const capBaseY = stemBaseY + L.stemH - 0.24 * S;
    const gillGeo = makeLatheProfile([
        [0, -0.02 * S],
        [L.rStemTop * 0.94, -0.02 * S],
        [L.rCap * 0.86, 0.08 * S],
        [L.rCap * 0.89, 0.16 * S],
        [L.rStemTop * 0.88, 0.22 * S],
        [0, 0.22 * S]
    ], segHero);
    const gillMesh = markNamedPart(makeMesh('mushroom_gill_ring', gillGeo, matGills));
    gillMesh.position.set(0, capBaseY - 0.02 * S, 0);
    animGroup.add(gillMesh);

    // 3. Hero Giant Spotted Mushroom Cap
    const capPts = [[0, 0.16 * S], [L.rCap * 0.82, 0.14 * S], [L.rCap * 0.96, 0.02 * S]];
    for (let i = 0; i <= 12; i++) {
        const p = evalCapSurface(i / 12);
        capPts.push([p.r, p.y + 0.10 * S]);
    }
    capPts.push([0, L.capH + 0.11 * S]);
    const capGeo = makeLatheProfile(capPts, segHero);
    const capMesh = markNamedPart(makeMesh('mushroom_main_cap', capGeo, matCap));
    capMesh.position.set(0, capBaseY, 0);
    animGroup.add(capMesh);

    // 3D Raised Vinyl Spots distributed across Front, Sides, Back, and Crown
    const spotSpecs = [
        [0, 0.34, 0.26], [42, 0.28, 0.22], [-44, 0.30, 0.24],
        [88, 0.38, 0.25], [-92, 0.36, 0.21], [138, 0.30, 0.24],
        [-142, 0.34, 0.22], [180, 0.42, 0.25], [22, 0.68, 0.20],
        [-115, 0.66, 0.19], [148, 0.72, 0.18]
    ];
    const spotGeo = makeLatheProfile([
        [0, -0.06 * S], [0.95 * S, -0.04 * S], [1.0 * S, 0.04 * S],
        [0.82 * S, 0.15 * S], [0.46 * S, 0.22 * S], [0, 0.24 * S]
    ], segMed);
    for (let si = 0; si < spotSpecs.length; si++) {
        const [azDeg, elevFrac, rFrac] = spotSpecs[si];
        const azRad = (azDeg * Math.PI) / 180;
        const p0 = evalCapSurface(elevFrac);
        const pA = evalCapSurface(Math.max(0.02, elevFrac - 0.04));
        const pB = evalCapSurface(Math.min(0.98, elevFrac + 0.04));
        const dr = pB.r - pA.r;
        const dy = pB.y - pA.y;
        const nLen = Math.hypot(dr, dy) || 1;
        const nR = dy / nLen;
        const nY = -dr / nLen;
        const spotMesh = makeMesh(`mushroom_cap_spot_${si + 1}`, spotGeo, matSpots);
        const rSpot = rFrac * (capSpan / 3.6);
        spotMesh.scale.set(rSpot, rSpot * 0.9, rSpot);
        const embed = 0.015 * S;
        spotMesh.position.set(
            Math.sin(azRad) * (p0.r - nR * embed),
            capBaseY + p0.y + 0.10 * S - nY * embed,
            Math.cos(azRad) * (p0.r - nR * embed)
        );
        const normalVec = new THREE.Vector3(Math.sin(azRad) * nR, nY, Math.cos(azRad) * nR).normalize();
        spotMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normalVec);
        animGroup.add(spotMesh);
    }
    spotGeo.dispose();

    // 4. Front Fairy Doorway, Arched Hood, Stepping Stones & Crest Decal (+Z)
    const doorCenterY = groundY + L.doorH * 0.5;
    const rDoorWall = evalStemR(doorCenterY - stemBaseY);
    const doorFrame = markNamedPart(makeMesh(
        'mushroom_door_frame',
        makeRecessedPanel(L.doorW, L.doorH, L.doorD, 0.11 * S, 0.16 * S, 0.024 * S),
        matTimber
    ));
    doorFrame.position.set(0, doorCenterY, rDoorWall + 0.02 * S);
    animGroup.add(doorFrame);

    const doorPlank = makeMesh('mushroom_door_plank', makeRoundedBox(L.doorW - 0.24 * S, L.doorH - 0.22 * S, 0.05 * S, 0.014 * S, 1, 2.5), matTimber);
    doorPlank.position.set(0, doorCenterY, rDoorWall + 0.03 * S);
    animGroup.add(doorPlank);

    const doorBrow = makeMesh('mushroom_door_hood', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.24 * S, 0.16 * S, 0.44 * S, 0.04 * S, 2, 2.4)), matTimber);
    doorBrow.position.set(0, groundY + L.doorH + 0.05 * S, rDoorWall + 0.10 * S);
    doorBrow.rotation.x = 0.18;
    animGroup.add(doorBrow);

    const doorKnob = makeMesh('mushroom_door_knob', makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBrass);
    doorKnob.position.set(0.22 * S, doorCenterY - 0.04 * S, rDoorWall + 0.08 * S);
    animGroup.add(doorKnob);

    const hingeGeo = makeRoundedBox(0.22 * S, 0.05 * S, 0.03 * S, 0.008 * S, 1, 2.5);
    for (const [hi, hy] of [[1, doorCenterY + 0.34 * S], [2, doorCenterY - 0.34 * S]]) {
        const hinge = makeMesh(`mushroom_door_hinge_${hi}`, hingeGeo, matIron);
        hinge.position.set(-0.24 * S, hy, rDoorWall + 0.07 * S);
        animGroup.add(hinge);
    }
    hingeGeo.dispose();

    const doorstep = makeMesh('mushroom_doorstep', makeRoundedBox(L.doorW + 0.22 * S, 0.12 * S, 0.46 * S, 0.04 * S, 2, 2.4), matStone);
    doorstep.position.set(0, groundY + 0.04 * S, Math.min(rDoorWall + 0.28 * S, L.rPlinth - 0.36 * S));
    animGroup.add(doorstep);

    const stepStoneGeo = makeRoundedBox(0.42 * S, 0.07 * S, 0.30 * S, 0.03 * S, 2, 2.4);
    for (const [sti, sx, sz, sRot] of [
        [1, -0.06 * S, Math.min(rDoorWall + 0.64 * S, L.rPlinth - 0.34 * S), 0.08],
        [2, 0.08 * S, Math.min(rDoorWall + 0.96 * S, L.rPlinth - 0.24 * S), -0.10]
    ]) {
        if (Math.hypot(sx, sz) <= L.rPlinth - 0.22 * S) {
            const st = makeMesh(`mushroom_step_stone_${sti}`, stepStoneGeo, matStone);
            st.position.set(sx, groundY + 0.025 * S, sz);
            st.rotation.y = sRot;
            animGroup.add(st);
        }
    }
    stepStoneGeo.dispose();

    const crestMat = makeCanvasDecal('mat_mushroom_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.timber, primaryColor: '#F5D06B', accentColor: pal.cap });
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.16 });
    const crestPlaque = makeMesh('mushroom_lintel_plaque', makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.04 * S], [0.14 * S, 0.05 * S], [0, 0.05 * S]
    ], segMed), matBrass);
    crestPlaque.rotation.x = Math.PI * 0.5;
    crestPlaque.position.set(0, groundY + L.doorH - 0.02 * S, rDoorWall + 0.17 * S);
    animGroup.add(crestPlaque);
    mountSurfaceDecal('mushroom_lintel_crest', crestPlaque, crestMat, [0.26 * S, 0.26 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 5. Cozy Framed Windows (Sides + Back-3/4 Loft)
    const winFrameGeo = makeRecessedPanel(L.winW, L.winH, L.winD, 0.075 * S, 0.10 * S, 0.018 * S);
    const winGlassGeo = makeRoundedBox(L.winW - 0.17 * S, L.winH - 0.17 * S, 0.04 * S, 0.008 * S, 1, 2.5);
    const winMullVGeo = makeRoundedBox(0.045 * S, L.winH - 0.15 * S, 0.03 * S, 0.006 * S, 1, 2.5);
    const winMullHGeo = makeRoundedBox(L.winW - 0.15 * S, 0.045 * S, 0.03 * S, 0.006 * S, 1, 2.5);
    const winSillGeo = makeRoundedBox(L.winW + 0.14 * S, 0.08 * S, 0.24 * S, 0.02 * S, 1, 2.5);

    const winSpecs = [
        [1, 68, groundY + 1.18 * S],
        [2, -68, groundY + 1.18 * S],
        [3, 180, groundY + 1.28 * S],
        [4, -135, groundY + 1.12 * S]
    ];
    for (const [wi, azDeg, wy] of winSpecs) {
        const azRad = (azDeg * Math.PI) / 180;
        const rW = evalStemR(wy - stemBaseY);
        const sx = Math.sin(azRad), sz = Math.cos(azRad);
        const wf = makeMesh(`mushroom_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(sx * (rW + 0.01 * S), wy, sz * (rW + 0.01 * S));
        wf.rotation.y = azRad;
        const wg = makeMesh(`mushroom_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(sx * (rW + 0.03 * S), wy, sz * (rW + 0.03 * S));
        wg.rotation.y = azRad;
        const mv = makeMesh(`mushroom_win_mullv_${wi}`, winMullVGeo, matTimber);
        mv.position.set(sx * (rW + 0.065 * S), wy, sz * (rW + 0.065 * S));
        mv.rotation.y = azRad;
        const mh = makeMesh(`mushroom_win_mullh_${wi}`, winMullHGeo, matTimber);
        mh.position.set(sx * (rW + 0.075 * S), wy, sz * (rW + 0.075 * S));
        mh.rotation.y = azRad;
        const ws = makeMesh(`mushroom_win_sill_${wi}`, winSillGeo, matTimber);
        ws.position.set(sx * (rW + 0.06 * S), wy - L.winH * 0.5 - 0.02 * S, sz * (rW + 0.06 * S));
        ws.rotation.y = azRad;
        animGroup.add(wf, wg, mv, mh, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); winMullVGeo.dispose(); winMullHGeo.dispose(); winSillGeo.dispose();

    // 6. Back-3/4 Storytelling Props (Oak Barrel + Firewood Logs)
    const barrelAz = (146 * Math.PI) / 180;
    const barrelDist = Math.min(L.rStemBot + 0.24 * S, L.rPlinth - 0.34 * S);
    const barrelX = Math.sin(barrelAz) * barrelDist;
    const barrelZ = Math.cos(barrelAz) * barrelDist;
    const barrelMesh = markNamedPart(makeMesh('mushroom_rear_barrel', makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.27 * S, 0.28 * S], [0.22 * S, 0.56 * S], [0, 0.56 * S]
    ], segMed), matTimber));
    barrelMesh.position.set(barrelX, groundY - 0.01 * S, barrelZ);
    animGroup.add(barrelMesh);
    const hoopGeo = makeLatheProfile([
        [0.24 * S, 0], [0.268 * S, 0], [0.268 * S, 0.04 * S], [0.24 * S, 0.04 * S], [0.24 * S, 0]
    ], segMed);
    for (const [hi, hy] of [[1, 0.14 * S], [2, 0.40 * S]]) {
        const hoop = makeMesh(`mushroom_barrel_hoop_${hi}`, hoopGeo, matIron);
        hoop.position.set(barrelX, groundY + hy, barrelZ);
        animGroup.add(hoop);
    }
    hoopGeo.dispose();

    const logGeo = makeLatheProfile([
        [0, -0.22 * S], [0.065 * S, -0.22 * S], [0.065 * S, 0.22 * S], [0, 0.22 * S]
    ], 8);
    const logBaseAz = (164 * Math.PI) / 180;
    const logDist = Math.min(L.rStemBot + 0.22 * S, L.rPlinth - 0.32 * S);
    for (const [li, lxOff, lyOff] of [[1, -0.07 * S, 0.055 * S], [2, 0.07 * S, 0.055 * S], [3, 0, 0.155 * S]]) {
        const log = makeMesh(`mushroom_firewood_${li}`, logGeo, matTimber);
        log.position.set(
            Math.sin(logBaseAz) * logDist + lxOff,
            groundY + lyOff,
            Math.cos(logBaseAz) * logDist
        );
        log.rotation.set(0, logBaseAz + 0.15, Math.PI * 0.5);
        animGroup.add(log);
    }
    logGeo.dispose();

    // 7. Bustling Market Awning, Produce Crate, Hanging Sign, Lantern & Chimney
    if (hasMarketAndChimney) {
        // Crooked Stone Chimney on Upper-Right Rear Cap Slope
        const chimX = -L.rCap * 0.36;
        const chimZ = -L.rCap * 0.24;
        const chimBotY = capBaseY + L.capH * 0.42;
        const chimTopY = capBaseY + L.capH + 0.34 * S;
        const chimH = chimTopY - chimBotY;
        const chimney = markNamedPart(makeMesh('mushroom_stone_chimney', makeRoundedBox(0.50 * S, chimH, 0.50 * S, 0.06 * S, 2, 2.4, 0.86), matStone));
        chimney.position.set(chimX, chimBotY + chimH * 0.5, chimZ);
        chimney.rotation.z = 0.06;
        const chimCollar = makeMesh('mushroom_chimney_collar', makeRoundedBox(0.62 * S, 0.16 * S, 0.62 * S, 0.04 * S, 2, 2.4), matStone);
        chimCollar.position.set(chimX, chimBotY + chimH * 0.32, chimZ);
        const chimCap = makeMesh('mushroom_chimney_cap', makeRoundedBox(0.64 * S, 0.14 * S, 0.64 * S, 0.04 * S, 2, 2.4), matStone);
        chimCap.position.set(chimX - 0.02 * S, chimTopY + 0.04 * S, chimZ);
        const chimFlue = makeMesh('mushroom_chimney_flue', makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.16 * S, 0.18 * S], [0.12 * S, 0.22 * S], [0, 0.22 * S]
        ], segMed), matCap);
        chimFlue.position.set(chimX - 0.02 * S, chimTopY + 0.09 * S, chimZ);
        animGroup.add(chimney, chimCollar, chimCap, chimFlue);

        // Bustling Front-Left Cloth Market Awning & Produce Crate (+X, +Z)
        const mktAz = (42 * Math.PI) / 180;
        const mktSin = Math.sin(mktAz), mktCos = Math.cos(mktAz);
        const rMktHigh = evalStemR(1.38 * S);
        const awningCenterDist = rMktHigh + 0.34 * S;
        const awningMesh = markNamedPart(makeMesh('mushroom_market_awning', makeRoundedBox(0.96 * S, 0.10 * S, 0.68 * S, 0.03 * S, 2, 2.4), matAwning));
        awningMesh.position.set(mktSin * awningCenterDist, groundY + 1.32 * S, mktCos * awningCenterDist);
        awningMesh.rotation.set(0, mktAz, 0);
        awningMesh.rotateX(0.32);
        animGroup.add(awningMesh);

        const valanceMesh = makeMesh('mushroom_awning_valance', makeRoundedBox(0.94 * S, 0.16 * S, 0.06 * S, 0.015 * S, 1, 2.5), matSpots);
        valanceMesh.position.set(mktSin * (awningCenterDist + 0.30 * S), groundY + 1.16 * S, mktCos * (awningCenterDist + 0.30 * S));
        valanceMesh.rotation.y = mktAz;
        animGroup.add(valanceMesh);

        for (const sideSgn of [-1, 1]) {
            const perpX = mktCos * sideSgn * 0.36 * S;
            const perpZ = -mktSin * sideSgn * 0.36 * S;
            makeStrutBetween(
                `mushroom_awning_brace_${sideSgn > 0 ? 'l' : 'r'}`,
                [mktSin * rMktHigh + perpX, groundY + 0.94 * S, mktCos * rMktHigh + perpZ],
                [mktSin * (awningCenterDist + 0.24 * S) + perpX, groundY + 1.22 * S, mktCos * (awningCenterDist + 0.24 * S) + perpZ],
                0.032 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
            );
        }

        const crateDist = Math.min(L.rStemBot + 0.32 * S, L.rPlinth - 0.40 * S);
        const crateX = mktSin * crateDist;
        const crateZ = mktCos * crateDist;
        const crateMesh = markNamedPart(makeMesh(
            'mushroom_produce_crate',
            makeRecessedPanel(0.68 * S, 0.36 * S, 0.46 * S, 0.06 * S, 0.16 * S, 0.016 * S, { upAxis: '+y' }),
            matTimber
        ));
        crateMesh.position.set(crateX, groundY + 0.17 * S, crateZ);
        crateMesh.rotation.y = mktAz;
        animGroup.add(crateMesh);

        const berryGeo = makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.06 });
        const berryOffsets = [[-0.14, 0.04, -0.06], [0, 0.06, 0.02], [0.14, 0.04, -0.04], [-0.07, 0.04, 0.09], [0.09, 0.05, 0.08]];
        for (let bi = 0; bi < berryOffsets.length; bi++) {
            const [bx, by, bz] = berryOffsets[bi];
            const rx = bx * mktCos + bz * mktSin;
            const rz = -bx * mktSin + bz * mktCos;
            const berry = makeMesh(`mushroom_crate_berry_${bi + 1}`, berryGeo, bi === 1 ? matGlow : matCap);
            berry.position.set(crateX + rx * S, groundY + 0.26 * S + by * S, crateZ + rz * S);
            animGroup.add(berry);
        }
        berryGeo.dispose();

        // Front-Right Hanging Market Signboard & Fairy Lantern (-X, +Z)
        const signAz = (-38 * Math.PI) / 180;
        const sSin = Math.sin(signAz), sCos = Math.cos(signAz);
        const rSignWall = evalStemR(1.56 * S);
        const armY = groundY + 1.56 * S;
        const armEndDist = Math.min(rSignWall + 0.68 * S, L.rPlinth - 0.28 * S);
        makeStrutBetween(
            'mushroom_sign_bracket',
            [sSin * (rSignWall - 0.04 * S), armY, sCos * (rSignWall - 0.04 * S)],
            [sSin * armEndDist, armY, sCos * armEndDist],
            0.026 * S, matIron, { parent: animGroup, embed: 0.03 * S }
        );
        makeStrutBetween(
            'mushroom_sign_brace',
            [sSin * (rSignWall - 0.02 * S), armY - 0.26 * S, sCos * (rSignWall - 0.02 * S)],
            [sSin * (rSignWall + 0.30 * S), armY, sCos * (rSignWall + 0.30 * S)],
            0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S }
        );

        const boardDist = rSignWall + 0.34 * S;
        const boardY = armY - 0.32 * S;
        const signBoard = markNamedPart(makeMesh('mushroom_sign_board', makeRoundedBox(0.50 * S, 0.36 * S, 0.08 * S, 0.02 * S, 2, 2.4), matTimber));
        signBoard.position.set(sSin * boardDist, boardY, sCos * boardDist);
        signBoard.rotation.y = signAz + Math.PI * 0.5;
        animGroup.add(signBoard);

        for (const chOff of [-0.14 * S, 0.14 * S]) {
            const cDist = boardDist + chOff;
            makeStrutBetween(
                `mushroom_sign_chain_${chOff > 0 ? 'out' : 'in'}`,
                [sSin * cDist, armY, sCos * cDist],
                [sSin * cDist, boardY + 0.16 * S, sCos * cDist],
                0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S }
            );
        }

        const signDecalMat = makeCanvasDecal('mat_mushroom_sign_emblem', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.timber;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E6B84C';
            ctx2d.lineWidth = 18;
            ctx2d.strokeRect(20, 20, w - 40, h - 40);
            ctx2d.fillStyle = pal.cap;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.46, w * 0.22, Math.PI, 0);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.fillStyle = pal.stem;
            ctx2d.fillRect(w * 0.42, h * 0.46, w * 0.16, h * 0.22);
            ctx2d.fillStyle = '#FFF5E1';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('SPORE INN', w * 0.5, h * 0.86, w * 0.82);
        }, { width: 512, height: 384, roughness: 0.44, metalness: 0.08 });
        mountSurfaceDecal('mushroom_sign_face_f', signBoard, signDecalMat, [0.42 * S, 0.30 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });
        mountSurfaceDecal('mushroom_sign_face_b', signBoard, signDecalMat, [0.42 * S, 0.30 * S], { face: '-z', surfaceOffset: 0.005 * S, parent: animGroup });

        const lanDist = armEndDist - 0.04 * S;
        const lanX = sSin * lanDist, lanZ = sCos * lanDist;
        makeStrutBetween('mushroom_lantern_chain', [lanX, armY, lanZ], [lanX, armY - 0.16 * S, lanZ], 0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        const lanCap = makeMesh('mushroom_lantern_cap', makeLatheProfile([[0, 0], [0.11 * S, 0], [0.07 * S, 0.07 * S], [0, 0.09 * S]], 10), matBrass);
        lanCap.position.set(lanX, armY - 0.22 * S, lanZ);
        const lanCore = makeMesh('mushroom_lantern_core', makeLatheProfile([[0, 0], [0.075 * S, 0.01 * S], [0.085 * S, 0.10 * S], [0.07 * S, 0.18 * S], [0, 0.19 * S]], 10), matGlow, false);
        lanCore.position.set(lanX, armY - 0.40 * S, lanZ);
        const lanBase = makeMesh('mushroom_lantern_base', makeLatheProfile([[0, 0], [0.08 * S, 0.02 * S], [0.10 * S, 0.05 * S], [0, 0.05 * S]], 10), matBrass);
        lanBase.position.set(lanX, armY - 0.44 * S, lanZ);
        animGroup.add(lanCap, lanCore, lanBase);
    }

    // 8. Bustling Satellite Mini-Mushroom Cluster & Moss Tufts (Strict Non-Overlapping Plinth Fit)
    const clusterConfigs = [
        { azDeg: -56, h: 0.72, rCapM: 0.34, leanX: -0.08, leanZ: 0.05 },
        { azDeg: 96, h: 0.82, rCapM: 0.38, leanX: 0.10, leanZ: -0.04 },
        { azDeg: -116, h: 0.66, rCapM: 0.30, leanX: -0.07, leanZ: -0.06 },
        { azDeg: -84, h: 0.52, rCapM: 0.25, leanX: -0.05, leanZ: 0.04 }
    ];
    const mossGeo = makeSmoothBlob(0.20 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.3, scaleY: 0.65, scaleZ: 1.15 });
    const miniSpotGeo = makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleY: 0.55 });

    for (let ci = 0; ci < clusterCount; ci++) {
        const cfg = clusterConfigs[ci];
        const cAz = (cfg.azDeg * Math.PI) / 180;
        const cDist = Math.min(L.rStemBot + 0.42 * S, L.rPlinth - (cfg.rCapM * S + 0.16 * S));
        const cx = Math.sin(cAz) * cDist;
        const cz = Math.cos(cAz) * cDist;
        const mh = cfg.h * S;
        const mr = cfg.rCapM * S;

        const mStemGeo = makeTaperedTube(
            [
                [cx, groundY - 0.04 * S, cz],
                [cx + cfg.leanX * 0.45 * S, groundY + mh * 0.52, cz + cfg.leanZ * 0.45 * S],
                [cx + cfg.leanX * S, groundY + mh, cz + cfg.leanZ * S]
            ],
            [mr * 0.34, mr * 0.24, mr * 0.26],
            { tubularSeg: 8, radialSeg: 10, capEnds: true }
        );
        const mStem = makeMesh(`mini_mush_stem_${ci + 1}`, mStemGeo, matStem);
        animGroup.add(mStem);

        const mCapGeo = makeLatheProfile([
            [0, 0.02 * S], [mr * 0.85, 0], [mr, 0.05 * S],
            [mr * 0.86, mr * 0.48], [mr * 0.45, mr * 0.78], [0, mr * 0.84]
        ], segMed);
        const mCap = markNamedPart(makeMesh(`mini_mush_cap_${ci + 1}`, mCapGeo, matCap));
        mCap.position.set(cx + cfg.leanX * S, groundY + mh - 0.05 * S, cz + cfg.leanZ * S);
        mCap.rotation.set(cfg.leanZ * 0.6 + (rand() - 0.5) * 0.06, cAz, -cfg.leanX * 0.6);
        animGroup.add(mCap);

        for (let ms = 0; ms < 3; ms++) {
            const sAng = (ms / 3) * Math.PI * 2 + ci * 0.7;
            const spot = makeMesh(`mini_mush_spot_${ci + 1}_${ms + 1}`, miniSpotGeo, matSpots);
            spot.position.set(
                mCap.position.x + Math.cos(sAng) * mr * 0.58,
                mCap.position.y + mr * 0.52,
                mCap.position.z + Math.sin(sAng) * mr * 0.58
            );
            animGroup.add(spot);
        }

        const moss = makeMesh(`mini_mush_moss_${ci + 1}`, mossGeo, matGrass);
        moss.position.set(cx + Math.cos(cAz) * 0.18 * S, groundY + 0.07 * S, cz - Math.sin(cAz) * 0.18 * S);
        moss.rotation.y = rand() * Math.PI * 2;
        animGroup.add(moss);
    }
    mossGeo.dispose();
    miniSpotGeo.dispose();

    // 9. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, Math.min(rDoorWall + 0.45 * S, L.rPlinth - 0.15 * S)], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [0, capBaseY + L.capH + 0.12 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('wall_mount', animGroup, [0, groundY + L.doorH + 0.22 * S, evalStemR(L.doorH + 0.22 * S) + 0.08 * S], [0, 0, 0], {
        accepts: ['prop_small']
    });

    addAutoCollider([plinthStone, plinthGrass], { name: 'col_mushroom_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(stemMesh, { name: 'col_mushroom_stem', type: 'capsule', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(capMesh, { name: 'col_mushroom_cap', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}