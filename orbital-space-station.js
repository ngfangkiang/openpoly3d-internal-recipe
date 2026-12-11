// Asset: orbital_space_station | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'orbital_space_station',
    name: 'Orbital Space Station',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 8.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'docking_hub'],
    sceneTags: ['space', 'station', 'orbital', 'scifi', 'landmark', 'habitat', 'docking'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ceramic_white', options: ['ceramic_white', 'titanium_slate', 'deep_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        solarWings: { type: 'boolean', group: 'structure', default: true },
        hasDockingPods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Ceramic Hero',
            values: { colorway: 'ceramic_white', accentColor: '', spireRatio: 1.0, solarWings: true, hasDockingPods: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Relay Core',
            values: { colorway: 'titanium_slate', accentColor: '', spireRatio: 0.9, solarWings: false, hasDockingPods: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Grand Citadel Array',
            values: { colorway: 'ceramic_white', accentColor: '', spireRatio: 1.15, solarWings: true, hasDockingPods: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Night Orbital Beacon',
            values: { colorway: 'deep_cobalt', accentColor: '#00E5FF', spireRatio: 1.05, solarWings: true, hasDockingPods: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Deep-Space Solar Outpost',
            values: { colorway: 'titanium_slate', accentColor: '#FF9E2C', spireRatio: 0.95, solarWings: true, hasDockingPods: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orbital_shuttle_craft', 'lunar_habitat_dome', 'deep_space_comms_array', 'zero_g_cargo_pod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        mountPivotAtLocal, makeOffsetGroup, inferHeroMechVehicleRoleProfile,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ceramic_white', 'titanium_slate', 'deep_cobalt'], 'ceramic_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.9, 1.15, 1.0);
    const solarWings = options.solarWings !== undefined ? Boolean(options.solarWings) : true;
    const hasDockingPods = options.hasDockingPods !== undefined ? Boolean(options.hasDockingPods) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, solarWings, hasDockingPods, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ceramic_white: { hull: '#EAEFF5', frame: '#4A5464', foil: '#D4A24C', solar: '#1E4C8A', base: '#343B46', glow: '#00E5FF' },
        titanium_slate: { hull: '#9BA6B4', frame: '#323945', foil: '#C8923C', solar: '#224675', base: '#262B34', glow: '#FF9E2C' },
        deep_cobalt: { hull: '#3B567D', frame: '#232C3B', foil: '#D4A24C', solar: '#143361', base: '#1B222E', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ceramic_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 11.4 * S,
        plinthH: 1.65 * S,
        hubW: 7.4 * S,
        hubH: 5.4 * S,
        spineW: 3.8 * S,
        spineH: 14.8 * S * spireRatio,
        rRing: 6.8 * S,
        ringY: 13.6 * S * spireRatio,
        ringTubeW: 1.65 * S,
        ringTubeH: 1.45 * S,
        obsH: 3.1 * S,
        rDome: 2.35 * S,
        spireH: 5.4 * S * spireRatio,
        solarY: 18.8 * S * spireRatio,
        solarSpan: 9.2 * S,
        solarWings: solarWings ? 1 : 0,
        hasDockingPods: hasDockingPods ? 1 : 0
    });

    const smoothVal = roleProfile.smoothness || 2.45;
    const matHull = makeMat('mat_st_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.46, metalness: 0.08,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_st_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.62, metalness: 0.28,
        microTexture: true, microKind: 'panel_lines'
    });
    const matFoil = makeMat('mat_st_foil', 'metal_hardware', {
        color: pal.foil, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSolar = makeMat('mat_st_solar', 'secondary_trim', {
        color: pal.solar, roughness: 0.22, metalness: 0.36, hdrMetalness: 0.68,
        microTexture: true, microKind: 'panel_lines'
    });
    const matBase = makeMat('mat_st_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04
    });
    const matGlass = makeMat('mat_st_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.72, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_st_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ceramic_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_st_hull) matByName.mat_st_hull.color.set(p.hull);
        if (matByName.mat_st_frame) matByName.mat_st_frame.color.set(p.frame);
        if (matByName.mat_st_foil) matByName.mat_st_foil.color.set(p.foil);
        if (matByName.mat_st_solar) matByName.mat_st_solar.color.set(p.solar);
        if (matByName.mat_st_base) matByName.mat_st_base.color.set(p.base);
        if (matByName.mat_st_glow) {
            matByName.mat_st_glow.color.set(g);
            setDayEmissive(matByName.mat_st_glow, g, 0.35);
            setNightEmissive(matByName.mat_st_glow, g, 1.65);
        }
    });

    const baseGroup = [];

    const baseStep = makeMesh('station_base_apron', makeRoundedBox(L.plinthW + 1.4 * S, 0.48 * S, L.plinthW + 1.4 * S, 0.14 * S, 1, smoothVal), matFrame);
    baseStep.position.set(0, 0.24 * S, 0);
    animGroup.add(baseStep);
    baseGroup.push(baseStep);

    const plinth = markNamedPart(makeMesh('station_launchpad_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.20 * S, 2, smoothVal, 0.94), matBase));
    plinth.position.set(0, L.plinthH * 0.5 + 0.36 * S, 0);
    animGroup.add(plinth);
    baseGroup.push(plinth);

    const plinthTopY = L.plinthH + 0.36 * S;
    const hub = markNamedPart(makeMesh('station_docking_hub', bakeConvexEdgeHighlight(makeRoundedBox(L.hubW, L.hubH, L.hubW, 0.22 * S, 2, smoothVal, 0.88)), matHull));
    hub.position.set(0, plinthTopY + L.hubH * 0.5 - 0.04 * S, 0);
    animGroup.add(hub);
    baseGroup.push(hub);

    const hubDeckCollar = makeMesh('station_hub_collar', makeRoundedBox(L.hubW * 0.92, 0.42 * S, L.hubW * 0.92, 0.10 * S, 1, smoothVal), matFrame);
    hubDeckCollar.position.set(0, plinthTopY + L.hubH - 0.18 * S, 0);
    animGroup.add(hubDeckCollar);

    const airlock = markNamedPart(makeMesh('station_front_airlock', makeRecessedPanel(2.6 * S, 2.3 * S, 0.72 * S, 0.32 * S, 0.48 * S, 0.06 * S), matFrame));
    airlock.position.set(0, plinthTopY + 1.22 * S, L.hubW * 0.5 - 0.08 * S);
    animGroup.add(airlock);

    const airlockSeal = makeMesh('station_airlock_seal', makeRoundedBox(1.85 * S, 1.55 * S, 0.18 * S, 0.06 * S, 1, smoothVal), matFoil);
    airlockSeal.position.set(0, plinthTopY + 1.22 * S, L.hubW * 0.5 - 0.16 * S);
    animGroup.add(airlockSeal);

    const matPlaque = makeCanvasDecal('mat_st_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2530';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.foil;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(36, 36, 18, h - 72);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ORBITAL-01', w * 0.54, h * 0.44, w - 120);
        ctx2d.fillStyle = pal.foil;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('DOCKING SECTOR ALPHA', w * 0.54, h * 0.74, w - 120);
    }, { width: 512, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('station_hull_plaque', hub, matPlaque, [3.1 * S, 0.96 * S], { face: '+z', offsetUV: [0, 1.35 * S], surfaceOffset: 0.022 * S, parent: animGroup });

    const matBadge = makeCanvasDecal('mat_st_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2530';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.foil;
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.5, h * 0.5, w * 0.30, w * 0.13, -0.45, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.05 });
    mountSurfaceDecal('station_mission_emblem', hub, matBadge, [1.55 * S, 1.55 * S], { face: '-z', shape: 'circle', offsetUV: [0, 0.45 * S], surfaceOffset: 0.022 * S, parent: animGroup });

    const dockCollarGeo = makeLatheProfile([
        [0, 0], [1.12 * S, 0], [1.18 * S, 0.22 * S], [1.04 * S, 0.72 * S], [0.88 * S, 0.85 * S], [0, 0.85 * S]
    ], lodSeg(14, 10));
    for (const [dTag, dx, dz, rotY, rotZ] of [
        ['l', L.hubW * 0.46, 0, 0, -Math.PI * 0.5],
        ['r', -L.hubW * 0.46, 0, 0, Math.PI * 0.5],
        ['b', 0, -L.hubW * 0.46, Math.PI * 0.5, -Math.PI * 0.5]
    ]) {
        const collar = markNamedPart(makeMesh(`station_dock_collar_${dTag}`, dockCollarGeo, matFrame));
        collar.position.set(dx, plinthTopY + L.hubH * 0.48, dz);
        collar.rotation.set(0, rotY, rotZ);
        animGroup.add(collar);
    }
    dockCollarGeo.dispose();

    const cornerFootGeo = makeRoundedBox(1.15 * S, 1.35 * S, 1.15 * S, 0.12 * S, 1, smoothVal, 0.82);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`station_plinth_buttress_${tag}`, cornerFootGeo, matFrame);
            foot.position.set(sx * (L.plinthW * 0.43), plinthTopY + 0.58 * S, sz * (L.plinthW * 0.43));
            animGroup.add(foot);
            makeStrutBetween(
                `station_hub_brace_${tag}`,
                [sx * (L.plinthW * 0.41), plinthTopY + 0.92 * S, sz * (L.plinthW * 0.41)],
                [sx * (L.hubW * 0.42), plinthTopY + L.hubH * 0.76, sz * (L.hubW * 0.42)],
                [0.24 * S, 0.20 * S],
                matFoil,
                { embed: 0.08 * S, radialSeg: lodSeg(8, 6), parent: animGroup }
            );
        }
    }
    cornerFootGeo.dispose();

    const spineBaseY = plinthTopY + L.hubH - 0.06 * S;
    const spine = markNamedPart(makeMesh('station_central_spine', bakeConvexEdgeHighlight(makeRoundedBox(L.spineW, L.spineH, L.spineW, 0.24 * S, 2, smoothVal, 0.76)), matHull));
    spine.position.set(0, spineBaseY + L.spineH * 0.5, 0);
    animGroup.add(spine);

    const ribbonGeo = wrapRibbonOnSurface((y, t) => (L.spineW * 0.54) * (1 - 0.24 * t) + 0.08 * S, spineBaseY + 1.0 * S, spineBaseY + L.spineH - 1.0 * S, {
        turns: 1.5, samples: 28, thickness: 0.14 * S, width: 0.34 * S, embed: 0.025 * S
    });
    animGroup.add(markNamedPart(makeMesh('station_spine_conduit', ribbonGeo, matFoil)));
    ribbonGeo.dispose();

    const ribGeo = makeRoundedBox(0.36 * S, L.spineH * 0.88, 0.28 * S, 0.06 * S, 1, smoothVal, 0.78);
    for (const [ri, rx, rz, ry] of [
        [1, 0, L.spineW * 0.45, 0],
        [2, 0, -L.spineW * 0.45, Math.PI],
        [3, L.spineW * 0.45, 0, Math.PI * 0.5],
        [4, -L.spineW * 0.45, 0, -Math.PI * 0.5]
    ]) {
        const rib = makeMesh(`station_spine_rib_${ri}`, ribGeo, matFrame);
        rib.position.set(rx, spineBaseY + L.spineH * 0.48, rz);
        rib.rotation.y = ry;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const ringBandGeo = makeRoundedBox(1, 0.36 * S, 1, 0.08 * S, 1, smoothVal);
    for (let bi = 1; bi <= 4; bi++) {
        const t = bi / 5;
        const bw = L.spineW * (1 - 0.24 * t) + 0.34 * S;
        const band = makeMesh(`station_spine_bulkhead_${bi}`, ringBandGeo, matFrame);
        band.scale.set(bw, 1, bw);
        band.position.set(0, spineBaseY + L.spineH * t, 0);
        animGroup.add(band);
    }
    ringBandGeo.dispose();

    const slitGeo = makeRoundedBox(0.62 * S, 0.24 * S, 0.16 * S, 0.04 * S, 1, smoothVal);
    for (let wi = 0; wi < 4; wi++) {
        const t = 0.16 + wi * 0.21;
        const wy = spineBaseY + L.spineH * t;
        const wd = L.spineW * 0.5 * (1 - 0.24 * t) + 0.03 * S;
        for (const sz of [-1, 1]) {
            const win = makeMesh(`station_spine_viewport_${wi + 1}_${sz > 0 ? 'f' : 'b'}`, slitGeo, matGlow, false);
            win.position.set(0, wy, sz * wd);
            animGroup.add(win);
        }
    }
    slitGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, spineBaseY + L.spineH * 0.22, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    });
    const coreRingGeo = makeLatheProfile([
        [0, -0.45 * S], [L.spineW * 0.56, -0.35 * S], [L.spineW * 0.62, 0], [L.spineW * 0.56, 0.35 * S], [0, 0.45 * S]
    ], lodSeg(16, 12));
    corePivot.add(markNamedPart(makeMesh('station_reactor_core', coreRingGeo, matGlow, false)));
    coreRingGeo.dispose();

    const centrifugePivot = mountPivotAtLocal('centrifuge_ring_pivot', animGroup, [0, L.ringY, 0], {
        role: 'centrifuge_ring',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 4, spinAxis: 'y' }
    });

    const ringHubGeo = makeLatheProfile([
        [0, -1.05 * S], [2.25 * S, -0.95 * S], [2.42 * S, 0], [2.25 * S, 0.95 * S], [0, 1.05 * S]
    ], lodSeg(16, 12));
    centrifugePivot.add(markNamedPart(makeMesh('station_ring_hub', ringHubGeo, matFrame)));
    ringHubGeo.dispose();

    const segCount = 8;
    const modLen = (2 * Math.PI * L.rRing) / segCount * 0.78;
    const habGeo = bakeConvexEdgeHighlight(makeRoundedBox(modLen, L.ringTubeH, L.ringTubeW, 0.22 * S, 2, smoothVal));
    const couplerGeo = makeRoundedBox(modLen * 0.36, L.ringTubeH * 0.86, L.ringTubeW * 0.88, 0.12 * S, 1, smoothVal);
    const ringWinGeo = makeRoundedBox(modLen * 0.56, 0.26 * S, L.ringTubeW + 0.08 * S, 0.04 * S, 1, smoothVal);
    const ringFoilGeo = makeRoundedBox(modLen * 0.22, L.ringTubeH + 0.08 * S, L.ringTubeW + 0.08 * S, 0.05 * S, 1, smoothVal);

    for (let si = 0; si < segCount; si++) {
        const ang = (si / segCount) * Math.PI * 2;
        const cx = Math.cos(ang) * L.rRing;
        const cz = Math.sin(ang) * L.rRing;
        const tangRotY = -ang + Math.PI * 0.5;

        const hab = makeMesh(`station_ring_hab_${si + 1}`, habGeo, matHull);
        hab.position.set(cx, 0, cz);
        hab.rotation.y = tangRotY;
        centrifugePivot.add(hab);

        const win = makeMesh(`station_ring_window_${si + 1}`, ringWinGeo, matGlow, false);
        win.position.set(cx, 0.06 * S, cz);
        win.rotation.y = tangRotY;
        centrifugePivot.add(win);

        const foilBand = makeMesh(`station_ring_foil_${si + 1}`, ringFoilGeo, matFoil);
        foilBand.position.set(cx, 0, cz);
        foilBand.rotation.y = tangRotY;
        centrifugePivot.add(foilBand);

        const midAng = ang + Math.PI / segCount;
        const coupler = makeMesh(`station_ring_coupler_${si + 1}`, couplerGeo, matFrame);
        coupler.position.set(Math.cos(midAng) * L.rRing, 0, Math.sin(midAng) * L.rRing);
        coupler.rotation.y = -midAng + Math.PI * 0.5;
        centrifugePivot.add(coupler);
    }
    habGeo.dispose(); couplerGeo.dispose(); ringWinGeo.dispose(); ringFoilGeo.dispose();

    for (let sp = 0; sp < 4; sp++) {
        const ang = sp * Math.PI * 0.5 + Math.PI * 0.25;
        const px = Math.cos(ang) * (L.rRing - 0.55 * S);
        const pz = Math.sin(ang) * (L.rRing - 0.55 * S);
        makeStrutBetween(
            `station_ring_spoke_${sp + 1}`,
            [Math.cos(ang) * 1.95 * S, 0, Math.sin(ang) * 1.95 * S],
            [px, 0, pz],
            [0.44 * S, 0.36 * S],
            matFrame,
            { embed: 0.14 * S, radialSeg: lodSeg(10, 6), parent: centrifugePivot }
        );
        makeStrutBetween(
            `station_ring_truss_${sp + 1}`,
            [Math.cos(ang) * 2.05 * S, -0.78 * S, Math.sin(ang) * 2.05 * S],
            [px * 0.92, -0.42 * S, pz * 0.92],
            [0.14 * S, 0.12 * S],
            matFoil,
            { embed: 0.10 * S, radialSeg: lodSeg(8, 6), parent: centrifugePivot }
        );
    }

    const spineTopY = spineBaseY + L.spineH;
    const obsDeck = markNamedPart(makeMesh('station_observatory_deck', makeRoundedBox(L.spineW * 1.38, 1.15 * S, L.spineW * 1.38, 0.18 * S, 2, smoothVal, 0.92), matFrame));
    obsDeck.position.set(0, spineTopY + 0.52 * S, 0);
    animGroup.add(obsDeck);

    const obsDeckTopY = spineTopY + 1.08 * S;
    const obsInner = makeMesh('station_observatory_core', makeLatheProfile([
        [0, 0], [L.rDome * 0.82, 0], [L.rDome * 0.72, L.obsH * 0.55], [0, L.obsH * 0.62]
    ], lodSeg(16, 10)), matHull);
    obsInner.position.set(0, obsDeckTopY - 0.04 * S, 0);
    animGroup.add(obsInner);

    const obsDomeGeo = makeLatheProfile([
        [0, 0], [L.rDome, 0], [L.rDome * 0.98, L.obsH * 0.28], [L.rDome * 0.82, L.obsH * 0.64],
        [L.rDome * 0.46, L.obsH * 0.90], [0, L.obsH]
    ], lodSeg(18, 12));
    const obsDome = markNamedPart(makeMesh('station_observatory_dome', obsDomeGeo, matGlass, false));
    obsDome.position.set(0, obsDeckTopY - 0.02 * S, 0);
    animGroup.add(obsDome);
    obsDomeGeo.dispose();

    const obsCollar = makeMesh('station_observatory_ring', makeRoundedBox(L.rDome * 1.48, 0.34 * S, L.rDome * 1.48, 0.08 * S, 1, smoothVal), matFoil);
    obsCollar.position.set(0, obsDeckTopY + 0.14 * S, 0);
    animGroup.add(obsCollar);

    const spireBaseY = obsDeckTopY + L.obsH - 0.18 * S;
    const spireGeo = makeLatheProfile([
        [0, 0], [0.82 * S, 0], [0.68 * S, L.spireH * 0.22], [0.34 * S, L.spireH * 0.66],
        [0.14 * S, L.spireH], [0, L.spireH]
    ], lodSeg(12, 8));
    const spire = markNamedPart(makeMesh('station_comms_spire', spireGeo, matHull));
    spire.position.set(0, spireBaseY, 0);
    animGroup.add(spire);
    spireGeo.dispose();

    const finGeo = makeRoundedBox(0.22 * S, 1.85 * S, 0.92 * S, 0.05 * S, 1, smoothVal, 0.68);
    for (const sx of [-1, 1]) {
        const fin = makeMesh(`station_spire_fin_${sx > 0 ? 'l' : 'r'}`, finGeo, matFoil);
        fin.position.set(sx * 0.66 * S, spireBaseY + 0.86 * S, 0);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const beacon = markNamedPart(makeMesh('station_aviation_beacon', new THREE.SphereGeometry(0.36 * S, 10, 8), matGlow, false));
    beacon.position.set(0, spireBaseY + L.spireH + 0.22 * S, 0);
    animGroup.add(beacon);

    const dishArm = makeStrutBetween(
        'station_dish_boom',
        [L.spineW * 0.48, obsDeckTopY + 0.24 * S, -0.35 * S],
        [L.spineW * 0.96, obsDeckTopY + 1.38 * S, -0.55 * S],
        [0.24 * S, 0.18 * S],
        matFrame,
        { embed: 0.08 * S, radialSeg: lodSeg(8, 6), parent: animGroup }
    );
    markNamedPart(dishArm);

    const radarPivot = mountPivotAtLocal('radar_dish_pivot', animGroup, [L.spineW * 0.96, obsDeckTopY + 1.38 * S, -0.55 * S], {
        role: 'comms_radar',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y' }
    });
    const radarOffset = makeOffsetGroup(radarPivot, 'radar_dish_offset', { rot: [-0.46, 0.35, 0] });
    const dishGeo = makeLatheProfile([
        [0, 0], [0.55 * S, 0.08 * S], [1.35 * S, 0.42 * S], [1.45 * S, 0.48 * S],
        [1.36 * S, 0.56 * S], [0.52 * S, 0.22 * S], [0, 0.14 * S]
    ], lodSeg(16, 10));
    const dishMesh = markNamedPart(makeMesh('station_parabolic_dish', dishGeo, matHull));
    dishMesh.rotation.x = Math.PI * 0.5;
    radarOffset.add(dishMesh);
    dishGeo.dispose();

    const feedHorn = makeMesh('station_dish_feed', new THREE.SphereGeometry(0.20 * S, 8, 6), matGlow, false);
    feedHorn.position.set(0, 0, 0.85 * S);
    radarOffset.add(feedHorn);
    makeStrutBetween('station_dish_feed_strut', [0, 0, 0.10 * S], [0, 0, 0.82 * S], [0.08 * S, 0.06 * S], matFoil, { embed: 0.04 * S, radialSeg: 6, parent: radarOffset });

    if (solarWings) {
        const panelGeo = makeRoundedBox(L.solarSpan * 0.42, 0.12 * S, 2.55 * S, 0.04 * S, 1, smoothVal);
        const frameCapGeo = makeRoundedBox(0.32 * S, 0.26 * S, 2.75 * S, 0.05 * S, 1, smoothVal);
        for (const sx of [-1, 1]) {
            const side = sx > 0 ? 'l' : 'r';
            makeStrutBetween(
                `station_solar_boom_${side}`,
                [sx * (L.spineW * 0.38), L.solarY, 0],
                [sx * (L.spineW * 0.45 + L.solarSpan), L.solarY, 0],
                [0.24 * S, 0.18 * S],
                matFrame,
                { embed: 0.12 * S, radialSeg: lodSeg(8, 6), parent: animGroup }
            );
            for (const [bi, frac] of [[1, 0.36], [2, 0.82]]) {
                const bx = sx * (L.spineW * 0.45 + L.solarSpan * frac);
                for (const sz of [-1, 1]) {
                    const pTag = `${side}_${bi}_${sz > 0 ? 'f' : 'b'}`;
                    const panel = makeMesh(`station_solar_panel_${pTag}`, panelGeo, matSolar);
                    panel.position.set(bx, L.solarY, sz * 1.48 * S);
                    panel.rotation.x = sz * 0.16;
                    animGroup.add(panel);
                }
                const rib = makeMesh(`station_solar_rib_${side}_${bi}`, frameCapGeo, matFoil);
                rib.position.set(bx, L.solarY, 0);
                animGroup.add(rib);
            }
        }
        panelGeo.dispose();
        frameCapGeo.dispose();
    }

    if (hasDockingPods) {
        const podGeo = makeLatheProfile([
            [0, 0], [0.78 * S, 0], [0.92 * S, 0.35 * S], [0.92 * S, 1.55 * S],
            [0.64 * S, 2.05 * S], [0, 2.15 * S]
        ], lodSeg(12, 8));
        const lampLensGeo = new THREE.SphereGeometry(0.24 * S, 8, 6);
        for (const [px, pz, tag] of [[-0.82, 0.82, 'rf'], [0.82, 0.82, 'lf'], [-0.82, -0.82, 'rb'], [0.82, -0.82, 'lb']]) {
            const pod = makeMesh(`station_docking_pod_${tag}`, podGeo, matHull);
            placeOnPlinth(pod, plinth, { xRatio: px, zRatio: pz, margin: 0.35 * S, embed: 0.06 * S });
            animGroup.add(pod);
            const beaconDot = makeMesh(`station_pod_beacon_${tag}`, lampLensGeo, matGlow, false);
            beaconDot.position.set(pod.position.x, pod.position.y + 2.20 * S, pod.position.z);
            animGroup.add(beaconDot);
            makeStrutBetween(
                `station_pod_umbilical_${tag}`,
                [pod.position.x, pod.position.y + 1.15 * S, pod.position.z],
                [Math.sign(px) * L.hubW * 0.44, plinthTopY + 1.45 * S, Math.sign(pz) * L.hubW * 0.44],
                [0.14 * S, 0.12 * S],
                matFrame,
                { embed: 0.08 * S, radialSeg: 6, parent: animGroup }
            );
        }
        podGeo.dispose();
        lampLensGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, plinthTopY, L.hubW * 0.5 + 0.55 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, spireBaseY + L.spireH + 0.65 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('dock_port_l', animGroup, [L.hubW * 0.46 + 0.88 * S, plinthTopY + L.hubH * 0.48, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('dock_port_r', animGroup, [-(L.hubW * 0.46 + 0.88 * S), plinthTopY + L.hubH * 0.48, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(baseGroup, { name: 'col_station_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([spine, obsDeck, obsDome, spire], { name: 'col_station_spine', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(centrifugePivot, { name: 'col_station_ring', type: 'box', parentNode: centrifugePivot, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}