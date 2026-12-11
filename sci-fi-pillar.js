// Asset: sci_fi_pillar | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Modular 2.0m sci-fi load-bearing corridor pillar with recessed plasma core bays,
// chamfered composite armor ribs, optional structural buttresses, and telemetry decals.

export const meta = {
    id: 'sci_fi_pillar',
    name: 'Sci-Fi Structural Pillar',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'load_bearing_column', 'illuminated_conduit'],
    sceneTags: ['scifi', 'pillar', 'column', 'modular', 'corridor', 'futuristic', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'titanium_navy', 'industrial_hazard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.6, step: 0.2 },
        columnWidth: { type: 'number', group: 'proportion', default: 0.76, min: 0.64, max: 0.92, step: 0.04 },
        hasButtressStruts: { type: 'boolean', group: 'structure', default: true },
        coreBayStyle: { type: 'select', group: 'structure', default: 'conduit_core', options: ['conduit_core', 'armored_vent', 'holo_beacon'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Orbital Conduit Pillar',
            values: { colorway: 'orbital_white', accentColor: '', wallHeight: 3.0, columnWidth: 0.76, hasButtressStruts: true, coreBayStyle: 'conduit_core', nightMode: false }
        },
        compact_min: {
            label: 'Compact Vented Column',
            values: { colorway: 'orbital_white', accentColor: '', wallHeight: 2.6, columnWidth: 0.64, hasButtressStruts: false, coreBayStyle: 'armored_vent', nightMode: false }
        },
        grand_max: {
            label: 'Grand Beacon Pillar',
            values: { colorway: 'titanium_navy', accentColor: '', wallHeight: 3.6, columnWidth: 0.92, hasButtressStruts: true, coreBayStyle: 'holo_beacon', nightMode: false }
        },
        night_or_state: {
            label: 'Night Conduit Active',
            values: { colorway: 'titanium_navy', accentColor: '#00E5FF', wallHeight: 3.2, columnWidth: 0.76, hasButtressStruts: true, coreBayStyle: 'conduit_core', nightMode: true }
        },
        alt_silhouette: {
            label: 'Industrial Hazard Beacon',
            values: { colorway: 'industrial_hazard', accentColor: '#FF9E2C', wallHeight: 3.2, columnWidth: 0.84, hasButtressStruts: false, coreBayStyle: 'holo_beacon', nightMode: false }
        }
    },
    relatedAssets: ['sci_fi_corridor_wall', 'sci_fi_bulkhead_door', 'sci_fi_floor_deck', 'sci_fi_ceiling_girder'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'titanium_navy', 'industrial_hazard'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.6, 3.0);
    const columnWidth = clamp(options.columnWidth, 0.64, 0.92, 0.76);
    const hasButtressStruts = options.hasButtressStruts !== undefined ? Boolean(options.hasButtressStruts) : true;
    const coreBayStyle = pick(options.coreBayStyle, ['conduit_core', 'armored_vent', 'holo_beacon'], 'conduit_core');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, columnWidth, hasButtressStruts, coreBayStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_white: {
            hull: '#DCE3EC',
            frame: '#3D4654',
            alloy: '#B8C4D0',
            rubber: '#2B3038',
            glass: '#8FD3F4',
            emissive: '#00E5FF',
            stripe: '#2F6FD6'
        },
        titanium_navy: {
            hull: '#4B5A70',
            frame: '#2B3442',
            alloy: '#9FB0C4',
            rubber: '#232830',
            glass: '#7CC8F2',
            emissive: '#00E5FF',
            stripe: '#D4A24C'
        },
        industrial_hazard: {
            hull: '#68707A',
            frame: '#353B44',
            alloy: '#A8B2BC',
            rubber: '#262A30',
            glass: '#9EC8DE',
            emissive: '#FF9E2C',
            stripe: '#E09A24'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.emissive);

    const baseRailH = 0.14;
    const capBeamH = 0.20;
    const plinthH = 0.34;
    const capitalH = 0.30;
    const shaftBotY = baseRailH + plinthH - 0.02;
    const shaftTopY = wallHeight - capBeamH - capitalH + 0.02;
    const shaftH = Math.max(1.2, shaftTopY - shaftBotY);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        colW: columnWidth,
        colD: columnWidth * 0.92,
        baseRailH,
        baseRailD: columnWidth * 0.92 + 0.16,
        capBeamH,
        capBeamD: columnWidth * 0.92 + 0.18,
        plinthH,
        plinthW: columnWidth + 0.14,
        plinthD: columnWidth * 0.92 + 0.12,
        capitalH,
        shaftBotY,
        shaftTopY,
        shaftH,
        bayW: columnWidth * 0.44,
        bayH: shaftH * 0.62,
        bayD: 0.09,
        bayCenterY: shaftBotY + shaftH * 0.5,
        rConduit: 0.024,
        rCore: 0.036,
        rBolt: 0.015,
        rHoloOuter: columnWidth * 0.20,
        rHoloInner: columnWidth * 0.14
    });

    const matHull = makeMat('mat_pillar_hull', 'primary_surface', {
        color: pal.hull,
        roughness: 0.72,
        metalness: 0.08,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matFrame = makeMat('mat_pillar_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.56,
        metalness: 0.28,
        hdrMetalness: 0.55,
        weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matAlloy = makeMat('mat_pillar_alloy', 'metal_hardware', {
        color: pal.alloy,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        aoYRange: [0, L.wallH]
    });
    const matRubber = makeMat('mat_pillar_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'rubber',
        aoYRange: [0, L.wallH]
    });
    const matGlass = makeMat('mat_pillar_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.34,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matEmissive = makeMat('mat_pillar_emissive', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matEmissive, { pulseHz: 0.55, pulseAmpRange: [0.85, 1.15] });

    const decalStencilMat = makeCanvasDecal('mat_pillar_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.frame;
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.stripe;
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(22 + i * 42, h - 54);
            ctx.lineTo(42 + i * 42, h - 54);
            ctx.lineTo(30 + i * 42, h - 24);
            ctx.lineTo(10 + i * 42, h - 24);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SEC-04', w * 0.5, 86, w - 48);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 24px monospace';
        ctx.fillText('LOAD BEARING 40T', w * 0.5, 134, w - 48);
    }, { width: 256, height: 192, roughness: 0.45, metalness: 0.1 });

    const decalDiagMat = makeCanvasDecal('mat_pillar_diag_ui', (ctx, w, h) => {
        ctx.fillStyle = '#121822';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('CORE OK', 24, 54, w - 48);
        for (let i = 0; i < 5; i++) {
            const barH = 26 + ((i * 19) % 58);
            ctx.fillStyle = i === 3 ? '#FF9E2C' : glowHex;
            ctx.fillRect(26 + i * 40, h - 32 - barH, 26, barH);
        }
        ctx.fillStyle = '#B8C4D0';
        ctx.font = '18px monospace';
        ctx.fillText('98.4 kPa', 24, 92, w - 48);
    }, {
        width: 256,
        height: 256,
        transparent: false,
        roughness: 0.22,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 0.95 : 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.emissive);
        if (matByName.mat_pillar_hull) matByName.mat_pillar_hull.color.set(p.hull);
        if (matByName.mat_pillar_frame) matByName.mat_pillar_frame.color.set(p.frame);
        if (matByName.mat_pillar_alloy) matByName.mat_pillar_alloy.color.set(p.alloy);
        if (matByName.mat_pillar_rubber) matByName.mat_pillar_rubber.color.set(p.rubber);
        if (matByName.mat_pillar_glass) matByName.mat_pillar_glass.color.set(p.glass);
        if (matByName.mat_pillar_emissive) {
            matByName.mat_pillar_emissive.color.set(g);
            setDayEmissive(matByName.mat_pillar_emissive, g, 0.35);
            setNightEmissive(matByName.mat_pillar_emissive, g, 1.65);
        }
        if (matByName.mat_pillar_diag_ui) {
            setDayEmissive(matByName.mat_pillar_diag_ui, g, 0.25);
            setNightEmissive(matByName.mat_pillar_diag_ui, g, 0.95);
        }
    });

    const smooth = roleProfile.smoothness;
    const makeOctProfile = (hw, hd, ch) => [
        [-hw + ch, -hd],
        [hw - ch, -hd],
        [hw, -hd + ch],
        [hw, hd - ch],
        [hw - ch, hd],
        [-hw + ch, hd],
        [-hw, hd - ch],
        [-hw, -hd + ch]
    ];

    // 1. Seamless 2.000m Floor Base Rail & Ceiling Girder (flatAxes: ['x'])
    const floorRail = markNamedPart(makeMesh(
        'pillar_floor_rail',
        makeRoundedBox(L.wallW, L.baseRailH, L.baseRailD, 0.014, { segments: 2, smoothness: smooth, flatAxes: ['x'] }),
        matFrame
    ));
    floorRail.position.set(0, L.baseRailH * 0.5, 0);
    animGroup.add(floorRail);

    const floorPadGeo = makeRoundedBox(0.42, 0.022, L.baseRailD - 0.14, 0.008, 1, smooth);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pad = makeMesh(`pillar_floor_tread_${tag}`, floorPadGeo, matRubber);
        pad.position.set(sgn * 0.72, L.baseRailH + 0.005, 0);
        animGroup.add(pad);
    }
    floorPadGeo.dispose();

    const ceilingBeam = markNamedPart(makeMesh(
        'pillar_ceiling_beam',
        makeRoundedBox(L.wallW, L.capBeamH, L.capBeamD, 0.014, { segments: 2, smoothness: smooth, flatAxes: ['x'] }),
        matFrame
    ));
    ceilingBeam.position.set(0, L.wallH - L.capBeamH * 0.5, 0);
    animGroup.add(ceilingBeam);

    const topTray = markNamedPart(makeMesh(
        'pillar_top_tray',
        makeRecessedPanel(1.76, 0.048, L.capBeamD * 0.56, 0.045, 0.028, 0.008, { upAxis: '+y' }),
        matAlloy
    ));
    topTray.position.set(0, L.wallH - 0.014, 0);
    animGroup.add(topTray);

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.055, 0.08, 0.010, 1, smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lug = makeMesh(`pillar_ceiling_lug_${tag}`, lugGeo, matAlloy);
        lug.position.set(sgn * 0.74, L.wallH - L.capBeamH - 0.018, 0);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // 2. Stepped Octagonal Plinth, Main Composite Shaft & Flared Capital
    const plinthPts = makeOctProfile(L.plinthW * 0.5, L.plinthD * 0.5, 0.12);
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plinthPts, L.plinthH - 0.024, 0.012, { axis: 'y', cornerRadius: 0.012 }));
    const plinthMesh = markNamedPart(makeMesh('pillar_plinth_base', plinthGeo, matHull));
    plinthMesh.position.set(0, L.baseRailH + L.plinthH * 0.5 - 0.01, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const plinthFootGeo = makeRoundedBox(L.plinthW + 0.04, 0.06, L.plinthD + 0.04, 0.012, 2, smooth);
    const plinthFoot = makeMesh('pillar_plinth_collar', plinthFootGeo, matRubber);
    plinthFoot.position.set(0, L.baseRailH + 0.022, 0);
    animGroup.add(plinthFoot);
    plinthFootGeo.dispose();

    const shaftPts = makeOctProfile(L.colW * 0.5, L.colD * 0.5, 0.11);
    const shaftGeo = makeBeveledExtrude(shaftPts, L.shaftH, 0.010, { axis: 'y', cornerRadius: 0.010 });
    const shaftMesh = markNamedPart(makeMesh('pillar_shaft_core', shaftGeo, matHull));
    shaftMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const capitalGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW + 0.04, L.capitalH, L.colD + 0.04, 0.018, { segments: 2, smoothness: smooth, taper: 1.18, taperAnchor: 'bottom' }));
    const capitalMesh = markNamedPart(makeMesh('pillar_capital_head', capitalGeo, matHull));
    capitalMesh.position.set(0, L.wallH - L.capBeamH - L.capitalH * 0.5 + 0.01, 0);
    animGroup.add(capitalMesh);
    capitalGeo.dispose();

    // 3. Structural Collar Rings & 4 Corner Armor Ribs
    const collarYs = [
        ['low', L.shaftBotY + 0.10],
        ['mid', L.bayCenterY],
        ['high', L.shaftTopY - 0.10]
    ];
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW + 0.055, 0.085, L.colD + 0.055, 0.012, 2, smooth));
    for (const [label, cy] of collarYs) {
        if (label === 'mid' && coreBayStyle === 'conduit_core') continue;
        const collar = markNamedPart(makeMesh(`pillar_collar_${label}`, collarGeo, matFrame));
        collar.position.set(0, cy, 0);
        animGroup.add(collar);
    }
    collarGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, L.shaftH - 0.08, 0.085, 0.012, 2, smooth));
    let ribIdx = 0;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            ribIdx += 1;
            const rib = markNamedPart(makeMesh(`pillar_armor_rib_${ribIdx}`, ribGeo, matAlloy));
            rib.position.set(sx * (L.colW * 0.5 - 0.045), L.bayCenterY, sz * (L.colD * 0.5 - 0.045));
            rib.rotation.y = Math.PI * 0.25;
            animGroup.add(rib);
        }
    }
    ribGeo.dispose();

    // 4. Front & Back Recessed Bays + Dynamic Core Structure (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bayCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: coreBayStyle === 'holo_beacon' ? { spinRpm: 14, spinAxis: 'y' } : undefined
    }));

    const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.048, 0.058, 0.008);
    for (const sz of [1, -1]) {
        const tag = sz > 0 ? 'front' : 'back';
        const bay = markNamedPart(makeMesh(`pillar_bay_${tag}`, bayGeo, matFrame));
        bay.position.set(0, L.bayCenterY, sz * (L.colD * 0.5 + L.bayD * 0.5 - 0.012));
        if (sz < 0) bay.rotation.y = Math.PI;
        animGroup.add(bay);

        const bayZ = sz * (L.colD * 0.5 + 0.024);

        if (coreBayStyle === 'conduit_core') {
            const rodGeo = new THREE.CylinderGeometry(L.rCore, L.rCore, L.bayH - 0.12, 12);
            const rod = markNamedPart(makeMesh(`pillar_core_rod_${tag}`, rodGeo, matEmissive, false));
            rod.position.set(0, 0, bayZ);
            corePivot.add(rod);
            rodGeo.dispose();

            const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.08, 0.042, 0.062, 0.008, 1, smooth));
            for (const [ci, cyOff] of [[1, -L.bayH * 0.26], [2, 0], [3, L.bayH * 0.26]]) {
                const ring = makeMesh(`pillar_core_clamp_${tag}_${ci}`, clampGeo, matAlloy);
                ring.position.set(0, L.bayCenterY + cyOff, bayZ + sz * 0.012);
                animGroup.add(ring);
            }
            clampGeo.dispose();

            const shieldGeo = makeRoundedBox(L.bayW - 0.10, L.bayH - 0.10, 0.014, 0.006, 1, 2.2);
            const shield = makeMesh(`pillar_core_shield_${tag}`, shieldGeo, matGlass, false);
            shield.position.set(0, L.bayCenterY, bayZ + sz * 0.044);
            animGroup.add(shield);
            shieldGeo.dispose();
        } else if (coreBayStyle === 'armored_vent') {
            const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.11, 0.036, 0.056, 0.006, 1, 2.4));
            const louverCount = 6;
            for (let i = 0; i < louverCount; i++) {
                const frac = (i / (louverCount - 1)) - 0.5;
                const louver = makeMesh(`pillar_vent_louver_${tag}_${i + 1}`, louverGeo, matAlloy);
                louver.position.set(0, L.bayCenterY + frac * (L.bayH - 0.26), bayZ + sz * 0.012);
                louver.rotation.x = sz * 0.38;
                animGroup.add(louver);
            }
            louverGeo.dispose();

            const ledGeo = makeRoundedBox(L.bayW - 0.14, 0.034, 0.022, 0.006, 1, 2.2);
            const led = makeMesh(`pillar_vent_status_${tag}`, ledGeo, matEmissive, false);
            led.position.set(0, L.bayCenterY + L.bayH * 0.5 - 0.068, bayZ + sz * 0.020);
            animGroup.add(led);
            ledGeo.dispose();
        } else {
            const emitterGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore * 1.85, 0));
            const emitter = markNamedPart(makeMesh(`pillar_holo_emitter_${tag}`, emitterGeo, matEmissive, false));
            emitter.position.set(0, 0, bayZ + sz * 0.012);
            emitter.scale.set(0.85, 1.55, 0.85);
            corePivot.add(emitter);
            emitterGeo.dispose();

            const ringGeo = new THREE.TorusGeometry(L.rHoloInner, 0.014, 8, 20);
            const haloRing = makeMesh(`pillar_holo_ring_${tag}`, ringGeo, matAlloy);
            haloRing.position.set(0, L.bayCenterY, bayZ + sz * 0.014);
            animGroup.add(haloRing);
            ringGeo.dispose();

            const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, L.bayH * 0.42, 0.058, 0.006, 1, 2.4));
            for (const fx of [-1, 1]) {
                const fin = makeMesh(`pillar_holo_fin_${tag}_${fx > 0 ? 'l' : 'r'}`, finGeo, matAlloy);
                fin.position.set(fx * (L.bayW * 0.34), L.bayCenterY, bayZ + sz * 0.016);
                animGroup.add(fin);
            }
            finGeo.dispose();
        }
    }
    bayGeo.dispose();

    // 5. Twin Side Power Conduits & Asymmetric Diagnostic Terminal Pod
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const pipeX = sx * (L.colW * 0.5 + 0.022);
        for (const [pi, pzOff] of [[1, -0.09], [2, 0.09]]) {
            const pipeGeo = makeTaperedTube([
                [pipeX - sx * 0.02, L.shaftBotY + 0.04, pzOff],
                [pipeX + sx * 0.018, L.shaftBotY + 0.14, pzOff],
                [pipeX + sx * 0.018, L.shaftTopY - 0.14, pzOff],
                [pipeX - sx * 0.02, L.shaftTopY - 0.04, pzOff]
            ], L.rConduit, 14, 8);
            const pipe = makeMesh(`pillar_conduit_${tag}_${pi}`, pipeGeo, matAlloy);
            animGroup.add(pipe);
            pipeGeo.dispose();
        }
        const sideBoxGeo = makeRoundedBox(0.056, 0.24, 0.28, 0.010, 1, smooth);
        const sideBox = makeMesh(`pillar_junction_${tag}`, sideBoxGeo, matFrame);
        sideBox.position.set(sx * (L.colW * 0.5 + 0.022), L.shaftBotY + L.shaftH * 0.22, 0);
        animGroup.add(sideBox);
        sideBoxGeo.dispose();
    }

    const diagPod = markNamedPart(makeMesh(
        'pillar_diag_pod',
        makeRoundedBox(0.11, 0.34, 0.28, 0.014, 2, smooth),
        matFrame
    ));
    diagPod.position.set(L.colW * 0.5 + 0.045, L.shaftBotY + L.shaftH * 0.52, 0);
    animGroup.add(diagPod);

    mountSurfaceDecal('pillar_diag_screen', diagPod, decalDiagMat, [0.21, 0.21], {
        face: '+x',
        surfaceOffset: 0.0045
    });

    // 6. Optional Diagonal Structural Buttresses (hasButtressStruts)
    if (hasButtressStruts) {
        const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.07, 0.16, 0.010, 1, smooth));
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            makeStrutBetween(
                `pillar_upper_strut_${tag}`,
                [sx * (L.colW * 0.5 - 0.02), L.shaftTopY - 0.34, 0],
                [sx * 0.84, L.wallH - L.capBeamH + 0.02, 0],
                [0.042, 0.038],
                matAlloy,
                { embed: 0.025, radialSeg: 8, parent: animGroup }
            );
            makeStrutBetween(
                `pillar_lower_brace_${tag}`,
                [sx * (L.plinthW * 0.5 - 0.02), L.baseRailH + L.plinthH - 0.08, 0],
                [sx * 0.82, L.baseRailH - 0.01, 0],
                [0.038, 0.036],
                matAlloy,
                { embed: 0.022, radialSeg: 8, parent: animGroup }
            );
            const shoe = makeMesh(`pillar_brace_shoe_${tag}`, shoeGeo, matFrame);
            shoe.position.set(sx * 0.82, L.baseRailH + 0.025, 0);
            animGroup.add(shoe);
        }
        shoeGeo.dispose();
    }

    // 7. Tertiary Hardware Bolts & Plinth Stencil Decals
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018, 6);
    let boltIdx = 0;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            boltIdx += 1;
            const bolt = makeMesh(`pillar_base_bolt_${boltIdx}`, boltGeo, matAlloy);
            bolt.position.set(sx * (L.plinthW * 0.5 - 0.06), L.baseRailH + 0.058, sz * (L.plinthD * 0.5 - 0.05));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    mountSurfaceDecal('pillar_front_stencil', plinthMesh, decalStencilMat, [L.plinthW * 0.48, L.plinthH * 0.64], {
        face: '+z',
        surfaceOffset: 0.0045
    });
    mountSurfaceDecal('pillar_back_stencil', plinthMesh, decalStencilMat, [L.plinthW * 0.44, L.plinthH * 0.58], {
        face: '-z',
        surfaceOffset: 0.0045
    });

    // 8. Standard Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'pipe_port'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'pipe_port'] });
    addSocket('wall_mount', animGroup, [0, L.wallH * 0.72, L.colD * 0.5 + 0.06], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(shaftMesh, { name: 'col_pillar_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(floorRail, { name: 'col_floor_rail', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(ceilingBeam, { name: 'col_ceiling_beam', type: 'box', parentNode: animGroup, layer: 'architecture' });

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