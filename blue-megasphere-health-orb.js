// Asset: blue_megasphere_health_orb | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Blue Megasphere Health Orb — grounded containment plinth, faceted plasma core, 3D vitality cross & dual gyro rings.
// Archetype: #6 loot_pickup (powerup_relic) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'blue_megasphere_health_orb',
    name: 'Blue Megasphere Health Orb',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.30,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['collectible_pickup', 'health_restore', 'powerup_orb'],
    sceneTags: ['megasphere', 'health_orb', 'powerup', 'pickup', 'blue', 'arcade', 'scifi_fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        orbRadius: { type: 'number', group: 'proportion', default: 0.175, min: 0.145, max: 0.205, step: 0.015 },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        hasCrownEmblem: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Megasphere Hero',
            values: { rarity: 'epic', accentColor: '', orbRadius: 0.175, hasOrbitRings: true, hasCrownEmblem: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Health Cell',
            values: { rarity: 'rare', accentColor: '', orbRadius: 0.145, hasOrbitRings: false, hasCrownEmblem: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Overcharge Orb',
            values: { rarity: 'legendary', accentColor: '', orbRadius: 0.205, hasOrbitRings: true, hasCrownEmblem: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Luminous Night Surge',
            values: { rarity: 'epic', accentColor: '#00E5FF', orbRadius: 0.180, hasOrbitRings: true, hasCrownEmblem: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Crowned Relic Sphere',
            values: { rarity: 'legendary', accentColor: '#3B82F6', orbRadius: 0.160, hasOrbitRings: false, hasCrownEmblem: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: [
        'golden_armor_shard_pickup',
        'crimson_berserk_stim_pack',
        'emerald_shield_battery_orb',
        'arcade_powerup_pedestal'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeRecessedPanel, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
        inferPropVfxRoleProfile, mountPivotAtLocal, makeOffsetGroup,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const orbRadius = clamp(options.orbRadius, 0.145, 0.205, 0.175);
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const hasCrownEmblem = options.hasCrownEmblem !== undefined ? Boolean(options.hasCrownEmblem) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, orbRadius, hasOrbitRings, hasCrownEmblem, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { core: '#1D84FF', cross: '#E8F7FF', frame: '#9BA8B8', trim: '#7A8699', plinth: '#364152' },
        epic: { core: '#00A8FF', cross: '#F2FAFF', frame: '#B8C4D0', trim: '#D4A24C', plinth: '#2F3947' },
        legendary: { core: '#00D4FF', cross: '#FFF6E5', frame: '#DCE6F2', trim: '#E8B84B', plinth: '#2A3342' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);

    const rOuter = orbRadius * S;
    const plinthH = 0.088 * S;
    const orbCenterY = plinthH + rOuter * 0.94;
    const L = strictLayout({
        S,
        rOuter,
        rCore: rOuter * 0.62,
        rPlinth: Math.max(rOuter * 0.92, 0.145 * S),
        plinthH,
        orbCenterY,
        rRing1: rOuter + 0.038 * S,
        rRing2: rOuter + 0.058 * S,
        hasOrbitRings,
        hasCrownEmblem
    });

    const matPlinth = makeMat('mat_megasphere_plinth', 'primary_surface', {
        color: pal.plinth,
        roughness: 0.78,
        metalness: 0.06,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matFoot = makeMat('mat_megasphere_rubber', 'secondary_trim', {
        color: '#252B33',
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matFrame = makeMat('mat_megasphere_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matTrim = makeMat('mat_megasphere_trim', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matRing = makeMat('mat_megasphere_rings', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.22,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'uniform'
    });
    const matGlass = makeMat('mat_megasphere_glass', 'glass_clear', {
        color: '#B8ECFF',
        roughness: 0.08,
        metalness: 0.12,
        transparent: true,
        opacity: 0.34,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matCore = makeMat('mat_megasphere_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.38 : 0.42,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.38,
        nightUseAccent: true,
        aoAxis: 'uniform'
    });
    const matCross = makeMat('mat_megasphere_cross', 'emissive_core', {
        color: pal.cross,
        roughness: 0.16,
        metalness: 0.10,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.10 : 0.28,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.10,
        nightUseAccent: true,
        aoAxis: 'uniform'
    });

    registerMaterialEffect(matCore, {
        pulseHz: 1.1,
        pulseAmpRange: [0.85, 1.25]
    });

    const decalBadgeMat = makeCanvasDecal('mat_megasphere_badge_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#141B24';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#00C8FF';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);

        ctx.fillStyle = '#00E5FF';
        ctx.fillRect(46, h * 0.5 - 18, 86, 36);
        ctx.fillRect(71, h * 0.5 - 43, 36, 86);

        ctx.fillStyle = '#E8F7FF';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('+200 HP', 162, h * 0.43, w - 196);

        ctx.fillStyle = '#56C8FF';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('MEGASPHERE', 164, h * 0.72, w - 198);
    }, {
        width: 512,
        height: 256,
        roughness: 0.24,
        metalness: 0.08,
        transparent: false,
        dayEmissive: '#00A8FF',
        dayEmissiveIntensity: 0.20,
        nightEmissive: '#00E5FF',
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_megasphere_plinth) matByName.mat_megasphere_plinth.color.set(p.plinth);
        if (matByName.mat_megasphere_frame) matByName.mat_megasphere_frame.color.set(p.frame);
        if (matByName.mat_megasphere_trim) matByName.mat_megasphere_trim.color.set(p.trim);
        if (matByName.mat_megasphere_rings) matByName.mat_megasphere_rings.color.set(p.trim);
        if (matByName.mat_megasphere_core) {
            matByName.mat_megasphere_core.color.set(g);
            setDayEmissive(matByName.mat_megasphere_core, g, 0.42);
            setNightEmissive(matByName.mat_megasphere_core, g, 1.38);
        }
        if (matByName.mat_megasphere_cross) {
            matByName.mat_megasphere_cross.color.set(p.cross);
            setDayEmissive(matByName.mat_megasphere_cross, g, 0.28);
            setNightEmissive(matByName.mat_megasphere_cross, g, 1.10);
        }
        if (matByName.mat_megasphere_badge_decal) {
            setDayEmissive(matByName.mat_megasphere_badge_decal, g, 0.20);
            setNightEmissive(matByName.mat_megasphere_badge_decal, g, 0.85);
        }
    });

    // 1. Grounded Containment Plinth & Emitter Well
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.008 * S],
        [L.rPlinth * 0.96, 0.008 * S],
        [L.rPlinth, 0.026 * S],
        [L.rPlinth * 0.94, L.plinthH * 0.72],
        [L.rPlinth * 0.78, L.plinthH],
        [L.rPlinth * 0.56, L.plinthH],
        [L.rPlinth * 0.46, L.plinthH - 0.018 * S],
        [0, L.plinthH - 0.018 * S]
    ], lodSeg(20, 12)));
    animGroup.add(markNamedPart(makeMesh('plinth_base_body', plinthGeo, matPlinth)));
    plinthGeo.dispose();

    const plinthCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlinth * 0.70, L.plinthH - 0.004 * S],
        [L.rPlinth * 0.84, L.plinthH - 0.004 * S],
        [L.rPlinth * 0.82, L.plinthH + 0.018 * S],
        [L.rPlinth * 0.64, L.plinthH + 0.018 * S],
        [L.rPlinth * 0.62, L.plinthH - 0.004 * S]
    ], lodSeg(20, 12)));
    animGroup.add(markNamedPart(makeMesh('plinth_trim_collar', plinthCollarGeo, matFrame)));
    plinthCollarGeo.dispose();

    const emitterStemGeo = makeLatheProfile([
        [0, L.plinthH - 0.020 * S],
        [L.rPlinth * 0.44, L.plinthH - 0.020 * S],
        [L.rPlinth * 0.42, L.plinthH + 0.010 * S],
        [L.rPlinth * 0.34, L.plinthH + 0.026 * S],
        [0, L.plinthH + 0.026 * S]
    ], lodSeg(16, 10));
    animGroup.add(makeMesh('plinth_emitter_lens', emitterStemGeo, matCore, false));
    emitterStemGeo.dispose();

    const footGeo = makeRoundedBox(0.056 * S, 0.024 * S, 0.056 * S, 0.008 * S, 2, 2.3);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const foot = makeMesh(`plinth_foot_${i + 1}`, footGeo, matFoot);
        foot.position.set(Math.cos(ang) * L.rPlinth * 0.76, 0.012 * S, Math.sin(ang) * L.rPlinth * 0.76);
        foot.rotation.y = -ang;
        animGroup.add(foot);
    }
    footGeo.dispose();

    // Front & Back Telemetry Plaque Housings + 512px Canvas Decals
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.054 * S, 0.024 * S, 0.005 * S, 2, 2.4));
    for (const [tag, zSign, faceName] of [['front', 1, '+z'], ['back', -1, '-z']]) {
        const plaque = makeMesh(`plinth_badge_${tag}`, plaqueGeo, matFrame);
        plaque.position.set(0, L.plinthH * 0.50, zSign * (L.rPlinth * 0.90));
        animGroup.add(plaque);
        mountSurfaceDecal(`decal_plinth_${tag}`, plaque, decalBadgeMat, [0.100 * S, 0.044 * S], {
            face: faceName,
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: animGroup
        });
    }
    plaqueGeo.dispose();

    // 2. Sculpted Cradle Prongs (strictly outside rOuter + 0.008 * S) & Rivets
    const evalSphereR = (y) => {
        const dy = y - L.orbCenterY;
        if (Math.abs(dy) >= L.rOuter) return 0;
        return Math.sqrt(Math.max(0, L.rOuter * L.rOuter - dy * dy));
    };

    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const pts = [];
        const yBot = L.plinthH - 0.012 * S;
        const yTop = L.orbCenterY + L.rOuter * 0.16;
        for (let k = 0; k <= 7; k++) {
            const t = k / 7;
            const y = yBot + t * (yTop - yBot);
            const rMin = Math.max(L.rPlinth * 0.72 * (1 - t * 0.15), evalSphereR(y) + 0.012 * S);
            pts.push([c * rMin, y, s * rMin]);
        }
        const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            pts,
            [0.015 * S, 0.013 * S, 0.011 * S, 0.009 * S],
            lodSeg(12, 8),
            6,
            { profile: 'strap', aspect: 1.55 }
        ));
        animGroup.add(markNamedPart(makeMesh(`cradle_prong_${i + 1}`, prongGeo, matFrame)));
        prongGeo.dispose();

        const tipPt = pts[pts.length - 1];
        const riv = makeMesh(`cradle_rivet_${i + 1}`, rivetGeo, matTrim);
        riv.position.set(tipPt[0] * 1.02, tipPt[1], tipPt[2] * 1.02);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // Lower Equatorial Containment Bezel Ring (bridges prongs to glass equator cleanly)
    const bezelY = L.orbCenterY - L.rOuter * 0.34;
    const rBezel = evalSphereR(bezelY) + 0.011 * S;
    const bezelGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(rBezel, 0.009 * S, 8, lodSeg(24, 14)));
    bezelGeo.rotateX(Math.PI * 0.5);
    const bezelMesh = makeMesh('megasphere_equator_band', bezelGeo, matTrim);
    bezelMesh.position.set(0, bezelY, 0);
    animGroup.add(markNamedPart(bezelMesh));
    bezelGeo.dispose();

    // 3. Outer Crystal Glass Shell (FrontSide, depthWrite: false)
    const glassGeo = new THREE.SphereGeometry(L.rOuter, lodSeg(24, 14), lodSeg(18, 12));
    const glassMesh = makeMesh('megasphere_outer_glass', glassGeo, matGlass, false);
    glassMesh.position.set(0, L.orbCenterY, 0);
    animGroup.add(markNamedPart(glassMesh));
    glassGeo.dispose();

    // 4. Energy Core Pivot (`core_pivot`) — Opaque Faceted Plasma Core + 3D Vitality Cross + Inner Motes
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.orbCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.9 }
    });

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1)), 0.14);
    const coreMesh = makeMesh('megasphere_plasma_core', coreGeo, matCore, false);
    coreMesh.userData.allowFloat = true;
    corePivot.add(markNamedPart(coreMesh));
    coreGeo.dispose();

    const crossArmLen = L.rCore * 1.48;
    const crossArmThick = L.rCore * 0.42;
    const crossDepth = L.rCore * 1.56;
    const crossVGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossArmThick, crossArmLen, crossDepth, 0.008 * S, 2, 2.3));
    const crossV = makeMesh('megasphere_vital_cross_v', crossVGeo, matCross, false);
    crossV.userData.allowFloat = true;
    corePivot.add(markNamedPart(crossV));
    crossVGeo.dispose();

    const crossHGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossArmLen, crossArmThick, crossDepth * 0.96, 0.008 * S, 2, 2.3));
    const crossH = makeMesh('megasphere_vital_cross_h', crossHGeo, matCross, false);
    crossH.userData.allowFloat = true;
    corePivot.add(markNamedPart(crossH));
    crossHGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0));
    const moteOffsets = [
        [0.068, 0.052, 0.056],
        [-0.072, 0.044, -0.050],
        [0.058, -0.056, -0.062],
        [-0.064, -0.048, 0.060]
    ];
    for (let i = 0; i < moteOffsets.length; i++) {
        const [mx, my, mz] = moteOffsets[i];
        const mote = makeMesh(`megasphere_inner_mote_${i + 1}`, moteGeo, matCross, false);
        mote.position.set(mx * S * (orbRadius / 0.175), my * S * (orbRadius / 0.175), mz * S * (orbRadius / 0.175));
        mote.rotation.set(i * 0.7, i * 1.1, 0.4);
        mote.userData.allowFloat = true;
        corePivot.add(mote);
    }
    moteGeo.dispose();

    // 5. Optional Structure: Dual Gyroscopic Orbiting Rings (`ring_1_pivot`, `ring_2_pivot`)
    if (hasOrbitRings) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.orbCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 22, spinAxis: 'y' }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.46, 0, 0.24] });
        const ring1Geo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing1, 0.008 * S, 8, lodSeg(28, 16)));
        ring1Geo.rotateX(Math.PI * 0.5);
        const ring1Mesh = makeMesh('megasphere_orbit_ring_1', ring1Geo, matRing);
        ring1Mesh.userData.allowFloat = true;
        ring1Offset.add(markNamedPart(ring1Mesh));
        ring1Geo.dispose();

        const nodeGeo = makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0));
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const node = makeMesh(`orbit_ring_1_node_${i + 1}`, nodeGeo, matCore, false);
            node.position.set(Math.cos(a) * L.rRing1, 0, Math.sin(a) * L.rRing1);
            node.userData.allowFloat = true;
            ring1Offset.add(node);
        }

        const ring2Pivot = mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.orbCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -16, spinAxis: 'y' }
        });
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.52, 0.35, -0.30] });
        const ring2Geo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing2, 0.0065 * S, 8, lodSeg(30, 16)));
        ring2Geo.rotateX(Math.PI * 0.5);
        const ring2Mesh = makeMesh('megasphere_orbit_ring_2', ring2Geo, matFrame);
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(markNamedPart(ring2Mesh));
        ring2Geo.dispose();

        for (let i = 0; i < 2; i++) {
            const a = i * Math.PI + Math.PI * 0.25;
            const node = makeMesh(`orbit_ring_2_node_${i + 1}`, nodeGeo, matTrim);
            node.position.set(Math.cos(a) * L.rRing2, 0, Math.sin(a) * L.rRing2);
            node.userData.allowFloat = true;
            ring2Offset.add(node);
        }
        nodeGeo.dispose();
    }

    // 6. Optional Structure: Top Crown Emblem, Meridian Arch Ribs & Side Power-Cell Vents
    if (hasCrownEmblem) {
        const crownBaseY = L.orbCenterY + L.rOuter - 0.006 * S;
        const crownCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, crownBaseY - 0.008 * S],
            [L.rOuter * 0.34, crownBaseY - 0.008 * S],
            [L.rOuter * 0.38, crownBaseY + 0.012 * S],
            [L.rOuter * 0.24, crownBaseY + 0.024 * S],
            [0, crownBaseY + 0.024 * S]
        ], lodSeg(16, 10)));
        animGroup.add(markNamedPart(makeMesh('megasphere_crown_cap', crownCapGeo, matTrim)));
        crownCapGeo.dispose();

        // Twin Meridian Arch Straps connecting crown cap down to equatorial bezel outside glass
        for (const [sideTag, xSign] of [['l', 1], ['r', -1]]) {
            const archPts = [];
            for (let k = 0; k <= 8; k++) {
                const t = k / 8;
                const phi = -0.34 + t * (Math.PI * 0.5 + 0.30);
                const r = L.rOuter + 0.009 * S;
                archPts.push([xSign * Math.cos(phi) * r, L.orbCenterY + Math.sin(phi) * r, 0]);
            }
            const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(archPts, 0.0075 * S, lodSeg(12, 8), 6, { profile: 'strap', aspect: 1.5 }));
            animGroup.add(makeMesh(`megasphere_meridian_arch_${sideTag}`, archGeo, matFrame));
            archGeo.dispose();
        }

        // Top 3D Vitality Cross Crest
        const crestY = crownBaseY + 0.056 * S;
        const crestVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.068 * S, 0.016 * S, 0.004 * S, 2, 2.4));
        const crestV = makeMesh('megasphere_crown_cross_v', crestVGeo, matTrim);
        crestV.position.set(0, crestY, 0);
        animGroup.add(markNamedPart(crestV));
        crestVGeo.dispose();

        const crestHGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.022 * S, 0.015 * S, 0.004 * S, 2, 2.4));
        const crestH = makeMesh('megasphere_crown_cross_h', crestHGeo, matTrim);
        crestH.position.set(0, crestY + 0.004 * S, 0);
        animGroup.add(crestH);
        crestHGeo.dispose();

        const crestGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0));
        const crestGem = makeMesh('megasphere_crown_gem', crestGemGeo, matCore, false);
        crestGem.position.set(0, crestY + 0.004 * S, 0);
        animGroup.add(crestGem);
        crestGemGeo.dispose();

        // Side Recessed Power-Cell Vents on Plinth (±X)
        for (const [sideTag, xSign, upAxis] of [['l', 1, '+x'], ['r', -1, '-x']]) {
            const ventGeo = makeRecessedPanel(0.022 * S, 0.046 * S, 0.072 * S, 0.008 * S, 0.008 * S, 0.003 * S, { upAxis });
            const vent = makeMesh(`plinth_side_vent_${sideTag}`, ventGeo, matFrame);
            vent.position.set(xSign * (L.rPlinth * 0.90), L.plinthH * 0.50, 0);
            animGroup.add(vent);
            ventGeo.dispose();

            const pipGeo = makeRoundedBox(0.008 * S, 0.022 * S, 0.044 * S, 0.002 * S, 1, 2.2);
            const pip = makeMesh(`plinth_side_pip_${sideTag}`, pipGeo, matCore, false);
            pip.position.set(xSign * (L.rPlinth * 0.90 + 0.006 * S), L.plinthH * 0.50, 0);
            animGroup.add(pip);
            pipGeo.dispose();
        }
    }

    addSocket('pickup_center', animGroup, [0, L.orbCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_megasphere_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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