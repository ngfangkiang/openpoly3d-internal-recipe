// Asset: sunken_ship_ribs | Pack: underwater | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi sunken shipwreck ribcage with tilted keel, snapped ribs, hull strakes, porous reef coral & embedded anchor.
// Zero-dependency modular recipe targeting static_diorama rigClass (bottom-center, front +Z).

export const meta = {
    id: 'sunken_ship_ribs',
    name: 'Sunken Ship Ribs',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['underwater_ruin', 'reef_cover', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['underwater', 'shipwreck', 'ribs', 'ruin', 'coral', 'reef', 'ocean', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'deep_reef', options: ['deep_reef', 'abyssal_teal', 'sunlit_shoal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ribCount: { type: 'number', group: 'structure', default: 5, min: 4, max: 7, step: 1 },
        hullLength: { type: 'number', group: 'proportion', default: 4.4, min: 3.6, max: 5.2, step: 0.4 },
        hasCoralAndAnchor: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Deep Reef Wreck', values: { colorway: 'deep_reef', accentColor: '', ribCount: 5, hullLength: 4.4, hasCoralAndAnchor: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Shoal Bare Skeleton', values: { colorway: 'sunlit_shoal', accentColor: '', ribCount: 4, hullLength: 3.6, hasCoralAndAnchor: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Galleon Reef Ruin', values: { colorway: 'deep_reef', accentColor: '', ribCount: 7, hullLength: 5.2, hasCoralAndAnchor: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Abyssal Bioluminescent', values: { colorway: 'abyssal_teal', accentColor: '#00E5FF', ribCount: 6, hullLength: 4.4, hasCoralAndAnchor: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunlit Long Hull', values: { colorway: 'sunlit_shoal', accentColor: '#FF9E2C', ribCount: 5, hullLength: 4.8, hasCoralAndAnchor: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['abyssal_coral_arch', 'sunken_anchor_monument', 'bioluminescent_kelp_cluster', 'barnacle_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeTaperedTube, makeSmoothBlob, makeImplicitBlob,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['deep_reef', 'abyssal_teal', 'sunlit_shoal'], 'deep_reef');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ribCount = clampInt(options.ribCount, 4, 7, 5);
    const hullLength = clamp(options.hullLength, 3.6, 5.2, 4.4);
    const hasCoralAndAnchor = options.hasCoralAndAnchor !== undefined ? Boolean(options.hasCoralAndAnchor) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, ribCount, hullLength, hasCoralAndAnchor, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        deep_reef: {
            sand: '#D4BE92', rock: '#63707A', timber: '#6B4A32', plank: '#846044',
            iron: '#39464A', brass: '#C79B4B', coralA: '#E86A58', coralB: '#9E5CC4',
            kelp: '#2E7D5B', glow: '#00E5FF'
        },
        abyssal_teal: {
            sand: '#8FA3A6', rock: '#485963', timber: '#4C433B', plank: '#61564C',
            iron: '#303C44', brass: '#B08F4F', coralA: '#D95B8A', coralB: '#48B5A3',
            kelp: '#246B62', glow: '#00E5FF'
        },
        sunlit_shoal: {
            sand: '#E4CCA0', rock: '#7A838A', timber: '#855A38', plank: '#9F734C',
            iron: '#454C52', brass: '#D4A24C', coralA: '#F27D52', coralB: '#F0B64D',
            kelp: '#449454', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.deep_reef;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hullLenScaled = hullLength * S;
    const plinthH = 0.28 * S;
    const keelY = plinthH + 0.08 * S;
    const hullHalfW = 1.28 * S;
    const ribMaxH = 1.88 * S;
    const mastZ = 0.42 * S;
    const mastH = 1.56 * S;

    const L = strictLayout({
        S,
        ribCount,
        hasCoralAndAnchor,
        plinthW: 3.75 * S,
        plinthH,
        plinthD: hullLenScaled + 1.15 * S,
        hullL: hullLenScaled,
        hullHalfL: hullLenScaled * 0.5,
        hullHalfW,
        keelW: 0.34 * S,
        keelH: 0.30 * S,
        keelY,
        keelTopY: keelY + 0.22 * S,
        ribMaxH,
        listRollRad: 0.11,
        mastZ,
        mastH,
        mastTopY: keelY + 0.18 * S + mastH
    });

    const weatherOpt = roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset;
    const matSand = makeMat('mat_wreck_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.0, microKind: 'stone', weathering: weatherOpt
    });
    const matRock = makeMat('mat_wreck_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: weatherOpt
    });
    const matTimber = makeMat('mat_wreck_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: weatherOpt
    });
    const matPlank = makeMat('mat_wreck_plank', 'wood_natural', {
        color: pal.plank, roughness: 0.72, metalness: 0.02, microKind: 'wood', weathering: weatherOpt
    });
    const matIron = makeMat('mat_wreck_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86, microKind: 'metal', weathering: weatherOpt
    });
    const matBrass = makeMat('mat_wreck_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matCoralA = makeMat('mat_wreck_coral_a', 'organic_skin', {
        color: pal.coralA, roughness: 0.48, metalness: 0.02, microKind: 'scales'
    });
    const matCoralB = makeMat('mat_wreck_coral_b', 'cloth_accent', {
        color: pal.coralB, roughness: 0.52, metalness: 0.02
    });
    const matKelp = makeMat('mat_wreck_kelp', 'cloth_accent', {
        color: pal.kelp, roughness: 0.56, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_wreck_biolum', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.55, pulseAmpRange: [0.78, 1.22] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.deep_reef;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wreck_sand) matByName.mat_wreck_sand.color.set(p.sand);
        if (matByName.mat_wreck_rock) matByName.mat_wreck_rock.color.set(p.rock);
        if (matByName.mat_wreck_timber) matByName.mat_wreck_timber.color.set(p.timber);
        if (matByName.mat_wreck_plank) matByName.mat_wreck_plank.color.set(p.plank);
        if (matByName.mat_wreck_iron) matByName.mat_wreck_iron.color.set(p.iron);
        if (matByName.mat_wreck_brass) matByName.mat_wreck_brass.color.set(p.brass);
        if (matByName.mat_wreck_coral_a) matByName.mat_wreck_coral_a.color.set(p.coralA);
        if (matByName.mat_wreck_coral_b) matByName.mat_wreck_coral_b.color.set(p.coralB);
        if (matByName.mat_wreck_kelp) matByName.mat_wreck_kelp.color.set(p.kelp);
        if (matByName.mat_wreck_biolum) {
            matByName.mat_wreck_biolum.color.set(g);
            setDayEmissive(matByName.mat_wreck_biolum, g, 0.20);
            setNightEmissive(matByName.mat_wreck_biolum, g, 1.55);
        }
    });

    // ---- 1. Seabed Sandbank Plinth & Sculpted Boulders ----
    const seabedGroup = makeGroup('seabed_base_group');
    animGroup.add(seabedGroup);

    const plinthMesh = markNamedPart(makeMesh(
        'seabed_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, 2.35, 0.93),
        matSand
    ));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    seabedGroup.add(plinthMesh);

    const driftDefs = [
        { name: 'sand_drift_bow', x: 0.45 * S, z: L.hullHalfL * 0.58, r: 0.68 * S, sx: 1.55, sy: 0.34, sz: 1.35 },
        { name: 'sand_drift_stern', x: -0.52 * S, z: -L.hullHalfL * 0.54, r: 0.72 * S, sx: 1.48, sy: 0.36, sz: 1.42 },
        { name: 'sand_drift_port', x: 0.92 * S, z: -0.18 * S, r: 0.62 * S, sx: 1.22, sy: 0.32, sz: 1.65 }
    ];
    for (const d of driftDefs) {
        const driftGeo = makeSmoothBlob(d.r, { wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.08, scaleX: d.sx, scaleY: d.sy, scaleZ: d.sz, seed: Math.floor(rand() * 999) });
        const drift = makeMesh(d.name, driftGeo, matSand);
        drift.position.set(d.x, L.plinthH - 0.04 * S, d.z);
        seabedGroup.add(drift);
    }

    const boulderDefs = [
        { name: 'seabed_boulder_1', x: -1.18 * S, z: L.hullHalfL * 0.36, r: 0.34 * S, sx: 1.28, sy: 0.78, sz: 1.12 },
        { name: 'seabed_boulder_2', x: 1.16 * S, z: -L.hullHalfL * 0.44, r: 0.38 * S, sx: 1.15, sy: 0.84, sz: 1.30 },
        { name: 'seabed_boulder_3', x: -0.96 * S, z: -L.hullHalfL * 0.72, r: 0.28 * S, sx: 1.32, sy: 0.72, sz: 1.05 }
    ];
    for (const b of boulderDefs) {
        const rockGeo = makeSmoothBlob(b.r, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.14, freq: 2.2, scaleX: b.sx, scaleY: b.sy, scaleZ: b.sz, seed: Math.floor(rand() * 999) });
        const rock = makeMesh(b.name, rockGeo, matRock);
        rock.position.set(b.x, L.plinthH + b.r * b.sy * 0.46, b.z);
        rock.rotation.set((rand() - 0.5) * 0.15, rand() * Math.PI * 2, (rand() - 0.5) * 0.15);
        seabedGroup.add(rock);
    }

    // ---- 2. Tilted Ship Hull Frame Group (Keel, Stempost, Sternpost, Ribs, Planks) ----
    const hullGroup = makeGroup('shipwreck_hull_group');
    hullGroup.position.set(0, L.keelY, 0);
    hullGroup.rotation.z = L.listRollRad;
    animGroup.add(hullGroup);

    const keelMesh = markNamedPart(makeMesh(
        'ship_keel_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(L.keelW, L.keelH, L.hullL * 0.94, 0.045 * S, 2, 2.45)),
        matTimber
    ));
    keelMesh.position.set(0, 0.04 * S, 0);
    hullGroup.add(keelMesh);

    const keelsonMesh = makeMesh(
        'ship_keelson_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.keelW * 0.68, 0.16 * S, L.hullL * 0.82, 0.03 * S, 2, 2.5)),
        matPlank
    );
    keelsonMesh.position.set(0, 0.22 * S, -0.04 * S);
    hullGroup.add(keelsonMesh);

    // Sweeping front stempost (+Z prow)
    const stemPts = [
        [0, 0.02 * S, L.hullHalfL * 0.78],
        [0, 0.22 * S, L.hullHalfL * 0.96],
        [0, 0.76 * S, L.hullHalfL * 1.08],
        [0, 1.48 * S, L.hullHalfL * 1.14],
        [0, 2.02 * S, L.hullHalfL * 1.18]
    ];
    const stemRadii = [0.16 * S, 0.15 * S, 0.135 * S, 0.115 * S, 0.085 * S];
    const stemGeo = makeTaperedTube(stemPts, stemRadii, lodSeg(12, 8), lodSeg(8, 6), {
        profile: 'rect', squareness: 0.72, aspect: 1.25, normalHint: [0, 0, 1]
    });
    const stemPost = markNamedPart(makeMesh('ship_stempost_bow', stemGeo, matTimber));
    hullGroup.add(stemPost);

    // Bow apron knee & maritime compass crest plaque
    const bowKnee = makeMesh(
        'ship_bow_plaque_knee',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.46 * S, 0.14 * S, 0.035 * S, 2, 2.5)),
        matPlank
    );
    bowKnee.position.set(0, 0.88 * S, L.hullHalfL * 1.07);
    bowKnee.rotation.x = -0.18;
    hullGroup.add(bowKnee);

    const crestMat = makeCanvasDecal('mat_ship_bow_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: pal.timber, primaryColor: pal.brass, accentColor: pal.sand
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22, clipCircle: true });
    mountSurfaceDecal('ship_bow_compass_crest', bowKnee, crestMat, [0.34 * S, 0.34 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: hullGroup
    });

    // Iron bow reinforcement straps
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.08 * S, 0.30 * S, 0.015 * S, 1, 2.6));
    for (const [si, sy, sz] of [[1, 0.44 * S, L.hullHalfL * 1.02], [2, 1.32 * S, L.hullHalfL * 1.12]]) {
        const strap = makeMesh(`bow_iron_band_${si}`, strapGeo, matIron);
        strap.position.set(0, sy, sz);
        strap.rotation.x = -0.12;
        hullGroup.add(strap);
    }
    strapGeo.dispose();

    // Rear broken sternpost & transom knee (-Z back_34 detail)
    const sternPts = [
        [0, 0.02 * S, -L.hullHalfL * 0.78],
        [0, 0.36 * S, -L.hullHalfL * 0.94],
        [0, 0.94 * S, -L.hullHalfL * 1.02],
        [0, 1.28 * S, -L.hullHalfL * 1.05]
    ];
    const sternPost = markNamedPart(makeMesh(
        'ship_sternpost_ruin',
        makeTaperedTube(sternPts, [0.16 * S, 0.145 * S, 0.125 * S, 0.09 * S], lodSeg(10, 6), lodSeg(8, 6), {
            profile: 'rect', squareness: 0.74, aspect: 1.2, normalHint: [0, 0, -1]
        }),
        matTimber
    ));
    hullGroup.add(sternPost);

    const transomBeam = makeMesh(
        'ship_stern_transom',
        bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.20 * S, 0.18 * S, 0.03 * S, 2, 2.5)),
        matPlank
    );
    transomBeam.position.set(0, 0.68 * S, -L.hullHalfL * 0.96);
    transomBeam.rotation.z = -0.06;
    hullGroup.add(transomBeam);

    const pintleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.07 * S, 0.24 * S, 0.015 * S, 1, 2.6));
    for (const [pi, py] of [[1, 0.46 * S], [2, 0.88 * S]]) {
        const pintle = makeMesh(`stern_rudder_pintle_${pi}`, pintleGeo, matIron);
        pintle.position.set(0, py, -L.hullHalfL * 1.02);
        hullGroup.add(pintle);
    }
    pintleGeo.dispose();

    // ---- 3. Sculpted Ship Ribs (Staggered Intact & Broken Arcs) ----
    const ribSpanZ = L.hullL * 0.72;
    const ribZStart = -ribSpanZ * 0.5;
    const ribStepZ = ribCount > 1 ? ribSpanZ / (ribCount - 1) : 0;

    // Track rib profiles for plank strake attachment
    const ribData = [];
    const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.13 * S, 0.18 * S, 0.025 * S, 1, 2.5));
    const boltBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.09 * S, 0.12 * S, 0.015 * S, 1, 2.6));

    // Deterministic hero broken-height pattern so both sides form an iconic shipwreck silhouette
    const leftFracs = [0.76, 1.0, 0.64, 0.96, 0.84, 0.70, 0.92];
    const rightFracs = [0.92, 0.68, 1.0, 0.78, 0.62, 0.94, 0.74];

    for (let i = 0; i < ribCount; i++) {
        const t = ribCount > 1 ? i / (ribCount - 1) : 0.5;
        const z = ribZStart + i * ribStepZ;
        // Hull beam tapers toward bow and stern
        const beamProfile = 0.64 + 0.36 * Math.sin(t * Math.PI);
        const halfW = L.hullHalfW * beamProfile;
        const maxH = L.ribMaxH * (0.82 + 0.18 * Math.sin(t * Math.PI));

        const floorKnee = makeMesh(`rib_floor_knee_${i + 1}`, kneeGeo, matTimber);
        floorKnee.position.set(0, 0.14 * S, z);
        hullGroup.add(floorKnee);

        const ironClamp = makeMesh(`rib_keel_clamp_${i + 1}`, boltBandGeo, matIron);
        ironClamp.position.set(0, 0.25 * S, z);
        hullGroup.add(ironClamp);

        const pairInfo = { z, halfW, maxH, fracL: leftFracs[i % leftFracs.length], fracR: rightFracs[i % rightFracs.length] };
        ribData.push(pairInfo);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const heightFrac = side === 'l' ? pairInfo.fracL : pairInfo.fracR;
            const microYaw = (rand() - 0.5) * 0.05;
            const ribPts = [];
            const ribRadii = [];
            const samples = 5;

            for (let k = 0; k <= samples; k++) {
                const u = (k / samples) * heightFrac;
                // Parametric hull cross-section: flat bilge turn rising into steep inward-tumbled topside
                const rx = sgn * halfW * Math.pow(Math.sin(Math.min(u, 0.92) * Math.PI * 0.54), 0.76) * (1 - 0.10 * Math.max(0, u - 0.68));
                const ry = 0.08 * S + maxH * Math.pow(u, 1.24);
                const rz = z + rx * microYaw;
                ribPts.push([rx, ry, rz]);
                const rVal = (0.115 - 0.038 * u) * S;
                ribRadii.push(rVal);
            }

            const ribGeo = makeTaperedTube(ribPts, ribRadii, lodSeg(10, 7), lodSeg(8, 6), {
                profile: 'rect', squareness: 0.72, aspect: 1.18, normalHint: [0, 0, 1]
            });
            const ribMesh = markNamedPart(makeMesh(`ship_rib_${side}_${i + 1}`, ribGeo, matTimber));
            hullGroup.add(ribMesh);
        }
    }
    kneeGeo.dispose();
    boltBandGeo.dispose();

    // ---- 4. Surviving Outer Hull Planking Strakes (Staggered Broken Planks) ----
    const evalRibPoint = (ri, side, u) => {
        const rd = ribData[ri];
        const sgn = side === 'l' ? 1 : -1;
        const rx = sgn * (rd.halfW * Math.pow(Math.sin(Math.min(u, 0.92) * Math.PI * 0.54), 0.76) * (1 - 0.10 * Math.max(0, u - 0.68)) + 0.065 * S);
        const ry = 0.08 * S + rd.maxH * Math.pow(u, 1.24);
        return [rx, ry, rd.z];
    };

    const strakeBands = [
        { side: 'l', u: 0.26, i0: 0, i1: ribCount - 1, tag: 'l_low' },
        { side: 'l', u: 0.44, i0: 0, i1: Math.max(1, ribCount - 2), tag: 'l_mid' },
        { side: 'l', u: 0.62, i0: 1, i1: Math.min(ribCount - 1, 3), tag: 'l_hi' },
        { side: 'r', u: 0.24, i0: 0, i1: ribCount - 1, tag: 'r_low' },
        { side: 'r', u: 0.42, i0: 1, i1: ribCount - 1, tag: 'r_mid' },
        { side: 'r', u: 0.58, i0: 0, i1: Math.min(ribCount - 2, 2), tag: 'r_hi' }
    ];

    for (const band of strakeBands) {
        const pts = [];
        for (let idx = band.i0; idx <= band.i1; idx++) {
            pts.push(evalRibPoint(idx, band.side, band.u));
        }
        if (pts.length >= 2) {
            const plankGeo = makeTaperedTube(pts, 0.078 * S, lodSeg(10, 6), lodSeg(6, 5), {
                profile: 'strap', aspect: 0.36, normalHint: [band.side === 'l' ? 1 : -1, -0.35, 0]
            });
            const plankMesh = makeMesh(`hull_strake_${band.tag}`, plankGeo, matPlank);
            hullGroup.add(plankMesh);
        }
    }

    // ---- 5. Asymmetric Broken Mainmast Stump & Partner Collar ----
    const mastCollar = makeMesh(
        'mast_partner_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.22 * S, 0.56 * S, 0.05 * S, 2, 2.5)),
        matTimber
    );
    mastCollar.position.set(0, 0.26 * S, L.mastZ);
    hullGroup.add(mastCollar);

    const mastRing = makeMesh(
        'mast_iron_collar_ring',
        makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.24 * S, 0.04 * S], [0.24 * S, 0.12 * S],
            [0.21 * S, 0.14 * S], [0, 0.14 * S]
        ], lodSeg(14, 10)),
        matIron
    );
    mastRing.position.set(0, 0.34 * S, L.mastZ);
    hullGroup.add(mastRing);

    const mastPts = [
        [0, 0.18 * S, L.mastZ],
        [0.04 * S, 0.72 * S, L.mastZ - 0.03 * S],
        [0.10 * S, 1.28 * S, L.mastZ - 0.07 * S],
        [0.14 * S, 0.18 * S + L.mastH, L.mastZ - 0.10 * S]
    ];
    const mastStump = markNamedPart(makeMesh(
        'broken_mast_stump',
        makeTaperedTube(mastPts, [0.19 * S, 0.17 * S, 0.15 * S, 0.11 * S], lodSeg(10, 6), lodSeg(10, 8), {
            profile: 'round'
        }),
        matTimber
    ));
    hullGroup.add(mastStump);

    // ---- 6. Optional Hero Coral Reef, Embedded Anchor, Bioluminescent Polyps & Kelp ----
    if (L.hasCoralAndAnchor) {
        // Porous organic coral reef cluster on port-front flank using makeImplicitBlob (add + sub porosity)
        const coralGeoA = makeImplicitBlob([
            { op: 'add', pos: [0, 0.16 * S, 0], r: 0.28 * S, k: 0.16 },
            { op: 'add', a: [-0.08 * S, 0.14 * S, 0.04 * S], b: [-0.24 * S, 0.56 * S, 0.12 * S], r: [0.14 * S, 0.09 * S], k: 0.14 },
            { op: 'add', a: [0.06 * S, 0.16 * S, -0.04 * S], b: [0.22 * S, 0.62 * S, -0.10 * S], r: [0.15 * S, 0.10 * S], k: 0.14 },
            { op: 'add', a: [0.02 * S, 0.20 * S, 0.12 * S], b: [0.08 * S, 0.48 * S, 0.26 * S], r: [0.12 * S, 0.08 * S], k: 0.12 },
            { op: 'sub', pos: [0.04 * S, 0.34 * S, 0.08 * S], r: 0.08 * S, k: 0.08 }
        ], { resolution: lodSeg(18, 14), blend: 0.15, noiseAmp: 0.025, seed: 42 });
        const coralClusterA = markNamedPart(makeMesh('reef_coral_cluster_port', coralGeoA, matCoralA));
        coralClusterA.position.set(1.06 * S, L.plinthH - 0.04 * S, L.hullHalfL * 0.42);
        animGroup.add(coralClusterA);

        // Secondary porous coral mound on starboard-stern flank
        const coralGeoB = makeImplicitBlob([
            { op: 'add', pos: [0, 0.14 * S, 0], r: 0.26 * S, k: 0.15 },
            { op: 'add', a: [-0.05 * S, 0.14 * S, -0.05 * S], b: [-0.20 * S, 0.50 * S, -0.14 * S], r: [0.13 * S, 0.08 * S], k: 0.13 },
            { op: 'add', a: [0.08 * S, 0.16 * S, 0.06 * S], b: [0.18 * S, 0.44 * S, 0.18 * S], r: [0.12 * S, 0.08 * S], k: 0.13 },
            { op: 'sub', pos: [-0.04 * S, 0.28 * S, 0.04 * S], r: 0.07 * S, k: 0.07 }
        ], { resolution: lodSeg(16, 12), blend: 0.14, noiseAmp: 0.025, seed: 77 });
        const coralClusterB = markNamedPart(makeMesh('reef_coral_cluster_stern', coralGeoB, matCoralB));
        coralClusterB.position.set(-1.04 * S, L.plinthH - 0.04 * S, -L.hullHalfL * 0.36);
        animGroup.add(coralClusterB);

        // Embedded Iron Ship Anchor on starboard-bow seabed
        const anchorGroup = makeGroup('sunken_anchor_group');
        anchorGroup.position.set(-1.02 * S, L.plinthH + 0.04 * S, L.hullHalfL * 0.62);
        anchorGroup.rotation.set(0.32, 0.58, -0.44);
        animGroup.add(anchorGroup);

        const anchorShank = markNamedPart(makeMesh(
            'anchor_shank',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 1.02 * S, 0.11 * S, 0.025 * S, 1, 2.5)),
            matIron
        ));
        anchorShank.position.set(0, 0.42 * S, 0);
        anchorGroup.add(anchorShank);

        const anchorStock = makeMesh(
            'anchor_wood_stock',
            bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.13 * S, 0.15 * S, 0.03 * S, 2, 2.5)),
            matTimber
        );
        anchorStock.position.set(0, 0.78 * S, 0);
        anchorGroup.add(anchorStock);

        const flukePts = [
            [-0.44 * S, 0.30 * S, 0],
            [-0.28 * S, 0.06 * S, 0],
            [0, -0.02 * S, 0],
            [0.28 * S, 0.06 * S, 0],
            [0.44 * S, 0.30 * S, 0]
        ];
        const anchorFlukes = makeMesh(
            'anchor_curved_flukes',
            makeTaperedTube(flukePts, [0.05 * S, 0.075 * S, 0.095 * S, 0.075 * S, 0.05 * S], lodSeg(12, 8), lodSeg(8, 6), {
                profile: 'rect', squareness: 0.7, aspect: 1.1
            }),
            matIron
        );
        anchorGroup.add(anchorFlukes);

        const anchorRing = makeMesh(
            'anchor_brass_shackle',
            makeLatheProfile([
                [0, 0], [0.11 * S, 0], [0.14 * S, 0.05 * S], [0.11 * S, 0.10 * S], [0, 0.10 * S]
            ], lodSeg(12, 8)),
            matBrass
        );
        anchorRing.position.set(0, 0.94 * S, 0);
        anchorRing.rotation.x = Math.PI * 0.5;
        anchorGroup.add(anchorRing);

        // Anchor chain bridging cleanly back to the bow timber
        makeStrutBetween(
            'anchor_chain_link_span',
            [-0.78 * S, L.plinthH + 0.72 * S, L.hullHalfL * 0.76],
            [-0.10 * S, L.keelY + 0.62 * S, L.hullHalfL * 1.02],
            0.036 * S,
            matIron,
            { parent: animGroup, embed: 0.04 * S }
        );

        // Swaying Kelp Fronds anchored to seabed boulders
        const kelpDefs = [
            { name: 'kelp_frond_1', x: 1.18 * S, z: -L.hullHalfL * 0.42, h: 1.12 * S, leanX: 0.22 * S, leanZ: 0.14 * S },
            { name: 'kelp_frond_2', x: 1.08 * S, z: -L.hullHalfL * 0.34, h: 0.86 * S, leanX: -0.14 * S, leanZ: 0.18 * S },
            { name: 'kelp_frond_3', x: -1.16 * S, z: L.hullHalfL * 0.32, h: 0.96 * S, leanX: -0.18 * S, leanZ: -0.14 * S }
        ];
        for (const kf of kelpDefs) {
            const kPts = [
                [kf.x, L.plinthH - 0.02 * S, kf.z],
                [kf.x + kf.leanX * 0.45, L.plinthH + kf.h * 0.42, kf.z + kf.leanZ * 0.45],
                [kf.x + kf.leanX * 0.72, L.plinthH + kf.h * 0.78, kf.z + kf.leanZ * 0.75],
                [kf.x + kf.leanX, L.plinthH + kf.h, kf.z + kf.leanZ]
            ];
            const kelpMesh = makeMesh(
                kf.name,
                makeTaperedTube(kPts, [0.08 * S, 0.11 * S, 0.085 * S, 0.02 * S], lodSeg(10, 6), lodSeg(6, 5), {
                    profile: 'ribbon', aspect: 0.24, normalHint: [0, 0, 1]
                }),
                matKelp
            );
            animGroup.add(kelpMesh);
        }
    }

    // ---- 7. Localized Bioluminescent Sea Polyps (Active in All Presets, Glows in night_or_state) ----
    const polypPositions = [
        [0.52 * S, L.plinthH + 0.06 * S, 0.56 * S, 0.095 * S],
        [-0.48 * S, L.plinthH + 0.07 * S, -0.44 * S, 0.105 * S],
        [0.86 * S, L.plinthH + 0.12 * S, L.hullHalfL * 0.38, 0.085 * S],
        [-0.84 * S, L.plinthH + 0.10 * S, -L.hullHalfL * 0.32, 0.088 * S]
    ];
    for (const [pi, [px, py, pz, rPolyp]] of polypPositions.entries()) {
        const polypGeo = makeSmoothBlob(rPolyp, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.15, scaleY: 0.76, scaleZ: 1.15, seed: 101 + pi * 17 });
        const polyp = makeMesh(`biolum_polyp_${pi + 1}`, polypGeo, matGlow, false);
        polyp.position.set(px, py, pz);
        animGroup.add(polyp);
    }

    // ---- 8. Standard Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.hullHalfL + 0.24 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0.06 * S, L.mastTopY, L.mastZ - 0.10 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('interior_socket', animGroup, [0, L.keelTopY + 0.06 * S, -0.22 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(seabedGroup, { name: 'col_seabed_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(hullGroup, { name: 'col_ship_ribcage', type: 'box', parentNode: animGroup, layer: 'architecture' });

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