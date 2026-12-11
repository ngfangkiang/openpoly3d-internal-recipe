// Asset: primordial_teleporter_gate | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center (+Z front)

export const meta = {
    id: 'primordial_teleporter_gate',
    name: 'Primordial Teleporter Gate',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['teleporter_portal', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['teleporter', 'portal', 'gate', 'primordial', 'monolith', 'alien', 'ruin', 'ancient'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_cyan', options: ['obsidian_cyan', 'jade_amber', 'crimson_basalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gateRadius: { type: 'number', group: 'proportion', default: 2.6, min: 2.2, max: 3.0, step: 0.2 },
        hasPylonsAndConsole: { type: 'boolean', group: 'structure', default: true },
        portalActive: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Star Gate',
            values: { colorway: 'obsidian_cyan', accentColor: '', gateRadius: 2.6, hasPylonsAndConsole: true, portalActive: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Dormant Jade Ruin',
            values: { colorway: 'jade_amber', accentColor: '', gateRadius: 2.2, hasPylonsAndConsole: false, portalActive: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Primordial Arch',
            values: { colorway: 'obsidian_cyan', accentColor: '', gateRadius: 3.0, hasPylonsAndConsole: true, portalActive: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Crimson Rift Awakened',
            values: { colorway: 'crimson_basalt', accentColor: '#FF3B6B', gateRadius: 2.8, hasPylonsAndConsole: true, portalActive: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Bare Active Ring',
            values: { colorway: 'jade_amber', accentColor: '#00E5FF', gateRadius: 2.6, hasPylonsAndConsole: false, portalActive: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'primordial_crystal_obelisk',
        'exoplanet_bioluminescent_tree',
        'ancient_dialing_altar',
        'primordial_ruin_boulder_cluster'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFaceted, makeSmoothBlob, makeStrutBetween,
        makeShockwaveRingGeo, makeLightningBoltGeo, makeVfxAlphaGradient, registerMaterialEffect,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, placeOnPlinth,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart, inferWorldTerrainRoleProfile,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_cyan', 'jade_amber', 'crimson_basalt'], 'obsidian_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gateRadius = clamp(options.gateRadius, 2.2, 3.0, 2.6);
    const hasPylonsAndConsole = options.hasPylonsAndConsole !== undefined ? Boolean(options.hasPylonsAndConsole) : true;
    const portalActive = options.portalActive !== undefined ? Boolean(options.portalActive) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, gateRadius, hasPylonsAndConsole, portalActive, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_cyan: {
            stone: '#3A424E', carved: '#545F6E', bronze: '#C89B4B',
            crystal: '#38B8E0', moss: '#3B7A57', glow: '#00E5FF',
            ramp: ['#E8FFFF', '#00E5FF', '#1E6FD9', '#12224A']
        },
        jade_amber: {
            stone: '#485B52', carved: '#697D70', bronze: '#D4A24C',
            crystal: '#E69B38', moss: '#56A846', glow: '#FF9E2C',
            ramp: ['#FFF5D6', '#FFBE42', '#D96B1E', '#4A2412']
        },
        crimson_basalt: {
            stone: '#32313A', carved: '#4E4A59', bronze: '#B87B4B',
            crystal: '#E04878', moss: '#4C5E46', glow: '#FF3B6B',
            ramp: ['#FFE8F0', '#FF3B6B', '#A81C54', '#2E0E24']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rGate = gateRadius * S;
    const plinthH1 = 0.36 * S;
    const plinthH2 = 0.30 * S;
    const daisTopY = plinthH1 + plinthH2 - 0.02 * S;
    const ringCenterY = daisTopY + rGate * 0.94;
    const ringThick = 0.56 * S;
    const ringDepth = 0.72 * S;

    const L = strictLayout({
        S,
        rGate,
        plinthW: rGate * 2.85,
        plinthH1,
        plinthD: rGate * 2.15,
        plinthW2: rGate * 2.25,
        plinthH2,
        plinthD2: rGate * 1.55,
        daisTopY,
        rPad: rGate * 0.62,
        padH: 0.14 * S,
        ringCenterY,
        ringThick,
        ringDepth,
        rOuterRing: rGate - ringThick * 0.58,
        rInnerRing: rGate - ringThick * 0.92,
        rPortal: rGate - ringThick * 1.12,
        pierW: 1.05 * S,
        pierH: rGate * 0.96,
        pierD: 1.24 * S,
        pierX: rGate * 0.96,
        crownTopY: ringCenterY + rGate + 0.88 * S,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matCarved = makeMat('mat_gate_carved', 'secondary_trim', {
        color: pal.carved, roughness: 0.82, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matBronze = makeMat('mat_gate_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matMoss = makeMat('mat_gate_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.01
    });
    const matCrystal = makeMat('mat_gate_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.65 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });
    const matGlow = makeMat('mat_gate_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const vortexTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 256, wrap: 'repeat', seed: 42, colorRamp: pal.ramp
    });
    const matVortex = makeMat('mat_gate_vortex', 'emissive_core', {
        color: glowHex, map: vortexTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    registerMaterialEffect(matVortex, {
        scrollUV: [0.05, -0.09], pulseHz: 0.75, pulseAmpRange: [0.65, 1.35]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
        if (matByName.mat_gate_carved) matByName.mat_gate_carved.color.set(p.carved);
        if (matByName.mat_gate_bronze) matByName.mat_gate_bronze.color.set(p.bronze);
        if (matByName.mat_gate_moss) matByName.mat_gate_moss.color.set(p.moss);
        if (matByName.mat_gate_crystal) {
            matByName.mat_gate_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_gate_crystal, g, 0.18);
            setNightEmissive(matByName.mat_gate_crystal, g, 0.65);
        }
        if (matByName.mat_gate_glow) {
            matByName.mat_gate_glow.color.set(g);
            setDayEmissive(matByName.mat_gate_glow, g, 0.48);
            setNightEmissive(matByName.mat_gate_glow, g, 1.65);
        }
        if (matByName.mat_gate_vortex) {
            matByName.mat_gate_vortex.color.set(g);
            setDayEmissive(matByName.mat_gate_vortex, g, 0.72);
            setNightEmissive(matByName.mat_gate_vortex, g, 1.35);
        }
    });

    // ---- 1. Stepped Primordial Dais Plinth & Dual Approach Stairs ----
    const plinth1 = markNamedPart(makeMesh(
        'gate_plinth_tier1',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH1, L.plinthD, 0.10 * S, 2, L.smoothness, 0.96)),
        matStone
    ));
    plinth1.position.set(0, L.plinthH1 * 0.5, 0);
    animGroup.add(plinth1);

    const plinth2 = markNamedPart(makeMesh(
        'gate_plinth_tier2',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW2, L.plinthH2, L.plinthD2, 0.08 * S, 2, L.smoothness, 0.95)),
        matCarved
    ));
    plinth2.position.set(0, L.plinthH1 + L.plinthH2 * 0.5 - 0.02 * S, 0);
    animGroup.add(plinth2);

    const stepW1 = L.rGate * 1.15;
    const stepW2 = L.rGate * 0.96;
    const stepGeo1 = makeRoundedBox(stepW1, 0.22 * S, 0.62 * S, 0.04 * S, 2, 2.4);
    const stepGeo2 = makeRoundedBox(stepW2, 0.22 * S, 0.46 * S, 0.04 * S, 2, 2.4);
    for (const sz of [1, -1]) {
        const tag = sz > 0 ? 'front' : 'back';
        const st1 = makeMesh(`gate_stair_${tag}_low`, stepGeo1, matStone);
        st1.position.set(0, 0.11 * S, sz * (L.plinthD * 0.5 + 0.20 * S));
        const st2 = makeMesh(`gate_stair_${tag}_high`, stepGeo2, matCarved);
        st2.position.set(0, L.plinthH1 + 0.09 * S, sz * (L.plinthD2 * 0.5 + 0.14 * S));
        animGroup.add(st1, st2);
    }
    stepGeo1.dispose();
    stepGeo2.dispose();

    const padGeo = makeLatheProfile([
        [0, 0],
        [L.rPad, 0],
        [L.rPad * 0.97, L.padH * 0.55],
        [L.rPad * 0.88, L.padH],
        [0, L.padH]
    ], 24);
    const daisPad = markNamedPart(makeMesh('gate_dais_pad', padGeo, matStone));
    daisPad.position.set(0, L.daisTopY - 0.015 * S, 0);
    animGroup.add(daisPad);
    padGeo.dispose();

    const matFloorSigil = makeCanvasDecal('mat_gate_floor_sigil', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx2d.fillStyle = '#252B34';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 1.04, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.68, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.34, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68);
            ctx2d.lineTo(cx + Math.cos(a) * r * 0.92, cy + Math.sin(a) * r * 0.92);
            ctx2d.stroke();
        }
        ctx2d.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * r * 0.66;
            const py = cy + Math.sin(a) * r * 0.66;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.stroke();
    }, {
        width: 512, height: 512, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const sigilDiam = L.rPad * 1.62;
    mountSurfaceDecal('gate_floor_sigil_decal', daisPad, matFloorSigil, [sigilDiam, sigilDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // ---- 2. Flanking Megalithic Buttress Piers & Counterforts ----
    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, L.pierH, L.pierD, 0.09 * S, 2, L.smoothness, 0.84));
    const pierCapGeo = makeRoundedBox(L.pierW * 1.08, 0.22 * S, L.pierD * 1.08, 0.04 * S, 2, 2.4);
    const nicheGeo = makeRecessedPanel(L.pierW * 0.56, L.pierH * 0.58, 0.22 * S, 0.08 * S, 0.12 * S, 0.02 * S);
    const pierNodes = [];

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * L.pierX;
        const pier = markNamedPart(makeMesh(`gate_pier_${tag}`, pierGeo, matStone));
        pier.position.set(px, L.daisTopY + L.pierH * 0.5 - 0.04 * S, 0);
        animGroup.add(pier);
        pierNodes.push(pier);

        const cap = makeMesh(`gate_pier_collar_${tag}`, pierCapGeo, matBronze);
        cap.position.set(px, L.daisTopY + L.pierH - 0.10 * S, 0);
        animGroup.add(cap);

        for (const sz of [1, -1]) {
            const ftag = sz > 0 ? 'f' : 'b';
            const niche = makeMesh(`gate_pier_niche_${tag}_${ftag}`, nicheGeo, matCarved);
            niche.position.set(px, L.daisTopY + L.pierH * 0.46, sz * (L.pierD * 0.48 + 0.03 * S));
            if (sz < 0) niche.rotation.y = Math.PI;
            animGroup.add(niche);

            const runeStrip = makeMesh(
                `gate_pier_rune_${tag}_${ftag}`,
                makeRoundedBox(0.10 * S, L.pierH * 0.36, 0.05 * S, 0.015 * S, 1, 2.5),
                matGlow,
                false
            );
            runeStrip.position.set(px, L.daisTopY + L.pierH * 0.46, sz * (L.pierD * 0.48 + 0.04 * S));
            animGroup.add(runeStrip);
        }

        makeStrutBetween(
            `gate_buttress_strut_${tag}`,
            [sx * (L.pierX + L.pierW * 0.36), L.daisTopY + 0.04 * S, 0],
            [sx * (L.rGate * 0.98), L.ringCenterY - 0.10 * S, 0],
            [0.14 * S, 0.10 * S],
            matBronze,
            { parent: animGroup, embed: 0.05 * S, radialSeg: 8 }
        );
    }
    pierGeo.dispose();
    pierCapGeo.dispose();
    nicheGeo.dispose();

    // ---- 3. Segmented Megalithic Outer Gate Ring & 7 Primordial Chevrons ----
    const segCount = 12;
    const segArcLen = (Math.PI * 2 * L.rGate) / segCount * 0.96;
    const voussoirGeo = bakeConvexEdgeHighlight(makeRoundedBox(segArcLen, L.ringThick, L.ringDepth, 0.06 * S, 2, L.smoothness, 0.92));
    const lintelMeshes = [];

    for (let i = 0; i < segCount; i++) {
        const ang = (i / segCount) * Math.PI * 2;
        if (Math.sin(ang) < -0.78) continue;
        const vx = Math.cos(ang) * L.rGate;
        const vy = L.ringCenterY + Math.sin(ang) * L.rGate;
        const blk = makeMesh(`gate_voussoir_${i + 1}`, voussoirGeo, i % 2 === 0 ? matStone : matCarved);
        blk.position.set(vx, vy, 0);
        blk.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(blk);
        if (Math.sin(ang) > 0.55) lintelMeshes.push(blk);
    }
    voussoirGeo.dispose();

    const chevronAnglesDeg = [-135, -90, -45, 0, 45, 90, 135];
    const chevBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.34 * S, L.ringDepth + 0.18 * S, 0.05 * S, 2, 2.4, 0.82));
    const chevCoreGeo = makeRoundedBox(0.24 * S, 0.16 * S, L.ringDepth + 0.24 * S, 0.03 * S, 1, 2.5);
    for (let ci = 0; ci < chevronAnglesDeg.length; ci++) {
        const rad = THREE.MathUtils.degToRad(chevronAnglesDeg[ci] + 90);
        const cx = Math.cos(rad) * (L.rGate + L.ringThick * 0.32);
        const cy = L.ringCenterY + Math.sin(rad) * (L.rGate + L.ringThick * 0.32);
        const clasp = makeMesh(`gate_chevron_clasp_${ci + 1}`, chevBodyGeo, matBronze);
        clasp.position.set(cx, cy, 0);
        clasp.rotation.z = rad - Math.PI * 0.5;
        const core = makeMesh(`gate_chevron_glow_${ci + 1}`, chevCoreGeo, matGlow, false);
        core.position.set(
            Math.cos(rad) * (L.rGate + L.ringThick * 0.24),
            L.ringCenterY + Math.sin(rad) * (L.rGate + L.ringThick * 0.24),
            0
        );
        core.rotation.z = rad - Math.PI * 0.5;
        animGroup.add(clasp, core);
    }
    chevBodyGeo.dispose();
    chevCoreGeo.dispose();

    // ---- 4. Crown Keystone Capstone & Zenith Beacon ----
    const crownPts = [
        [-0.86 * S, 0], [0.86 * S, 0],
        [0.64 * S, 0.72 * S], [0.24 * S, 0.96 * S],
        [-0.24 * S, 0.96 * S], [-0.64 * S, 0.72 * S]
    ];
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, L.ringDepth + 0.12 * S, 0.05 * S, { axis: 'z', bevelSegments: 2 }));
    const crownMesh = markNamedPart(makeMesh('gate_crown_keystone', crownGeo, matStone));
    crownMesh.position.set(0, L.ringCenterY + L.rGate + L.ringThick * 0.24, 0);
    animGroup.add(crownMesh);
    lintelMeshes.push(crownMesh);
    crownGeo.dispose();

    const hornGeo = makeRoundedBox(0.22 * S, 0.78 * S, 0.26 * S, 0.04 * S, 2, 2.4, 0.55);
    for (const sx of [-1, 1]) {
        const horn = makeMesh(`gate_crown_horn_${sx > 0 ? 'l' : 'r'}`, hornGeo, matBronze);
        horn.position.set(sx * 0.62 * S, L.ringCenterY + L.rGate + L.ringThick * 0.78, 0);
        horn.rotation.z = -sx * 0.28;
        animGroup.add(horn);
    }
    hornGeo.dispose();

    const zenithBeacon = markNamedPart(makeMesh(
        'gate_zenith_beacon',
        makeFaceted(new THREE.OctahedronGeometry(0.24 * S, 0)),
        matGlow,
        false
    ));
    zenithBeacon.position.set(0, L.ringCenterY + L.rGate + L.ringThick * 0.92 + 0.42 * S, 0);
    animGroup.add(zenithBeacon);

    // ---- 5. Concentric Spinning Astrolabe / Rune Rings ----
    const makeRingGeo = (rOut, rIn, depth, segs = 28) => {
        const outer = [];
        const inner = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            outer.push([Math.cos(a) * rOut, Math.sin(a) * rOut]);
        }
        for (let i = segs - 1; i >= 0; i--) {
            const a = (i / segs) * Math.PI * 2;
            inner.push([Math.cos(a) * rIn, Math.sin(a) * rIn]);
        }
        return makeBeveledExtrude(outer, depth, 0.025 * S, { axis: 'z', holes: [inner], bevelSegments: 2 });
    };

    const ringOuterPivot = mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.ringCenterY, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: portalActive ? 4.5 : 0, spinAxis: 'z' }
    });
    const outerRingGeo = makeRingGeo(L.rOuterRing, L.rOuterRing - 0.20 * S, 0.28 * S, 32);
    ringOuterPivot.add(markNamedPart(makeMesh('gate_outer_astrolabe_ring', outerRingGeo, matBronze)));
    outerRingGeo.dispose();

    const lugGeo = makeRoundedBox(0.18 * S, 0.14 * S, 0.34 * S, 0.02 * S, 1, 2.5);
    for (let li = 0; li < 8; li++) {
        const a = (li / 8) * Math.PI * 2;
        const lug = makeMesh(`gate_outer_ring_lug_${li + 1}`, lugGeo, matCarved);
        lug.position.set(Math.cos(a) * (L.rOuterRing - 0.10 * S), Math.sin(a) * (L.rOuterRing - 0.10 * S), 0);
        lug.rotation.z = a - Math.PI * 0.5;
        ringOuterPivot.add(lug);
    }
    lugGeo.dispose();

    const ringInnerPivot = mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.ringCenterY, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: portalActive ? -7.5 : 0, spinAxis: 'z' }
    });
    const innerRingGeo = makeRingGeo(L.rInnerRing, L.rInnerRing - 0.14 * S, 0.18 * S, 28);
    ringInnerPivot.add(markNamedPart(makeMesh('gate_inner_glyph_ring', innerRingGeo, matCarved)));
    innerRingGeo.dispose();

    const ptrGeo = makeRoundedBox(0.12 * S, 0.24 * S, 0.22 * S, 0.02 * S, 1, 2.5, 0.55);
    for (let pi = 0; pi < 4; pi++) {
        const a = (pi / 4) * Math.PI * 2 + Math.PI * 0.25;
        const ptr = makeMesh(`gate_inner_pointer_${pi + 1}`, ptrGeo, matGlow, false);
        ptr.position.set(Math.cos(a) * (L.rInnerRing - 0.14 * S), Math.sin(a) * (L.rInnerRing - 0.14 * S), 0);
        ptr.rotation.z = a + Math.PI * 0.5;
        ringInnerPivot.add(ptr);
    }
    ptrGeo.dispose();

    // ---- 6. Active Portal Energy Vortex & Floating Shards ----
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.ringCenterY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: portalActive ? 10 : 0, spinAxis: 'z' }
    });

    if (portalActive) {
        const vortexDiscGeo = new THREE.CircleGeometry(L.rPortal, 28);
        const vortexDisc = markNamedPart(makeMesh('gate_portal_vortex_disc', vortexDiscGeo, matVortex, false));
        vortexDisc.userData.allowFloat = true;
        corePivot.add(vortexDisc);
        vortexDiscGeo.dispose();

        const waveGeo = makeShockwaveRingGeo(L.rPortal * 0.72, L.rPortal * 1.02, 0.16 * S, {
            radialSeg: 24, ringSeg: 4, waveCount: 6, waveAmp: 0.04 * S
        });
        waveGeo.rotateX(Math.PI * 0.5);
        const waveMesh = makeMesh('gate_portal_ripple_ring', waveGeo, matGlow, false);
        waveMesh.userData.allowFloat = true;
        corePivot.add(waveMesh);
        waveGeo.dispose();

        const shardGeo = makeFaceted(new THREE.OctahedronGeometry(0.18 * S, 0));
        shardGeo.scale(0.65, 1.85, 0.65);
        for (let si = 0; si < 3; si++) {
            const a = (si / 3) * Math.PI * 2 + 0.4;
            const shard = makeMesh(`gate_floating_shard_${si + 1}`, shardGeo, matCrystal, false);
            shard.position.set(Math.cos(a) * (L.rPortal * 0.84), Math.sin(a) * (L.rPortal * 0.84), (si % 2 === 0 ? 1 : -1) * 0.16 * S);
            shard.rotation.set(0.25 * (si - 1), a, a + Math.PI * 0.5);
            shard.userData.allowFloat = true;
            corePivot.add(shard);
        }
        shardGeo.dispose();

        const arcGeo1 = makeLightningBoltGeo(
            [0, L.rGate * 0.96, 0.12 * S],
            [L.rPortal * 0.42, L.rPortal * 0.62, 0.08 * S],
            { segments: 8, jaggedness: 0.10 * S, radius: 0.032 * S, branches: 1, seed: 11 }
        );
        const arc1 = makeMesh('gate_energy_arc_1', arcGeo1, matGlow, false);
        arc1.userData.allowFloat = true;
        corePivot.add(arc1);
        arcGeo1.dispose();

        const arcGeo2 = makeLightningBoltGeo(
            [-L.rGate * 0.92, 0.10 * S, -0.10 * S],
            [-L.rPortal * 0.52, -L.rPortal * 0.25, -0.06 * S],
            { segments: 8, jaggedness: 0.10 * S, radius: 0.030 * S, branches: 1, seed: 27 }
        );
        const arc2 = makeMesh('gate_energy_arc_2', arcGeo2, matGlow, false);
        arc2.userData.allowFloat = true;
        corePivot.add(arc2);
        arcGeo2.dispose();
    }

    // ---- 7. Grounded Alien Moss Tufts (Always Present) ----
    const mossGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.62, scaleZ: 1.15, seed: 7 });
    const mossCoords = [
        [L.plinthW2 * 0.44, L.plinthH1 + 0.08 * S, L.plinthD2 * 0.42],
        [-L.plinthW2 * 0.46, L.plinthH1 + 0.08 * S, -L.plinthD2 * 0.40],
        [L.pierX + L.pierW * 0.44, L.daisTopY + 0.08 * S, -L.pierD * 0.36],
        [-L.pierX - L.pierW * 0.42, L.daisTopY + 0.08 * S, L.pierD * 0.34]
    ];
    for (let mi = 0; mi < mossCoords.length; mi++) {
        const moss = makeMesh(`gate_moss_tuft_${mi + 1}`, mossGeo, matMoss);
        moss.position.set(mossCoords[mi][0], mossCoords[mi][1], mossCoords[mi][2]);
        moss.rotation.y = rand() * Math.PI * 2;
        animGroup.add(moss);
    }
    mossGeo.dispose();

    // ---- 8. Flanking Crystal Obelisk Pylons & Hero Asymmetric Dialing Console ----
    if (hasPylonsAndConsole) {
        const pylBaseGeo = makeRoundedBox(0.84 * S, 0.42 * S, 0.84 * S, 0.06 * S, 2, 2.4, 0.90);
        const pylShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 2.15 * S, 0.56 * S, 0.05 * S, 2, 2.45, 0.64));
        const pylCollarGeo = makeRoundedBox(0.62 * S, 0.16 * S, 0.62 * S, 0.03 * S, 1, 2.5);
        const pylCrystalGeo = makeFaceted(new THREE.ConeGeometry(0.24 * S, 0.88 * S, 5));

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const pylBase = markNamedPart(makeMesh(`gate_pylon_base_${tag}`, pylBaseGeo, matStone));
            placeOnPlinth(pylBase, plinth1, { xRatio: sx * 0.82, zRatio: 0.48, margin: 0.18 * S, embed: 0.04 * S });
            animGroup.add(pylBase);

            const px = pylBase.position.x;
            const py = pylBase.position.y + 0.20 * S;
            const pz = pylBase.position.z;

            const shaft = makeMesh(`gate_pylon_shaft_${tag}`, pylShaftGeo, matCarved);
            shaft.position.set(px, py + 1.05 * S, pz);
            const collar = makeMesh(`gate_pylon_collar_${tag}`, pylCollarGeo, matBronze);
            collar.position.set(px, py + 2.08 * S, pz);
            const crys = makeMesh(`gate_pylon_crystal_${tag}`, pylCrystalGeo, matCrystal, false);
            crys.position.set(px, py + 2.52 * S, pz);
            animGroup.add(shaft, collar, crys);

            makeStrutBetween(
                `gate_pylon_conduit_${tag}`,
                [px, L.plinthH1 + 0.22 * S, pz],
                [sx * L.pierX, L.daisTopY + 0.25 * S, 0.32 * S],
                0.055 * S,
                matBronze,
                { parent: animGroup, embed: 0.04 * S, radialSeg: 8 }
            );
        }
        pylBaseGeo.dispose();
        pylShaftGeo.dispose();
        pylCollarGeo.dispose();
        pylCrystalGeo.dispose();

        // Hero Asymmetry #1: Ancient Primordial Dialing Console on Front-Right Apron
        const consoleBase = markNamedPart(makeMesh(
            'gate_dial_console_pedestal',
            bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 1.02 * S, 0.68 * S, 0.06 * S, 2, 2.4, 0.78)),
            matStone
        ));
        placeOnPlinth(consoleBase, plinth1, { xRatio: -0.44, zRatio: 0.78, margin: 0.16 * S, embed: 0.04 * S });
        animGroup.add(consoleBase);

        const rDial = 0.32 * S;
        const dialBezelGeo = makeLatheProfile([
            [0, 0], [rDial, 0], [rDial * 0.96, 0.10 * S], [rDial * 0.86, 0.14 * S], [0, 0.14 * S]
        ], 20);
        const dialBezel = markNamedPart(makeMesh('gate_dial_console_bezel', dialBezelGeo, matBronze));
        dialBezel.position.set(consoleBase.position.x, consoleBase.position.y + 0.50 * S, consoleBase.position.z);
        dialBezel.rotation.x = 0.32;
        animGroup.add(dialBezel);
        dialBezelGeo.dispose();

        const matDialFace = makeCanvasDecal('mat_gate_dial_face', (ctx2d, w, h) => {
            const cx = w * 0.5, cy = h * 0.5, r = w * 0.42;
            ctx2d.fillStyle = '#1D222B';
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, r * 1.05, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = pal.bronze;
            ctx2d.lineWidth = 12;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, r * 0.26, 0, Math.PI * 2);
            ctx2d.fill();
            for (let i = 0; i < 8; i++) {
                const a = (i / 8) * Math.PI * 2;
                ctx2d.beginPath();
                ctx2d.arc(cx + Math.cos(a) * r * 0.62, cy + Math.sin(a) * r * 0.62, r * 0.11, 0, Math.PI * 2);
                ctx2d.fill();
            }
        }, {
            width: 256, height: 256, clipCircle: true,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
        });
        mountSurfaceDecal('gate_dial_console_glyphs', dialBezel, matDialFace, [rDial * 1.56, rDial * 1.56], {
            face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: dialBezel
        });

        // Hero Asymmetry #2: Rear-Left Crystal Outcrop & Tilted Rune Stele
        const stele = markNamedPart(makeMesh(
            'gate_rear_rune_stele',
            bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 1.48 * S, 0.34 * S, 0.05 * S, 2, 2.4, 0.82)),
            matStone
        ));
        placeOnPlinth(stele, plinth1, { xRatio: 0.68, zRatio: -0.72, margin: 0.18 * S, embed: 0.06 * S });
        stele.rotation.set(-0.08, -0.35, 0.10);
        animGroup.add(stele);

        const clusterCrysGeo = makeFaceted(new THREE.ConeGeometry(0.16 * S, 0.72 * S, 5));
        for (let ki = 0; ki < 3; ki++) {
            const c = makeMesh(`gate_rear_crystal_${ki + 1}`, clusterCrysGeo, matCrystal, false);
            c.position.set(
                stele.position.x + (ki - 1) * 0.24 * S,
                L.plinthH1 + 0.26 * S,
                stele.position.z + (ki % 2 === 0 ? 0.18 : -0.14) * S
            );
            c.rotation.set((ki - 1) * 0.18, ki * 1.1, (ki - 1) * -0.22);
            c.scale.setScalar(0.85 + ki * 0.14);
            animGroup.add(c);
        }
        clusterCrysGeo.dispose();
    }

    // ---- 9. Sockets & Walk-Through Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.daisTopY, L.plinthD * 0.5 + 0.18 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, L.crownTopY + 0.06 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });
    addSocket('vfx_emitter', corePivot, [0, 0, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'vfx_impact']
    });

    addAutoCollider([plinth1, plinth2], { name: 'col_gate_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierNodes[0], { name: 'col_gate_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierNodes[1], { name: 'col_gate_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(lintelMeshes, { name: 'col_gate_lintel', type: 'box', parentNode: animGroup, layer: 'architecture' });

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