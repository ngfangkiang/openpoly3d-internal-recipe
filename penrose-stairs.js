// Asset: penrose_stairs | Pack: abstract_hero | OpenPoly3D V1.0 Recipe
// Sculpted 4-flight impossible Escher/Penrose staircase diorama with central paradox core & gallery plinth.
export const meta = {
    id: 'penrose_stairs',
    name: 'Penrose Stairs Paradox Sculpture',
    pack: 'abstract_hero',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'optical_illusion'],
    sceneTags: ['penrose', 'stairs', 'paradox', 'escher', 'abstract', 'sculpture', 'impossible', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'marble_brass', options: ['marble_brass', 'obsidian_cyan', 'terracotta_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stairHeight: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.72, step: 0.04 },
        stepsPerFlight: { type: 'integer', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Marble & Brass Paradox', values: { colorway: 'marble_brass', accentColor: '', stairHeight: 0.56, stepsPerFlight: 4, hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Terracotta Loop', values: { colorway: 'terracotta_gold', accentColor: '', stairHeight: 0.44, stepsPerFlight: 3, hasOrbitRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Obsidian Spire', values: { colorway: 'obsidian_cyan', accentColor: '', stairHeight: 0.72, stepsPerFlight: 5, hasOrbitRing: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Paradox Beacon', values: { colorway: 'obsidian_cyan', accentColor: '#00E5FF', stairHeight: 0.60, stepsPerFlight: 4, hasOrbitRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Gallery Pure Steps', values: { colorway: 'marble_brass', accentColor: '#FF9E2C', stairHeight: 0.52, stepsPerFlight: 5, hasOrbitRing: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['penrose_triangle_monolith', 'mobius_infinity_ribbon', 'necker_cube_frame', 'escher_waterfall_fountain'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['marble_brass', 'obsidian_cyan', 'terracotta_gold'], 'marble_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stairHeight = clamp(options.stairHeight, 0.44, 0.72, 0.56);
    const stepsPerFlight = clampInt(options.stepsPerFlight, 3, 5, 4);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, stairHeight, stepsPerFlight, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        marble_brass: { stone: '#E6DFD5', tread: '#F7F3EC', plinth: '#252830', metal: '#D4A24C', glass: '#8FD3F4', glow: '#FF9E2C' },
        obsidian_cyan: { stone: '#363D4A', tread: '#525B6B', plinth: '#1D2028', metal: '#B8C4D0', glass: '#6EC8F5', glow: '#00E5FF' },
        terracotta_gold: { stone: '#C47654', tread: '#E5B89B', plinth: '#2E2522', metal: '#D4A24C', glass: '#8CCCE0', glow: '#FF7043' }
    };
    const pal = PALETTES[colorway] || PALETTES.marble_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const footH = 0.028 * S;
    const plinthH = 0.135 * S;
    const collarH = 0.024 * S;
    const deckY = 0.020 * S + plinthH + collarH * 0.85;
    const outerSpan = 0.78 * S;
    const stairW = 0.21 * S;
    const loopHalf = (outerSpan - stairW) * 0.5;
    const spanLen = 2 * loopHalf - stairW;
    const baseElev = 0.15 * S;
    const totalRise = stairHeight * S;
    const flightRise = totalRise * 0.25;
    const y0 = deckY + baseElev;
    const y4 = y0 + totalRise;
    const coreY = y0 + totalRise * 0.56;

    const L = strictLayout({
        S, footH, plinthW: 0.96 * S, plinthH, plinthD: 0.96 * S,
        collarH, deckY, outerSpan, stairW, loopHalf, spanLen,
        baseElev, totalRise, flightRise, y0, y4, coreY,
        topY: y4 + 0.14 * S,
        stepsPerFlight,
        smooth: Math.min(2.6, Math.max(2.25, roleProfile.smoothness))
    });

    const matStone = makeMat('mat_stone_body', 'primary_surface', {
        color: pal.stone, roughness: 0.68, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matTread = makeMat('mat_tread_cap', 'stone_mineral', {
        color: pal.tread, roughness: 0.44, metalness: 0.06, hdrClearcoat: 0.35
    });
    const matPlinth = makeMat('mat_plinth_base', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_metal_trim', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_courtyard_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.72, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_paradox_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#12161E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PENROSE STAIRS', w * 0.5, h * 0.40, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('IMPOSSIBLE LOOP · 90° × 4', w * 0.5, h * 0.72, w - 64);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.marble_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stone_body) matByName.mat_stone_body.color.set(p.stone);
        if (matByName.mat_tread_cap) matByName.mat_tread_cap.color.set(p.tread);
        if (matByName.mat_plinth_base) matByName.mat_plinth_base.color.set(p.plinth);
        if (matByName.mat_metal_trim) matByName.mat_metal_trim.color.set(p.metal);
        if (matByName.mat_courtyard_glass) matByName.mat_courtyard_glass.color.set(p.glass);
        if (matByName.mat_paradox_glow) {
            matByName.mat_paradox_glow.color.set(g);
            setDayEmissive(matByName.mat_paradox_glow, g, 0.35);
            setNightEmissive(matByName.mat_paradox_glow, g, 1.55);
        }
        if (matByName.mat_plaque_decal) {
            setDayEmissive(matByName.mat_plaque_decal, g, 0.25);
            setNightEmissive(matByName.mat_plaque_decal, g, 1.25);
        }
    });

    // 1. Museum Plinth, Corner Feet, Front Plaque & Rear Inspection Plate
    const footGeo = makeRoundedBox(0.115 * S, L.footH, 0.115 * S, 0.010 * S, 2, L.smooth);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`penrose_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.41), L.footH * 0.5, sz * (L.plinthD * 0.41));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinth = markNamedPart(makeMesh('penrose_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, 2.55), matPlinth));
    plinth.position.set(0, 0.020 * S + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthCollar = markNamedPart(makeMesh(
        'penrose_plinth_collar',
        makeRoundedBox(L.plinthW - 0.044 * S, L.collarH, L.plinthD - 0.044 * S, 0.008 * S, 2, L.smooth),
        matMetal
    ));
    plinthCollar.position.set(0, 0.020 * S + L.plinthH + L.collarH * 0.35, 0);
    animGroup.add(plinthCollar);

    const plaqueBezel = markNamedPart(makeMesh('penrose_plaque_bezel', makeRoundedBox(0.34 * S, 0.092 * S, 0.044 * S, 0.011 * S, 2, 2.55), matMetal));
    mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('penrose_plaque_face', plaqueBezel, matPlaque, [0.29 * S, 0.066 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearPlate = makeMesh('penrose_rear_plate', makeRecessedPanel(0.32 * S, 0.072 * S, 0.026 * S, 0.018 * S, 0.014 * S, 0.005 * S), matMetal);
    rearPlate.rotation.y = Math.PI;
    rearPlate.position.set(0, 0.020 * S + L.plinthH * 0.5, -L.plinthD * 0.5 - 0.004 * S);
    animGroup.add(rearPlate);

    // 2. Four Corner Piers, Landings, Newel Bollards & Lantern Orbs
    const corners = [
        { tag: 'c0', x: -L.loopHalf, z: -L.loopHalf, y: L.y0, ox: -1, oz: -1 },
        { tag: 'c1', x: -L.loopHalf, z: L.loopHalf, y: L.y0 + L.flightRise, ox: -1, oz: 1 },
        { tag: 'c2', x: L.loopHalf, z: L.loopHalf, y: L.y0 + 2 * L.flightRise, ox: 1, oz: 1 },
        { tag: 'c3', x: L.loopHalf, z: -L.loopHalf, y: L.y0 + 3 * L.flightRise, ox: 1, oz: -1 }
    ];

    const capThick = 0.022 * S;
    const newelH = 0.088 * S;
    const rOrb = 0.017 * S;
    const newelGeo = makeRoundedBox(0.042 * S, newelH, 0.042 * S, 0.008 * S, 2, L.smooth);
    const orbGeo = new THREE.SphereGeometry(rOrb, 10, 8);
    const newelTops = [];

    for (let i = 0; i < 4; i++) {
        const c = corners[i];
        const pierH = (c.y - capThick) - (L.deckY - 0.012 * S);
        const pier = markNamedPart(makeMesh(
            `penrose_pier_${c.tag}`,
            makeRoundedBox(L.stairW, pierH, L.stairW, 0.012 * S, 2, L.smooth),
            matStone
        ));
        pier.position.set(c.x, (L.deckY - 0.012 * S) + pierH * 0.5, c.z);
        animGroup.add(pier);

        const cap = makeMesh(
            `penrose_landing_${c.tag}`,
            makeRoundedBox(L.stairW + 0.014 * S, capThick, L.stairW + 0.014 * S, 0.007 * S, 2, L.smooth),
            matTread
        );
        cap.position.set(c.x, c.y - capThick * 0.5, c.z);
        animGroup.add(cap);

        const nx = c.x + c.ox * (L.stairW * 0.36);
        const nz = c.z + c.oz * (L.stairW * 0.36);
        const newel = makeMesh(`penrose_newel_${c.tag}`, newelGeo, matMetal);
        newel.position.set(nx, c.y + newelH * 0.5 - 0.008 * S, nz);
        animGroup.add(newel);

        const orb = makeMesh(`penrose_lantern_${c.tag}`, orbGeo, matGlow, false);
        orb.position.set(nx, c.y + newelH + rOrb * 0.55 - 0.008 * S, nz);
        animGroup.add(orb);
        newelTops.push([nx, c.y + newelH - 0.020 * S, nz]);
    }
    newelGeo.dispose();
    orbGeo.dispose();

    // 3. Four Ascending Penrose Stair Flights + Sloped Brass Handrails + Outer Recessed Niches
    const flightSpecs = [
        { tag: 'f0', ax: 'z', dir: 1, x: -L.loopHalf, z0: -L.loopHalf + L.stairW * 0.5, yStart: L.y0, outFace: '-x' },
        { tag: 'f1', ax: 'x', dir: 1, z: L.loopHalf, x0: -L.loopHalf + L.stairW * 0.5, yStart: L.y0 + L.flightRise, outFace: '+z' },
        { tag: 'f2', ax: 'z', dir: -1, x: L.loopHalf, z0: L.loopHalf - L.stairW * 0.5, yStart: L.y0 + 2 * L.flightRise, outFace: '+x' },
        { tag: 'f3', ax: 'x', dir: -1, z: -L.loopHalf, x0: L.loopHalf - L.stairW * 0.5, yStart: L.y0 + 3 * L.flightRise, outFace: '-z' }
    ];

    const stepRun = L.spanLen / L.stepsPerFlight;
    const stepRise = L.flightRise / (L.stepsPerFlight + 1);
    const treadThick = 0.018 * S;
    const bodyW = L.stairW - 0.018 * S;
    const treadW = L.stairW - 0.006 * S;
    const rRail = 0.011 * S;

    for (let f = 0; f < 4; f++) {
        const fl = flightSpecs[f];
        for (let k = 0; k < L.stepsPerFlight; k++) {
            const stepTopY = fl.yStart + (k + 1) * stepRise;
            const riserH = (stepTopY - treadThick) - (L.deckY - 0.012 * S);
            const dist = (k + 0.5) * stepRun;
            const sx = fl.ax === 'x' ? fl.x0 + fl.dir * dist : fl.x;
            const sz = fl.ax === 'z' ? fl.z0 + fl.dir * dist : fl.z;

            const bw = fl.ax === 'x' ? stepRun - 0.004 * S : bodyW;
            const bd = fl.ax === 'z' ? stepRun - 0.004 * S : bodyW;
            const riser = makeMesh(
                `penrose_step_base_${fl.tag}_${k + 1}`,
                makeRoundedBox(bw, riserH, bd, 0.008 * S, 2, L.smooth),
                matStone
            );
            riser.position.set(sx, (L.deckY - 0.012 * S) + riserH * 0.5, sz);
            animGroup.add(riser);

            const tw = fl.ax === 'x' ? stepRun + 0.008 * S : treadW;
            const td = fl.ax === 'z' ? stepRun + 0.008 * S : treadW;
            const tread = makeMesh(
                `penrose_step_tread_${fl.tag}_${k + 1}`,
                makeRoundedBox(tw, treadThick, td, 0.005 * S, 2, L.smooth),
                matTread
            );
            tread.position.set(sx, stepTopY - treadThick * 0.5, sz);
            animGroup.add(tread);
        }

        // Sloped brass handrail along each flight's outer edge
        const pStart = newelTops[f];
        const pEnd = f < 3
            ? newelTops[f + 1]
            : [corners[0].x + 0.095 * S, L.y4 + newelH - 0.020 * S, corners[0].z - L.stairW * 0.36];
        makeStrutBetween(`penrose_handrail_${fl.tag}`, pStart, pEnd, rRail, matMetal, {
            embed: 0.012 * S, radialSeg: 8, parent: animGroup
        });

        // Outer architectural recessed relief bay on each wall facade
        const nicheH = Math.min(0.11 * S, fl.yStart - L.deckY - 0.03 * S);
        const nicheY = L.deckY + nicheH * 0.5 + 0.018 * S;
        const nicheW = L.spanLen * 0.72;
        const nicheD = 0.024 * S;
        const isXFace = fl.outFace === '+x' || fl.outFace === '-x';
        const nicheGeo = isXFace
            ? makeRecessedPanel(nicheD, nicheH, nicheW, 0.016 * S, 0.012 * S, 0.004 * S, { upAxis: fl.outFace })
            : makeRecessedPanel(nicheW, nicheH, nicheD, 0.016 * S, 0.012 * S, 0.004 * S, { upAxis: fl.outFace });
        const niche = makeMesh(`penrose_facade_niche_${fl.tag}`, nicheGeo, matPlinth);
        const outDist = L.loopHalf + bodyW * 0.5 + 0.004 * S;
        if (fl.outFace === '-x') niche.position.set(-outDist, nicheY, 0);
        else if (fl.outFace === '+x') niche.position.set(outDist, nicheY, 0);
        else if (fl.outFace === '+z') niche.position.set(0, nicheY, outDist);
        else niche.position.set(0, nicheY, -outDist);
        animGroup.add(niche);
    }

    // 4. Paradox Seam Portal & Cantilevered Keystone at C0 (Highest-Meets-Lowest Focal Asymmetry)
    const portalBaseY = L.y0 - 0.015 * S;
    const portalTopY = L.y4 + 0.075 * S;
    const portalH = portalTopY - portalBaseY;
    const pilasterGeo = makeRoundedBox(0.038 * S, portalH, 0.038 * S, 0.008 * S, 2, L.smooth);
    const pilA = markNamedPart(makeMesh('penrose_portal_pilaster_outer', pilasterGeo, matMetal));
    pilA.position.set(corners[0].x + 0.095 * S, portalBaseY + portalH * 0.5, corners[0].z - L.stairW * 0.36);
    const pilB = makeMesh('penrose_portal_pilaster_inner', pilasterGeo, matMetal);
    pilB.position.set(corners[0].x + 0.095 * S, portalBaseY + portalH * 0.5, corners[0].z + L.stairW * 0.36);
    animGroup.add(pilA, pilB);
    pilasterGeo.dispose();

    const portalLintel = markNamedPart(makeMesh(
        'penrose_portal_lintel',
        makeRoundedBox(0.056 * S, 0.036 * S, L.stairW + 0.024 * S, 0.009 * S, 2, L.smooth),
        matMetal
    ));
    portalLintel.position.set(corners[0].x + 0.095 * S, portalTopY, corners[0].z);
    animGroup.add(portalLintel);

    const portalKeystone = makeMesh(
        'penrose_portal_keystone',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0))),
        matGlow, false
    );
    portalKeystone.position.set(corners[0].x + 0.095 * S, portalTopY + 0.030 * S, corners[0].z);
    animGroup.add(portalKeystone);

    // 5. Central Courtyard Sunken Pool, Obelisk Pedestal & Orbiting Paradox Core
    const courtFloor = makeMesh(
        'penrose_courtyard_floor',
        makeRoundedBox(L.spanLen + 0.024 * S, 0.032 * S, L.spanLen + 0.024 * S, 0.008 * S, 2, L.smooth),
        matPlinth
    );
    courtFloor.position.set(0, L.deckY + 0.012 * S, 0);
    animGroup.add(courtFloor);

    const poolRim = makeMesh(
        'penrose_pool_rim',
        makeRecessedPanel(0.29 * S, 0.026 * S, 0.29 * S, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' }),
        matMetal
    );
    poolRim.position.set(0, L.deckY + 0.034 * S, 0);
    animGroup.add(poolRim);

    const poolWater = makeMesh(
        'penrose_pool_glass',
        makeRoundedBox(0.24 * S, 0.010 * S, 0.24 * S, 0.003 * S, 2, 2.4),
        matGlass, false
    );
    poolWater.position.set(0, L.deckY + 0.036 * S, 0);
    animGroup.add(poolWater);

    const pedH = (L.coreY - 0.14 * S) - (L.deckY + 0.020 * S);
    const rPed = 0.072 * S;
    const pedGeo = makeLatheProfile([
        [0, 0],
        [rPed, 0],
        [rPed * 0.92, pedH * 0.18],
        [rPed * 0.56, pedH * 0.34],
        [rPed * 0.42, pedH * 0.82],
        [rPed * 0.64, pedH * 0.94],
        [rPed * 0.52, pedH],
        [0, pedH]
    ], 12, null, 28);
    const centralPedestal = markNamedPart(makeMesh('penrose_center_pedestal', pedGeo, matMetal));
    centralPedestal.position.set(0, L.deckY + 0.020 * S, 0);
    animGroup.add(centralPedestal);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 0.75 }
    }));
    const rCore = 0.082 * S;
    const coreCrystal = makeMesh(
        'penrose_paradox_core',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCore, 0))),
        matGlow, false
    );
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);

    const bezelGeo = new THREE.TorusGeometry(rCore * 1.18, 0.010 * S, 8, 20);
    const coreBezelA = makeMesh('penrose_core_bezel_a', bezelGeo, matMetal);
    coreBezelA.rotation.set(Math.PI * 0.32, 0, Math.PI * 0.18);
    coreBezelA.userData.allowFloat = true;
    const coreBezelB = makeMesh('penrose_core_bezel_b', bezelGeo, matMetal);
    coreBezelB.rotation.set(-Math.PI * 0.32, Math.PI * 0.5, -Math.PI * 0.18);
    coreBezelB.userData.allowFloat = true;
    corePivot.add(coreBezelA, coreBezelB);
    bezelGeo.dispose();

    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const rOrbit = 0.155 * S;
        const ringGeo = new THREE.TorusGeometry(rOrbit, 0.012 * S, 8, 28);
        const ringMesh = makeMesh('penrose_orbit_ring', ringGeo, matMetal);
        ringMesh.rotation.set(Math.PI * 0.36, 0, Math.PI * 0.14);
        ringMesh.userData.allowFloat = true;
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const beadGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
        for (let b = 0; b < 4; b++) {
            const ang = (b * Math.PI) * 0.5;
            const bead = makeMesh(`penrose_orbit_bead_${b + 1}`, beadGeo, b % 2 === 0 ? matGlow : matMetal, false);
            bead.position.set(Math.cos(ang) * rOrbit, Math.sin(ang) * rOrbit, 0);
            bead.userData.allowFloat = true;
            ringMesh.add(bead);
        }
        beadGeo.dispose();
    }

    // 6. Standard Showcase Sockets & Analytical Collider
    addSocket('label_anchor', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('courtyard_fx', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_penrose_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}