// Asset: delta_aircraft_wing | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Blueprint: Swept supersonic delta aircraft wing assembly on wind-tunnel telemetry pedestal with articulated elevons, underwing sensor pylon, and wingtip fence.
export const meta = {
    id: 'delta_aircraft_wing',
    name: 'Delta Aircraft Wing',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'aerodynamic_wing', 'articulated_control_surface'],
    sceneTags: ['aerospace', 'aviation', 'delta_wing', 'airfoil', 'engineering', 'science_edu', 'showcase'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'supersonic_silver', options: ['supersonic_silver', 'stealth_graphite', 'prototype_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        sweepAngle: { type: 'number', group: 'proportion', default: 52, min: 42, max: 62, step: 5 },
        hasUnderwingPylon: { type: 'boolean', group: 'structure', default: true },
        hasWingtipFence: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Supersonic Test Wing', values: { colorway: 'supersonic_silver', accentColor: '', sweepAngle: 52, hasUnderwingPylon: true, hasWingtipFence: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Clean Low-Sweep Delta', values: { colorway: 'stealth_graphite', accentColor: '', sweepAngle: 42, hasUnderwingPylon: false, hasWingtipFence: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'High-Mach Arrow Delta', values: { colorway: 'prototype_amber', accentColor: '', sweepAngle: 62, hasUnderwingPylon: true, hasWingtipFence: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Telemetry Strobe', values: { colorway: 'stealth_graphite', accentColor: '#00E5FF', sweepAngle: 57, hasUnderwingPylon: true, hasWingtipFence: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Prototype Wingtip Spec', values: { colorway: 'prototype_amber', accentColor: '#FF9E2C', sweepAngle: 47, hasUnderwingPylon: false, hasWingtipFence: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['jet_turbofan_cutaway', 'wind_tunnel_airflow_rig', 'supersonic_nose_cone', 'aircraft_landing_gear_strut'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['supersonic_silver', 'stealth_graphite', 'prototype_amber'], 'supersonic_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const sweepAngle = clamp(options.sweepAngle, 42, 62, 52);
    const hasUnderwingPylon = options.hasUnderwingPylon !== undefined ? Boolean(options.hasUnderwingPylon) : true;
    const hasWingtipFence = options.hasWingtipFence !== undefined ? Boolean(options.hasWingtipFence) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, sweepAngle, hasUnderwingPylon, hasWingtipFence, nightMode, scale: S });

    const PALETTES = {
        supersonic_silver: { skin: '#C8D2DC', trim: '#3B4450', hardware: '#A4B2C0', accent: '#C93B4B', plinth: '#232830', glow: '#00E5FF' },
        stealth_graphite: { skin: '#4A525E', trim: '#2A3038', hardware: '#8894A4', accent: '#2F6FD6', plinth: '#1E222A', glow: '#00E5FF' },
        prototype_amber: { skin: '#E6E2D8', trim: '#3A414A', hardware: '#C49A48', accent: '#E06D1F', plinth: '#262422', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.supersonic_silver;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const sweepRad = (sweepAngle * Math.PI) / 180;
    const spanLen = 0.78 * S;
    const tipChord = 0.16 * S;
    const rootChord = clamp(tipChord + spanLen * Math.tan(sweepRad) * 0.72, 0.72 * S, 1.24 * S, 0.96 * S);
    const zTE = -rootChord * 0.44;
    const zRootLE = zTE + rootChord;
    const zTipLE = zTE + tipChord;
    const xRoot = -spanLen * 0.48;
    const xTip = xRoot + spanLen;
    const wingY = 0.50 * S;

    const L = strictLayout({
        S,
        plinthW: 0.68 * S,
        plinthH: 0.12 * S,
        plinthD: 0.56 * S,
        spanLen,
        rootChord,
        tipChord,
        rootThick: 0.088 * S,
        tipThick: 0.030 * S,
        xRoot,
        xTip,
        zTE,
        zRootLE,
        zTipLE,
        wingY,
        dihedralRise: 0.026 * S,
        elevonChord: 0.135 * S,
        pylonX: xRoot + spanLen * 0.44,
        pylonZ: zTE + rootChord * 0.36
    });

    const makeAirfoilProfile = (chord, thick) => {
        const pts = [];
        const halfC = chord * 0.5;
        const halfT = thick * 0.5;
        const nTop = 8;
        for (let i = 0; i <= nTop; i++) {
            const t = i / nTop;
            const xNorm = 0.5 * (1 - Math.cos(t * Math.PI));
            const u = halfC - xNorm * chord;
            const yt = 5 * halfT * (0.2969 * Math.sqrt(Math.max(0.0001, xNorm)) - 0.126 * xNorm - 0.3516 * xNorm * xNorm + 0.2843 * Math.pow(xNorm, 3) - 0.1015 * Math.pow(xNorm, 4));
            const camber = 0.12 * halfT * Math.sin(xNorm * Math.PI);
            pts.push([u, yt + camber]);
        }
        for (let i = nTop - 1; i >= 1; i--) {
            const t = i / nTop;
            const xNorm = 0.5 * (1 - Math.cos(t * Math.PI));
            const u = halfC - xNorm * chord;
            const yt = 5 * halfT * (0.2969 * Math.sqrt(Math.max(0.0001, xNorm)) - 0.126 * xNorm - 0.3516 * xNorm * xNorm + 0.2843 * Math.pow(xNorm, 3) - 0.1015 * Math.pow(xNorm, 4));
            const camber = 0.12 * halfT * Math.sin(xNorm * Math.PI);
            pts.push([u, -yt + camber]);
        }
        return pts;
    };

    const evalWingAtU = (u) => {
        const x = L.xRoot + u * L.spanLen;
        const y = L.wingY + u * L.dihedralRise;
        const chord = L.rootChord + (L.tipChord - L.rootChord) * u;
        const thick = L.rootThick + (L.tipThick - L.rootThick) * u;
        const zLE = L.zTE + chord;
        const zMid = L.zTE + chord * 0.5;
        return { x, y, chord, thick, zLE, zMid };
    };

    const matSkin = makeMat('mat_wing_skin', 'primary_surface', {
        color: pal.skin, roughness: 0.30, metalness: 0.42, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_wing_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.28, hdrMetalness: 0.55, microKind: 'carbon_weave'
    });
    const matHardware = makeMat('mat_wing_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matAccent = makeMat('mat_wing_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.36, metalness: 0.12, hdrClearcoat: 0.55
    });
    const matPlinth = makeMat('mat_wing_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_wing_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.55, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_wing_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.supersonic_silver;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wing_skin) matByName.mat_wing_skin.color.set(p.skin);
        if (matByName.mat_wing_trim) matByName.mat_wing_trim.color.set(p.trim);
        if (matByName.mat_wing_hardware) matByName.mat_wing_hardware.color.set(p.hardware);
        if (matByName.mat_wing_accent) matByName.mat_wing_accent.color.set(p.accent);
        if (matByName.mat_wing_plinth) matByName.mat_wing_plinth.color.set(p.plinth);
        if (matByName.mat_wing_glow) {
            matByName.mat_wing_glow.color.set(g);
            setDayEmissive(matByName.mat_wing_glow, g, 0.35);
            setNightEmissive(matByName.mat_wing_glow, g, 1.55);
        }
    });

    // 1. Wind-Tunnel Test Plinth & Telemetry Console
    const plinth = markNamedPart(makeMesh('wing_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 3, 2.6), matPlinth));
    plinth.position.set(L.xRoot + 0.14 * S, L.plinthH * 0.5, L.zTE + L.rootChord * 0.42);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.095 * S, 0.024 * S, 0.095 * S, 0.008 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`wing_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matHardware);
            foot.position.set(plinth.position.x + sx * (L.plinthW * 0.40), 0.012 * S, plinth.position.z + sz * (L.plinthD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthCollar = makeMesh('wing_plinth_collar', makeRoundedBox(L.plinthW * 0.84, 0.024 * S, L.plinthD * 0.80, 0.010 * S, 2, 2.55), matTrim);
    plinthCollar.position.set(plinth.position.x, L.plinthH + 0.008 * S, plinth.position.z);
    animGroup.add(plinthCollar);

    const plaqueHousing = markNamedPart(makeMesh('wing_plaque_bezel', makeRoundedBox(0.32 * S, 0.088 * S, 0.040 * S, 0.010 * S, 2, 2.6), matHardware));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
    const matPlaqueDecal = makeCanvasDecal('mat_wing_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F151E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('DELTA WING · NACA 64A', 28, 62, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText(`SWEEP ${Math.round(sweepAngle)} DEG  |  MACH 2.0`, 28, 114, w - 56);
    }, { width: 512, height: 150, dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true });
    mountSurfaceDecal('wing_plaque_face', plaqueHousing, matPlaqueDecal, [0.275 * S, 0.064 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const rearBox = makeMesh('wing_rear_telemetry_box', makeRecessedPanel(0.24 * S, 0.072 * S, 0.044 * S, 0.018 * S, 0.016 * S, 0.006 * S), matTrim);
    rearBox.rotation.y = Math.PI;
    mountOnBounds(rearBox, plinth, '-z', 0.010 * S, [0, 0, 0], animGroup);

    const standTopX = L.xRoot + 0.03 * S;
    const standTopZ = L.zTE + L.rootChord * 0.44;
    const standMain = markNamedPart(makeStrutBetween(
        'wing_stand_column',
        [plinth.position.x - 0.08 * S, L.plinthH, plinth.position.z],
        [standTopX, L.wingY - 0.02 * S, standTopZ],
        [0.056 * S, 0.042 * S],
        matHardware,
        { embedA: 0.025 * S, embedB: 0.035 * S, radialSeg: 12, parent: animGroup }
    ));
    const standBrace = makeStrutBetween(
        'wing_stand_brace',
        [plinth.position.x + 0.14 * S, L.plinthH, plinth.position.z - 0.06 * S],
        [L.xRoot + 0.18 * S, L.wingY - 0.01 * S, standTopZ - 0.04 * S],
        [0.026 * S, 0.022 * S],
        matTrim,
        { embedA: 0.020 * S, embedB: 0.030 * S, radialSeg: 10, parent: animGroup }
    );
    const standCradle = makeMesh('wing_stand_cradle', makeRoundedBox(0.14 * S, 0.048 * S, 0.24 * S, 0.012 * S, 2, 2.5), matTrim);
    standCradle.position.set(standTopX + 0.03 * S, L.wingY - 0.042 * S, standTopZ);
    animGroup.add(standCradle);

    // 2. Main Swept Delta Airfoil Wing Body
    const wingStations = [0.0, 0.22, 0.52, 0.80, 1.0];
    const wingPath = wingStations.map((u) => {
        const s = evalWingAtU(u);
        return [s.x, s.y, s.zMid];
    });
    const wingStationDefs = wingStations.map((u) => {
        const s = evalWingAtU(u);
        return { t: u, profile: makeAirfoilProfile(s.chord, s.thick), scale: 1.0 };
    });
    const wingGeo = makeLoftSurface(wingPath, wingStationDefs, {
        tubularSeg: 16, radialSeg: 16, closed: false,
        normalHint: [0, 0, 1], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const wingMesh = markNamedPart(makeMesh('wing_main_airfoil', wingGeo, matSkin));
    animGroup.add(wingMesh);

    // Leading-Edge Thermal Cuff
    const lePts = [0.0, 0.35, 0.70, 1.0].map((u) => {
        const s = evalWingAtU(u);
        return [s.x, s.y, s.zLE - 0.008 * S];
    });
    const leRadii = [0.026 * S, 0.022 * S, 0.017 * S, 0.012 * S];
    const leCuff = markNamedPart(makeMesh('wing_leading_edge_cuff', makeTaperedTube(lePts, leRadii, 12, 10, {
        profile: 'd_trim', aspect: 0.85, normalHint: [0, 0, 1]
    }), matTrim));
    animGroup.add(leCuff);

    // LERX Root Vortex Strake
    const lerxPts = [
        [0, 0], [0.16 * S, 0], [0.06 * S, 0.14 * S], [-0.04 * S, 0.12 * S]
    ];
    const lerxMesh = makeMesh('wing_lerx_strake', makeBeveledExtrude(lerxPts, 0.026 * S, 0.006 * S, { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2 }), matAccent);
    lerxMesh.position.set(L.xRoot + 0.03 * S, L.wingY, L.zRootLE - 0.08 * S);
    animGroup.add(lerxMesh);

    // Mid-Span Upper Boundary-Layer Fence
    const sFence = evalWingAtU(0.46);
    const fencePts = [
        [0, 0], [sFence.chord * 0.62, 0], [sFence.chord * 0.44, 0.058 * S], [0.04 * S, 0.042 * S]
    ];
    const fenceMesh = markNamedPart(makeMesh('wing_boundary_fence', makeBeveledExtrude(fencePts, 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), matAccent));
    fenceMesh.position.set(sFence.x, sFence.y + sFence.thick * 0.36, L.zTE + sFence.chord * 0.24);
    animGroup.add(fenceMesh);

    // Upper-Surface Maintenance Access Panels & Stencil Decal
    const sBay1 = evalWingAtU(0.24);
    const hatch1 = makeMesh('wing_inspection_hatch_1', makeRecessedPanel(0.16 * S, 0.016 * S, 0.18 * S, 0.016 * S, 0.008 * S, 0.003 * S, { upAxis: '+y' }), matTrim);
    hatch1.position.set(sBay1.x, sBay1.y + sBay1.thick * 0.44, L.zTE + sBay1.chord * 0.44);
    const sBay2 = evalWingAtU(0.62);
    const hatch2 = makeMesh('wing_inspection_hatch_2', makeRecessedPanel(0.11 * S, 0.014 * S, 0.12 * S, 0.012 * S, 0.007 * S, 0.003 * S, { upAxis: '+y' }), matTrim);
    hatch2.position.set(sBay2.x, sBay2.y + sBay2.thick * 0.42, L.zTE + sBay2.chord * 0.42);
    animGroup.add(hatch1, hatch2);

    const matTopStencil = makeCanvasDecal('mat_wing_top_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.accent;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = pal.accent;
        ctx2d.fillRect(18, 18, w - 36, 42);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('NO STEP · DELTA-01', 34, 48, w - 68);
        ctx2d.strokeStyle = '#1E242C';
        ctx2d.lineWidth = 6;
        for (let i = 0; i < 6; i++) {
            const x0 = 40 + i * 74;
            ctx2d.beginPath();
            ctx2d.moveTo(x0, 84);
            ctx2d.lineTo(x0 + 36, h - 34);
            ctx2d.stroke();
        }
    }, { width: 512, height: 220, transparent: true, alphaTest: 0.25 });
    mountSurfaceDecal('wing_top_stencil_decal', wingMesh, matTopStencil, [0.24 * S, 0.11 * S], {
        face: '+y', surfaceOffset: 0.005 * S, offsetUV: [-0.06 * S, -0.02 * S], conformToSurface: 'auto', parent: animGroup
    });

    // Precision Pitot-Static Probe on Outboard Leading Edge
    const sPitot = evalWingAtU(0.76);
    const pitotGeo = makeLatheProfile([
        [0, 0], [0.011 * S, 0], [0.010 * S, 0.04 * S], [0.0055 * S, 0.11 * S], [0.003 * S, 0.17 * S], [0, 0.18 * S]
    ], 10);
    const pitotMesh = markNamedPart(makeMesh('wing_pitot_probe', pitotGeo, matHardware));
    pitotMesh.rotation.x = Math.PI * 0.5;
    pitotMesh.position.set(sPitot.x, sPitot.y, sPitot.zLE - 0.025 * S);
    animGroup.add(pitotMesh);

    // 3. Machined Fuselage Root Bulkhead & CNC Carry-Through Spar Lugs (-X Face)
    const bulkhead = markNamedPart(makeMesh('wing_root_bulkhead', makeRoundedBox(0.052 * S, L.rootThick * 1.18, L.rootChord * 0.94, 0.014 * S, 2, 2.55), matTrim));
    bulkhead.position.set(L.xRoot - 0.012 * S, L.wingY, L.zTE + L.rootChord * 0.49);
    animGroup.add(bulkhead);

    const sparGeo = makeRoundedBox(0.078 * S, 0.036 * S, 0.064 * S, 0.008 * S, 2, 2.4);
    for (const [idx, zFrac] of [0.28, 0.64].entries()) {
        const sparLug = makeMesh(`wing_root_spar_lug_${idx + 1}`, sparGeo, matHardware);
        sparLug.position.set(L.xRoot - 0.056 * S, L.wingY, L.zTE + L.rootChord * zFrac);
        animGroup.add(sparLug);
    }
    sparGeo.dispose();

    const manifold = makeMesh('wing_root_hydraulic_manifold', makeRoundedBox(0.044 * S, 0.048 * S, 0.12 * S, 0.008 * S, 2, 2.4), matAccent);
    manifold.position.set(L.xRoot - 0.046 * S, L.wingY + 0.008 * S, L.zTE + L.rootChord * 0.46);
    animGroup.add(manifold);

    const rBolt = 0.010 * S;
    const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.018 * S, 6);
    boltGeo.rotateZ(Math.PI * 0.5);
    for (const [idx, zFrac] of [0.16, 0.36, 0.56, 0.78].entries()) {
        const bolt = makeMesh(`wing_root_bolt_${idx + 1}`, boltGeo, matHardware);
        bolt.position.set(L.xRoot - 0.040 * S, L.wingY + L.rootThick * 0.28, L.zTE + L.rootChord * zFrac);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const rootLed = makeMesh('wing_root_status_led', new THREE.SphereGeometry(0.012 * S, 8, 6), matGlow, false);
    rootLed.position.set(L.xRoot - 0.042 * S, L.wingY - 0.016 * S, L.zTE + L.rootChord * 0.46);
    animGroup.add(rootLed);

    // 4. Articulated Trailing-Edge Elevons (Inboard + Outboard Zeroed Pivots)
    const buildElevon = (name, uStart, uEnd, previewDeg) => {
        const uMid = (uStart + uEnd) * 0.5;
        const sA = evalWingAtU(uStart);
        const sB = evalWingAtU(uEnd);
        const sM = evalWingAtU(uMid);
        const elSpan = Math.max(0.14 * S, sB.x - sA.x - 0.018 * S);

        const pivot = markNamedPart(mountPivotAtLocal(`${name}_pivot`, animGroup, [sM.x, sM.y, L.zTE + 0.012 * S], {
            role: 'elevon_flap', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 25] }
        }));
        const offsetHost = makeOffsetGroup(pivot, `${name}_offset`, { rot: [(previewDeg * Math.PI) / 180, 0, 0] });

        const elWedge = [
            [0.012 * S, sM.thick * 0.22],
            [-L.elevonChord, 0.004 * S],
            [-L.elevonChord, -0.004 * S],
            [0.012 * S, -sM.thick * 0.22]
        ];
        const elGeo = makeLoftSurface(
            [[-elSpan * 0.5, 0, 0], [elSpan * 0.5, 0, 0]],
            [
                { t: 0, profile: elWedge, scale: 1.0 },
                { t: 1, profile: elWedge, scale: 0.86 }
            ],
            { tubularSeg: 4, radialSeg: 8, normalHint: [0, 0, 1], binormalHint: [0, 1, 0], smoothCapNormals: true }
        );
        const elMesh = makeMesh(`${name}_surface`, elGeo, matTrim);
        offsetHost.add(elMesh);

        const trimStrip = makeMesh(`${name}_trim_tab`, makeRoundedBox(elSpan * 0.46, 0.012 * S, 0.028 * S, 0.003 * S, 2, 2.4), matAccent);
        trimStrip.position.set(0, 0, -L.elevonChord * 0.78);
        offsetHost.add(trimStrip);

        for (const sx of [-0.34, 0.34]) {
            const knuckle = makeMesh(`${name}_hinge_${sx < 0 ? 'in' : 'out'}`, makeRoundedBox(0.022 * S, 0.022 * S, 0.036 * S, 0.005 * S, 2, 2.4), matHardware);
            knuckle.position.set(sx * elSpan, 0, 0.004 * S);
            offsetHost.add(knuckle);
        }
        return pivot;
    };

    buildElevon('elevon_inboard', 0.08, 0.46, 5);
    buildElevon('elevon_outboard', 0.50, 0.90, -4);

    // Three Streamlined Underwing Actuator Canoe Fairings
    const canoeGeo = makeLatheProfile([
        [0, -0.095 * S], [0.014 * S, -0.065 * S], [0.019 * S, 0], [0.016 * S, 0.075 * S], [0, 0.115 * S]
    ], 10);
    canoeGeo.rotateX(Math.PI * 0.5);
    for (const [idx, uAct] of [0.22, 0.50, 0.76].entries()) {
        const sAct = evalWingAtU(uAct);
        const fairing = makeMesh(`wing_actuator_fairing_${idx + 1}`, canoeGeo, matHardware);
        fairing.position.set(sAct.x, sAct.y - sAct.thick * 0.42, L.zTE + 0.035 * S);
        animGroup.add(fairing);
    }
    canoeGeo.dispose();

    // 5. Conditional Underwing Hardpoint Pylon & Telemetry Sensor Pod
    const pylonGroupMeshes = [];
    if (hasUnderwingPylon) {
        const sPyl = evalWingAtU(0.44);
        const pylonPts = [
            [-0.14 * S, 0], [0.16 * S, 0], [0.10 * S, -0.105 * S], [-0.11 * S, -0.105 * S]
        ];
        const pylonBlade = markNamedPart(makeMesh('wing_hardpoint_pylon', makeBeveledExtrude(pylonPts, 0.028 * S, 0.006 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
        }), matTrim));
        pylonBlade.position.set(sPyl.x, sPyl.y - sPyl.thick * 0.25, L.pylonZ);
        animGroup.add(pylonBlade);
        pylonGroupMeshes.push(pylonBlade);

        const podY = sPyl.y - sPyl.thick * 0.25 - 0.132 * S;
        const rPod = 0.044 * S;
        const podGeo = makeLatheProfile([
            [0, -0.22 * S], [rPod * 0.52, -0.18 * S], [rPod, -0.09 * S], [rPod, 0.11 * S], [rPod * 0.82, 0.16 * S], [0, 0.19 * S]
        ], 14);
        podGeo.rotateX(Math.PI * 0.5);
        const podBody = markNamedPart(makeMesh('wing_sensor_pod_body', podGeo, matSkin));
        podBody.position.set(sPyl.x, podY, L.pylonZ);
        animGroup.add(podBody);
        pylonGroupMeshes.push(podBody);

        const podDome = makeMesh('wing_sensor_pod_dome', new THREE.SphereGeometry(rPod * 0.80, 12, 10), matGlass, false);
        podDome.position.set(sPyl.x, podY, L.pylonZ + 0.165 * S);
        const podLens = makeMesh('wing_sensor_pod_lens', new THREE.SphereGeometry(rPod * 0.42, 10, 8), matGlow, false);
        podLens.position.set(sPyl.x, podY, L.pylonZ + 0.160 * S);
        animGroup.add(podDome, podLens);

        const podBand = makeMesh('wing_sensor_pod_band', makeRoundedBox(rPod * 2.12, rPod * 2.12, 0.036 * S, 0.012 * S, 2, 2.4), matAccent);
        podBand.position.set(sPyl.x, podY, L.pylonZ + 0.04 * S);
        animGroup.add(podBand);

        const finGeo = makeRoundedBox(0.008 * S, 0.042 * S, 0.068 * S, 0.002 * S, 2, 2.3);
        for (let k = 0; k < 4; k++) {
            const ang = (k * Math.PI) * 0.5 + Math.PI * 0.25;
            const fin = makeMesh(`wing_sensor_pod_fin_${k + 1}`, finGeo, matTrim);
            fin.position.set(sPyl.x + Math.cos(ang) * (rPod * 0.92), podY + Math.sin(ang) * (rPod * 0.92), L.pylonZ - 0.13 * S);
            fin.rotation.z = ang - Math.PI * 0.5;
            animGroup.add(fin);
        }
        finGeo.dispose();

        for (const sz of [-0.06 * S, 0.06 * S]) {
            makeStrutBetween(`wing_pylon_brace_${sz > 0 ? 'f' : 'b'}`, [sPyl.x - 0.012 * S, podY + 0.065 * S, L.pylonZ + sz], [sPyl.x - rPod * 0.72, podY + rPod * 0.55, L.pylonZ + sz], 0.007 * S, matHardware, { embed: 0.010 * S, radialSeg: 6, parent: animGroup });
            makeStrutBetween(`wing_pylon_brace_o_${sz > 0 ? 'f' : 'b'}`, [sPyl.x + 0.012 * S, podY + 0.065 * S, L.pylonZ + sz], [sPyl.x + rPod * 0.72, podY + rPod * 0.55, L.pylonZ + sz], 0.007 * S, matHardware, { embed: 0.010 * S, radialSeg: 6, parent: animGroup });
        }
    }

    // 6. Wingtip Fence / Navigation Strobe Beacon (`core_pivot`)
    const sTip = evalWingAtU(1.0);
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [sTip.x + 0.016 * S, sTip.y, sTip.zMid + 0.055 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 0, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    if (hasWingtipFence) {
        const tipFencePts = [
            [-0.10 * S, -0.028 * S], [0.11 * S, -0.022 * S], [0.03 * S, 0.135 * S], [-0.09 * S, 0.125 * S]
        ];
        const tipFence = markNamedPart(makeMesh('wing_tip_fence_blade', makeBeveledExtrude(tipFencePts, 0.018 * S, 0.004 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
        }), matAccent));
        tipFence.position.set(sTip.x + 0.006 * S, sTip.y, sTip.zMid);
        tipFence.rotation.z = -0.14;
        animGroup.add(tipFence);

        const navPodGeo = makeLatheProfile([
            [0, -0.11 * S], [0.016 * S, -0.08 * S], [0.020 * S, 0.02 * S], [0.016 * S, 0.09 * S], [0, 0.12 * S]
        ], 10);
        navPodGeo.rotateX(Math.PI * 0.5);
        const navPod = markNamedPart(makeMesh('wing_tip_nav_pod', navPodGeo, matTrim));
        navPod.position.set(sTip.x + 0.016 * S, sTip.y, sTip.zMid);
        animGroup.add(navPod);
    } else {
        const tipCap = makeMesh('wing_tip_clean_cap', makeRoundedBox(0.024 * S, sTip.thick * 0.92, sTip.chord * 0.90, 0.008 * S, 2, 2.5), matTrim);
        tipCap.position.set(sTip.x + 0.004 * S, sTip.y, sTip.zMid);
        animGroup.add(tipCap);
    }

    const navLens = makeMesh('wing_tip_nav_lens', new THREE.SphereGeometry(0.017 * S, 10, 8), matGlass, false);
    const navCore = makeMesh('wing_tip_nav_strobe', new THREE.SphereGeometry(0.010 * S, 8, 6), matGlow, false);
    corePivot.add(navLens, navCore);

    // 7. Standard Sockets & Analytical Colliders
    addSocket('label_anchor', animGroup, [0, L.wingY + 0.24 * S, L.zTE + L.rootChord * 0.45], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('underwing_hardpoint', animGroup, [L.pylonX, L.wingY - 0.12 * S, L.pylonZ], [0, 0, 0], { accepts: ['projectile', 'prop_small'] });
    addSocket('wingtip_fx', corePivot, [0, 0, -0.12 * S], [0, Math.PI, 0], { accepts: ['vfx_trail', 'vfx_status'] });

    addAutoCollider([plinth, plinthCollar, plaqueHousing], { name: 'col_wing_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([wingMesh, bulkhead, standMain, standBrace], { name: 'col_wing_airfoil', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (pylonGroupMeshes.length > 0) {
        addAutoCollider(pylonGroupMeshes, { name: 'col_wing_pylon', type: 'capsule', parentNode: animGroup, layer: 'prop', axis: 'z' });
    }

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