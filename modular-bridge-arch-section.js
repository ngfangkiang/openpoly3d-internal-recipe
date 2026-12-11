// Asset: modular_bridge_arch_section | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Archetype: road_track_bridge (#13) | Rig: static_diorama | 6.0m Locked Grid Snap
// Civil-engineering vaulted stone/steel arch bridge span with flush Z seams, spandrel ribs, and night beacons.

export const meta = {
    id: 'modular_bridge_arch_section',
    name: 'Modular Bridge Arch Section',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_bridge_6m', 'tiling_surface', 'navigable_span'],
    sceneTags: ['bridge', 'arch', 'modular', 'viaduct', 'road', 'span', 'civil_engineering'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_viaduct', options: ['granite_viaduct', 'steel_riveted', 'sandstone_heritage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 2.2, min: 1.6, max: 2.8, step: 0.2 },
        strutCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 2 },
        hasLanternParapet: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Granite Viaduct Span',
            values: { colorway: 'granite_viaduct', accentColor: '', archHeight: 2.2, strutCount: 4, hasLanternParapet: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Open Arch',
            values: { colorway: 'granite_viaduct', accentColor: '', archHeight: 1.6, strutCount: 2, hasLanternParapet: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Riveted Steel Span',
            values: { colorway: 'steel_riveted', accentColor: '', archHeight: 2.8, strutCount: 6, hasLanternParapet: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Beacon Crossing',
            values: { colorway: 'steel_riveted', accentColor: '#FF9E2C', archHeight: 2.4, strutCount: 4, hasLanternParapet: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Sandstone Heritage Span',
            values: { colorway: 'sandstone_heritage', accentColor: '#00E5FF', archHeight: 2.0, strutCount: 6, hasLanternParapet: false, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_bridge_abutment',
        'modular_bridge_suspension_tower',
        'modular_tunnel_portal',
        'golden_city_asphalt_road'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_viaduct', 'steel_riveted', 'sandstone_heritage'], 'granite_viaduct');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 1.6, 2.8, 2.2);
    const strutCount = clampInt(options.strutCount, 2, 6, 4);
    const hasLanternParapet = options.hasLanternParapet !== undefined ? Boolean(options.hasLanternParapet) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, strutCount, hasLanternParapet, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        granite_viaduct: {
            asphalt: '#2E333B',
            stone: '#7A828E',
            trim: '#9BA3AF',
            steel: '#4B5563',
            brass: '#D4A24C',
            stripe: '#F2C94C',
            glass: '#A8DCFA',
            glow: '#FF9E2C'
        },
        steel_riveted: {
            asphalt: '#262B33',
            stone: '#525964',
            trim: '#737D8C',
            steel: '#3A414A',
            brass: '#C9963B',
            stripe: '#EFE5D4',
            glass: '#8FD3F4',
            glow: '#FF9E2C'
        },
        sandstone_heritage: {
            asphalt: '#3D3B38',
            stone: '#C5A67C',
            trim: '#DEC69E',
            steel: '#464C54',
            brass: '#D4A24C',
            stripe: '#F5E6C4',
            glass: '#B8E4F8',
            glow: '#FFAE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_viaduct;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        roadW: 4.2,
        walkW: 0.9,
        totalW: 6.0,
        deckY: archHeight,
        deckThick: 0.24,
        curbH: 0.18,
        walkTopY: archHeight + 0.18,
        parapetW: 0.28,
        parapetH: 0.72,
        copingH: 0.09,
        pierDepth: 0.66,
        archHalfSpan: 2.34,
        springY: archHeight * 0.34,
        archCrownY: archHeight - 0.42,
        vaultW: 5.22,
        smooth: roleProfile.smoothness || 2.5
    });

    const matAsphalt = makeMat('mat_bridge_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.89, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matStone = makeMat('mat_bridge_stone', 'primary_surface', {
        color: pal.stone, roughness: 0.84, metalness: 0.04, microTexture: true, microKind: 'stone',
        aoMode: 'warm', aoBottom: 0.76, aoTop: 1.04
    });
    const matTrim = makeMat('mat_bridge_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.06, microTexture: true, microKind: 'stone'
    });
    const matSteel = makeMat('mat_bridge_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_bridge_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matStripe = makeMat('mat_bridge_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.62, metalness: 0.02
    });
    const matGlass = makeMat('mat_bridge_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.16, transparent: true, opacity: 0.54, depthWrite: false
    });
    const matGlow = makeMat('mat_bridge_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_bridge_plaque', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B313A';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#F2E5C6';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SPAN 06', w * 0.5, h * 0.36, w - 70);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 38px sans-serif';
        ctx.fillText('MAX LOAD 40T', w * 0.5, h * 0.68, w - 70);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.35, alphaTest: 0.3, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_viaduct;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_asphalt) matByName.mat_bridge_asphalt.color.set(p.asphalt);
        if (matByName.mat_bridge_stone) matByName.mat_bridge_stone.color.set(p.stone);
        if (matByName.mat_bridge_trim) matByName.mat_bridge_trim.color.set(p.trim);
        if (matByName.mat_bridge_steel) matByName.mat_bridge_steel.color.set(p.steel);
        if (matByName.mat_bridge_brass) matByName.mat_bridge_brass.color.set(p.brass);
        if (matByName.mat_bridge_stripe) matByName.mat_bridge_stripe.color.set(p.stripe);
        if (matByName.mat_bridge_glass) matByName.mat_bridge_glass.color.set(p.glass);
        if (matByName.mat_bridge_glow) {
            matByName.mat_bridge_glow.color.set(g);
            setDayEmissive(matByName.mat_bridge_glow, g, 0.25);
            setNightEmissive(matByName.mat_bridge_glow, g, 1.55);
        }
    });

    // Helper: evaluate arch intrados Y at any Z within [-archHalfSpan, +archHalfSpan]
    const evalArchY = (zVal) => {
        const u = Math.max(-1, Math.min(1, zVal / L.archHalfSpan));
        const rise = L.archCrownY - L.springY;
        return L.springY + rise * Math.sqrt(Math.max(0, 1 - u * u));
    };

    // 1. Primary Massing: Sculpted Arch Vault & Outer Voussoir Rings (keep strictly inside z = ±2.995m)
    const archSteps = lodSeg(14, 10);
    const spandrelTopY = L.deckY - L.deckThick + 0.02;
    const vaultPts = [
        [-L.halfSnap + 0.02, 0.0],
        [-L.archHalfSpan, 0.0],
        [-L.archHalfSpan, L.springY]
    ];
    for (let i = 1; i < archSteps; i++) {
        const ang = Math.PI * (1 - i / archSteps);
        const zu = Math.cos(ang) * L.archHalfSpan;
        const yv = L.springY + (L.archCrownY - L.springY) * Math.sin(ang);
        vaultPts.push([zu, yv]);
    }
    vaultPts.push(
        [L.archHalfSpan, L.springY],
        [L.archHalfSpan, 0.0],
        [L.halfSnap - 0.02, 0.0],
        [L.halfSnap - 0.02, spandrelTopY],
        [-L.halfSnap + 0.02, spandrelTopY]
    );

    const vaultGeo = makeBeveledExtrude(vaultPts, L.vaultW, 0.015, {
        axis: 'x', bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.08
    });
    const archVault = markNamedPart(makeMesh('bridge_arch_vault', vaultGeo, matStone));
    archVault.position.set(0, 0, 0);
    animGroup.add(archVault);

    // Outer proud arch fascia ring (voussoir arch molding) on ±X
    const ringThick = 0.24;
    const ringPts = [];
    for (let i = 0; i <= archSteps; i++) {
        const ang = Math.PI * (1 - i / archSteps);
        const zu = Math.cos(ang) * (L.archHalfSpan + 0.04);
        const yv = L.springY + (L.archCrownY - L.springY) * Math.sin(ang);
        ringPts.push([zu, yv]);
    }
    for (let i = archSteps; i >= 0; i--) {
        const ang = Math.PI * (1 - i / archSteps);
        const zu = Math.cos(ang) * (L.archHalfSpan + 0.24);
        const yv = Math.min(spandrelTopY - 0.02, L.springY + (L.archCrownY - L.springY + 0.22) * Math.sin(ang));
        ringPts.push([zu, yv]);
    }
    const ringGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ringPts, ringThick, 0.014, {
        axis: 'x', bevelSegments: 2, smoothBevel: true
    }));

    // 2. Roadway Deck, Expansion Joints, Raised Solid Lane Markings & Recessed Drains
    const roadDeck = markNamedPart(makeMesh(
        'bridge_road_deck',
        makeRoundedBox(L.roadW, L.deckThick, L.snap, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matAsphalt
    ));
    roadDeck.position.set(0, L.deckY - L.deckThick * 0.5, 0);
    animGroup.add(roadDeck);

    // Metallic expansion joint strips near z = ±2.92m (proud by 0.014m, no polygonOffset)
    const expJointGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW - 0.06, 0.026, 0.14, 0.005, 1, 2.6));
    for (const sgnZ of [-1, 1]) {
        const ej = markNamedPart(makeMesh(`bridge_expansion_joint_${sgnZ > 0 ? 'exit' : 'entry'}`, expJointGeo, matSteel));
        ej.position.set(0, L.deckY + 0.002, sgnZ * (L.halfSnap - 0.09));
        animGroup.add(ej);
    }
    expJointGeo.dispose();

    // Solid raised center dashes (>= 0.014m tall, no polygonOffset)
    const dashCount = 3;
    const dashGeo = makeRoundedBox(0.14, 0.016, 1.04, 0.004, 1, 2.8);
    for (let i = 0; i < dashCount; i++) {
        const dz = -L.halfSnap + (i + 0.5) * (L.snap / dashCount);
        const dash = makeMesh(`bridge_center_dash_${i + 1}`, dashGeo, matStripe);
        dash.position.set(0, L.deckY + 0.008, dz);
        animGroup.add(dash);
    }
    dashGeo.dispose();

    // Shared secondary/tertiary geometries
    const drainGeo = makeRecessedPanel(0.36, 0.06, 0.54, 0.04, 0.04, 0.006, { upAxis: '+y' });
    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.36, 0.38, 0.018, { segments: 2, smoothness: 2.5, taper: 1.24 }));
    const plinthGeo = makeRoundedBox(0.56, 0.38, L.pierDepth, 0.02, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, L.deckY - 0.36, 0.56, 0.018, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.24, 0.60, 0.016, { segments: 1, smoothness: 2.5, taper: 1.18, flatAxes: ['z'] }));
    const parapetRecessGeo = makeRecessedPanel(0.06, 0.44, 1.56, 0.06, 0.036, 0.008, { upAxis: '+x' });
    const parapetRecessNegGeo = makeRecessedPanel(0.06, 0.44, 1.56, 0.06, 0.036, 0.008, { upAxis: '-x' });
    const plaqueHostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.42, 0.84, 0.012, 1, 2.6));
    const catEyeGeo = makeRoundedBox(0.08, 0.024, 0.08, 0.006, 1, 2.6);
    const rivetGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.028, 6);
    rivetGeo.rotateZ(Math.PI * 0.5);

    // Optional lantern & handrail shared geometries
    const rPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075, 0.34, 0.075, 0.010, 1, 2.6));
    const rBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065, 0.065, L.snap, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }));
    const lampPoleGeo = makeLatheProfile([
        [0, 0], [0.12, 0], [0.12, 0.10], [0.095, 0.16], [0.062, 0.28],
        [0.052, 1.12], [0.072, 1.18], [0.048, 1.24], [0.042, 1.72], [0, 1.74]
    ], lodSeg(10, 8));
    const lampHeadGeo = makeLatheProfile([
        [0, 0], [0.06, 0], [0.13, 0.08], [0.14, 0.26], [0.18, 0.30], [0.06, 0.40], [0, 0.42]
    ], lodSeg(8, 6));
    const lampCoreGeo = makeRoundedBox(0.11, 0.18, 0.11, 0.02, 1, 2.4);
    const lampGlassGeo = makeRoundedBox(0.17, 0.20, 0.17, 0.022, 1, 2.4);
    const navHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.16, 0.16, 0.014, 1, 2.5));
    const navLensGeo = makeRoundedBox(0.06, 0.10, 0.10, 0.012, 1, 2.5);

    const sidewalks = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';

        // Outer arch fascia ring (non-coplanar with vault)
        const ring = markNamedPart(makeMesh(`bridge_arch_ring_${tag}`, ringGeo, matTrim));
        ring.position.set(sgn * (L.vaultW * 0.5 + ringThick * 0.5 - 0.02), 0, 0);
        animGroup.add(ring);

        // Keystone crown medallion
        const keystone = markNamedPart(makeMesh(`bridge_keystone_${tag}`, keystoneGeo, matTrim));
        keystone.position.set(sgn * (L.vaultW * 0.5 + ringThick - 0.04), L.archCrownY + 0.16, 0);
        animGroup.add(keystone);

        // Brass rivets flanking keystone
        for (const rz of [-0.14, 0.14]) {
            const rv = makeMesh(`keystone_rivet_${tag}_${rz > 0 ? 'p' : 'n'}`, rivetGeo, matBrass);
            rv.position.set(sgn * (L.vaultW * 0.5 + ringThick + 0.12), L.archCrownY + 0.16, rz);
            animGroup.add(rv);
        }

        // End pier plinths, pilasters & corbels at z = ±3.0m
        for (const sgnZ of [-1, 1]) {
            const zTag = sgnZ > 0 ? 'exit' : 'entry';
            const pierX = sgn * (L.totalW * 0.5 - 0.24);
            const plinthZ = sgnZ * (L.halfSnap - L.pierDepth * 0.5);

            const plinth = markNamedPart(makeMesh(`bridge_pier_plinth_${tag}_${zTag}`, plinthGeo, matTrim));
            plinth.position.set(pierX, 0.19, plinthZ);
            animGroup.add(plinth);

            const pilaster = makeMesh(`bridge_pier_pilaster_${tag}_${zTag}`, pilasterGeo, matStone);
            pilaster.position.set(pierX, 0.36 + (L.deckY - 0.36) * 0.5, sgnZ * (L.halfSnap - 0.28));
            animGroup.add(pilaster);

            const corbel = makeMesh(`bridge_pier_corbel_${tag}_${zTag}`, corbelGeo, matTrim);
            corbel.position.set(pierX, L.deckY - 0.14, sgnZ * (L.halfSnap - 0.30));
            animGroup.add(corbel);
        }

        // Spandrel structural ribs (driven by strutCount knob)
        const ribBaseX = sgn * (L.vaultW * 0.5 + 0.08);
        for (let i = 0; i < strutCount; i++) {
            const frac = (i + 0.5) / strutCount;
            const zPos = -1.96 + frac * 3.92;
            if (Math.abs(zPos) < 0.28) continue;
            const yArch = evalArchY(zPos);
            const ribTopY = L.deckY - 0.04;
            if (ribTopY - yArch > 0.12) {
                const rib = makeStrutBetween(
                    `spandrel_rib_${tag}_${i + 1}`,
                    [ribBaseX, yArch - 0.04, zPos],
                    [ribBaseX, ribTopY, zPos],
                    [0.062, 0.056],
                    matSteel,
                    { embed: 0.025, radialSeg: 8, parent: animGroup }
                );
                if (i === 0) markNamedPart(rib);
            }
        }

        // Sidewalk slab (butt-jointed to roadDeck at x = ±roadW*0.5, flush at z = ±3.0m)
        const swH = L.deckThick + L.curbH;
        const sw = markNamedPart(makeMesh(
            `bridge_sidewalk_${tag}`,
            makeRoundedBox(L.walkW, swH, L.snap, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
            matTrim
        ));
        sw.position.set(sgn * (L.roadW * 0.5 + L.walkW * 0.5), L.walkTopY - swH * 0.5, 0);
        animGroup.add(sw);
        sidewalks.push(sw);

        // Raised solid road edge stripe
        const edgeLine = makeMesh(
            `bridge_edge_line_${tag}`,
            makeRoundedBox(0.10, 0.015, L.snap - 0.24, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
            matStripe
        );
        edgeLine.position.set(sgn * (L.roadW * 0.5 - 0.20), L.deckY + 0.0075, 0);
        animGroup.add(edgeLine);

        // Recessed cast-iron storm drain in gutter
        const drain = markNamedPart(makeMesh(`bridge_storm_drain_${tag}`, drainGeo, matSteel));
        drain.position.set(sgn * (L.roadW * 0.5 - 0.22), L.deckY - 0.024, sgn * 1.45);
        animGroup.add(drain);

        // Cat's-eye night reflectors along curb
        for (const rz of [-1.8, 0, 1.8]) {
            const ce = makeMesh(`bridge_cateye_${tag}_${rz}`, catEyeGeo, matGlow, false);
            ce.position.set(sgn * (L.roadW * 0.5 - 0.07), L.deckY + 0.012, rz);
            animGroup.add(ce);
        }

        // Parapet wall & stepped coping cap (non-coplanar width step >= 0.03m)
        const parX = sgn * (L.totalW * 0.5 - L.parapetW * 0.5);
        const parWall = markNamedPart(makeMesh(
            `bridge_parapet_wall_${tag}`,
            makeRoundedBox(L.parapetW, L.parapetH, L.snap, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
            matStone
        ));
        parWall.position.set(parX, L.walkTopY + L.parapetH * 0.5 - 0.02, 0);
        animGroup.add(parWall);

        const copingY = L.walkTopY + L.parapetH - 0.02 + L.copingH * 0.5;
        const coping = markNamedPart(makeMesh(
            `bridge_parapet_coping_${tag}`,
            makeRoundedBox(L.parapetW + 0.07, L.copingH, L.snap, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
            matTrim
        ));
        coping.position.set(parX, copingY, 0);
        animGroup.add(coping);

        // Outer parapet recessed architectural relief panels (recess floor strictly proud of outer wall)
        for (const pz of [-1.62, 1.62]) {
            const rec = makeMesh(
                `parapet_relief_${tag}_${pz > 0 ? 'exit' : 'entry'}`,
                sgn > 0 ? parapetRecessGeo : parapetRecessNegGeo,
                matTrim
            );
            rec.position.set(sgn * (L.totalW * 0.5 + 0.016), L.walkTopY + L.parapetH * 0.48, pz);
            animGroup.add(rec);
        }

        // Center bridge load-limit plaque + 512px decal
        const plaqueHost = makeMesh(`bridge_plaque_frame_${tag}`, plaqueHostGeo, matSteel);
        plaqueHost.position.set(sgn * (L.totalW * 0.5 + 0.022), L.walkTopY + L.parapetH * 0.48, 0);
        animGroup.add(plaqueHost);
        mountSurfaceDecal(`bridge_plaque_decal_${tag}`, plaqueHost, matPlaque, [0.76, 0.36], {
            face: sgn > 0 ? '+x' : '-x',
            surfaceOffset: 0.0045,
            parent: animGroup
        });

        // Optional Lantern Stanchions, Upper Safety Handrail & Navigation Beacons
        if (hasLanternParapet) {
            const copingTopY = copingY + L.copingH * 0.5;
            for (const pz of [-2.4, -1.2, 1.2, 2.4]) {
                const rPost = makeMesh(`parapet_rail_post_${tag}_${pz}`, rPostGeo, matSteel);
                rPost.position.set(parX, copingTopY + 0.15, pz);
                animGroup.add(rPost);
            }
            const handrail = markNamedPart(makeMesh(`parapet_handrail_${tag}`, rBeamGeo, matSteel));
            handrail.position.set(parX, copingTopY + 0.31, 0);
            animGroup.add(handrail);

            // Center heritage lamp stanchion embedded into coping
            const pole = markNamedPart(makeMesh(`bridge_lamp_post_${tag}`, lampPoleGeo, matSteel));
            pole.position.set(parX, copingTopY - 0.03, 0);
            animGroup.add(pole);

            const armPts = [
                [parX, copingTopY + 1.56, 0],
                [parX - sgn * 0.20, copingTopY + 1.72, 0],
                [parX - sgn * 0.44, copingTopY + 1.66, 0]
            ];
            const armGeo = makeTaperedTube(armPts, [0.036, 0.028, 0.024], lodSeg(10, 8), 8);
            const arm = makeMesh(`bridge_lamp_arm_${tag}`, armGeo, matSteel);
            animGroup.add(arm);

            const headX = parX - sgn * 0.44;
            const headY = copingTopY + 1.28;
            const head = makeMesh(`bridge_lamp_head_${tag}`, lampHeadGeo, matBrass);
            head.position.set(headX, headY, 0);
            animGroup.add(head);

            const lCore = makeMesh(`bridge_lamp_core_${tag}`, lampCoreGeo, matGlow, false);
            lCore.position.set(headX, headY + 0.16, 0);
            animGroup.add(lCore);

            const lGlass = makeMesh(`bridge_lamp_glass_${tag}`, lampGlassGeo, matGlass, false);
            lGlass.position.set(headX, headY + 0.16, 0);
            animGroup.add(lGlass);

            // Under-arch navigation beacon on keystone flank
            const navX = sgn * (L.vaultW * 0.5 + ringThick + 0.10);
            const navY = L.archCrownY + 0.16;
            const navH = markNamedPart(makeMesh(`bridge_nav_beacon_${tag}`, navHousingGeo, matSteel));
            navH.position.set(navX, navY, 0);
            animGroup.add(navH);

            const navLens = makeMesh(`bridge_nav_lens_${tag}`, navLensGeo, matGlow, false);
            navLens.position.set(navX + sgn * 0.06, navY, 0);
            animGroup.add(navLens);
        }
    }

    // Under-arch transverse steel tie-beams for underside structural realism
    const tieZList = strutCount >= 6 ? [-1.5, 0, 1.5] : (strutCount >= 4 ? [-1.2, 1.2] : [0]);
    for (let i = 0; i < tieZList.length; i++) {
        const tz = tieZList[i];
        const ty = evalArchY(tz) + 0.05;
        makeStrutBetween(
            `arch_soffit_tie_${i + 1}`,
            [-L.vaultW * 0.5 + 0.05, ty, tz],
            [L.vaultW * 0.5 - 0.05, ty, tz],
            [0.058, 0.058],
            matSteel,
            { embed: 0.04, radialSeg: 8, parent: animGroup }
        );
    }

    // Dispose shared temporary geometries
    ringGeo.dispose(); keystoneGeo.dispose(); plinthGeo.dispose(); pilasterGeo.dispose();
    corbelGeo.dispose(); drainGeo.dispose(); parapetRecessGeo.dispose(); parapetRecessNegGeo.dispose();
    plaqueHostGeo.dispose(); catEyeGeo.dispose(); rivetGeo.dispose(); rPostGeo.dispose();
    rBeamGeo.dispose(); lampPoleGeo.dispose(); lampHeadGeo.dispose(); lampCoreGeo.dispose();
    lampGlassGeo.dispose(); navHousingGeo.dispose(); navLensGeo.dispose();

    // Sockets & Analytical Colliders (deck + twin piers, leaving arch span open underneath)
    addSocket('entry_port', animGroup, [0, L.deckY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider([roadDeck, ...sidewalks], {
        name: 'col_bridge_deck',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
    });
    const pierColH = Math.max(0.4, L.deckY - L.deckThick);
    for (const sgnZ of [-1, 1]) {
        addCollider({
            name: `col_bridge_pier_${sgnZ > 0 ? 'exit' : 'entry'}`,
            type: 'box',
            parentNode: animGroup,
            center: [0, pierColH * 0.5, sgnZ * (L.halfSnap - L.pierDepth * 0.5)],
            halfExtents: [L.totalW * 0.5, pierColH * 0.5, L.pierDepth * 0.5],
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}