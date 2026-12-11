// Asset: arched_wood_footbridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'arched_wood_footbridge',
    name: 'Arched Wood Footbridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface'],
    sceneTags: ['bridge', 'footbridge', 'wood', 'arched', 'garden', 'park', 'modular', 'river'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cedar_garden', options: ['cedar_garden', 'vermilion_shrine', 'weathered_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 0.68, min: 0.36, max: 0.96, step: 0.06 },
        plankCount: { type: 'number', group: 'structure', default: 16, min: 12, max: 20, step: 2 },
        hasLanternPosts: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cedar Garden Arch', values: { colorway: 'cedar_garden', accentColor: '', archHeight: 0.68, plankCount: 16, hasLanternPosts: true, nightMode: false } },
        compact_min: { label: 'Low Rustic Crossing', values: { colorway: 'weathered_oak', accentColor: '', archHeight: 0.36, plankCount: 12, hasLanternPosts: false, nightMode: false } },
        grand_max: { label: 'Grand Vermilion Span', values: { colorway: 'vermilion_shrine', accentColor: '#FF9E2C', archHeight: 0.96, plankCount: 20, hasLanternPosts: true, nightMode: false } },
        night_or_state: { label: 'Lantern-Lit Evening', values: { colorway: 'vermilion_shrine', accentColor: '#FF9E2C', archHeight: 0.74, plankCount: 16, hasLanternPosts: true, nightMode: true } },
        alt_silhouette: { label: 'Open Oak Footpath', values: { colorway: 'weathered_oak', accentColor: '#00E5FF', archHeight: 0.54, plankCount: 14, hasLanternPosts: false, nightMode: false } }
    },
    relatedAssets: ['stone_canal_arch_bridge', 'timber_suspension_walkway', 'riverside_stone_stairway', 'garden_koi_pond_channel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeLatheProfile, makeFlaredRoof, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_garden', 'vermilion_shrine', 'weathered_oak'], 'cedar_garden');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.36, 0.96, 0.68);
    const plankCount = clampInt(options.plankCount, 12, 20, 16);
    const hasLanternPosts = options.hasLanternPosts !== undefined ? Boolean(options.hasLanternPosts) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, plankCount, hasLanternPosts, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cedar_garden: {
            plank: '#9C6B3F', plankAlt: '#8B5C34', beam: '#6E4726', rail: '#865831',
            stone: '#7A828E', stoneDark: '#5C636E', brass: '#D4A24C', iron: '#3A414A',
            moss: '#56A846', glow: '#FF9E2C'
        },
        vermilion_shrine: {
            plank: '#A47144', plankAlt: '#926138', beam: '#5B3920', rail: '#C93B4B',
            stone: '#838A94', stoneDark: '#59606B', brass: '#E0B254', iron: '#343B44',
            moss: '#3B8C5A', glow: '#FF9E2C'
        },
        weathered_oak: {
            plank: '#82715D', plankAlt: '#71614E', beam: '#54473A', rail: '#675849',
            stone: '#747B84', stoneDark: '#535A63', brass: '#B69A64', iron: '#3E444D',
            moss: '#4E8F49', glow: '#FFC266'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_garden;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.6, 2.45);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        bridgeW: 2.36,
        deckBaseY: 0.24,
        archH: archHeight,
        archHalfZ: 2.82,
        abutmentD: 0.72,
        thresholdD: 0.18,
        plankH: 0.068,
        stringerThick: 0.15,
        stringerX: 1.00,
        railX: 1.09,
        railH: 0.94,
        postW: 0.13,
        rRail: 0.048,
        rMidRail: 0.032,
        rStrut: 0.036,
        rPostCap: 0.072,
        rBolt: 0.018
    });

    const evalArchY = (zVal) => {
        const u = clamp(zVal / L.archHalfZ, -1, 1, 0);
        return L.deckBaseY + L.archH * Math.pow(Math.cos(u * Math.PI * 0.5), 1.35);
    };
    const evalArchSlope = (zVal) => (evalArchY(zVal + 0.02) - evalArchY(zVal - 0.02)) / 0.04;

    const matPlank = makeMat('mat_bridge_plank', 'wood_natural', {
        color: pal.plank, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
    });
    const matPlankAlt = makeMat('mat_bridge_plank_alt', 'wood_natural', {
        color: pal.plankAlt, roughness: 0.75, metalness: 0.03, weathering: 'subtle'
    });
    const matBeam = makeMat('mat_bridge_beam', 'wood_natural', {
        color: pal.beam, roughness: 0.76, metalness: 0.04, weathering: 'subtle'
    });
    const matRail = makeMat('mat_bridge_rail', 'primary_surface', {
        color: pal.rail, roughness: 0.58, metalness: 0.04, microKind: 'wood', weathering: 'subtle'
    });
    const matStone = makeMat('mat_bridge_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matStoneDark = makeMat('mat_bridge_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_bridge_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_bridge_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matMoss = makeMat('mat_bridge_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.86, metalness: 0.02, microKind: 'bark'
    });
    const matLanternGlow = makeMat('mat_bridge_lantern_glow', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_bridge_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3A2A1C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#E8C574';
        ctx.lineWidth = 3;
        ctx.strokeRect(28, 28, w - 56, h - 56);
        ctx.fillStyle = '#F5DFAA';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARCH SPAN', w * 0.5, h * 0.38, w - 76);
        ctx.font = 'bold 34px sans-serif';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('NO. 04', w * 0.5, h * 0.68, w - 76);
    }, { width: 256, height: 160, roughness: 0.36, metalness: 0.42, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_garden;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_plank) matByName.mat_bridge_plank.color.set(p.plank);
        if (matByName.mat_bridge_plank_alt) matByName.mat_bridge_plank_alt.color.set(p.plankAlt);
        if (matByName.mat_bridge_beam) matByName.mat_bridge_beam.color.set(p.beam);
        if (matByName.mat_bridge_rail) matByName.mat_bridge_rail.color.set(p.rail);
        if (matByName.mat_bridge_stone) matByName.mat_bridge_stone.color.set(p.stone);
        if (matByName.mat_bridge_stone_dark) matByName.mat_bridge_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_bridge_brass) matByName.mat_bridge_brass.color.set(p.brass);
        if (matByName.mat_bridge_iron) matByName.mat_bridge_iron.color.set(p.iron);
        if (matByName.mat_bridge_moss) matByName.mat_bridge_moss.color.set(p.moss);
        if (matByName.mat_bridge_lantern_glow) {
            setDayEmissive(matByName.mat_bridge_lantern_glow, g, 0.28);
            setNightEmissive(matByName.mat_bridge_lantern_glow, g, 1.55);
        }
    });

    // 1. Stone Abutments, Stepped Footings & Flush 6.0m Approach Thresholds
    const abutGeo = makeRoundedBox(L.bridgeW + 0.36, L.deckBaseY - 0.02, L.abutmentD, 0.024, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] });
    const plinthGeo = makeRoundedBox(L.bridgeW + 0.58, 0.11, L.abutmentD - 0.08, 0.020, { segments: 1, smoothness: smoothVal });
    const threshGeo = makeRoundedBox(L.bridgeW - 0.04, 0.055, L.thresholdD, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] });
    const grateGeo = makeRecessedPanel(0.56, 0.042, 0.13, 0.024, 0.024, 0.004, { upAxis: '+y' });

    for (const endSgn of [-1, 1]) {
        const endTag = endSgn < 0 ? 'entry' : 'exit';
        const abutZ = endSgn * (L.halfSnap - L.abutmentD * 0.5);

        const abut = markNamedPart(makeMesh(`stone_abutment_${endTag}`, abutGeo, matStone));
        abut.position.set(0, (L.deckBaseY - 0.02) * 0.5, abutZ);
        animGroup.add(abut);

        const plinth = makeMesh(`stone_footing_${endTag}`, plinthGeo, matStoneDark);
        plinth.position.set(0, 0.055, abutZ - endSgn * 0.04);
        animGroup.add(plinth);

        const thresh = markNamedPart(makeMesh(`approach_threshold_${endTag}`, threshGeo, matBeam));
        thresh.position.set(0, L.deckBaseY - 0.0275, endSgn * (L.halfSnap - L.thresholdD * 0.5));
        animGroup.add(thresh);

        const grate = markNamedPart(makeMesh(`expansion_grate_${endTag}`, grateGeo, matIron));
        grate.position.set(0, L.deckBaseY - 0.016, endSgn * (L.halfSnap - 0.28));
        animGroup.add(grate);
    }
    abutGeo.dispose(); plinthGeo.dispose(); threshGeo.dispose(); grateGeo.dispose();

    // 2. Twin Outer Arch Stringers + Center Keel Stringer (Beveled Extrude)
    const archSamples = 16;
    const outerArchPts = [];
    for (let i = 0; i <= archSamples; i++) {
        const z = -L.archHalfZ + (i / archSamples) * (L.archHalfZ * 2);
        outerArchPts.push([z, evalArchY(z) - 0.018]);
    }
    for (let i = archSamples; i >= 0; i--) {
        const z = -L.archHalfZ + (i / archSamples) * (L.archHalfZ * 2);
        const u = z / L.archHalfZ;
        const depthAtU = 0.22 + 0.09 * (1 - u * u);
        outerArchPts.push([z, Math.max(0.06, evalArchY(z) - depthAtU)]);
    }
    const stringerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerArchPts, L.stringerThick, 0.012, {
        axis: 'x', bevelSegments: 2, smoothBevel: true
    }));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const beam = markNamedPart(makeMesh(`arch_stringer_${tag}`, stringerGeo, matBeam));
        beam.position.set(sgn * L.stringerX, 0, 0);
        animGroup.add(beam);
    }
    stringerGeo.dispose();

    const keelPts = [];
    for (let i = 0; i <= archSamples; i++) {
        const z = -L.archHalfZ + (i / archSamples) * (L.archHalfZ * 2);
        keelPts.push([z, evalArchY(z) - 0.032]);
    }
    for (let i = archSamples; i >= 0; i--) {
        const z = -L.archHalfZ + (i / archSamples) * (L.archHalfZ * 2);
        const u = z / L.archHalfZ;
        keelPts.push([z, Math.max(0.07, evalArchY(z) - (0.18 + 0.06 * (1 - u * u)))]);
    }
    const keelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keelPts, 0.13, 0.010, {
        axis: 'x', bevelSegments: 2, smoothBevel: true
    }));
    const keelBeam = markNamedPart(makeMesh('arch_keel_center', keelGeo, matBeam));
    animGroup.add(keelBeam);
    keelGeo.dispose();

    // Under-deck transverse tie beams between stringers
    for (const [idx, tz] of [-1.95, -0.98, 0.0, 0.98, 1.95].entries()) {
        const ty = evalArchY(tz) - 0.16;
        makeStrutBetween(`under_transom_${idx + 1}`, [-L.stringerX, ty, tz], [L.stringerX, ty, tz], 0.048, matBeam, {
            embed: 0.03, radialSeg: 6, parent: animGroup
        });
    }

    // 3. Arched Deck Planks + Hardware Bolts
    const plankSpanZ = (L.archHalfZ - 0.08) * 2;
    const stepZ = plankSpanZ / plankCount;
    const plankD = Math.max(0.14, stepZ * 0.86);
    const plankGeo = makeRoundedBox(L.bridgeW - 0.06, L.plankH, plankD, 0.011, { segments: 1, smoothness: smoothVal });
    const boltGeo = makeRoundedBox(L.rBolt * 2, 0.018, L.rBolt * 2, 0.004, { segments: 1, smoothness: 2.5 });

    for (let i = 0; i < plankCount; i++) {
        const pz = -(L.archHalfZ - 0.08) + (i + 0.5) * stepZ;
        const py = evalArchY(pz);
        const slope = evalArchSlope(pz);
        const pitchX = -Math.atan(slope);
        const rollJitter = (rand() - 0.5) * 0.014;
        const yJitter = (rand() - 0.5) * 0.005;

        const plank = makeMesh(`deck_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matPlank : matPlankAlt);
        plank.position.set(0, py + yJitter, pz);
        plank.rotation.set(pitchX, 0, rollJitter);
        animGroup.add(plank);

        if (i % 2 === 0) {
            for (const sgn of [-1, 1]) {
                const bolt = makeMesh(`plank_bolt_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, boltGeo, matIron, false);
                bolt.position.set(sgn * L.stringerX, py + L.plankH * 0.5 + 0.003 + yJitter, pz);
                bolt.rotation.set(pitchX, 0, rollJitter);
                animGroup.add(bolt);
            }
        }
    }
    plankGeo.dispose(); boltGeo.dispose();

    // 4. Sculpted Newel Posts, Brass Collars, Finials, Curved Handrails & Balusters
    const postZList = [-2.64, -1.32, 0.0, 1.32, 2.64];
    const finialProfile = [
        [0, 0],
        [L.rPostCap, 0],
        [L.rPostCap * 1.04, 0.032],
        [L.rPostCap * 0.68, 0.064],
        [L.rPostCap * 0.84, 0.112],
        [L.rPostCap * 0.52, 0.158],
        [L.rPostCap * 0.16, 0.186],
        [0, 0.195]
    ];
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile(finialProfile, 8));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.028, 0.056, L.postW + 0.028, 0.008, { segments: 1, smoothness: 2.5 }));
    const balusterGeo = makeRoundedBox(0.056, L.railH - 0.10, 0.056, 0.009, { segments: 1, smoothness: smoothVal });

    // Lantern sub-geometries (used when hasLanternPosts is true)
    const lanternBaseGeo = makeRoundedBox(0.24, 0.044, 0.24, 0.008, { segments: 1, smoothness: smoothVal });
    const lanternCoreGeo = makeRoundedBox(0.135, 0.19, 0.135, 0.016, { segments: 1, smoothness: 2.4 });
    const lanternRoofGeo = bakeConvexEdgeHighlight(makeFlaredRoof(0.32, 0.11, 0.32, 0.024, 0.018, { ridgeAxis: 'x' }));
    const lanternCapGeo = makeLatheProfile([[0, 0], [0.032, 0], [0.026, 0.032], [0.010, 0.054], [0, 0.06]], 6);

    let plaqueHostPost = null;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.railX;

        // Continuous curved top & mid handrails
        const topRailPts = [];
        const midRailPts = [];
        for (let k = 0; k <= 12; k++) {
            const z = -2.72 + (k / 12) * 5.44;
            const yBase = evalArchY(z);
            topRailPts.push([rx, yBase + L.railH - 0.055, z]);
            midRailPts.push([rx, yBase + L.railH * 0.44, z]);
        }
        const topRailGeo = bakeConvexEdgeHighlight(makeTaperedTube(topRailPts, L.rRail, 16, 6, {
            profile: 'rect', aspect: 1.38, normalHint: [0, 1, 0], capEnds: true
        }));
        const topRail = markNamedPart(makeMesh(`handrail_top_${tag}`, topRailGeo, matRail));
        animGroup.add(topRail);
        topRailGeo.dispose();

        const midRailGeo = makeTaperedTube(midRailPts, L.rMidRail, 16, 6, {
            profile: 'rect', aspect: 1.25, normalHint: [0, 1, 0], capEnds: true
        });
        const midRail = makeMesh(`handrail_mid_${tag}`, midRailGeo, matBeam);
        animGroup.add(midRail);
        midRailGeo.dispose();

        // Newel posts + finials or lanterns
        for (const [pIdx, pz] of postZList.entries()) {
            const deckY = evalArchY(pz);
            const isApproachPost = pIdx === 0 || pIdx === postZList.length - 1;
            const postH = L.railH + (isApproachPost && hasLanternPosts ? 0.24 : 0.12);
            const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postW, 0.014, { segments: 1, smoothness: smoothVal }));
            const postY = deckY - 0.08 + postH * 0.5;
            const post = markNamedPart(makeMesh(`newel_post_${tag}_${pIdx + 1}`, postGeo, matRail));
            post.position.set(rx, postY, pz);
            animGroup.add(post);
            postGeo.dispose();

            if (sgn > 0 && pIdx === 2) plaqueHostPost = post;

            const collar = makeMesh(`post_collar_${tag}_${pIdx + 1}`, collarGeo, matBrass);
            collar.position.set(rx, deckY + 0.05, pz);
            animGroup.add(collar);

            const postTopY = deckY - 0.08 + postH;

            if (isApproachPost && hasLanternPosts) {
                const lBase = markNamedPart(makeMesh(`lantern_base_${tag}_${pIdx + 1}`, lanternBaseGeo, matBeam));
                lBase.position.set(rx, postTopY + 0.012, pz);
                animGroup.add(lBase);

                const lCore = markNamedPart(makeMesh(`lantern_core_${tag}_${pIdx + 1}`, lanternCoreGeo, matLanternGlow, false));
                lCore.position.set(rx, postTopY + 0.125, pz);
                animGroup.add(lCore);

                for (const cx of [-0.088, 0.088]) {
                    for (const cz of [-0.088, 0.088]) {
                        makeStrutBetween(
                            `lantern_muntin_${tag}_${pIdx + 1}_${cx > 0 ? 'p' : 'n'}${cz > 0 ? 'p' : 'n'}`,
                            [rx + cx, postTopY + 0.025, pz + cz],
                            [rx + cx, postTopY + 0.235, pz + cz],
                            0.014, matIron, { embed: 0.012, radialSeg: 6, parent: animGroup }
                        );
                    }
                }

                const lRoof = markNamedPart(makeMesh(`lantern_roof_${tag}_${pIdx + 1}`, lanternRoofGeo, matRail));
                lRoof.position.set(rx, postTopY + 0.225, pz);
                animGroup.add(lRoof);

                const lCap = makeMesh(`lantern_finial_${tag}_${pIdx + 1}`, lanternCapGeo, matBrass);
                lCap.position.set(rx, postTopY + 0.325, pz);
                animGroup.add(lCap);
            } else {
                const fin = makeMesh(`post_finial_${tag}_${pIdx + 1}`, finialGeo, matBrass);
                fin.position.set(rx, postTopY - 0.008, pz);
                animGroup.add(fin);
            }
        }

        // Intermediate balusters in each of the 4 bays
        for (let bIdx = 0; bIdx < postZList.length - 1; bIdx++) {
            const zA = postZList[bIdx];
            const zB = postZList[bIdx + 1];
            for (const frac of [0.34, 0.66]) {
                const bz = zA + (zB - zA) * frac;
                const bDeckY = evalArchY(bz);
                const bal = makeMesh(`baluster_${tag}_${bIdx + 1}_${frac < 0.5 ? 'a' : 'b'}`, balusterGeo, matBeam);
                bal.position.set(rx, bDeckY + (L.railH - 0.10) * 0.5 - 0.02, bz);
                animGroup.add(bal);
            }
        }

        // Structural diagonal knee braces at the bridge crest (z = 0)
        const crestY = evalArchY(0);
        makeStrutBetween(
            `crest_brace_fwd_${tag}`,
            [rx, crestY + 0.02, 0.04],
            [rx, crestY + 0.36, 0.42],
            L.rStrut, matBeam, { embed: 0.025, radialSeg: 6, parent: animGroup }
        );
        makeStrutBetween(
            `crest_brace_aft_${tag}`,
            [rx, crestY + 0.02, -0.04],
            [rx, crestY + 0.36, -0.42],
            L.rStrut, matBeam, { embed: 0.025, radialSeg: 6, parent: animGroup }
        );
    }
    finialGeo.dispose(); collarGeo.dispose(); balusterGeo.dispose();
    lanternBaseGeo.dispose(); lanternCoreGeo.dispose(); lanternRoofGeo.dispose(); lanternCapGeo.dispose();

    // 5. Hero Asymmetric Storytelling Accents: Brass Plaque + Riverside Bollard & Stepping Stone
    if (plaqueHostPost) {
        const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.036, 0.18, 0.24, 0.022, 0.014, 0.005, { upAxis: '+x' }));
        const plaqueFrame = markNamedPart(makeMesh('bridge_nameplate_frame', plaqueFrameGeo, matBrass));
        plaqueFrame.position.set(L.railX + L.postW * 0.5 + 0.010, evalArchY(0) + 0.58, 0);
        animGroup.add(plaqueFrame);
        plaqueFrameGeo.dispose();

        mountSurfaceDecal('bridge_nameplate_decal', plaqueFrame, plaqueDecalMat, [0.18, 0.12], {
            face: '+x', surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.012
        });
    }

    // Asymmetric riverside stone bollard + moss cap on +X entry flank
    const bollardGeo = makeLatheProfile([[0, 0], [0.14, 0], [0.135, 0.32], [0.11, 0.38], [0.06, 0.41], [0, 0.42]], 8);
    const bollard = markNamedPart(makeMesh('riverside_stone_bollard', bollardGeo, matStoneDark));
    bollard.position.set(L.bridgeW * 0.5 + 0.14, 0.0, -2.56);
    animGroup.add(bollard);
    bollardGeo.dispose();

    const mossGeo = makeRoundedBox(0.24, 0.08, 0.22, 0.034, { segments: 2, smoothness: 2.3 });
    const mossCluster = makeMesh('abutment_moss_tuft', mossGeo, matMoss);
    mossCluster.position.set(L.bridgeW * 0.5 + 0.16, 0.06, -2.36);
    mossCluster.rotation.set(0.06, 0.32, -0.05);
    animGroup.add(mossCluster);
    mossGeo.dispose();

    // Opposite flank wooden mooring peg on -X exit abutment
    const pegGeo = makeLatheProfile([[0, 0], [0.085, 0], [0.078, 0.30], [0.095, 0.34], [0.065, 0.39], [0, 0.40]], 8);
    const moorPeg = markNamedPart(makeMesh('mooring_wood_post', pegGeo, matBeam));
    moorPeg.position.set(-(L.bridgeW * 0.5 + 0.14), 0.0, 2.56);
    animGroup.add(moorPeg);
    pegGeo.dispose();

    // 6. Standard Modular Road/Bridge Sockets & Analytical Physics Colliders
    addSocket('entry_port', animGroup, [0, L.deckBaseY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckBaseY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    const rampPitch = Math.atan(L.archH / 2.2);
    const deckMidY = L.deckBaseY + L.archH * 0.52;
    addCollider({
        name: 'col_bridge_ramp_entry', type: 'box', parentNode: animGroup,
        center: [0, deckMidY * 0.55, -1.95], rot: [-rampPitch, 0, 0],
        halfExtents: [L.bridgeW * 0.48, 0.14, 1.10], layer: 'architecture'
    });
    addCollider({
        name: 'col_bridge_crest_span', type: 'box', parentNode: animGroup,
        center: [0, L.deckBaseY + L.archH - 0.06, 0], rot: [0, 0, 0],
        halfExtents: [L.bridgeW * 0.48, 0.14, 1.05], layer: 'architecture'
    });
    addCollider({
        name: 'col_bridge_ramp_exit', type: 'box', parentNode: animGroup,
        center: [0, deckMidY * 0.55, 1.95], rot: [rampPitch, 0, 0],
        halfExtents: [L.bridgeW * 0.48, 0.14, 1.10], layer: 'architecture'
    });
    addCollider({
        name: 'col_railing_l', type: 'box', parentNode: animGroup,
        center: [L.railX, L.deckBaseY + L.archH * 0.5 + L.railH * 0.5, 0], rot: [0, 0, 0],
        halfExtents: [0.10, L.railH * 0.52, L.archHalfZ], layer: 'architecture'
    });
    addCollider({
        name: 'col_railing_r', type: 'box', parentNode: animGroup,
        center: [-L.railX, L.deckBaseY + L.archH * 0.5 + L.railH * 0.5, 0], rot: [0, 0, 0],
        halfExtents: [0.10, L.railH * 0.52, L.archHalfZ], layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}