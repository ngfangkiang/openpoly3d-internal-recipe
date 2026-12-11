// Asset: alien_signal_tower | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (#15) | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'alien_signal_tower',
    name: 'Alien Signal Tower',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['signal_beacon', 'rotary_emitter', 'night_glow', 'equippable_sockets'],
    sceneTags: ['alien', 'exoplanet', 'tower', 'signal', 'beacon', 'scifi', 'structure', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_cyan', options: ['obsidian_cyan', 'xeno_violet', 'amber_chitin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 7.6, min: 6.2, max: 9.2, step: 0.5 },
        hasRelayPods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Cyan Relay', values: { colorway: 'obsidian_cyan', accentColor: '', towerHeight: 7.6, hasRelayPods: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Spire', values: { colorway: 'amber_chitin', accentColor: '', towerHeight: 6.2, hasRelayPods: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Xeno Beacon', values: { colorway: 'xeno_violet', accentColor: '', towerHeight: 9.2, hasRelayPods: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Pulse Transceiver', values: { colorway: 'obsidian_cyan', accentColor: '#00E5FF', towerHeight: 8.2, hasRelayPods: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Monolith Obelisk', values: { colorway: 'xeno_violet', accentColor: '#FF3B6B', towerHeight: 7.6, hasRelayPods: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['exoplanet_crystal_cluster', 'alien_bio_dome', 'xeno_plasma_turret', 'exoplanet_spore_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        makeStrutBetween, wrapRibbonOnSurface, placeOnPlinth,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_cyan', 'xeno_violet', 'amber_chitin'], 'obsidian_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 6.2, 9.2, 7.6);
    const hasRelayPods = options.hasRelayPods !== undefined ? Boolean(options.hasRelayPods) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasRelayPods, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_cyan: { basalt: '#3E4654', carapace: '#2D3546', rib: '#1F2533', metal: '#9AA8B8', crystal: '#5EE4FF', glow: '#00E5FF' },
        xeno_violet: { basalt: '#433C52', carapace: '#3B2D54', rib: '#241B36', metal: '#B8A8C8', crystal: '#FF6B9E', glow: '#FF3B6B' },
        amber_chitin: { basalt: '#4D443B', carapace: '#4A3A2E', rib: '#2E231C', metal: '#D4A24C', crystal: '#FFC266', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalH = towerHeight * S;
    const plinthH = 0.56 * S;
    const tier2H = 0.42 * S;
    const shaftBaseY = plinthH + tier2H - 0.04 * S;
    const shaftH = totalH * 0.52;
    const cradleY = shaftBaseY + shaftH;
    const emitterSpanH = totalH * 0.24;
    const emitterY = cradleY + emitterSpanH * 0.52;
    const crownY = cradleY + emitterSpanH;
    const crownH = totalH * 0.14;

    const L = strictLayout({
        S, totalH,
        rPlinth: 2.35 * S, plinthH,
        rTier2: 1.72 * S, tier2H,
        shaftBaseY, shaftH,
        rShaftBot: 1.18 * S, rShaftMid: 0.78 * S, rShaftTop: 0.92 * S,
        cradleY, rCradle: 1.24 * S,
        emitterSpanH, emitterY,
        rRingOuter: 0.92 * S, rRingInner: 0.62 * S, rCore: 0.30 * S,
        rArmClear: 1.28 * S,
        crownY, crownH, rCrown: 0.52 * S,
        rPod: 0.42 * S
    });

    const evalShaftRadius = (y) => {
        const t = clamp((y - L.shaftBaseY) / L.shaftH, 0, 1, 0);
        if (t < 0.65) {
            const u = t / 0.65;
            return L.rShaftBot * (1 - u) + L.rShaftMid * u;
        }
        const u = (t - 0.65) / 0.35;
        return L.rShaftMid * (1 - u) + L.rShaftTop * u;
    };

    const matBasalt = makeMat('mat_alien_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.88, metalness: 0.03, microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matCarapace = makeMat('mat_alien_carapace', 'primary_surface', {
        color: pal.carapace, roughness: 0.44, metalness: 0.18, microKind: 'panel_lines',
        aoMode: 'cool', weathering: 'subtle'
    });
    const matRib = makeMat('mat_alien_rib', 'secondary_trim', {
        color: pal.rib, roughness: 0.62, metalness: 0.16, microKind: 'carbon_weave', aoMode: 'cool'
    });
    const matMetal = makeMat('mat_alien_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matCrystal = makeMat('mat_alien_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.65 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });
    const matCore = makeMat('mat_alien_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.85, pulseAmpRange: [0.78, 1.32] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_alien_basalt) matByName.mat_alien_basalt.color.set(p.basalt);
        if (matByName.mat_alien_carapace) matByName.mat_alien_carapace.color.set(p.carapace);
        if (matByName.mat_alien_rib) matByName.mat_alien_rib.color.set(p.rib);
        if (matByName.mat_alien_metal) matByName.mat_alien_metal.color.set(p.metal);
        if (matByName.mat_alien_crystal) {
            matByName.mat_alien_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_alien_crystal, g, 0.18);
            setNightEmissive(matByName.mat_alien_crystal, g, 0.65);
        }
        if (matByName.mat_alien_core) {
            matByName.mat_alien_core.color.set(g);
            setDayEmissive(matByName.mat_alien_core, g, 0.48);
            setNightEmissive(matByName.mat_alien_core, g, 1.75);
        }
    });

    // 1. Stepped Exoplanet Plinth & Rock Base
    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth * 0.96, L.plinthH * 0.72],
        [L.rPlinth * 0.86, L.plinthH], [0, L.plinthH]
    ], 8)));
    const plinthBase = markNamedPart(makeMesh('tower_plinth_base', plinthGeo, matBasalt));
    animGroup.add(plinthBase);
    plinthGeo.dispose();

    const tier2Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.plinthH - 0.03 * S], [L.rTier2, L.plinthH - 0.03 * S],
        [L.rTier2 * 0.94, L.plinthH + L.tier2H * 0.75],
        [L.rTier2 * 0.82, L.plinthH + L.tier2H], [0, L.plinthH + L.tier2H]
    ], 8)));
    const plinthTier2 = markNamedPart(makeMesh('tower_plinth_tier2', tier2Geo, matRib));
    animGroup.add(plinthTier2);
    tier2Geo.dispose();

    const entryStep = markNamedPart(makeMesh('tower_entry_step', bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.24 * S, 0.68 * S, 0.04 * S, 2, 2.4)), matMetal));
    entryStep.position.set(0, L.plinthH + 0.10 * S, L.rTier2 * 0.86);
    animGroup.add(entryStep);

    // Exoplanet basalt boulders seated strictly inside plinth footprint
    const boulderGeo = makeFaceted(makeSmoothBlob(0.32 * S, { wSeg: 9, hSeg: 7, amp: 0.16, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05 }));
    for (const [bi, bx, bz, bs] of [
        [1, -0.72, 0.56, 1.0],
        [2, 0.74, -0.58, 0.92],
        [3, -0.64, -0.66, 1.12]
    ]) {
        const rock = makeMesh(`exoplanet_boulder_${bi}`, boulderGeo, matBasalt);
        rock.scale.setScalar(bs);
        rock.rotation.y = rand() * Math.PI * 2;
        placeOnPlinth(rock, plinthBase, { xRatio: bx, zRatio: bz, margin: 0.18 * S, embed: 0.08 * S });
        animGroup.add(rock);
    }
    boulderGeo.dispose();

    // 2. Tapered Alien Monolith Shaft, Buttresses & Collars
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.shaftBaseY],
        [L.rShaftBot, L.shaftBaseY],
        [L.rShaftBot * 0.92, L.shaftBaseY + L.shaftH * 0.22],
        [L.rShaftMid, L.shaftBaseY + L.shaftH * 0.65],
        [L.rShaftTop * 0.94, L.shaftBaseY + L.shaftH * 0.88],
        [L.rShaftTop, L.cradleY + 0.04 * S],
        [0, L.cradleY + 0.04 * S]
    ], 8));
    const shaftMesh = markNamedPart(makeMesh('tower_main_shaft', shaftGeo, matCarapace));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // 4 Swept Structural Buttress Fins
    const finPts = [
        [0, 0], [0.95 * S, 0], [0.82 * S, 0.36 * S],
        [0.44 * S, L.shaftH * 0.48], [0.16 * S, L.shaftH * 0.78], [0, L.shaftH * 0.82]
    ];
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.22 * S, 0.03 * S, { axis: 'x', cornerRadius: 0.04 * S, bevelSegments: 2 }));
    for (let fi = 0; fi < 4; fi++) {
        const ang = Math.PI * 0.25 + fi * Math.PI * 0.5;
        const buttress = makeMesh(`tower_buttress_${fi + 1}`, finGeo, matRib);
        const rAttach = L.rShaftBot * 0.72;
        buttress.position.set(Math.sin(ang) * rAttach, L.plinthH + 0.12 * S, Math.cos(ang) * rAttach);
        buttress.rotation.y = ang;
        animGroup.add(buttress);
    }
    finGeo.dispose();

    // 3 Stepped Armor Collar Rings
    for (const [ci, frac] of [[1, 0.24], [2, 0.56], [3, 0.84]]) {
        const cy = L.shaftBaseY + L.shaftH * frac;
        const rCollar = evalShaftRadius(cy) + 0.09 * S;
        const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, cy - 0.11 * S], [rCollar * 0.92, cy - 0.11 * S], [rCollar, cy - 0.04 * S],
            [rCollar, cy + 0.05 * S], [rCollar * 0.92, cy + 0.11 * S], [0, cy + 0.11 * S]
        ], 8));
        animGroup.add(makeMesh(`tower_collar_ring_${ci}`, collarGeo, matMetal));
        collarGeo.dispose();
    }

    // Helical Alien Conduit Ribbon hugging the tapered shaft
    const ribbonGeo = wrapRibbonOnSurface((y) => evalShaftRadius(y) + 0.045 * S, L.shaftBaseY + 0.45 * S, L.cradleY - 0.28 * S, {
        turns: 1.25, samples: 30, thickness: 0.075 * S, width: 0.14 * S, embed: 0.02 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('tower_helical_conduit', ribbonGeo, matMetal)));
    ribbonGeo.dispose();

    // 4 Vertical Illuminated Power Slits (Front, Back, Left, Right for 4-view polish)
    const slitFrameGeo = makeRoundedBox(0.18 * S, L.shaftH * 0.34, 0.10 * S, 0.02 * S, 1, 2.4);
    const slitCoreGeo = makeRoundedBox(0.08 * S, L.shaftH * 0.28, 0.06 * S, 0.015 * S, 1, 2.5);
    const slitY = L.shaftBaseY + L.shaftH * 0.68;
    const rSlit = evalShaftRadius(slitY);
    for (let si = 0; si < 4; si++) {
        const ang = si * Math.PI * 0.5;
        const sf = makeMesh(`tower_power_slit_frame_${si + 1}`, slitFrameGeo, matRib);
        sf.position.set(Math.sin(ang) * (rSlit + 0.03 * S), slitY, Math.cos(ang) * (rSlit + 0.03 * S));
        sf.rotation.y = ang;
        const sc = makeMesh(`tower_power_slit_glow_${si + 1}`, slitCoreGeo, matCore, false);
        sc.position.set(Math.sin(ang) * (rSlit + 0.065 * S), slitY, Math.cos(ang) * (rSlit + 0.065 * S));
        sc.rotation.y = ang;
        animGroup.add(sf, sc);
    }
    slitFrameGeo.dispose();
    slitCoreGeo.dispose();

    // 3. Front Recessed Access Hatch (+Z) & 512px Alien Glyph Telemetry Plaque
    const hatchY = L.shaftBaseY + 0.88 * S;
    const rHatchWall = evalShaftRadius(hatchY - 0.52 * S);
    const hatchDepth = 0.26 * S;
    const hatchRecess = 0.14 * S;
    const hatchMesh = markNamedPart(makeMesh(
        'tower_access_hatch',
        makeRecessedPanel(0.84 * S, 1.06 * S, hatchDepth, 0.11 * S, hatchRecess, 0.02 * S),
        matRib
    ));
    hatchMesh.position.set(0, hatchY, rHatchWall + hatchDepth * 0.5 - 0.02 * S);
    animGroup.add(hatchMesh);

    const matGlyph = makeCanvasDecal('mat_alien_glyph_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: '#161B26', primaryColor: pal.metal, accentColor: glowHex });
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.18, h * 0.72, w * 0.64, h * 0.06);
        ctx2d.fillStyle = '#E8F7FF';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SIG-09', w * 0.5, h * 0.88, w * 0.72);
    }, {
        width: 512, height: 512, roughness: 0.24, metalness: 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('tower_glyph_plaque', hatchMesh, matGlyph, [0.56 * S, 0.74 * S], {
        face: '+z', insideRecess: true, recessDepth: hatchRecess, surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 4. Upper Emitter Cradle & 3-Arm Containment Cage (Clear of Rotary Sweep)
    const cradleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.cradleY - 0.06 * S], [L.rShaftTop * 0.96, L.cradleY - 0.06 * S],
        [L.rCradle, L.cradleY + 0.18 * S], [L.rCradle * 0.94, L.cradleY + 0.34 * S],
        [L.rCradle * 0.68, L.cradleY + 0.42 * S], [0, L.cradleY + 0.42 * S]
    ], 8));
    const cradleDeck = markNamedPart(makeMesh('tower_cradle_deck', cradleGeo, matCarapace));
    animGroup.add(cradleDeck);
    cradleGeo.dispose();

    const crownRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.crownY - 0.14 * S], [L.rCrown * 1.18, L.crownY - 0.14 * S],
        [L.rCrown * 1.28, L.crownY + 0.04 * S], [L.rCrown * 0.96, L.crownY + 0.18 * S],
        [0, L.crownY + 0.18 * S]
    ], 8));
    const crownHub = markNamedPart(makeMesh('tower_crown_hub', crownRingGeo, matRib));
    animGroup.add(crownHub);
    crownRingGeo.dispose();

    // 3 Curved Containment Pylons arching strictly OUTSIDE rRingOuter
    for (let ai = 0; ai < 3; ai++) {
        const ang = ai * (Math.PI * 2 / 3) + Math.PI / 6;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const armPts = [
            [sa * (L.rCradle * 0.84), L.cradleY + 0.22 * S, ca * (L.rCradle * 0.84)],
            [sa * L.rArmClear, L.cradleY + L.emitterSpanH * 0.32, ca * L.rArmClear],
            [sa * (L.rArmClear * 1.04), L.emitterY, ca * (L.rArmClear * 1.04)],
            [sa * (L.rArmClear * 0.92), L.cradleY + L.emitterSpanH * 0.78, ca * (L.rArmClear * 0.92)],
            [sa * (L.rCrown * 0.98), L.crownY + 0.02 * S, ca * (L.rCrown * 0.98)]
        ];
        const armGeo = makeTaperedTube(armPts, [0.14 * S, 0.12 * S, 0.10 * S, 0.095 * S, 0.085 * S], lodSeg(14, 8), 6, { profile: 'd_trim', aspect: 1.25 });
        animGroup.add(markNamedPart(makeMesh(`tower_containment_arm_${ai + 1}`, armGeo, matCarapace)));
        armGeo.dispose();

        const nodeCap = makeMesh(`tower_arm_capacitor_${ai + 1}`, makeRoundedBox(0.20 * S, 0.28 * S, 0.20 * S, 0.04 * S, 1, 2.4), matMetal);
        nodeCap.position.set(sa * (L.rArmClear * 1.06), L.emitterY, ca * (L.rArmClear * 1.06));
        nodeCap.rotation.y = ang;
        animGroup.add(nodeCap);
    }

    // 5. Rotary Emitter Mechanisms (Zeroed Pivots)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.emitterY, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 12, spinAxis: 'y' }
    }));
    const outerPts = [];
    const segRing = lodSeg(18, 12);
    for (let i = 0; i < segRing; i++) {
        const a = (i / segRing) * Math.PI * 2;
        outerPts.push([Math.cos(a) * L.rRingOuter, 0, Math.sin(a) * L.rRingOuter]);
    }
    const outerRingGeo = makeTaperedTube(outerPts, 0.068 * S, segRing, 6, { closed: true, profile: 'd_trim', aspect: 1.3 });
    ringOuterPivot.add(makeMesh('emitter_outer_ring', outerRingGeo, matMetal));
    outerRingGeo.dispose();

    const vanePts = [[0, -0.14 * S], [0.26 * S, -0.08 * S], [0.20 * S, 0.14 * S], [0, 0.16 * S]];
    const vaneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(vanePts, 0.055 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.02 * S }));
    const beadGeo = new THREE.SphereGeometry(0.065 * S, 8, 6);
    for (let vi = 0; vi < 4; vi++) {
        const va = vi * Math.PI * 0.5;
        const vane = makeMesh(`emitter_outer_vane_${vi + 1}`, vaneGeo, matRib);
        vane.position.set(Math.sin(va) * (L.rRingOuter - 0.04 * S), 0, Math.cos(va) * (L.rRingOuter - 0.04 * S));
        vane.rotation.y = va;
        ringOuterPivot.add(vane);

        const bead = makeMesh(`emitter_outer_node_${vi + 1}`, beadGeo, matCore, false);
        bead.position.set(Math.sin(va) * (L.rRingOuter + 0.14 * S), 0, Math.cos(va) * (L.rRingOuter + 0.14 * S));
        ringOuterPivot.add(bead);
    }
    vaneGeo.dispose();
    beadGeo.dispose();

    // Counter-rotating Inner Gyro Ring (tilt sunk into makeOffsetGroup)
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.emitterY, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: -20, spinAxis: 'y' }
    }));
    const ringInnerOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_offset', [0.36, 0, 0.22]);
    const innerPts = [];
    for (let i = 0; i < segRing; i++) {
        const a = (i / segRing) * Math.PI * 2;
        innerPts.push([Math.cos(a) * L.rRingInner, 0, Math.sin(a) * L.rRingInner]);
    }
    const innerRingGeo = makeTaperedTube(innerPts, 0.048 * S, segRing, 6, { closed: true, profile: 'round' });
    ringInnerOffset.add(makeMesh('emitter_inner_ring', innerRingGeo, matMetal));
    innerRingGeo.dispose();

    const lensGeo = makeFaceted(new THREE.OctahedronGeometry(0.09 * S, 0));
    for (const sgn of [-1, 1]) {
        const lens = makeMesh(`emitter_inner_lens_${sgn > 0 ? 'l' : 'r'}`, lensGeo, matCrystal, false);
        lens.position.set(sgn * L.rRingInner, 0, 0);
        ringInnerOffset.add(lens);
    }
    lensGeo.dispose();

    // Levitating Energy Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.emitterY, 0], {
        role: 'energy_core', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-0.08 * S, 0.08 * S] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.05 * S, bobHz: 0.7 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.rCore * 1.65], [L.rCore * 0.72, -L.rCore * 0.45], [L.rCore, 0],
        [L.rCore * 0.72, L.rCore * 0.45], [0, L.rCore * 1.65]
    ], 6)));
    const coreMesh = makeMesh('alien_energy_core', coreGeo, matCore, false);
    coreMesh.userData.allowFloat = true;
    corePivot.add(coreMesh);
    coreGeo.dispose();

    const coreBeltGeo = makeFaceted(makeLatheProfile([
        [0, -0.05 * S], [L.rCore * 1.18, -0.05 * S], [L.rCore * 1.18, 0.05 * S], [0, 0.05 * S]
    ], 6));
    const coreBelt = makeMesh('alien_core_collar', coreBeltGeo, matMetal, false);
    coreBelt.userData.allowFloat = true;
    corePivot.add(coreBelt);
    coreBeltGeo.dispose();

    // Top Signal Crown Rotor
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.crownY + 0.14 * S, 0], {
        role: 'rotor_spin', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 26, spinAxis: 'y' }
    }));
    const needleGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.06 * S], [0.26 * S, -0.06 * S], [0.18 * S, L.crownH * 0.35],
        [0.07 * S, L.crownH * 0.88], [0, L.crownH]
    ], 6)));
    rotorPivot.add(makeMesh('tower_signal_needle', needleGeo, matMetal));
    needleGeo.dispose();

    const prongPts = [[0, 0], [0.46 * S, 0.24 * S], [0.36 * S, L.crownH * 0.72], [0.14 * S, L.crownH * 0.56], [0, 0.24 * S]];
    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prongPts, 0.06 * S, 0.015 * S, { axis: 'x', cornerRadius: 0.02 * S }));
    for (let pi = 0; pi < 3; pi++) {
        const pa = pi * (Math.PI * 2 / 3);
        const prong = makeMesh(`tower_crown_prong_${pi + 1}`, prongGeo, matCarapace);
        prong.position.set(Math.sin(pa) * 0.14 * S, 0.02 * S, Math.cos(pa) * 0.14 * S);
        prong.rotation.y = pa;
        rotorPivot.add(prong);
    }
    prongGeo.dispose();

    const apexBeacon = makeMesh('tower_apex_beacon', new THREE.SphereGeometry(0.14 * S, 10, 8), matCore, false);
    apexBeacon.position.set(0, L.crownH + 0.08 * S, 0);
    rotorPivot.add(apexBeacon);

    // 6. Structure Knob: Asymmetric Side Relay Dish, Bio-Capacitor Pods & Exoplanet Crystals
    if (hasRelayPods) {
        // Asymmetric +X Telemetry Relay Dish (strictly below cradleY so zero sweep interference)
        const dishY = L.shaftBaseY + L.shaftH * 0.62;
        const dishX = evalShaftRadius(dishY) + 0.62 * S;
        const dishZ = 0.24 * S;
        makeStrutBetween('relay_mast_strut_top', [evalShaftRadius(dishY + 0.18 * S) * 0.85, dishY + 0.18 * S, 0.10 * S], [dishX, dishY + 0.04 * S, dishZ], 0.055 * S, matMetal, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('relay_mast_strut_bot', [evalShaftRadius(dishY - 0.36 * S) * 0.85, dishY - 0.36 * S, 0.10 * S], [dishX, dishY - 0.10 * S, dishZ], 0.045 * S, matRib, { parent: animGroup, embed: 0.04 * S });

        const dishHub = markNamedPart(makeMesh('relay_dish_hub', makeRoundedBox(0.28 * S, 0.34 * S, 0.28 * S, 0.04 * S, 1, 2.4), matCarapace));
        dishHub.position.set(dishX, dishY, dishZ);
        animGroup.add(dishHub);

        const dishGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0.02 * S], [0.46 * S, 0.16 * S],
            [0.48 * S, 0.20 * S], [0.14 * S, 0.08 * S], [0, 0.06 * S]
        ], 10);
        const dishMesh = markNamedPart(makeMesh('relay_parabolic_dish', dishGeo, matMetal));
        dishMesh.position.set(dishX + 0.12 * S, dishY + 0.08 * S, dishZ + 0.06 * S);
        dishMesh.rotation.set(0.32, 0, -0.95);
        animGroup.add(dishMesh);
        dishGeo.dispose();

        const dishTip = makeMesh('relay_dish_tip', new THREE.SphereGeometry(0.085 * S, 8, 6), matCore, false);
        dishTip.position.set(dishX + 0.38 * S, dishY + 0.26 * S, dishZ + 0.14 * S);
        animGroup.add(dishTip);

        // Two Lower Bio-Capacitor Pods (-X and -Z flanks for strong back_34 depth)
        const podGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rPod * 0.72, 0], [L.rPod, L.rPod * 0.65],
            [L.rPod * 0.88, L.rPod * 1.45], [L.rPod * 0.45, L.rPod * 1.85], [0, L.rPod * 1.92]
        ], 8));
        const podCapGeo = new THREE.SphereGeometry(0.11 * S, 8, 6);
        for (const [pi, px, pz, cx, cz] of [
            [1, -L.rShaftBot - 0.32 * S, -0.18 * S, -L.rShaftBot * 0.78, -0.10 * S],
            [2, 0.18 * S, -L.rShaftBot - 0.34 * S, 0.10 * S, -L.rShaftBot * 0.78]
        ]) {
            const pod = markNamedPart(makeMesh(`alien_capacitor_pod_${pi}`, podGeo, matCarapace));
            pod.position.set(px, L.plinthH + L.tier2H - 0.18 * S, pz);
            animGroup.add(pod);

            const podGlow = makeMesh(`alien_pod_glow_${pi}`, podCapGeo, matCrystal, false);
            podGlow.position.set(px, L.plinthH + L.tier2H + L.rPod * 1.72, pz);
            animGroup.add(podGlow);

            makeStrutBetween(`alien_pod_conduit_${pi}`, [px, L.plinthH + L.tier2H + 0.48 * S, pz], [cx, L.shaftBaseY + 1.05 * S, cz], 0.05 * S, matMetal, { parent: animGroup, embed: 0.04 * S });
        }
        podGeo.dispose();
        podCapGeo.dispose();

        // Exoplanet Crystal Cluster on Plinth
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.17 * S, 0.38 * S], [0.09 * S, 0.72 * S], [0, 0.88 * S]
        ], 5)));
        for (const [ci, xr, zr, rx, rz, sc] of [
            [1, -0.68, 0.62, 0.18, 0.24, 1.0],
            [2, -0.78, 0.48, -0.12, 0.34, 0.72],
            [3, 0.70, 0.56, 0.15, -0.22, 0.84]
        ]) {
            const shard = makeMesh(`exoplanet_crystal_shard_${ci}`, shardGeo, matCrystal, false);
            shard.scale.setScalar(sc);
            shard.rotation.set(rx, rand() * Math.PI, rz);
            placeOnPlinth(shard, plinthBase, { xRatio: xr, zRatio: zr, margin: 0.16 * S, embed: 0.06 * S });
            animGroup.add(shard);
        }
        shardGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.92], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', rotorPivot, [0, L.crownH + 0.22 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_thruster'] });
    addSocket('vfx_emitter', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('port_a', animGroup, [-L.rShaftBot * 0.96, L.shaftBaseY + 0.65 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthBase, plinthTier2], { name: 'col_tower_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaftMesh, cradleDeck, crownHub], { name: 'col_tower_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}