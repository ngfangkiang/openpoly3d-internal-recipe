// Asset: petrified_wood_log | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (biome_rock_scatter) | Rig: static_diorama | Vinyl Chibi Diorama

export const meta = {
    id: 'petrified_wood_log',
    name: 'Petrified Wood Log',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_scatter', 'mineral_geology', 'equippable_sockets', 'night_glow'],
    sceneTags: ['petrified_wood', 'log', 'fossil', 'mineral', 'agate', 'crystal', 'desert', 'nature', 'rock', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rainbow_agate', options: ['rainbow_agate', 'jasper_crimson', 'obsidian_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        logLength: { type: 'number', group: 'proportion', default: 2.2, min: 1.6, max: 2.8, step: 0.15 },
        hasCrystalGeode: { type: 'boolean', group: 'structure', default: true },
        hasBrokenSegment: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Rainbow Agate Log',
            values: { colorway: 'rainbow_agate', accentColor: '', logLength: 2.2, hasCrystalGeode: true, hasBrokenSegment: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Fossil Stump',
            values: { colorway: 'jasper_crimson', accentColor: '', logLength: 1.6, hasCrystalGeode: false, hasBrokenSegment: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Geode Trunk',
            values: { colorway: 'rainbow_agate', accentColor: '', logLength: 2.8, hasCrystalGeode: true, hasBrokenSegment: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Fluorescent Obsidian Log',
            values: { colorway: 'obsidian_amber', accentColor: '#00E5FF', logLength: 2.35, hasCrystalGeode: true, hasBrokenSegment: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Split Jasper Timber',
            values: { colorway: 'jasper_crimson', accentColor: '#FF9E2C', logLength: 2.5, hasCrystalGeode: false, hasBrokenSegment: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['desert_sandstone_arch', 'quartz_geode_cluster', 'ancient_fossil_ribcage', 'red_rock_canyon_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeSmoothBlob, makeImplicitBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        makeFoliageAlphaTexture, makeGroundFoliageClump, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rainbow_agate', 'jasper_crimson', 'obsidian_amber'], 'rainbow_agate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const logLength = clamp(options.logLength, 1.6, 2.8, 2.2);
    const hasCrystalGeode = options.hasCrystalGeode !== undefined ? Boolean(options.hasCrystalGeode) : true;
    const hasBrokenSegment = options.hasBrokenSegment !== undefined ? Boolean(options.hasBrokenSegment) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, logLength, hasCrystalGeode, hasBrokenSegment, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rainbow_agate: {
            bark: '#6E645C', barkDark: '#4D4540', agate: '#B85D43', mineralBand: '#C99B5B',
            earth: '#C89263', rock: '#A86E4E', flora: '#5E8A4F',
            crystal: '#9B5DE5', glow: '#B87BFF',
            rings: ['#4A2520', '#C44536', '#E8A849', '#6B3FA0', '#EED8B4', '#8B3A3A']
        },
        jasper_crimson: {
            bark: '#695850', barkDark: '#473A35', agate: '#A83832', mineralBand: '#D48A4C',
            earth: '#C98A5B', rock: '#9E5C42', flora: '#6B8E4E',
            crystal: '#FF8A3D', glow: '#FF9E2C',
            rings: ['#3D1816', '#B32E28', '#E07A38', '#F2C57C', '#8C231E', '#D9A066']
        },
        obsidian_amber: {
            bark: '#3B3F47', barkDark: '#262930', agate: '#465266', mineralBand: '#7C8EA6',
            earth: '#8C7A6B', rock: '#5A585C', flora: '#4B7A62',
            crystal: '#00C8E0', glow: '#00E5FF',
            rings: ['#1B2028', '#3A4B63', '#00B8D4', '#E6A13E', '#2B3545', '#8FD3F4']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rainbow_agate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const lenM = logLength * S;
    const rLogVal = 0.34 * S;
    const plinthHVal = 0.14 * S;
    const L = strictLayout({
        S,
        logLen: lenM,
        halfL: lenM * 0.5,
        rLog: rLogVal,
        rRootEnd: rLogVal * 1.18,
        rTipEnd: rLogVal * 0.88,
        plinthW: lenM + 0.82 * S,
        plinthH: plinthHVal,
        plinthD: 1.78 * S,
        logCenterY: plinthHVal + rLogVal * 0.78,
        chunkLen: 0.62 * S,
        rChunk: rLogVal * 0.78,
        hasCrystalGeode,
        hasBrokenSegment
    });

    const matBark = makeMat('mat_petrified_bark', 'stone_mineral', {
        color: pal.bark, roughness: 0.88, metalness: 0.02,
        microKind: 'bark', weathering: roleProfile.weatheringPreset || 'subtle', aoBottom: 0.55
    });
    const matBarkDark = makeMat('mat_petrified_bark_dark', 'stone_mineral', {
        color: pal.barkDark, roughness: 0.86, metalness: 0.03,
        microKind: 'bark', aoBottom: 0.52
    });
    const matAgate = makeMat('mat_agate_core', 'primary_surface', {
        color: pal.agate, roughness: 0.14, metalness: 0.10,
        clearcoat: 0.55, clearcoatRoughness: 0.14, hdrClearcoat: 0.8
    });
    const matMineralBand = makeMat('mat_mineral_band', 'secondary_trim', {
        color: pal.mineralBand, roughness: 0.42, metalness: 0.08,
        microKind: 'stone'
    });
    const matEarth = makeMat('mat_sand_earth', 'stone_mineral', {
        color: pal.earth, roughness: 0.91, metalness: 0.01,
        microKind: 'stone', aoBottom: 0.58
    });
    const matRock = makeMat('mat_sandstone_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.87, metalness: 0.02,
        microKind: 'stone', aoBottom: 0.54
    });
    const matFlora = makeMat('mat_desert_flora', 'primary_surface', {
        color: pal.flora, roughness: 0.66, metalness: 0.02, aoBottom: 0.50
    });
    const matCrystal = makeMat('mat_crystal_core', 'emissive_core', {
        color: pal.crystal, roughness: 0.12, metalness: 0.16,
        clearcoat: 0.65, clearcoatRoughness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const ringDecalMat = makeCanvasDecal('mat_agate_rings_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, maxR = w * 0.48;
        ctx2d.clearRect(0, 0, w, h);
        const grad = ctx2d.createRadialGradient(cx, cy, maxR * 0.04, cx, cy, maxR);
        grad.addColorStop(0.0, pal.rings[3]);
        grad.addColorStop(0.22, pal.rings[2]);
        grad.addColorStop(0.46, pal.rings[1]);
        grad.addColorStop(0.70, pal.rings[4]);
        grad.addColorStop(0.86, pal.rings[5]);
        grad.addColorStop(1.0, pal.rings[0]);
        ctx2d.fillStyle = grad;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, maxR, 0, Math.PI * 2);
        ctx2d.fill();

        for (let i = 1; i <= 16; i++) {
            const frac = i / 17;
            ctx2d.strokeStyle = i % 3 === 0 ? pal.rings[0] : pal.rings[i % pal.rings.length];
            ctx2d.globalAlpha = i % 3 === 0 ? 0.55 : 0.36;
            ctx2d.lineWidth = i % 4 === 0 ? 5.5 : 2.6;
            ctx2d.beginPath();
            for (let a = 0; a <= 48; a++) {
                const ang = (a / 48) * Math.PI * 2;
                const wobble = 1 + 0.038 * Math.sin(ang * 5 + i * 1.3) + 0.022 * Math.cos(ang * 9 - i * 0.7);
                const rr = maxR * frac * wobble;
                const px = cx + Math.cos(ang) * rr;
                const py = cy + Math.sin(ang) * rr;
                if (a === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
            }
            ctx2d.closePath();
            ctx2d.stroke();
        }

        ctx2d.globalAlpha = 0.48;
        ctx2d.strokeStyle = pal.rings[4];
        ctx2d.lineWidth = 3.2;
        for (let c = 0; c < 7; c++) {
            const ang = (c / 7) * Math.PI * 2 + 0.35;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * maxR * 0.08, cy + Math.sin(ang) * maxR * 0.08);
            ctx2d.lineTo(cx + Math.cos(ang + 0.07) * maxR * 0.52, cy + Math.sin(ang + 0.07) * maxR * 0.52);
            ctx2d.lineTo(cx + Math.cos(ang - 0.04) * maxR * 0.90, cy + Math.sin(ang - 0.04) * maxR * 0.90);
            ctx2d.stroke();
        }
        ctx2d.globalAlpha = 1.0;
    }, { width: 512, height: 512, roughness: 0.16, metalness: 0.08, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rainbow_agate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_petrified_bark) matByName.mat_petrified_bark.color.set(p.bark);
        if (matByName.mat_petrified_bark_dark) matByName.mat_petrified_bark_dark.color.set(p.barkDark);
        if (matByName.mat_agate_core) matByName.mat_agate_core.color.set(p.agate);
        if (matByName.mat_mineral_band) matByName.mat_mineral_band.color.set(p.mineralBand);
        if (matByName.mat_sand_earth) matByName.mat_sand_earth.color.set(p.earth);
        if (matByName.mat_sandstone_rock) matByName.mat_sandstone_rock.color.set(p.rock);
        if (matByName.mat_desert_flora) matByName.mat_desert_flora.color.set(p.flora);
        if (matByName.mat_crystal_core) {
            matByName.mat_crystal_core.color.set(p.crystal);
            setDayEmissive(matByName.mat_crystal_core, g, 0.18);
            setNightEmissive(matByName.mat_crystal_core, g, 1.55);
        }
    });

    // 1. Grounded Miniature Desert Plinth & Earth Mound (y >= 0)
    const plinthBase = markNamedPart(makeMesh(
        'desert_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.4, 0.92),
        matEarth
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const earthMound = makeMesh(
        'desert_earth_mound',
        makeSmoothBlob(0.55 * S, {
            wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.2,
            scaleX: (L.plinthW * 0.44) / (0.55 * S),
            scaleY: (0.14 * S) / (0.55 * S),
            scaleZ: (L.plinthD * 0.40) / (0.55 * S),
            seed: 19
        }),
        matEarth
    );
    earthMound.position.set(0, L.plinthH + 0.01 * S, -0.02 * S);
    animGroup.add(earthMound);

    // 2. Primary Hero Mass: Fluted Petrified Wood Trunk along X
    const makeFlutedProfile = (radius, ridgeAmp, phase) => {
        const pts = [];
        const segs = 14;
        for (let i = 0; i < segs; i++) {
            const ang = (i / segs) * Math.PI * 2;
            const rMod = radius * (1 + ridgeAmp * Math.sin(ang * 5 + phase) + ridgeAmp * 0.45 * Math.cos(ang * 9 - phase));
            pts.push([Math.cos(ang) * rMod, Math.sin(ang) * rMod]);
        }
        return pts;
    };

    const trunkPath = [
        [-L.halfL, L.logCenterY + 0.02 * S, 0.0],
        [-L.halfL * 0.55, L.logCenterY + 0.035 * S, -0.04 * S],
        [0.0, L.logCenterY + 0.01 * S, -0.06 * S],
        [L.halfL * 0.52, L.logCenterY - 0.015 * S, -0.02 * S],
        [L.halfL, L.logCenterY - 0.02 * S, 0.0]
    ];
    const trunkStations = [
        { t: 0.0, profile: makeFlutedProfile(L.rRootEnd, 0.065, 0.2), scale: 1.0 },
        { t: 0.25, profile: makeFlutedProfile(L.rLog * 1.04, 0.055, 0.8), scale: 1.0 },
        { t: 0.55, profile: makeFlutedProfile(L.rLog * 0.98, 0.050, 1.4), scale: 1.0 },
        { t: 0.82, profile: makeFlutedProfile(L.rLog * 0.93, 0.055, 2.0), scale: 1.0 },
        { t: 1.0, profile: makeFlutedProfile(L.rTipEnd, 0.048, 2.5), scale: 1.0 }
    ];
    const trunkGeo = bakeConvexEdgeHighlight(makeLoftSurface(trunkPath, trunkStations, {
        tubularSeg: 18, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: false
    }));
    const trunkMesh = markNamedPart(makeMesh('petrified_log_trunk', trunkGeo, matBark));
    animGroup.add(trunkMesh);

    // 3. Glossy Polished Agate Cut-Face Caps (+X and -X) + 512px Tree-Ring Decals
    const capPosPts = makeFlutedProfile(L.rTipEnd * 0.90, 0.035, 2.5);
    const capPosGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(capPosPts, 0.055 * S, 0.014 * S, { axis: 'x', cornerRadius: 0.012 * S }));
    const capPosMesh = markNamedPart(makeMesh('agate_cut_cap_pos', capPosGeo, matAgate));
    capPosMesh.position.set(L.halfL - 0.01 * S, L.logCenterY - 0.02 * S, 0.0);
    animGroup.add(capPosMesh);

    const capNegPts = makeFlutedProfile(L.rRootEnd * 0.88, 0.04, 0.2);
    const capNegGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(capNegPts, 0.06 * S, 0.015 * S, { axis: 'x', cornerRadius: 0.012 * S }));
    const capNegMesh = markNamedPart(makeMesh('agate_cut_cap_neg', capNegGeo, matAgate));
    capNegMesh.position.set(-L.halfL + 0.01 * S, L.logCenterY + 0.02 * S, 0.0);
    animGroup.add(capNegMesh);

    mountSurfaceDecal('agate_rings_pos', capPosMesh, ringDecalMat, [L.rTipEnd * 1.48, L.rTipEnd * 1.48], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
    });
    mountSurfaceDecal('agate_rings_neg', capNegMesh, ringDecalMat, [L.rRootEnd * 1.46, L.rRootEnd * 1.46], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
    });

    // 4. Flared Fossilized Root Buttresses at -X End (3 asymmetric spurs grounded into plinth)
    const rootSpecs = [
        { name: 'fossil_root_front', pts: [[-L.halfL * 0.76, L.logCenterY - 0.04 * S, 0.14 * S], [-L.halfL * 0.96, L.plinthH + 0.16 * S, 0.36 * S], [-L.halfL * 1.06, L.plinthH + 0.01 * S, 0.50 * S]], r: [0.13 * S, 0.095 * S, 0.055 * S] },
        { name: 'fossil_root_back', pts: [[-L.halfL * 0.72, L.logCenterY - 0.02 * S, -0.15 * S], [-L.halfL * 0.94, L.plinthH + 0.18 * S, -0.38 * S], [-L.halfL * 1.08, L.plinthH + 0.01 * S, -0.48 * S]], r: [0.14 * S, 0.10 * S, 0.06 * S] },
        { name: 'fossil_root_upper', pts: [[-L.halfL * 0.74, L.logCenterY + 0.12 * S, 0.04 * S], [-L.halfL * 0.98, L.logCenterY + 0.24 * S, 0.10 * S], [-L.halfL * 1.10, L.logCenterY + 0.28 * S, 0.12 * S]], r: [0.105 * S, 0.078 * S, 0.048 * S] }
    ];
    for (const rs of rootSpecs) {
        const rootMesh = markNamedPart(makeMesh(rs.name, bakeConvexEdgeHighlight(makeTaperedTube(rs.pts, rs.r, 10, 8)), matBarkDark));
        animGroup.add(rootMesh);
    }

    // 5. Asymmetric Broken Branch Knot Stubs (Back-3/4 & Top-Down Silhouette)
    const stubBackPts = [
        [-L.halfL * 0.18, L.logCenterY + L.rLog * 0.56, -0.14 * S],
        [-L.halfL * 0.26, L.logCenterY + L.rLog * 1.08, -0.32 * S],
        [-L.halfL * 0.30, L.logCenterY + L.rLog * 1.32, -0.40 * S]
    ];
    const stubBack = markNamedPart(makeMesh('branch_stub_back', bakeConvexEdgeHighlight(makeTaperedTube(stubBackPts, [0.135 * S, 0.105 * S, 0.085 * S], 8, 9)), matBark));
    animGroup.add(stubBack);

    const stubBackCap = makeMesh('branch_stub_back_cap', makeSmoothBlob(0.075 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.0, seed: 31 }), matAgate);
    stubBackCap.position.set(-L.halfL * 0.30, L.logCenterY + L.rLog * 1.32, -0.40 * S);
    stubBackCap.rotation.set(-0.55, 0.2, 0.3);
    animGroup.add(stubBackCap);

    const stubFrontPts = [
        [L.halfL * 0.36, L.logCenterY + L.rLog * 0.32, 0.16 * S],
        [L.halfL * 0.44, L.logCenterY + L.rLog * 0.62, 0.34 * S]
    ];
    const stubFront = markNamedPart(makeMesh('branch_stub_front', bakeConvexEdgeHighlight(makeTaperedTube(stubFrontPts, [0.11 * S, 0.078 * S], 6, 8)), matBarkDark));
    animGroup.add(stubFront);

    const stubFrontCap = makeMesh('branch_stub_front_cap', makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.0, seed: 37 }), matAgate);
    stubFrontCap.position.set(L.halfL * 0.44, L.logCenterY + L.rLog * 0.62, 0.34 * S);
    stubFrontCap.rotation.set(0.65, -0.25, -0.2);
    animGroup.add(stubFrontCap);

    // 6. Spalled Bark Plates & Exposed Chalcedony Mineral Vein
    const barkPlateSpecs = [
        { name: 'bark_spall_front_l', pos: [-L.halfL * 0.32, L.logCenterY + 0.06 * S, L.rLog * 0.90], size: [0.46 * S, 0.14 * S, 0.065 * S], rot: [-0.24, 0.05, 0.08] },
        { name: 'bark_spall_front_r', pos: [L.halfL * 0.22, L.logCenterY - 0.02 * S, L.rLog * 0.88], size: [0.42 * S, 0.13 * S, 0.06 * S], rot: [0.18, -0.06, -0.05] },
        { name: 'bark_spall_back', pos: [L.halfL * 0.14, L.logCenterY + 0.08 * S, -L.rLog * 0.94], size: [0.54 * S, 0.16 * S, 0.065 * S], rot: [0.22, 0.04, 0.06] },
        { name: 'bark_spall_top', pos: [-L.halfL * 0.52, L.logCenterY + L.rLog * 0.96, 0.03 * S], size: [0.38 * S, 0.06 * S, 0.18 * S], rot: [0.06, 0.08, -0.09] }
    ];
    for (const bp of barkPlateSpecs) {
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(bp.size[0], bp.size[1], bp.size[2], 0.018 * S, 2, 2.3));
        const plate = makeMesh(bp.name, plateGeo, matBarkDark);
        plate.position.set(bp.pos[0], bp.pos[1], bp.pos[2]);
        plate.rotation.set(bp.rot[0], bp.rot[1], bp.rot[2]);
        animGroup.add(plate);
    }

    const veinPts = [
        [-L.halfL * 0.58, L.logCenterY + L.rLog * 0.72, 0.14 * S],
        [-L.halfL * 0.22, L.logCenterY + L.rLog * 0.86, 0.11 * S],
        [L.halfL * 0.16, L.logCenterY + L.rLog * 0.80, 0.15 * S],
        [L.halfL * 0.58, L.logCenterY + L.rLog * 0.64, 0.17 * S]
    ];
    const mineralVein = markNamedPart(makeMesh(
        'chalcedony_mineral_vein',
        makeTaperedTube(veinPts, [0.032 * S, 0.048 * S, 0.042 * S, 0.026 * S], 12, 7, { profile: 'd_trim', normalHint: [0, 1, 0] }),
        matMineralBand
    ));
    animGroup.add(mineralVein);

    // 7. Structure Knob 1: Quartz / Amethyst Crystal Geode Cluster (Hero Asymmetry)
    if (hasCrystalGeode) {
        const geodeX = L.halfL * 0.12;
        const geodeY = L.logCenterY + L.rLog * 0.84;
        const geodeZ = -0.04 * S;

        const geodeRim = markNamedPart(makeMesh(
            'crystal_geode_rim',
            makeFaceted(makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.45, scaleY: 0.62, scaleZ: 1.15, seed: 53 })),
            matMineralBand
        ));
        geodeRim.position.set(geodeX, geodeY - 0.02 * S, geodeZ);
        animGroup.add(geodeRim);

        const makeCrystalGeo = (rCrystal, hCrystal) => {
            const pts = [
                [0, 0],
                [rCrystal * 0.92, 0.01 * hCrystal],
                [rCrystal, hCrystal * 0.68],
                [rCrystal * 0.52, hCrystal * 0.88],
                [0, hCrystal]
            ];
            return bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(pts, 6)));
        };

        const crystalSpecs = [
            { name: 'geode_crystal_hero', r: 0.072 * S, h: 0.36 * S, off: [0.0, -0.03 * S, 0.0], rot: [-0.10, 0.25, -0.14] },
            { name: 'geode_crystal_tall_l', r: 0.058 * S, h: 0.29 * S, off: [-0.08 * S, -0.03 * S, 0.04 * S], rot: [0.22, -0.4, 0.36] },
            { name: 'geode_crystal_tall_r', r: 0.054 * S, h: 0.26 * S, off: [0.09 * S, -0.04 * S, -0.03 * S], rot: [-0.26, 0.6, -0.42] },
            { name: 'geode_crystal_front', r: 0.046 * S, h: 0.21 * S, off: [0.02 * S, -0.04 * S, 0.08 * S], rot: [0.46, 0.15, -0.12] },
            { name: 'geode_crystal_back', r: 0.048 * S, h: 0.22 * S, off: [-0.04 * S, -0.04 * S, -0.08 * S], rot: [-0.44, -0.3, 0.18] },
            { name: 'geode_crystal_side_l', r: 0.038 * S, h: 0.17 * S, off: [-0.14 * S, -0.05 * S, -0.02 * S], rot: [-0.12, 0.5, 0.58] },
            { name: 'geode_crystal_side_r', r: 0.040 * S, h: 0.18 * S, off: [0.14 * S, -0.05 * S, 0.05 * S], rot: [0.28, -0.2, -0.55] }
        ];
        for (const cs of crystalSpecs) {
            const cGeo = makeCrystalGeo(cs.r, cs.h);
            const cMesh = markNamedPart(makeMesh(cs.name, cGeo, matCrystal));
            cMesh.position.set(geodeX + cs.off[0], geodeY + cs.off[1], geodeZ + cs.off[2]);
            cMesh.rotation.set(cs.rot[0], cs.rot[1], cs.rot[2]);
            animGroup.add(cMesh);
        }

        // Secondary mineral crystal bud near -X root notch
        const budA = makeMesh('root_crystal_bud_a', makeCrystalGeo(0.042 * S, 0.17 * S), matCrystal);
        budA.position.set(-L.halfL * 0.72, L.logCenterY + L.rLog * 0.42, 0.24 * S);
        budA.rotation.set(0.55, 0.2, 0.45);
        const budB = makeMesh('root_crystal_bud_b', makeCrystalGeo(0.032 * S, 0.13 * S), matCrystal);
        budB.position.set(-L.halfL * 0.66, L.logCenterY + L.rLog * 0.36, 0.28 * S);
        budB.rotation.set(0.72, -0.3, 0.20);
        animGroup.add(budA, budB);
    }

    // 8. Structure Knob 2: Sheared-Off Broken Log Segment + Splinters & Desert Flora
    let chunkMeshRef = null;
    if (hasBrokenSegment) {
        const chunkX = Math.min(L.plinthW * 0.5 - 0.42 * S, L.halfL * 0.58);
        const chunkZ = Math.min(L.plinthD * 0.5 - 0.34 * S, 0.50 * S);
        const chunkY = L.plinthH + L.rChunk * 0.72;

        const chunkPath = [
            [0, 0, -L.chunkLen * 0.5],
            [0.015 * S, 0.01 * S, 0],
            [0, -0.01 * S, L.chunkLen * 0.5]
        ];
        const chunkStations = [
            { t: 0.0, profile: makeFlutedProfile(L.rChunk * 1.04, 0.055, 1.1), scale: 1.0 },
            { t: 0.5, profile: makeFlutedProfile(L.rChunk, 0.050, 1.7), scale: 1.0 },
            { t: 1.0, profile: makeFlutedProfile(L.rChunk * 0.94, 0.048, 2.3), scale: 1.0 }
        ];
        const chunkGeo = bakeConvexEdgeHighlight(makeLoftSurface(chunkPath, chunkStations, {
            tubularSeg: 10, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: false
        }));
        chunkMeshRef = markNamedPart(makeMesh('sheared_log_chunk', chunkGeo, matBark));
        chunkMeshRef.position.set(chunkX, chunkY, chunkZ);
        animGroup.add(chunkMeshRef);

        const chunkCapPts = makeFlutedProfile(L.rChunk * 0.86, 0.032, 2.3);
        const chunkCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chunkCapPts, 0.048 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.01 * S }));
        const chunkCap = markNamedPart(makeMesh('sheared_chunk_agate_cap', chunkCapGeo, matAgate));
        chunkCap.position.set(chunkX, chunkY - 0.01 * S, chunkZ + L.chunkLen * 0.5 - 0.01 * S);
        animGroup.add(chunkCap);

        mountSurfaceDecal('sheared_chunk_rings', chunkCap, ringDecalMat, [L.rChunk * 1.44, L.rChunk * 1.44], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
        });

        // Petrified wood splinters resting on the mound
        const splinterSpecs = [
            { name: 'petrified_splinter_1', pos: [-0.22 * S, L.plinthH + 0.045 * S, 0.54 * S], size: [0.30 * S, 0.065 * S, 0.11 * S], rot: [0.06, 0.34, -0.05] },
            { name: 'petrified_splinter_2', pos: [0.18 * S, L.plinthH + 0.04 * S, 0.62 * S], size: [0.24 * S, 0.055 * S, 0.09 * S], rot: [-0.04, -0.48, 0.06] },
            { name: 'petrified_splinter_3', pos: [L.halfL * 0.82, L.plinthH + 0.045 * S, -0.34 * S], size: [0.26 * S, 0.06 * S, 0.10 * S], rot: [0.05, 0.62, 0.04] }
        ];
        for (const sp of splinterSpecs) {
            const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(sp.size[0], sp.size[1], sp.size[2], 0.015 * S, 1, 2.2)));
            const sMesh = makeMesh(sp.name, sGeo, matMineralBand);
            sMesh.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
            sMesh.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
            animGroup.add(sMesh);
        }

        // Desert succulent rosette & grounded dry grass clump nestled by rear-left root
        const grassTex = makeFoliageAlphaTexture('grass_tuft', { baseColor: '#7C6A3E', tipColor: '#C9B26B', seed: 71 });
        const matDryGrass = makeMat('mat_desert_grass', 'primary_surface', {
            color: '#FFFFFF', map: grassTex, alphaTest: 0.35, roughness: 0.82, metalness: 0.0,
            side: THREE.DoubleSide, aoBottom: 0.48
        });
        const grassClump = markNamedPart(makeGroundFoliageClump('desert_grass_clump', matDryGrass, {
            blades: 7, width: 0.24 * S, height: 0.34 * S, tiltDeg: 28
        }));
        grassClump.position.set(-L.halfL * 0.62, L.plinthH + 0.02 * S, -0.52 * S);
        animGroup.add(grassClump);

        const sucX = -L.halfL * 0.46, sucZ = 0.52 * S;
        for (let k = 0; k < 5; k++) {
            const ang = (k / 5) * Math.PI * 2 + 0.2;
            const leaf = makeMesh(
                `desert_succulent_leaf_${k + 1}`,
                makeSmoothBlob(0.08 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.62, scaleY: 0.38, scaleZ: 1.55, seed: 80 + k }),
                matFlora
            );
            leaf.position.set(sucX + Math.cos(ang) * 0.08 * S, L.plinthH + 0.07 * S, sucZ + Math.sin(ang) * 0.08 * S);
            leaf.rotation.set(0.35 * Math.sin(ang), -ang + Math.PI * 0.5, -0.25 * Math.cos(ang));
            animGroup.add(leaf);
        }
    }

    // 9. Chiseled Desert Sandstone Boulders (makeImplicitBlob + makeFaceted) & Pebbles
    const boulderSpecs = [
        {
            name: 'sandstone_boulder_rear',
            pos: [L.halfL * 0.48, L.plinthH + 0.10 * S, -0.52 * S],
            prims: [
                { op: 'add', pos: [0, 0, 0], r: 0.22 * S },
                { op: 'add', pos: [0.14 * S, -0.03 * S, 0.05 * S], r: 0.16 * S },
                { op: 'sub', pos: [-0.08 * S, 0.15 * S, 0.08 * S], r: 0.10 * S }
            ],
            seed: 101
        },
        {
            name: 'sandstone_boulder_front_l',
            pos: [-L.halfL * 0.78, L.plinthH + 0.08 * S, 0.42 * S],
            prims: [
                { op: 'add', pos: [0, 0, 0], r: 0.18 * S },
                { op: 'add', pos: [-0.11 * S, -0.02 * S, -0.04 * S], r: 0.13 * S }
            ],
            seed: 107
        },
        {
            name: 'sandstone_boulder_mid_back',
            pos: [-L.halfL * 0.05, L.plinthH + 0.09 * S, -0.56 * S],
            prims: [
                { op: 'add', pos: [0, 0, 0], r: 0.19 * S },
                { op: 'add', pos: [0.12 * S, -0.02 * S, -0.03 * S], r: 0.14 * S }
            ],
            seed: 113
        }
    ];
    for (const bs of boulderSpecs) {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob(bs.prims, {
            resolution: 14, blend: 0.08 * S, noiseAmp: 0.025 * S, noiseFreq: 3.5, seed: bs.seed
        })));
        const bMesh = markNamedPart(makeMesh(bs.name, bGeo, matRock));
        bMesh.position.set(bs.pos[0], bs.pos[1], bs.pos[2]);
        bMesh.rotation.y = (rand() - 0.5) * 0.6;
        animGroup.add(bMesh);
    }

    const pebbleSpecs = [
        { name: 'desert_pebble_1', pos: [-0.52 * S, L.plinthH + 0.035 * S, 0.34 * S], r: 0.075 * S, seed: 121 },
        { name: 'desert_pebble_2', pos: [0.46 * S, L.plinthH + 0.032 * S, 0.26 * S], r: 0.065 * S, seed: 127 },
        { name: 'desert_pebble_3', pos: [-0.34 * S, L.plinthH + 0.038 * S, -0.42 * S], r: 0.08 * S, seed: 131 }
    ];
    for (const pb of pebbleSpecs) {
        const pMesh = makeMesh(
            pb.name,
            makeSmoothBlob(pb.r, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.35, scaleY: 0.62, scaleZ: 1.05, seed: pb.seed }),
            matRock
        );
        pMesh.position.set(pb.pos[0], pb.pos[1], pb.pos[2]);
        animGroup.add(pMesh);
    }

    // 10. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.44], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [-L.halfL * 0.25, L.logCenterY + L.rLog * 0.96, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

    addAutoCollider(plinthBase, { name: 'col_petrified_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(trunkMesh, { name: 'col_petrified_trunk', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (chunkMeshRef) {
        addAutoCollider(chunkMeshRef, { name: 'col_petrified_chunk', type: 'box', parentNode: animGroup, layer: 'terrain' });
    }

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