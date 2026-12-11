// Asset: dataviz_3d_pie_chart | Pack: dataviz_3d | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase (dataviz_telemetry) | Rig: handheld_showcase
// Beveled multi-slice 3D pie chart on telemetry plinth with exploded hero wedge, core crystal & orbital ring

export const meta = {
    id: 'dataviz_3d_pie_chart',
    name: '3D Pie Chart Showcase',
    pack: 'dataviz_3d',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'dataviz_telemetry', 'orbital_icon'],
    sceneTags: ['dataviz', 'pie_chart', 'analytics', 'telemetry', 'saas', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saas_cobalt', options: ['saas_cobalt', 'emerald_fintech', 'sunset_exec'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        sliceCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.26, step: 0.04 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'SaaS Cobalt 4-Slice',
            values: { colorway: 'saas_cobalt', accentColor: '', sliceCount: 4, extrudeDepth: 0.18, hasOrbitRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 3-Slice Fintech',
            values: { colorway: 'emerald_fintech', accentColor: '', sliceCount: 3, extrudeDepth: 0.14, hasOrbitRing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand 5-Slice Executive',
            values: { colorway: 'sunset_exec', accentColor: '', sliceCount: 5, extrudeDepth: 0.26, hasOrbitRing: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Telemetry Pie',
            values: { colorway: 'saas_cobalt', accentColor: '#00E5FF', sliceCount: 4, extrudeDepth: 0.20, hasOrbitRing: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Clean 5-Slice Desk Model',
            values: { colorway: 'emerald_fintech', accentColor: '#FF9E2C', sliceCount: 5, extrudeDepth: 0.22, hasOrbitRing: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['dataviz_3d_bar_chart', 'dataviz_3d_line_graph', 'dataviz_kpi_gauge_dial', 'dataviz_network_globe'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saas_cobalt', 'emerald_fintech', 'sunset_exec'], 'saas_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const sliceCount = clampInt(options.sliceCount, 3, 5, 4);
    const extrudeDepth = clamp(options.extrudeDepth, 0.14, 0.26, 0.18);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, sliceCount, extrudeDepth, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        saas_cobalt: {
            frame: '#DCE4EC',
            metal: '#7D8FA3',
            plinth: '#232832',
            glow: '#00E5FF',
            slices: ['#2F6FD6', '#00B8D9', '#6554C0', '#36B37E', '#FFAB00']
        },
        emerald_fintech: {
            frame: '#E8F2EE',
            metal: '#8A9A94',
            plinth: '#1E2926',
            glow: '#3FB950',
            slices: ['#2E8B57', '#00A3BF', '#D4A24C', '#4C9AFF', '#8777D9']
        },
        sunset_exec: {
            frame: '#F2EAE2',
            metal: '#B5925B',
            plinth: '#292322',
            glow: '#FF9E2C',
            slices: ['#D94854', '#F28B30', '#D4A24C', '#3E7CB1', '#6E5B9A']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.saas_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const rChart = 0.37 * S;
    const plinthH = 0.15 * S;
    const stemH = 0.20 * S;
    const L = strictLayout({
        S,
        plinthW: 0.78 * S,
        plinthH,
        plinthD: 0.56 * S,
        stemH,
        rChart,
        rBackplate: rChart * 1.04,
        rInner: rChart * 0.24,
        rHub: rChart * 0.27,
        rOrbit: rChart * 1.28,
        backplateD: 0.056 * S,
        sliceD: extrudeDepth * S,
        explodeDist: 0.052 * S,
        chartY: plinthH + stemH + rChart * 0.88,
        chartZ: 0.01 * S
    });

    const matPlinth = makeMat('mat_pie_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matFrame = makeMat('mat_pie_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.30, metalness: 0.12, hdrClearcoat: 0.65
    });
    const matMetal = makeMat('mat_pie_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_pie_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const sliceMats = [];
    for (let i = 0; i < 5; i++) {
        sliceMats.push(makeMat(`mat_pie_slice_${i}`, i === 0 ? 'primary_surface' : 'cloth_accent', {
            color: pal.slices[i],
            roughness: i === 0 ? 0.32 : 0.40 + i * 0.02,
            metalness: 0.06,
            hdrClearcoat: 0.72,
            hdrClearcoatRoughness: 0.18
        }));
    }

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saas_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pie_plinth) matByName.mat_pie_plinth.color.set(p.plinth);
        if (matByName.mat_pie_frame) matByName.mat_pie_frame.color.set(p.frame);
        if (matByName.mat_pie_metal) matByName.mat_pie_metal.color.set(p.metal);
        for (let i = 0; i < 5; i++) {
            const sm = matByName[`mat_pie_slice_${i}`];
            if (sm) sm.color.set(p.slices[i]);
        }
        if (matByName.mat_pie_glow) {
            matByName.mat_pie_glow.color.set(g);
            setDayEmissive(matByName.mat_pie_glow, g, 0.35);
            setNightEmissive(matByName.mat_pie_glow, g, 1.45);
        }
    });

    // Plinth & stepped trim
    const plinth = markNamedPart(makeMesh(
        'pie_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5 + 0.018 * S, 0);
    animGroup.add(plinth);

    const plinthTopPlate = makeMesh(
        'pie_plinth_top_plate',
        makeRoundedBox(L.plinthW * 0.88, 0.022 * S, L.plinthD * 0.84, 0.012 * S, 2, roleProfile.smoothness),
        matFrame
    );
    plinthTopPlate.position.set(0, L.plinthH + 0.024 * S, 0);
    animGroup.add(plinthTopPlate);

    const footGeo = makeRoundedBox(0.11 * S, 0.032 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`pie_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.39), 0.016 * S, sz * (L.plinthD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // Front telemetry legend console & 512px decal
    const SHARE_PRESETS = {
        3: [0.44, 0.34, 0.22],
        4: [0.38, 0.26, 0.20, 0.16],
        5: [0.34, 0.23, 0.17, 0.15, 0.11]
    };
    const shares = SHARE_PRESETS[sliceCount] || SHARE_PRESETS[4];

    const plaqueHousing = markNamedPart(makeMesh(
        'pie_plaque_bezel',
        makeRoundedBox(0.42 * S, 0.105 * S, 0.044 * S, 0.012 * S, 2, roleProfile.smoothness),
        matMetal
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_pie_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#11161F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E6EEF8';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('KPI DISTRIBUTION', 28, 48, 280);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText(`${Math.round(shares[0] * 100)}% LEAD`, 335, 48, 150);

        let barX = 28;
        const barW = w - 56;
        for (let i = 0; i < shares.length; i++) {
            const segW = Math.max(12, Math.floor(barW * shares[i]) - 4);
            ctx2d.fillStyle = pal.slices[i];
            ctx2d.fillRect(barX, 72, segW, 24);
            barX += segW + 4;
        }
        ctx2d.fillStyle = '#9AA8BA';
        ctx2d.font = 'bold 20px monospace';
        const labels = shares.map((v, idx) => `S${idx + 1}:${Math.round(v * 100)}%`).join('  ');
        ctx2d.fillText(labels, 28, 128, w - 56);
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('pie_plaque_face', plaqueHousing, matPlaque, [0.37 * S, 0.080 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rear plinth I/O bay for back-3/4 polish
    const plinthRearBay = makeMesh(
        'pie_plinth_rear_bay',
        makeRecessedPanel(0.32 * S, 0.075 * S, 0.036 * S, 0.018 * S, 0.020 * S, 0.006 * S),
        matMetal
    );
    plinthRearBay.rotation.y = Math.PI;
    plinthRearBay.position.set(0, L.plinthH * 0.5 + 0.018 * S, -L.plinthD * 0.5 - 0.006 * S);
    animGroup.add(plinthRearBay);

    // Sculpted pedestal column & twin cradle struts
    const stemBaseY = L.plinthH + 0.025 * S;
    const stemGeo = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.095 * S, 0.024 * S],
        [0.068 * S, 0.055 * S],
        [0.058 * S, L.stemH * 0.72],
        [0.078 * S, L.stemH],
        [0, L.stemH]
    ], 18);
    const stemMesh = markNamedPart(makeMesh('pie_pedestal_stem', stemGeo, matMetal));
    stemMesh.position.set(0, stemBaseY, L.chartZ - 0.025 * S);
    animGroup.add(stemMesh);

    const collarGeo = makeLatheProfile([
        [0, 0],
        [0.12 * S, 0],
        [0.12 * S, 0.026 * S],
        [0.098 * S, 0.034 * S],
        [0, 0.034 * S]
    ], 18);
    const stemCollar = makeMesh('pie_stem_collar', collarGeo, matFrame);
    stemCollar.position.set(0, stemBaseY - 0.004 * S, L.chartZ - 0.025 * S);
    animGroup.add(stemCollar);

    const backplateZ = L.chartZ - L.backplateD * 0.5;
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `pie_cradle_strut_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.042 * S, stemBaseY + L.stemH - 0.02 * S, L.chartZ - 0.025 * S],
            [sx * (L.rChart * 0.42), L.chartY - L.rChart * 0.36, backplateZ],
            [0.026 * S, 0.022 * S],
            matMetal,
            { embed: 0.025 * S, radialSeg: 10, parent: animGroup }
        );
    }

    // Circular backing chassis & rear telemetry hardware
    const backplateGeo = makeLatheProfile([
        [0, 0],
        [L.rBackplate * 0.94, 0],
        [L.rBackplate, 0.012 * S],
        [L.rBackplate, L.backplateD - 0.010 * S],
        [L.rBackplate * 0.96, L.backplateD],
        [0, L.backplateD]
    ], 32);
    const backplate = markNamedPart(makeMesh('pie_backplate', backplateGeo, matFrame));
    backplate.rotation.x = Math.PI * 0.5;
    backplate.position.set(0, L.chartY, backplateZ - L.backplateD * 0.5);
    animGroup.add(backplate);

    const rearRecess = makeMesh(
        'pie_rear_vent_bay',
        makeRecessedPanel(L.rChart * 0.86, L.rChart * 0.54, 0.034 * S, 0.026 * S, 0.020 * S, 0.006 * S),
        matPlinth
    );
    rearRecess.rotation.y = Math.PI;
    rearRecess.position.set(0, L.chartY, backplateZ - L.backplateD * 0.5 - 0.008 * S);
    animGroup.add(rearRecess);

    const rearRibGeo = makeRoundedBox(0.026 * S, L.rChart * 0.36, 0.024 * S, 0.007 * S, 2, roleProfile.smoothness);
    const boltGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.020 * S, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const rib = makeMesh(`pie_rear_rib_${i}`, rearRibGeo, matMetal);
        rib.position.set(Math.cos(ang) * (L.rChart * 0.72), L.chartY + Math.sin(ang) * (L.rChart * 0.72), backplateZ - L.backplateD * 0.5 - 0.006 * S);
        rib.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(rib);

        const bolt = makeMesh(`pie_rear_bolt_${i}`, boltGeo, matMetal);
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(Math.cos(ang) * (L.rChart * 0.88), L.chartY + Math.sin(ang) * (L.rChart * 0.88), backplateZ - L.backplateD * 0.5 - 0.006 * S);
        animGroup.add(bolt);
    }
    rearRibGeo.dispose();
    boltGeo.dispose();

    // 8 perimeter precision tick studs on backing bezel
    const tickGeo = makeRoundedBox(0.020 * S, 0.046 * S, 0.026 * S, 0.006 * S, 2, roleProfile.smoothness);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const tick = makeMesh(`pie_bezel_tick_${i}`, tickGeo, matMetal);
        tick.position.set(
            Math.cos(ang) * (L.rBackplate + 0.006 * S),
            L.chartY + Math.sin(ang) * (L.rBackplate + 0.006 * S),
            backplateZ
        );
        tick.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(tick);
    }
    tickGeo.dispose();

    // Beveled 3D Pie Wedges (with graduated relief & exploded Hero Slice 0)
    const gapRad = 0.048;
    const depthRatios = [1.18, 1.0, 0.90, 0.82, 0.74];
    let curAng = Math.PI * 0.12;
    const pieFrontBaseZ = backplateZ + L.backplateD * 0.5 - 0.012 * S;

    for (let i = 0; i < shares.length; i++) {
        const span = shares[i] * Math.PI * 2;
        const a0 = curAng + gapRad * 0.5;
        const a1 = curAng + span - gapRad * 0.5;
        const midAng = (a0 + a1) * 0.5;
        curAng += span;

        const isHero = i === 0;
        const rOut = isHero ? L.rChart * 1.03 : L.rChart * 0.97;
        const rIn = L.rInner;
        const arcSteps = Math.max(8, Math.round((a1 - a0) * 10));
        const pts2D = [];

        for (let s = 0; s <= arcSteps; s++) {
            const a = a0 + (a1 - a0) * (s / arcSteps);
            pts2D.push([Math.cos(a) * rOut, Math.sin(a) * rOut]);
        }
        for (let s = arcSteps; s >= 0; s--) {
            const a = a0 + (a1 - a0) * (s / arcSteps);
            pts2D.push([Math.cos(a) * rIn, Math.sin(a) * rIn]);
        }

        const wDepth = L.sliceD * depthRatios[i];
        const wedgeGeo = makeBeveledExtrude(pts2D, wDepth, 0.012 * S, {
            axis: 'z',
            bevelSegments: 3,
            bevelDepth: 0.012 * S,
            smoothBevel: true,
            bevelHighlight: 0.14
        });

        const radShift = isHero ? L.explodeDist : 0.008 * S;
        const dx = Math.cos(midAng) * radShift;
        const dy = Math.sin(midAng) * radShift;
        const wedgeMesh = markNamedPart(makeMesh(`pie_slice_${i}`, wedgeGeo, sliceMats[i]));
        wedgeMesh.position.set(dx, L.chartY + dy, pieFrontBaseZ + wDepth * 0.5);
        animGroup.add(wedgeMesh);

        if (isHero) {
            // Solid radial slide rail connecting exploded hero slice to central hub (zero floating)
            makeStrutBetween(
                'pie_hero_slide_rail',
                [Math.cos(midAng) * (L.rHub * 0.65), L.chartY + Math.sin(midAng) * (L.rHub * 0.65), pieFrontBaseZ + wDepth * 0.36],
                [Math.cos(midAng) * (rIn + radShift + 0.04 * S), L.chartY + Math.sin(midAng) * (rIn + radShift + 0.04 * S), pieFrontBaseZ + wDepth * 0.36],
                0.022 * S,
                matMetal,
                { embed: 0.020 * S, radialSeg: 10, parent: animGroup }
            );

            // Localized glowing telemetry accent pin on hero slice outer rim
            const glowPin = makeMesh(
                'pie_hero_glow_pin',
                makeRoundedBox(0.026 * S, 0.095 * S, 0.028 * S, 0.008 * S, 2, roleProfile.smoothness),
                matGlow,
                false
            );
            glowPin.position.set(
                Math.cos(midAng) * (rOut + radShift - 0.004 * S),
                L.chartY + Math.sin(midAng) * (rOut + radShift - 0.004 * S),
                pieFrontBaseZ + wDepth * 0.65
            );
            glowPin.rotation.z = midAng - Math.PI * 0.5;
            animGroup.add(glowPin);
        }
    }

    // Central machined hub, localized glow ring & rotating energy core crystal
    const hubLen = L.sliceD * 1.12;
    const hubGeo = makeLatheProfile([
        [0, 0],
        [L.rHub * 1.02, 0],
        [L.rHub * 1.02, hubLen * 0.78],
        [L.rHub * 0.86, hubLen],
        [0, hubLen]
    ], 24);
    const hubMesh = markNamedPart(makeMesh('pie_center_hub', hubGeo, matMetal));
    hubMesh.rotation.x = Math.PI * 0.5;
    hubMesh.position.set(0, L.chartY, pieFrontBaseZ - 0.006 * S);
    animGroup.add(hubMesh);

    const hubGlowRingGeo = new THREE.TorusGeometry(L.rHub * 0.88, 0.012 * S, 8, 24);
    const hubGlowRing = makeMesh('pie_hub_glow_ring', hubGlowRingGeo, matGlow, false);
    hubGlowRing.position.set(0, L.chartY, pieFrontBaseZ + hubLen * 0.84);
    animGroup.add(hubGlowRing);
    hubGlowRingGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.chartY, pieFrontBaseZ + hubLen + 0.012 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
    coreGemGeo.scale(1.0, 1.0, 0.62);
    corePivot.add(makeMesh('pie_core_crystal', coreGemGeo, matGlow, false));

    // Optional orbiting telemetry ring with twin data nodes
    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.chartY, L.chartZ], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.018 * S, 8, 32);
        const ringMesh = makeMesh('pie_orbit_ring', ringGeo, matMetal);
        ringMesh.rotation.set(0.42, 0, -0.24);
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const nodeGeo = new THREE.SphereGeometry(0.032 * S, 10, 8);
        for (const sgn of [-1, 1]) {
            const orbNode = makeMesh(`pie_orbit_node_${sgn > 0 ? 'l' : 'r'}`, nodeGeo, matGlow, false);
            orbNode.position.set(sgn * L.rOrbit, 0, 0);
            ringMesh.add(orbNode);
        }
        nodeGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.chartY + L.rChart + 0.16 * S, L.chartZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_pie_chart_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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