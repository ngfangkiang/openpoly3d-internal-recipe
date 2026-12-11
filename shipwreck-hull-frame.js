// Asset: shipwreck_hull_frame | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
// Weathered maritime wooden shipwreck hull frame half-buried on a coastal sandbar plinth.
// Features exposed curved ribs, partial strakes, transom compass crest, bilge barrel, and optional broken mast with hanging storm lantern.

export const meta = {
    id: 'shipwreck_hull_frame',
    name: 'Shipwreck Hull Frame',
    pack: 'pirate_cove',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_diorama', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['shipwreck', 'hull', 'pirate', 'maritime', 'ruin', 'coastal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'driftwood_oak', options: ['driftwood_oak', 'abyssal_barnacle', 'sun_bleached_teak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 6.0, min: 4.8, max: 7.2, step: 0.6 },
        ribCount: { type: 'integer', group: 'structure', default: 6, min: 4, max: 8, step: 1 },
        hasMastAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Driftwood Galleon Wreck', values: { colorway: 'driftwood_oak', accentColor: '', hullLength: 6.0, ribCount: 6, hasMastAndLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sun-Bleached Sloop Ribs', values: { colorway: 'sun_bleached_teak', accentColor: '', hullLength: 4.8, ribCount: 4, hasMastAndLantern: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Abyssal Frigate Hulk', values: { colorway: 'abyssal_barnacle', accentColor: '', hullLength: 7.2, ribCount: 8, hasMastAndLantern: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ghost Lantern Wreck', values: { colorway: 'abyssal_barnacle', accentColor: '#00E5FF', hullLength: 6.6, ribCount: 7, hasMastAndLantern: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Shoal Skeleton', values: { colorway: 'sun_bleached_teak', accentColor: '#FF9E2C', hullLength: 5.4, ribCount: 5, hasMastAndLantern: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['pirate_harbor_pier', 'barnacle_sea_rock', 'treasure_chest_wreck', 'weathered_ship_anchor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['driftwood_oak', 'abyssal_barnacle', 'sun_bleached_teak'], 'driftwood_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 4.8, 7.2, 6.0);
    const ribCount = clampInt(options.ribCount, 4, 8, 6);
    const hasMastAndLantern = options.hasMastAndLantern !== undefined ? Boolean(options.hasMastAndLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, ribCount, hasMastAndLantern, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        driftwood_oak: {
            woodMain: '#8A6342', woodDark: '#593D26', sand: '#DFC186', rock: '#6F7A84',
            kelp: '#3D7D5C', cloth: '#B83D47', brass: '#D4A24C', iron: '#3A414A', glow: '#FF9E2C'
        },
        abyssal_barnacle: {
            woodMain: '#5C6968', woodDark: '#3A4649', sand: '#9AA8A0', rock: '#525E6B',
            kelp: '#2E7D78', cloth: '#2D6D8E', brass: '#BFA054', iron: '#343D47', glow: '#00E5FF'
        },
        sun_bleached_teak: {
            woodMain: '#B3936E', woodDark: '#7C5D3D', sand: '#E8CFA0', rock: '#858B92',
            kelp: '#588B4E', cloth: '#C95A3B', brass: '#D9AE56', iron: '#484D54', glow: '#FFB347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.driftwood_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        ribCount,
        hasMastAndLantern,
        hullL: hullLength * S,
        halfL: hullLength * 0.5 * S,
        beamHalfW: (1.28 + (hullLength - 4.8) * 0.10) * S,
        hullH: (1.62 + (hullLength - 4.8) * 0.08) * S,
        plinthW: ((1.28 + (hullLength - 4.8) * 0.10) * 2.55) * S,
        plinthH: 0.28 * S,
        plinthD: (hullLength + 1.55) * S,
        keelW: 0.28 * S,
        keelH: 0.24 * S,
        ribThick: 0.115 * S,
        listRoll: 0.085,
        hullBaseY: 0.36 * S,
        mastH: (2.85 + (hullLength - 4.8) * 0.18) * S,
        rMastBase: 0.16 * S,
        rMastTop: 0.105 * S
    });

    const weatherOpt = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');
    const matSand = makeMat('mat_wreck_sand', 'stone_mineral', { color: pal.sand, roughness: 0.90, metalness: 0.02, weathering: weatherOpt });
    const matRock = makeMat('mat_wreck_rock', 'stone_mineral', { color: pal.rock, roughness: 0.88, metalness: 0.03, weathering: weatherOpt });
    const matWoodMain = makeMat('mat_wreck_wood_main', 'wood_natural', { color: pal.woodMain, roughness: 0.76, metalness: 0.02, weathering: weatherOpt });
    const matWoodDark = makeMat('mat_wreck_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.72, metalness: 0.03, weathering: weatherOpt });
    const matKelp = makeMat('mat_wreck_kelp', 'primary_surface', { color: pal.kelp, roughness: 0.62, metalness: 0.04, weathering: 'none' });
    const matCloth = makeMat('mat_wreck_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matIron = makeMat('mat_wreck_iron', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, weathering: weatherOpt });
    const matBrass = makeMat('mat_wreck_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_wreck_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.driftwood_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wreck_sand) matByName.mat_wreck_sand.color.set(p.sand);
        if (matByName.mat_wreck_rock) matByName.mat_wreck_rock.color.set(p.rock);
        if (matByName.mat_wreck_wood_main) matByName.mat_wreck_wood_main.color.set(p.woodMain);
        if (matByName.mat_wreck_wood_dark) matByName.mat_wreck_wood_dark.color.set(p.woodDark);
        if (matByName.mat_wreck_kelp) matByName.mat_wreck_kelp.color.set(p.kelp);
        if (matByName.mat_wreck_cloth) matByName.mat_wreck_cloth.color.set(p.cloth);
        if (matByName.mat_wreck_brass) matByName.mat_wreck_brass.color.set(p.brass);
        if (matByName.mat_wreck_iron) matByName.mat_wreck_iron.color.set(p.iron);
        if (matByName.mat_wreck_lantern_glow) {
            matByName.mat_wreck_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_wreck_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_wreck_lantern_glow, g, 1.55);
        }
    });

    // ---- 1. Coastal Sandbar Plinth & Grounded Sea Rocks ----
    const plinth = markNamedPart(makeMesh('sandbar_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.11 * S, 2, 2.35, 0.94), matSand));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const sandMound = makeMesh('sandbar_drift_mound', makeSmoothBlob(1.0, {
        wSeg: lodSeg(14, 10), hSeg: lodSeg(9, 6), amp: 0.08, freq: 2.2,
        scaleX: L.plinthW * 0.41, scaleY: 0.26 * S, scaleZ: L.plinthD * 0.42, seed: 17
    }), matSand);
    sandMound.position.set(0.08 * S, L.plinthH + 0.02 * S, -0.05 * S);
    animGroup.add(sandMound);

    const rockSpecs = [
        { name: 'shoal_rock_port_bow', x: L.plinthW * 0.34, z: L.plinthD * 0.28, r: 0.46 * S, sx: 1.25, sy: 0.72, sz: 1.05, seed: 31 },
        { name: 'shoal_rock_stbd_stern', x: -L.plinthW * 0.33, z: -L.plinthD * 0.30, r: 0.52 * S, sx: 1.15, sy: 0.85, sz: 1.20, seed: 47 },
        { name: 'shoal_rock_stbd_mid', x: -L.plinthW * 0.36, z: L.plinthD * 0.06, r: 0.34 * S, sx: 1.10, sy: 0.68, sz: 0.95, seed: 63 }
    ];
    for (const rk of rockSpecs) {
        const clampedX = Math.max(-L.plinthW * 0.5 + rk.r * rk.sx, Math.min(L.plinthW * 0.5 - rk.r * rk.sx, rk.x));
        const clampedZ = Math.max(-L.plinthD * 0.5 + rk.r * rk.sz, Math.min(L.plinthD * 0.5 - rk.r * rk.sz, rk.z));
        const rockMesh = makeMesh(rk.name, makeSmoothBlob(rk.r, {
            wSeg: lodSeg(10, 7), hSeg: lodSeg(7, 5), amp: 0.16, freq: 2.5,
            scaleX: rk.sx, scaleY: rk.sy, scaleZ: rk.sz, seed: rk.seed
        }), matRock);
        rockMesh.position.set(clampedX, L.plinthH + rk.r * rk.sy * 0.45, clampedZ);
        rockMesh.rotation.y = (rand() - 0.5) * 1.4;
        animGroup.add(rockMesh);
    }

    // ---- 2. Shipwreck Hull Frame Container (Subtle List Roll) ----
    const hullGroup = makeGroup('shipwreck_hull_group');
    hullGroup.position.set(0, L.hullBaseY, 0);
    hullGroup.rotation.set(0.035, 0, L.listRoll);
    animGroup.add(hullGroup);

    const evalBeamHalfW = (u) => {
        const t = Math.max(0, Math.min(1, u));
        const profile = Math.pow(Math.sin(t * Math.PI), 0.72) * (0.78 + 0.34 * Math.sin(t * Math.PI * 0.85));
        return L.beamHalfW * Math.max(0.36, Math.min(1.06, profile));
    };
    const evalSheerY = (u) => {
        const t = Math.max(0, Math.min(1, u));
        return L.hullH * (0.84 + 0.24 * Math.pow(t - 0.48, 2) * 3.8 + (t < 0.25 ? 0.14 * (0.25 - t) / 0.25 : 0));
    };

    // Heavy Keel & Inner Keelson Spine
    const keelMesh = markNamedPart(makeMesh('hull_keel_spine', bakeConvexEdgeHighlight(makeRoundedBox(L.keelW, L.keelH, L.hullL * 0.94, 0.04 * S, 2, 2.5)), matWoodDark));
    keelMesh.position.set(0, L.keelH * 0.5, -0.02 * S);
    hullGroup.add(keelMesh);

    const keelsonMesh = makeMesh('hull_keelson_timber', bakeConvexEdgeHighlight(makeRoundedBox(L.keelW * 0.74, 0.16 * S, L.hullL * 0.86, 0.03 * S, 2, 2.5)), matWoodMain);
    keelsonMesh.position.set(0, L.keelH + 0.07 * S, -0.02 * S);
    hullGroup.add(keelsonMesh);

    // Sweeping Curved Bow Stempost (+Z) & Broken Bowsprit Stub
    const bowStartZ = L.hullL * 0.43;
    const bowStemPts = [
        [0, L.keelH * 0.6, bowStartZ - 0.12 * S],
        [0, L.hullH * 0.32, bowStartZ + 0.28 * S],
        [0, L.hullH * 0.76, bowStartZ + 0.54 * S],
        [0, L.hullH * 1.18, bowStartZ + 0.72 * S]
    ];
    const bowStemMesh = markNamedPart(makeMesh('bow_stempost', makeTaperedTube(bowStemPts, [0.13 * S, 0.12 * S, 0.11 * S, 0.095 * S], {
        profile: 'rect', squareness: 0.72, normalHint: [1, 0, 0], tubularSeg: lodSeg(12, 8), radialSeg: 8
    }), matWoodDark));
    hullGroup.add(bowStemMesh);

    const bowspritPts = [
        [0, L.hullH * 0.88, bowStartZ + 0.34 * S],
        [0, L.hullH * 1.14, bowStartZ + 0.86 * S],
        [0, L.hullH * 1.38, bowStartZ + 1.36 * S]
    ];
    const bowspritMesh = markNamedPart(makeMesh('bowsprit_stub', makeTaperedTube(bowspritPts, [0.105 * S, 0.088 * S, 0.062 * S], {
        profile: 'round', tubularSeg: lodSeg(10, 6), radialSeg: 8
    }), matWoodMain));
    hullGroup.add(bowspritMesh);

    for (const [bi, bz, by] of [[1, bowStartZ + 0.62 * S, L.hullH * 1.02], [2, bowStartZ + 0.98 * S, L.hullH * 1.20]]) {
        const band = makeMesh(`bowsprit_iron_band_${bi}`, makeRoundedBox(0.21 * S, 0.21 * S, 0.08 * S, 0.03 * S, 1, 2.6), matIron);
        band.position.set(0, by, bz);
        band.rotation.x = -0.45;
        hullGroup.add(band);
    }

    // Sternpost, Recessed Transom Gallery (-Z) & Broken Rudder
    const sternZ = -L.hullL * 0.44;
    const sternHalfW = evalBeamHalfW(0.06) * 0.92;
    const sternTopY = evalSheerY(0.04);
    const sternPost = markNamedPart(makeMesh('stern_post', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, sternTopY + 0.10 * S, 0.26 * S, 0.04 * S, 2, 2.5)), matWoodDark));
    sternPost.position.set(0, sternTopY * 0.5 + 0.08 * S, sternZ - 0.06 * S);
    sternPost.rotation.x = -0.14;
    hullGroup.add(sternPost);

    const transomPanel = markNamedPart(makeMesh('stern_transom_frame', makeRecessedPanel(
        sternHalfW * 1.88, sternTopY * 0.62, 0.22 * S, 0.14 * S, 0.10 * S, 0.025 * S, { face: '-z' }
    ), matWoodMain));
    transomPanel.position.set(0, sternTopY * 0.66, sternZ - 0.04 * S);
    transomPanel.rotation.x = -0.14;
    hullGroup.add(transomPanel);

    const transomCap = makeMesh('stern_taffrail_cap', bakeConvexEdgeHighlight(makeRoundedBox(sternHalfW * 2.04, 0.15 * S, 0.28 * S, 0.035 * S, 2, 2.5)), matWoodDark);
    transomCap.position.set(0, sternTopY + 0.04 * S, sternZ - 0.10 * S);
    hullGroup.add(transomCap);

    // 512px Maritime Compass Medallion on Stern Transom (-Z Hero Back Detail)
    const compassMat = makeCanvasDecal('mat_stern_compass_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: pal.woodDark, primaryColor: '#E6B84C', accentColor: pal.cloth
        });
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.24 });
    mountSurfaceDecal('stern_compass_medallion', transomPanel, compassMat, [0.56 * S, 0.56 * S], {
        face: '-z', shape: 'circle', insideRecess: true, surfaceOffset: 0.008 * S, parent: hullGroup
    });

    const rudderPts = [
        [0, 0.04 * S],
        [0.44 * S, 0.10 * S],
        [0.36 * S, sternTopY * 0.72],
        [0.02 * S, sternTopY * 0.80]
    ];
    const rudderMesh = markNamedPart(makeMesh('stern_rudder_blade', makeBeveledExtrude(rudderPts, 0.11 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S }), matWoodDark));
    rudderMesh.position.set(0.05 * S, 0.14 * S, sternZ - 0.24 * S);
    rudderMesh.rotation.set(0, Math.PI + 0.26, 0);
    hullGroup.add(rudderMesh);

    for (const [pi, py] of [[1, 0.38 * S], [2, sternTopY * 0.56]]) {
        makeStrutBetween(`rudder_pintle_${pi}`, [0, py, sternZ - 0.04 * S], [0.06 * S, py, sternZ - 0.34 * S], 0.028 * S, matIron, { parent: hullGroup, embed: 0.03 * S });
    }

    // ---- 3. Exposed Curved Hull Ribs / Frames (Asymmetric Skeletal Breaks) ----
    const ribStations = [];
    const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.18 * S, 0.15 * S, 0.025 * S, 1, 2.5));
    const ribZStart = sternZ + 0.36 * S;
    const ribZEnd = bowStartZ - 0.24 * S;

    for (let i = 0; i < L.ribCount; i++) {
        const u = L.ribCount > 1 ? i / (L.ribCount - 1) : 0.5;
        const zPos = ribZStart + u * (ribZEnd - ribZStart);
        const halfW = evalBeamHalfW(0.10 + u * 0.80);
        const sheerY = evalSheerY(0.10 + u * 0.80);
        ribStations.push({ u, zPos, halfW, sheerY });

        for (const sgn of [1, -1]) {
            const sideTag = sgn > 0 ? 'port' : 'stbd';
            // Asymmetric weathered breaks on starboard mid-ribs and one forward port rib
            let heightFrac = 1.0;
            if (sgn < 0 && (i === Math.floor(L.ribCount * 0.45) || i === Math.floor(L.ribCount * 0.65))) {
                heightFrac = 0.62 + (i % 2) * 0.14;
            } else if (sgn > 0 && i === L.ribCount - 1) {
                heightFrac = 0.78;
            }
            const topY = sheerY * heightFrac;
            const ribPts = [
                [0, L.keelH * 0.68, zPos],
                [sgn * halfW * 0.52, L.keelH + sheerY * 0.12, zPos],
                [sgn * halfW * 0.94, L.keelH + topY * 0.52, zPos],
                [sgn * halfW * (heightFrac > 0.85 ? 0.98 : 0.95), L.keelH + topY, zPos]
            ];
            const ribGeo = makeTaperedTube(ribPts, [L.ribThick, L.ribThick * 0.96, L.ribThick * 0.88, L.ribThick * 0.72], {
                profile: 'rect', squareness: 0.66, normalHint: [0, 0, 1],
                tubularSeg: lodSeg(10, 7), radialSeg: 6
            });
            const ribMesh = makeMesh(`hull_rib_${sideTag}_${i + 1}`, ribGeo, i % 2 === 0 ? matWoodDark : matWoodMain);
            hullGroup.add(ribMesh);

            const knee = makeMesh(`rib_knee_${sideTag}_${i + 1}`, kneeGeo, matIron);
            knee.position.set(sgn * (L.keelW * 0.52), L.keelH + 0.08 * S, zPos);
            knee.rotation.z = sgn * 0.35;
            hullGroup.add(knee);
        }
    }
    kneeGeo.dispose();

    // ---- 4. Partial Weathered Hull Strakes (Port Preserved, Starboard Exposed) ----
    const buildStrakeBand = (name, sgn, yFrac, idxStart, idxEnd, matUse, tiltZ) => {
        const pts = [];
        const safeEnd = Math.min(ribStations.length - 1, idxEnd);
        for (let i = idxStart; i <= safeEnd; i++) {
            const st = ribStations[i];
            const xOut = sgn * (st.halfW * (0.64 + 0.34 * Math.sin(yFrac * Math.PI * 0.65)) + 0.045 * S);
            const yPos = L.keelH + st.sheerY * yFrac + (i % 2 === 0 ? 0.015 * S : -0.012 * S);
            pts.push([xOut, yPos, st.zPos]);
        }
        if (pts.length < 2) return;
        const geo = makeTaperedTube(pts, 0.095 * S, {
            profile: 'strap', aspect: 0.34, normalHint: [sgn, 0.15, 0],
            tubularSeg: lodSeg(12, 8), radialSeg: 6
        });
        const mesh = makeMesh(name, geo, matUse);
        mesh.rotation.z = tiltZ;
        hullGroup.add(mesh);
    };

    // Lower strakes on both flanks
    buildStrakeBand('strake_port_low_1', 1, 0.24, 0, L.ribCount - 1, matWoodMain, 0.015);
    buildStrakeBand('strake_port_mid_2', 1, 0.46, 0, L.ribCount - 2, matWoodDark, -0.012);
    buildStrakeBand('strake_port_gunwale', 1, 0.86, 0, Math.max(1, L.ribCount - 2), matWoodMain, 0.018);
    buildStrakeBand('strake_stbd_low_1', -1, 0.22, 0, L.ribCount - 1, matWoodMain, -0.018);
    buildStrakeBand('strake_stbd_aft_patch', -1, 0.50, 0, Math.max(1, Math.floor(L.ribCount * 0.42)), matWoodDark, 0.02);
    buildStrakeBand('strake_stbd_bow_patch', -1, 0.54, Math.max(1, L.ribCount - 2), L.ribCount - 1, matWoodMain, -0.02);

    // ---- 5. Cross-Deck Beams, Partial Stern Deck & Bilge Hatch + Sunken Barrel ----
    const deckY = L.keelH + L.hullH * 0.72;
    const beamIndices = [0, 1, L.ribCount - 1];
    for (const bi of beamIndices) {
        const st = ribStations[Math.min(bi, ribStations.length - 1)];
        const beamW = st.halfW * 1.92;
        const beam = makeMesh(`deck_cross_beam_${bi + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(beamW, 0.13 * S, 0.16 * S, 0.025 * S, 1, 2.5)), matWoodDark);
        beam.position.set(0, deckY, st.zPos);
        hullGroup.add(beam);
    }

    // Partial Stern Quarterdeck Planks (Top-Down Hero Detail)
    const deckSpanZ = Math.abs(ribStations[1].zPos - ribStations[0].zPos) + 0.32 * S;
    const deckCenterZ = (ribStations[0].zPos + ribStations[1].zPos) * 0.5;
    const plankOffsetsX = [-0.46 * S, 0.02 * S, 0.48 * S];
    for (const [pi, px] of plankOffsetsX.entries()) {
        const plank = makeMesh(`stern_deck_plank_${pi + 1}`, makeRoundedBox(0.36 * S, 0.07 * S, deckSpanZ * (pi === 1 ? 1.12 : 0.94), 0.018 * S, 1, 2.5), pi % 2 === 0 ? matWoodMain : matWoodDark);
        plank.position.set(px, deckY + 0.095 * S, deckCenterZ + (pi === 1 ? 0.08 * S : 0));
        plank.rotation.z = (pi - 1) * 0.03;
        hullGroup.add(plank);
    }

    // Recessed Bilge Cargo Hatch Coaming & Sunken Wooden Barrel inside Hull
    const hatchCoaming = markNamedPart(makeMesh('bilge_hatch_coaming', makeRecessedPanel(
        0.78 * S, 0.18 * S, 0.84 * S, 0.10 * S, 0.11 * S, 0.02 * S, { face: '+y' }
    ), matWoodDark));
    hatchCoaming.position.set(-0.08 * S, L.keelH + 0.22 * S, 0.35 * S);
    hullGroup.add(hatchCoaming);

    const rBarrel = 0.22 * S;
    const barrelH = 0.56 * S;
    const barrelProfile = [
        [0, 0], [rBarrel * 0.80, 0], [rBarrel * 0.82, 0.03 * S],
        [rBarrel, barrelH * 0.50], [rBarrel * 0.82, barrelH - 0.03 * S],
        [rBarrel * 0.80, barrelH], [0, barrelH]
    ];
    const sunkenBarrel = markNamedPart(makeMesh('bilge_sunken_barrel', makeLatheProfile(barrelProfile, lodSeg(12, 8)), matWoodMain));
    sunkenBarrel.position.set(0.36 * S, L.keelH + 0.24 * S, -0.32 * S);
    sunkenBarrel.rotation.set(0.42, 0.35, -0.58);
    hullGroup.add(sunkenBarrel);

    // ---- 6. Optional Hero Asymmetric Broken Mast, Storm Lantern, Pennant & Anchor ----
    const mastZ = -0.18 * S;
    if (L.hasMastAndLantern) {
        const mastGroup = makeGroup('broken_mast_assembly');
        mastGroup.position.set(0.06 * S, L.keelH + 0.10 * S, mastZ);
        mastGroup.rotation.set(0.05, 0, -0.09);
        hullGroup.add(mastGroup);

        const mastProfile = [
            [0, 0], [L.rMastBase * 1.15, 0], [L.rMastBase, L.mastH * 0.18],
            [L.rMastBase * 0.88, L.mastH * 0.65], [L.rMastTop, L.mastH * 0.96],
            [L.rMastTop * 0.68, L.mastH], [0, L.mastH]
        ];
        const mastMesh = markNamedPart(makeMesh('broken_mast_stub', makeLatheProfile(mastProfile, lodSeg(12, 8)), matWoodDark));
        mastGroup.add(mastMesh);

        // Crow's Nest Timber Collar & Slanted Broken Yardarm
        const nestY = L.mastH * 0.66;
        const nestProfile = [
            [0, 0], [0.36 * S, 0], [0.42 * S, 0.22 * S], [0.38 * S, 0.28 * S], [0, 0.28 * S]
        ];
        const crowsNest = markNamedPart(makeMesh('mast_crows_nest', makeLatheProfile(nestProfile, lodSeg(10, 8)), matWoodMain));
        crowsNest.position.set(0, nestY, 0);
        mastGroup.add(crowsNest);

        const mastIronCollar = makeMesh('mast_iron_collar', makeRoundedBox(L.rMastBase * 2.25, 0.12 * S, L.rMastBase * 2.25, 0.03 * S, 1, 2.5), matIron);
        mastIronCollar.position.set(0, nestY - 0.14 * S, 0);
        mastGroup.add(mastIronCollar);

        const yardSpan = L.beamHalfW * 1.15;
        makeStrutBetween('broken_yardarm_spar', [-yardSpan * 0.72, nestY - 0.34 * S, 0.16 * S], [yardSpan * 0.95, nestY + 0.14 * S, 0.16 * S], [0.068 * S, 0.048 * S], matWoodMain, { parent: mastGroup, embed: 0.02 * S });

        // Hanging Brass Harbor Lantern bridged by iron bracket & twin chain struts
        const lanX = 0.56 * S;
        const lanTopY = nestY - 0.12 * S;
        makeStrutBetween('lantern_iron_boom', [0, lanTopY, 0], [lanX + 0.08 * S, lanTopY, 0], 0.026 * S, matIron, { parent: mastGroup, embed: 0.04 * S });
        makeStrutBetween('lantern_chain_link', [lanX, lanTopY, 0], [lanX, lanTopY - 0.26 * S, 0], 0.014 * S, matIron, { parent: mastGroup, embed: 0.02 * S });

        const lanCenterY = lanTopY - 0.44 * S;
        const lanCapProfile = [[0, 0], [0.15 * S, 0], [0.11 * S, 0.09 * S], [0.04 * S, 0.14 * S], [0, 0.14 * S]];
        const lanCap = markNamedPart(makeMesh('harbor_lantern_cap', makeLatheProfile(lanCapProfile, 10), matBrass));
        lanCap.position.set(lanX, lanCenterY + 0.12 * S, 0);
        mastGroup.add(lanCap);

        const lanBase = makeMesh('harbor_lantern_base', makeRoundedBox(0.24 * S, 0.07 * S, 0.24 * S, 0.025 * S, 1, 2.5), matBrass);
        lanBase.position.set(lanX, lanCenterY - 0.14 * S, 0);
        mastGroup.add(lanBase);

        const lanCore = markNamedPart(makeMesh('harbor_lantern_core', makeRoundedBox(0.16 * S, 0.24 * S, 0.16 * S, 0.03 * S, 1, 2.5), matGlow, false));
        lanCore.position.set(lanX, lanCenterY, 0);
        mastGroup.add(lanCore);

        for (const cx of [-0.095 * S, 0.095 * S]) {
            for (const cz of [-0.095 * S, 0.095 * S]) {
                makeStrutBetween(`lantern_cage_${cx > 0 ? 'l' : 'r'}_${cz > 0 ? 'f' : 'b'}`, [lanX + cx, lanCenterY - 0.13 * S, cz], [lanX + cx, lanCenterY + 0.13 * S, cz], 0.011 * S, matBrass, { parent: mastGroup, embed: 0.015 * S });
            }
        }

        // Tattered Mast Pennant
        const pennantGeo = makeSubdividedSheet(0.92 * S, 0.34 * S, 0.018 * S, {
            segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.32,
            curveZ: 0.12 * S, wrapCurvX: 0.9, pleatAmp: 0.025 * S, pleatCount: 2, centered: false
        });
        const pennant = markNamedPart(makeMesh('mast_tattered_pennant', pennantGeo, matCloth));
        pennant.position.set(-L.rMastTop * 0.75, L.mastH * 0.90, 0);
        pennant.rotation.set(0, Math.PI * 0.5, -Math.PI * 0.5 + 0.16);
        mastGroup.add(pennant);

        // Weathered Iron Anchor Leaning Against Port Bow (Clamped Inside Plinth)
        const ancX = Math.min(L.plinthW * 0.5 - 0.38 * S, evalBeamHalfW(0.82) + 0.18 * S);
        const ancZ = Math.min(L.plinthD * 0.5 - 0.38 * S, bowStartZ - 0.42 * S);
        const anchorGroup = makeGroup('weathered_anchor_group');
        anchorGroup.position.set(ancX, L.plinthH + 0.04 * S, ancZ);
        anchorGroup.rotation.set(-0.18, -0.52, 0.36);
        animGroup.add(anchorGroup);

        const shank = markNamedPart(makeMesh('anchor_shank', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 1.02 * S, 0.11 * S, 0.025 * S, 1, 2.5)), matIron));
        shank.position.set(0, 0.52 * S, 0);
        anchorGroup.add(shank);

        const stock = makeMesh('anchor_timber_stock', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.12 * S, 0.13 * S, 0.025 * S, 1, 2.5)), matWoodDark);
        stock.position.set(0, 0.88 * S, 0);
        anchorGroup.add(stock);

        const flukePts = [
            [-0.44 * S, 0.34 * S, 0],
            [-0.22 * S, 0.08 * S, 0],
            [0, 0.03 * S, 0],
            [0.22 * S, 0.08 * S, 0],
            [0.44 * S, 0.34 * S, 0]
        ];
        const flukes = makeMesh('anchor_fluke_arc', makeTaperedTube(flukePts, [0.042 * S, 0.075 * S, 0.085 * S, 0.075 * S, 0.042 * S], {
            profile: 'rect', squareness: 0.65, normalHint: [0, 0, 1], tubularSeg: 10, radialSeg: 6
        }), matIron);
        anchorGroup.add(flukes);
    }

    // ---- 7. Coastal Kelp Tufts & Barnacle Clusters (Grounded Tertiary Polish) ----
    const barnacleGeo = makeSmoothBlob(0.11 * S, { wSeg: 7, hSeg: 5, amp: 0.18, scaleX: 1.35, scaleY: 0.65, scaleZ: 1.25, seed: 89 });
    const barnaclePositions = [
        [evalBeamHalfW(0.28) * 0.82, L.keelH + 0.18 * S, ribStations[1].zPos],
        [-evalBeamHalfW(0.60) * 0.86, L.keelH + 0.24 * S, ribStations[Math.min(3, ribStations.length - 1)].zPos],
        [evalBeamHalfW(0.76) * 0.78, L.keelH + 0.22 * S, ribStations[ribStations.length - 1].zPos],
        [-0.22 * S, L.keelH + 0.20 * S, sternZ + 0.10 * S]
    ];
    for (const [bi, bp] of barnaclePositions.entries()) {
        const bMesh = makeMesh(`hull_barnacle_cluster_${bi + 1}`, barnacleGeo, matRock);
        bMesh.position.set(bp[0], bp[1], bp[2]);
        bMesh.rotation.y = bi * 1.1;
        hullGroup.add(bMesh);
    }
    barnacleGeo.dispose();

    const kelpSpecs = [
        { x: L.plinthW * 0.26, z: -L.plinthD * 0.26, h: 0.68 * S },
        { x: -L.plinthW * 0.28, z: L.plinthD * 0.22, h: 0.56 * S }
    ];
    for (const [ki, ks] of kelpSpecs.entries()) {
        const kPts = [
            [ks.x, L.plinthH - 0.02 * S, ks.z],
            [ks.x + (ki === 0 ? 0.10 : -0.10) * S, L.plinthH + ks.h * 0.55, ks.z + 0.06 * S],
            [ks.x + (ki === 0 ? -0.06 : 0.08) * S, L.plinthH + ks.h, ks.z - 0.05 * S]
        ];
        const kelpMesh = makeMesh(`coastal_kelp_tuft_${ki + 1}`, makeTaperedTube(kPts, [0.08 * S, 0.055 * S, 0.022 * S], {
            profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, 1], tubularSeg: 8, radialSeg: 6
        }), matKelp);
        animGroup.add(kelpMesh);
    }

    // ---- 8. Standard Sockets & Analytical Colliders ----
    const roofMountY = L.hasMastAndLantern ? (L.hullBaseY + L.keelH + L.mastH + 0.05 * S) : (L.hullBaseY + deckY + 0.18 * S);
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.44], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofMountY, L.hasMastAndLantern ? mastZ : deckCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, L.hullBaseY + L.keelH + 0.28 * S, 0.35 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(plinth, { name: 'col_shipwreck_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(hullGroup, { name: 'col_shipwreck_hull', type: 'box', parentNode: animGroup, layer: 'architecture' });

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