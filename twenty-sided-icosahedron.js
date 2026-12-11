// Asset: twenty_sided_icosahedron | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase (#9) | Rig: handheld_showcase | Pivot: bottom-center
// Sculpted 20-faced regular Platonic icosahedron on a calibrated scientific pedestal with optional geodesic cage and gimballed orbital rings.

export const meta = {
    id: 'twenty_sided_icosahedron',
    name: 'Twenty-Sided Icosahedron Showcase',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'platonic_solid', 'orbital_sculpture'],
    sceneTags: ['icosahedron', 'platonic', 'geometry', 'science', 'polyhedron', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lab_cobalt', options: ['lab_cobalt', 'royal_brass', 'emerald_crystal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        icoRadius: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.42, step: 0.04 },
        hasCageFrame: { type: 'boolean', group: 'structure', default: true },
        orbitRingCount: { type: 'number', group: 'structure', default: 2, min: 0, max: 2, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Lab Cobalt Icosahedron',
            values: { colorway: 'lab_cobalt', accentColor: '', icoRadius: 0.34, hasCageFrame: true, orbitRingCount: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Crystal Solid',
            values: { colorway: 'emerald_crystal', accentColor: '', icoRadius: 0.26, hasCageFrame: false, orbitRingCount: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Brass Orrery',
            values: { colorway: 'royal_brass', accentColor: '', icoRadius: 0.42, hasCageFrame: true, orbitRingCount: 2, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Telemetry Solid',
            values: { colorway: 'lab_cobalt', accentColor: '#00E5FF', icoRadius: 0.34, hasCageFrame: true, orbitRingCount: 1, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Single-Ring Brass Study',
            values: { colorway: 'royal_brass', accentColor: '#FF9E2C', icoRadius: 0.38, hasCageFrame: false, orbitRingCount: 1, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['twelve_sided_dodecahedron', 'eight_sided_octahedron', 'four_sided_tetrahedron', 'six_sided_hexahedron'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lab_cobalt', 'royal_brass', 'emerald_crystal'], 'lab_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const icoRadius = clamp(options.icoRadius, 0.26, 0.42, 0.34);
    const hasCageFrame = options.hasCageFrame !== undefined ? Boolean(options.hasCageFrame) : true;
    const orbitRingCount = clampInt(options.orbitRingCount, 0, 2, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, icoRadius, hasCageFrame, orbitRingCount, nightMode, scale: S });

    const PALETTES = {
        lab_cobalt: { body: '#2F6FD6', metal: '#B8C4D0', darkMetal: '#3A414A', plinth: '#262C36', glass: '#8FD3F4', glow: '#00E5FF' },
        royal_brass: { body: '#3B4A62', metal: '#D4A24C', darkMetal: '#352D28', plinth: '#28221F', glass: '#F5DFB0', glow: '#FF9E2C' },
        emerald_crystal: { body: '#2E8B6E', metal: '#C6D4D0', darkMetal: '#2D3A38', plinth: '#232C2B', glass: '#8EF0D6', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.lab_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const rIcoVal = icoRadius * S;
    const plinthHVal = 0.14 * S;
    const deckHVal = 0.036 * S;
    const stemHVal = 0.20 * S;
    const cupHVal = 0.068 * S;
    const cupTopYVal = plinthHVal + deckHVal + stemHVal + cupHVal - 0.018 * S;
    const icoCenterYVal = cupTopYVal + rIcoVal + 0.075 * S;

    const L = strictLayout({
        S,
        plinthW: 0.72 * S,
        plinthH: plinthHVal,
        plinthD: 0.62 * S,
        deckW: 0.60 * S,
        deckH: deckHVal,
        deckD: 0.52 * S,
        stemH: stemHVal,
        rStemBot: 0.088 * S,
        rStemMid: 0.056 * S,
        rStemTop: 0.064 * S,
        cupH: cupHVal,
        rCupOuter: 0.132 * S,
        rCupInner: 0.098 * S,
        cupTopY: cupTopYVal,
        rIco: rIcoVal,
        icoCenterY: icoCenterYVal,
        rStrut: 0.011 * S,
        rVertex: 0.025 * S,
        rOrbit1: rIcoVal + 0.115 * S,
        rOrbit2: rIcoVal + 0.178 * S,
        hasCageFrame,
        orbitRingCount
    });

    const matPlinth = makeMat('mat_ico_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matBody = makeMat('mat_ico_body', 'primary_surface', {
        color: pal.body, roughness: 0.30, metalness: 0.14, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.12
    });
    const matMetal = makeMat('mat_ico_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_ico_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matGlass = makeMat('mat_ico_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_ico_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lab_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ico_plinth) matByName.mat_ico_plinth.color.set(p.plinth);
        if (matByName.mat_ico_body) matByName.mat_ico_body.color.set(p.body);
        if (matByName.mat_ico_metal) matByName.mat_ico_metal.color.set(p.metal);
        if (matByName.mat_ico_dark_metal) matByName.mat_ico_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_ico_glass) matByName.mat_ico_glass.color.set(p.glass);
        if (matByName.mat_ico_glow) {
            matByName.mat_ico_glow.color.set(g);
            setDayEmissive(matByName.mat_ico_glow, g, 0.35);
            setNightEmissive(matByName.mat_ico_glow, g, 1.45);
        }
    });

    const plinthBase = markNamedPart(makeMesh('ico_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness), matPlinth));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const upperDeck = markNamedPart(makeMesh('ico_plinth_upper_deck', makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.016 * S, 3, roleProfile.smoothness), matMetal));
    upperDeck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.008 * S, 0);
    animGroup.add(upperDeck);

    const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.009 * S, 2, roleProfile.smoothness);
    const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.014 * S, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`ico_plinth_foot_${tag}`, footGeo, matDarkMetal);
            foot.position.set(sx * L.plinthW * 0.39, 0.013 * S, sz * L.plinthD * 0.38);
            animGroup.add(foot);

            const bolt = makeMesh(`ico_deck_bolt_${tag}`, boltGeo, matDarkMetal);
            bolt.position.set(sx * L.deckW * 0.40, L.plinthH + L.deckH - 0.004 * S, sz * L.deckD * 0.38);
            animGroup.add(bolt);
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh('ico_plaque_bezel', makeRoundedBox(0.36 * S, 0.094 * S, 0.042 * S, 0.010 * S, 2, roleProfile.smoothness), matDarkMetal));
    mountOnBounds(plaqueHousing, plinthBase, '+z', 0.012 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_ico_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const px = 70 + Math.cos(a) * 34;
            const py = h * 0.5 + Math.sin(a) * 34;
            if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('ICOSAHEDRON · 20F', 124, h * 0.44, w - 150);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('12V · 30E · PLATONIC SOLID', 124, h * 0.74, w - 150);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('ico_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.068 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const rearBay = makeMesh('ico_rear_port_panel', makeRecessedPanel(L.plinthW * 0.48, L.plinthH * 0.62, 0.036 * S, 0.022 * S, 0.018 * S, 0.005 * S), matDarkMetal);
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, L.plinthH * 0.5, -L.plinthD * 0.5 - 0.006 * S);
    animGroup.add(rearBay);

    const stemBaseY = L.plinthH + L.deckH - 0.012 * S;
    const stemGeo = makeLatheProfile([
        [0, 0],
        [L.rStemBot, 0],
        [L.rStemBot * 0.94, L.stemH * 0.16],
        [L.rStemMid, L.stemH * 0.56],
        [L.rStemTop, L.stemH * 0.88],
        [L.rStemTop * 1.12, L.stemH],
        [0, L.stemH]
    ], 18);
    const stemMesh = markNamedPart(makeMesh('ico_pedestal_stem', stemGeo, matDarkMetal));
    stemMesh.position.set(0, stemBaseY, 0);
    animGroup.add(stemMesh);

    const collarBotGeo = makeLatheProfile([
        [0, 0], [L.rStemBot * 1.26, 0], [L.rStemBot * 1.22, 0.024 * S], [L.rStemBot * 1.02, 0.032 * S], [0, 0.032 * S]
    ], 18);
    const collarBot = makeMesh('ico_stem_collar_bot', collarBotGeo, matMetal);
    collarBot.position.set(0, stemBaseY - 0.004 * S, 0);
    animGroup.add(collarBot);

    const collarTopGeo = makeLatheProfile([
        [0, 0], [L.rStemTop * 1.28, 0], [L.rStemTop * 1.32, 0.022 * S], [L.rStemTop * 1.14, 0.030 * S], [0, 0.030 * S]
    ], 18);
    const collarTop = makeMesh('ico_stem_collar_top', collarTopGeo, matMetal);
    collarTop.position.set(0, stemBaseY + L.stemH - 0.026 * S, 0);
    animGroup.add(collarTop);

    const cupBaseY = stemBaseY + L.stemH - 0.010 * S;
    const cupGeo = makeLatheProfile([
        [0, 0],
        [L.rStemTop * 1.06, 0],
        [L.rCupOuter, L.cupH * 0.55],
        [L.rCupOuter * 1.04, L.cupH],
        [L.rCupInner, L.cupH],
        [L.rCupInner * 0.62, L.cupH * 0.42],
        [0, L.cupH * 0.34]
    ], 20);
    const cradleCup = markNamedPart(makeMesh('ico_cradle_cup', cupGeo, matDarkMetal));
    cradleCup.position.set(0, cupBaseY, 0);
    animGroup.add(cradleCup);

    const emitterRingGeo = new THREE.TorusGeometry(L.rCupInner * 0.88, 0.011 * S, 8, 24);
    const emitterRing = makeMesh('ico_cradle_emitter_ring', emitterRingGeo, matGlow, false);
    emitterRing.rotation.x = Math.PI * 0.5;
    emitterRing.position.set(0, cupBaseY + L.cupH * 0.78, 0);
    animGroup.add(emitterRing);
    emitterRingGeo.dispose();

    const prongGeo = makeRoundedBox(0.028 * S, 0.072 * S, 0.036 * S, 0.007 * S, 2, roleProfile.smoothness);
    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
        const prong = makeMesh(`ico_cradle_prong_${i}`, prongGeo, matMetal);
        prong.position.set(Math.sin(ang) * (L.rCupOuter * 0.96), cupBaseY + L.cupH * 0.82, Math.cos(ang) * (L.rCupOuter * 0.96));
        prong.rotation.y = ang;
        prong.rotation.x = -0.28;
        animGroup.add(prong);
    }
    prongGeo.dispose();

    const pinBotY = cupBaseY + L.cupH * 0.25;
    const pinTopY = L.icoCenterY - L.rIco + 0.028 * S;
    makeStrutBetween('ico_axis_spindle', [0, pinBotY, 0], [0, pinTopY, 0], [0.018 * S, 0.013 * S], matMetal, {
        embedA: 0.012 * S, embedB: 0.018 * S, radialSeg: 10, parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.icoCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rawIcoGeo = new THREE.IcosahedronGeometry(L.rIco, 0);
    const posAttr = rawIcoGeo.getAttribute('position');
    const uniqueVerts = [];
    const vertKeyMap = new Map();
    const edgeSet = new Set();
    const edgePairs = [];

    const getVertIndex = (x, y, z) => {
        const key = `${Math.round(x * 1000)},${Math.round(y * 1000)},${Math.round(z * 1000)}`;
        if (vertKeyMap.has(key)) return vertKeyMap.get(key);
        const idx = uniqueVerts.length;
        uniqueVerts.push([x, y, z]);
        vertKeyMap.set(key, idx);
        return idx;
    };

    for (let i = 0; i < posAttr.count; i += 3) {
        const i0 = getVertIndex(posAttr.getX(i), posAttr.getY(i), posAttr.getZ(i));
        const i1 = getVertIndex(posAttr.getX(i + 1), posAttr.getY(i + 1), posAttr.getZ(i + 1));
        const i2 = getVertIndex(posAttr.getX(i + 2), posAttr.getY(i + 2), posAttr.getZ(i + 2));
        for (const [a, b] of [[i0, i1], [i1, i2], [i2, i0]]) {
            const lo = Math.min(a, b);
            const hi = Math.max(a, b);
            const eKey = `${lo}_${hi}`;
            if (!edgeSet.has(eKey)) {
                edgeSet.add(eKey);
                edgePairs.push([lo, hi]);
            }
        }
    }

    const bodyGeo = bakeConvexEdgeHighlight(makeFaceted(rawIcoGeo));
    const icoBodyMesh = markNamedPart(makeMesh('ico_polyhedron_body', bodyGeo, matBody));
    corePivot.add(icoBodyMesh);

    if (L.hasCageFrame) {
        for (let eIdx = 0; eIdx < edgePairs.length; eIdx++) {
            const [a, b] = edgePairs[eIdx];
            makeStrutBetween(`ico_edge_strut_${eIdx}`, uniqueVerts[a], uniqueVerts[b], L.rStrut, matMetal, {
                embed: 0.008 * S, radialSeg: 6, parent: corePivot
            });
        }
        const vertSphereGeo = new THREE.SphereGeometry(L.rVertex, 10, 8);
        const vertCoreGeo = new THREE.SphereGeometry(L.rVertex * 0.56, 8, 6);
        for (let vIdx = 0; vIdx < uniqueVerts.length; vIdx++) {
            const [vx, vy, vz] = uniqueVerts[vIdx];
            const isPolar = Math.abs(vy) > L.rIco * 0.80;
            const vMesh = makeMesh(`ico_vertex_hub_${vIdx}`, isPolar ? vertCoreGeo : vertSphereGeo, isPolar ? matGlow : matMetal, !isPolar);
            vMesh.position.set(vx, vy, vz);
            corePivot.add(vMesh);
        }
        vertSphereGeo.dispose();
        vertCoreGeo.dispose();
    } else {
        const glassShellGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rIco * 1.045, 0));
        const glassShell = markNamedPart(makeMesh('ico_glass_shell', glassShellGeo, matGlass, false));
        glassShell.userData.allowFloat = true;
        corePivot.add(glassShell);

        const capGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.036 * S, 0.022 * S], [0, 0.028 * S]], 12);
        const topCap = makeMesh('ico_pole_cap_top', capGeo, matMetal);
        topCap.position.set(0, L.rIco * 0.94, 0);
        const botCap = makeMesh('ico_pole_cap_bot', capGeo, matMetal);
        botCap.rotation.x = Math.PI;
        botCap.position.set(0, -L.rIco * 0.94, 0);
        corePivot.add(topCap, botCap);
    }

    if (L.orbitRingCount >= 1) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.icoCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Geo = new THREE.TorusGeometry(L.rOrbit1, 0.015 * S, 10, 40);
        const ring1Mesh = makeMesh('ico_orbit_ring_1', ring1Geo, matMetal);
        ring1Mesh.rotation.set(0.44, 0, 0.24);
        ring1Mesh.userData.allowFloat = true;
        ring1Pivot.add(ring1Mesh);
        ring1Geo.dispose();

        const node1Geo = new THREE.SphereGeometry(0.026 * S, 10, 8);
        for (const sgn of [-1, 1]) {
            const bead = makeMesh(`ico_orbit1_node_${sgn > 0 ? 'a' : 'b'}`, node1Geo, matGlow, false);
            bead.position.set(sgn * L.rOrbit1, 0, 0);
            bead.userData.allowFloat = true;
            ring1Mesh.add(bead);
        }
        node1Geo.dispose();
    }

    if (L.orbitRingCount >= 2) {
        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.icoCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Geo = new THREE.TorusGeometry(L.rOrbit2, 0.012 * S, 10, 44);
        const ring2Mesh = makeMesh('ico_orbit_ring_2', ring2Geo, matDarkMetal);
        ring2Mesh.rotation.set(-0.56, 0.30, -0.34);
        ring2Mesh.userData.allowFloat = true;
        ring2Pivot.add(ring2Mesh);
        ring2Geo.dispose();

        const node2Geo = new THREE.SphereGeometry(0.022 * S, 8, 6);
        for (const sgn of [-1, 1]) {
            const bead = makeMesh(`ico_orbit2_node_${sgn > 0 ? 'a' : 'b'}`, node2Geo, matGlow, false);
            bead.position.set(0, sgn * L.rOrbit2, 0);
            bead.userData.allowFloat = true;
            ring2Mesh.add(bead);
        }
        node2Geo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.icoCenterY + L.rIco + 0.18 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_icosahedron_showcase', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}