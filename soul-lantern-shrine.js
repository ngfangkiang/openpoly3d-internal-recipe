// Asset: soul_lantern_shrine | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// East Asian stylized spirit sanctuary with sweeping flared eaves, suspended rotating soul lantern core, and flanking guardian tōrō.
// 100% procedural OpenPoly3D micro-kernel geometry, zeroed core_pivot, day/night emissive roundtrip, and plinth-clamped asymmetric diorama detail.

export const meta = {
    id: 'soul_lantern_shrine',
    name: 'Soul Lantern Shrine',
    pack: 'feudal_japan',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['shrine_sanctuary', 'soul_lantern_core', 'night_glow', 'equippable_sockets'],
    sceneTags: ['shrine', 'lantern', 'soul', 'feudal_japan', 'spirit', 'temple', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vermilion_spirit', options: ['vermilion_spirit', 'moss_granite', 'obsidian_eclipse'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shrineHeight: { type: 'number', group: 'proportion', default: 3.4, min: 2.8, max: 4.2, step: 0.2 },
        guardianLanterns: { type: 'boolean', group: 'structure', default: true },
        roofTiers: { type: 'select', group: 'structure', default: 'double', options: ['single', 'double'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vermilion Spirit Shrine', values: { colorway: 'vermilion_spirit', accentColor: '', shrineHeight: 3.4, guardianLanterns: true, roofTiers: 'double', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wayfarer Stone Shrine', values: { colorway: 'moss_granite', accentColor: '', shrineHeight: 2.8, guardianLanterns: false, roofTiers: 'single', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Sanctuary Pavilion', values: { colorway: 'vermilion_spirit', accentColor: '#00E5FF', shrineHeight: 4.2, guardianLanterns: true, roofTiers: 'double', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Eclipse Vigil', values: { colorway: 'obsidian_eclipse', accentColor: '#00E5FF', shrineHeight: 3.6, guardianLanterns: true, roofTiers: 'double', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Mossy Single-Eave Grove', values: { colorway: 'moss_granite', accentColor: '#FF9E2C', shrineHeight: 3.2, guardianLanterns: true, roofTiers: 'single', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['torii_spirit_gate', 'mossy_stone_lantern', 'kitsune_guardian_statue', 'spirit_blossom_bonsai'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY,
        makeSmoothBlob, makeImplicitBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vermilion_spirit', 'moss_granite', 'obsidian_eclipse'], 'vermilion_spirit');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shrineHeight = clamp(options.shrineHeight, 2.8, 4.2, 3.4);
    const guardianLanterns = options.guardianLanterns !== undefined ? Boolean(options.guardianLanterns) : true;
    const roofTiers = pick(options.roofTiers, ['single', 'double'], 'double');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, shrineHeight, guardianLanterns, roofTiers, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vermilion_spirit: {
            stone: '#7A838E', stoneDark: '#505762', timber: '#B43634', timberDark: '#6A2322',
            roof: '#34404F', brass: '#D6A44C', iron: '#3A414A', moss: '#4E9448',
            paper: '#FFF6E5', glow: '#00E5FF', glass: '#A2E8FA', rope: '#C9A86A'
        },
        moss_granite: {
            stone: '#838C84', stoneDark: '#535C55', timber: '#7A4E2B', timberDark: '#4E311A',
            roof: '#3B594B', brass: '#CA9A44', iron: '#3E4542', moss: '#58A848',
            paper: '#F7EFE0', glow: '#66FFB2', glass: '#B2F5D8', rope: '#BFA065'
        },
        obsidian_eclipse: {
            stone: '#484D5A', stoneDark: '#2C303B', timber: '#592944', timberDark: '#36192A',
            roof: '#272C38', brass: '#DBA850', iron: '#2A2F38', moss: '#3B6F5C',
            paper: '#F2E8F0', glow: '#FF3B6B', glass: '#F4A6BE', rope: '#A6885E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.vermilion_spirit;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hRatio = shrineHeight / 3.4;
    const isDouble = roofTiers === 'double';
    const L = strictLayout({
        S,
        plinthW: 3.40 * S, plinthD: 3.20 * S,
        plinthBaseH: 0.22 * S, plinthUpperH: 0.16 * S,
        pedW: 1.72 * S, pedD: 1.56 * S, pedH: 0.66 * hRatio * S,
        chamberH: 1.24 * hRatio * S,
        pillarSpanX: 0.68 * S, pillarSpanZ: 0.60 * S, rPillar: 0.085 * S,
        roofW: 2.55 * S, roofD: 2.38 * S, pitchH: 0.78 * hRatio * S, roofThick: 0.12 * S, roofSag: 0.14 * S,
        upperDrumW: 1.12 * S, upperDrumH: 0.36 * hRatio * S, upperDrumD: 1.04 * S,
        upperRoofW: 1.66 * S, upperRoofD: 1.56 * S, upperPitchH: 0.56 * hRatio * S,
        rLantern: 0.24 * S, lanternH: 0.56 * S,
        rFinial: 0.11 * S, finialH: 0.44 * S
    });

    const matStone = makeMat('mat_shrine_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matStoneDark = makeMat('mat_shrine_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
    });
    const matTimber = makeMat('mat_shrine_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.56, metalness: 0.04
    });
    const matTimberDark = makeMat('mat_shrine_timber_dark', 'wood_natural', {
        color: pal.timberDark, roughness: 0.68, metalness: 0.03
    });
    const matRoof = makeMat('mat_shrine_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.48, metalness: 0.08, microKind: 'roof_tiles'
    });
    const matBrass = makeMat('mat_shrine_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_shrine_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matMoss = makeMat('mat_shrine_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02
    });
    const matPaper = makeMat('mat_shrine_paper', 'cloth_accent', {
        color: pal.paper, roughness: 0.78, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matRope = makeMat('mat_shrine_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.82, metalness: 0.0, microKind: 'woven_basket'
    });
    const matGlass = makeMat('mat_shrine_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false
    });
    const matSoulCore = makeMat('mat_soul_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matSoulCore, { pulseHz: 0.85, pulseAmpRange: [0.78, 1.24] });

    const wadangDecalMat = makeCanvasDecal('mat_shrine_wadang', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
            bgColor: pal.roof, primaryColor: pal.brass, accentColor: glowHex
        });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22, clipCircle: true });

    const ofudaDecalMat = makeCanvasDecal('mat_shrine_ofuda', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.paper;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.timber;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.strokeStyle = '#2B2420';
        ctx2d.lineWidth = 12;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.5, h * 0.78);
        ctx2d.moveTo(w * 0.28, h * 0.28);
        ctx2d.lineTo(w * 0.72, h * 0.28);
        ctx2d.moveTo(w * 0.32, h * 0.44);
        ctx2d.lineTo(w * 0.68, h * 0.44);
        ctx2d.moveTo(w * 0.26, h * 0.60);
        ctx2d.lineTo(w * 0.74, h * 0.60);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.timber;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.84, 24, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.paper;
        ctx2d.font = 'bold 28px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SOUL', w * 0.5, h * 0.11, w - 72);
    }, { width: 256, height: 512, roughness: 0.74, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vermilion_spirit;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shrine_stone) matByName.mat_shrine_stone.color.set(p.stone);
        if (matByName.mat_shrine_stone_dark) matByName.mat_shrine_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_shrine_timber) matByName.mat_shrine_timber.color.set(p.timber);
        if (matByName.mat_shrine_timber_dark) matByName.mat_shrine_timber_dark.color.set(p.timberDark);
        if (matByName.mat_shrine_roof) matByName.mat_shrine_roof.color.set(p.roof);
        if (matByName.mat_shrine_brass) matByName.mat_shrine_brass.color.set(p.brass);
        if (matByName.mat_shrine_moss) matByName.mat_shrine_moss.color.set(p.moss);
        if (matByName.mat_shrine_glass) matByName.mat_shrine_glass.color.set(p.glass);
        if (matByName.mat_soul_core) {
            matByName.mat_soul_core.color.set(g);
            setDayEmissive(matByName.mat_soul_core, g, 0.45);
            setNightEmissive(matByName.mat_soul_core, g, 1.65);
        }
    });

    // 1. Stepped Stone Plinth & Entry Steps
    const plinthBase = markNamedPart(makeMesh(
        'shrine_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthBaseH, L.plinthD, 0.09 * S, 2, 2.35),
        matStoneDark
    ));
    plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthUpperY = L.plinthBaseH + L.plinthUpperH * 0.5 - 0.015 * S;
    const plinthUpper = markNamedPart(makeMesh(
        'shrine_plinth_upper',
        makeRoundedBox(L.plinthW - 0.52 * S, L.plinthUpperH, L.plinthD - 0.52 * S, 0.06 * S, 2, 2.40),
        matStone
    ));
    plinthUpper.position.set(0, plinthUpperY, 0);
    animGroup.add(plinthUpper);

    const upperTopY = L.plinthBaseH + L.plinthUpperH - 0.015 * S;

    const step1 = makeMesh('shrine_step_lower', makeRoundedBox(1.24 * S, 0.14 * S, 0.34 * S, 0.035 * S, 2, 2.45), matStone);
    step1.position.set(0, L.plinthBaseH + 0.06 * S, L.plinthD * 0.5 - 0.24 * S);
    const step2 = makeMesh('shrine_step_upper', makeRoundedBox(1.06 * S, 0.14 * S, 0.26 * S, 0.03 * S, 2, 2.45), matStoneDark);
    step2.position.set(0, upperTopY + 0.055 * S, L.pedD * 0.5 + 0.18 * S);
    animGroup.add(step1, step2);

    // 2. Tapered Stone Pedestal, Offering Alcove & Rear Relief Stele
    const pedBaseY = upperTopY - 0.015 * S;
    const pedestal = markNamedPart(makeMesh(
        'shrine_pedestal',
        makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.06 * S, 2, 2.45, 0.92),
        matStone
    ));
    pedestal.position.set(0, pedBaseY + L.pedH * 0.5, 0);
    animGroup.add(pedestal);

    const pedTopY = pedBaseY + L.pedH;
    const pedCap = markNamedPart(makeMesh(
        'shrine_pedestal_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.18 * S, 0.14 * S, L.pedD + 0.18 * S, 0.04 * S, 2, 2.45)),
        matStoneDark
    ));
    pedCap.position.set(0, pedTopY + 0.055 * S, 0);
    animGroup.add(pedCap);

    const deckY = pedTopY + 0.125 * S;

    const alcoveH = L.pedH * 0.62;
    const alcoveY = pedBaseY + L.pedH * 0.48;
    const taperAtAlcove = 1 - 0.08 * ((alcoveY - pedBaseY) / L.pedH);
    const pedFrontZ = L.pedD * 0.5 * taperAtAlcove;
    const offeringAlcove = markNamedPart(makeMesh(
        'shrine_offering_alcove',
        makeRecessedPanel(L.pedW * 0.56, alcoveH, 0.18 * S, 0.065 * S, 0.11 * S, 0.016 * S),
        matTimberDark
    ));
    offeringAlcove.position.set(0, alcoveY, pedFrontZ + 0.03 * S);
    animGroup.add(offeringAlcove);

    const offeringBox = makeMesh('shrine_offering_box', makeRoundedBox(L.pedW * 0.42, 0.14 * S, 0.22 * S, 0.025 * S, 2, 2.5), matTimber);
    offeringBox.position.set(0, pedBaseY + 0.14 * S, pedFrontZ + 0.12 * S);
    const offeringSlat = makeMesh('shrine_offering_slats', makeRoundedBox(L.pedW * 0.36, 0.03 * S, 0.16 * S, 0.008 * S, 1, 2.6), matBrass);
    offeringSlat.position.set(0, pedBaseY + 0.22 * S, pedFrontZ + 0.12 * S);
    animGroup.add(offeringBox, offeringSlat);

    const rearStele = markNamedPart(makeMesh(
        'shrine_rear_stele',
        makeRecessedPanel(L.pedW * 0.52, alcoveH * 1.04, 0.14 * S, 0.055 * S, 0.08 * S, 0.015 * S),
        matStoneDark
    ));
    rearStele.position.set(0, alcoveY, -(pedFrontZ + 0.025 * S));
    rearStele.rotation.y = Math.PI;
    animGroup.add(rearStele);
    mountSurfaceDecal('shrine_rear_medallion', rearStele, wadangDecalMat, [alcoveH * 0.62, alcoveH * 0.62], {
        face: '+z', shape: 'circle', insideRecess: true, recessDepth: 0.08 * S, surfaceOffset: 0.006 * S, parent: animGroup
    });

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.pedH * 0.86, 0.16 * S, 0.025 * S, 2, 2.5, 0.84));
    for (const sx of [-1, 1]) {
        const bRear = makeMesh(`shrine_rear_buttress_${sx > 0 ? 'l' : 'r'}`, buttressGeo, matStoneDark);
        bRear.position.set(sx * (L.pedW * 0.36), pedBaseY + L.pedH * 0.43, -(L.pedD * 0.5 + 0.02 * S));
        animGroup.add(bRear);
    }
    buttressGeo.dispose();

    // 3. Four Sculpted Sanctuary Pillars, Bracket Capitals & Lattice Balustrades
    const pillarLatheGeo = makeLatheProfile([
        [0, 0],
        [L.rPillar * 1.48, 0],
        [L.rPillar * 1.42, 0.08 * S],
        [L.rPillar * 1.12, 0.14 * S],
        [L.rPillar * 0.96, L.chamberH * 0.52],
        [L.rPillar * 1.04, L.chamberH - 0.12 * S],
        [L.rPillar * 1.32, L.chamberH - 0.06 * S],
        [L.rPillar * 1.32, L.chamberH],
        [0, L.chamberH]
    ], 14);
    const collarGeo = makeLatheProfile([
        [0, 0], [L.rPillar * 1.24, 0], [L.rPillar * 1.28, 0.045 * S], [L.rPillar * 1.18, 0.08 * S], [0, 0.08 * S]
    ], 12);
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.11 * S, 0.28 * S, 0.025 * S, 2, 2.5, 1.16));

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * L.pillarSpanX;
            const pz = sz * L.pillarSpanZ;
            const pMesh = markNamedPart(makeMesh(`shrine_pillar_${tag}`, pillarLatheGeo, matTimber));
            pMesh.position.set(px, deckY - 0.02 * S, pz);
            const cMesh = makeMesh(`shrine_pillar_collar_${tag}`, collarGeo, matBrass);
            cMesh.position.set(px, deckY + 0.13 * S, pz);
            const bMesh = makeMesh(`shrine_bracket_${tag}`, bracketGeo, matTimberDark);
            bMesh.position.set(px, deckY + L.chamberH - 0.02 * S, pz);
            animGroup.add(pMesh, cMesh, bMesh);
        }
    }
    pillarLatheGeo.dispose(); collarGeo.dispose(); bracketGeo.dispose();

    const beamY = deckY + L.chamberH + 0.04 * S;
    const beamFrontBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarSpanX * 2 + 0.34 * S, 0.13 * S, 0.14 * S, 0.025 * S, 2, 2.5));
    const beamSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.13 * S, L.pillarSpanZ * 2 + 0.24 * S, 0.025 * S, 2, 2.5));
    const frontBeam = markNamedPart(makeMesh('shrine_lintel_front', beamFrontBackGeo, matTimber));
    frontBeam.position.set(0, beamY, L.pillarSpanZ);
    const rearBeam = makeMesh('shrine_lintel_rear', beamFrontBackGeo, matTimber);
    rearBeam.position.set(0, beamY, -L.pillarSpanZ);
    const leftBeam = makeMesh('shrine_lintel_left', beamSideGeo, matTimberDark);
    leftBeam.position.set(L.pillarSpanX, beamY - 0.015 * S, 0);
    const rightBeam = makeMesh('shrine_lintel_right', beamSideGeo, matTimberDark);
    rightBeam.position.set(-L.pillarSpanX, beamY - 0.015 * S, 0);
    animGroup.add(frontBeam, rearBeam, leftBeam, rightBeam);
    beamFrontBackGeo.dispose(); beamSideGeo.dispose();

    // Balustrades on rear and sides (bridged with vertical balusters to deck)
    const railY = deckY + 0.34 * S;
    const rearRail = makeMesh('shrine_rail_rear', makeRoundedBox(L.pillarSpanX * 2 - 0.06 * S, 0.065 * S, 0.065 * S, 0.015 * S, 1, 2.5), matTimberDark);
    rearRail.position.set(0, railY, -L.pillarSpanZ);
    animGroup.add(rearRail);
    for (const bx of [-0.34 * S, 0, 0.34 * S]) {
        makeStrutBetween(`shrine_baluster_rear_${bx > 0 ? 'l' : bx < 0 ? 'r' : 'c'}`, [bx, deckY - 0.01 * S, -L.pillarSpanZ], [bx, railY, -L.pillarSpanZ], 0.024 * S, matTimber, { parent: animGroup, embed: 0.015 * S });
    }
    for (const sx of [-1, 1]) {
        const sRail = makeMesh(`shrine_rail_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.065 * S, 0.065 * S, L.pillarSpanZ * 2 - 0.06 * S, 0.015 * S, 1, 2.5), matTimberDark);
        sRail.position.set(sx * L.pillarSpanX, railY, 0);
        animGroup.add(sRail);
        for (const bz of [-0.26 * S, 0.26 * S]) {
            makeStrutBetween(`shrine_baluster_${sx > 0 ? 'l' : 'r'}_${bz > 0 ? 'f' : 'b'}`, [sx * L.pillarSpanX, deckY - 0.01 * S, bz], [sx * L.pillarSpanX, railY, bz], 0.024 * S, matTimber, { parent: animGroup, embed: 0.015 * S });
        }
    }

    // Sacred Shimenawa Rope, Suzu Bell & Hanging Shide Talismans
    const ropePts = [
        [-L.pillarSpanX + 0.04 * S, beamY - 0.07 * S, L.pillarSpanZ + 0.06 * S],
        [-L.pillarSpanX * 0.45, beamY - 0.15 * S, L.pillarSpanZ + 0.09 * S],
        [0, beamY - 0.18 * S, L.pillarSpanZ + 0.10 * S],
        [L.pillarSpanX * 0.45, beamY - 0.15 * S, L.pillarSpanZ + 0.09 * S],
        [L.pillarSpanX - 0.04 * S, beamY - 0.07 * S, L.pillarSpanZ + 0.06 * S]
    ];
    const ropeGeo = makeTaperedTube(ropePts, [0.028 * S, 0.052 * S, 0.064 * S, 0.052 * S, 0.028 * S], 18, 10);
    const shimenawa = markNamedPart(makeMesh('shrine_shimenawa_rope', ropeGeo, matRope));
    animGroup.add(shimenawa);

    const shideGeo = makeBeveledExtrude([
        [-0.032 * S, 0], [0.032 * S, 0], [0.045 * S, -0.07 * S],
        [0.015 * S, -0.08 * S], [0.042 * S, -0.15 * S], [0, -0.20 * S],
        [-0.038 * S, -0.14 * S], [-0.012 * S, -0.07 * S]
    ], 0.012 * S, 0.003 * S, { cornerRadius: 0.004 * S });
    for (const [si, sx, sy] of [[1, -0.34 * S, beamY - 0.14 * S], [2, 0.34 * S, beamY - 0.14 * S]]) {
        const shide = makeMesh(`shrine_shide_${si}`, shideGeo, matPaper);
        shide.position.set(sx, sy, L.pillarSpanZ + 0.095 * S);
        shide.rotation.z = (rand() - 0.5) * 0.12;
        animGroup.add(shide);
    }
    shideGeo.dispose();

    const bellY = beamY - 0.25 * S;
    makeStrutBetween('shrine_bell_cord', [0, beamY - 0.02 * S, L.pillarSpanZ + 0.06 * S], [0, bellY + 0.05 * S, L.pillarSpanZ + 0.06 * S], 0.014 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
    const bellMesh = makeMesh('shrine_suzu_bell', makeLatheProfile([
        [0, -0.07 * S], [0.055 * S, -0.055 * S], [0.078 * S, 0], [0.055 * S, 0.058 * S], [0.02 * S, 0.075 * S], [0, 0.078 * S]
    ], 14), matBrass);
    bellMesh.position.set(0, bellY, L.pillarSpanZ + 0.06 * S);
    animGroup.add(bellMesh);

    // 4. Suspended Soul Lantern Core (Zeroed core_pivot with idleMotion)
    const lanternCenterY = deckY + L.chamberH * 0.54;
    const roofBaseY = beamY + 0.02 * S;
    const chainTopY = roofBaseY + 0.04 * S;
    const lanternTopY = lanternCenterY + L.lanternH * 0.5;

    makeStrutBetween('shrine_lantern_chain', [0, chainTopY, 0], [0, lanternTopY - 0.01 * S, 0], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, lanternCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 0.72 }
    });

    const lanternCapGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rLantern * 1.18, -0.03 * S], [L.rLantern * 1.24, 0.02 * S],
        [L.rLantern * 0.88, 0.08 * S], [L.rLantern * 0.34, 0.13 * S], [0, 0.15 * S]
    ], 8);
    const lanternTopCap = markNamedPart(makeMesh('soul_lantern_top_cap', lanternCapGeo, matBrass));
    lanternTopCap.position.set(0, L.lanternH * 0.34, 0);
    const lanternBotCap = makeMesh('soul_lantern_bot_cap', makeLatheProfile([
        [0, -0.11 * S], [L.rLantern * 0.42, -0.08 * S], [L.rLantern * 1.12, -0.02 * S],
        [L.rLantern * 1.16, 0.04 * S], [0, 0.05 * S]
    ], 8), matBrass);
    lanternBotCap.position.set(0, -L.lanternH * 0.34, 0);
    corePivot.add(lanternTopCap, lanternBotCap);

    const glassGeo = makeLatheProfile([
        [0, -L.lanternH * 0.30], [L.rLantern * 0.84, -L.lanternH * 0.30],
        [L.rLantern * 0.96, 0], [L.rLantern * 0.84, L.lanternH * 0.30], [0, L.lanternH * 0.30]
    ], 8);
    const lanternGlass = makeMesh('soul_lantern_glass', glassGeo, matGlass, false);
    corePivot.add(lanternGlass);

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2 + Math.PI / 4;
        const cx = Math.cos(ang) * L.rLantern * 0.98;
        const cz = Math.sin(ang) * L.rLantern * 0.98;
        makeStrutBetween(`soul_lantern_rib_${i + 1}`, [cx, -L.lanternH * 0.33, cz], [cx, L.lanternH * 0.33, cz], 0.015 * S, matIron, { parent: corePivot, embed: 0.018 * S });
    }

    const soulFlameGeo = makeFaceted(makeLatheProfile([
        [0, -0.15 * S], [0.065 * S, -0.10 * S], [0.115 * S, -0.01 * S],
        [0.085 * S, 0.09 * S], [0.032 * S, 0.16 * S], [0, 0.21 * S]
    ], 8));
    const soulFlame = markNamedPart(makeMesh('soul_flame_core', soulFlameGeo, matSoulCore, false));
    soulFlame.userData.allowFloat = true;
    corePivot.add(soulFlame);

    // Pedestal spirit basin directly beneath the suspended lantern
    const basinMesh = makeMesh('shrine_spirit_basin', makeLatheProfile([
        [0, 0], [0.36 * S, 0], [0.40 * S, 0.07 * S], [0.30 * S, 0.12 * S], [0, 0.10 * S]
    ], 12), matStoneDark);
    basinMesh.position.set(0, deckY - 0.01 * S, 0);
    const basinGlow = makeMesh('shrine_basin_ember', makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.18 * S, 0.035 * S], [0, 0.045 * S]
    ], 10), matSoulCore, false);
    basinGlow.position.set(0, deckY + 0.08 * S, 0);
    animGroup.add(basinMesh, basinGlow);

    // 5. Sweeping Flared Primary Roof + Optional Double Pagoda Tier + Lotus Finial
    const roofLower = markNamedPart(makeMesh(
        'shrine_roof_lower',
        makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
        matRoof
    ));
    roofLower.position.set(0, roofBaseY, 0);
    animGroup.add(roofLower);

    const gHalfD = L.pillarSpanZ * 1.08;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.pillarSpanX * 1.05, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.14 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.015 * S });
    for (const sgn of [-1, 1]) {
        const gMesh = makeMesh(`shrine_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matTimberDark);
        gMesh.position.set(sgn * (L.pillarSpanX * 1.02), roofBaseY, 0);
        animGroup.add(gMesh);
    }
    gableGeo.dispose();

    const lowerRidgeY = roofBaseY + L.pitchH + 0.05 * S;
    const lowerRidge = makeMesh('shrine_ridge_lower', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW * 0.96, 0.16 * S, 0.18 * S, 0.035 * S, 2, 2.45)), matRoof);
    lowerRidge.position.set(0, lowerRidgeY, 0);
    animGroup.add(lowerRidge);

    const ridgeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.24 * S, 0.22 * S, 0.03 * S, 2, 2.45));
    for (const sgn of [-1, 1]) {
        const rc = makeMesh(`shrine_ridge_endcap_${sgn > 0 ? 'l' : 'r'}`, ridgeCapGeo, matBrass);
        rc.position.set(sgn * (L.roofW * 0.48), lowerRidgeY + 0.05 * S, 0);
        rc.rotation.z = -sgn * 0.22;
        animGroup.add(rc);
    }
    ridgeCapGeo.dispose();

    // Front gable medallion plaque (wadang motif)
    const plaqueMesh = markNamedPart(makeMesh('shrine_front_plaque', makeRoundedBox(0.36 * S, 0.36 * S, 0.08 * S, 0.025 * S, 2, 2.5), matTimberDark));
    plaqueMesh.position.set(0, roofBaseY + 0.06 * S, L.pillarSpanZ + 0.10 * S);
    animGroup.add(plaqueMesh);
    mountSurfaceDecal('shrine_front_wadang', plaqueMesh, wadangDecalMat, [0.30 * S, 0.30 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    let finialBaseY = lowerRidgeY + 0.06 * S;
    if (isDouble) {
        const drumY = lowerRidgeY + L.upperDrumH * 0.5 - 0.04 * S;
        const upperDrum = markNamedPart(makeMesh(
            'shrine_upper_clerestory',
            makeRoundedBox(L.upperDrumW, L.upperDrumH, L.upperDrumD, 0.045 * S, 2, 2.45, 0.92),
            matTimber
        ));
        upperDrum.position.set(0, drumY, 0);
        animGroup.add(upperDrum);

        const winGeo = makeRoundedBox(0.28 * S, 0.16 * S, 0.05 * S, 0.012 * S, 1, 2.5);
        for (const [wi, wx, wz, ry] of [
            [1, 0, L.upperDrumD * 0.5 + 0.01 * S, 0],
            [2, 0, -(L.upperDrumD * 0.5 + 0.01 * S), Math.PI],
            [3, L.upperDrumW * 0.5 + 0.01 * S, 0, Math.PI * 0.5],
            [4, -(L.upperDrumW * 0.5 + 0.01 * S), 0, -Math.PI * 0.5]
        ]) {
            const uw = makeMesh(`shrine_upper_win_${wi}`, winGeo, matSoulCore, false);
            uw.position.set(wx, drumY, wz);
            uw.rotation.y = ry;
            animGroup.add(uw);
        }
        winGeo.dispose();

        const upperRoofY = lowerRidgeY + L.upperDrumH - 0.08 * S;
        const roofUpper = markNamedPart(makeMesh(
            'shrine_roof_upper',
            makeFlaredRoof(L.upperRoofW, L.upperPitchH, L.upperRoofD, L.roofThick * 0.85, L.roofSag * 0.85, { ridgeAxis: 'x' }),
            matRoof
        ));
        roofUpper.position.set(0, upperRoofY, 0);
        animGroup.add(roofUpper);

        const uHalfD = L.upperDrumD * 0.48;
        const uGablePts = [[-uHalfD, -0.02 * S]];
        for (let k = 0; k <= 6; k++) {
            const gz = -uHalfD + (k / 6) * uHalfD * 2;
            const gy = evalFlaredRoofY(L.upperDrumW * 0.48, gz, L.upperRoofW, L.upperPitchH, L.upperRoofD, L.roofSag * 0.85, 'x') + 0.025 * S;
            uGablePts.push([gz, gy]);
        }
        uGablePts.push([uHalfD, -0.02 * S]);
        const uGableGeo = makeBeveledExtrude(uGablePts, 0.12 * S, 0.015 * S, { axis: 'x', cornerRadius: 0.012 * S });
        for (const sgn of [-1, 1]) {
            const ug = makeMesh(`shrine_upper_gable_${sgn > 0 ? 'l' : 'r'}`, uGableGeo, matTimberDark);
            ug.position.set(sgn * (L.upperDrumW * 0.46), upperRoofY, 0);
            animGroup.add(ug);
        }
        uGableGeo.dispose();

        const upperRidge = makeMesh('shrine_ridge_upper', bakeConvexEdgeHighlight(makeRoundedBox(L.upperRoofW * 0.90, 0.12 * S, 0.14 * S, 0.028 * S, 2, 2.45)), matRoof);
        upperRidge.position.set(0, upperRoofY + L.upperPitchH + 0.04 * S, 0);
        animGroup.add(upperRidge);

        finialBaseY = upperRoofY + L.upperPitchH + 0.08 * S;
    }

    // Sacred Bronze Lotus Hoju Finial Spire (closed watertight lathe)
    const finialGeo = makeLatheProfile([
        [0, 0], [L.rFinial * 1.45, 0], [L.rFinial * 1.25, 0.06 * S], [L.rFinial * 0.62, 0.11 * S],
        [L.rFinial * 1.05, 0.21 * S], [L.rFinial * 0.92, 0.29 * S], [L.rFinial * 0.34, 0.38 * S], [0, L.finialH]
    ], 14);
    const finial = markNamedPart(makeMesh('shrine_hoju_finial', finialGeo, matBrass));
    finial.position.set(0, finialBaseY - 0.02 * S, 0);
    animGroup.add(finial);
    const finialTopY = finialBaseY + L.finialH;

    // 6. Optional Guardian Tōrō Lanterns, Asymmetric Spirit Bonsai Rock & Ofuda Post (Plinth-Clamped)
    if (guardianLanterns) {
        const toroShaftGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.20 * S, 0.08 * S], [0.11 * S, 0.14 * S],
            [0.095 * S, 0.44 * S], [0.18 * S, 0.50 * S], [0.18 * S, 0.54 * S], [0, 0.54 * S]
        ], 8);
        const toroRoofGeo = makeLatheProfile([
            [0, 0], [0.26 * S, 0.01 * S], [0.24 * S, 0.05 * S], [0.10 * S, 0.14 * S],
            [0.055 * S, 0.19 * S], [0, 0.22 * S]
        ], 8);
        const toroCoreGeo = makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.03 * S, 1, 2.5);

        const toroX = L.plinthW * 0.5 - 0.38 * S;
        const toroZ = L.plinthD * 0.5 - 0.42 * S;
        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const tx = sx * toroX;
            const shaft = markNamedPart(makeMesh(`guardian_toro_base_${sideTag}`, toroShaftGeo, matStone));
            shaft.position.set(tx, L.plinthBaseH - 0.015 * S, toroZ);
            const ember = makeMesh(`guardian_toro_core_${sideTag}`, toroCoreGeo, matSoulCore, false);
            ember.position.set(tx, L.plinthBaseH + 0.60 * S, toroZ);
            const cap = makeMesh(`guardian_toro_roof_${sideTag}`, toroRoofGeo, matStoneDark);
            cap.position.set(tx, L.plinthBaseH + 0.68 * S, toroZ);
            animGroup.add(shaft, ember, cap);
        }
        toroShaftGeo.dispose(); toroRoofGeo.dispose(); toroCoreGeo.dispose();

        // Hero Asymmetric Accent 1 (+X rear-side): Mossy Spirit Boulder + Curved Bonsai Tree
        const rockX = L.plinthW * 0.5 - 0.46 * S;
        const rockZ = -L.plinthD * 0.5 + 0.56 * S;
        const spiritRockGeo = makeImplicitBlob([
            { op: 'add', pos: [0, 0.18 * S, 0], r: 0.28 * S },
            { op: 'add', pos: [0.12 * S, 0.28 * S, -0.06 * S], r: 0.18 * S },
            { op: 'add', pos: [-0.12 * S, 0.14 * S, 0.10 * S], r: 0.16 * S }
        ], { resolution: 14, blend: 0.08 * S, noiseAmp: 0.02 * S });
        const spiritRock = markNamedPart(makeMesh('shrine_moss_boulder', spiritRockGeo, matStoneDark));
        spiritRock.position.set(rockX, L.plinthBaseH - 0.02 * S, rockZ);
        animGroup.add(spiritRock);

        const bonsaiTrunkGeo = makeTaperedTube([
            [rockX, L.plinthBaseH + 0.22 * S, rockZ],
            [rockX + 0.04 * S, L.plinthBaseH + 0.56 * S, rockZ - 0.04 * S],
            [rockX - 0.08 * S, L.plinthBaseH + 0.88 * S, rockZ + 0.04 * S],
            [rockX - 0.18 * S, L.plinthBaseH + 1.06 * S, rockZ + 0.08 * S]
        ], [0.065 * S, 0.050 * S, 0.036 * S, 0.022 * S], 12, 8);
        const bonsaiTrunk = markNamedPart(makeMesh('shrine_spirit_bonsai_trunk', bonsaiTrunkGeo, matTimberDark));
        animGroup.add(bonsaiTrunk);

        const puffGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.32, scaleY: 0.68, scaleZ: 1.18 });
        for (const [pi, px, py, pz, sc] of [
            [1, rockX - 0.18 * S, L.plinthBaseH + 1.12 * S, rockZ + 0.08 * S, 1.0],
            [2, rockX + 0.04 * S, L.plinthBaseH + 0.94 * S, rockZ - 0.06 * S, 0.84],
            [3, rockX - 0.06 * S, L.plinthBaseH + 0.34 * S, rockZ + 0.14 * S, 0.56]
        ]) {
            const puff = makeMesh(`shrine_bonsai_canopy_${pi}`, puffGeo, matMoss);
            puff.position.set(px, py, pz);
            puff.scale.setScalar(sc);
            puff.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
            animGroup.add(puff);
        }
        puffGeo.dispose();

        // Hero Asymmetric Accent 2 (-X side): Carved Wooden Ofuda Talisman Post
        const postX = -(L.plinthW * 0.5 - 0.38 * S);
        const postZ = -0.18 * S;
        const ofudaPost = markNamedPart(makeMesh('shrine_ofuda_post', makeRoundedBox(0.14 * S, 0.96 * S, 0.14 * S, 0.025 * S, 2, 2.5), matTimberDark));
        ofudaPost.position.set(postX, L.plinthBaseH + 0.46 * S, postZ);
        const ofudaCap = makeMesh('shrine_ofuda_post_cap', makeRoundedBox(0.22 * S, 0.08 * S, 0.22 * S, 0.02 * S, 2, 2.5), matRoof);
        ofudaCap.position.set(postX, L.plinthBaseH + 0.96 * S, postZ);
        animGroup.add(ofudaPost, ofudaCap);
        mountSurfaceDecal('shrine_ofuda_talisman', ofudaPost, ofudaDecalMat, [0.10 * S, 0.26 * S], {
            face: '+z', offsetUV: [0, 0.14 * S], surfaceOffset: 0.005 * S, parent: animGroup
        });
    }

    // 7. Standard Sockets & Low-Poly Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthBaseH, L.plinthD * 0.5 - 0.06 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, finialTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, pedBaseY + 0.24 * S, pedFrontZ + 0.12 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('vfx_emitter', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider([plinthBase, plinthUpper, pedestal, pedCap], { name: 'col_shrine_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([roofLower, finial], { name: 'col_shrine_canopy', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}