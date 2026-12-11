// Asset: arched_wood_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m arched timber footbridge with stone abutments, curved stringers, balustrades, and optional lantern posts.
// Grid-locked (6.000m Z span), static_diorama rigClass, 4-view studio polish.

export const meta = {
    id: 'arched_wood_bridge',
    name: 'Arched Wood Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_bridge_6m', 'walkable_arch', 'tiling_surface'],
    sceneTags: ['bridge', 'wood', 'arched', 'timber', 'footbridge', 'modular', 'river'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_cedar', options: ['warm_cedar', 'crimson_torii', 'weathered_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 0.55, min: 0.35, max: 0.80, step: 0.05 },
        plankCount: { type: 'number', group: 'structure', default: 14, min: 10, max: 18, step: 2 },
        hasLanternPosts: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Warm Cedar Arch', values: { colorway: 'warm_cedar', accentColor: '', archHeight: 0.55, plankCount: 14, hasLanternPosts: true, nightMode: false } },
        compact_min: { label: 'Low Rustic Crossing', values: { colorway: 'weathered_oak', accentColor: '', archHeight: 0.35, plankCount: 10, hasLanternPosts: false, nightMode: false } },
        grand_max: { label: 'Grand Crimson Span', values: { colorway: 'crimson_torii', accentColor: '', archHeight: 0.80, plankCount: 18, hasLanternPosts: true, nightMode: false } },
        night_or_state: { label: 'Lanternlit Night Span', values: { colorway: 'crimson_torii', accentColor: '#FF9E2C', archHeight: 0.60, plankCount: 14, hasLanternPosts: true, nightMode: true } },
        alt_silhouette: { label: 'Open Oak Footbridge', values: { colorway: 'weathered_oak', accentColor: '#00E5FF', archHeight: 0.45, plankCount: 12, hasLanternPosts: false, nightMode: false } }
    },
    relatedAssets: ['stone_arch_viaduct', 'wooden_river_pier', 'canal_stone_embankment', 'covered_timber_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeRecessedPanel, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_cedar', 'crimson_torii', 'weathered_oak'], 'warm_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.35, 0.80, 0.55);
    const plankCount = clampInt(options.plankCount, 10, 18, 14);
    const hasLanternPosts = options.hasLanternPosts !== undefined ? Boolean(options.hasLanternPosts) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, plankCount, hasLanternPosts, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'road_track_bridge', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_cedar: { plank: '#9C6B3F', timber: '#6E4726', trim: '#B37A48', stone: '#7A828E', stoneDark: '#5B626D', metal: '#D4A24C', iron: '#3A414A', glow: '#FF9E2C' },
        crimson_torii: { plank: '#A8794C', timber: '#52321E', trim: '#C93B4B', stone: '#848B96', stoneDark: '#5A616C', metal: '#D8A94E', iron: '#343A42', glow: '#FF9E2C' },
        weathered_oak: { plank: '#856B52', timber: '#4F4033', trim: '#6D5B4B', stone: '#6E757E', stoneDark: '#4D535B', metal: '#9AA4B0', iron: '#363C44', glow: '#66E0FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        abutmentD: 0.62,
        abutmentW: 3.68,
        deckW: 3.16,
        deckEndY: 0.22,
        archH: archHeight,
        archHalfSpan: 2.52,
        beamDepth: 0.28,
        plankThick: 0.068,
        railH: 0.88,
        railX: 1.48,
        postW: 0.13,
        lanternAddH: 0.54,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const evalArchY = (z) => {
        const t = Math.max(-1, Math.min(1, z / L.archHalfSpan));
        return L.deckEndY + L.archH * (1 - t * t);
    };
    const evalArchSlopeX = (z) => {
        const clampedZ = Math.max(-L.archHalfSpan, Math.min(L.archHalfSpan, z));
        const dydz = (-2 * L.archH * clampedZ) / (L.archHalfSpan * L.archHalfSpan);
        return -Math.atan(dydz);
    };

    const matPlank = makeMat('mat_bridge_plank', 'wood_natural', {
        color: pal.plank, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matTimber = makeMat('mat_bridge_timber', 'secondary_trim', {
        color: pal.timber, roughness: 0.68, metalness: 0.04,
        microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_bridge_trim', 'primary_surface', {
        color: pal.trim, roughness: 0.46, metalness: 0.05,
        microTexture: true, microKind: 'wood'
    });
    const matStone = makeMat('mat_bridge_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStoneDark = makeMat('mat_bridge_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone'
    });
    const matBrass = makeMat('mat_bridge_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_bridge_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlass = makeMat('mat_bridge_lantern_glass', 'glass_clear', {
        color: '#FFF4DC', roughness: 0.12, metalness: 0.08,
        transparent: true, opacity: 0.44, depthWrite: false
    });
    const matGlow = makeMat('mat_bridge_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matRope = makeMat('mat_bridge_rope', 'cloth_accent', {
        color: '#C7A97B', roughness: 0.84, metalness: 0.01,
        microTexture: true, microKind: 'woven_basket'
    });

    const crestDecalMat = makeCanvasDecal('mat_bridge_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B281B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#F3D082';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.62, w * 0.24, Math.PI, 0, false);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.24, h * 0.62);
        ctx.lineTo(w * 0.76, h * 0.62);
        ctx.stroke();
        ctx.fillStyle = '#F3D082';
        ctx.font = `bold ${Math.round(w * 0.15)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARCH', w * 0.5, h * 0.34, w * 0.56);
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_plank) matByName.mat_bridge_plank.color.set(p.plank);
        if (matByName.mat_bridge_timber) matByName.mat_bridge_timber.color.set(p.timber);
        if (matByName.mat_bridge_trim) matByName.mat_bridge_trim.color.set(p.trim);
        if (matByName.mat_bridge_stone) matByName.mat_bridge_stone.color.set(p.stone);
        if (matByName.mat_bridge_stone_dark) matByName.mat_bridge_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_bridge_brass) matByName.mat_bridge_brass.color.set(p.metal);
        if (matByName.mat_bridge_iron) matByName.mat_bridge_iron.color.set(p.iron);
        if (matByName.mat_bridge_lantern_glow) {
            matByName.mat_bridge_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_bridge_lantern_glow, g, 0.28);
            setNightEmissive(matByName.mat_bridge_lantern_glow, g, 1.55);
        }
    });

    // 1. Stone Approach Abutments (flush at z = ±3.000m via flatAxes: ['z'])
    const abutGeo = makeRoundedBox(L.abutmentW, L.deckEndY, L.abutmentD, 0.018, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
    const pierGeo = makeRoundedBox(0.56, L.deckEndY + 0.14, 0.56, 0.022, 1, L.smooth);
    const pierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.64, 0.075, 0.64, 0.016, 1, L.smooth));
    const recessTrimGeo = makeRecessedPanel(L.deckW - 0.36, 0.06, 0.34, 0.045, 0.032, 0.008, { upAxis: '+y' });

    for (const sgnZ of [-1, 1]) {
        const tagZ = sgnZ > 0 ? 's' : 'n';
        const abutZ = sgnZ * (L.halfSnap - L.abutmentD * 0.5);
        const abut = markNamedPart(makeMesh(`bridge_abutment_${tagZ}`, abutGeo, matStone));
        abut.position.set(0, L.deckEndY * 0.5, abutZ);
        animGroup.add(abut);

        const drainPlate = makeMesh(`bridge_apron_plate_${tagZ}`, recessTrimGeo, matStoneDark);
        drainPlate.position.set(0, L.deckEndY - 0.024, abutZ + sgnZ * 0.04);
        animGroup.add(drainPlate);

        for (const sgnX of [-1, 1]) {
            const tagX = sgnX > 0 ? 'l' : 'r';
            const px = sgnX * (L.deckW * 0.5 + 0.04);
            const pz = sgnZ * (L.halfSnap - L.abutmentD + 0.16);
            const pier = makeMesh(`bridge_pier_${tagZ}_${tagX}`, pierGeo, matStoneDark);
            pier.position.set(px, (L.deckEndY + 0.14) * 0.5, pz);
            animGroup.add(pier);

            const cap = makeMesh(`bridge_pier_cap_${tagZ}_${tagX}`, pierCapGeo, matStone);
            cap.position.set(px, L.deckEndY + 0.14 + 0.032, pz);
            animGroup.add(cap);
        }
    }
    abutGeo.dispose(); pierGeo.dispose(); pierCapGeo.dispose(); recessTrimGeo.dispose();

    // 2. Sculpted Parabolic Timber Arch Stringers (2 outer hero ribs + 2 inner ribs)
    const archSteps = 12;
    const archPts2D = [];
    for (let i = 0; i <= archSteps; i++) {
        const z = -L.archHalfSpan + (2 * L.archHalfSpan * i) / archSteps;
        archPts2D.push([z, evalArchY(z) - 0.024]);
    }
    for (let i = archSteps; i >= 0; i--) {
        const z = -L.archHalfSpan + (2 * L.archHalfSpan * i) / archSteps;
        const t = z / L.archHalfSpan;
        const haunch = 0.14 * (t * t);
        const yBot = Math.max(0.05, evalArchY(z) - L.beamDepth - haunch);
        archPts2D.push([z, yBot]);
    }
    const outerRibGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts2D, 0.18, 0.014, { axis: 'x', bevelSegments: 2 }));
    const innerRibGeo = makeBeveledExtrude(archPts2D, 0.13, 0.010, { axis: 'x', bevelSegments: 1 });

    const outerRibX = L.deckW * 0.5 - 0.14;
    const innerRibX = L.deckW * 0.21;
    for (const sgnX of [-1, 1]) {
        const tagX = sgnX > 0 ? 'l' : 'r';
        const outerRib = markNamedPart(makeMesh(`bridge_arch_stringer_${tagX}`, outerRibGeo, matTimber));
        outerRib.position.set(sgnX * outerRibX, 0, 0);
        animGroup.add(outerRib);

        const innerRib = makeMesh(`bridge_inner_stringer_${tagX}`, innerRibGeo, matTimber);
        innerRib.position.set(sgnX * innerRibX, 0, 0);
        animGroup.add(innerRib);
    }
    outerRibGeo.dispose(); innerRibGeo.dispose();

    // 3. Under-Deck Transverse Tie-Beams & Structural X-Bracing
    const tieZs = [-1.68, -0.84, 0, 0.84, 1.68];
    for (let i = 0; i < tieZs.length; i++) {
        const tz = tieZs[i];
        const ty = evalArchY(tz) - L.beamDepth * 0.68;
        makeStrutBetween(`bridge_tie_beam_${i + 1}`, [-outerRibX, ty, tz], [outerRibX, ty, tz], 0.055, matTimber, { embed: 0.04, radialSeg: 6, parent: animGroup });
    }
    for (const [zA, zB, idx] of [[-1.68, -0.84, 1], [-0.84, 0, 2], [0, 0.84, 3], [0.84, 1.68, 4]]) {
        const yA = evalArchY(zA) - L.beamDepth * 0.68;
        const yB = evalArchY(zB) - L.beamDepth * 0.68;
        makeStrutBetween(`bridge_xbrace_a_${idx}`, [-innerRibX, yA, zA], [innerRibX, yB, zB], 0.032, matTimber, { embed: 0.03, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`bridge_xbrace_b_${idx}`, [innerRibX, yA, zA], [-innerRibX, yB, zB], 0.032, matTimber, { embed: 0.03, radialSeg: 6, parent: animGroup });
    }

    // 4. Sculpted Timber Deck Planks & Threshold Transitions
    const spanPlankZ = 4.86;
    const plankStep = spanPlankZ / plankCount;
    const plankD = plankStep * 0.82;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.plankThick, plankD, 0.012, 1, L.smooth));
    for (let i = 0; i < plankCount; i++) {
        const pz = -spanPlankZ * 0.5 + (i + 0.5) * plankStep;
        const py = evalArchY(pz);
        const plank = makeMesh(`bridge_deck_plank_${i + 1}`, plankGeo, matPlank);
        plank.position.set(0, py, pz);
        plank.rotation.set(evalArchSlopeX(pz) + (rand() - 0.5) * 0.018, (rand() - 0.5) * 0.012, (rand() - 0.5) * 0.012);
        animGroup.add(plank);
    }
    plankGeo.dispose();

    const threshGeo = makeRoundedBox(L.deckW + 0.08, 0.056, 0.18, 0.010, 1, L.smooth);
    for (const sgnZ of [-1, 1]) {
        const tagZ = sgnZ > 0 ? 's' : 'n';
        const thresh = makeMesh(`bridge_threshold_${tagZ}`, threshGeo, matTimber);
        thresh.position.set(0, L.deckEndY + 0.014, sgnZ * (L.archHalfSpan + 0.02));
        animGroup.add(thresh);
    }
    threshGeo.dispose();

    // 5. Curved Side Curb Beams, Balustrade Posts, Handrails & X-Lattice Braces
    const postZs = [-2.40, -1.60, -0.80, 0.0, 0.80, 1.60, 2.40];
    const collarGeo = makeRoundedBox(L.postW + 0.04, 0.09, L.postW + 0.04, 0.012, 1, L.smooth);
    const finialGeo = makeLatheProfile([
        [0, 0.0], [0.068, 0.0], [0.072, 0.022], [0.052, 0.042],
        [0.066, 0.075], [0.054, 0.115], [0.026, 0.145], [0.0, 0.165]
    ], 10);
    const rivetGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.024, 6);
    const lanternCapGeo = makeLatheProfile([
        [0, 0.0], [0.16, 0.0], [0.145, 0.032], [0.088, 0.092], [0.028, 0.135], [0.0, 0.155]
    ], 8);
    const lanternBaseGeo = makeLatheProfile([
        [0, 0.0], [0.045, 0.0], [0.105, 0.038], [0.115, 0.062], [0.0, 0.062]
    ], 8);
    const lanternGlassGeo = new THREE.CylinderGeometry(0.082, 0.074, 0.19, 6);
    const lanternCoreGeo = new THREE.OctahedronGeometry(0.044, 1);
    const studGeo = makeRoundedBox(0.045, 0.028, 0.045, 0.006, 1, 2.5);

    const sampleRailCurve = (xPos, yOffset) => {
        const pts = [];
        const segs = 12;
        for (let i = 0; i <= segs; i++) {
            const z = -2.44 + (4.88 * i) / segs;
            pts.push([xPos, evalArchY(z) + yOffset, z]);
        }
        return pts;
    };

    for (const sgnX of [-1, 1]) {
        const tagX = sgnX > 0 ? 'l' : 'r';
        const rx = sgnX * L.railX;

        const curbPts = sampleRailCurve(sgnX * (L.deckW * 0.5 - 0.10), 0.058);
        const curbBeam = markNamedPart(makeMesh(`bridge_curb_beam_${tagX}`, makeTaperedTube(curbPts, 0.058, { profile: 'rect', aspect: 1.15, normalHint: [0, 1, 0], tubularSeg: 16, radialSeg: 6 }), matTimber));
        animGroup.add(curbBeam);

        const topRailPts = sampleRailCurve(rx, L.railH);
        const topRail = markNamedPart(makeMesh(`bridge_handrail_top_${tagX}`, makeTaperedTube(topRailPts, 0.052, { profile: 'rect', aspect: 0.85, normalHint: [0, 1, 0], tubularSeg: 18, radialSeg: 6 }), matTrim));
        animGroup.add(topRail);

        const midRailPts = sampleRailCurve(rx, L.railH * 0.48);
        const midRail = makeMesh(`bridge_handrail_mid_${tagX}`, makeTaperedTube(midRailPts, 0.036, { profile: 'rect', aspect: 0.90, normalHint: [0, 1, 0], tubularSeg: 16, radialSeg: 6 }), matTimber);
        animGroup.add(midRail);

        for (let i = 0; i < postZs.length; i++) {
            const pz = postZs[i];
            const py = evalArchY(pz);
            const isCorner = (i === 0 || i === postZs.length - 1);
            const postH = (isCorner && hasLanternPosts) ? (L.railH + L.lanternAddH) : (L.railH + 0.09);

            const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH + 0.10, L.postW, 0.014, 1, L.smooth));
            const post = makeMesh(`bridge_post_${tagX}_${i + 1}`, postGeo, isCorner ? matTrim : matTimber);
            post.position.set(rx, py + postH * 0.5 - 0.05, pz);
            animGroup.add(post);
            postGeo.dispose();

            const collar = makeMesh(`bridge_post_collar_${tagX}_${i + 1}`, collarGeo, matIron);
            collar.position.set(rx, py + 0.06, pz);
            animGroup.add(collar);

            const finial = makeMesh(`bridge_post_finial_${tagX}_${i + 1}`, finialGeo, matBrass);
            finial.position.set(rx, py + postH - 0.01, pz);
            animGroup.add(finial);

            // Night-mode deck edge guide studs at intermediate posts
            if (!isCorner) {
                const stud = makeMesh(`bridge_deck_stud_${tagX}_${i + 1}`, studGeo, matGlow, false);
                stud.position.set(rx - sgnX * 0.08, py + 0.055, pz);
                animGroup.add(stud);
            }

            // Conditional Hanging Brass Lanterns on the 4 corner newels
            if (isCorner && hasLanternPosts) {
                const armY = py + postH - 0.14;
                const armInX = rx - sgnX * 0.28;
                makeStrutBetween(`bridge_lantern_arm_${tagX}_${i + 1}`, [rx, armY, pz], [armInX, armY, pz], 0.026, matTimber, { embed: 0.03, radialSeg: 6, parent: animGroup });
                makeStrutBetween(`bridge_lantern_brace_${tagX}_${i + 1}`, [rx, armY - 0.18, pz], [armInX + sgnX * 0.08, armY, pz], 0.020, matIron, { embed: 0.02, radialSeg: 6, parent: animGroup });
                makeStrutBetween(`bridge_lantern_chain_${tagX}_${i + 1}`, [armInX, armY, pz], [armInX, armY - 0.12, pz], 0.010, matBrass, { embed: 0.015, radialSeg: 6, parent: animGroup });

                const lCapY = armY - 0.22;
                const lCap = markNamedPart(makeMesh(`bridge_lantern_cap_${tagX}_${i + 1}`, lanternCapGeo, matBrass));
                lCap.position.set(armInX, lCapY, pz);
                animGroup.add(lCap);

                const lGlass = makeMesh(`bridge_lantern_glass_${tagX}_${i + 1}`, lanternGlassGeo, matGlass, false);
                lGlass.position.set(armInX, lCapY - 0.095, pz);
                animGroup.add(lGlass);

                const lCore = makeMesh(`bridge_lantern_core_${tagX}_${i + 1}`, lanternCoreGeo, matGlow, false);
                lCore.position.set(armInX, lCapY - 0.095, pz);
                animGroup.add(lCore);

                const lBase = makeMesh(`bridge_lantern_base_${tagX}_${i + 1}`, lanternBaseGeo, matBrass);
                lBase.position.set(armInX, lCapY - 0.245, pz);
                animGroup.add(lBase);
            }
        }

        // Diagonal lattice braces between balustrade posts
        for (let i = 0; i < postZs.length - 1; i++) {
            const z0 = postZs[i];
            const z1 = postZs[i + 1];
            const y0 = evalArchY(z0);
            const y1 = evalArchY(z1);
            const lo = 0.12;
            const hi = L.railH * 0.46;
            makeStrutBetween(`bridge_baluster_a_${tagX}_${i + 1}`, [rx, y0 + lo, z0 + 0.06], [rx, y1 + hi, z1 - 0.06], 0.024, matTimber, { embed: 0.025, radialSeg: 6, parent: animGroup });
            makeStrutBetween(`bridge_baluster_b_${tagX}_${i + 1}`, [rx, y0 + hi, z0 + 0.06], [rx, y1 + lo, z1 - 0.06], 0.024, matTimber, { embed: 0.025, radialSeg: 6, parent: animGroup });
        }

        // 6. Central Keystone Crest Plaque + Iron Gusset Plates & Rivets
        const crownY = evalArchY(0) - L.beamDepth * 0.46;
        const plaque = markNamedPart(makeMesh(`bridge_keystone_plaque_${tagX}`, bakeConvexEdgeHighlight(makeRoundedBox(0.06, 0.34, 0.38, 0.012, 1, L.smooth)), matIron));
        plaque.position.set(sgnX * (outerRibX + 0.105), crownY, 0);
        animGroup.add(plaque);

        mountSurfaceDecal(`bridge_crest_decal_${tagX}`, plaque, crestDecalMat, [0.26, 0.26], {
            face: sgnX > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045
        });

        for (const sgnZ of [-1, 1]) {
            const gz = sgnZ * 1.98;
            const gy = evalArchY(gz) - L.beamDepth * 0.48;
            const gusset = makeMesh(`bridge_iron_gusset_${tagX}_${sgnZ > 0 ? 's' : 'n'}`, makeRoundedBox(0.045, 0.24, 0.26, 0.008, 1, 2.5), matIron);
            gusset.position.set(sgnX * (outerRibX + 0.095), gy, gz);
            gusset.rotation.x = evalArchSlopeX(gz);
            animGroup.add(gusset);

            for (const dz of [-0.07, 0.07]) {
                const riv = makeMesh(`bridge_rivet_${tagX}_${sgnZ > 0 ? 's' : 'n'}_${dz > 0 ? 1 : 2}`, rivetGeo, matBrass, false);
                riv.position.set(sgnX * (outerRibX + 0.12), gy, gz + dz);
                riv.rotation.z = Math.PI * 0.5;
                animGroup.add(riv);
            }
        }
    }
    collarGeo.dispose(); finialGeo.dispose(); rivetGeo.dispose();
    lanternCapGeo.dispose(); lanternBaseGeo.dispose(); lanternGlassGeo.dispose();
    lanternCoreGeo.dispose(); studGeo.dispose();

    // 7. Subtle Asymmetric Diorama Focal Details (strictly within z in [-2.94, +2.94])
    const bollardGeo = makeLatheProfile([
        [0, 0], [0.095, 0], [0.088, 0.06], [0.064, 0.10], [0.068, 0.28], [0.086, 0.31], [0.078, 0.36], [0, 0.38]
    ], 10);
    const bollard = markNamedPart(makeMesh('bridge_mooring_bollard', bollardGeo, matTimber));
    bollard.position.set(L.deckW * 0.5 + 0.06, L.deckEndY + 0.20, 2.66);
    animGroup.add(bollard);
    bollardGeo.dispose();

    const ropePts = [];
    for (let i = 0; i <= 20; i++) {
        const ang = (i / 20) * Math.PI * 3.6;
        const rRope = 0.085 + (i / 20) * 0.012;
        ropePts.push([Math.cos(ang) * rRope, 0.09 + (i / 20) * 0.14, Math.sin(ang) * rRope]);
    }
    const ropeCoil = makeMesh('bridge_mooring_rope', makeTaperedTube(ropePts, 0.017, { tubularSeg: 20, radialSeg: 6 }), matRope);
    ropeCoil.position.set(L.deckW * 0.5 + 0.06, L.deckEndY + 0.20, 2.66);
    animGroup.add(ropeCoil);

    const mileStone = markNamedPart(makeMesh('bridge_stone_milemarker', makeRoundedBox(0.24, 0.42, 0.18, 0.028, 1, L.smooth), matStone));
    mileStone.position.set(-(L.deckW * 0.5 + 0.06), L.deckEndY + 0.38, -2.66);
    mileStone.rotation.y = 0.14;
    animGroup.add(mileStone);

    // 8. Standard #13 Modular Road/Bridge Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckEndY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckEndY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    const midDeckY = L.deckEndY + L.archH * 0.55;
    addCollider({ name: 'col_bridge_deck', type: 'box', parentNode: animGroup, center: [0, midDeckY * 0.5, 0], halfExtents: [L.deckW * 0.5, midDeckY * 0.5 + 0.08, L.archHalfSpan], layer: 'architecture' });
    addCollider({ name: 'col_rail_l', type: 'box', parentNode: animGroup, center: [L.railX, midDeckY + L.railH * 0.5, 0], halfExtents: [0.10, L.railH * 0.5 + 0.15, L.archHalfSpan], layer: 'architecture' });
    addCollider({ name: 'col_rail_r', type: 'box', parentNode: animGroup, center: [-L.railX, midDeckY + L.railH * 0.5, 0], halfExtents: [0.10, L.railH * 0.5 + 0.15, L.archHalfSpan], layer: 'architecture' });
    addCollider({ name: 'col_abutment_n', type: 'box', parentNode: animGroup, center: [0, L.deckEndY * 0.5, -(L.halfSnap - L.abutmentD * 0.5)], halfExtents: [L.abutmentW * 0.5, L.deckEndY * 0.5, L.abutmentD * 0.5], layer: 'terrain' });
    addCollider({ name: 'col_abutment_s', type: 'box', parentNode: animGroup, center: [0, L.deckEndY * 0.5, L.halfSnap - L.abutmentD * 0.5], halfExtents: [L.abutmentW * 0.5, L.deckEndY * 0.5, L.abutmentD * 0.5], layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}