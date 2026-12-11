// Asset: arched_garden_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m arched garden footbridge with stone abutments, curved timber stringers,
// sweeping balustrades, optional pagoda post lanterns, and asymmetric mossy flanks.

export const meta = {
    id: 'arched_garden_bridge',
    name: 'Arched Garden Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_bridge_6m', 'walkable_arch', 'garden_crossing'],
    sceneTags: ['bridge', 'garden', 'arch', 'footbridge', 'wood', 'stone', 'modular', 'park'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vermilion_cedar', options: ['vermilion_cedar', 'mossy_limestone', 'weathered_teak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 0.72, min: 0.42, max: 1.05, step: 0.06 },
        deckWidth: { type: 'number', group: 'proportion', default: 2.30, min: 1.80, max: 2.80, step: 0.10 },
        balusterCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Vermilion Cedar Arch',
            values: { colorway: 'vermilion_cedar', accentColor: '', archHeight: 0.72, deckWidth: 2.30, balusterCount: 5, hasLanterns: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Teak Footbridge',
            values: { colorway: 'weathered_teak', accentColor: '', archHeight: 0.42, deckWidth: 1.80, balusterCount: 3, hasLanterns: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Imperial Arch',
            values: { colorway: 'vermilion_cedar', accentColor: '#D4A24C', archHeight: 1.05, deckWidth: 2.80, balusterCount: 7, hasLanterns: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern-Lit Evening',
            values: { colorway: 'vermilion_cedar', accentColor: '#FF9E2C', archHeight: 0.78, deckWidth: 2.40, balusterCount: 5, hasLanterns: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Limestone Span',
            values: { colorway: 'mossy_limestone', accentColor: '#56A846', archHeight: 0.60, deckWidth: 2.50, balusterCount: 4, hasLanterns: false, nightMode: false }
        }
    },
    relatedAssets: ['koi_pond_channel', 'stone_garden_lantern', 'wooden_park_bench', 'bamboo_garden_fence'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeBeveledExtrude, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
        makeFlaredRoof, makeSmoothBlob, makeGroundFoliageClump, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vermilion_cedar', 'mossy_limestone', 'weathered_teak'], 'vermilion_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.42, 1.05, 0.72);
    const deckWidth = clamp(options.deckWidth, 1.80, 2.80, 2.30);
    const balusterCount = clampInt(options.balusterCount, 3, 7, 5);
    const hasLanterns = options.hasLanterns !== undefined ? Boolean(options.hasLanterns) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, deckWidth, balusterCount, hasLanterns, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vermilion_cedar: {
            stone: '#7E848C', deck: '#9C6B3F', rail: '#B53832',
            darkWood: '#5E3A20', metal: '#D4A24C', moss: '#4E8F43', glow: '#FF9E2C'
        },
        mossy_limestone: {
            stone: '#8D938B', deck: '#7C7F78', rail: '#6A7168',
            darkWood: '#4F554E', metal: '#9AA89B', moss: '#56A846', glow: '#FFE082'
        },
        weathered_teak: {
            stone: '#777B82', deck: '#8C6847', rail: '#6E4726',
            darkWood: '#4A311B', metal: '#B89B62', moss: '#4A7C3F', glow: '#FFB347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.vermilion_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        approachLen: 0.66,
        spanHalf: 2.38,
        approachY: 0.24,
        archH: archHeight,
        deckW: deckWidth,
        deckHalfW: deckWidth * 0.5,
        stringerW: 0.14,
        stringerD: 0.24,
        plankThick: 0.065,
        railH: 0.86,
        midRailH: 0.44,
        newelW: 0.16,
        postW: 0.085,
        balusterCount,
        hasLanterns
    });

    const evalArchY = (z) => {
        const u = Math.min(1, Math.abs(z) / L.spanHalf);
        return L.approachY + L.archH * Math.pow(Math.max(0, 1 - u * u), 1.35);
    };
    const evalArchSlope = (z) => {
        const dz = 0.02;
        return (evalArchY(z + dz) - evalArchY(z - dz)) / (2 * dz);
    };

    const matStone = makeMat('mat_bridge_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matDeck = makeMat('mat_bridge_deck', 'wood_natural', {
        color: pal.deck, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matRail = makeMat('mat_bridge_rail', 'primary_surface', {
        color: pal.rail, roughness: 0.52, metalness: 0.05,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matDarkWood = makeMat('mat_bridge_dark_wood', 'secondary_trim', {
        color: pal.darkWood, roughness: 0.68, metalness: 0.04,
        microTexture: true, microKind: 'wood'
    });
    const matMetal = makeMat('mat_bridge_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matMoss = makeMat('mat_bridge_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.85, metalness: 0.02
    });
    const matLantern = makeMat('mat_bridge_lantern', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matMedallion = makeCanvasDecal('mat_bridge_medallion', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.fillStyle = '#3B2818';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E8C06A';
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            ctx.beginPath();
            ctx.ellipse(cx + Math.cos(ang) * w * 0.18, cy + Math.sin(ang) * w * 0.18, w * 0.09, w * 0.045, ang, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.08, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vermilion_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_stone) matByName.mat_bridge_stone.color.set(p.stone);
        if (matByName.mat_bridge_deck) matByName.mat_bridge_deck.color.set(p.deck);
        if (matByName.mat_bridge_rail) matByName.mat_bridge_rail.color.set(p.rail);
        if (matByName.mat_bridge_dark_wood) matByName.mat_bridge_dark_wood.color.set(p.darkWood);
        if (matByName.mat_bridge_metal) matByName.mat_bridge_metal.color.set(p.metal);
        if (matByName.mat_bridge_moss) matByName.mat_bridge_moss.color.set(p.moss);
        if (matByName.mat_bridge_lantern) {
            setDayEmissive(matByName.mat_bridge_lantern, g, 0.22);
            setNightEmissive(matByName.mat_bridge_lantern, g, 1.55);
        }
    });

    // 1. Stone Abutments, Approach Slabs, Recessed Drains & Expansion Joints (z strictly [-3.0, +3.0])
    const approachGeo = makeRoundedBox(L.deckW + 0.26, L.approachY, L.approachLen, 0.018, { segments: 1, smoothness: 2.4, flatAxes: ['z'] });
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, L.approachY + 0.16, L.approachLen - 0.04, 0.02, 1, 2.3));
    const drainGeo = makeRecessedPanel(0.32, 0.045, 0.18, 0.032, 0.03, 0.005, { upAxis: '+y' });
    const jointStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.12, 0.018, 0.055, 0.004, 1, 2.5));

    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'exit' : 'entry';
        const slabCenterZ = zSgn * (L.halfSnap - L.approachLen * 0.5);
        const slab = markNamedPart(makeMesh(`bridge_abutment_${zTag}`, approachGeo, matStone));
        slab.position.set(0, L.approachY * 0.5, slabCenterZ);
        animGroup.add(slab);

        const expStrip = makeMesh(`bridge_expansion_joint_${zTag}`, jointStripGeo, matMetal);
        expStrip.position.set(0, L.approachY + 0.006, zSgn * (L.halfSnap - L.approachLen + 0.035));
        animGroup.add(expStrip);

        for (const xSgn of [-1, 1]) {
            const xTag = xSgn > 0 ? 'l' : 'r';
            const cheek = makeMesh(`bridge_abutment_cheek_${zTag}_${xTag}`, cheekGeo, matStone);
            cheek.position.set(xSgn * (L.deckHalfW + 0.18), (L.approachY + 0.16) * 0.5, slabCenterZ);
            animGroup.add(cheek);
        }

        const drain = makeMesh(`bridge_approach_drain_${zTag}`, drainGeo, matMetal);
        drain.position.set(zSgn * (L.deckHalfW - 0.28), L.approachY - 0.014, zSgn * (L.halfSnap - 0.26));
        animGroup.add(drain);
    }
    approachGeo.dispose();
    cheekGeo.dispose();
    drainGeo.dispose();
    jointStripGeo.dispose();

    // 2. Sculpted Twin Arched Stringers & Central Spine Arch (makeBeveledExtrude axis:'x', u->+Z, v->+Y)
    const archPts2D = [];
    const archSamples = 18;
    for (let i = 0; i <= archSamples; i++) {
        const z = -L.spanHalf + (i / archSamples) * (L.spanHalf * 2);
        archPts2D.push([z, evalArchY(z) + 0.02]);
    }
    for (let i = archSamples; i >= 0; i--) {
        const z = -L.spanHalf + (i / archSamples) * (L.spanHalf * 2);
        const u = Math.min(1, Math.abs(z) / L.spanHalf);
        const thick = L.stringerD + 0.07 * (u * u);
        const yBot = Math.max(0.03, evalArchY(z) - thick);
        archPts2D.push([z, yBot]);
    }
    const stringerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts2D, L.stringerW, 0.014, { axis: 'x', bevelSegments: 2 }));
    const spineGeo = makeBeveledExtrude(archPts2D, L.stringerW * 0.85, 0.010, { axis: 'x', bevelSegments: 1 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stringer = markNamedPart(makeMesh(`bridge_arch_stringer_${tag}`, stringerGeo, matDarkWood));
        stringer.position.set(sgn * (L.deckHalfW - L.stringerW * 0.5), 0, 0);
        animGroup.add(stringer);
    }
    const spine = markNamedPart(makeMesh('bridge_arch_spine_center', spineGeo, matDarkWood));
    spine.position.set(0, -0.02, 0);
    animGroup.add(spine);
    stringerGeo.dispose();
    spineGeo.dispose();

    // Under-deck cross-bracing struts
    for (const bz of [-1.55, -0.78, 0, 0.78, 1.55]) {
        const by = evalArchY(bz) - L.stringerD * 0.62;
        makeStrutBetween(
            `bridge_cross_brace_${bz.toFixed(2)}`,
            [-L.deckHalfW + L.stringerW, by, bz],
            [L.deckHalfW - L.stringerW, by, bz],
            0.042, matDarkWood, { embed: 0.03, radialSeg: 6, parent: animGroup }
        );
    }

    // 3. Arched Timber Deck Planks
    const plankCount = 19;
    const plankStep = (L.spanHalf * 2 - 0.10) / plankCount;
    const plankGeo = makeRoundedBox(L.deckW - 0.04, L.plankThick, plankStep * 0.86, 0.010, 1, 2.3);
    for (let i = 0; i < plankCount; i++) {
        const pz = -L.spanHalf + 0.05 + (i + 0.5) * plankStep;
        const py = evalArchY(pz) + L.plankThick * 0.42;
        const slope = evalArchSlope(pz);
        const plank = makeMesh(`bridge_deck_plank_${i + 1}`, plankGeo, matDeck);
        plank.position.set(0, py, pz);
        plank.rotation.set(-Math.atan(slope) + (rand() - 0.5) * 0.014, (rand() - 0.5) * 0.008, (rand() - 0.5) * 0.010);
        animGroup.add(plank);
    }
    plankGeo.dispose();

    // Keystone Bosses + Circular Brass Medallion Decals on both outer stringers
    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055, 0.24, 0.24, 0.014, 1, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const boss = markNamedPart(makeMesh(`bridge_keystone_boss_${tag}`, bossGeo, matMetal));
        boss.position.set(sgn * (L.deckHalfW + 0.015), evalArchY(0) - 0.09, 0);
        animGroup.add(boss);
        mountSurfaceDecal(`bridge_keystone_medallion_${tag}`, boss, matMedallion, [0.18, 0.18], {
            face: sgn > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045
        });
    }
    bossGeo.dispose();

    // 4. Sweeping Handrails, Intermediate Balusters & Corner Newels
    const railPtsTop = [];
    const railPtsMid = [];
    const railSamples = 18;
    for (let i = 0; i <= railSamples; i++) {
        const z = -L.spanHalf + (i / railSamples) * (L.spanHalf * 2);
        const yBase = evalArchY(z);
        railPtsTop.push([0, yBase + L.railH, z]);
        railPtsMid.push([0, yBase + L.midRailH, z]);
    }
    const topRailGeo = makeTaperedTube(railPtsTop, 0.058, 18, 8, { profile: 'd_trim', aspect: 0.85, normalHint: [0, 1, 0] });
    const midRailGeo = makeTaperedTube(railPtsMid, 0.036, 16, 6, { profile: 'rect', aspect: 0.8, normalHint: [0, 1, 0] });

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.railH + 0.04, L.postW, 0.014, 1, 2.4));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.036, 0.06, L.postW + 0.036, 0.008, 1, 2.5));
    const newelH = L.railH + 0.24;
    const newelShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.newelW, newelH, L.newelW, 0.020, 1, 2.4));
    const newelBaseGeo = makeRoundedBox(L.newelW + 0.07, 0.12, L.newelW + 0.07, 0.016, 1, 2.3);
    const finialGeo = makeLatheProfile([
        [0, 0], [0.068, 0], [0.068, 0.025], [0.045, 0.045],
        [0.064, 0.095], [0.052, 0.145], [0.018, 0.185], [0, 0.205]
    ], 10);

    // Optional Pagoda Lantern shared geometries
    const lanternBaseGeo = makeRoundedBox(0.22, 0.055, 0.22, 0.010, 1, 2.4);
    const lanternCoreGeo = makeRoundedBox(0.145, 0.19, 0.145, 0.018, 1, 2.5);
    const lanternRoofGeo = makeFlaredRoof(0.32, 0.11, 0.32, 0.032, 0.025, { ridgeAxis: 'x' });
    const lanternSpireGeo = makeLatheProfile([[0, 0], [0.035, 0], [0.022, 0.04], [0, 0.085]], 8);
    const stepBeaconGeo = makeRoundedBox(0.06, 0.036, 0.10, 0.008, 1, 2.5);

    for (const xSgn of [-1, 1]) {
        const xTag = xSgn > 0 ? 'l' : 'r';
        const railX = xSgn * (L.deckHalfW - 0.04);

        const topRail = markNamedPart(makeMesh(`bridge_handrail_top_${xTag}`, topRailGeo, matRail));
        topRail.position.set(railX, 0, 0);
        animGroup.add(topRail);

        const midRail = makeMesh(`bridge_handrail_mid_${xTag}`, midRailGeo, matRail);
        midRail.position.set(railX, 0, 0);
        animGroup.add(midRail);

        // Intermediate Baluster Posts
        for (let i = 0; i < L.balusterCount; i++) {
            const frac = (i + 1) / (L.balusterCount + 1);
            const pz = -L.spanHalf + 0.16 + frac * (L.spanHalf * 2 - 0.32);
            const py = evalArchY(pz);
            const post = makeMesh(`bridge_baluster_${xTag}_${i + 1}`, postGeo, matRail);
            post.position.set(railX, py + L.railH * 0.5 - 0.02, pz);
            animGroup.add(post);

            const collar = makeMesh(`bridge_baluster_collar_${xTag}_${i + 1}`, collarGeo, matMetal);
            collar.position.set(railX, py + 0.03, pz);
            animGroup.add(collar);
        }

        // Crown Deck Guide Beacon
        const beacon = makeMesh(`bridge_crown_beacon_${xTag}`, stepBeaconGeo, matLantern, false);
        beacon.position.set(xSgn * (L.deckHalfW - 0.14), evalArchY(0) + L.plankThick + 0.012, 0);
        animGroup.add(beacon);

        // Corner Newel Posts + Finials or Pagoda Lanterns
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'exit' : 'entry';
            const nz = zSgn * L.spanHalf;
            const ny = L.approachY;

            const nBase = makeMesh(`bridge_newel_base_${zTag}_${xTag}`, newelBaseGeo, matStone);
            nBase.position.set(railX, ny + 0.045, nz);
            animGroup.add(nBase);

            const nShaft = markNamedPart(makeMesh(`bridge_newel_post_${zTag}_${xTag}`, newelShaftGeo, matRail));
            nShaft.position.set(railX, ny + newelH * 0.5 + 0.02, nz);
            animGroup.add(nShaft);

            const topY = ny + newelH + 0.02;
            if (L.hasLanterns) {
                const lBase = makeMesh(`bridge_lantern_base_${zTag}_${xTag}`, lanternBaseGeo, matDarkWood);
                lBase.position.set(railX, topY + 0.02, nz);
                animGroup.add(lBase);

                const lCore = markNamedPart(makeMesh(`bridge_lantern_core_${zTag}_${xTag}`, lanternCoreGeo, matLantern, false));
                lCore.position.set(railX, topY + 0.14, nz);
                animGroup.add(lCore);

                for (const [cx, cz] of [[-0.072, -0.072], [0.072, -0.072], [-0.072, 0.072], [0.072, 0.072]]) {
                    makeStrutBetween(
                        `bridge_lantern_muntin_${zTag}_${xTag}_${cx > 0 ? 'p' : 'n'}_${cz > 0 ? 'p' : 'n'}`,
                        [railX + cx, topY + 0.035, nz + cz],
                        [railX + cx, topY + 0.245, nz + cz],
                        0.011, matDarkWood, { embed: 0.01, radialSeg: 5, parent: animGroup }
                    );
                }

                const lRoof = makeMesh(`bridge_lantern_roof_${zTag}_${xTag}`, lanternRoofGeo, matDarkWood);
                lRoof.position.set(railX, topY + 0.24, nz);
                animGroup.add(lRoof);

                const lSpire = makeMesh(`bridge_lantern_spire_${zTag}_${xTag}`, lanternSpireGeo, matMetal);
                lSpire.position.set(railX, topY + 0.355, nz);
                animGroup.add(lSpire);
            } else {
                const finial = makeMesh(`bridge_newel_finial_${zTag}_${xTag}`, finialGeo, matMetal);
                finial.position.set(railX, topY - 0.01, nz);
                animGroup.add(finial);
            }
        }
    }
    topRailGeo.dispose();
    midRailGeo.dispose();
    postGeo.dispose();
    collarGeo.dispose();
    newelShaftGeo.dispose();
    newelBaseGeo.dispose();
    finialGeo.dispose();
    lanternBaseGeo.dispose();
    lanternCoreGeo.dispose();
    lanternRoofGeo.dispose();
    lanternSpireGeo.dispose();
    stepBeaconGeo.dispose();

    // 5. Asymmetric Organic Garden Accents (strictly inside z in [-2.94, +2.94])
    const rockGeoA = makeSmoothBlob(0.24, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.2, scaleX: 1.15, scaleY: 0.65, scaleZ: 1.0, seed: 11 });
    const rockA = markNamedPart(makeMesh('bridge_garden_boulder_l', rockGeoA, matStone));
    rockA.position.set(L.deckHalfW + 0.26, 0.11, -2.56);
    rockA.rotation.set(0.06, 0.45, -0.05);
    animGroup.add(rockA);
    rockGeoA.dispose();

    const rockGeoB = makeSmoothBlob(0.19, { wSeg: 10, hSeg: 8, amp: 0.18, freq: 2.5, scaleX: 1.05, scaleY: 0.60, scaleZ: 1.2, seed: 29 });
    const rockB = makeMesh('bridge_garden_boulder_r', rockGeoB, matStone);
    rockB.position.set(-(L.deckHalfW + 0.24), 0.09, 2.58);
    rockB.rotation.set(-0.04, -0.72, 0.06);
    animGroup.add(rockB);
    rockGeoB.dispose();

    const tuftL = makeGroundFoliageClump('bridge_moss_tuft_l', matMoss, { blades: 7, width: 0.22, height: 0.26, tiltDeg: 22 });
    tuftL.position.set(L.deckHalfW + 0.34, 0.02, -2.38);
    animGroup.add(tuftL);

    const tuftR = makeGroundFoliageClump('bridge_moss_tuft_r', matMoss, { blades: 6, width: 0.20, height: 0.22, tiltDeg: 25 });
    tuftR.position.set(-(L.deckHalfW + 0.32), 0.02, 2.40);
    tuftR.rotation.y = 1.1;
    animGroup.add(tuftR);

    // 6. Standard Modular Port Sockets & Analytical Physics Colliders
    addSocket('entry_port', animGroup, [0, L.approachY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.approachY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_bridge_approach_entry', type: 'box', parentNode: animGroup,
        center: [0, L.approachY * 0.5, -(L.halfSnap - L.approachLen * 0.5)],
        halfExtents: [L.deckHalfW + 0.20, L.approachY * 0.5, L.approachLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_bridge_approach_exit', type: 'box', parentNode: animGroup,
        center: [0, L.approachY * 0.5, L.halfSnap - L.approachLen * 0.5],
        halfExtents: [L.deckHalfW + 0.20, L.approachY * 0.5, L.approachLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_bridge_arch_span', type: 'box', parentNode: animGroup,
        center: [0, (L.approachY + L.archH + L.railH) * 0.5, 0],
        halfExtents: [L.deckHalfW + 0.08, (L.approachY + L.archH + L.railH) * 0.5, L.spanHalf],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}