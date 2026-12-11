// Asset: alien_beacon | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Role: Rotary Bioluminescent Alien Exoplanet Beacon (Nature Structure · Rotary Mechanism)
export const meta = {
    id: 'alien_beacon',
    name: 'Alien Exoplanet Beacon',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_emitter', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['alien', 'beacon', 'exoplanet', 'sci_fi', 'monolith', 'crystal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'xenon_cyan', options: ['xenon_cyan', 'void_magenta', 'amber_relic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        beaconHeight: { type: 'number', group: 'proportion', default: 4.4, min: 3.6, max: 5.2, step: 0.4 },
        pylonCount: { type: 'number', group: 'structure', default: 3, min: 3, max: 4, step: 1 },
        hasRelayPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Xenon Relay Beacon', values: { colorway: 'xenon_cyan', accentColor: '', beaconHeight: 4.4, pylonCount: 3, hasRelayPod: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Spire', values: { colorway: 'xenon_cyan', accentColor: '', beaconHeight: 3.6, pylonCount: 3, hasRelayPod: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Void Obelisk', values: { colorway: 'void_magenta', accentColor: '', beaconHeight: 5.2, pylonCount: 4, hasRelayPod: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Active Night Pulse', values: { colorway: 'xenon_cyan', accentColor: '#00E5FF', beaconHeight: 4.4, pylonCount: 4, hasRelayPod: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Amber Quad Spire', values: { colorway: 'amber_relic', accentColor: '#FF9E2C', beaconHeight: 4.8, pylonCount: 4, hasRelayPod: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['alien_crystal_cluster', 'exoplanet_spore_tree', 'alien_research_pod', 'xeno_portal_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, mountPivotAtLocal, makeOffsetGroup,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['xenon_cyan', 'void_magenta', 'amber_relic'], 'xenon_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const beaconHeight = clamp(options.beaconHeight, 3.6, 5.2, 4.4);
    const pylonCount = clampInt(options.pylonCount, 3, 4, 3);
    const hasRelayPod = options.hasRelayPod !== undefined ? Boolean(options.hasRelayPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, beaconHeight, pylonCount, hasRelayPod, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        xenon_cyan: { stone: '#4B5266', hull: '#2F3647', trim: '#53627A', alloy: '#9BA9BC', glow: '#00E5FF', glass: '#7CE8FF' },
        void_magenta: { stone: '#49425C', hull: '#2B253A', trim: '#634F7D', alloy: '#B0A6C4', glow: '#FF3B6B', glass: '#F49AC2' },
        amber_relic: { stone: '#5B534A', hull: '#3B3632', trim: '#7A6852', alloy: '#D4A24C', glow: '#FF9E2C', glass: '#FFD599' }
    };
    const pal = PALETTES[colorway] || PALETTES.xenon_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.28 * S;
    const tierH = 0.18 * S;
    const shaftBotY = plinthH + tierH - 0.03 * S;
    const rRingOuter = 0.78 * S;
    const rRingInner = 0.54 * S;
    const crownSpanH = rRingOuter * 2 + 0.58 * S;
    const shaftH = Math.max(1.22 * S, beaconHeight * S - shaftBotY - crownSpanH);
    const shaftTopY = shaftBotY + shaftH;
    const coreY = shaftTopY + 0.14 * S + rRingOuter + 0.20 * S;
    const apexY = coreY + rRingOuter + 0.32 * S;

    const L = strictLayout({
        S,
        beaconHeight,
        pylonCount,
        hasRelayPod,
        rPlinth: 1.38 * S,
        plinthH,
        rTier: 1.04 * S,
        tierH,
        shaftBotY,
        shaftH,
        shaftW: 0.96 * S,
        shaftTopY,
        rCollar: 0.62 * S,
        rRingOuter,
        rRingInner,
        rCore: 0.24 * S,
        coreY,
        apexY,
        rPylonMid: rRingOuter + 0.30 * S,
        rPod: 0.24 * S
    });

    const matStone = makeMat('mat_beacon_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matHull = makeMat('mat_beacon_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.56, metalness: 0.14, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_beacon_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.42, metalness: 0.34, hdrMetalness: 0.64
    });
    const matAlloy = makeMat('mat_beacon_alloy', 'metal_hardware', {
        color: pal.alloy, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRing = makeMat('mat_beacon_ring', 'metal_hardware', {
        color: pal.alloy, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_beacon_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.9, pulseAmpRange: [0.78, 1.32] });

    const matConsoleDecal = makeCanvasDecal('mat_beacon_console_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: '#141B29', primaryColor: pal.trim, accentColor: glowHex });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.42, w * 0.22, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('XENO-09', w * 0.5, h * 0.78, w * 0.78);
        ctx2d.font = '22px monospace';
        ctx2d.fillText('SYNC ACTIVE', w * 0.5, h * 0.88, w * 0.78);
    }, {
        width: 512, height: 512, roughness: 0.24, metalness: 0.12, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.xenon_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_beacon_stone) matByName.mat_beacon_stone.color.set(p.stone);
        if (matByName.mat_beacon_hull) matByName.mat_beacon_hull.color.set(p.hull);
        if (matByName.mat_beacon_trim) matByName.mat_beacon_trim.color.set(p.trim);
        if (matByName.mat_beacon_alloy) matByName.mat_beacon_alloy.color.set(p.alloy);
        if (matByName.mat_beacon_ring) matByName.mat_beacon_ring.color.set(p.alloy);
        if (matByName.mat_beacon_glass) matByName.mat_beacon_glass.color.set(p.glass);
        if (matByName.mat_beacon_core) {
            matByName.mat_beacon_core.color.set(g);
            setDayEmissive(matByName.mat_beacon_core, g, 0.35);
            setNightEmissive(matByName.mat_beacon_core, g, 1.55);
        }
        if (matByName.mat_beacon_console_decal) {
            setDayEmissive(matByName.mat_beacon_console_decal, g, 0.28);
            setNightEmissive(matByName.mat_beacon_console_decal, g, 1.25);
        }
    });

    // 1. Stepped Exoplanet Plinth & Collar
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth, L.plinthH * 0.65],
        [L.rPlinth * 0.94, L.plinthH], [0, L.plinthH]
    ], 8));
    const plinthMesh = markNamedPart(makeMesh('beacon_plinth_base', plinthGeo, matStone));
    animGroup.add(plinthMesh);

    const tierGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rTier, 0], [L.rTier * 0.96, L.tierH * 0.75],
        [L.rTier * 0.88, L.tierH], [0, L.tierH]
    ], 8));
    const tierMesh = markNamedPart(makeMesh('beacon_plinth_tier', tierGeo, matTrim));
    tierMesh.position.set(0, L.plinthH - 0.02 * S, 0);
    animGroup.add(tierMesh);

    const plinthRingPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        plinthRingPts.push([Math.cos(a) * (L.rTier + 0.04 * S), L.plinthH + 0.03 * S, Math.sin(a) * (L.rTier + 0.04 * S)]);
    }
    const plinthConduit = makeMesh('beacon_plinth_conduit', makeTaperedTube(plinthRingPts, 0.032 * S, { closed: true, tubularSeg: 24, radialSeg: 8 }), matAlloy);
    animGroup.add(plinthConduit);

    // 2. Primary Tapered Monolith Shaft & Shoulder Collar
    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftW, 0.12 * S, 2, 2.45, 0.76));
    const shaftMesh = markNamedPart(makeMesh('beacon_monolith_shaft', shaftGeo, matHull));
    shaftMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const waistBandY = L.shaftBotY + L.shaftH * 0.52;
    const waistW = L.shaftW * (1 - 0.24 * 0.52) + 0.08 * S;
    const waistBand = makeMesh('beacon_waist_collar', bakeConvexEdgeHighlight(makeRoundedBox(waistW, 0.14 * S, waistW, 0.04 * S, 2, 2.5)), matTrim);
    waistBand.position.set(0, waistBandY, 0);
    animGroup.add(waistBand);

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rCollar * 0.92, 0], [L.rCollar, 0.08 * S],
        [L.rCollar * 0.88, 0.20 * S], [0, 0.20 * S]
    ], 8));
    const collarMesh = markNamedPart(makeMesh('beacon_shoulder_collar', collarGeo, matTrim));
    collarMesh.position.set(0, L.shaftTopY - 0.06 * S, 0);
    animGroup.add(collarMesh);

    const emitterWell = makeMesh('beacon_emitter_well', makeLatheProfile([
        [0, 0], [L.rCollar * 0.58, 0], [L.rCollar * 0.44, 0.10 * S], [0, 0.10 * S]
    ], 12), matCore, false);
    emitterWell.position.set(0, L.shaftTopY + 0.12 * S, 0);
    animGroup.add(emitterWell);

    // 3. Front Recessed Telemetry Hatch (+Z) & Rear Heat-Sink Radiator (-Z)
    const hatchH = Math.min(0.72 * S, L.shaftH * 0.48);
    const hatchY = L.shaftBotY + L.shaftH * 0.46;
    const uHatchBot = Math.max(0, (hatchY - hatchH * 0.5 - L.shaftBotY) / L.shaftH);
    const zShaftAtHatch = (L.shaftW * 0.5) * (1 - 0.24 * uHatchBot);
    const hatchMesh = markNamedPart(makeMesh('beacon_front_console', makeRecessedPanel(0.54 * S, hatchH, 0.18 * S, 0.065 * S, 0.08 * S, 0.016 * S), matTrim));
    hatchMesh.position.set(0, hatchY, zShaftAtHatch + 0.04 * S);
    animGroup.add(hatchMesh);
    mountSurfaceDecal('beacon_console_decal', hatchMesh, matConsoleDecal, [0.36 * S, hatchH * 0.72], {
        face: '+z', insideRecess: true, surfaceOffset: 0.006 * S, parent: animGroup
    });

    const rearBay = markNamedPart(makeMesh('beacon_rear_radiator_bay', makeRecessedPanel(0.50 * S, hatchH * 0.92, 0.16 * S, 0.06 * S, 0.07 * S, 0.015 * S, { upAxis: '-z' }), matTrim));
    rearBay.position.set(0, hatchY, -(zShaftAtHatch + 0.03 * S));
    animGroup.add(rearBay);

    const finGeo = makeRoundedBox(0.36 * S, 0.045 * S, 0.10 * S, 0.012 * S, 1, 2.5);
    for (let fi = 0; fi < 3; fi++) {
        const fy = hatchY + (fi - 1) * (hatchH * 0.22);
        const fin = makeMesh(`beacon_rear_fin_${fi + 1}`, finGeo, matAlloy);
        fin.position.set(0, fy, -(zShaftAtHatch + 0.07 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `beacon_rear_conduit_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.24 * S, L.plinthH + 0.04 * S, -(L.rTier * 0.68)],
            [sx * 0.20 * S, L.shaftTopY - 0.04 * S, -(L.rCollar * 0.66)],
            0.032 * S, matAlloy, { parent: animGroup, embed: 0.025 * S }
        );
    }

    // 4. Arched Structural Pylons (Clear of 360-deg Rotary Sweep) & Summit Finial
    const rivetGeo = new THREE.SphereGeometry(0.036 * S, 8, 6);
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.20 * S, 0.26 * S, 0.035 * S, 1, 2.5));
    for (let i = 0; i < L.pylonCount; i++) {
        const ang = (i / L.pylonCount) * Math.PI * 2 + Math.PI / L.pylonCount;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const pts = [
            [ca * (L.rTier * 0.90), L.plinthH + 0.02 * S, sa * (L.rTier * 0.90)],
            [ca * (L.rCollar * 1.10), L.shaftBotY + L.shaftH * 0.55, sa * (L.rCollar * 1.10)],
            [ca * (L.rCollar * 1.18), L.shaftTopY + 0.08 * S, sa * (L.rCollar * 1.18)],
            [ca * L.rPylonMid, L.coreY, sa * L.rPylonMid],
            [ca * (L.rRingOuter * 0.84), L.coreY + L.rRingOuter * 0.88, sa * (L.rRingOuter * 0.84)],
            [ca * (0.22 * S), L.apexY - 0.08 * S, sa * (0.22 * S)]
        ];
        const radii = [0.125 * S, 0.095 * S, 0.085 * S, 0.072 * S, 0.062 * S, 0.048 * S];
        const pylonGeo = makeTaperedTube(pts, radii, { tubularSeg: 20, radialSeg: 8, profile: 'd_trim', aspect: 1.25 });
        const pylonMesh = markNamedPart(makeMesh(`beacon_pylon_${i + 1}`, pylonGeo, matHull));
        animGroup.add(pylonMesh);

        const footClamp = makeMesh(`beacon_pylon_clamp_${i + 1}`, clampGeo, matAlloy);
        footClamp.position.set(ca * (L.rTier * 0.90), L.plinthH + 0.14 * S, sa * (L.rTier * 0.90));
        footClamp.rotation.y = -ang;
        animGroup.add(footClamp);

        const rivet = makeMesh(`beacon_pylon_rivet_${i + 1}`, rivetGeo, matCore, false);
        rivet.position.set(ca * (L.rPylonMid + 0.055 * S), L.coreY, sa * (L.rPylonMid + 0.055 * S));
        animGroup.add(rivet);
    }
    clampGeo.dispose();
    rivetGeo.dispose();

    const apexHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.28 * S, 0.04 * S], [0.22 * S, 0.16 * S], [0.09 * S, 0.34 * S], [0, 0.38 * S]
    ], 8));
    const apexHub = markNamedPart(makeMesh('beacon_apex_finial', apexHubGeo, matAlloy));
    apexHub.position.set(0, L.apexY - 0.16 * S, 0);
    animGroup.add(apexHub);

    const apexGem = makeMesh('beacon_apex_gem', makeFaceted(new THREE.OctahedronGeometry(0.085 * S, 0)), matCore, false);
    apexGem.position.set(0, L.apexY + 0.24 * S, 0);
    animGroup.add(apexGem);

    // 5. Rotary Emitter Rings & Floating Energy Core (Zeroed Rest Pose)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y' }
    }));

    const outerPts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        outerPts.push([Math.cos(a) * L.rRingOuter, 0, Math.sin(a) * L.rRingOuter]);
    }
    const outerRingMesh = markNamedPart(makeMesh('beacon_outer_ring', makeTaperedTube(outerPts, 0.055 * S, { closed: true, tubularSeg: 32, radialSeg: 8, profile: 'rect', aspect: 1.35 }), matRing));
    ringOuterPivot.add(outerRingMesh);

    const nodeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.13 * S, 0.14 * S, 0.02 * S, 1, 2.5));
    const tipGeo = makeFaceted(new THREE.OctahedronGeometry(0.055 * S, 0));
    for (let ni = 0; ni < L.pylonCount; ni++) {
        const na = (ni / L.pylonCount) * Math.PI * 2;
        const ca = Math.cos(na), sa = Math.sin(na);
        const node = makeMesh(`outer_ring_node_${ni + 1}`, nodeGeo, matTrim);
        node.position.set(ca * L.rRingOuter, 0, sa * L.rRingOuter);
        node.rotation.y = -na;
        ringOuterPivot.add(node);

        const tip = makeMesh(`outer_ring_emitter_${ni + 1}`, tipGeo, matCore, false);
        tip.position.set(ca * (L.rRingOuter + 0.08 * S), 0, sa * (L.rRingOuter + 0.08 * S));
        ringOuterPivot.add(tip);
    }
    nodeGeo.dispose();
    tipGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', ringOuterPivot, [0, 0, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: -22, spinAxis: 'x' }
    }));
    const ringInnerOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_offset', { rot: [0.36, 0, 0.24] });

    const innerPts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        innerPts.push([Math.cos(a) * L.rRingInner, 0, Math.sin(a) * L.rRingInner]);
    }
    const innerRingMesh = markNamedPart(makeMesh('beacon_inner_ring', makeTaperedTube(innerPts, 0.036 * S, { closed: true, tubularSeg: 28, radialSeg: 8 }), matRing));
    ringInnerOffset.add(innerRingMesh);

    const innerLugGeo = makeRoundedBox(0.075 * S, 0.075 * S, 0.09 * S, 0.015 * S, 1, 2.5);
    for (let li = 0; li < 4; li++) {
        const la = (li / 4) * Math.PI * 2;
        const lug = makeMesh(`inner_ring_lug_${li + 1}`, innerLugGeo, matCore, false);
        lug.position.set(Math.cos(la) * L.rRingInner, 0, Math.sin(la) * L.rRingInner);
        lug.rotation.y = -la;
        ringInnerOffset.add(lug);
    }
    innerLugGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'],
        limitsMeters: { y: [-0.08 * S, 0.08 * S] },
        idleMotion: { bobAmpMeters: 0.05 * S, bobHz: 0.85, spinRpm: 24, spinAxis: 'y' }
    }));

    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    coreCrystalGeo.scale(0.86, 1.48, 0.86);
    const coreCrystal = markNamedPart(makeMesh('beacon_energy_core', coreCrystalGeo, matCore, false));
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);

    const coreShellGeo = new THREE.IcosahedronGeometry(L.rCore * 1.42, 1);
    const coreShell = markNamedPart(makeMesh('beacon_core_containment', coreShellGeo, matGlass, false));
    coreShell.userData.allowFloat = true;
    corePivot.add(coreShell);

    // 6. Grounded Exoplanet Boulders & Bioluminescent Crystal Scatter (Clamped to Plinth)
    const rockGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 17 });
    for (const [ri, rx, rz, rs] of [
        [1, -0.92 * S, 0.62 * S, 1.05],
        [2, 0.56 * S, -0.94 * S, 0.88]
    ]) {
        const rock = makeMesh(`exoplanet_boulder_${ri}`, rockGeo, matStone);
        rock.position.set(rx, L.plinthH + 0.05 * S, rz);
        rock.scale.setScalar(rs);
        rock.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(rock);
    }
    rockGeo.dispose();

    const shardGeo = makeFaceted(makeLatheProfile([
        [0, 0], [0.075 * S, 0.04 * S], [0.062 * S, 0.28 * S], [0, 0.42 * S]
    ], 5));
    for (const [ci, cx, cz, tiltX, tiltZ, sc] of [
        [1, -0.82 * S, 0.74 * S, 0.18, 0.14, 1.0],
        [2, -0.98 * S, 0.52 * S, -0.14, 0.22, 0.76],
        [3, 0.70 * S, -0.82 * S, -0.20, -0.16, 0.92]
    ]) {
        const shard = makeMesh(`exoplanet_crystal_${ci}`, shardGeo, matCore, false);
        shard.position.set(cx, L.plinthH - 0.03 * S, cz);
        shard.scale.setScalar(sc);
        shard.rotation.set(tiltX, ci * 1.1, tiltZ);
        animGroup.add(shard);
    }
    shardGeo.dispose();

    // 7. Hero Asymmetric Side Relay Pod (Structure Knob: hasRelayPod)
    const relayNodes = [];
    if (L.hasRelayPod) {
        const podX = 0.86 * S;
        const podZ = 0.34 * S;
        const podBaseH = 0.48 * S;

        const podLeg = makeMesh('relay_pod_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, podBaseH, 0.32 * S, 0.04 * S, 2, 2.5, 0.86)), matTrim);
        podLeg.position.set(podX, L.plinthH + podBaseH * 0.5 - 0.02 * S, podZ);
        animGroup.add(podLeg);
        relayNodes.push(podLeg);

        const podBody = markNamedPart(makeMesh('relay_pod_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.44 * S, 0.40 * S, 0.06 * S, 2, 2.4)), matHull));
        podBody.position.set(podX, L.plinthH + podBaseH + 0.18 * S, podZ);
        podBody.rotation.y = 0.22;
        animGroup.add(podBody);
        relayNodes.push(podBody);

        const podCap = makeMesh('relay_pod_emitter_cap', makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.11 * S, 0.14 * S], [0, 0.22 * S]
        ], 6), matCore, false);
        podCap.position.set(podX, L.plinthH + podBaseH + 0.38 * S, podZ);
        animGroup.add(podCap);
        relayNodes.push(podCap);

        const conduitPts = [
            [podX - 0.14 * S, L.plinthH + podBaseH + 0.16 * S, podZ - 0.04 * S],
            [podX * 0.62, L.plinthH + podBaseH + 0.24 * S, podZ * 0.55],
            [L.shaftW * 0.42, L.shaftBotY + L.shaftH * 0.42, 0.08 * S]
        ];
        const podConduit = makeMesh('relay_pod_conduit', makeTaperedTube(conduitPts, 0.036 * S, { tubularSeg: 12, radialSeg: 8 }), matAlloy);
        animGroup.add(podConduit);
        relayNodes.push(podConduit);
    }

    // 8. Hardware Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.apexY + 0.28 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_muzzle'] });
    addSocket('turret_muzzle', ringOuterPivot, [0, 0, L.rRingOuter + 0.12 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider([plinthMesh, tierMesh, shaftMesh], { name: 'col_beacon_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([outerRingMesh, apexHub], { name: 'col_beacon_crown', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    if (relayNodes.length > 0) {
        addAutoCollider(relayNodes, { name: 'col_beacon_relay', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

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