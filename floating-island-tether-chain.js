// Asset: floating_island_tether_chain | Pack: sky_backdrop | OpenPoly3D V1.0 Recipe
// Grounded mooring plinth, interlocking stud-link tether chain, moored sky-island shard, and optional side winch + runic crystal core.

export const meta = {
    id: 'floating_island_tether_chain',
    name: 'Floating Island Tether Chain',
    pack: 'sky_backdrop',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['sky_anchor', 'night_crystals', 'equippable_sockets'],
    sceneTags: ['floating_island', 'tether_chain', 'sky_backdrop', 'anchor', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moss_iron', options: ['moss_iron', 'aether_brass', 'volcanic_basalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chainLinks: { type: 'number', group: 'proportion', default: 7, min: 5, max: 9, step: 1 },
        islandSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.22, step: 0.11 },
        hasWinchAndCrystal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Mossy Sky Tether',
            values: { colorway: 'moss_iron', accentColor: '', chainLinks: 7, islandSpan: 1.0, hasWinchAndCrystal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Short Bare Anchor',
            values: { colorway: 'moss_iron', accentColor: '', chainLinks: 5, islandSpan: 0.78, hasWinchAndCrystal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Aether Spire',
            values: { colorway: 'aether_brass', accentColor: '', chainLinks: 9, islandSpan: 1.22, hasWinchAndCrystal: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Aether Night Beacon',
            values: { colorway: 'aether_brass', accentColor: '#00E5FF', chainLinks: 8, islandSpan: 1.0, hasWinchAndCrystal: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Basalt Rift Anchor',
            values: { colorway: 'volcanic_basalt', accentColor: '#FF9E2C', chainLinks: 6, islandSpan: 1.11, hasWinchAndCrystal: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['sky_harbor_dock_pylon', 'floating_ruin_arch_island', 'aether_wind_beacon_tower', 'cloud_bridge_anchor_winch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeGroup, mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeImplicitBlob,
        makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, inferWorldTerrainRoleProfile,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moss_iron', 'aether_brass', 'volcanic_basalt'], 'moss_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chainLinks = clampInt(options.chainLinks, 5, 9, 7);
    const islandSpan = clamp(options.islandSpan, 0.78, 1.22, 1.0);
    const hasWinchAndCrystal = options.hasWinchAndCrystal !== undefined ? Boolean(options.hasWinchAndCrystal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chainLinks, islandSpan, hasWinchAndCrystal, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        moss_iron: {
            stone: '#737C88', rockDark: '#555D68', grass: '#52A447', canopy: '#3A8B4C',
            iron: '#39404A', brass: '#D4A24C', wood: '#8B5E38', cloth: '#C93B4B', glow: '#00E5FF'
        },
        aether_brass: {
            stone: '#8D95A2', rockDark: '#636B78', grass: '#5BB57A', canopy: '#3B9672',
            iron: '#485260', brass: '#E2B456', wood: '#7D5434', cloth: '#2F6FD6', glow: '#38E8FF'
        },
        volcanic_basalt: {
            stone: '#50555E', rockDark: '#363A42', grass: '#6B8A3E', canopy: '#4A6E34',
            iron: '#2E323A', brass: '#C9893C', wood: '#694326', cloth: '#D65A2F', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.moss_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rLinkTube = 0.068 * S;
    const linkHalfH = 0.28 * S;
    const linkHalfW = 0.16 * S;
    const linkPitch = 2 * linkHalfH - 2 * rLinkTube + 0.018 * S;
    const plinthH = 0.28 * S;
    const upperPlinthH = 0.24 * S;
    const anchorTopY = plinthH + upperPlinthH + 0.72 * S;
    const chainStartY = anchorTopY + 0.26 * S;
    const chainEndY = chainStartY + (chainLinks - 1) * linkPitch;
    const islandBellyY = chainEndY + 0.34 * S;
    const islandRockH = 1.05 * S * Math.sqrt(islandSpan);
    const islandTopY = islandBellyY + islandRockH + 0.22 * S;

    const L = strictLayout({
        S, chainLinks, islandSpan, hasWinchAndCrystal,
        plinthW: 3.10 * S, plinthH, plinthD: 2.80 * S,
        upperPlinthW: 2.32 * S, upperPlinthH, upperPlinthD: 2.08 * S,
        anchorBaseY: plinthH + upperPlinthH - 0.02 * S,
        anchorTopY,
        rLinkTube, linkHalfH, linkHalfW, linkPitch,
        chainStartY, chainEndY,
        islandBellyY, islandRockH, islandTopY,
        islandRx: 1.32 * S * islandSpan,
        islandRz: 1.18 * S * islandSpan
    });

    const matStone = makeMat('mat_tether_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matRockDark = makeMat('mat_tether_rock_dark', 'stone_mineral', {
        color: pal.rockDark, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matGrass = makeMat('mat_tether_grass', 'primary_surface', {
        color: pal.grass, roughness: 0.84, metalness: 0.02, aoMode: 'warm'
    });
    const matCanopy = makeMat('mat_tether_canopy', 'primary_surface', {
        color: pal.canopy, roughness: 0.80, metalness: 0.02, aoMode: 'warm'
    });
    const matIron = makeMat('mat_tether_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_tether_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_tether_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matCloth = makeMat('mat_tether_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matCrystal = makeMat('mat_tether_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matCrystal, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moss_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tether_stone) matByName.mat_tether_stone.color.set(p.stone);
        if (matByName.mat_tether_rock_dark) matByName.mat_tether_rock_dark.color.set(p.rockDark);
        if (matByName.mat_tether_grass) matByName.mat_tether_grass.color.set(p.grass);
        if (matByName.mat_tether_canopy) matByName.mat_tether_canopy.color.set(p.canopy);
        if (matByName.mat_tether_iron) matByName.mat_tether_iron.color.set(p.iron);
        if (matByName.mat_tether_brass) matByName.mat_tether_brass.color.set(p.brass);
        if (matByName.mat_tether_wood) matByName.mat_tether_wood.color.set(p.wood);
        if (matByName.mat_tether_cloth) matByName.mat_tether_cloth.color.set(p.cloth);
        if (matByName.mat_tether_crystal) {
            matByName.mat_tether_crystal.color.set(g);
            setDayEmissive(matByName.mat_tether_crystal, g, 0.28);
            setNightEmissive(matByName.mat_tether_crystal, g, 1.55);
        }
    });

    const evalChainPos = (u) => [
        Math.sin(u * Math.PI) * 0.16 * S,
        L.chainStartY + (L.chainEndY - L.chainStartY) * u,
        Math.sin(u * Math.PI * 1.15) * 0.10 * S
    ];

    const baseGroup = makeGroup('tether_base_assembly');
    animGroup.add(baseGroup);

    const plinthLower = markNamedPart(makeMesh(
        'tether_plinth_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4)),
        matStone
    ));
    plinthLower.position.set(0, L.plinthH * 0.5, 0);
    baseGroup.add(plinthLower);

    const plinthUpper = markNamedPart(makeMesh(
        'tether_plinth_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.upperPlinthW, L.upperPlinthH, L.upperPlinthD, 0.06 * S, 2, 2.45, 0.94)),
        matRockDark
    ));
    plinthUpper.position.set(0, L.plinthH + L.upperPlinthH * 0.5 - 0.015 * S, 0);
    baseGroup.add(plinthUpper);

    const bedrockGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.28 * S, 0], r: 0.66 * S },
        { op: 'add', pos: [-0.36 * S, 0.18 * S, 0.24 * S], r: 0.42 * S },
        { op: 'add', pos: [0.38 * S, 0.20 * S, -0.22 * S], r: 0.40 * S },
        { op: 'add', pos: [0.05 * S, 0.54 * S, -0.05 * S], r: 0.44 * S }
    ], { resolution: 16, blend: 0.16, noiseAmp: 0.022, noiseFreq: 2.6, seed: 41 })));
    const bedrockMesh = markNamedPart(makeMesh('tether_anchor_bedrock', bedrockGeo, matStone));
    bedrockMesh.position.set(0, L.anchorBaseY - 0.04 * S, 0);
    baseGroup.add(bedrockMesh);

    const turfGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.11, scaleX: 1.35, scaleY: 0.55, scaleZ: 1.15, seed: 12 });
    for (const [ti, tx, tz, ry] of [
        [1, -0.74 * S, 0.62 * S, 0.3],
        [2, 0.72 * S, 0.58 * S, -0.5],
        [3, -0.68 * S, -0.60 * S, 1.2],
        [4, 0.76 * S, -0.56 * S, 2.1]
    ]) {
        const turf = makeMesh(`base_moss_tuft_${ti}`, turfGeo, matGrass);
        turf.position.set(tx, L.plinthH + L.upperPlinthH * 0.65, tz);
        turf.rotation.y = ry;
        baseGroup.add(turf);
    }
    turfGeo.dispose();

    const bollardGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.46 * S, 0],
        [0.48 * S, 0.08 * S],
        [0.36 * S, 0.16 * S],
        [0.30 * S, 0.52 * S],
        [0.36 * S, 0.60 * S],
        [0.36 * S, 0.72 * S],
        [0.24 * S, 0.78 * S],
        [0, 0.78 * S]
    ], lodSeg(18, 12)));
    const bollardMesh = markNamedPart(makeMesh('tether_mooring_bollard', bollardGeo, matIron));
    bollardMesh.position.set(0, L.anchorBaseY + 0.04 * S, 0);
    baseGroup.add(bollardMesh);

    const collarRingGeo = makeLatheProfile([
        [0, 0],
        [0.39 * S, 0],
        [0.40 * S, 0.05 * S],
        [0.39 * S, 0.10 * S],
        [0, 0.10 * S]
    ], lodSeg(18, 12));
    const collarRing = makeMesh('bollard_brass_collar', collarRingGeo, matBrass);
    collarRing.position.set(0, L.anchorBaseY + 0.58 * S, 0);
    baseGroup.add(collarRing);

    const rivetGeo = makeRoundedBox(0.065 * S, 0.065 * S, 0.065 * S, 0.02 * S, 1, 2.4);
    for (let b = 0; b < 6; b++) {
        const ang = (b / 6) * Math.PI * 2;
        const rv = makeMesh(`bollard_rivet_${b + 1}`, rivetGeo, matBrass);
        rv.position.set(Math.cos(ang) * 0.37 * S, L.anchorBaseY + 0.63 * S, Math.sin(ang) * 0.37 * S);
        rv.rotation.y = -ang;
        baseGroup.add(rv);
    }
    rivetGeo.dispose();

    for (let k = 0; k < 4; k++) {
        const ang = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
        makeStrutBetween(
            `bollard_buttress_${k + 1}`,
            [Math.cos(ang) * 0.78 * S, L.anchorBaseY + 0.02 * S, Math.sin(ang) * 0.78 * S],
            [Math.cos(ang) * 0.28 * S, L.anchorBaseY + 0.56 * S, Math.sin(ang) * 0.28 * S],
            [0.055 * S, 0.042 * S],
            matIron,
            { parent: baseGroup, embed: 0.04 * S }
        );
    }

    const buildEyeLoopPoints = (rLoop, yCenter, inYZ = true) => {
        const pts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            pts.push(inYZ
                ? [0, yCenter + Math.sin(a) * rLoop, Math.cos(a) * rLoop]
                : [Math.cos(a) * rLoop, yCenter + Math.sin(a) * rLoop, 0]);
        }
        return pts;
    };

    const lowerEye = makeMesh(
        'lower_mooring_eye',
        makeTaperedTube(buildEyeLoopPoints(0.15 * S, L.anchorTopY + 0.06 * S, true), 0.052 * S, lodSeg(18, 12), 8, { closed: true }),
        matIron
    );
    baseGroup.add(lowerEye);

    const lowerPinGeo = makeLatheProfile([
        [0, -0.22 * S], [0.055 * S, -0.22 * S], [0.055 * S, -0.17 * S],
        [0.042 * S, -0.17 * S], [0.042 * S, 0.17 * S], [0.055 * S, 0.17 * S],
        [0.055 * S, 0.22 * S], [0, 0.22 * S]
    ], lodSeg(12, 8));
    const lowerPin = makeMesh('lower_shackle_pin', lowerPinGeo, matBrass);
    lowerPin.position.set(0, L.anchorTopY + 0.04 * S, 0);
    lowerPin.rotation.z = Math.PI * 0.5;
    baseGroup.add(lowerPin);

    const plaqueFrame = markNamedPart(makeMesh(
        'tether_rune_plaque',
        makeRecessedPanel(0.72 * S, 0.42 * S, 0.14 * S, 0.055 * S, 0.055 * S, 0.015 * S),
        matBrass
    ));
    plaqueFrame.position.set(0, L.plinthH + L.upperPlinthH * 0.52, L.upperPlinthD * 0.5 + 0.045 * S);
    baseGroup.add(plaqueFrame);

    const plaqueDecalMat = makeCanvasDecal('mat_tether_plaque_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: '#242C38', primaryColor: '#E6B84C', accentColor: glowHex
        });
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SKY ANCHOR IV', w * 0.5, h * 0.5, w * 0.78);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.22 });
    mountSurfaceDecal('tether_plaque_face', plaqueFrame, plaqueDecalMat, [0.56 * S, 0.28 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.055 * S, surfaceOffset: 0.006 * S, parent: baseGroup
    });

    const chainGroup = makeGroup('tether_chain_assembly');
    animGroup.add(chainGroup);

    const buildChainLinkPoints = (halfW, halfH) => {
        const pts = [];
        const nArc = 6;
        const straightH = Math.max(0.02 * S, halfH - halfW);
        for (let i = 0; i <= nArc; i++) {
            const a = (i / nArc) * Math.PI;
            pts.push([Math.cos(a) * halfW, straightH + Math.sin(a) * halfW, 0]);
        }
        for (let i = 0; i <= nArc; i++) {
            const a = Math.PI + (i / nArc) * Math.PI;
            pts.push([Math.cos(a) * halfW, -straightH + Math.sin(a) * halfW, 0]);
        }
        return pts;
    };

    const linkGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        buildChainLinkPoints(L.linkHalfW, L.linkHalfH),
        L.rLinkTube,
        lodSeg(20, 14),
        8,
        { closed: true }
    ));
    const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.linkHalfW * 1.48, 0.072 * S, 0.095 * S, 0.022 * S, 1, 2.4));

    for (let i = 0; i < L.chainLinks; i++) {
        const u = L.chainLinks > 1 ? i / (L.chainLinks - 1) : 0;
        const pCur = evalChainPos(u);
        const pNext = evalChainPos(Math.min(1, u + 0.05));
        const pPrev = evalChainPos(Math.max(0, u - 0.05));
        const tx = pNext[0] - pPrev[0];
        const ty = pNext[1] - pPrev[1];
        const tz = pNext[2] - pPrev[2];
        const tiltZ = -Math.atan2(tx, Math.max(0.001, ty));
        const tiltX = Math.atan2(tz, Math.max(0.001, ty));

        const linkHolder = makeGroup(`chain_link_holder_${i + 1}`);
        linkHolder.position.set(pCur[0], pCur[1], pCur[2]);
        linkHolder.rotation.set(tiltX, (i % 2) * (Math.PI * 0.5), tiltZ);

        const isAccentLink = i === Math.floor(L.chainLinks * 0.5);
        const linkMesh = markNamedPart(makeMesh(`tether_chain_link_${i + 1}`, linkGeo, isAccentLink ? matBrass : matIron));
        const studMesh = makeMesh(`tether_chain_stud_${i + 1}`, studGeo, isAccentLink ? matIron : matBrass);
        linkHolder.add(linkMesh, studMesh);
        chainGroup.add(linkHolder);
    }
    linkGeo.dispose();
    studGeo.dispose();

    const topPos = evalChainPos(1);
    const upperEye = makeMesh(
        'upper_mooring_eye',
        makeTaperedTube(buildEyeLoopPoints(0.15 * S, 0, L.chainLinks % 2 === 1), 0.052 * S, lodSeg(18, 12), 8, { closed: true }),
        matIron
    );
    upperEye.position.set(topPos[0], L.chainEndY + 0.22 * S, topPos[2]);
    chainGroup.add(upperEye);

    const upperPin = makeMesh('upper_shackle_pin', lowerPinGeo, matBrass);
    upperPin.position.set(topPos[0], L.chainEndY + 0.24 * S, topPos[2]);
    upperPin.rotation.z = Math.PI * 0.5;
    chainGroup.add(upperPin);
    lowerPinGeo.dispose();

    const islandGroup = makeGroup('moored_sky_island');
    islandGroup.position.set(topPos[0], L.islandBellyY, topPos[2]);
    animGroup.add(islandGroup);

    const upperAnchorPlate = markNamedPart(makeMesh(
        'island_belly_anchor_plate',
        bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.06 * S], [0.34 * S, -0.06 * S], [0.42 * S, 0.06 * S],
            [0.36 * S, 0.16 * S], [0, 0.16 * S]
        ], lodSeg(16, 10))),
        matBrass
    ));
    islandGroup.add(upperAnchorPlate);

    const islandRockGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.22 * S, 0], r: 0.42 * S * L.islandSpan },
        { op: 'add', pos: [0, 0.62 * S, 0], r: 0.78 * S * L.islandSpan },
        { op: 'add', pos: [-0.46 * S * L.islandSpan, 0.74 * S, 0.20 * S], r: 0.56 * S * L.islandSpan },
        { op: 'add', pos: [0.48 * S * L.islandSpan, 0.72 * S, -0.18 * S], r: 0.54 * S * L.islandSpan },
        { op: 'add', pos: [0.06 * S, 0.76 * S, 0.42 * S * L.islandSpan], r: 0.48 * S * L.islandSpan },
        { op: 'add', pos: [-0.08 * S, 0.74 * S, -0.44 * S * L.islandSpan], r: 0.46 * S * L.islandSpan }
    ], { resolution: 18, blend: 0.18, noiseAmp: 0.028, noiseFreq: 2.4, seed: 77 })));
    const islandRock = markNamedPart(makeMesh('sky_island_rock_body', islandRockGeo, matStone));
    islandGroup.add(islandRock);

    const capMain = markNamedPart(makeMesh(
        'sky_island_turf_cap',
        makeSmoothBlob(0.76 * S * L.islandSpan, { wSeg: 14, hSeg: 10, amp: 0.08, scaleX: 1.38, scaleY: 0.34, scaleZ: 1.24, seed: 23 }),
        matGrass
    ));
    capMain.position.set(0, L.islandRockH - 0.04 * S, 0);
    islandGroup.add(capMain);

    const capLobeGeo = makeSmoothBlob(0.42 * S * L.islandSpan, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.2, scaleY: 0.42, scaleZ: 1.1, seed: 31 });
    for (const [ci, cx, cz] of [[1, -0.52 * S * L.islandSpan, 0.24 * S], [2, 0.48 * S * L.islandSpan, -0.22 * S]]) {
        const lobe = makeMesh(`sky_island_turf_lobe_${ci}`, capLobeGeo, matGrass);
        lobe.position.set(cx, L.islandRockH - 0.02 * S, cz);
        islandGroup.add(lobe);
    }
    capLobeGeo.dispose();

    const trunkMesh = markNamedPart(makeMesh(
        'island_mini_tree_trunk',
        makeTaperedTube([
            [-0.42 * S * L.islandSpan, L.islandRockH - 0.02 * S, -0.18 * S],
            [-0.46 * S * L.islandSpan, L.islandRockH + 0.32 * S, -0.16 * S],
            [-0.50 * S * L.islandSpan, L.islandRockH + 0.64 * S, -0.12 * S]
        ], [0.14 * S, 0.095 * S, 0.068 * S], 10, 8),
        matWood
    ));
    islandGroup.add(trunkMesh);

    const puffGeo = makeSmoothBlob(0.32 * S, { wSeg: 12, hSeg: 9, amp: 0.11, scaleX: 1.15, scaleY: 0.88, scaleZ: 1.1, seed: 55 });
    for (const [pi, px, py, pz, sc] of [
        [1, -0.50 * S * L.islandSpan, L.islandRockH + 0.78 * S, -0.12 * S, 1.05],
        [2, -0.32 * S * L.islandSpan, L.islandRockH + 0.64 * S, -0.04 * S, 0.78],
        [3, -0.66 * S * L.islandSpan, L.islandRockH + 0.62 * S, -0.22 * S, 0.74]
    ]) {
        const puff = makeMesh(`island_tree_canopy_${pi}`, puffGeo, matCanopy);
        puff.position.set(px, py, pz);
        puff.scale.setScalar(sc);
        islandGroup.add(puff);
    }
    puffGeo.dispose();

    const spireGeo = makeFaceted(makeLatheProfile([
        [0, 0], [0.11 * S, 0.05 * S], [0.12 * S, 0.24 * S], [0, 0.48 * S]
    ], 6));
    for (const [si, sx, sy, sz, rx, rz, sc] of [
        [1, 0.56 * S * L.islandSpan, 0.42 * S, 0.34 * S, 0.35, -0.55, 0.92],
        [2, -0.58 * S * L.islandSpan, 0.38 * S, -0.28 * S, -0.30, 0.62, 0.82],
        [3, 0.22 * S * L.islandSpan, L.islandRockH + 0.04 * S, 0.38 * S * L.islandSpan, 0.16, -0.20, 0.76]
    ]) {
        const sp = makeMesh(`island_aether_crystal_${si}`, spireGeo, matCrystal);
        sp.position.set(sx, sy, sz);
        sp.rotation.set(rx, 0, rz);
        sp.scale.setScalar(sc);
        islandGroup.add(sp);
    }

    const poleX = 0.52 * S * L.islandSpan;
    const poleZ = 0.12 * S;
    const poleBaseY = L.islandRockH + 0.02 * S;
    const poleTopY = poleBaseY + 1.02 * S;
    makeStrutBetween('island_flag_pole', [poleX, poleBaseY, poleZ], [poleX, poleTopY, poleZ], [0.036 * S, 0.026 * S], matWood, { parent: islandGroup, embed: 0.06 * S });
    const finial = makeMesh('island_flag_finial', makeSmoothBlob(0.06 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBrass);
    finial.position.set(poleX, poleTopY + 0.04 * S, poleZ);
    islandGroup.add(finial);

    const flagPivot = mountPivotAtLocal('flag_pivot', islandGroup, [poleX + 0.02 * S, poleTopY - 0.18 * S, poleZ], {
        role: 'cloth_flag', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
    });
    const flagGeo = makeSubdividedSheet(0.62 * S, 0.28 * S, 0.016 * S, {
        segX: 8, segY: 3, topWidthRatio: 1.0, bottomWidthRatio: 0.86, curveZ: 0.05 * S, centered: false
    });
    flagGeo.translate(0.31 * S, 0, 0);
    const flagSkin = bindAutoSkinByAxis('island_sky_pennant', flagGeo, matCloth, {
        boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagPivot, shadow: true
    });
    flagSkin.mesh.receiveShadow = false;

    if (L.hasWinchAndCrystal) {
        const winchX = 1.06 * S;
        const winchY = L.plinthH;
        const winchZ = 0.14 * S;
        const winchBase = markNamedPart(makeMesh(
            'tether_winch_bed',
            bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.12 * S, 0.78 * S, 0.025 * S, 1, 2.4)),
            matIron
        ));
        winchBase.position.set(winchX, winchY + 0.05 * S, winchZ);
        baseGroup.add(winchBase);

        for (const dz of [-0.26 * S, 0.26 * S]) {
            makeStrutBetween(`winch_leg_f_${dz > 0 ? 'l' : 'r'}`, [winchX - 0.22 * S, winchY + 0.06 * S, winchZ + dz], [winchX, winchY + 0.56 * S, winchZ + dz], 0.034 * S, matIron, { parent: baseGroup, embed: 0.03 * S });
            makeStrutBetween(`winch_leg_b_${dz > 0 ? 'l' : 'r'}`, [winchX + 0.22 * S, winchY + 0.06 * S, winchZ + dz], [winchX, winchY + 0.56 * S, winchZ + dz], 0.034 * S, matIron, { parent: baseGroup, embed: 0.03 * S });
        }

        const drumGeo = makeLatheProfile([
            [0, -0.26 * S], [0.19 * S, -0.26 * S], [0.19 * S, -0.20 * S],
            [0.13 * S, -0.20 * S], [0.13 * S, 0.20 * S], [0.19 * S, 0.20 * S],
            [0.19 * S, 0.26 * S], [0, 0.26 * S]
        ], lodSeg(16, 10));
        const winchDrum = markNamedPart(makeMesh('tether_winch_drum', drumGeo, matIron));
        winchDrum.position.set(winchX, winchY + 0.52 * S, winchZ);
        winchDrum.rotation.x = Math.PI * 0.5;
        baseGroup.add(winchDrum);

        const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, 0.21 * S, 0.145 * S, 0.45), 0.06 * S, 0.012 * S, { axis: 'z' }));
        const ratchetCog = markNamedPart(makeMesh('tether_winch_cog', cogGeo, matBrass));
        ratchetCog.position.set(winchX, winchY + 0.52 * S, winchZ + 0.29 * S);
        baseGroup.add(ratchetCog);

        makeStrutBetween('winch_crank_arm', [winchX, winchY + 0.52 * S, winchZ + 0.34 * S], [winchX + 0.16 * S, winchY + 0.72 * S, winchZ + 0.34 * S], 0.028 * S, matBrass, { parent: baseGroup, embed: 0.02 * S });
        makeStrutBetween('winch_crank_handle', [winchX + 0.16 * S, winchY + 0.72 * S, winchZ + 0.34 * S], [winchX + 0.16 * S, winchY + 0.72 * S, winchZ + 0.54 * S], 0.036 * S, matWood, { parent: baseGroup, embed: 0.02 * S });
        makeStrutBetween('winch_tension_cable', [winchX - 0.10 * S, winchY + 0.56 * S, winchZ], [0.24 * S, L.anchorBaseY + 0.56 * S, winchZ * 0.5], 0.026 * S, matIron, { parent: baseGroup, embed: 0.04 * S });

        const cageX = -1.04 * S;
        const cageZ = 0.08 * S;
        const cageBaseY = L.plinthH;
        const cagePedestal = markNamedPart(makeMesh(
            'crystal_cage_pedestal',
            bakeConvexEdgeHighlight(makeLatheProfile([
                [0, 0], [0.34 * S, 0], [0.30 * S, 0.16 * S], [0.24 * S, 0.24 * S], [0, 0.24 * S]
            ], 8)),
            matRockDark
        ));
        cagePedestal.position.set(cageX, cageBaseY - 0.01 * S, cageZ);
        baseGroup.add(cagePedestal);

        for (let r = 0; r < 3; r++) {
            const ang = (r / 3) * Math.PI * 2 + 0.35;
            const ribPts = [
                [cageX + Math.cos(ang) * 0.20 * S, cageBaseY + 0.20 * S, cageZ + Math.sin(ang) * 0.20 * S],
                [cageX + Math.cos(ang) * 0.28 * S, cageBaseY + 0.54 * S, cageZ + Math.sin(ang) * 0.28 * S],
                [cageX + Math.cos(ang) * 0.16 * S, cageBaseY + 0.88 * S, cageZ + Math.sin(ang) * 0.16 * S]
            ];
            baseGroup.add(makeMesh(`crystal_cage_rib_${r + 1}`, makeTaperedTube(ribPts, [0.028 * S, 0.024 * S, 0.020 * S], 10, 6), matBrass));
        }

        const cageCrown = makeMesh(
            'crystal_cage_crown',
            makeTaperedTube(buildEyeLoopPoints(0.16 * S, 0, false), 0.024 * S, 14, 6, { closed: true }),
            matBrass
        );
        cageCrown.position.set(cageX, cageBaseY + 0.88 * S, cageZ);
        cageCrown.rotation.x = Math.PI * 0.5;
        baseGroup.add(cageCrown);

        const corePivot = mountPivotAtLocal('core_pivot', baseGroup, [cageX, cageBaseY + 0.55 * S, cageZ], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 0.8 }
        });
        const coreCrystalGeo = makeFaceted(makeLatheProfile([
            [0, -0.22 * S], [0.13 * S, -0.02 * S], [0.11 * S, 0.08 * S], [0, 0.24 * S]
        ], 6));
        const coreCrystal = markNamedPart(makeMesh('tether_aether_core_crystal', coreCrystalGeo, matCrystal));
        coreCrystal.userData.allowFloat = true;
        corePivot.add(coreCrystal);
        addSocket('vfx_emitter', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    }
    spireGeo.dispose();

    const backRockGeo = makeFaceted(makeSmoothBlob(0.24 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.0, seed: 88 }));
    for (const [bi, bx, bz] of [[1, -0.52 * S, -0.84 * S], [2, 0.58 * S, -0.82 * S]]) {
        const br = makeMesh(`base_back_boulder_${bi}`, backRockGeo, matRockDark);
        br.position.set(bx, L.plinthH + 0.12 * S, bz);
        br.rotation.y = (rand() - 0.5) * 1.4;
        baseGroup.add(br);
    }
    backRockGeo.dispose();

    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', islandGroup, [0, L.islandRockH + 0.16 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(baseGroup, { name: 'col_tether_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(chainGroup, { name: 'col_tether_chain', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(islandGroup, { name: 'col_tether_island', type: 'box', parentNode: islandGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}