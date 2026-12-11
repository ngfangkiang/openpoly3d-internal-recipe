// Asset: alien_signal_tower | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: rotary_mechanism | Style: vinyl_chibi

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
    affordances: ['rotary_beacon', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['alien', 'exoplanet', 'tower', 'signal', 'beacon', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_cyan', options: ['obsidian_cyan', 'amethyst_magenta', 'chitin_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasRelayPods: { type: 'boolean', group: 'structure', default: true },
        ringCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Cyan Spire', values: { colorway: 'obsidian_cyan', accentColor: '', towerHeight: 1.0, hasRelayPods: true, ringCount: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Relay', values: { colorway: 'chitin_amber', accentColor: '', towerHeight: 0.85, hasRelayPods: false, ringCount: 1, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Exoplanet Beacon', values: { colorway: 'obsidian_cyan', accentColor: '', towerHeight: 1.2, hasRelayPods: true, ringCount: 2, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Bioluminescent Night Signal', values: { colorway: 'amethyst_magenta', accentColor: '#FF3B6B', towerHeight: 1.05, hasRelayPods: true, ringCount: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Monolith Dual-Ring', values: { colorway: 'amethyst_magenta', accentColor: '#00E5FF', towerHeight: 1.1, hasRelayPods: false, ringCount: 2, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['alien_bioluminescent_tree', 'alien_crystal_cluster', 'exoplanet_research_pod', 'alien_spore_geyser'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeBeveledExtrude, makeImplicitBlob, makeSmoothBlob,
        makeFaceted, makeStrutBetween, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountOnBounds, mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_cyan', 'amethyst_magenta', 'chitin_amber'], 'obsidian_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 0.85, 1.2, 1.0);
    const hasRelayPods = options.hasRelayPods !== undefined ? Boolean(options.hasRelayPods) : true;
    const ringCount = clampInt(options.ringCount, 1, 2, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasRelayPods, ringCount, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_cyan: { basalt: '#3A3E4A', shell: '#4A5568', trim: '#B8C4D0', dark: '#262B36', glow: '#00E5FF', glass: '#7CE8FF' },
        amethyst_magenta: { basalt: '#43384F', shell: '#5C4870', trim: '#D4A24C', dark: '#2C2236', glow: '#FF3B6B', glass: '#F4A6C8' },
        chitin_amber: { basalt: '#4A433B', shell: '#635A4E', trim: '#C99B52', dark: '#2E2924', glow: '#FF9E2C', glass: '#FFD599' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 2.35 * S,
        plinthH: 0.34 * S,
        rPlinthStep: 1.88 * S,
        plinthStepH: 0.24 * S,
        rBase: 1.38 * S,
        baseH: 1.55 * S,
        rShaftBot: 0.96 * S,
        rShaftWaist: 0.56 * S,
        rShaftTop: 0.84 * S,
        shaftH: 3.45 * S * towerHeight,
        crownH: 1.65 * S,
        rRingOuter: 1.28 * S,
        rRingInner: 0.92 * S,
        rCore: 0.34 * S,
        rDish: 0.54 * S,
        hasRelayPods: hasRelayPods ? 1 : 0,
        ringCount
    });

    const matBasalt = makeMat('mat_alien_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matShell = makeMat('mat_alien_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_alien_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDark = makeMat('mat_alien_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.58, metalness: 0.24
    });
    const matGlass = makeMat('mat_alien_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.52, depthWrite: false
    });
    const matGlow = makeMat('mat_alien_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_alien_basalt) matByName.mat_alien_basalt.color.set(p.basalt);
        if (matByName.mat_alien_shell) matByName.mat_alien_shell.color.set(p.shell);
        if (matByName.mat_alien_trim) matByName.mat_alien_trim.color.set(p.trim);
        if (matByName.mat_alien_dark) matByName.mat_alien_dark.color.set(p.dark);
        if (matByName.mat_alien_glass) matByName.mat_alien_glass.color.set(p.glass);
        if (matByName.mat_alien_glow) {
            matByName.mat_alien_glow.color.set(g);
            setDayEmissive(matByName.mat_alien_glow, g, 0.48);
            setNightEmissive(matByName.mat_alien_glow, g, 1.85);
        }
    });

    // 1. Stepped Hex-Octagonal Basalt Plinth
    const plinthProfile = [
        [0, 0], [L.rPlinth, 0], [L.rPlinth, L.plinthH * 0.72],
        [L.rPlinth - 0.14 * S, L.plinthH], [0, L.plinthH]
    ];
    const plinth = markNamedPart(makeMesh('alien_plinth_base', bakeConvexEdgeHighlight(makeLatheProfile(plinthProfile, 8)), matBasalt));
    animGroup.add(plinth);

    const stepY = L.plinthH - 0.02 * S;
    const stepProfile = [
        [0, 0], [L.rPlinthStep, 0], [L.rPlinthStep - 0.08 * S, L.plinthStepH], [0, L.plinthStepH]
    ];
    const plinthStep = markNamedPart(makeMesh('alien_plinth_tier2', bakeConvexEdgeHighlight(makeLatheProfile(stepProfile, 8)), matDark));
    plinthStep.position.set(0, stepY, 0);
    animGroup.add(plinthStep);

    // 2. Lower Armored Bastion Drum & Splayed Buttress Fins
    const baseY = stepY + L.plinthStepH - 0.03 * S;
    const bastionProfile = [
        [0, 0], [L.rBase, 0], [L.rBase * 0.96, L.baseH * 0.35],
        [L.rBase * 0.84, L.baseH * 0.88], [L.rBase * 0.78, L.baseH], [0, L.baseH]
    ];
    const baseDrum = markNamedPart(makeMesh('alien_bastion_drum', bakeConvexEdgeHighlight(makeLatheProfile(bastionProfile, 8)), matShell));
    baseDrum.position.set(0, baseY, 0);
    animGroup.add(baseDrum);

    const finPts = [
        [0, 0], [0.76 * S, 0], [0.64 * S, 0.38 * S],
        [0.28 * S, L.baseH * 0.92], [0, L.baseH * 0.98]
    ];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.24 * S, 0.035 * S, { axis: 'z', cornerRadius: 0.04 * S }));
    for (let i = 0; i < 4; i++) {
        const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
        const fin = makeMesh(`alien_buttress_${i + 1}`, buttressGeo, matDark);
        fin.position.set(Math.cos(ang) * (L.rBase * 0.62), baseY - 0.02 * S, Math.sin(ang) * (L.rBase * 0.62));
        fin.rotation.y = -ang;
        animGroup.add(fin);
    }
    buttressGeo.dispose();

    // 3. Front Recessed Telemetry Hatch + 512px Alien Glyph Decal
    const hatchMesh = markNamedPart(makeMesh(
        'alien_console_hatch',
        makeRecessedPanel(1.02 * S, 0.92 * S, 0.28 * S, 0.11 * S, 0.16 * S, 0.025 * S),
        matDark
    ));
    mountOnBounds(hatchMesh, baseDrum, '+z', 0.08 * S, [0, -0.05 * S, 0], animGroup);

    const matConsoleDecal = makeCanvasDecal('mat_alien_console_ui', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: '#161B26', primaryColor: glowHex, accentColor: pal.trim });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.46, w * 0.24, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SIG-09 // SYNC', w * 0.5, h * 0.86, w - 64);
    }, {
        width: 512, height: 512, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('alien_console_screen', hatchMesh, matConsoleDecal, [0.76 * S, 0.66 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.16 * S, surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 4. Sculpted Wasp-Waist Spire Shaft, Helical Conduit & Spine Ribs
    const shaftBaseY = baseY + L.baseH - 0.08 * S;
    const evalShaftRadius = (t) => {
        if (t < 0.45) {
            const k = t / 0.45;
            return L.rShaftBot * (1 - k) + L.rShaftWaist * k;
        }
        const k = (t - 0.45) / 0.55;
        return L.rShaftWaist * (1 - k) + L.rShaftTop * k;
    };
    const shaftProfile = [[0, 0]];
    for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        shaftProfile.push([evalShaftRadius(t), t * L.shaftH]);
    }
    shaftProfile.push([0, L.shaftH]);
    const spireShaft = markNamedPart(makeMesh('alien_spire_shaft', bakeConvexEdgeHighlight(makeLatheProfile(shaftProfile, 10)), matShell));
    spireShaft.position.set(0, shaftBaseY, 0);
    animGroup.add(spireShaft);

    const ribbonGeo = wrapRibbonOnSurface((y, t) => evalShaftRadius(t) + 0.035 * S, shaftBaseY + 0.18 * S, shaftBaseY + L.shaftH - 0.22 * S, {
        turns: 1.75, samples: 32, thickness: 0.075 * S, width: 0.16 * S, embed: 0.015 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('alien_helical_conduit', ribbonGeo, matTrim)));
    ribbonGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [L.rShaftBot * 1.12, 0], [L.rShaftBot * 1.18, 0.14 * S],
        [L.rShaftBot * 1.04, 0.26 * S], [0, 0.26 * S]
    ], 10);
    const lowerCollar = makeMesh('alien_lower_collar', bakeConvexEdgeHighlight(collarGeo), matTrim);
    lowerCollar.position.set(0, shaftBaseY - 0.04 * S, 0);
    animGroup.add(lowerCollar);
    collarGeo.dispose();

    const ribPts = [
        [0, 0], [0.22 * S, 0], [0.16 * S, L.shaftH * 0.45],
        [0.24 * S, L.shaftH * 0.92], [0, L.shaftH * 0.96]
    ];
    const ribGeo = makeBeveledExtrude(ribPts, 0.12 * S, 0.02 * S, { axis: 'z', cornerRadius: 0.02 * S });
    for (let i = 0; i < 3; i++) {
        const ang = -Math.PI * 0.5 + i * (Math.PI * 2 / 3);
        const rib = makeMesh(`alien_spine_rib_${i + 1}`, ribGeo, matDark);
        rib.position.set(Math.cos(ang) * (L.rShaftWaist * 0.88), shaftBaseY + 0.06 * S, Math.sin(ang) * (L.rShaftWaist * 0.88));
        rib.rotation.y = -ang;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Rear Power Siphon Box & Conduit (Back-3/4 Detail & Asymmetric Anchor)
    const backBox = markNamedPart(makeMesh('alien_rear_junction_box', makeRoundedBox(0.68 * S, 0.84 * S, 0.44 * S, 0.05 * S, 2, 2.4), matDark));
    backBox.position.set(-0.26 * S, baseY + 0.56 * S, -(L.rBase * 0.92));
    animGroup.add(backBox);

    const pipePts = [
        [-0.26 * S, baseY + 0.92 * S, -(L.rBase * 0.94)],
        [-0.36 * S, shaftBaseY + L.shaftH * 0.28, -(L.rShaftBot * 1.05)],
        [-0.24 * S, shaftBaseY + L.shaftH * 0.65, -(L.rShaftWaist * 1.18)],
        [-0.14 * S, shaftBaseY + L.shaftH * 0.92, -(L.rShaftTop * 0.88)]
    ];
    animGroup.add(makeMesh('alien_rear_power_pipe', makeTaperedTube(pipePts, [0.08 * S, 0.07 * S, 0.065 * S, 0.06 * S], 18, 8, { profile: 'round' }), matTrim));

    // 5. Crown Emitter Cradle & 3 Swept Emitter Prongs
    const crownBaseY = shaftBaseY + L.shaftH - 0.06 * S;
    const crownProfile = [
        [0, 0], [L.rShaftTop * 1.02, 0], [L.rShaftTop * 1.26, 0.24 * S],
        [L.rShaftTop * 1.18, 0.48 * S], [L.rShaftTop * 0.72, 0.58 * S], [0, 0.58 * S]
    ];
    const crownDeck = markNamedPart(makeMesh('alien_crown_cradle', bakeConvexEdgeHighlight(makeLatheProfile(crownProfile, 10)), matDark));
    crownDeck.position.set(0, crownBaseY, 0);
    animGroup.add(crownDeck);

    const coreY = crownBaseY + 1.38 * S;
    const prongPts = [
        [0, 0, 0],
        [0.44 * S, 0.52 * S, 0],
        [0.58 * S, 1.35 * S, 0],
        [0.34 * S, 2.15 * S, 0]
    ];
    const prongGeo = makeTaperedTube(prongPts, [0.16 * S, 0.13 * S, 0.10 * S, 0.045 * S], 14, 8, { profile: 'd_trim', normalHint: [0, 0, 1] });
    const tipGeo = makeFaceted(new THREE.OctahedronGeometry(0.11 * S, 0));
    for (let i = 0; i < 3; i++) {
        const ang = Math.PI * 0.5 + i * (Math.PI * 2 / 3);
        const rStart = L.rShaftTop * 0.96;
        const prong = makeMesh(`alien_crown_prong_${i + 1}`, prongGeo, matShell);
        prong.position.set(Math.cos(ang) * rStart, crownBaseY + 0.36 * S, Math.sin(ang) * rStart);
        prong.rotation.y = -ang;
        animGroup.add(prong);

        const tipR = rStart + 0.34 * S;
        const tip = makeMesh(`alien_prong_emitter_${i + 1}`, tipGeo, matGlow, false);
        tip.position.set(Math.cos(ang) * tipR, crownBaseY + 2.51 * S, Math.sin(ang) * tipR);
        animGroup.add(tip);
    }
    prongGeo.dispose();
    tipGeo.dispose();

    // 6. Rotary Mechanism Rig: Outer & Inner Gyro-Rings + Floating Signal Core
    const makeRingPoints = (radius, segs) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            pts.push([Math.cos(a) * radius, 0, Math.sin(a) * radius]);
        }
        return pts;
    };

    const ringOuterPivot = mountPivotAtLocal('ring_outer_pivot', animGroup, [0, coreY, 0], {
        role: 'gyro_ring_outer', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    });
    const ringOuterOffset = makeOffsetGroup(ringOuterPivot, 'ring_outer_offset', { rot: [0.18, 0, -0.12] });
    const outerRingMesh = markNamedPart(makeMesh(
        'alien_gyro_ring_outer',
        makeTaperedTube(makeRingPoints(L.rRingOuter, 28), 0.075 * S, 36, 8, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] }),
        matTrim
    ));
    outerRingMesh.userData.allowFloat = true;
    ringOuterOffset.add(outerRingMesh);

    const nodeGeo = makeRoundedBox(0.18 * S, 0.22 * S, 0.24 * S, 0.03 * S, 1, 2.5);
    const nodeGlowGeo = makeFaceted(new THREE.OctahedronGeometry(0.08 * S, 0));
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const nx = Math.cos(a) * L.rRingOuter;
        const nz = Math.sin(a) * L.rRingOuter;
        const node = makeMesh(`alien_outer_node_${i + 1}`, nodeGeo, matDark);
        node.position.set(nx, 0, nz);
        node.rotation.y = -a;
        node.userData.allowFloat = true;
        ringOuterOffset.add(node);

        const ng = makeMesh(`alien_outer_node_glow_${i + 1}`, nodeGlowGeo, matGlow, false);
        ng.position.set(Math.cos(a) * (L.rRingOuter + 0.11 * S), 0, Math.sin(a) * (L.rRingOuter + 0.11 * S));
        ng.userData.allowFloat = true;
        ringOuterOffset.add(ng);
    }
    nodeGeo.dispose();
    nodeGlowGeo.dispose();

    if (ringCount >= 2) {
        const ringInnerPivot = mountPivotAtLocal('ring_inner_pivot', animGroup, [0, coreY, 0], {
            role: 'gyro_ring_inner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -22, spinAxis: 'y' }
        });
        const ringInnerOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_offset', { rot: [-0.42, 0, 0.34] });
        const innerRingMesh = markNamedPart(makeMesh(
            'alien_gyro_ring_inner',
            makeTaperedTube(makeRingPoints(L.rRingInner, 24), 0.055 * S, 30, 8, { closed: true, profile: 'round' }),
            matShell
        ));
        innerRingMesh.userData.allowFloat = true;
        ringInnerOffset.add(innerRingMesh);

        const finNodeGeo = makeRoundedBox(0.14 * S, 0.16 * S, 0.18 * S, 0.025 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const fn = makeMesh(`alien_inner_node_${sgn > 0 ? 'l' : 'r'}`, finNodeGeo, matTrim);
            fn.position.set(sgn * L.rRingInner, 0, 0);
            fn.userData.allowFloat = true;
            ringInnerOffset.add(fn);
        }
        finNodeGeo.dispose();
    }

    const floatPivot = mountPivotAtLocal('float_pivot', animGroup, [0, coreY, 0], {
        role: 'core_bob', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-0.08 * S, 0.08 * S] },
        idleMotion: { bobAmpMeters: 0.06 * S, bobHz: 0.8 }
    });
    const corePivot = mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y' }
    });

    const coreCrystalGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0));
    coreCrystalGeo.scale(0.85, 1.85, 0.85);
    const coreCrystal = markNamedPart(makeMesh('alien_signal_core', coreCrystalGeo, matGlow, false));
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    const coreShellGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore * 1.28, 0));
    coreShellGeo.scale(0.95, 1.55, 0.95);
    const coreGlass = makeMesh('alien_core_containment_glass', coreShellGeo, matGlass, false);
    coreGlass.userData.allowFloat = true;
    corePivot.add(coreGlass);
    coreShellGeo.dispose();

    const capGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.06 * S, 0.16 * S], [0, 0.18 * S]], 6);
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`alien_core_cap_${sgn > 0 ? 'top' : 'bot'}`, capGeo, matTrim);
        cap.position.set(0, sgn * (L.rCore * 1.72), 0);
        if (sgn < 0) cap.rotation.x = Math.PI;
        cap.userData.allowFloat = true;
        corePivot.add(cap);
    }
    capGeo.dispose();

    // 7. Exoplanet Terrain Outcrops & Bioluminescent Crystals (Clamped inside Plinth)
    const rockBlobA = makeImplicitBlob([
        { op: 'add', pos: [0, 0.22 * S, 0], r: 0.42 * S },
        { op: 'add', pos: [0.24 * S, 0.16 * S, 0.14 * S], r: 0.30 * S },
        { op: 'sub', pos: [0.10 * S, 0.38 * S, 0.26 * S], r: 0.18 * S }
    ], { resolution: 16, blend: 0.12 * S, noiseAmp: 0.025 * S, seed: 19 });
    const outcropL = makeMesh('alien_basalt_outcrop_l', rockBlobA, matBasalt);
    outcropL.position.set(-1.38 * S, L.plinthH - 0.08 * S, 0.92 * S);
    animGroup.add(outcropL);

    const rockBlobB = makeImplicitBlob([
        { op: 'add', pos: [0, 0.20 * S, 0], r: 0.36 * S },
        { op: 'add', pos: [-0.20 * S, 0.14 * S, -0.12 * S], r: 0.26 * S },
        { op: 'sub', pos: [-0.14 * S, 0.34 * S, 0.18 * S], r: 0.16 * S }
    ], { resolution: 14, blend: 0.10 * S, noiseAmp: 0.025 * S, seed: 42 });
    const outcropR = makeMesh('alien_basalt_outcrop_r', rockBlobB, matBasalt);
    outcropR.position.set(1.42 * S, L.plinthH - 0.08 * S, -0.88 * S);
    animGroup.add(outcropR);

    const crystalGeo = makeFaceted(makeLatheProfile([
        [0, 0], [0.13 * S, 0.06 * S], [0.11 * S, 0.56 * S], [0, 0.82 * S]
    ], 6));
    const crystalSpots = [
        [-1.44 * S, L.plinthH + 0.14 * S, 0.86 * S, 0.16, 0.22, 1.0],
        [-1.18 * S, L.plinthH + 0.08 * S, 1.12 * S, -0.18, -0.15, 0.72],
        [1.46 * S, L.plinthH + 0.12 * S, -0.94 * S, -0.14, 0.18, 0.86]
    ];
    for (const [ci, [cx, cy, cz, rx, rz, sc]] of crystalSpots.entries()) {
        const cr = makeMesh(`alien_bio_crystal_${ci + 1}`, crystalGeo, matGlow, false);
        cr.position.set(cx, cy, cz);
        cr.rotation.set(rx + (rand() - 0.5) * 0.06, ci * 1.1, rz + (rand() - 0.5) * 0.06);
        cr.scale.setScalar(sc);
        animGroup.add(cr);
    }
    crystalGeo.dispose();

    // 8. Optional Asymmetric Relay Dish & Exoplanet Conduit Pods (Structure Knob)
    if (hasRelayPods) {
        const pylonX = 1.48 * S, pylonZ = 0.42 * S;
        const pylonBaseY = L.plinthH - 0.02 * S;
        const pylonH = 2.45 * S;
        const pylonMast = markNamedPart(makeMesh('alien_relay_pylon', makeRoundedBox(0.32 * S, pylonH, 0.32 * S, 0.05 * S, 2, 2.4, 0.78), matDark));
        pylonMast.position.set(pylonX, pylonBaseY + pylonH * 0.5, pylonZ);
        animGroup.add(pylonMast);

        makeStrutBetween('alien_pylon_bridge', [L.rBase * 0.78, baseY + L.baseH * 0.72, 0.22 * S], [pylonX, pylonBaseY + pylonH * 0.76, pylonZ], 0.085 * S, matTrim, { parent: animGroup, embed: 0.04 * S });

        const dishProfile = [
            [0, 0], [L.rDish * 0.35, 0.02 * S], [L.rDish * 0.82, 0.14 * S],
            [L.rDish, 0.26 * S], [L.rDish * 0.94, 0.28 * S], [L.rDish * 0.76, 0.17 * S],
            [L.rDish * 0.30, 0.07 * S], [0, 0.05 * S]
        ];
        const dishMesh = markNamedPart(makeMesh('alien_parabolic_dish', bakeConvexEdgeHighlight(makeLatheProfile(dishProfile, 16)), matShell));
        dishMesh.position.set(pylonX + 0.12 * S, pylonBaseY + pylonH + 0.18 * S, pylonZ + 0.14 * S);
        dishMesh.rotation.set(0.95, 0.52, -0.35);
        animGroup.add(dishMesh);

        const feedNeedle = makeMesh('alien_dish_feed_horn', makeLatheProfile([[0, 0], [0.06 * S, 0], [0.025 * S, 0.42 * S], [0, 0.46 * S]], 8), matGlow, false);
        feedNeedle.position.copy(dishMesh.position);
        feedNeedle.rotation.copy(dishMesh.rotation);
        animGroup.add(feedNeedle);

        const podGeo = makeSmoothBlob(0.26 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.0, scaleY: 1.35, scaleZ: 1.0 });
        for (const [pi, px, pz] of [[1, -1.42 * S, -0.58 * S], [2, 0.85 * S, -1.36 * S]]) {
            const podBase = makeMesh(`alien_pod_socket_${pi}`, makeRoundedBox(0.46 * S, 0.24 * S, 0.46 * S, 0.04 * S, 1, 2.5), matDark);
            podBase.position.set(px, L.plinthH + 0.10 * S, pz);
            animGroup.add(podBase);

            const podBulb = makeMesh(`alien_relay_pod_${pi}`, podGeo, matGlow, false);
            podBulb.position.set(px, L.plinthH + 0.42 * S, pz);
            animGroup.add(podBulb);

            makeStrutBetween(`alien_pod_conduit_${pi}`, [px, L.plinthH + 0.22 * S, pz], [px * 0.52, baseY + 0.45 * S, pz * 0.52], 0.055 * S, matTrim, { parent: animGroup, embed: 0.04 * S });
        }
        podGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.22 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, crownBaseY + 2.65 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('vfx_emitter', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_muzzle'] });
    addSocket('port_a', animGroup, [-0.26 * S, baseY + 0.56 * S, -(L.rBase * 0.92 + 0.24 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinth, plinthStep, baseDrum, spireShaft], { name: 'col_tower_structure', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([crownDeck, outerRingMesh], { name: 'col_tower_crown', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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