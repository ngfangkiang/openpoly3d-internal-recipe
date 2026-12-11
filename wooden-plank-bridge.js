// Asset: wooden_plank_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6m arched timber plank bridge with stone abutments, trestle bents, handrails, and optional lantern posts.

export const meta = {
    id: 'wooden_plank_bridge',
    name: 'Wooden Plank Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'bridge_span'],
    sceneTags: ['bridge', 'wooden', 'plank', 'timber', 'crossing', 'modular', 'river', 'rustic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'weathered_pine', 'redwood_alpine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 0.28, min: 0.08, max: 0.44, step: 0.06 },
        plankCount: { type: 'number', group: 'structure', default: 14, min: 10, max: 18, step: 2 },
        hasLanternPosts: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Warm Oak Crossing', values: { colorway: 'warm_oak', accentColor: '', archHeight: 0.28, plankCount: 14, hasLanternPosts: true, nightMode: false } },
        compact_min: { label: 'Low Flat Footbridge', values: { colorway: 'weathered_pine', accentColor: '', archHeight: 0.08, plankCount: 10, hasLanternPosts: false, nightMode: false } },
        grand_max: { label: 'High Redwood Span', values: { colorway: 'redwood_alpine', accentColor: '', archHeight: 0.44, plankCount: 18, hasLanternPosts: true, nightMode: false } },
        night_or_state: { label: 'Lantern-Lit Night', values: { colorway: 'warm_oak', accentColor: '#FF9E2C', archHeight: 0.26, plankCount: 14, hasLanternPosts: true, nightMode: true } },
        alt_silhouette: { label: 'Open Alpine Arch', values: { colorway: 'redwood_alpine', accentColor: '#00E5FF', archHeight: 0.32, plankCount: 12, hasLanternPosts: false, nightMode: false } }
    },
    relatedAssets: ['stone_arch_footbridge', 'river_dock_pier', 'timber_watchtower', 'wooden_supply_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeLatheProfile,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'weathered_pine', 'redwood_alpine'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.08, 0.44, 0.28);
    const plankCount = clampInt(options.plankCount, 10, 18, 14);
    const hasLanternPosts = options.hasLanternPosts !== undefined ? Boolean(options.hasLanternPosts) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, plankCount, hasLanternPosts, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_oak: { woodMain: '#9C6B3F', woodAlt: '#8A5B34', woodDark: '#623E20', stone: '#7A828E', stoneCap: '#8F96A2', iron: '#3A414A', brass: '#D4A24C', rope: '#C9A878', glow: '#FF9E2C' },
        weathered_pine: { woodMain: '#8E7D6A', woodAlt: '#7C6D5C', woodDark: '#554A3E', stone: '#6E757E', stoneCap: '#858C95', iron: '#434B54', brass: '#C09A58', rope: '#B8A88E', glow: '#FFB84D' },
        redwood_alpine: { woodMain: '#995238', woodAlt: '#84442E', woodDark: '#582B1D', stone: '#737985', stoneCap: '#8A909C', iron: '#343A42', brass: '#DCAA48', rope: '#D1B384', glow: '#FF8A3D' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        deckW: 3.2,
        halfDeckW: 1.6,
        endDeckY: 0.56,
        archH: archHeight,
        plankThick: 0.075,
        plankGap: 0.032,
        railH: 0.92,
        rBolt: 0.022,
        rPile: 0.115,
        rPost: 0.075,
        rRope: 0.028,
        abutD: 0.68,
        abutH: 0.50,
        stringerX: 1.18,
        railX: 1.48,
        plankCount,
        hasLanternPosts
    });

    const evalDeckY = (z) => {
        const u = Math.max(-1, Math.min(1, z / L.halfSnap));
        return L.endDeckY + L.archH * Math.cos(u * Math.PI * 0.5);
    };
    const evalDeckSlopeX = (z) => {
        const u = Math.max(-1, Math.min(1, z / L.halfSnap));
        const dyDz = -L.archH * (Math.PI / (2 * L.halfSnap)) * Math.sin(u * Math.PI * 0.5);
        return -Math.atan(dyDz);
    };

    const matStone = makeMat('mat_bridge_stone', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone' });
    const matStoneCap = makeMat('mat_bridge_stone_cap', 'stone_mineral', { color: pal.stoneCap, roughness: 0.86, metalness: 0.03, microTexture: true, microKind: 'stone' });
    const matWoodMain = makeMat('mat_bridge_wood_main', 'wood_natural', { color: pal.woodMain, roughness: 0.74, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset });
    const matWoodAlt = makeMat('mat_bridge_wood_alt', 'wood_natural', { color: pal.woodAlt, roughness: 0.76, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset });
    const matWoodDark = makeMat('mat_bridge_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.03, microTexture: true, microKind: 'bark', weathering: roleProfile.weatheringPreset });
    const matRope = makeMat('mat_bridge_rope', 'cloth_accent', { color: pal.rope, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'woven_basket' });
    const matIron = makeMat('mat_bridge_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_bridge_brass', 'secondary_trim', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matGlass = makeMat('mat_bridge_glass', 'glass_clear', { color: '#DCEEF8', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide });
    const matGlow = makeMat('mat_bridge_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const signDecalMat = makeCanvasDecal('mat_bridge_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#4B2E18';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RIVER SPAN', w * 0.5, h * 0.36, w - 44);
        ctx.fillStyle = '#E6C27A';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('6M TIMBER', w * 0.5, h * 0.68, w - 44);
    }, { width: 256, height: 128, roughness: 0.68, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_wood_main) matByName.mat_bridge_wood_main.color.set(p.woodMain);
        if (matByName.mat_bridge_wood_alt) matByName.mat_bridge_wood_alt.color.set(p.woodAlt);
        if (matByName.mat_bridge_wood_dark) matByName.mat_bridge_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bridge_stone) matByName.mat_bridge_stone.color.set(p.stone);
        if (matByName.mat_bridge_stone_cap) matByName.mat_bridge_stone_cap.color.set(p.stoneCap);
        if (matByName.mat_bridge_iron) matByName.mat_bridge_iron.color.set(p.iron);
        if (matByName.mat_bridge_brass) matByName.mat_bridge_brass.color.set(p.brass);
        if (matByName.mat_bridge_rope) matByName.mat_bridge_rope.color.set(p.rope);
        if (matByName.mat_bridge_glow) {
            matByName.mat_bridge_glow.color.set(g);
            setDayEmissive(matByName.mat_bridge_glow, g, 0.25);
            setNightEmissive(matByName.mat_bridge_glow, g, 1.55);
        }
    });

    const deckGroup = makeGroup('bridge_deck_group');
    const railGroupL = makeGroup('bridge_rail_l_group');
    const railGroupR = makeGroup('bridge_rail_r_group');
    animGroup.add(deckGroup, railGroupL, railGroupR);

    // 1. Stone Abutments & Flush Threshold Ledges (z = +-3.000m)
    const abutGeo = makeRoundedBox(L.deckW + 0.24, L.abutH, L.abutD, 0.022, { segments: 1, smoothness: 2.4, flatAxes: ['z'] });
    const capGeo = makeRoundedBox(L.deckW + 0.32, 0.08, L.abutD - 0.06, 0.016, { segments: 1, smoothness: 2.5 });
    const threshGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.16, 0.022, 0.12, 0.006, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }));
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'entry' : 'exit';
        const abutZ = sgn * (L.halfSnap - L.abutD * 0.5);
        const abut = markNamedPart(makeMesh(`stone_abutment_${tag}`, abutGeo, matStone));
        abut.position.set(0, L.abutH * 0.5, abutZ);
        deckGroup.add(abut);

        const cap = makeMesh(`stone_abutment_cap_${tag}`, capGeo, matStoneCap);
        cap.position.set(0, L.abutH + 0.02, abutZ - sgn * 0.03);
        deckGroup.add(cap);

        const thresh = markNamedPart(makeMesh(`threshold_strip_${tag}`, threshGeo, matIron));
        thresh.position.set(0, L.endDeckY + 0.011, sgn * (L.halfSnap - 0.06));
        deckGroup.add(thresh);
    }
    abutGeo.dispose(); capGeo.dispose(); threshGeo.dispose();

    // 2. Arched Main Timber Stringer Girders (CCW 2D profile extruded along X)
    const girderPts = [];
    const segs = 10;
    const halfSpan = L.halfSnap - 0.014;
    for (let i = 0; i <= segs; i++) {
        const u = -halfSpan + (i / segs) * (halfSpan * 2);
        const topY = evalDeckY(u) - 0.028;
        const archLift = Math.cos((u / L.halfSnap) * Math.PI * 0.5);
        const botY = Math.max(0.14, topY - (0.36 - 0.10 * archLift));
        girderPts.push([u, botY]);
    }
    for (let i = segs; i >= 0; i--) {
        const u = -halfSpan + (i / segs) * (halfSpan * 2);
        const topY = evalDeckY(u) - 0.028;
        girderPts.push([u, topY]);
    }
    const girderGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(girderPts, 0.18, 0.014, { axis: 'x', bevelSegments: 1, creaseDeg: 38 }));
    for (const gx of [-L.stringerX, 0, L.stringerX]) {
        const tag = gx < 0 ? 'r' : gx > 0 ? 'l' : 'c';
        const girder = markNamedPart(makeMesh(`arch_stringer_${tag}`, girderGeo, matWoodDark));
        girder.position.set(gx, 0, 0);
        deckGroup.add(girder);
    }
    girderGeo.dispose();

    // 3. Timber Trestle Pile Bents & Cross-Bracing (grounded at y = 0)
    const footingGeo = makeLatheProfile([[0, 0], [0.19, 0], [0.17, 0.16], [0.14, 0.22], [0, 0.22]], 8);
    for (const bz of [-1.42, 1.42]) {
        const bTag = bz < 0 ? 'n' : 's';
        const topY = evalDeckY(bz) - 0.12;
        const capBeamY = topY - 0.08;
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.stringerX;
            const footing = makeMesh(`pile_footing_${bTag}_${side}`, footingGeo, matStone);
            footing.position.set(px, 0, bz);
            deckGroup.add(footing);

            const pileGeo = makeLatheProfile([[0, 0], [L.rPile, 0], [L.rPile * 0.94, topY], [0, topY]], 8);
            const pile = markNamedPart(makeMesh(`trestle_pile_${bTag}_${side}`, pileGeo, matWoodDark));
            pile.position.set(px, 0.08, bz);
            deckGroup.add(pile);
        }
        const crossBeam = makeMesh(`trestle_cap_${bTag}`, makeRoundedBox(L.stringerX * 2 + 0.42, 0.14, 0.16, 0.014, 1, 2.5), matWoodDark);
        crossBeam.position.set(0, capBeamY, bz);
        deckGroup.add(crossBeam);

        const braceA = makeStrutBetween(`trestle_xbrace_a_${bTag}`, [-L.stringerX, 0.20, bz], [L.stringerX, capBeamY - 0.04, bz], 0.045, matWoodAlt, { embed: 0.04, radialSeg: 6, parent: deckGroup });
        const braceB = makeStrutBetween(`trestle_xbrace_b_${bTag}`, [L.stringerX, 0.20, bz], [-L.stringerX, capBeamY - 0.04, bz], 0.045, matWoodAlt, { embed: 0.04, radialSeg: 6, parent: deckGroup });
        if (braceA && braceB) {
            braceA.position.z += 0.018;
            braceB.position.z -= 0.018;
        }
    }
    footingGeo.dispose();

    // 4. Sculpted Wooden Deck Planks & Forged Iron Bolts
    const usableSpan = L.snap - 0.28;
    const pitchZ = usableSpan / L.plankCount;
    const plankD = Math.max(0.18, pitchZ - L.plankGap);
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.15, 0.022, 6);

    for (let i = 0; i < L.plankCount; i++) {
        const pz = -usableSpan * 0.5 + (i + 0.5) * pitchZ;
        const py = evalDeckY(pz);
        const slopeX = evalDeckSlopeX(pz);
        const wJitter = (rand() - 0.5) * 0.06;
        const yJitter = (rand() - 0.5) * 0.008;
        const tiltZ = (rand() - 0.5) * 0.018;
        const pMat = i % 2 === 0 ? matWoodMain : matWoodAlt;
        const pGeo = makeRoundedBox(L.deckW + wJitter, L.plankThick, plankD, 0.014, 1, 2.3);
        const plank = makeMesh(`deck_plank_${i + 1}`, pGeo, pMat);
        plank.position.set((rand() - 0.5) * 0.02, py + yJitter, pz);
        plank.rotation.set(slopeX, (rand() - 0.5) * 0.012, tiltZ);
        deckGroup.add(plank);

        for (const sgn of [-1, 1]) {
            const bolt = makeMesh(`plank_bolt_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, boltGeo, matIron, false);
            bolt.position.set(sgn * L.stringerX, py + L.plankThick * 0.5 + yJitter + 0.004, pz);
            bolt.rotation.x = slopeX;
            deckGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 5. Arched Wheel-Guard Curbs, Handrails, Balustrade Posts & Knee Braces
    const buildArchCurve = (xPos, yOff, count = 12) => {
        const pts = [];
        for (let i = 0; i <= count; i++) {
            const z = -L.halfSnap + (i / count) * L.snap;
            pts.push([xPos, evalDeckY(z) + yOff, z]);
        }
        return pts;
    };

    const postZList = [-2.62, -1.32, 0.0, 1.32, 2.62];
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2, L.railH + 0.14, L.rPost * 2, 0.014, 1, 2.5));
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.14, 0.07, 0.008, 1, 2.6));
    const studGeo = makeRoundedBox(0.06, 0.024, 0.06, 0.006, 1, 2.6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const targetRailGroup = sgn > 0 ? railGroupL : railGroupR;

        const curbPts = buildArchCurve(sgn * (L.halfDeckW - 0.14), 0.085, 12);
        const curbGeo = makeTaperedTube(curbPts, 0.085, 14, 4, { profile: 'rect', aspect: 0.72, normalHint: [0, 1, 0], capEnds: true });
        const curb = markNamedPart(makeMesh(`wheel_curb_${tag}`, curbGeo, matWoodDark));
        deckGroup.add(curb);

        const topRailPts = buildArchCurve(sgn * L.railX, L.railH, 12);
        const topRailGeo = bakeConvexEdgeHighlight(makeTaperedTube(topRailPts, 0.065, 14, 4, { profile: 'rect', aspect: 0.68, normalHint: [0, 1, 0], capEnds: true }));
        const topRail = markNamedPart(makeMesh(`handrail_top_${tag}`, topRailGeo, matWoodMain));
        targetRailGroup.add(topRail);

        const midRailPts = buildArchCurve(sgn * L.railX, L.railH * 0.52, 12);
        const midRailGeo = makeTaperedTube(midRailPts, 0.045, 14, 4, { profile: 'rect', aspect: 0.62, normalHint: [0, 1, 0], capEnds: true });
        const midRail = makeMesh(`handrail_mid_${tag}`, midRailGeo, matWoodAlt);
        targetRailGroup.add(midRail);

        for (let pi = 0; pi < postZList.length; pi++) {
            const pz = postZList[pi];
            const py = evalDeckY(pz);
            const isCorner = pi === 0 || pi === postZList.length - 1;

            if (!isCorner || !L.hasLanternPosts) {
                const post = makeMesh(`rail_post_${tag}_${pi + 1}`, postGeo, matWoodDark);
                post.position.set(sgn * L.railX, py + L.railH * 0.5 - 0.03, pz);
                targetRailGroup.add(post);
            }

            const strap = makeMesh(`curb_iron_strap_${tag}_${pi + 1}`, strapGeo, matIron);
            strap.position.set(sgn * (L.halfDeckW - 0.14), py + 0.09, pz);
            deckGroup.add(strap);

            makeStrutBetween(
                `knee_brace_${tag}_${pi + 1}`,
                [sgn * (L.railX + 0.03), py + 0.42, pz],
                [sgn * (L.stringerX + 0.06), py - 0.24, pz],
                0.036, matWoodAlt, { embed: 0.035, radialSeg: 6, parent: targetRailGroup }
            );
        }

        for (const sz of [-1.95, 0, 1.95]) {
            const stud = makeMesh(`curb_reflector_${tag}_${sz}`, studGeo, matGlow, false);
            stud.position.set(sgn * (L.halfDeckW - 0.25), evalDeckY(sz) + 0.055, sz);
            deckGroup.add(stud);
        }
    }
    postGeo.dispose(); strapGeo.dispose(); studGeo.dispose();

    // 6. Optional Corner King-Posts & Hanging Brass Lanterns
    if (L.hasLanternPosts) {
        const kingPostH = L.railH + 0.92;
        const kingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19, kingPostH, 0.19, 0.018, 1, 2.4));
        const finialGeo = makeLatheProfile([[0, 0], [0.125, 0], [0.115, 0.04], [0.055, 0.12], [0, 0.16]], 8);
        const collarGeo = makeRoundedBox(0.22, 0.055, 0.22, 0.010, 1, 2.6);
        const lanternCapGeo = makeLatheProfile([[0, 0], [0.12, 0], [0.09, 0.05], [0.03, 0.09], [0, 0.11]], 6);
        const lanternBaseGeo = makeLatheProfile([[0, 0], [0.075, 0], [0.095, 0.035], [0, 0.035]], 6);
        const lanternGlassGeo = new THREE.CylinderGeometry(0.088, 0.072, 0.16, 6);
        const lanternCoreGeo = new THREE.CylinderGeometry(0.044, 0.038, 0.11, 6);

        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const targetRailGroup = sgn > 0 ? railGroupL : railGroupR;
            for (const endSgn of [-1, 1]) {
                const eTag = endSgn < 0 ? 'entry' : 'exit';
                const kz = endSgn * 2.62;
                const ky = evalDeckY(kz);
                const kx = sgn * L.railX;

                const kp = markNamedPart(makeMesh(`lantern_kingpost_${eTag}_${side}`, kingGeo, matWoodDark));
                kp.position.set(kx, ky + kingPostH * 0.5 - 0.10, kz);
                targetRailGroup.add(kp);

                const collar = makeMesh(`kingpost_collar_${eTag}_${side}`, collarGeo, matBrass);
                collar.position.set(kx, ky + kingPostH - 0.18, kz);
                targetRailGroup.add(collar);

                const finial = makeMesh(`kingpost_finial_${eTag}_${side}`, finialGeo, matWoodMain);
                finial.position.set(kx, ky + kingPostH - 0.10, kz);
                targetRailGroup.add(finial);

                const armY = ky + kingPostH - 0.24;
                const lX = kx - sgn * 0.28;
                const bracketPts = [[kx - sgn * 0.06, armY - 0.16, kz], [kx - sgn * 0.18, armY - 0.02, kz], [lX, armY, kz], [lX, armY - 0.06, kz]];
                const bracket = makeMesh(`lantern_bracket_${eTag}_${side}`, makeTaperedTube(bracketPts, 0.018, 10, 6, { capEnds: true }), matIron);
                targetRailGroup.add(bracket);

                const cap = makeMesh(`lantern_cap_${eTag}_${side}`, lanternCapGeo, matBrass);
                cap.position.set(lX, armY - 0.14, kz);
                targetRailGroup.add(cap);

                const glass = makeMesh(`lantern_glass_${eTag}_${side}`, lanternGlassGeo, matGlass, false);
                glass.position.set(lX, armY - 0.22, kz);
                targetRailGroup.add(glass);

                const core = markNamedPart(makeMesh(`lantern_core_${eTag}_${side}`, lanternCoreGeo, matGlow, false));
                core.position.set(lX, armY - 0.22, kz);
                targetRailGroup.add(core);

                const base = makeMesh(`lantern_base_${eTag}_${side}`, lanternBaseGeo, matBrass);
                base.position.set(lX, armY - 0.335, kz);
                targetRailGroup.add(base);
            }
        }
        kingGeo.dispose(); finialGeo.dispose(); collarGeo.dispose();
        lanternCapGeo.dispose(); lanternBaseGeo.dispose(); lanternGlassGeo.dispose(); lanternCoreGeo.dispose();
    }

    // 7. Asymmetric Hero Details: Mooring Bollard + Coiled Rope (Left Entry) & Carved Trail Plaque (Right Exit)
    const bolZ = -2.18;
    const bolY = evalDeckY(bolZ);
    const bollardGeo = makeLatheProfile([[0, 0], [0.11, 0], [0.095, 0.26], [0.115, 0.30], [0.105, 0.35], [0, 0.36]], 8);
    const bollard = markNamedPart(makeMesh('mooring_bollard_l', bollardGeo, matWoodDark));
    bollard.position.set(L.halfDeckW - 0.34, bolY + 0.02, bolZ);
    deckGroup.add(bollard);

    const ropePts = [];
    for (let i = 0; i <= 28; i++) {
        const t = i / 28;
        const ang = t * Math.PI * 5.0;
        const rr = 0.118 + t * 0.012;
        ropePts.push([L.halfDeckW - 0.34 + Math.cos(ang) * rr, bolY + 0.07 + t * 0.16, bolZ + Math.sin(ang) * rr]);
    }
    const ropeCoil = markNamedPart(makeMesh('mooring_rope_coil_l', makeTaperedTube(ropePts, L.rRope, 28, 6, { capEnds: true }), matRope));
    deckGroup.add(ropeCoil);

    const signBoard = markNamedPart(makeMesh('bridge_name_plaque_r', makeRoundedBox(0.56, 0.28, 0.045, 0.010, 1, 2.5), matWoodDark));
    signBoard.position.set(-L.railX + 0.16, evalDeckY(2.62) + L.railH * 0.72, 2.74);
    railGroupR.add(signBoard);
    mountSurfaceDecal('bridge_plaque_decal', signBoard, signDecalMat, [0.50, 0.24], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    // 8. Modular Road Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.endDeckY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.endDeckY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider(deckGroup, { name: 'col_bridge_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(railGroupL, { name: 'col_bridge_rail_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(railGroupR, { name: 'col_bridge_rail_r', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}